import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { site } from "@/content/site";
import abrazo from "@/assets/fotos/abrazo.jpg";
import personaje from "@/public/brand/personaje-corazon.png";
import { Arrow, Heart, Photo, Ribbon } from "./ui";
import { Reveal } from "./Reveal";
import { HeroLiveCard } from "./HeroLiveCard";

/** Palabras del titular. `hl` = resaltado amarillo. */
const HEADLINE: { w: string; hl?: boolean }[] = [
  { w: "Transformamos" },
  { w: "momentos" },
  { w: "difíciles" },
  { w: "en" },
  { w: "recuerdos", hl: true },
  { w: "que" },
  { w: "acompañan" },
  { w: "toda" },
  { w: "la" },
  { w: "vida." },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden px-5 pb-14 pt-24 md:px-10 md:pt-32 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-8 lg:pt-28" aria-labelledby="hero-title">
      {/* Línea negra que atraviesa la portada, como en la presentación */}
      <Reveal
        as="span"
        aria-hidden="true"
        className="line-grow-y absolute bottom-0 left-[58%] top-[6.5rem] hidden w-[3px] bg-tinta lg:block"
        style={{ "--d": "500ms" } as CSSProperties}
      />

      <div className="relative mx-auto grid w-full max-w-[1600px] grid-cols-1 gap-16 lg:grid-cols-12 lg:items-center lg:gap-10">
        <Reveal className="flex flex-col lg:col-span-7 lg:pr-10">
          <p className="label reveal flex items-center gap-3">
            <Ribbon className="h-8 w-auto" />
            <span>
              Fundación · {site.years} años acompañando
              <br className="sm:hidden" /> a chicos en tratamiento oncológico
            </span>
          </p>

          <h1
            id="hero-title"
            className="display mt-6 text-[clamp(1.85rem,8.4vw,4rem)] !leading-[1] sm:text-[clamp(3rem,7.4vw,5rem)] lg:mt-6 lg:text-[clamp(2.6rem,min(4.4vw,7.2svh),4.8rem)]"
          >
            {HEADLINE.map(({ w, hl }, i) => (
              <span key={i}>
                <span className="word-mask">
                  <span
                    className={hl ? "highlight" : undefined}
                    style={{ "--d": `${120 + i * 55}ms` } as CSSProperties}
                  >
                    {w}
                  </span>
                </span>{" "}
              </span>
            ))}
            <Heart className="beat ml-1 inline-block size-[0.62em] align-[-0.02em] text-rojo" />
          </h1>

          <p className="reveal mt-6 max-w-[48ch] text-base leading-relaxed text-tinta/80 md:text-xl lg:mt-6 lg:text-lg xl:text-xl" style={{ "--d": "650ms" } as CSSProperties}>
            {site.hero.lead}
          </p>

          <div className="reveal mt-8 flex flex-wrap gap-3 sm:gap-4 lg:mt-10" style={{ "--d": "750ms" } as CSSProperties}>
            <Link href="/#donar" className="btn btn-rojo !px-5 !py-3.5 text-sm sm:text-base md:!px-6 md:!py-4">
              Donar ahora
              <Arrow className="arrow size-5" />
            </Link>
            <Link href="/#empresas" className="btn btn-blanco !px-5 !py-3.5 text-sm sm:text-base md:!px-6 md:!py-4" style={{ "--shadow": "var(--color-amarillo)" } as CSSProperties}>
              Sumá tu empresa
            </Link>
          </div>
        </Reveal>

        <div className="relative lg:col-span-5 lg:pt-8">
          <div className="relative mx-auto max-w-[520px] lg:ml-auto lg:mr-4 lg:w-[min(420px,calc((100svh_-_20rem)*0.8))]">
            <Photo
              src={abrazo}
              alt="Dos voluntarias con polleras de tul abrazan a una nena con tutú celeste."
              priority
              aspect="aspect-[4/3] lg:aspect-[4/5]"
              corner="br"
              position="50% 30%"
              sizes="(min-width: 1024px) 34vw, (min-width: 640px) 520px, 92vw"
            />

            {/* El personaje saluda desde el borde de la foto */}
            <Image
              src={personaje}
              alt=""
              aria-hidden="true"
              priority
              sizes="160px"
              className="wave pointer-events-none absolute -right-1 -top-[4.2rem] z-10 h-auto w-[5.75rem] md:-right-6 md:-top-[5.2rem] md:w-[7.25rem] lg:[@media(max-height:820px)]:-top-[3.9rem] lg:[@media(max-height:820px)]:w-[5.5rem]"
            />

            <div className="relative z-10 -mt-14 mr-8 max-w-[19rem] sm:-mt-20 sm:-ml-10 lg:-ml-20">
              <HeroLiveCard />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Cinta amarilla con bordes negros que corre con las iniciativas. */
export function Marquee() {
  const items = [...site.hero.marquee, ...site.hero.marquee];
  return (
    <div className="marquee relative overflow-hidden border-y-[3px] border-tinta bg-amarillo py-4 md:py-5" aria-hidden="true">
      <div className="marquee-track">
        {items.map((t, i) => (
          <span key={i} className="display flex items-center gap-6 pr-6 text-[clamp(1.25rem,2.4vw,2rem)] md:gap-8 md:pr-8">
            {t}
            {i % 3 === 2 ? <Ribbon className="h-[1.25em] w-auto" /> : <Heart className="size-[0.85em] text-rojo" />}
          </span>
        ))}
      </div>
    </div>
  );
}
