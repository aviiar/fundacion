"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import { site } from "@/content/site";
import { useLiveTotals } from "@/lib/live-store";
import { formatARS, formatNumber, timeAgo } from "@/lib/format";
import { Odometer } from "./Odometer";
import { Arrow, Rich, SectionLabel } from "./ui";
import { Reveal, useInView } from "./Reveal";

const COLS = 20;
const DOTS = 400; // cada punto = 0,25 % de la meta

export function LiveImpact() {
  const live = useLiveTotals();
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 10_000);
    return () => clearInterval(t);
  }, []);

  const goal = live?.goal ?? site.campaign.goal;
  const pct = live ? Math.min(100, (live.total / goal) * 100) : 0;

  return (
    <section
      id="impacto"
      className="on-dark grain grain-dark relative overflow-hidden bg-bosque px-5 py-28 text-papel md:px-10 md:py-36"
      aria-labelledby="impacto-title"
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SectionLabel n="02" className="text-papel/80">
            Impacto en vivo
          </SectionLabel>
          <p className="label flex items-center gap-2 text-lima" aria-live="polite">
            <span className="live-dot" />
            {live ? `Actualizado ${timeAgo(live.updatedAt, now)}` : "Conectando…"}
            {live?.mode === "demo" && (
              <span className="ml-2 rounded-full bg-papel/10 px-2.5 py-1 text-papel/70">Vista previa · datos de ejemplo</span>
            )}
          </p>
        </div>

        <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal as="h2" id="impacto-title" className="display text-[clamp(2.4rem,5vw,4.6rem)]">
              <span className="line-mask">
                <span>
                  <Rich text="Lo que estamos" accentClassName="serif-accent text-lima" />
                </span>
              </span>
              <span className="line-mask" style={{ "--d": "100ms" } as CSSProperties}>
                <span>
                  <Rich text="logrando *juntos*." accentClassName="serif-accent text-lima" />
                </span>
              </span>
            </Reveal>

            <div className="mt-14">
              <p className="text-papel/60">Llevamos recaudado en la {site.campaign.name}</p>
              <Odometer
                value={live?.total ?? null}
                className="display mt-3 text-[clamp(3.1rem,9.4vw,9.5rem)] !leading-[0.95] text-lima"
              />
            </div>

            <div className="mt-10">
              <div className="relative h-3 overflow-hidden rounded-full bg-papel/10">
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-lima transition-[width] duration-[1800ms] ease-[var(--ease-expo)]"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <div className="mt-3 flex justify-between text-sm text-papel/70">
                <span className="tabular">
                  <strong className="font-semibold text-papel">{pct.toFixed(1).replace(".", ",")}%</strong> de la meta
                </span>
                <span className="tabular">Meta {formatARS(goal)}</span>
              </div>
            </div>

            <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[1.25rem] bg-papel/10 sm:grid-cols-3">
              <Stat label="Donaciones" value={live ? formatNumber(live.count) : "—"} />
              <Stat label="Última donación" value={live ? timeAgo(live.lastDonationAt, now) : "—"} />
              <Stat
                className="col-span-2 sm:col-span-1"
                label="Falta para la meta"
                value={live ? formatARS(Math.max(0, goal - live.total)) : "—"}
              />
            </dl>
          </div>

          <div className="flex flex-col justify-between gap-10 lg:col-span-5 lg:pl-6">
            <DotField pct={pct} />
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="#donar" className="btn btn-lima text-lg !px-7 !py-5">
                Sumá tu aporte
                <Arrow className="arrow size-5" />
              </Link>
              <p className="max-w-[30ch] text-sm text-papel/60">
                Conectado a la cuenta de Mercado Pago de la fundación. Cada donación aprobada se suma sola.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value, className = "" }: { label: string; value: string; className?: string }) {
  return (
    <div className={`bg-bosque p-5 md:p-6 ${className}`}>
      <dt className="label text-papel/50">{label}</dt>
      <dd className="tabular mt-2 text-2xl font-semibold tracking-tight md:text-3xl">{value}</dd>
    </div>
  );
}

/** Campo de 400 puntos: cada uno es un 0,25 % de la meta. */
function DotField({ pct }: { pct: number }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const filled = inView ? Math.floor((pct / 100) * DOTS) : 0;

  return (
    <figure ref={ref}>
      <div
        className="grid gap-[clamp(4px,0.7vw,9px)]"
        style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
        role="img"
        aria-label={`${Math.round(pct)} % de la meta alcanzado`}
      >
        {Array.from({ length: DOTS }, (_, i) => {
          const on = i < filled;
          const last = on && i === filled - 1;
          return (
            <span
              key={i}
              className="aspect-square rounded-full transition-[background-color,box-shadow,transform] duration-700"
              style={{
                backgroundColor: on ? "var(--color-lima)" : "transparent",
                boxShadow: on ? undefined : "inset 0 0 0 1.5px rgb(245 243 236 / 0.16)",
                transitionDelay: inView ? `${Math.min(i, 260) * 6}ms` : "0ms",
                animation: last ? "dot-pulse 1.8s ease-in-out infinite" : undefined,
              }}
            />
          );
        })}
      </div>
      <figcaption className="label mt-5 flex items-center gap-2 text-papel/50">
        <span className="inline-block size-2 rounded-full bg-lima" /> = 0,25 % de la meta
      </figcaption>
    </figure>
  );
}
