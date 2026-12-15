import type { NextRequest } from "next/server";
import { site } from "@/content/site";
import {
  configuredPlan,
  createDonationCheckout,
  createMonthlyCheckout,
  fallbackPaymentLink,
  isMercadoPagoConfigured,
} from "@/lib/mercadopago";

const contact = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent("Hola, quiero hacer una donación a Sonrisas del Corazón.")}`;

export async function POST(req: NextRequest) {
  let body: { amount?: unknown; frequency?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Pedido inválido." }, { status: 400 });
  }

  const amount = Math.round(Number(body.amount));
  const frequency = body.frequency === "mensual" ? "mensual" : "unica";
  const { min, max } = site.donate;

  if (!Number.isFinite(amount) || amount < min || amount > max) {
    return Response.json(
      {
        error: `El monto tiene que estar entre $${min.toLocaleString("es-AR")} y $${max.toLocaleString("es-AR")}.`,
      },
      { status: 400 },
    );
  }

  if (!isMercadoPagoConfigured()) {
    // Sin token: plan mensual cargado a mano o link de pago genérico, si existen.
    const link = (frequency === "mensual" && configuredPlan(amount)) || fallbackPaymentLink();
    if (link) return Response.json({ url: link });
    return Response.json(
      {
        error: site.transfer
          ? "Las donaciones online se activan muy pronto. Mientras tanto podés transferir con los datos de abajo."
          : "Las donaciones online se activan muy pronto. Mientras tanto, escribinos y te contamos cómo donar.",
        code: "not_configured",
        contact,
      },
      { status: 503 },
    );
  }

  const origin = process.env.NEXT_PUBLIC_SITE_URL ?? req.nextUrl.origin;

  try {
    const url =
      frequency === "mensual"
        ? await createMonthlyCheckout(amount, origin)
        : await createDonationCheckout(amount, origin);
    return Response.json({ url });
  } catch (err) {
    console.error("[donar]", err);
    return Response.json(
      { error: "Mercado Pago no respondió. Probá de nuevo en unos segundos." },
      { status: 502 },
    );
  }
}
