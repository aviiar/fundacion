"use client";

import Link from "next/link";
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
      className="group block rounded-[1.5rem] bg-bosque p-5 text-papel transition-transform duration-500 ease-[var(--ease-expo)] hover:-rotate-1 hover:scale-[1.02]"
      aria-label="Ver el contador de donaciones en vivo"
    >
      <div className="flex items-center justify-between">
        <p className="label flex items-center gap-2 text-lima">
          <span className="live-dot" /> En vivo
        </p>
        <Arrow className="size-4 -rotate-45 text-papel/60 transition-transform duration-500 group-hover:rotate-0" />
      </div>
      <p className="mt-4 text-sm text-papel/60">Recaudado · {site.campaign.name}</p>
      <Odometer value={live?.total ?? null} className="display mt-1 text-[2.1rem] !leading-none text-lima" />
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-papel/15">
        <div
          className="h-full rounded-full bg-lima transition-[width] duration-[1600ms] ease-[var(--ease-expo)]"
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="mt-2 flex justify-between text-xs text-papel/60">
        <span className="tabular">{pct.toFixed(0)}% de la meta</span>
        <span className="tabular">{formatARS(goal)}</span>
      </p>
    </Link>
  );
}
