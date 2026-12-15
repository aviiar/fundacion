import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { site } from "@/content/site";
import mariposa from "@/public/brand/mariposa.png";
import { Arrow, Logo, Ribbon } from "./ui";
import { Reveal } from "./Reveal";

const c = site.contact;
const phoneHref = `https://wa.me/${c.whatsapp}`;

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer id="contacto" className="no-print relative overflow-hidden border-t-[3px] border-tinta bg-amarillo" aria-labelledby="contacto-title">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-14 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal as="h2" id="contacto-title" className="display relative isolate text-[clamp(1.9rem,8.2vw,4rem)] lg:text-[clamp(2.6rem,3.7vw,3.7rem)]">
            <span aria-hidden="true" className="block-grow absolute -left-[0.3em] -top-[0.3em] -z-10 size-[1.5em] bg-blanco" />
            Contacto
            <br />
            institucional
          </Reveal>
          <p className="mt-8 max-w-[38ch] text-lg font-semibold leading-relaxed">
            Escribinos para donar, sumar a tu empresa, ser voluntario o acercarnos una historia.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href={`mailto:${c.email}`} className="btn btn-tinta !px-6 !py-4" style={{ "--shadow": "var(--color-blanco)" } as CSSProperties}>
              Escribinos
              <Arrow className="arrow size-5" />
            </a>
            <a href={phoneHref} target="_blank" rel="noopener noreferrer" className="btn btn-blanco !px-6 !py-4" style={{ "--shadow": "var(--color-tinta)" } as CSSProperties}>
              WhatsApp
            </a>
          </div>
        </div>

        <dl className="grid gap-px self-start border-[2.5px] border-tinta bg-tinta sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
          <Item label="Instagram" className="sm:col-span-2">
            <a href={`https://www.instagram.com/${c.instagram}/`} target="_blank" rel="noopener noreferrer" className="ulink break-all">
              @{c.instagram}
            </a>
          </Item>
          <Item label="Correo" className="sm:col-span-2">
            <a href={`mailto:${c.email}`} className="ulink break-all">
              {c.email}
            </a>
          </Item>
          <Item label="Teléfono · WhatsApp">
            <a href={phoneHref} target="_blank" rel="noopener noreferrer" className="ulink">
              {c.phone}
            </a>
          </Item>
          <Item label="Responsable institucional">{c.responsible}</Item>
          <Item label="CUIT" className="sm:col-span-2">
            {site.legal.cuit}
          </Item>
        </dl>
      </div>

      {/* Logo grande */}
      <div className="relative border-t-[3px] border-tinta bg-blanco">
        <span aria-hidden="true" className="absolute bottom-0 right-[22%] top-0 hidden w-[3px] bg-tinta md:block" />
        <span aria-hidden="true" className="absolute right-[22%] top-0 hidden size-16 bg-azul md:block" />
        <div className="relative mx-auto flex max-w-[1600px] flex-col gap-10 px-5 py-14 md:flex-row md:items-end md:justify-between md:px-10 md:py-16">
          <Logo className="!h-auto !w-[min(100%,34rem)]" />
          <div className="flex items-end gap-6">
            <Ribbon className="h-16 w-auto" />
            <Image src={mariposa} alt="" aria-hidden="true" className="float h-auto w-14" />
          </div>
        </div>
      </div>

      <div className="border-t-[3px] border-tinta bg-blanco">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-4 px-5 py-6 text-sm font-semibold md:flex-row md:items-center md:justify-between md:px-10">
          <p>
            © {year} {site.legalName} · CUIT {site.legal.cuit}
          </p>
          <nav aria-label="Pie de página" className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/#donar" className="ulink">
              Donar
            </Link>
            <Link href="/#empresas" className="ulink">
              Empresas
            </Link>
            <Link href="/marca" className="ulink">
              Manual de marca
            </Link>
            <a href="#top" className="ulink">
              Volver arriba ↑
            </a>
          </nav>
        </div>
      </div>

    </footer>
  );
}

function Item({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={`bg-blanco p-5 md:p-6 ${className}`}>
      <dt className="label text-tinta/60">{label}</dt>
      <dd className="mt-2 font-display text-lg font-bold leading-snug">{children}</dd>
    </div>
  );
}
