"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { site } from "@/content/site";
import { SectionLabel } from "./ui";
import { Reveal } from "./Reveal";

/**
 * Manifiesto que se "enciende" palabra por palabra a medida que scrolleás.
 * Las palabras entre *asteriscos* van en serif itálica verde.
 */
export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);

  const tokens = site.manifesto.split(/\s+/).map((w) => {
    const m = w.match(/^\*([^*]+)\*(.*)$/);
    return m ? { accent: m[1], rest: m[2] } : { accent: "", rest: w };
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>("[data-w]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      words.forEach((w) => (w.style.opacity = "1"));
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.35;
      const p = Math.min(1, Math.max(0, (start - r.top) / (r.height + start - end)));
      const lit = p * words.length * 1.15;
      words.forEach((w, i) => {
        const o = Math.min(1, Math.max(0.16, lit - i));
        w.style.opacity = String(o);
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="nosotros" className="relative px-5 py-28 md:px-10 md:py-40" aria-labelledby="nosotros-title">
      <div className="mx-auto grid max-w-[1600px] gap-10 md:grid-cols-12">
        <div className="md:col-span-3">
          <SectionLabel n="01" className="md:sticky md:top-28">
            <span id="nosotros-title">Nosotros</span>
          </SectionLabel>
        </div>
        <p
          ref={ref}
          className="text-[clamp(1.9rem,4.3vw,4.4rem)] font-semibold leading-[1.04] tracking-[-0.035em] [font-variation-settings:'opsz'_72] md:col-span-9"
        >
          {tokens.map((t, i) => (
            <span key={i}>
              <span data-w className="transition-opacity duration-300" style={{ opacity: 0.16 }}>
                {t.accent && <em className="serif-accent text-[1.08em] text-verde">{t.accent}</em>}
                {t.rest}
              </span>{" "}
            </span>
          ))}
        </p>
      </div>

      <Reveal className="mx-auto mt-24 grid max-w-[1600px] grid-cols-2 border-t border-tinta/15 md:mt-36 md:grid-cols-4">
        {site.stats.map((s, i) => (
          <div
            key={s.label}
            className={`reveal border-tinta/15 py-8 pr-4 md:py-10 ${i % 2 ? "border-l pl-5 md:pl-8" : ""} ${
              i > 1 ? "border-t md:border-t-0" : ""
            } ${i === 2 ? "md:border-l md:pl-8" : ""}`}
            style={{ "--d": `${i * 90}ms` } as CSSProperties}
          >
            <p className="display text-[clamp(3rem,7vw,6.5rem)] text-verde">{s.value}</p>
            <p className="label mt-3 opacity-70">{s.label}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
