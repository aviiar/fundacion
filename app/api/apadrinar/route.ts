import type { NextRequest } from "next/server";
import { site } from "@/content/site";
import { padrinos } from "@/content/padrinos";
import { createSponsorCheckout, isMercadoPagoConfigured } from "@/lib/mercadopago";
import { comboPorId, describirReparto, parseReparto, perfilPorId } from "@/lib/padrinos";
import { formatNumber } from "@/lib/format";

/** Inicia el pago de un padrino: un chico, un combo de un año y su reparto. */
export async function POST(req: NextRequest) {
  let body: { perfil?: unknown; combo?: unknown; reparto?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Pedido inválido." }, { status: 400 });
  }

  const perfil = perfilPorId(body.perfil);
  const combo = comboPorId(body.combo);
  const reparto = parseReparto(body.reparto);
  if (!perfil || !combo || !reparto) {
    return Response.json({ error: "Revisá a quién apadrinás, el combo y el reparto." }, { status: 400 });
  }

  // WhatsApp con todo el detalle, para cuando no se puede pagar online.
  const text = `Hola, quiero ser padrino o madrina de ${perfil.nombre} con el combo ${combo.name} ($${formatNumber(combo.amount)} por un año). Reparto: ${describirReparto(reparto)}.`;
  const contact = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;

  if (padrinos.ejemplo) {
    return Response.json(
      {
        error: "Estos perfiles son de ejemplo, así que todavía no se puede apadrinar online. Escribinos y te contamos cómo ser padrino o madrina.",
        code: "perfiles_de_ejemplo",
        contact,
      },
      { status: 503 },
    );
  }

  if (!isMercadoPagoConfigured()) {
    return Response.json(
      {
        error: "Los padrinos online se activan muy pronto. Escribinos y armamos tu combo juntos.",
        code: "not_configured",
        contact,
      },
      { status: 503 },
    );
  }

  const origin = process.env.NEXT_PUBLIC_SITE_URL ?? req.nextUrl.origin;
  try {
    const url = await createSponsorCheckout({ perfil, combo, reparto, origin });
    return Response.json({ url });
  } catch (err) {
    console.error("[apadrinar]", err);
    return Response.json({ error: "Mercado Pago no respondió. Probá de nuevo en unos segundos." }, { status: 502 });
  }
}
