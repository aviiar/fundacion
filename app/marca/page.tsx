import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { site } from "@/content/site";
import { contrast, hexToRgb, palette, rgbToCmyk, wcagLevel } from "@/lib/brand";
import { Arrow, Heart, Logo, Photo, Ribbon } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import logo from "@/public/brand/logo-sonrisas-del-corazon.png";
import personaje from "@/public/brand/personaje-corazon.png";
import mariposa from "@/public/brand/mariposa.png";
import isoAmarillo from "@/public/brand/isotipo-sobre-amarillo.png";
import letras from "@/public/brand/logotipo-letras.png";
import abrazo from "@/assets/fotos/abrazo.jpg";
import festejo from "@/assets/fotos/festejo-ultima-quimio.jpg";
import bombonera from "@/assets/fotos/caravana-bombonera.jpg";
import manualidades from "@/assets/fotos/manualidades.jpg";
import { PrintButton } from "./PrintButton";

export const metadata: Metadata = {
  title: "Manual de marca",
  description: `Manual de identidad de ${site.legalName}: logo, color, tipografía, elementos gráficos, voz y aplicaciones.`,
};

const SECTIONS = [
  ["00", "Introducción", "intro"],
  ["01", "Esencia", "esencia"],
  ["02", "Logotipo", "logo"],
  ["03", "Color", "color"],
  ["04", "Tipografía", "tipografia"],
  ["05", "Elementos gráficos", "elementos"],
  ["06", "Fotografía", "fotografia"],
  ["07", "Voz y tono", "voz"],
  ["08", "Aplicaciones", "aplicaciones"],
  ["09", "Descargas", "descargas"],
] as const;

export default function BrandManual() {
  return (
    <div className="pt-[4.75rem] md:pt-[5.5rem]">
      <Cover />
      <div className="mx-auto grid max-w-[1600px] grid-cols-[minmax(0,1fr)] gap-10 px-5 md:px-10 lg:grid-cols-12">
        <aside className="no-print hidden lg:col-span-3 lg:block">
          <nav aria-label="Índice del manual" className="sticky top-28 py-24">
            <p className="label text-tinta/60">Índice</p>
            <ol className="mt-6 space-y-2.5">
              {SECTIONS.map(([n, label, id]) => (
                <li key={id}>
                  <a href={`#${id}`} className="group flex items-baseline gap-3">
                    <span className="label text-azul-marca">{n}</span>
                    <span className="ulink font-display text-[0.92rem] font-bold">{label}</span>
                  </a>
                </li>
              ))}
            </ol>
            <div className="mt-10">
              <PrintButton />
            </div>
          </nav>
        </aside>
        <div className="min-w-0 lg:col-span-9">
          <Intro />
          <Essence />
          <LogoSection />
          <ColorSection />
          <TypeSection />
          <Elements />
          <Photography />
          <Voice />
          <Applications />
          <Downloads />
        </div>
      </div>
    </div>
  );
}

/* ─── Estructura ─────────────────────────────── */

function Cover() {
  return (
    <header className="relative overflow-hidden border-b-[3px] border-tinta px-5 pb-16 pt-10 md:px-10 md:pb-24">
      <span aria-hidden="true" className="absolute right-[12%] top-0 hidden h-[60%] w-[18%] bg-azul md:block" />
      <span aria-hidden="true" className="absolute bottom-0 right-[38%] top-0 hidden w-[3px] bg-tinta md:block" />
      <div className="relative mx-auto max-w-[1600px]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="label flex items-center gap-2">
            <Ribbon className="h-5 w-auto" /> Manual de marca · v1.0
          </p>
          <p className="label text-tinta/60">Diciembre 2026</p>
        </div>
        <Reveal self className="mt-14 max-w-[46rem] md:mt-20">
          <Logo priority className="!h-auto !w-full" />
        </Reveal>
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-12">
          <p className="display text-[clamp(1.6rem,3.4vw,3.1rem)] !leading-[1.04] md:col-span-7">
            Una guía para que todo lo que hacemos se vea, suene y se sienta como{" "}
            <span className="highlight is-in">Sonrisas</span> <span className="highlight is-in">del Corazón</span>.
          </p>
          <p className="max-w-[40ch] text-lg font-semibold leading-relaxed text-tinta/80 md:col-span-4 md:col-start-9">
            Para el equipo, voluntarios, diseñadores, imprentas y empresas aliadas. Si algo no está acá, preguntate: ¿esto acompaña
            y celebra?
          </p>
        </div>
      </div>
    </header>
  );
}

