import { padrinos, type CategoriaId, type Perfil } from "@/content/padrinos";

/** Porcentaje por categoría, de a 10. `libre` es lo que decide la fundación. */
export type Reparto = Record<CategoriaId | "libre", number>;
export type RepartoKey = keyof Reparto;

const PASO = 10;
export const REPARTO_KEYS: RepartoKey[] = [...padrinos.categorias.map((c) => c.id), "libre"];

export function repartoInicial(): Reparto {
  const r = Object.fromEntries(REPARTO_KEYS.map((k) => [k, 0])) as Reparto;
  Object.assign(r, padrinos.repartoInicial);
  r.libre = 100 - padrinos.categorias.reduce((s, c) => s + r[c.id], 0);
  return r;
}

/**
 * Suma o resta 10 % a una categoría y mantiene el total en 100:
 * lo que se resta pasa a "lo que más necesite"; lo que se suma sale primero
 * de ahí y, si no queda, de la categoría con más porcentaje.
 */
export function ajustarReparto(r: Reparto, id: CategoriaId, delta: 1 | -1): Reparto {
  const next = { ...r };
  if (delta < 0) {
    if (next[id] < PASO) return r;
    next[id] -= PASO;
    next.libre += PASO;
    return next;
  }
  if (next[id] >= 100) return r;
  let from: RepartoKey | null = next.libre >= PASO ? "libre" : null;
  if (!from) {
    for (const c of padrinos.categorias) {
      if (c.id !== id && next[c.id] >= PASO && (!from || next[c.id] > next[from])) from = c.id;
    }
  }
  if (!from) return r;
  next[from] -= PASO;
  next[id] += PASO;
  return next;
}

/** Valida un reparto que llega del navegador. Devuelve null si no es válido. */
export function parseReparto(raw: unknown): Reparto | null {
  if (!raw || typeof raw !== "object") return null;
  const src = raw as Record<string, unknown>;
  if (Object.keys(src).some((k) => !REPARTO_KEYS.includes(k as RepartoKey))) return null;
  const r = {} as Reparto;
  for (const k of REPARTO_KEYS) {
    const v = src[k] ?? 0;
    if (typeof v !== "number" || !Number.isInteger(v) || v < 0 || v > 100 || v % PASO !== 0) return null;
    r[k] = v;
  }
  return REPARTO_KEYS.reduce((s, k) => s + r[k], 0) === 100 ? r : null;
}

/** Monto de cada parte, en pesos enteros; la última absorbe el redondeo. */
export function montosDelReparto(amount: number, r: Reparto) {
  const partes = REPARTO_KEYS.filter((k) => r[k] > 0).map((k) => ({
    id: k,
    label: labelDe(k),
    pct: r[k],
    monto: Math.round((amount * r[k]) / 100),
  }));
  const diff = amount - partes.reduce((s, p) => s + p.monto, 0);
  if (partes.length) partes[partes.length - 1].monto += diff;
  return partes;
}

export function labelDe(k: RepartoKey) {
  return k === "libre" ? padrinos.libre.label : (padrinos.categorias.find((c) => c.id === k)?.label ?? k);
}

/** "Juguetes 30 %, Remedios 30 %, …" */
export function describirReparto(r: Reparto) {
  return REPARTO_KEYS.filter((k) => r[k] > 0)
    .map((k) => `${labelDe(k)} ${r[k]} %`)
    .join(", ");
}

export const perfilPorId = (id: unknown): Perfil | undefined =>
  padrinos.perfiles.find((p) => p.id === id);

export const comboPorId = (id: unknown) => padrinos.combos.find((c) => c.id === id);

/** "Conocer el mar" → "conocer el mar" (solo la primera letra). */
export const lcFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
