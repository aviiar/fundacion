import type { CSSProperties } from "react";
import { site } from "@/content/site";
import { Arrow, BlockTitle } from "./ui";
import { Reveal } from "./Reveal";

const mailto = `mailto:${site.contact.email}?subject=${encodeURIComponent("Alianza empresarial con Sonrisas del Corazón")}`;
const whatsapp = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(
  "Hola, quiero conocer la propuesta de alianza empresarial de Sonrisas del Corazón.",
)}`;

/* ─── Empresas: propuesta, beneficios y transparencia ─── */

export function Alliance() {
  const a = site.alliance;
  return (
    <section id="empresas" className="px-5 py-16 md:px-10 md:py-24 lg:py-[clamp(2.5rem,6.5svh,6rem)]" aria-labelledby="empresas-title">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="lg:col-span-5">
          <p className="label mb-6 flex items-center gap-3 md:mb-8">
            <span className="inline-block h-[3px] w-10 bg-tinta" /> Para empresas
          </p>
          <BlockTitle as="h1" id="empresas-title" className="text-[clamp(2rem,4.4vw,3.8rem)] !leading-[0.98] lg:text-[clamp(2rem,3.4vw,3.8rem)]">
            {a.title}
          </BlockTitle>
          <Reveal as="p" self delay={80} className="mt-6 max-w-[48ch] text-base leading-relaxed text-tinta/85 md:mt-8 md:text-lg">
            {a.why}
          </Reveal>
          <Reveal as="p" self delay={140} className="mt-5 max-w-[48ch] border-l-[3px] border-tinta pl-5 font-display text-base font-bold leading-snug md:text-lg">
            {a.proposal}
          </Reveal>
          <Reveal self delay={200} className="mt-6 md:mt-8">
            <p className="display inline bg-azul px-[0.2em] text-[clamp(1rem,1.6vw,1.35rem)] !leading-[1.5] [box-decoration-break:clone]">
              {a.team}
            </p>
          </Reveal>
          <Reveal self delay={260} className="mt-8 flex flex-wrap gap-3 md:gap-4">
            <a href={mailto} className="btn btn-tinta !px-5 !py-3.5 text-sm md:!px-6 md:!py-4 md:text-base">
              Quiero ser empresa aliada
              <Arrow className="arrow size-5" />
            </a>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-blanco !px-5 !py-3.5 text-sm md:!px-6 md:!py-4 md:text-base">
              WhatsApp
            </a>
          </Reveal>
        </div>

        <div className="lg:col-span-7 lg:pl-6 xl:pl-10">
          <p className="label text-azul-marca">Qué recibe tu empresa</p>
          <Reveal as="ul" className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-2.5 md:gap-3">
            {a.benefits.map((b, i) => (
              <li
                key={b}
                className="reveal flex items-center gap-3 border-[2.5px] border-tinta bg-blanco px-4 py-2.5 transition-[transform,box-shadow] duration-300 ease-[var(--ease-expo)] hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[5px_5px_0_var(--color-azul)] sm:py-3 md:py-4"
                style={{ "--d": `${i * 60}ms` } as CSSProperties}
              >
                <span className="display tabular text-base text-azul-marca md:text-lg">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-[0.88rem] font-bold leading-snug md:text-base">{b}</span>
              </li>
            ))}
          </Reveal>

          <Reveal
            self
            delay={120}
            className="card mt-6 !bg-amarillo p-5 md:mt-8 md:p-6"
            style={{ "--shadow": "var(--color-tinta)" } as CSSProperties}
          >
            <h3 id="transparencia" className="display text-[clamp(1.2rem,1.8vw,1.6rem)]">
              Transparencia y compromiso
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {site.transparency.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-sm font-semibold leading-snug md:text-[0.95rem]">
                  <span className="grid size-6 shrink-0 place-items-center border-2 border-tinta bg-blanco">
                    <svg viewBox="0 0 16 16" className="size-3" fill="none" aria-hidden="true">
                      <path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
                    </svg>
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
