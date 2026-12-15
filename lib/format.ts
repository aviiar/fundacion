const ars = new Intl.NumberFormat("es-AR", { maximumFractionDigits: 0 });

/** 12480350 → "12.480.350" */
export function formatNumber(n: number) {
  return ars.format(Math.round(n));
}

/** 12480350 → "$ 12.480.350" */
export function formatARS(n: number) {
  return `$ ${formatNumber(n)}`;
}

/** 12480350 → "$12,5 M" */
export function formatCompact(n: number) {
  if (n >= 1_000_000) {
    return `$${(n / 1_000_000).toLocaleString("es-AR", { maximumFractionDigits: 1 })} M`;
  }
  if (n >= 1_000) {
    return `$${Math.round(n / 1_000).toLocaleString("es-AR")} mil`;
  }
  return `$${formatNumber(n)}`;
}

/** Fecha ISO → "hace 3 min" */
export function timeAgo(iso: string | null | undefined, now = Date.now()) {
  if (!iso) return "—";
  const diff = Math.max(0, now - new Date(iso).getTime());
  const s = Math.floor(diff / 1000);
  if (s < 45) return "recién";
  const m = Math.floor(s / 60);
  if (m < 60) return `hace ${Math.max(1, m)} min`;
  const h = Math.floor(m / 60);
  if (h < 24) return `hace ${h} h`;
  const d = Math.floor(h / 24);
  return d === 1 ? "ayer" : `hace ${d} días`;
}
