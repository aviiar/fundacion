import type { CSSProperties } from "react";
import { padrinos, type Perfil } from "@/content/padrinos";
import { Arrow, BlockTitle, Heart } from "./ui";
import { Reveal } from "./Reveal";
import { Monogram } from "./PadrinoBits";
import { ApadrinarLink } from "./ApadrinarLink";

/* ─── Padrinos: acompañar a alguien especial durante un año ─── */

export function Padrinos() {
  return (
    <section
      id="padrinos"
      className="relative px-5 py-16 md:px-10 md:py-24 lg:py-[clamp(2.5rem,6.5svh,6rem)]"
      aria-labelledby="padrinos-title"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="lg:col-span-4 lg:pr-2">
          <BlockTitle id="padrinos-title" block="amarillo" className="text-[clamp(2.1rem,5vw,4.2rem)] lg:text-[clamp(2.1rem,3.6vw,4.2rem)]">
            {padrinos.title}
          </BlockTitle>

          <Reveal as="p" self delay={80} className="mt-6 max-w-[40ch] text-base font-semibold leading-relaxed md:mt-8 md:text-lg">
            {padrinos.lead}
          </Reveal>

          <Reveal as="ol" self delay={140} className="mt-6 space-y-2.5 md:mt-8">
            {padrinos.pasos.map((p, i) => (
              <li key={p} className="flex items-center gap-3">
                <span className="display tabular grid size-8 shrink-0 place-items-center border-[2.5px] border-tinta bg-amarillo text-xs">
                  0{i + 1}
                </span>
                <span className="font-display text-[0.8rem] font-extrabold uppercase tracking-wide md:text-sm">{p}</span>
              </li>
            ))}
          </Reveal>

          <Reveal as="p" self delay={200} className="mt-6 flex max-w-[44ch] items-start gap-2.5 border-l-[3px] border-tinta pl-4 text-sm leading-relaxed text-tinta/75 md:mt-8">
            <Heart className="mt-0.5 size-4 shrink-0 text-rojo" />
            {padrinos.cuidado}
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          {padrinos.ejemplo && (
            <p className="label mb-4 inline-flex items-center gap-2 border-2 border-tinta bg-amarillo px-2.5 py-1.5">
              Perfiles de ejemplo
            </p>
          )}
          {/* Perfiles: carrusel en el celular, grilla desde tablet */}
          <ul
            className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 pt-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden"
            aria-label="Chicos que buscan padrino o madrina"
          >
            {padrinos.perfiles.map((p, i) => (
              <PerfilCard key={p.id} perfil={p} n={i} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function PerfilCard({ perfil, n }: { perfil: Perfil; n: number }) {
  return (
    <Reveal
      as="li"
      self
      delay={80 + (n % 3) * 80}
      className="card flex w-[78%] shrink-0 snap-start flex-col p-5 sm:w-auto lg:[@media(max-height:820px)]:p-4"
      style={{ "--shadow": n % 2 ? "var(--color-amarillo)" : "var(--color-azul)" } as CSSProperties}
    >
      <div className="flex items-center gap-4">
        <Monogram perfil={perfil} />
        <div className="min-w-0">
          <h3 className="display truncate text-[1.6rem]">{perfil.nombre}</h3>
          <p className="label mt-1 text-tinta/60">{perfil.edad} años</p>
        </div>
      </div>

      <dl className="mt-5 flex-1 space-y-3 text-[0.95rem] leading-snug lg:[@media(max-height:820px)]:mt-4 lg:[@media(max-height:820px)]:space-y-2">
        <div>
          <dt className="label text-azul-marca">Le encanta</dt>
          <dd className="mt-0.5 font-semibold">{perfil.leEncanta}</dd>
        </div>
        <div>
          <dt className="label text-azul-marca">Sueña con</dt>
          <dd className="mt-0.5 font-semibold">{perfil.sueno}</dd>
        </div>
      </dl>

      <ApadrinarLink
        perfil={perfil.id}
        className="btn btn-sm btn-amarillo mt-5 w-full !justify-between lg:[@media(max-height:820px)]:mt-4"
        style={{ "--shadow": "var(--color-tinta)" } as CSSProperties}
      >
        <span className="truncate">Apadrinar a {perfil.nombre}</span>
        <Arrow className="arrow size-4 shrink-0" />
      </ApadrinarLink>
    </Reveal>
  );
}
