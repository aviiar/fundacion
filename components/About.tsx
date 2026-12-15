import type { CSSProperties } from "react";
import { site } from "@/content/site";
import grupo from "@/assets/fotos/grupo-ultima-quimio.jpg";
import payaso from "@/assets/fotos/payaso.jpg";
import { BlockTitle, Heart, Photo } from "./ui";
import { Reveal } from "./Reveal";
import { LitText } from "./LitText";

/* ─── Quiénes somos + misión: una sola pantalla ─── */

export function About() {
  const a = site.about;
  return (
    <section id="nosotros" className="relative px-5 py-16 md:px-10 md:py-24 lg:py-[clamp(2.5rem,6.5svh,6rem)]" aria-labelledby="nosotros-title">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="lg:col-span-7 lg:pr-6">
          <BlockTitle id="nosotros-title" className="text-[clamp(2.1rem,5vw,4.2rem)]">
            Quiénes somos
          </BlockTitle>

          <LitText
            text={a.intro}
            className="mt-8 max-w-[26ch] font-display text-[clamp(1.4rem,2.5vw,2.35rem)] font-extrabold leading-[1.12] tracking-[-0.015em] md:mt-10"
          />

          <Reveal className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6 md:mt-10 md:gap-7">
            <span className="relative isolate inline-flex shrink-0 items-end gap-2">
              <span
                aria-hidden="true"
                className="block-grow absolute -bottom-2 -right-2 -z-10 h-[62%] w-[85%] bg-amarillo"
                style={{ "--origin": "right bottom" } as CSSProperties}
              />
              <span className="display tabular text-[clamp(4.2rem,8vw,6.5rem)] !leading-[0.8] tracking-[-0.04em]">{site.years}</span>
              <span className="display pb-1 text-[clamp(1.1rem,1.8vw,1.6rem)]">años</span>
            </span>
            <p className="reveal max-w-[40ch] text-base font-semibold leading-snug text-tinta/80 md:text-lg">{a.summary}</p>
          </Reveal>

          <Reveal self delay={120} className="mt-8 border-l-[3px] border-tinta pl-5 md:mt-10">
            <p className="label text-azul-marca">Nuestra misión</p>
            <p className="mt-2 max-w-[56ch] text-base leading-relaxed text-tinta/85 md:text-lg">{a.mission}</p>
            <p className="mt-3 flex items-start gap-2.5 font-display text-sm font-extrabold uppercase leading-snug tracking-wide md:text-base">
              <Heart className="beat mt-0.5 size-5 shrink-0 text-rojo" />
              {a.missionClose}
            </p>
          </Reveal>
        </div>

        {/* Collage de fotos */}
        <div className="relative grid grid-cols-12 pb-4 lg:col-span-5">
          <Photo
            src={grupo}
            alt="Festejo de última quimio en el hospital: chicos, familias y voluntarios junto a Stitch."
            className="col-[1/8] row-start-1 lg:col-[1/9]"
            aspect="aspect-[3/4]"
            corner="bl"
            sizes="(min-width: 1024px) 26vw, 55vw"
          />
          <Photo
            src={payaso}
            alt="Una voluntaria con nariz de payaso le da un beso a un nene."
            className="z-10 col-[7/13] row-start-1 mt-[48%] lg:mt-[42%]"
            aspect="aspect-square"
            block="amarillo"
            corner="tr"
            line="bottom"
            delay={150}
            sizes="(min-width: 1024px) 18vw, 48vw"
          />
        </div>
      </div>
    </section>
  );
}