function Section({ n, id, title, lead, children }: { n: string; id: string; title: string; lead?: string; children: ReactNode }) {
  return (
    <section id={id} className="print-break border-b-[3px] border-tinta py-24 md:py-32" aria-labelledby={`${id}-t`}>
      <p className="label text-azul-marca">{n}</p>
      <Reveal as="h2" id={`${id}-t`} className="display relative isolate mt-8 text-[clamp(2.1rem,7.4vw,5.6rem)] lg:text-[clamp(2.6rem,4.6vw,5.2rem)]">
        <span aria-hidden="true" className="block-grow absolute -left-[0.3em] -top-[0.3em] -z-10 size-[1.5em] bg-azul" />
        <span className="relative">{title}</span>
      </Reveal>
      {lead && <p className="mt-10 max-w-[58ch] text-xl font-semibold leading-relaxed text-tinta/80">{lead}</p>}
      <div className="mt-16">{children}</div>
    </section>
  );
}

function Sub({ title, children, note }: { title: string; children: ReactNode; note?: string }) {
  return (
    <div className="mt-20 first:mt-0">
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-t-[3px] border-tinta pt-5">
        <h3 className="font-display text-2xl font-black uppercase tracking-tight">{title}</h3>
        {note && <p className="label text-tinta/60">{note}</p>}
      </div>
      <div className="mt-8">{children}</div>
    </div>
  );
}

function Rule({ ok, children }: { ok: boolean; children: ReactNode }) {
  return (
    <li className="flex items-start gap-3 font-semibold leading-snug">
      <span className={`mt-0.5 grid size-6 shrink-0 place-items-center border-2 border-tinta ${ok ? "bg-amarillo" : "bg-rojo text-blanco"}`}>
        {ok ? (
          <svg viewBox="0 0 16 16" className="size-3.5" fill="none" aria-hidden="true">
            <path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
          </svg>
        ) : (
          <svg viewBox="0 0 16 16" className="size-3" fill="none" aria-hidden="true">
            <path d="m3 3 10 10M13 3 3 13" stroke="currentColor" strokeWidth="2.4" />
          </svg>
        )}
      </span>
      <span>
        <span className="sr-only">{ok ? "Sí: " : "No: "}</span>
        {children}
      </span>
    </li>
  );
}

/* ─── 00 · Introducción ──────────────────────── */

