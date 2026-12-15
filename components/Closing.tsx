import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { site } from "@/content/site";
import auto from "@/assets/fotos/auto-ultima-quimio.jpg";
import river from "@/assets/fotos/camiseta-river.jpg";
import boca from "@/assets/fotos/camiseta-boca.jpg";
import abrazo from "@/assets/fotos/abrazo.jpg";
import grupo from "@/assets/fotos/grupo-ultima-quimio.jpg";
import granja from "@/assets/fotos/granja.jpg";
import stitch from "@/assets/fotos/stitch.jpg";
import festejo from "@/assets/fotos/festejo-ultima-quimio.jpg";
import { Arrow, BlockTitle, Heart, Ribbon } from "./ui";
import { Reveal } from "./Reveal";

const STRIP = [
  { src: river, alt: "Un nene muestra una camiseta de River firmada." },
  { src: auto, alt: "Un auto decorado con globos y el cartel “Mi última quimio”." },
  { src: festejo, alt: "Festejo de última quimio con bailarinas." },
  { src: boca, alt: "Un nene internado con la camiseta de Boca." },
  { src: stitch, alt: "Stitch abraza a un nene." },
  { src: granja, alt: "Encuentro con La Granja de Zenón." },
  { src: grupo, alt: "Festejo de última quimio en el hospital." },
  { src: abrazo, alt: "Voluntarias abrazan a una nena con tutú." },
];

/* ─── Construyamos juntos lo que viene ────────── */

export function Closing() {
  const c = site.closing;
  return (
    <section id="juntos" className="relative overflow-hidden pt-24 md:pt-36" aria-labelledby="juntos-title">
      <div className="px-5 md:px-10">
        <Reveal className="relative mx-auto max-w-[1100px] text-center">
          <Ribbon className="reveal mx-auto h-20 w-auto md:h-24" />
          <h2 id="juntos-title" className="display mt-8 text-[clamp(2.4rem,6.4vw,6rem)]">
            <span className="line-mask">
              <span>Construyamos juntos</span>
            </span>
            <span className="line-mask" style={{ "--d": "100ms" } as CSSProperties}>
              <span>
                <span className="highlight">lo que viene</span>
              </span>
            </span>
          </h2>
          <p className="reveal mx-auto mt-10 max-w-[52ch] text-lg leading-relaxed text-tinta/85 md:text-xl" style={{ "--d": "150ms" } as CSSProperties}>
            {c.text} {c.how}
          </p>
          <p className="reveal mx-auto mt-8 max-w-[34ch] font-display text-[clamp(1.25rem,2.2vw,1.8rem)] font-extrabold leading-snug text-azul-marca" style={{ "--d": "220ms" } as CSSProperties}>
            {c.invite}
          </p>
          <p className="reveal mt-6 text-lg font-semibold" style={{ "--d": "280ms" } as CSSProperties}>
            {c.sign}
          </p>
          <div className="reveal mt-12 flex flex-wrap justify-center gap-4" style={{ "--d": "340ms" } as CSSProperties}>
            <Link href="/#donar" className="btn btn-rojo !px-6 !py-4">
              <Heart className="size-5" />
              Donar ahora
            </Link>
            <Link href="/#empresas" className="btn btn-amarillo !px-6 !py-4" style={{ "--shadow": "var(--color-tinta)" } as CSSProperties}>
              Sumá tu empresa
              <Arrow className="arrow size-5" />
            </Link>
          </div>
        </Reveal>
      </div>

      {/* Tira de fotos que corre */}
      <div className="marquee mt-24 overflow-hidden border-y-[3px] border-tinta bg-tinta py-4 md:mt-32">
        <ul className="marquee-track [animation-duration:60s]">
          {[...STRIP, ...STRIP].map((p, i) => (
            <li key={i} className="relative mr-4 h-44 w-36 shrink-0 overflow-hidden md:h-64 md:w-52" aria-hidden={i >= STRIP.length}>
              <Image src={p.src} alt={i >= STRIP.length ? "" : p.alt} fill sizes="(min-width: 768px) 208px, 144px" className="object-cover" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─── Preguntas frecuentes ────────────────────── */

export function Faq() {
  return (
    <section id="preguntas" className="px-5 py-24 md:px-10 md:py-36" aria-labelledby="faq-title">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <BlockTitle id="faq-title" block="amarillo" className="text-[clamp(2.2rem,8.6vw,4.6rem)] lg:sticky lg:top-28 lg:text-[clamp(2.4rem,3.9vw,4.2rem)]">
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
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-[clamp(1.1rem,1.7vw,1.4rem)] font-extrabold leading-snug transition-colors hover:text-azul-marca md:py-7">
                {f.q}
                <span className="grid size-10 shrink-0 place-items-center border-[2.5px] border-tinta bg-blanco transition-[transform,background-color] duration-500 ease-[var(--ease-expo)] group-open:rotate-45 group-open:bg-amarillo">
                  <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
                    <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="2.2" />
                  </svg>
                </span>
              </summary>
              <p className="max-w-[62ch] pb-8 pr-14 text-lg leading-relaxed text-tinta/80">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
