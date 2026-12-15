"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import { site } from "@/content/site";
import { useLiveTotals } from "@/lib/live-store";
import { formatARS, formatNumber, timeAgo } from "@/lib/format";
import { Odometer } from "./Odometer";
import { Arrow, HEART_PATH } from "./ui";
import { Reveal, useInView } from "./Reveal";

const COLS = 10;
const HEARTS = 100; // cada corazón = 1 % de la meta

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
      className="relative overflow-hidden border-y-[3px] border-tinta bg-azul px-5 py-24 md:px-10 md:py-32"
      aria-labelledby="impacto-title"
    >
      <div className="relative mx-auto grid max-w-[1600px] grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-10">
        {/* Texto de impacto */}
        <div className="lg:col-span-5">
          <Reveal as="h2" id="impacto-title" className="display relative isolate text-[clamp(2.4rem,6vw,5.5rem)]">
            <span aria-hidden="true" className="block-grow absolute -left-[0.3em] -top-[0.3em] -z-10 size-[1.5em] bg-amarillo" />
            Nuestro impacto
          </Reveal>
          {site.impact.map((p, i) => (
            <Reveal key={i} as="p" self delay={i * 90} className="mt-8 text-lg font-semibold leading-relaxed text-tinta">
              {p}
            </Reveal>
          ))}
          <Reveal as="p" self delay={200} className="mt-8 border-l-[3px] border-tinta pl-5 font-display text-lg font-extrabold uppercase leading-snug">
            {site.impactNext}
          </Reveal>
        </div>

        {/* Contador en vivo */}
        <Reveal self delay={120} className="lg:col-span-7">
          <div className="card p-6 md:p-10" style={{ "--shadow": "var(--color-tinta)" } as CSSProperties}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="label flex items-center gap-2" aria-live="polite">
                <span className="live-dot text-rojo" />
                {live ? `En vivo · actualizado ${timeAgo(live.updatedAt, now)}` : "Conectando…"}
              </p>
              {live?.mode === "demo" && (
                <span className="label border-2 border-tinta bg-amarillo px-2 py-1 !text-[0.62rem]">Vista previa · datos de ejemplo</span>
              )}
            </div>

            <p className="mt-8 font-semibold text-tinta/70">Llevamos recaudado en la {site.campaign.name}</p>
            <Odometer value={live?.total ?? null} className="display mt-2 text-[clamp(2.1rem,10vw,4rem)] !leading-[0.95] sm:text-[clamp(3rem,7vw,4.6rem)] xl:text-[5.2rem]" />

            <div className="mt-8">
              <div className="h-5 border-[2.5px] border-tinta bg-nube">
                <div
                  className="h-full bg-rojo transition-[width] duration-[1800ms] ease-[var(--ease-expo)]"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <div className="mt-3 flex flex-wrap justify-between gap-2 text-sm font-semibold">
                <span className="tabular">
                  <strong className="font-display font-black">{pct.toFixed(1).replace(".", ",")}%</strong> de la meta
                </span>
                <span className="tabular">Meta {formatARS(goal)}</span>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-[1fr_auto] md:items-end lg:grid-cols-1 xl:grid-cols-[1fr_auto]">
              <dl className="grid grid-cols-2 gap-[2.5px] border-[2.5px] border-tinta bg-tinta sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3 xl:grid-cols-1">
                <Stat label="Donaciones" value={live ? formatNumber(live.count) : "—"} />
                <Stat label="Última donación" value={live ? timeAgo(live.lastDonationAt, now) : "—"} />
                <Stat
                  className="col-span-2 sm:col-span-1"
                  label="Falta para la meta"
                  value={live ? formatARS(Math.max(0, goal - live.total)) : "—"}
                />
              </dl>
              <HeartField pct={pct} />
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="#donar" className="btn btn-rojo !px-6 !py-4" style={{ "--shadow": "var(--color-amarillo)" } as CSSProperties}>
                Sumá tu aporte
                <Arrow className="arrow size-5" />
              </Link>
              <p className="max-w-[34ch] text-sm font-semibold text-tinta/65">
                Conectado a la cuenta de Mercado Pago de la fundación. Cada donación aprobada se suma sola.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Stat({ label, value, className = "" }: { label: string; value: string; className?: string }) {
  return (
    <div className={`bg-blanco p-4 md:px-5 ${className}`}>
      <dt className="label text-tinta/60">{label}</dt>
      <dd className="tabular mt-1.5 font-display text-xl font-black md:text-2xl lg:text-lg xl:text-2xl">{value}</dd>
    </div>
  );
}

/** 100 corazones: cada uno es un 1 % de la meta. */
function HeartField({ pct }: { pct: number }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const filled = inView ? Math.floor(pct) : 0;

  return (
    <figure ref={ref} className="w-full max-w-[19rem] md:w-[19rem] lg:w-full xl:w-[19rem]">
      <div
        className="grid gap-[3px]"
        style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
        role="img"
        aria-label={`${Math.round(pct)} % de la meta alcanzado`}
      >
        {Array.from({ length: HEARTS }, (_, i) => {
          const on = i < filled;
          const last = on && i === filled - 1;
          return (
            <svg
              key={i}
              viewBox="0 0 24 24"
              className={`aspect-square w-full transition-[color,transform] duration-500 ${last ? "beat" : ""}`}
              style={{
                color: on ? "var(--color-rojo)" : "var(--color-nube)",
                transitionDelay: inView ? `${Math.min(i, 100) * 12}ms` : "0ms",
              }}
              aria-hidden="true"
            >
              <path d={HEART_PATH} fill="currentColor" stroke={on ? "none" : "rgb(17 17 17 / 0.18)"} strokeWidth="1.2" />
            </svg>
          );
        })}
      </div>
      <figcaption className="label mt-3 flex items-center gap-2 text-tinta/60">
        <svg viewBox="0 0 24 24" className="size-3 text-rojo" aria-hidden="true">
          <path d={HEART_PATH} fill="currentColor" />
        </svg>
        = 1 % de la meta
      </figcaption>
    </figure>
  );
}
