"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { useLiveTotals } from "@/lib/live-store";
import { formatARS } from "@/lib/format";
import { site } from "@/content/site";
import { Odometer } from "./Odometer";
import { Arrow } from "./ui";

export function HeroLiveCard() {
  const live = useLiveTotals();
  const goal = live?.goal ?? site.campaign.goal;
  const pct = live ? Math.min(100, (live.total / goal) * 100) : 0;

  return (
    <Link
      href="#impacto"
      className="card group block p-5 transition-transform duration-500 ease-[var(--ease-expo)] hover:-translate-y-1"
      style={{ "--shadow": "var(--color-amarillo)" } as CSSProperties}
      aria-label="Ver el contador de donaciones en vivo"
    >
      <div className="flex items-center justify-between">
        <p className="label flex items-center gap-2">
          <span className="live-dot text-rojo" /> En vivo
        </p>
        <Arrow className="size-4 -rotate-45 transition-transform duration-500 group-hover:rotate-0" />
      </div>
      <p className="mt-3 text-sm text-tinta/70">Recaudado · {site.campaign.name}</p>
      {live?.mode === "demo" && (
        <p className="label mt-2 inline-block border-2 border-tinta bg-amarillo px-1.5 py-0.5 !text-[0.58rem]">Vista previa · datos de ejemplo</p>
      )}
      <Odometer value={live?.total ?? null} className="display mt-1 text-[2rem] !leading-none" />
      <div className="mt-4 h-3 border-2 border-tinta bg-blanco">
        <div
          className="h-full bg-rojo transition-[width] duration-[1600ms] ease-[var(--ease-expo)]"
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="mt-2 flex justify-between text-xs font-semibold text-tinta/70">
        <span className="tabular">{pct.toFixed(0)}% de la meta</span>
        <span className="tabular">{formatARS(goal)}</span>
      </p>
    </Link>
  );
}
