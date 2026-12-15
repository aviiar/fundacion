import type { CSSProperties } from "react";
import type { StaticImageData } from "next/image";
import { site } from "@/content/site";
import festejo from "@/assets/fotos/festejo-ultima-quimio.jpg";
import bombonera from "@/assets/fotos/caravana-bombonera.jpg";
import { Heart, Photo, Ribbon } from "./ui";
import { Reveal } from "./Reveal";

const PHOTOS: Record<string, { src: StaticImageData; alt: string; position?: string }> = {
  "ultimas-quimios": {
    src: festejo,
    alt: "Una nena sostiene el cartel “Mi última quimio” rodeada de bailarinas disfrazadas.",
    position: "50% 30%",
  },
  "caravanas-doradas": {
    src: bombonera,
    alt: "Participantes de una Caravana Dorada frente a la Bombonera.",
    position: "50% 40%",
  },
};

/* ─── Qué hacemos: las dos iniciativas + todo lo demás ─── */

export function Programs() {
  return (
    <section
      id="que-hacemos"
      className="relative border-y-[3px] border-tinta bg-nube px-5 py-16 md:px-10 md:py-24 lg:py-[clamp(2.5rem,6.5svh,6rem)]"
      aria-labelledby="que-hacemos-title"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="lg:col-span-4 lg:pr-4">
          <Reveal className="flex items-center gap-4">
            <span className="relative isolate shrink-0">
              <span aria-hidden="true" className="block-grow absolute -left-2 top-2 -z-10 h-[85%] w-[120%] bg-azul" />
              <Ribbon className="h-14 w-auto md:h-20" />
            </span>
            <h2 id="que-hacemos-title" className="display text-[clamp(2.1rem,5vw,4.2rem)]">
              Qué hacemos
            </h2>
          </Reveal>

          <Reveal as="p" self delay={80} className="mt-6 max-w-[40ch] text-base leading-relaxed text-tinta/85 md:mt-8 md:text-lg">
            Dos iniciativas propias, una misma convicción: acompañar a los chicos y sus familias y celebrar cada logro.
          </Reveal>

          <Reveal self delay={140} className="mt-6 md:mt-8">
            <p className="label text-azul-marca">Y además</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {site.more.map((t) => (
                <li key={t} className="border-2 border-tinta bg-blanco px-2.5 py-1.5 font-display text-[0.72rem] font-extrabold uppercase tracking-wide md:text-xs">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Tarjetas: carrusel en el celular, dos columnas desde tablet */}
        <ul
          className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 pt-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:col-span-8 [&::-webkit-scrollbar]:hidden"
          aria-label="Nuestras iniciativas"
        >
          {site.unique.map((u, i) => (
            <ProgramCard key={u.id} item={u} n={i + 1} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function ProgramCard({ item, n }: { item: (typeof site.unique)[number]; n: number }) {
  const photo = PHOTOS[item.id];
  const yellow = n === 2;
  return (
    <Reveal
      as="li"
      self
      delay={n * 100}
      id={item.id}
      className={`card flex w-[86%] shrink-0 snap-start flex-col sm:w-auto ${yellow ? "!bg-amarillo" : ""}`}
      style={{ "--shadow": yellow ? "var(--color-tinta)" : "var(--color-azul)" } as CSSProperties}
    >
      <Photo
        src={photo.src}
        alt={photo.alt}
        aspect="aspect-[16/10]"
        block="none"
        position={photo.position}
        className="w-full border-b-[2.5px] border-tinta"
        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 86vw"
      />
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <p className="flex items-center gap-3">
          <span className={`display tabular grid size-9 place-items-center border-[2.5px] border-tinta text-sm ${yellow ? "bg-blanco" : "bg-amarillo"}`}>
            0{n}
          </span>
          <span className="h-[2.5px] flex-1 bg-tinta" aria-hidden="true" />
        </p>
        <h3 className="display mt-4 text-[clamp(1.35rem,2vw,1.9rem)] !leading-[1.02]">{item.title}</h3>
        <p className="mt-3 flex items-start gap-2 font-display text-[0.8rem] font-extrabold uppercase leading-snug tracking-wide md:text-sm">
          {yellow ? <Ribbon className="h-5 w-auto shrink-0" /> : <Heart className="mt-px size-4 shrink-0 text-rojo" />}
          {item.kicker}
        </p>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-tinta/85 md:text-base">{item.summary}</p>
      </div>
    </Reveal>
  );
}
