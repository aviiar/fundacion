"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { site } from "@/content/site";
import { useLiveTotals } from "@/lib/live-store";
import { formatARS, formatNumber, timeAgo } from "@/lib/format";
import { Odometer } from "./Odometer";

/** Tarjeta del contador en vivo (cuenta de Mercado Pago de la fundación). */
export function LiveCounter() {
  const live = useLiveTotals();
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 10_000);
    return () => clearInterval(t);
  }, []);

  const goal = live?.goal ?? site.campaign.goal;
  const pct = live ? Math.min(100, (live.total / goal) * 100) : 0;

  return (
    <div className="card p-5 md:p-7" style={{ "--shadow": "var(--color-tinta)" } as CSSProperties}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="label flex items-center gap-2" aria-live="polite">
          <span className="live-dot text-rojo" />
          {live ? `En vivo · ${timeAgo(live.updatedAt, now)}` : "Conectando…"}
        </p>
        {live?.mode === "demo" && (
          <span className="label border-2 border-tinta bg-amarillo px-1.5 py-0.5 !text-[0.58rem]">Vista previa · datos de ejemplo</span>
        )}
      </div>

      <p className="mt-4 text-sm font-semibold text-tinta/70 md:mt-5">Llevamos recaudado en la {site.campaign.name}</p>
      <Odometer value={live?.total ?? null} className="display mt-1 text-[clamp(2.1rem,9.5vw,3rem)] !leading-[0.95] sm:text-[clamp(2.6rem,4.6vw,4rem)]" />

      <div className="mt-5">
        <div className="h-4 border-[2.5px] border-tinta bg-nube">
          <div className="h-full bg-rojo transition-[width] duration-[1800ms] ease-[var(--ease-expo)]" style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-2 flex flex-wrap justify-between gap-x-3 gap-y-1 text-xs font-semibold md:text-sm">
          <span className="tabular">
            <strong className="font-display font-black">{pct.toFixed(1).replace(".", ",")}%</strong> de la meta
          </span>
          <span className="tabular">Meta {formatARS(goal)}</span>
        </div>
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-[2.5px] border-[2.5px] border-tinta bg-tinta sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
        <Stat label="Donaciones" value={live ? formatNumber(live.count) : "—"} />
        <Stat label="Última" value={live ? timeAgo(live.lastDonationAt, now) : "—"} />
        <Stat className="col-span-2 sm:col-span-1 lg:col-span-2 xl:col-span-1" label="Falta" value={live ? formatARS(Math.max(0, goal - live.total)) : "—"} />
      </dl>
    </div>
  );
}

function Stat({ label, value, className = "" }: { label: string; value: string; className?: string }) {
  return (
    <div className={`min-w-0 bg-blanco px-3.5 py-3 ${className}`}>
      <dt className="label text-tinta/60">{label}</dt>
      <dd className="tabular mt-1 truncate font-display text-base font-black md:text-lg">{value}</dd>
    </div>
  );
}
