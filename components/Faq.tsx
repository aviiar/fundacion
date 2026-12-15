import type { CSSProperties } from "react";
import { site } from "@/content/site";
import { BlockTitle } from "./ui";
import { Reveal } from "./Reveal";

/* ─── Preguntas frecuentes ────────────────────── */

export function Faq() {
  return (
    <section id="preguntas" className="px-5 py-16 md:px-10 md:py-24 lg:py-[clamp(2.5rem,6.5svh,6rem)]" aria-labelledby="faq-title">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <BlockTitle id="faq-title" block="amarillo" className="text-[clamp(2rem,4.4vw,3.6rem)] lg:text-[clamp(2rem,3.2vw,3.6rem)]">
            Preguntas
            <br />
            frecuentes
          </BlockTitle>
        </div>
        <Reveal className="border-t-[3px] border-tinta lg:col-span-7 lg:col-start-6">
          {site.faq.map((f, i) => (
            <details
              key={f.q}
              className="reveal group border-b-[1.5px] border-tinta/25 [&_summary::-webkit-details-marker]:hidden"
              style={{ "--d": `${i * 60}ms` } as CSSProperties}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-4 font-display text-base font-extrabold leading-snug transition-colors hover:text-azul-marca md:py-5 md:text-[1.15rem]">
                {f.q}
                <span className="grid size-8 shrink-0 place-items-center border-[2.5px] border-tinta bg-blanco transition-[transform,background-color] duration-500 ease-[var(--ease-expo)] group-open:rotate-45 group-open:bg-amarillo md:size-9">
                  <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
                    <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="2.2" />
                  </svg>
                </span>
              </summary>
              <p className="max-w-[62ch] pb-5 pr-12 text-[0.95rem] leading-relaxed text-tinta/80 md:text-base">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
