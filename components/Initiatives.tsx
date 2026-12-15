import type { CSSProperties } from "react";
import { site } from "@/content/site";
import festejo from "@/assets/fotos/festejo-ultima-quimio.jpg";
import spiderman from "@/assets/fotos/spiderman.jpg";
import bombonera from "@/assets/fotos/caravana-bombonera.jpg";
import banda from "@/assets/fotos/caravana-banda.jpg";
import stitch from "@/assets/fotos/stitch.jpg";
import cancha from "@/assets/fotos/cancha.jpg";
import { BlockTitle, Heart, Photo, Ribbon, Rule } from "./ui";
import { Reveal } from "./Reveal";

/* ─── Lo que nos hace únicos ──────────────────── */

export function Unique() {
  const [festejos, caravanas] = site.unique;
  return (
    <section id="que-hacemos" aria-labelledby="unicos-title">
      {/* Encabezado */}
      <div className="px-5 pt-24 md:px-10 md:pt-36">
        <div className="mx-auto max-w-[1600px]">
          <Reveal className="flex items-center gap-5 md:gap-8">
            <span className="relative isolate shrink-0">
              <span aria-hidden="true" className="block-grow absolute -left-3 top-2 -z-10 h-[85%] w-[120%] bg-azul" />
              <Ribbon className="h-16 w-auto md:h-24" />
            </span>
            <h2 id="unicos-title" className="display text-[clamp(2.4rem,6vw,5.5rem)]">
              Lo que nos hace únicos
            </h2>
          </Reveal>
          <Rule className="mt-6 w-full" delay={200} />
        </div>
      </div>

      {/* 01 · Festejos de Últimas Quimios */}
      <article id={festejos.id} className="px-5 py-20 md:px-10 md:py-28" aria-labelledby={`${festejos.id}-t`}>
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="relative grid grid-cols-12 lg:col-span-6">
            <Photo
              src={festejo}
              alt="Una nena sostiene el cartel “Mi última quimio” rodeada de bailarinas disfrazadas."
              className="col-span-10"
              aspect="aspect-[7/8]"
              corner="bl"
              sizes="(min-width: 1024px) 40vw, 85vw"
            />
            <Photo
              src={spiderman}
              alt="Spiderman visita a un nene internado."
              className="col-span-5 col-start-8 -mt-[42%]"
              aspect="aspect-[9/14]"
              block="amarillo"
              corner="br"
              line="right"
              delay={150}
              sizes="(min-width: 1024px) 18vw, 40vw"
            />
          </div>
          <Feature n="01" item={festejos} className="lg:col-span-5 lg:col-start-8" />
        </div>
      </article>

      {/* 02 · Caravanas Doradas — sobre amarillo */}
      <article
        id={caravanas.id}
        className="relative overflow-hidden border-y-[3px] border-tinta bg-amarillo px-5 py-20 md:px-10 md:py-28"
        aria-labelledby={`${caravanas.id}-t`}
      >
        <Ribbon className="pointer-events-none absolute -bottom-16 -left-10 h-72 w-auto -rotate-12 opacity-25 md:h-[26rem]" />
        <div className="relative mx-auto grid max-w-[1600px] grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-10">
          <Feature n="02" item={caravanas} className="lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:pr-10" onYellow />
          <div className="relative grid grid-cols-12 self-center lg:col-span-6 lg:col-start-7 lg:row-start-1">
            <Photo
              src={bombonera}
              alt="Participantes de una Caravana Dorada frente a la Bombonera."
              className="col-span-9 col-start-4"
              aspect="aspect-[3/4]"
              block="azul"
              corner="br"
              sizes="(min-width: 1024px) 32vw, 75vw"
            />
            <Photo
              src={banda}
              alt="La Caravana Dorada con bombos y bandera frente a la Bombonera."
              className="col-span-7 -mt-[38%]"
              aspect="aspect-[4/3]"
              block="none"
              line="left"
              delay={150}
              sizes="(min-width: 1024px) 24vw, 60vw"
            />
          </div>
        </div>
      </article>

      {/* Cierre */}
      <div className="px-5 py-20 md:px-10 md:py-28">
        <Reveal className="relative mx-auto max-w-[1100px] text-center">
          <p className="display reveal text-[clamp(1.6rem,3.4vw,3rem)] !leading-[1.08]">
            Dos iniciativas, <span className="highlight">una misma</span> <span className="highlight">convicción</span>:
          </p>
          <p className="reveal mx-auto mt-6 max-w-[50ch] text-lg leading-relaxed text-tinta/85 md:text-xl" style={{ "--d": "120ms" } as CSSProperties}>
            {site.uniqueClosing.replace(/^Dos iniciativas, una misma convicción:\s*/, "")}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Feature({
  n,
  item,
  className = "",
  onYellow = false,
}: {
  n: string;
  item: (typeof site.unique)[number];
  className?: string;
  onYellow?: boolean;
}) {
  return (
    <div className={`flex flex-col justify-center ${className}`}>
      <Reveal className="flex items-center gap-4">
        <span className={`display tabular grid size-14 place-items-center border-[3px] border-tinta text-xl ${onYellow ? "bg-blanco" : "bg-amarillo"}`}>
          {n}
        </span>
        <span className="line-grow-x h-[3px] flex-1 bg-tinta" />
      </Reveal>
      <Reveal as="h3" id={`${item.id}-t`} className="display mt-8 text-[clamp(2.1rem,4.4vw,4.2rem)]">
        <span className="line-mask">
          <span>{item.title}</span>
        </span>
      </Reveal>
      <Reveal as="p" self delay={100} className="mt-6 flex items-start gap-3 font-display text-lg font-extrabold uppercase leading-snug tracking-wide">
        {onYellow ? <Ribbon className="mt-0.5 h-7 w-auto shrink-0" /> : <Heart className="mt-1 size-5 shrink-0 text-rojo" />}
        {item.kicker}
      </Reveal>
      <div className="mt-8 space-y-5 text-lg leading-relaxed">
        {item.paragraphs.map((p, i) => (
          <Reveal key={i} as="p" self delay={150 + i * 80} className={onYellow ? "text-tinta" : "text-tinta/85"}>
            {p}
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/* ─── Qué otras cosas hacemos ─────────────────── */

export function More() {
  return (
    <section id="otras" className="px-5 py-24 md:px-10 md:py-36" aria-labelledby="otras-title">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <BlockTitle id="otras-title" className="text-[clamp(2.4rem,6vw,5.5rem)]">
            Qué otras
            <br />
            cosas hacemos
          </BlockTitle>

          <Reveal as="ol" className="mt-14 border-t-[3px] border-tinta">
            {site.more.map((t, i) => (
              <li
                key={t}
                className="reveal group grid grid-cols-[3.5rem_1fr] items-baseline gap-4 border-b-[1.5px] border-tinta/25 py-6 transition-colors duration-500 hover:bg-amarillo md:grid-cols-[5rem_1fr] md:py-7"
                style={{ "--d": `${i * 70}ms` } as CSSProperties}
              >
                <span className="display tabular pl-1 text-2xl text-azul transition-colors group-hover:text-tinta md:pl-3 md:text-3xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="pr-3 font-display text-[clamp(1.15rem,1.9vw,1.6rem)] font-bold leading-snug">{t}</span>
              </li>
            ))}
          </Reveal>

          <Reveal as="p" self className="mt-10 max-w-[56ch] text-lg leading-relaxed text-azul-marca">
            {site.moreClosing}
          </Reveal>
        </div>

        <div className="relative grid grid-cols-12 content-start lg:sticky lg:top-28 lg:col-span-4 lg:col-start-9 lg:self-start lg:pt-10">
          <Photo
            src={stitch}
            alt="Stitch abraza a un nene en la vereda."
            className="col-span-9 col-start-4"
            aspect="aspect-[3/4]"
            corner="tl"
            sizes="(min-width: 1024px) 24vw, 70vw"
          />
          <Photo
            src={cancha}
            alt="Chicos y familias en la tribuna de un estadio de fútbol."
            className="col-span-9 -mt-[18%]"
            aspect="aspect-[4/3]"
            block="amarillo"
            corner="bl"
            line="bottom"
            delay={150}
            sizes="(min-width: 1024px) 24vw, 70vw"
          />
        </div>
      </div>
    </section>
  );
}