function Intro() {
  return (
    <Section
      n="00"
      id="intro"
      title="Introducción"
      lead="Fundación Sonrisas del Corazón acompaña hace 16 años a niños y niñas que atraviesan tratamientos oncológicos y a sus familias. La marca tiene que transmitir eso mismo: alegría que acompaña, sin perder seriedad ni transparencia."
    >
      <div className="grid gap-px border-[2.5px] border-tinta bg-tinta sm:grid-cols-3">
        {[
          ["Para quién", "Equipo, voluntarios, diseñadores, imprentas, medios y empresas aliadas."],
          ["Qué contiene", "Logo, colores, tipografías, elementos gráficos, fotografía, voz y ejemplos de uso."],
          ["Cómo usarlo", "Seguí las reglas; ante la duda, pedí revisión a la fundación antes de publicar."],
        ].map(([t, d]) => (
          <div key={t} className="bg-blanco p-6">
            <p className="label text-azul-marca">{t}</p>
            <p className="mt-3 font-semibold leading-snug">{d}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ─── 01 · Esencia ───────────────────────────── */

function Essence() {
  const words = ["Alegría", "Contención", "Celebración", "Compromiso", "Transparencia"];
  const bgs = ["bg-amarillo", "bg-blanco", "bg-azul", "bg-blanco", "bg-amarillo"];
  return (
    <Section n="01" id="esencia" title="Esencia">
      <Sub title="Propósito">
        <p className="display max-w-[22ch] text-[clamp(1.6rem,3.6vw,3.2rem)] !leading-[1.04]">
          Transformamos momentos difíciles en <span className="highlight is-in">recuerdos</span> que acompañan toda la vida.
        </p>
      </Sub>
      <Sub title="Lo que nos hace únicos">
        <div className="grid gap-6 md:grid-cols-2">
          {site.unique.map((u, i) => (
            <div key={u.id} className="card p-6 md:p-8" style={{ "--shadow": i ? "var(--color-amarillo)" : "var(--color-azul)" } as CSSProperties}>
              <p className="font-display text-xl font-black uppercase">{u.title}</p>
              <p className="mt-3 font-semibold text-tinta/80">{u.kicker}</p>
            </div>
          ))}
        </div>
      </Sub>
      <Sub title="Palabras que nos definen" note="Tomadas de nuestra presentación institucional">
        <ul className="flex flex-wrap gap-3">
          {words.map((w, i) => (
            <li key={w} className={`display border-[2.5px] border-tinta px-5 py-3 text-[clamp(1.1rem,2.2vw,1.8rem)] ${bgs[i]}`}>
              {w}
            </li>
          ))}
        </ul>
      </Sub>
    </Section>
  );
}

/* ─── 02 · Logotipo ──────────────────────────── */

const MISUSES: { label: string; style?: CSSProperties; bg?: string; photo?: boolean }[] = [
  { label: "No deformar", style: { transform: "scaleX(1.45)" } },
  { label: "No rotar", style: { transform: "rotate(-14deg)" } },
  { label: "No cambiar los colores", style: { filter: "hue-rotate(140deg)" } },
  { label: "No sobre azul bloque", bg: "bg-azul" },
  { label: "No sobre fotos cargadas", photo: true },
  { label: "No agregar sombras ni efectos", style: { filter: "drop-shadow(8px 8px 4px rgb(0 0 0 / .6)) blur(0.6px)" } },
];

function LogoSection() {
  return (
    <Section
      n="02"
      id="logo"
      title="Logotipo"
      lead="Nuestro logo es un personaje: un corazón que sonríe, guiña y levanta el pulgar. Lo acompañan las letras dibujadas a mano, un corazón chico y una mariposa. Es nuestra firma y no se redibuja."
    >
      <Sub title="Versión principal" note="Siempre sobre fondo claro">
        <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
          <div className="grid min-h-72 place-items-center border-[2.5px] border-tinta bg-blanco p-10">
            <Logo className="!h-auto !w-full max-w-[30rem]" />
          </div>
          <div className="grid min-h-72 place-items-center border-[2.5px] border-tinta bg-amarillo p-10">
            <Logo className="!h-auto !w-full max-w-[18rem]" />
          </div>
        </div>
      </Sub>

      <Sub title="Anatomía">
        <div className="grid grid-cols-2 gap-px border-[2.5px] border-tinta bg-tinta md:grid-cols-4">
          <Part name="Personaje corazón" text="Rojo corazón con contorno negro, guantes blancos y zapatos azules.">
            <Image src={personaje} alt="" className="h-auto max-h-24 w-auto" />
          </Part>
          <Part name="Logotipo" text="“Sonrisas del Corazón” en letras dibujadas a mano, azul logo con contorno.">
            <Image src={letras} alt="" className="h-auto w-full max-w-[11rem]" />
          </Part>
          <Part name="Corazón chico" text="Acompaña a la palabra “Corazón”. Rojo corazón, sin contorno.">
            <Heart className="size-12 text-rojo" />
          </Part>
          <Part name="Mariposa" text="Naranja: transformación. Es el único lugar donde va el naranja.">
            <Image src={mariposa} alt="" className="h-auto w-20" />
          </Part>
        </div>
      </Sub>

      <Sub title="Isotipo" note="Para avatares, favicon y espacios chicos">
        <div className="flex flex-wrap items-end gap-6">
          <div className="grid size-48 place-items-center border-[2.5px] border-tinta bg-blanco p-4">
            <Image src={personaje} alt="Isotipo: el personaje corazón" className="h-auto w-full" />
          </div>
          <div className="size-32 overflow-hidden border-[2.5px] border-tinta">
            <Image src={isoAmarillo} alt="Isotipo sobre amarillo" className="size-full" />
          </div>
          <div className="size-20 overflow-hidden rounded-full border-[2.5px] border-tinta">
            <Image src={isoAmarillo} alt="Isotipo en avatar circular" className="size-full" />
          </div>
          <p className="max-w-[34ch] font-semibold leading-snug text-tinta/75">
            El personaje solo, sin letras, cuando el nombre ya está presente o el espacio es menor a 120 px de ancho. El avatar circular es
            la única excepción a las esquinas rectas, porque lo imponen las redes.
          </p>
        </div>
      </Sub>

      <Sub title="Área de resguardo y tamaño mínimo">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-center">
          <div className="bg-nube p-6 md:p-12">
            <div className="relative border-2 border-dashed border-azul-marca p-[12%]">
              <Logo className="!h-auto !w-full" />
              {["left-0 top-0", "right-0 top-0", "bottom-0 left-0", "bottom-0 right-0"].map((pos) => (
                <span key={pos} className={`label absolute ${pos} grid aspect-square w-[12%] place-items-center bg-azul/40 !text-[0.6rem]`}>
                  X
                </span>
              ))}
            </div>
          </div>
          <ul className="space-y-4">
            <Rule ok>
              Dejá libre alrededor del logo un espacio <strong>X</strong> igual a la altura del corazón chico.
            </Rule>
            <Rule ok>
              Tamaño mínimo: <strong>120 px</strong> de ancho en pantalla y <strong>30 mm</strong> en impresos.
            </Rule>
            <Rule ok>Más chico que eso, usá el isotipo.</Rule>
          </ul>
        </div>
      </Sub>

      <Sub title="Usos incorrectos">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {MISUSES.map((u) => (
            <figure key={u.label}>
              <div className={`relative grid h-40 place-items-center overflow-hidden border-[2.5px] border-tinta p-6 ${u.bg ?? "bg-blanco"}`}>
                {u.photo && <Image src={festejo} alt="" fill sizes="300px" className="object-cover" />}
                <Image src={logo} alt="" className="relative h-auto w-[80%] max-w-[12rem]" style={u.style} />
                <span className="absolute right-2 top-2 grid size-7 place-items-center border-2 border-tinta bg-rojo text-blanco" aria-hidden="true">
                  <svg viewBox="0 0 16 16" className="size-3" fill="none">
                    <path d="m3 3 10 10M13 3 3 13" stroke="currentColor" strokeWidth="2.4" />
                  </svg>
                </span>
              </div>
              <figcaption className="label mt-3">{u.label}</figcaption>
            </figure>
          ))}
        </div>
      </Sub>
    </Section>
  );
}

function Part({ name, text, children }: { name: string; text: string; children: ReactNode }) {
  return (
    <div className="flex flex-col bg-blanco p-5">
      <div className="grid h-28 place-items-center">{children}</div>
      <p className="label mt-4">{name}</p>
      <p className="mt-2 text-sm font-semibold leading-snug text-tinta/75">{text}</p>
    </div>
  );
}

/* ─── 03 · Color ─────────────────────────────── */

const SHARES = [
  ["blanco", 58],
  ["tinta", 14],
  ["azul", 12],
  ["amarillo", 10],
  ["rojo", 4],
  ["dorado", 2],
] as const;

const PAIRS = [
  ["#111111", "#FFFFFF"],
  ["#111111", "#FDDE55"],
  ["#111111", "#6282B0"],
  ["#FFFFFF", "#E10019"],
  ["#0060A8", "#FFFFFF"],
  ["#FFFFFF", "#6282B0"],
] as const;

function ColorSection() {
  const byKey = Object.fromEntries(palette.map((p) => [p.key, p]));
  return (
    <Section
      n="03"
      id="color"
      title="Color"
      lead="Colores claros, bloques planos y negro para el borde. El azul y el amarillo son los bloques; el rojo es el corazón y se reserva para lo más importante: donar."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {palette.map((c) => (
          <Swatch key={c.key} name={c.name} hex={c.hex} role={c.role} />
        ))}
      </div>

      <Sub title="Proporción" note="Cuánto de cada color en una pieza típica">
        <div className="flex h-20 border-[2.5px] border-tinta">
          {SHARES.map(([k, v]) => (
            <div
              key={k}
              className="relative border-r-[2.5px] border-tinta last:border-r-0"
              style={{ width: `${v}%`, background: byKey[k].hex }}
              title={`${byKey[k].name} ${v}%`}
            >
              {v >= 10 && <span className={`label absolute bottom-2 left-2 ${k === "tinta" ? "text-blanco" : ""}`}>{v}%</span>}
            </div>
          ))}
        </div>
      </Sub>

      <Sub title="Combinaciones de texto" note="Contraste WCAG 2.1">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {PAIRS.map(([fg, bg]) => {
            const r = contrast(fg, bg);
            const lvl = wcagLevel(r);
            return (
              <div key={fg + bg} className="flex items-center justify-between gap-4 border-[2.5px] border-tinta p-5" style={{ background: bg, color: fg }}>
                <span className="font-display text-2xl font-black">Aa</span>
                <span className="text-right text-sm font-bold">
                  {r.toFixed(1).replace(".", ",")}:1
                  <br />
                  <span className="label">{lvl === "AA grande" ? "Solo títulos" : lvl}</span>
                </span>
              </div>
            );
          })}
        </div>
      </Sub>
    </Section>
  );
}

function Swatch({ name, hex, role }: { name: string; hex: string; role: string }) {
  const rgb = hexToRgb(hex);
  const cmyk = rgbToCmyk(rgb);
  const ink = contrast(hex, "#FFFFFF") > contrast(hex, "#111111") ? "#FFFFFF" : "#111111";
  return (
    <div className="border-[2.5px] border-tinta">
      <div className="flex h-36 items-end justify-between gap-3 border-b-[2.5px] border-tinta p-4" style={{ background: hex, color: ink }}>
        <span className="font-display text-lg font-black uppercase leading-tight">{name}</span>
        <span className="label">{hex}</span>
      </div>
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 p-4 text-sm">
        <dt className="label text-tinta/60">RGB</dt>
        <dd className="tabular font-semibold">{rgb.join(" · ")}</dd>
        <dt className="label text-tinta/60">CMYK</dt>
        <dd className="tabular font-semibold">{cmyk.join(" · ")}</dd>
        <dt className="label text-tinta/60">Uso</dt>
        <dd className="font-semibold leading-snug">{role}</dd>
      </dl>
    </div>
  );
}

/* ─── 04 · Tipografía ────────────────────────── */

function TypeSection() {
  return (
    <Section
      n="04"
      id="tipografia"
      title="Tipografía"
      lead="Dos familias gratuitas de Google Fonts. Montserrat Black en mayúsculas para titular con fuerza; Raleway para leer con calma."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="card p-6 md:p-8">
          <p className="label text-azul-marca">Títulos · Montserrat Black 900</p>
          <p className="display mt-6 text-[clamp(3rem,7vw,6rem)]">Aa Ññ</p>
          <p className="display mt-4 text-xl [overflow-wrap:anywhere]">ABCDEFGHIJKLMNÑOPQRSTUVWXYZ 0123456789</p>
          <p className="mt-4 text-sm font-semibold text-tinta/75">Siempre en mayúsculas, interlineado 0,95. Un solo peso para titular.</p>
        </div>
        <div className="card p-6 md:p-8" style={{ "--shadow": "var(--color-amarillo)" } as CSSProperties}>
          <p className="label text-azul-marca">Texto · Raleway 500</p>
          <p className="mt-6 text-[clamp(3rem,7vw,6rem)] font-medium leading-none">Aa Ññ</p>
          <p className="mt-4 text-xl font-medium [overflow-wrap:anywhere]">abcdefghijklmnñopqrstuvwxyz 0123456789</p>
          <p className="mt-4 text-sm font-semibold text-tinta/75">Para párrafos, desde 16 px e interlineado 1,6. Para destacar, Montserrat Bold.</p>
        </div>
      </div>

      <Sub title="Escala">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-left">
            <tbody>
              {[
                ["Título portada", "display text-5xl", "Montserrat 900 · 48–96 px"],
                ["Título sección", "display text-4xl", "Montserrat 900 · 36–88 px"],
                ["Subtítulo", "font-display text-2xl font-extrabold", "Montserrat 800 · 22–32 px"],
                ["Etiqueta", "label", "Montserrat 800 · 12 px · +14 %"],
                ["Párrafo", "text-lg", "Raleway 500 · 16–20 px"],
              ].map(([name, cls, spec]) => (
                <tr key={name} className="border-t-[1.5px] border-tinta/25">
                  <td className="py-5 pr-6 align-middle">
                    <span className={cls}>{name}</span>
                  </td>
                  <td className="label whitespace-nowrap py-5 text-right text-tinta/60">{spec}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Sub>
    </Section>
  );
}

/* ─── 05 · Elementos gráficos ────────────────── */

function Elements() {
  return (
    <Section
      n="05"
      id="elementos"
      title="Elementos gráficos"
      lead="Nuestro juego con el borde: bloques de color planos que se corren detrás de títulos y fotos, y líneas negras gruesas que ordenan la página. Esquinas siempre rectas."
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Element title="Bloque azul" text="Un cuadrado detrás de la primera letra de cada título, o desplazado detrás de una foto.">
          <p className="display relative isolate text-[clamp(1.8rem,4vw,2.4rem)]">
            <span className="absolute -left-3 -top-3 -z-10 size-[1.6em] bg-azul" />
            Quiénes somos
          </p>
        </Element>
        <Element title="Bloque amarillo" text="Para resaltar una palabra o detrás de fotos. Nunca más de un resaltado por título.">
          <p className="display text-[clamp(1.8rem,4vw,2.4rem)]">
            Mis <span className="highlight is-in">recuerdos</span>
          </p>
        </Element>
        <Element title="Línea negra" text="3 px. Vertical para dividir columnas, horizontal debajo de títulos. Puede pasarse de largo.">
          <div className="relative h-24 w-full">
            <span className="absolute left-[30%] top-0 h-full w-[3px] bg-tinta" />
            <span className="absolute left-0 top-1/2 h-[3px] w-[85%] bg-tinta" />
            <span className="absolute left-[30%] top-0 size-10 -translate-x-full bg-azul" />
          </div>
        </Element>
        <Element title="Sombra sólida" text="Botones y tarjetas: borde negro de 2,5 px y una sombra plana desplazada, nunca difusa.">
          <span className="btn btn-rojo pointer-events-none">
            <Heart className="size-4" /> Donar
          </span>
        </Element>
        <Element title="Moño dorado" text="Símbolo internacional de la lucha contra el cáncer infantil. Acompaña, no protagoniza.">
          <Ribbon className="h-24 w-auto" />
        </Element>
        <Element title="Corazón y mariposa" text="El corazón rojo marca lo que más importa. La mariposa naranja aparece solo como detalle.">
          <div className="flex items-end gap-6">
            <Heart className="size-16 text-rojo" />
            <Image src={mariposa} alt="" className="h-auto w-20" />
          </div>
        </Element>
      </div>
      <Sub title="Reglas">
        <ul className="grid gap-4 md:grid-cols-2">
          <Rule ok>Esquinas rectas en botones, tarjetas, fotos y bloques.</Rule>
          <Rule ok>Un bloque por título; el texto siempre por encima del bloque.</Rule>
          <Rule ok>Mucho blanco alrededor: la página respira.</Rule>
          <Rule ok>Colores planos, sin degradés.</Rule>
          <Rule ok={false}>Bordes redondeados o sombras difusas.</Rule>
          <Rule ok={false}>Más de tres colores de bloque en una misma pieza.</Rule>
        </ul>
      </Sub>
    </Section>
  );
}

function Element({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <div className="border-[2.5px] border-tinta">
      <div className="grid min-h-44 place-items-center overflow-hidden border-b-[2.5px] border-tinta bg-blanco p-8">{children}</div>
      <div className="p-5">
        <p className="font-display text-lg font-black uppercase">{title}</p>
        <p className="mt-2 font-semibold leading-snug text-tinta/75">{text}</p>
      </div>
    </div>
  );
}

/* ─── 06 · Fotografía ────────────────────────── */

function Photography() {
  return (
    <Section
      n="06"
      id="fotografia"
      title="Fotografía"
      lead="Fotos reales de nuestros festejos, caravanas y encuentros. Mostramos alegría, vínculo y celebración: los chicos como protagonistas, nunca como objeto de lástima."
    >
      <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-6">
        <Photo src={abrazo} alt="Voluntarias abrazan a una nena con tutú." aspect="aspect-[3/4]" corner="br" sizes="(min-width: 768px) 20vw, 45vw" />
        <Photo src={festejo} alt="Festejo de última quimio." aspect="aspect-[3/4]" block="amarillo" corner="bl" sizes="(min-width: 768px) 20vw, 45vw" />
        <Photo src={bombonera} alt="Caravana Dorada frente a la Bombonera." aspect="aspect-[3/4]" corner="tr" sizes="(min-width: 768px) 20vw, 45vw" />
        <Photo src={manualidades} alt="Taller de manualidades en el hospital." aspect="aspect-[3/4]" block="amarillo" corner="br" sizes="(min-width: 768px) 20vw, 45vw" />
      </div>
      <div className="mt-16 grid gap-10 md:grid-cols-2">
        <ul className="space-y-4">
          <Rule ok>Momentos reales: risas, abrazos, disfraces, celebraciones.</Rule>
          <Rule ok>Luz natural y colores vivos, sin filtros que cambien la piel.</Rule>
          <Rule ok>Encuadre con un bloque de color desplazado y, a veces, una línea negra.</Rule>
          <Rule ok>Autorización firmada de madres, padres o tutores para toda imagen de menores.</Rule>
        </ul>
        <ul className="space-y-4">
          <Rule ok={false}>Procedimientos médicos, dolor o llanto.</Rule>
          <Rule ok={false}>Datos que identifiquen al chico: nombre completo, diagnóstico, hospital o sala.</Rule>
          <Rule ok={false}>Fotos de bancos de imágenes que simulen ser nuestras.</Rule>
          <Rule ok={false}>Esquinas redondeadas o marcos decorativos.</Rule>
        </ul>
      </div>
    </Section>
  );
}

/* ─── 07 · Voz y tono ────────────────────────── */

const SAY = [
  ["Chicos y chicas que atraviesan un tratamiento oncológico.", "Pobres nenes enfermos."],
  ["Celebramos cada etapa superada.", "Sufren una terrible enfermedad."],
  ["Sumate. Tu aporte se convierte en sonrisas.", "Si no ayudás, nadie lo hará."],
  ["Acompañamos a las familias.", "Rescatamos a las familias."],
  ["Contamos en qué usamos cada aporte.", "Confiá en nosotros."],
] as const;

function Voice() {
  return (
    <Section
      n="07"
      id="voz"
      title="Voz y tono"
      lead="Hablamos como hablamos con las familias: cálidos, cercanos y claros. Usamos el voseo rioplatense. Celebramos sin minimizar y pedimos ayuda sin dar lástima."
    >
      <div className="grid grid-cols-1 gap-px border-[2.5px] border-tinta bg-tinta sm:grid-cols-2">
        {[
          ["Cálida", "Cada mensaje es un abrazo."],
          ["Festiva", "Cada logro merece festejo."],
          ["Clara", "Frases cortas, sin tecnicismos."],
          ["Comprometida", "Transparente con cada aporte."],
        ].map(([t, d], i) => (
          <div key={t} className={`min-w-0 p-5 ${i % 3 === 0 ? "bg-amarillo" : "bg-blanco"}`}>
            <p className="display text-[clamp(1.3rem,2.4vw,1.8rem)]">{t}</p>
            <p className="mt-2 text-sm font-semibold">{d}</p>
          </div>
        ))}
      </div>
      <Sub title="Decimos / No decimos">
        <div className="border-t-[2.5px] border-tinta">
          {SAY.map(([yes, no]) => (
            <div key={yes} className="grid gap-3 border-b-[1.5px] border-tinta/25 py-5 md:grid-cols-2 md:gap-6">
              <p className="flex items-start gap-3 font-display text-lg font-bold">
                <Heart className="mt-1 size-4 shrink-0 text-rojo" /> {yes}
              </p>
              <p className="text-lg font-semibold text-tinta/55 line-through decoration-rojo decoration-2">{no}</p>
            </div>
          ))}
        </div>
      </Sub>
    </Section>
  );
}

/* ─── 08 · Aplicaciones ──────────────────────── */

function Applications() {
  return (
    <Section n="08" id="aplicaciones" title="Aplicaciones" lead="Así se combinan los elementos en las piezas más comunes.">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        {/* Post cuadrado */}
        <figure>
          <div className="@container relative aspect-square overflow-hidden border-[2.5px] border-tinta bg-blanco p-[7%]">
            <span className="absolute right-[6%] top-0 h-[34%] w-[22%] bg-azul" />
            <span className="absolute bottom-0 right-[31%] top-0 w-[3px] bg-tinta" />
            <Ribbon className="relative h-[13%] w-auto" />
            <p className="display relative mt-[6%] text-[7.4cqw] !leading-[1]">
              ¡Hoy
              <br />
              festejamos
              <br />
              una <span className="highlight is-in">última</span>
              <br />
              quimio!
            </p>
            <div className="absolute bottom-[6%] left-[7%] w-[38%]">
              <Logo className="!h-auto !w-full" />
            </div>
            <div className="absolute bottom-[6%] right-[6%] aspect-[3/4] w-[30%] border-[2.5px] border-tinta">
              <Image src={festejo} alt="" fill sizes="240px" className="object-cover" />
            </div>
          </div>
          <figcaption className="label mt-3">Post de Instagram · 1080 × 1080</figcaption>
        </figure>

        <div className="flex flex-col gap-8">
          <figure>
            <div className="card p-6" style={{ "--shadow": "var(--color-amarillo)" } as CSSProperties}>
              <p className="label flex items-center gap-2">
                <span className="live-dot text-rojo" /> En vivo
              </p>
              <p className="display tabular mt-3 text-4xl">$ 1.250.000</p>
              <div className="mt-4 h-3 border-2 border-tinta">
                <div className="h-full w-[62%] bg-rojo" />
              </div>
            </div>
            <figcaption className="label mt-3">Contador de campaña (ejemplo)</figcaption>
          </figure>
          <figure>
            <div className="flex flex-wrap gap-4">
              <span className="btn btn-rojo pointer-events-none">
                Donar ahora <Arrow className="size-5" />
              </span>
              <span className="btn btn-blanco pointer-events-none" style={{ "--shadow": "var(--color-amarillo)" } as CSSProperties}>
                Sumá tu empresa
              </span>
            </div>
            <figcaption className="label mt-4">Botones: rojo solo para donar</figcaption>
          </figure>
          <figure>
            <div className="flex items-center gap-5 border-[2.5px] border-tinta p-5">
              <Image src={personaje} alt="" className="h-auto w-14 shrink-0" />
              <div className="min-w-0 border-l-[3px] border-tinta pl-5">
                <p className="font-display font-black uppercase">{site.contact.responsible}</p>
                <p className="text-sm font-semibold">Responsable institucional · {site.legalName}</p>
                <p className="mt-1 text-sm font-semibold text-azul-marca [overflow-wrap:anywhere]">
                  {site.contact.phone} · @{site.contact.instagram}
                </p>
              </div>
            </div>
            <figcaption className="label mt-3">Firma de email</figcaption>
          </figure>
        </div>
      </div>
    </Section>
  );
}

/* ─── 09 · Descargas ─────────────────────────── */

const FILES = [
  ["Logo principal", "PNG transparente · 709 × 302", "/brand/logo-sonrisas-del-corazon.png"],
  ["Logotipo (solo letras)", "PNG transparente · 539 × 180", "/brand/logotipo-letras.png"],
  ["Personaje corazón", "PNG transparente", "/brand/personaje-corazon.png"],
  ["Isotipo cuadrado", "PNG transparente · 512 × 512", "/brand/isotipo-corazon.png"],
  ["Isotipo sobre amarillo", "PNG · 512 × 512 · avatares", "/brand/isotipo-sobre-amarillo.png"],
  ["Mariposa", "PNG transparente", "/brand/mariposa.png"],
] as const;

function Downloads() {
  return (
    <Section n="09" id="descargas" title="Descargas">
      <ul className="border-t-[2.5px] border-tinta">
        {FILES.map(([name, spec, href]) => (
          <li key={href} className="border-b-[1.5px] border-tinta/25">
            <a href={href} download className="group flex items-center justify-between gap-4 py-5 transition-colors hover:bg-amarillo md:px-3">
              <span>
                <span className="block font-display text-lg font-black uppercase">{name}</span>
                <span className="label text-tinta/60">{spec}</span>
              </span>
              <span className="grid size-10 shrink-0 place-items-center border-[2.5px] border-tinta bg-blanco transition-transform group-hover:translate-y-0.5">
                <svg viewBox="0 0 16 16" className="size-4" fill="none" aria-hidden="true">
                  <path d="M8 2v9m0 0 3.5-3.5M8 11 4.5 7.5M3 14h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
                </svg>
              </span>
            </a>
          </li>
        ))}
        {[
          ["Montserrat", "https://fonts.google.com/specimen/Montserrat"],
          ["Raleway", "https://fonts.google.com/specimen/Raleway"],
        ].map(([name, href]) => (
          <li key={name} className="border-b-[1.5px] border-tinta/25">
            <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 py-5 transition-colors hover:bg-amarillo md:px-3">
              <span className="min-w-0">
                <span className="block font-display text-lg font-black uppercase">Tipografía {name}</span>
                <span className="label text-tinta/60">Google Fonts · licencia libre (OFL)</span>
              </span>
              <Arrow className="size-5 shrink-0 -rotate-45" />
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-10 max-w-[56ch] font-semibold leading-relaxed text-tinta/75">
        ¿Necesitás el logo en vector (SVG o AI) para imprenta o bordado? Escribinos a{" "}
        <a href={`mailto:${site.contact.email}`} className="ulink break-all text-azul-marca">
          {site.contact.email}
        </a>
        .
      </p>
    </Section>
  );
}
