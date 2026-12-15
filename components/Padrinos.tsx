import type { CSSProperties } from "react";
import { padrinos } from "@/content/padrinos";
import { formatNumber } from "@/lib/format";
import { Arrow, BlockTitle, Heart } from "./ui";
import { Reveal } from "./Reveal";
import { CatTile } from "./PadrinoBits";
import { ElegirCombo } from "./ElegirCombo";

/* ─── Padrinos: acompañar a todos los chicos con un combo anual ─── */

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
            {padrinos.nota}
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          {/* Combos: carrusel en el celular, tres columnas desde tablet */}
          <ul
            className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 pt-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden"
            aria-label="Combos de padrino"
          >
            {padrinos.combos.map((c, i) => (
              <ComboCard key={c.id} combo={c} n={i} />
            ))}
          </ul>

          <Reveal self delay={200} className="mt-8 md:mt-10 lg:[@media(max-height:820px)]:mt-6">
            <p className="label text-azul-marca">En qué se puede usar</p>
            <ul className="mt-3 grid grid-cols-2 gap-2.5 xl:grid-cols-4">
              {padrinos.categorias.map((c) => (
                <li key={c.id} className="flex items-start gap-3 border-[2.5px] border-tinta bg-blanco p-3">
                  <CatTile id={c.id} className="size-9" iconClassName="size-5" />
                  <span className="min-w-0 leading-tight">
                    <span className="block font-display text-[0.8rem] font-extrabold uppercase tracking-wide md:text-sm">{c.label}</span>
                    <span className="mt-1 block text-xs font-semibold text-tinta/65 md:text-[0.8rem]">{c.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs font-semibold text-tinta/60 md:text-sm">
              Lo que no repartas va a {padrinos.libre.label.toLowerCase()}: {padrinos.libre.detail.toLowerCase()}.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ComboCard({ combo, n }: { combo: (typeof padrinos.combos)[number]; n: number }) {
  const featured = n === padrinos.defaultCombo;
  return (
    <Reveal
      as="li"
      self
      delay={80 + n * 80}
      className={`card flex w-[74%] shrink-0 snap-start flex-col p-5 sm:w-auto md:p-6 lg:[@media(max-height:820px)]:p-4 ${featured ? "!bg-amarillo" : ""}`}
      style={{ "--shadow": featured ? "var(--color-tinta)" : "var(--color-azul)" } as CSSProperties}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="display text-[1.5rem] md:text-[1.7rem]">{combo.name}</h3>
        <span className="flex gap-0.5 text-rojo" aria-hidden="true">
          {Array.from({ length: n + 1 }, (_, i) => (
            <Heart key={i} className="size-4" />
          ))}
        </span>
      </div>
      <span aria-hidden="true" className="mt-4 block h-[2.5px] w-full bg-tinta" />

      <p className="display tabular mt-4 text-[clamp(1.9rem,8vw,2.4rem)] sm:text-[clamp(1.5rem,2.6vw,2.4rem)]">
        ${formatNumber(combo.amount)}
      </p>
      <p className="mt-1 text-sm font-semibold text-tinta/75">por año · ≈ ${formatNumber(combo.amount / 12)} por mes</p>
      <p className="mt-1 text-xs font-semibold text-tinta/60">Pago único, hasta {padrinos.cuotas} cuotas</p>

      <ElegirCombo
        combo={n}
        className={`btn btn-sm mt-5 w-full !justify-between ${featured ? "btn-rojo" : "btn-amarillo"}`}
        style={{ "--shadow": "var(--color-tinta)" } as CSSProperties}
      >
        Elegir {combo.name}
        <Arrow className="arrow size-4 shrink-0" />
      </ElegirCombo>
    </Reveal>
  );
}
