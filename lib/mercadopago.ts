import "server-only";
import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { site } from "@/content/site";
import { padrinos, type Combo, type Perfil } from "@/content/padrinos";
import { montosDelReparto, type Reparto } from "./padrinos";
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
  /** Si es "true", solo cuenta donaciones y padrinazgos hechos desde la web (no todos los cobros de la cuenta). */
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

/** Referencias que crea la web: "don-…" (donación) y "pad-…" (padrino). */
const isWebReference = (ref: string | null) => Boolean(ref && /^(don|pad)-/.test(ref));

/** checkout = API de Mercado Pago · link = solo link de pago · off = sin conectar */
export type PaymentsMode = "checkout" | "link" | "off";
export const paymentsMode = (): PaymentsMode => (env.token ? "checkout" : env.paymentLink ? "link" : "off");

function campaignStartISO() {
  if (env.campaignStart) {
    // "2026-01-01" se toma como medianoche de Argentina, no de Greenwich.
    const v = /^\d{4}-\d{2}-\d{2}$/.test(env.campaignStart) ? `${env.campaignStart}T00:00:00-03:00` : env.campaignStart;
    return new Date(v).toISOString();
  }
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
      if (env.onlyWeb && !isWebReference(p.external_reference)) continue;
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

const STATEMENT = site.name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().slice(0, 22);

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
      statement_descriptor: STATEMENT,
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

/**
 * Padrino: pago único por un año, en cuotas si quien dona quiere.
 * Cada categoría del reparto va como un ítem, así el detalle del cobro en
 * Mercado Pago muestra a quién se apadrinó y en qué se usa cada parte.
 */
export async function createSponsorCheckout(opts: { perfil: Perfil; combo: Combo; reparto: Reparto; origin: string }) {
  const { perfil, combo, reparto, origin } = opts;
  const isPublic = origin.startsWith("https://");
  const reference = `pad-${perfil.id}-${randomUUID()}`;
  const partes = montosDelReparto(combo.amount, reparto);
  const pref = await mp<Preference>("/checkout/preferences", {
    method: "POST",
    headers: { "X-Idempotency-Key": reference },
    body: JSON.stringify({
      items: partes.map((p) => ({
        id: `padrino-${p.id}`,
        title: `${p.label} para ${perfil.nombre} · 1 año (${p.pct} %)`,
        description: `Combo padrino ${combo.name} · ${site.legalName}`,
        category_id: "donations",
        quantity: 1,
        currency_id: "ARS",
        unit_price: p.monto,
      })),
      external_reference: reference,
      statement_descriptor: STATEMENT,
      payment_methods: { installments: padrinos.cuotas },
      back_urls: {
        success: `${origin}/gracias?estado=padrino&ahijado=${perfil.id}`,
        pending: `${origin}/gracias?estado=pendiente`,
        failure: `${origin}/gracias?estado=error`,
      },
      ...(isPublic
        ? { auto_return: "approved", notification_url: `${origin}/api/webhooks/mercadopago?source_news=webhooks` }
        : {}),
      metadata: {
        origen: "web",
        tipo: "padrino",
        ahijado: perfil.id,
        combo: combo.id,
        reparto: partes.map((p) => `${p.id}:${p.pct}`).join(","),
      },
    }),
  });
  return pref.init_point;
}

type Plan = {
  id: string;
  init_point: string;
  reason?: string;
  status?: string;
  auto_recurring?: { frequency?: number; frequency_type?: string; transaction_amount?: number; currency_id?: string };
};

const MONTHLY_REASON = `Donación mensual a ${site.name}`;
/** Planes ya creados en esta instancia, por monto. */
const planCache = new Map<number, string>();

/** Plan cargado a mano en MP_PLANES_MENSUALES para ese monto, si existe. */
export function configuredPlan(amount: number) {
  return parsePlans(env.monthlyPlans).get(amount) ?? null;
}

/** Busca en la cuenta un plan activo de la web con ese monto, para no duplicarlos. */
async function findExistingPlan(amount: number) {
  for (let offset = 0; offset < 1_000; offset += 100) {
    const qs = new URLSearchParams({ status: "active", limit: "100", offset: String(offset) });
    const data = await mp<{ results?: Plan[]; paging?: { total?: number } }>(`/preapproval_plan/search?${qs}`, {
      cache: "no-store",
    });
    const results = data.results ?? [];
    const hit = results.find(
      (p) =>
        p.reason === MONTHLY_REASON &&
        p.auto_recurring?.transaction_amount === amount &&
        p.auto_recurring.currency_id === "ARS" &&
        p.auto_recurring.frequency === 1 &&
        p.auto_recurring.frequency_type === "months",
    );
    if (hit) return hit.init_point;
    if (results.length < 100 || offset + 100 >= (data.paging?.total ?? 0)) break;
  }
  return null;
}

/** Donación mensual: usa un plan configurado, uno ya existente o crea uno nuevo. */
export async function createMonthlyCheckout(amount: number, origin: string) {
  const configured = configuredPlan(amount) ?? planCache.get(amount);
  if (configured) return configured;

  try {
    const existing = await findExistingPlan(amount);
    if (existing) {
      planCache.set(amount, existing);
      return existing;
    }
  } catch (err) {
    console.warn("[mercadopago] no se pudieron listar los planes; se crea uno nuevo", err);
  }

  const plan = await mp<Plan>("/preapproval_plan", {
    method: "POST",
    body: JSON.stringify({
      reason: MONTHLY_REASON,
      auto_recurring: {
        frequency: 1,
        frequency_type: "months",
        transaction_amount: amount,
        currency_id: "ARS",
      },
      back_url: origin.startsWith("https://") ? `${origin}/gracias?estado=mensual` : site.url,
    }),
  });
  planCache.set(amount, plan.init_point);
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

/* ─── Diagnóstico para /estado ───────────────────── */

export type CheckState = "ok" | "warn" | "error" | "off";
export type Check = { id: string; label: string; state: CheckState; detail: string };
export type ConnectionStatus = {
  mode: PaymentsMode;
  /** Mercado Pago aceptó el token. */
  connected: boolean;
  ready: boolean;
  testAccount: boolean;
  webhookUrl: string;
  checks: Check[];
};

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("es-AR", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Argentina/Buenos_Aires" });

/**
 * Revisa la configuración y prueba la conexión con Mercado Pago sin exponer
 * credenciales: solo informa qué está listo y qué falta.
 */
export async function getConnectionStatus(): Promise<ConnectionStatus> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  const webhookUrl = `${siteUrl ?? site.url}/api/webhooks/mercadopago`;
  const checks: Check[] = [];
  let accountOk = false;
  let paymentsOk = false;
  let testAccount = false;

  // 1 · Access token
  if (!env.token) {
    checks.push({
      id: "token",
      label: "Access token",
      state: "error",
      detail: "Falta MP_ACCESS_TOKEN. Sin él, la web no puede crear pagos ni leer lo recaudado.",
    });
  } else if (env.token.startsWith("TEST-")) {
    testAccount = true;
    checks.push({
      id: "token",
      label: "Access token",
      state: "warn",
      detail: "Es un token de prueba (TEST-…): los pagos no son reales. Para cobrar, usá el de producción (APP_USR-…).",
    });
  } else {
    checks.push({ id: "token", label: "Access token", state: "ok", detail: "Cargado (credencial de producción)." });
  }

  // 2 · Cuenta
  if (env.token) {
    try {
      const me = await mp<{ site_id?: string; nickname?: string }>("/users/me", { cache: "no-store" });
      accountOk = true;
      if (me.nickname?.toUpperCase().startsWith("TESTUSER")) testAccount = true;
      if (me.site_id && me.site_id !== "MLA") {
        checks.push({ id: "cuenta", label: "Cuenta de Mercado Pago", state: "warn", detail: `Conectada, pero no es de Argentina (${me.site_id}).` });
      } else if (testAccount) {
        checks.push({ id: "cuenta", label: "Cuenta de Mercado Pago", state: "warn", detail: "Conectada a un usuario de prueba: sirve para probar, no cobra de verdad." });
      } else {
        checks.push({ id: "cuenta", label: "Cuenta de Mercado Pago", state: "ok", detail: "Conectada · Argentina." });
      }
    } catch (err) {
      const msg = String(err);
      checks.push({
        id: "cuenta",
        label: "Cuenta de Mercado Pago",
        state: "error",
        detail: /\b401\b/.test(msg)
          ? "Mercado Pago rechazó el token. Revisá que esté completo y que sea el Access Token (no la Public Key)."
          : "No pudimos conectar con Mercado Pago. Probá de nuevo en unos minutos.",
      });
    }
  } else {
    checks.push({ id: "cuenta", label: "Cuenta de Mercado Pago", state: "off", detail: "Se verifica al cargar el token." });
  }

  // 3 · Lectura de pagos (contador)
  const begin = campaignStartISO();
  if (env.token && accountOk) {
    try {
      const qs = new URLSearchParams({ range: "date_created", begin_date: begin, end_date: "NOW", status: "approved", limit: "1" });
      const data = await mp<MPSearch>(`/v1/payments/search?${qs}`, { cache: "no-store" });
      paymentsOk = true;
      checks.push({
        id: "contador",
        label: "Contador en vivo",
        state: "ok",
        detail: `Lee la cuenta: ${data.paging.total.toLocaleString("es-AR")} cobros aprobados desde el ${fmtDate(begin)}.${env.onlyWeb ? " Suma solo las donaciones hechas desde la web." : ""}`,
      });
    } catch {
      checks.push({ id: "contador", label: "Contador en vivo", state: "error", detail: "El token no puede leer los pagos de la cuenta." });
    }
  } else if (env.token) {
    checks.push({ id: "contador", label: "Contador en vivo", state: "error", detail: "No puede leer la cuenta hasta que Mercado Pago acepte el token." });
  } else {
    checks.push({ id: "contador", label: "Contador en vivo", state: "off", detail: "Mientras tanto muestra datos de ejemplo, marcados como “Vista previa”." });
  }

  // 4 · Webhook
  checks.push(
    env.webhookSecret
      ? { id: "webhook", label: "Avisos de pago (webhook)", state: "ok", detail: "Clave secreta cargada: cada aviso se valida y el contador se actualiza al instante." }
      : {
          id: "webhook",
          label: "Avisos de pago (webhook)",
          state: "warn",
          detail: "Falta MP_WEBHOOK_SECRET. El contador igual se actualiza cada 20 segundos, pero los avisos no se validan.",
        },
  );

  // 5 · URL pública
  checks.push(
    siteUrl?.startsWith("https://")
      ? { id: "url", label: "Dirección del sitio", state: "ok", detail: `${siteUrl} — la vuelta desde Mercado Pago llega a /gracias.` }
      : {
          id: "url",
          label: "Dirección del sitio",
          state: "warn",
          detail: "Falta NEXT_PUBLIC_SITE_URL con https. Sin ella se usa la dirección de cada visita.",
        },
  );

  // 6 · Campaña
  const goalFromEnv = Number(process.env.CAMPAIGN_GOAL) > 0;
  checks.push({
    id: "campania",
    label: "Campaña",
    state: goalFromEnv ? "ok" : "warn",
    detail: `Suma desde el ${fmtDate(begin)} · meta $ ${env.goal.toLocaleString("es-AR")}${goalFromEnv ? "." : " (valor de ejemplo: definí CAMPAIGN_GOAL)."}`,
  });

  // 7 · Mensual
  const plans = parsePlans(env.monthlyPlans).size;
  checks.push({
    id: "mensual",
    label: "Donación mensual",
    state: env.token || plans ? "ok" : "off",
    detail: plans
      ? `${plans} plan(es) cargados en MP_PLANES_MENSUALES; el resto de los montos se crea solo.`
      : env.token
        ? "Cada monto crea su plan la primera vez y después se reutiliza."
        : "Se activa con el token.",
  });

  // 8 · Padrinos
  checks.push(
    padrinos.ejemplo
      ? {
          id: "padrinos",
          label: "Padrinos",
          state: "warn",
          detail:
            "Los perfiles son de ejemplo: la web no cobra padrinazgos y ofrece escribir por WhatsApp. Cargá los reales (con autorización de cada familia) en content/padrinos.ts y poné ejemplo: false.",
        }
      : {
          id: "padrinos",
          label: "Padrinos",
          state: env.token ? "ok" : "off",
          detail: env.token
            ? `${padrinos.perfiles.length} perfiles · pago único en hasta ${padrinos.cuotas} cuotas; el reparto se ve en el detalle de cada cobro.`
            : "Se activa con el token. Mientras tanto ofrece escribir por WhatsApp.",
        },
  );

  // 9 · Link de respaldo
  if (env.paymentLink) {
    checks.push({
      id: "link",
      label: "Link de pago de respaldo",
      state: env.token ? "ok" : "warn",
      detail: env.token
        ? "Cargado. Solo se usa si se quita el token."
        : "Activo: el botón Donar abre este link. El monto lo elige quien dona en Mercado Pago y el contador no lo ve sin token.",
    });
  }

  // El token "cargado" no alcanza si Mercado Pago lo rechaza.
  if (env.token && !accountOk) {
    const t = checks.find((c) => c.id === "token");
    if (t) Object.assign(t, { state: "error", detail: "Cargado, pero Mercado Pago no lo acepta (ver abajo)." });
  }

  return {
    mode: paymentsMode(),
    connected: accountOk,
    ready: Boolean(env.token) && accountOk && paymentsOk && !testAccount,
    testAccount,
    webhookUrl,
    checks,
  };
}
