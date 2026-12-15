import type { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { MP_CACHE_TAG, verifyWebhookSignature } from "@/lib/mercadopago";

/**
 * Mercado Pago avisa acá cada pago nuevo. No guardamos nada: solo
 * invalidamos la caché para que el contador se actualice al instante.
 */
export async function POST(req: NextRequest) {
  const url = req.nextUrl;
  let body: { type?: string; action?: string; data?: { id?: string | number } } = {};
  try {
    body = await req.json();
  } catch {
    /* algunas notificaciones llegan solo con query params */
  }

  const dataId =
    url.searchParams.get("data.id") ?? (body.data?.id != null ? String(body.data.id) : null);
  const type = url.searchParams.get("type") ?? body.type ?? url.searchParams.get("topic");

  const valid = verifyWebhookSignature({
    signature: req.headers.get("x-signature"),
    requestId: req.headers.get("x-request-id"),
    dataId,
  });
  if (!valid) return new Response("firma inválida", { status: 401 });

  if (
    type === "payment" ||
    type === "subscription_authorized_payment" ||
    type === "merchant_order"
  ) {
    revalidateTag(MP_CACHE_TAG, { expire: 0 });
  }

  return new Response("ok", { status: 200 });
}
