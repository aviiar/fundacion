import "server-only";
import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { site } from "@/content/site";
import type { LiveTotals } from "./types";

// MP_API_BASE solo para pruebas locales con un servidor simulado.
const API = process.env.MP_API_BASE ?? "https://api.mercadopago.com";
export const MP_CACHE_TAG = "mp-pagos";

const env = {
  token: process.env.MP_ACCESS_TOKEN,
  webhookSecret: process.env.MP_WEBHOOK_SECRET,
  /** Fecha desde la que se suma (ISO). Por defecto, 1 de enero del año en curso. */
  campaignStart: process.env.CAMPAIGN_START,
  /** Meta en ARS. Por defecto la de content/site.ts. */
  goal: Number(process.env.CAMPAIGN_GOAL) || site.campaign.goal,
  /** Si es "true", solo cuenta donaciones hechas desde la web (no todos los cobros de la cuenta). */
  onlyWeb: process.env.MP_SOLO_WEB === "true",
  /** Montos recibidos fuera de Mercado Pago (transferencias a otros bancos, efectivo) ya conciliados. */
  offlineTotal: Number(process.env.OFFLINE_TOTAL) || 0,
  offlineCount: Number(process.env.OFFLINE_COUNT) || 0,
  /** Link de pago genérico de Mercado Pago, usado si no hay access token. */
  paymentLink: process.env.MP_LINK_DE_PAGO,
  /** "5000=https://mpago.la/xxx,10000=https://mpago.la/yyy" — planes de suscripción ya creados. */
  monthlyPlans: process.env.MP_PLANES_MENSUALES,
};

export const isMercadoPagoConfigured = () => Boolean(env.token);

function campaignStartISO() {
  if (env.campaignStart) return new Date(env.campaignStart).toISOString();
  return new Date(Date.UTC(new Date().getUTCFullYear(), 0, 1, 3)).toISOString(); // 00:00 ART
}

