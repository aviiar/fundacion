import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { site } from "@/content/site";
import mariposa from "@/public/brand/mariposa.png";
import { Arrow, Logo, Ribbon } from "./ui";
import { Reveal } from "./Reveal";

const c = site.contact;
const phoneHref = `https://wa.me/${c.whatsapp}`;
const [emailUser, emailDomain] = c.email.split("@");

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer id="contacto" className="no-print relative overflow-hidden border-t-[3px] border-tinta bg-amarillo" aria-labelledby="contacto-title">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-10 px-5 py-14 md:px-10 md:py-20 lg:grid-cols-12 lg:py-[clamp(2.5rem,6svh,5rem)] lg:items-center lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal as="h2" id="contacto-title" className="display relative isolate text-[clamp(2rem,4.4vw,3.6rem)]">
            <span aria-hidden="true" className="block-grow absolute -left-[0.3em] -top-[0.3em] -z-10 size-[1.5em] bg-blanco" />
            Contacto
          </Reveal>
          <p className="mt-5 max-w-[34ch] font-display text-lg font-extrabold leading-snug md:mt-6 md:text-xl">{site.closing.sign}</p>
          <div className="mt-7 flex flex-wrap gap-3 md:mt-8 md:gap-4">
            <a
              href={`mailto:${c.email}`}
              className="btn btn-tinta !px-5 !py-3.5 text-sm md:!px-6 md:!py-4 md:text-base"
              style={{ "--shadow": "var(--color-blanco)" } as CSSProperties}
            >
              Escribinos
              <Arrow className="arrow size-5" />
            </a>
            <a
              href={phoneHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-blanco !px-5 !py-3.5 text-sm md:!px-6 md:!py-4 md:text-base"
              style={{ "--shadow": "var(--color-tinta)" } as CSSProperties}
            >
              WhatsApp
            </a>
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-px border-[2.5px] border-tinta bg-tinta sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
          <Item label="Instagram" className="sm:col-span-2">
            <a href={`https://www.instagram.com/${c.instagram}/`} target="_blank" rel="noopener noreferrer" className="ulink [overflow-wrap:anywhere]">
              @{c.instagram}
            </a>
          </Item>
          <Item label="Correo" className="sm:col-span-2">
            <a href={`mailto:${c.email}`} className="ulink [overflow-wrap:anywhere]">
              {emailUser}@<wbr />
              {emailDomain}
            </a>
          </Item>
          <Item label="Teléfono · WhatsApp">
            <a href={phoneHref} target="_blank" rel="noopener noreferrer" className="ulink">
              {c.phone}
            </a>
          </Item>
          <Item label="Responsable institucional">
            {c.responsible}
          </Item>
        </dl>
      </div>

      <div className="border-t-[3px] border-tinta bg-blanco">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-5 px-5 py-6 md:flex-row md:items-center md:justify-between md:px-10">
          <div className="flex items-center gap-4">
            <Logo className="!h-12 md:!h-14" />
            <Ribbon className="h-9 w-auto" />
            <Image src={mariposa} alt="" aria-hidden="true" className="float h-auto w-9" />
          </div>
          <div className="flex flex-col gap-3 text-sm font-semibold md:items-end">
            <nav aria-label="Pie de página" className="flex flex-wrap gap-x-5 gap-y-2">
              <Link href="/#donar" className="ulink">
                Donar
              </Link>
              <Link href="/empresas" className="ulink">
                Empresas
              </Link>
              <Link href="/preguntas" className="ulink">
                Preguntas frecuentes
              </Link>
              <Link href="/marca" className="ulink">
                Manual de marca
              </Link>
              <a href="#top" className="ulink">
                Volver arriba ↑
              </a>
            </nav>
            <p className="text-tinta/70">
              © {year} {site.legalName} · <span className="whitespace-nowrap">CUIT {site.legal.cuit}</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Item({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={`min-w-0 bg-blanco px-5 py-4 ${className}`}>
      <dt className="label text-tinta/60">{label}</dt>
      <dd className="mt-1.5 font-display text-base font-bold leading-snug md:text-lg">{children}</dd>
    </div>
  );
}
