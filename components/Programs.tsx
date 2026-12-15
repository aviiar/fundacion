import type { CSSProperties } from "react";
import { site } from "@/content/site";
import { Arrow, Rich, SectionLabel } from "./ui";
import { Reveal } from "./Reveal";

export function Programs() {
  return (
    <section id="programas" className="px-5 py-28 md:px-10 md:py-40" aria-labelledby="programas-title">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-8 md:grid-cols-12">
          <SectionLabel n="03" className="md:col-span-3">
            Programas
          </SectionLabel>
          <Reveal as="h2" id="programas-title" className="display text-[clamp(2.6rem,6.4vw,6.4rem)] md:col-span-9">
            <span className="line-mask">
              <span>Cuatro frentes,</span>
            </span>
            <span className="line-mask" style={{ "--d": "100ms" } as CSSProperties}>
              <span>
                <Rich text="*una* misma idea." />
              </span>
            </span>
          </Reveal>
        </div>

        <ul className="mt-20 border-t border-tinta/15">
          {site.programs.map((p, i) => (
            <Reveal
              as="li"
              key={p.n}
              self
              delay={i * 80}
              className="group relative border-b border-tinta/15"
            >
              <div className="absolute inset-0 origin-left scale-x-0 bg-menta transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-x-100" />
              <div className="relative grid gap-4 py-8 md:grid-cols-12 md:items-center md:gap-6 md:py-10 md:pl-0 md:transition-[padding] md:duration-700 md:ease-[var(--ease-expo)] md:group-hover:pl-6">
                <span className="label text-verde md:col-span-1">{p.n}</span>
                <h3 className="display text-[clamp(2.4rem,4.6vw,4.4rem)] md:col-span-4">{p.title}</h3>
                <p className="max-w-[42ch] text-lg leading-snug text-tinta/75 md:col-span-4">{p.text}</p>
                <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
                  <span className="label text-tinta/70">{p.metric}</span>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full border border-tinta/20 transition-all duration-500 ease-[var(--ease-expo)] group-hover:rotate-[-45deg] group-hover:border-lima group-hover:bg-lima">
                    <Arrow className="size-5" />
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
