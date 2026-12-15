import type { CSSProperties } from "react";
import { site } from "@/content/site";
import granja from "@/assets/fotos/granja.jpg";
import garrahan from "@/assets/fotos/garrahan.jpg";
import { Arrow, BlockTitle, Photo, Rule } from "./ui";
import { Reveal } from "./Reveal";

const mailto = `mailto:${site.contact.email}?subject=${encodeURIComponent("Alianza empresarial con Sonrisas del Corazón")}`;
const whatsapp = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(
  "Hola, quiero conocer la propuesta de alianza empresarial de Sonrisas del Corazón.",
)}`;

/* ─── Empresas: sponsors, equipo y propuesta ──── */

export function Alliance() {
  const a = site.alliance;
  return (
    <section id="empresas" aria-labelledby="empresas-title">
      {/* Por qué buscamos sponsors */}
      <div className="px-5 py-24 md:px-10 md:py-36">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="label mb-10 flex items-center gap-3">
              <span className="inline-block h-[3px] w-10 bg-tinta" /> Para empresas
            </p>
            <BlockTitle id="empresas-title" className="text-[clamp(1.9rem,8vw,4.4rem)] !leading-[1] lg:text-[clamp(2.6rem,4.4vw,4.4rem)]">
              Por qué buscamos sponsors y alianzas empresariales
            </BlockTitle>
            <div className="mt-12 grid grid-cols-1 gap-6 text-lg leading-relaxed text-tinta/85 md:grid-cols-2 md:gap-10">
              {a.why.filter((_, i) => i !== 4).map((p, i) => (
                <Reveal key={i} as="p" self delay={i * 90}>
                  {p}
                </Reveal>
              ))}
            </div>
            <Reveal as="p" self className="mt-10 max-w-[60ch] border-l-[3px] border-tinta pl-5 font-display text-lg font-bold leading-snug md:text-xl">
              {a.why[4]}
            </Reveal>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-24">
            <Photo
              src={granja}
              alt="Chicos, familias y voluntarios con el gallo de La Granja de Zenón."
              aspect="aspect-[4/5]"
              corner="tr"
              line="left"
              sizes="(min-width: 1024px) 30vw, 90vw"
            />
          </div>
        </div>
      </div>

      {/* Sostener al equipo es sostener la misión — panel azul como en la presentación */}
      <div className="relative border-y-[3px] border-tinta bg-azul px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal as="h2" className="display relative text-[clamp(2.4rem,5.4vw,5.2rem)] !leading-[0.98] lg:col-span-5">
            <span className="line-mask"><span>Sostener</span></span>
            <span className="line-mask" style={{ "--d": "80ms" } as CSSProperties}><span>al equipo es</span></span>
            <span className="line-mask" style={{ "--d": "160ms" } as CSSProperties}><span>sostener</span></span>
            <span className="line-mask" style={{ "--d": "240ms" } as CSSProperties}><span className="bg-blanco px-[0.12em]">la misión</span></span>
          </Reveal>
          <div className="relative lg:col-span-6 lg:col-start-7 lg:border-l-[3px] lg:border-tinta lg:pl-10">
            {a.team.slice(0, -1).map((p, i) => (
              <Reveal key={i} as="p" self delay={i * 70} className={`text-[1.05rem] font-semibold leading-relaxed md:text-lg ${i ? "mt-5" : ""}`}>
                {p}
              </Reveal>
            ))}
            <Reveal as="p" self delay={200} className="card mt-10 p-6 font-display text-xl font-extrabold leading-snug md:p-8 md:text-2xl" style={{ "--shadow": "var(--color-amarillo)" } as CSSProperties}>
              {a.team[a.team.length - 1]}
            </Reveal>
          </div>
        </div>
      </div>

      {/* Nuestra propuesta de alianza */}
      <div className="px-5 py-24 md:px-10 md:py-36">
        <div className="mx-auto max-w-[1600px]">
          <BlockTitle rule className="text-[clamp(2.1rem,5vw,4.8rem)]">
            Nuestra propuesta de alianza
          </BlockTitle>
          <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <Reveal as="p" self className="font-display text-[clamp(1.3rem,2vw,1.75rem)] font-bold leading-snug">
                {a.proposal}
              </Reveal>
              <Reveal as="p" self delay={100} className="mt-6 text-lg leading-relaxed text-tinta/85">
                {a.belong}
              </Reveal>
              <Reveal self delay={180} className="mt-10 flex flex-wrap gap-4">
                <a href={mailto} className="btn btn-tinta !px-6 !py-4">
                  Quiero ser empresa aliada
                  <Arrow className="arrow size-5" />
                </a>
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-blanco !px-6 !py-4">
                  WhatsApp
                </a>
              </Reveal>
            </div>

            <Reveal as="ul" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8 lg:pl-6">
              {a.benefits.map((b, i) => (
                <li
                  key={b}
                  className={`reveal flex gap-4 border-[2.5px] border-tinta p-5 transition-[transform,box-shadow] duration-300 ease-[var(--ease-expo)] hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[6px_6px_0_var(--color-azul)] md:p-6 ${
                    i === a.benefits.length - 1 ? "bg-amarillo sm:col-span-2" : "bg-blanco"
                  }`}
                  style={{ "--d": `${i * 60}ms` } as CSSProperties}
                >
                  <span className="display tabular text-xl text-azul-marca">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-[1.02rem] font-bold leading-snug md:text-lg">{b}</span>
                </li>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Transparencia y compromiso ──────────────── */

export function Transparency() {
  return (
    <section id="transparencia" className="bg-nube px-5 py-24 md:px-10 md:py-36" aria-labelledby="transparencia-title">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Photo
            src={garrahan}
            alt="Voluntarias de la fundación entregan donaciones en la puerta del Hospital Garrahan."
            aspect="aspect-[10/9]"
            block="amarillo"
            corner="bl"
            line="right"
            sizes="(min-width: 1024px) 40vw, 90vw"
          />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <BlockTitle id="transparencia-title" block="amarillo" className="text-[clamp(1.9rem,8.2vw,3.8rem)] lg:text-[clamp(2.6rem,3.9vw,3.8rem)]">
            Transparencia
            <br />y compromiso
          </BlockTitle>
          <div className="mt-12 space-y-6 text-lg leading-relaxed text-tinta/85">
            {site.transparency.map((p, i) => (
              <Reveal key={i} as="p" self delay={i * 90} className={i === 2 ? "font-display font-bold text-tinta" : undefined}>
                {p}
              </Reveal>
            ))}
          </div>
          <Rule className="mt-12 w-32" />
        </div>
      </div>
    </section>
  );
}
