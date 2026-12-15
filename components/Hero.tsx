import type { CSSProperties } from "react";
import Link from "next/link";
import { site } from "@/content/site";
import { Arrow, Leaf, Marker } from "./ui";
import { Reveal } from "./Reveal";
import { HeroLiveCard } from "./HeroLiveCard";

export function Hero() {
  return (
    <section className="grain relative flex min-h-[100svh] flex-col overflow-hidden pt-[4.5rem]" aria-labelledby="hero-title">
      <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col px-5 pb-10 pt-8 md:px-10 md:pt-12">
        <Reveal className="flex items-center justify-between gap-4" self>
          <p className="label flex items-center gap-2">
            <Leaf className="size-3 text-verde" />
            {site.hero.eyebrow}
          </p>
          <p className="label hidden opacity-60 sm:block">{site.city}</p>
        </Reveal>

        <div className="mt-8 grid flex-1 gap-12 md:mt-12 lg:grid-cols-12 lg:gap-6">
          <Reveal
            as="h1"
            id="hero-title"
            className="display relative text-[clamp(3.25rem,15.5vw,7.5rem)] lg:col-span-8 lg:self-center lg:text-[clamp(7rem,11.4vw,13rem)]"
          >
            <span className="line-mask" style={{ "--d": "80ms" } as CSSProperties}>
              <span>Hacemos que</span>
            </span>
            <span className="line-mask" style={{ "--d": "180ms" } as CSSProperties}>
              <span>
                lo{" "}
                <Marker>
                  <em className="serif-accent pr-[0.06em] text-[1.08em] text-verde">bueno</em>
                </Marker>
                <HeroSprout />
              </span>
            </span>
            <span className="line-mask" style={{ "--d": "280ms" } as CSSProperties}>
              <span>crezca.</span>
            </span>
          </Reveal>

          <div className="flex flex-col gap-10 lg:col-span-4 lg:justify-between lg:gap-8 lg:pl-6">
            <Reveal self delay={650} className="order-last w-full max-w-[24rem] lg:order-first lg:ml-auto">
              <HeroLiveCard />
            </Reveal>
            <div>
              <Reveal self delay={450}>
                <p className="max-w-[36ch] text-lg leading-snug text-tinta/80 md:text-xl">{site.hero.lead}</p>
              </Reveal>
              <Reveal self delay={550} className="mt-8 flex flex-wrap gap-3">
                <Link href="#donar" className="btn btn-primary text-lg !px-7 !py-5">
                  Donar ahora
                  <Arrow className="arrow size-5" />
                </Link>
                <Link href="#nosotros" className="btn btn-ghost text-lg !px-7 !py-5">
                  Conocé más
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </div>

      <Marquee />
    </section>
  );
}

/** Brote que crece al lado de "bueno": tallo + dos hojas que se mecen. */
function HeroSprout() {
  return (
    <svg
      viewBox="0 0 80 100"
      className="ml-[0.08em] inline-block h-[0.82em] w-auto align-[-0.04em]"
      aria-hidden="true"
    >
      <path d="M40 100 C40 80 40 66 42 50" stroke="var(--color-verde)" strokeWidth="5" strokeLinecap="round" fill="none" />
      <g className="sway" style={{ animationDelay: "-1.2s" }}>
        <path d="M42 54A30 30 0 0 1 74 18A30 30 0 0 1 42 54Z" fill="var(--color-verde)" />
      </g>
      <g className="sway" style={{ animationDuration: "6.5s", transformOrigin: "100% 100%" }}>
        <path d="M40 68A24 24 0 0 0 8 44A24 24 0 0 0 40 68Z" fill="var(--color-lima)" />
      </g>
    </svg>
  );
}

function Marquee() {
  const items = [...site.hero.values, ...site.hero.values];
  return (
    <div className="marquee relative z-10 -mb-2 rotate-[-1.4deg] scale-[1.03] bg-lima py-4 text-bosque md:py-5" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {items.map((v, i) => (
              <span key={`${k}-${i}`} className="display flex items-center gap-6 px-6 text-[clamp(1.6rem,3.2vw,3rem)] !leading-none">
                {i % 2 ? <em className="serif-accent">{v}</em> : v}
                <Leaf className="size-[0.6em] text-verde" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
