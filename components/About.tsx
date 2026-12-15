import type { CSSProperties } from "react";
import { site } from "@/content/site";
import grupo from "@/assets/fotos/grupo-ultima-quimio.jpg";
import payaso from "@/assets/fotos/payaso.jpg";
import manualidades from "@/assets/fotos/manualidades.jpg";
import superheroe from "@/assets/fotos/superheroe.jpg";
import { BlockTitle, Heart, Photo, Rule } from "./ui";
import { Reveal } from "./Reveal";
import { LitText } from "./LitText";

/* ─── Quiénes somos ───────────────────────────── */

export function About() {
  return (
    <section id="nosotros" className="relative px-5 py-24 md:px-10 md:py-36" aria-labelledby="nosotros-title">
      <div className="mx-auto max-w-[1600px]">
        <BlockTitle id="nosotros-title" rule className="max-w-[14ch] text-[clamp(2.4rem,6vw,5.5rem)] sm:max-w-none">
          Quiénes somos
        </BlockTitle>

        <LitText
          text={site.about.intro}
          className="mt-14 max-w-[24ch] font-display text-[clamp(1.85rem,4.2vw,4rem)] font-extrabold leading-[1.08] tracking-[-0.02em] md:mt-20"
        />

        <div className="mt-20 grid grid-cols-1 gap-16 md:mt-28 lg:grid-cols-12 lg:gap-10">
          {/* Collage de fotos */}
          <div className="relative grid grid-cols-12 lg:col-span-6">
            <Photo
              src={grupo}
              alt="Festejo de última quimio en el hospital: chicos, familias y voluntarios junto a Stitch."
              className="col-span-7 sm:col-span-6"
              aspect="aspect-[9/14]"
              corner="bl"
              sizes="(min-width: 1024px) 24vw, 55vw"
            />
            <Photo
              src={payaso}
              alt="Una voluntaria con nariz de payaso le da un beso a un nene."
              className="col-span-6 col-start-6 mt-[40%] self-start sm:col-start-7"
              aspect="aspect-square"
              block="amarillo"
              corner="tr"
              line="bottom"
              delay={150}
              sizes="(min-width: 1024px) 22vw, 50vw"
            />
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:pl-6">
            <Reveal className="flex items-end gap-5">
              <span className="relative isolate inline-block">
                <span aria-hidden="true" className="block-grow absolute -bottom-3 -right-3 -z-10 h-[70%] w-[80%] bg-amarillo" style={{ "--origin": "right bottom" } as CSSProperties} />
                <span className="display tabular block text-[clamp(7rem,16vw,13rem)] !leading-[0.8] tracking-[-0.04em]">{site.years}</span>
              </span>
              <span className="pb-2">
                <span className="display block text-[clamp(1.8rem,3.5vw,3rem)]">años</span>
                <span className="mt-2 block max-w-[20ch] text-sm font-semibold leading-snug text-tinta/70">
                  llevando alegría, contención y experiencias significativas
                </span>
              </span>
            </Reveal>

            <Rule className="mt-12 w-24" />

            <div className="mt-10 space-y-6 text-lg leading-relaxed text-tinta/85">
              {site.about.paragraphs.map((p, i) => (
                <Reveal key={i} as="p" self delay={i * 80}>
                  {p}
                </Reveal>
              ))}
              <Reveal as="p" self delay={260} className="border-l-[3px] border-tinta pl-5 font-display text-base font-bold leading-snug text-tinta">
                {site.about.next}
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Nuestra misión ──────────────────────────── */

export function Mission() {
  return (
    <section id="mision" className="relative bg-nube px-5 py-24 md:px-10 md:py-36" aria-labelledby="mision-title">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
        {/* Título vertical con línea negra, como en la presentación */}
        <Reveal className="relative lg:col-span-2">
          <h2
            id="mision-title"
            className="display relative z-10 text-[clamp(2.4rem,6vw,5.5rem)] lg:sticky lg:top-28 lg:[transform:rotate(180deg)] lg:text-[clamp(3.5rem,5.2vw,5.5rem)] lg:[writing-mode:vertical-rl]"
          >
            Nuestra misión
          </h2>
          <span aria-hidden="true" className="line-grow-y absolute -right-2 bottom-0 top-0 hidden w-[3px] bg-tinta lg:block" />
          <span aria-hidden="true" className="block-grow absolute -bottom-6 -left-6 hidden size-28 bg-azul lg:block" style={{ "--origin": "left bottom" } as CSSProperties} />
        </Reveal>

        <div className="lg:col-span-5 lg:col-start-4">
          <Reveal as="p" self className="font-display text-[clamp(1.4rem,2.2vw,2rem)] font-bold leading-snug">
            {site.mission[0]}
          </Reveal>
          {site.mission.slice(1).map((p, i) => (
            <Reveal key={i} as="p" self delay={(i + 1) * 90} className="mt-8 text-lg leading-relaxed text-tinta/85">
              {p}
            </Reveal>
          ))}
          <Reveal self delay={300} className="mt-12 flex items-center gap-4">
            <Heart className="beat size-8 text-rojo" />
            <p className="font-display text-lg font-extrabold uppercase leading-tight tracking-wide">
              También hay lugar para la alegría, <br className="hidden sm:block" />
              la esperanza y los proyectos.
            </p>
          </Reveal>
        </div>

        <div className="relative grid grid-cols-12 gap-0 lg:col-span-4 lg:col-start-9">
          <Photo
            src={manualidades}
            alt="Un nene internado arma mariposas de madera junto a una voluntaria."
            className="col-span-9"
            aspect="aspect-[3/4]"
            corner="tr"
            sizes="(min-width: 1024px) 24vw, 70vw"
          />
          <Photo
            src={superheroe}
            alt="Un nene con capa roja va en andas frente a la Bombonera."
            className="col-span-6 col-start-7 -mt-[30%]"
            aspect="aspect-[3/4]"
            block="amarillo"
            corner="br"
            line="right"
            delay={150}
            sizes="(min-width: 1024px) 16vw, 45vw"
          />
        </div>
      </div>
    </section>
  );
}