async function mp<T>(path: string, init?: RequestInit & { next?: NextFetchRequestConfig }) {
  const res = await fetch(`${API}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${env.token}`,
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Mercado Pago ${res.status} en ${path}: ${body.slice(0, 300)}`);
  }
  return (await res.json()) as T;
}

type MPPayment = {
  id: number;
  status: string;
  transaction_amount: number;
  transaction_amount_refunded?: number;
  currency_id: string;
  date_approved: string | null;
  external_reference: string | null;
  operation_type?: string;
};
type MPSearch = { paging: { total: number; limit: number; offset: number }; results: MPPayment[] };

const PAGE = 100;
const MAX_PAGES = 50; // hasta 5.000 pagos por consulta; para más volumen conviene una base de datos

/**
 * Suma todas las donaciones aprobadas en la cuenta de Mercado Pago de la
 * fundación desde el inicio de la campaña. Cacheado 20 s y revalidado al
 * instante por el webhook cuando entra un pago nuevo.
 */
export async function getLiveTotals(): Promise<LiveTotals> {
  if (!env.token) return demoTotals();

  const begin = campaignStartISO();
  let offset = 0;
  let total = 0;
  let count = 0;
  let last: string | null = null;

  for (let page = 0; page < MAX_PAGES; page++) {
    const qs = new URLSearchParams({
      sort: "date_created",
      criteria: "desc",
      range: "date_created",
      begin_date: begin,
      end_date: "NOW",
      status: "approved",
      limit: String(PAGE),
      offset: String(offset),
    });
    const data = await mp<MPSearch>(`/v1/payments/search?${qs}`, {
      next: { revalidate: 20, tags: [MP_CACHE_TAG] },
    });

    for (const p of data.results) {
      if (p.currency_id !== "ARS") continue;
      if (env.onlyWeb && !p.external_reference?.startsWith("don-")) continue;
      const net = p.transaction_amount - (p.transaction_amount_refunded ?? 0);
      if (net <= 0) continue;
      total += net;
      count += 1;
      if (p.date_approved && (!last || p.date_approved > last)) last = p.date_approved;
    }

    offset += PAGE;
    if (offset >= data.paging.total || data.results.length < PAGE) break;
  }

  return {
    mode: "live",
    total: total + env.offlineTotal,
    count: count + env.offlineCount,
    goal: env.goal,
    currency: "ARS",
    lastDonationAt: last,
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Sin credenciales mostramos datos de ejemplo que avanzan solos, marcados
 * como `mode: "demo"` para que la interfaz lo avise.
 */
function demoTotals(): LiveTotals {
  const now = Date.now();
  const start = Date.UTC(2026, 0, 1);
  const ticks = Math.floor((now - start) / 41_000);
  const rnd = (i: number) => {
    const x = Math.sin(i * 12.9898) * 43758.5453;
    return x - Math.floor(x);
  };
  const recent = Array.from({ length: 30 }, (_, i) => Math.round(1_000 + rnd(ticks - i) * 24_000));
  const base = 12_180_350 + (ticks % 2_000) * 1_850;
  const total = base + recent.reduce((a, b) => a + b, 0);
  return {
    mode: "demo",
    total: Math.min(total, env.goal * 0.97),
    count: 1_190 + (ticks % 2_000) + 30,
    goal: env.goal,
    currency: "ARS",
    lastDonationAt: new Date(now - (now % 41_000)).toISOString(),
    updatedAt: new Date(now).toISOString(),
  };
}

type Preference = { id: string; init_point: string; sandbox_init_point: string };

/** Crea un checkout de Mercado Pago para una donación única. */
export async function createDonationCheckout(amount: number, origin: string) {
  const isPublic = origin.startsWith("https://");
  const reference = `don-${randomUUID()}`;
  const pref = await mp<Preference>("/checkout/preferences", {
    method: "POST",
    headers: { "X-Idempotency-Key": reference },
    body: JSON.stringify({
      items: [
        {
          id: "donacion",
          title: `Donación a ${site.legalName}`,
          description: site.campaign.name,
          category_id: "donations",
          quantity: 1,
          currency_id: "ARS",
          unit_price: amount,
        },
      ],
      external_reference: reference,
      statement_descriptor: site.name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().slice(0, 22),
      back_urls: {
        success: `${origin}/gracias?estado=ok`,
        pending: `${origin}/gracias?estado=pendiente`,
        failure: `${origin}/gracias?estado=error`,
      },
      ...(isPublic
        ? { auto_return: "approved", notification_url: `${origin}/api/webhooks/mercadopago?source_news=webhooks` }
        : {}),
      metadata: { origen: "web", campania: site.campaign.name },
    }),
  });
  return pref.init_point;
}

type Plan = { id: string; init_point: string };

/** Donación mensual: usa un plan configurado o crea uno nuevo en Mercado Pago. */
export async function createMonthlyCheckout(amount: number, origin: string) {
  const configured = parsePlans(env.monthlyPlans).get(amount);
  if (configured) return configured;

  const plan = await mp<Plan>("/preapproval_plan", {
    method: "POST",
    body: JSON.stringify({
      reason: `Donación mensual a ${site.name}`,
      auto_recurring: {
        frequency: 1,
        frequency_type: "months",
        transaction_amount: amount,
        currency_id: "ARS",
      },
      back_url: origin.startsWith("https://") ? `${origin}/gracias?estado=mensual` : site.url,
    }),
  });
  return plan.init_point;
}

export function fallbackPaymentLink() {
  return env.paymentLink ?? null;
}

function parsePlans(raw?: string) {
  const map = new Map<number, string>();
  if (!raw) return map;
  for (const pair of raw.split(",")) {
    const [k, ...v] = pair.split("=");
    const url = v.join("=").trim();
    if (Number(k) && url.startsWith("https://")) map.set(Number(k), url);
  }
  return map;
}

/**
 * Valida la firma `x-signature` de los webhooks de Mercado Pago.
 * https://www.mercadopago.com.ar/developers/es/docs/your-integrations/notifications/webhooks
 */
export function verifyWebhookSignature(opts: {
  signature: string | null;
  requestId: string | null;
  dataId: string | null;
}) {
  if (!env.webhookSecret) return true; // sin secreto configurado no se puede validar
  const { signature, requestId, dataId } = opts;
  if (!signature) return false;
  const parts = Object.fromEntries(
    signature.split(",").map((kv) => kv.split("=").map((s) => s.trim()) as [string, string]),
  );
  const ts = parts.ts;
  const v1 = parts.v1;
  if (!ts || !v1) return false;

  let manifest = "";
  if (dataId) manifest += `id:${/^[a-z0-9]+$/i.test(dataId) ? dataId.toLowerCase() : dataId};`;
  if (requestId) manifest += `request-id:${requestId};`;
  manifest += `ts:${ts};`;

  const expected = createHmac("sha256", env.webhookSecret).update(manifest).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(v1);
  return a.length === b.length && timingSafeEqual(a, b);
}
