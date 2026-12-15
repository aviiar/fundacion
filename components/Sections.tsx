import Link from "next/link";
import type { CSSProperties } from "react";
import { site } from "@/content/site";
import { Arrow, Leaf, Rich, SectionLabel } from "./ui";
import { Reveal } from "./Reveal";

/* ─── Testimonio ─────────────────────────────── */

export function Quote() {
  const q = site.quote;
  return (
    <section className="px-5 py-28 md:px-10 md:py-40" aria-label="Testimonio">
      <Reveal as="figure" className="mx-auto max-w-[1400px] text-center">
        <span
          className="reveal mx-auto grid size-20 place-items-center rounded-full bg-lima text-bosque md:size-24"
          aria-hidden="true"
        >
          <span className="serif-accent -mb-6 text-[5.5rem] leading-none md:text-[7rem]">“</span>
        </span>
        <blockquote className="mt-10 text-[clamp(2rem,4.8vw,4.8rem)] font-semibold leading-[1.02] tracking-[-0.04em] [font-variation-settings:'opsz'_80]">
          <span className="line-mask" style={{ "--d": "100ms" } as CSSProperties}>
            <span>
              <Rich text={q.text} />
            </span>
          </span>
        </blockquote>
        <figcaption className="reveal mt-10" style={{ "--d": "300ms" } as CSSProperties}>
          <span className="font-semibold">{q.author}</span>
          <span className="text-tinta/60"> — {q.role}</span>
        </figcaption>
      </Reveal>
    </section>
  );
}

/* ─── Transparencia ──────────────────────────── */

export function Transparency() {
  const t = site.transparency;
  return (
    <section
      id="transparencia"
      className="border-t border-tinta/15 px-5 py-28 md:px-10 md:py-36"
      aria-labelledby="transparencia-title"
    >
      <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <SectionLabel n="05">Transparencia</SectionLabel>
          <Reveal as="h2" id="transparencia-title" className="display mt-8 text-[clamp(2.6rem,5.6vw,5.6rem)]">
            <span className="line-mask">
              <span>
                <Rich text={t.title} />
              </span>
            </span>
          </Reveal>
          <p className="mt-8 max-w-[40ch] text-lg leading-snug text-tinta/75">{t.text}</p>
          <Link href={t.reportUrl} className="ulink mt-8 inline-flex items-center gap-2 font-semibold">
            Ver balances y memorias <Arrow className="size-4" />
          </Link>
        </div>

        <Reveal className="md:col-span-7 md:pt-24">
          <div className="flex h-24 gap-1.5 md:h-32" role="img" aria-label={t.split.map((s) => `${s.label} ${s.value}%`).join(", ")}>
            {t.split.map((s, i) => (
              <div
                key={s.label}
                className="relative h-full overflow-hidden rounded-[1.25rem]"
                style={{ width: `${s.value}%`, minWidth: "3.5rem" }}
              >
                <div
                  className="grow-x absolute inset-0"
                  style={{ background: s.color, "--d": `${i * 140}ms` } as CSSProperties}
                />
              </div>
            ))}
          </div>
          <dl className="mt-10 grid gap-8 sm:grid-cols-3">
            {t.split.map((s, i) => (
              <div key={s.label} className="reveal" style={{ "--d": `${200 + i * 120}ms` } as CSSProperties}>
                <dt className="flex items-center gap-2 text-tinta/70">
                  <span className="size-3 rounded-full" style={{ background: s.color }} />
                  {s.label}
                </dt>
                <dd className="display mt-2 text-[clamp(3rem,5vw,4.6rem)]">{s.value}%</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Preguntas frecuentes ───────────────────── */

export function Faq() {
  return (
    <section className="bg-hueso/60 px-5 py-28 md:px-10 md:py-36" aria-labelledby="faq-title">
      <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionLabel n="06">Preguntas</SectionLabel>
          <h2 id="faq-title" className="display mt-8 text-[clamp(2.6rem,5vw,5rem)]">
            <Rich text="Lo que nos *preguntan*." />
          </h2>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          {site.faq.map((f) => (
            <details
              key={f.q}
              className="group border-b border-tinta/15 first:border-t [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-7 text-xl font-semibold tracking-tight md:text-2xl">
                {f.q}
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-tinta/20 transition-all duration-500 ease-[var(--ease-expo)] group-open:rotate-45 group-open:border-bosque group-open:bg-bosque group-open:text-lima">
                  <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
                    <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <p className="max-w-[60ch] pb-8 text-lg leading-snug text-tinta/75">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Cierre ─────────────────────────────────── */

export function FinalCta() {
  return (
    <section className="grain relative overflow-hidden bg-lima px-5 py-24 text-bosque md:px-10 md:py-32" aria-label="Sumate">
      <Reveal className="mx-auto flex max-w-[1600px] flex-col gap-12 md:flex-row md:items-end md:justify-between">
        <h2 className="display text-[clamp(3rem,9vw,9.5rem)]">
          <span className="line-mask">
            <span>Lo bueno crece</span>
          </span>
          <span className="line-mask" style={{ "--d": "100ms" } as CSSProperties}>
            <span>
              <Rich text="si lo *compartimos*." accentClassName="serif-accent" />
            </span>
          </span>
        </h2>
        <div className="reveal flex shrink-0 flex-col items-start gap-4" style={{ "--d": "250ms" } as CSSProperties}>
          <Link href="#donar" className="btn btn-primary text-xl !px-8 !py-6">
            Quiero donar
            <Arrow className="arrow size-5" />
          </Link>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(`Sumate a ${site.name}: ${site.url}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="ulink ml-2 inline-flex items-center gap-2 font-semibold"
          >
            <Leaf className="size-4" /> Compartir por WhatsApp
          </a>
        </div>
      </Reveal>
    </section>
  );
}
