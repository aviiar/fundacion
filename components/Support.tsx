import { site } from "@/content/site";
import { Reveal } from "./Reveal";
import { LiveCounter } from "./LiveImpact";
import { DonateCard, Transfer } from "./Donate";

/* ─── Impacto en vivo + donación: una sola pantalla ─── */

export function Support() {
  return (
    <section
      id="impacto"
      className="relative overflow-hidden border-y-[3px] border-tinta bg-azul px-5 py-16 md:px-10 md:py-24 lg:py-[clamp(2.5rem,6.5svh,6rem)]"
      aria-labelledby="impacto-title"
    >
      <div className="relative mx-auto grid max-w-[1600px] grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="lg:col-span-6 xl:col-span-7 xl:pr-8">
          <Reveal as="h2" id="impacto-title" className="display relative isolate text-[clamp(2.1rem,5vw,4.2rem)]">
            <span aria-hidden="true" className="block-grow absolute -left-[0.3em] -top-[0.3em] -z-10 size-[1.5em] bg-amarillo" />
            Nuestro impacto
          </Reveal>
          <Reveal as="p" self delay={80} className="mt-5 max-w-[52ch] text-base font-semibold leading-relaxed text-tinta md:mt-6 md:text-lg">
            {site.impact}
          </Reveal>
          <Reveal self delay={140} className="mt-8">
            <LiveCounter />
          </Reveal>
        </div>

        {/* El ancla va en un contenedor sin animación: así el salto a #donar cae justo debajo del encabezado. */}
        <div id="donar" className="lg:col-span-6 xl:col-span-5">
          <Reveal self delay={120}>
            <DonateCard />
            {site.transfer && <Transfer t={site.transfer} />}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
