import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { site } from "@/content/site";
import { contrast, hexToRgb, palette, rgbToCmyk, wcagLevel } from "@/lib/brand";
import { Isotipo, Leaf, Marker, Rich, Wordmark } from "@/components/ui";
import { LEAF_PATH, LOGO_VIEWBOX, WORDMARK_PATH } from "@/components/logo-paths";
import { Reveal } from "@/components/Reveal";
import { PrintButton } from "./PrintButton";

export const metadata: Metadata = {
  title: "Manual de marca",
  description: `Manual de identidad de ${site.name}: logo, color, tipografía, voz y aplicaciones.`,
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
    <div className="pt-[4.5rem]">
      <Cover />
      <div className="mx-auto grid max-w-[1600px] grid-cols-[minmax(0,1fr)] gap-10 px-5 md:px-10 lg:grid-cols-12">
        <aside className="no-print hidden lg:col-span-3 lg:block">
          <nav aria-label="Índice del manual" className="sticky top-28 py-24">
            <p className="label text-tinta/50">Índice</p>
            <ol className="mt-6 space-y-2.5">
              {SECTIONS.map(([n, label, id]) => (
                <li key={id}>
                  <a href={`#${id}`} className="group flex items-baseline gap-3 text-[0.95rem]">
                    <span className="label text-verde">{n}</span>
                    <span className="ulink font-medium">{label}</span>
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

/* ─────────────────────────────────────────────── */

function Cover() {
  return (
    <header className="grain relative overflow-hidden border-b border-tinta/15 px-5 pb-14 pt-10 md:px-10 md:pb-20">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="label flex items-center gap-2">
            <Leaf className="size-3 text-verde" /> Manual de marca · v1.0
          </p>
          <p className="label text-tinta/60">Diciembre 2026</p>
        </div>
        <Reveal self className="mt-16 md:mt-24">
          <Wordmark className="w-full" swayLeaf />
        </Reveal>
        <div className="mt-14 grid gap-8 md:grid-cols-12">
          <p className="text-[clamp(1.6rem,3vw,2.6rem)] font-semibold leading-[1.05] tracking-[-0.03em] md:col-span-7">
            <Rich text="Una guía para que todo lo que hacemos se *vea*, *suene* y se *sienta* como nosotros." />
          </p>
          <p className="max-w-[40ch] text-lg leading-snug text-tinta/70 md:col-span-4 md:col-start-9">
            Este manual es para el equipo, voluntarios, diseñadores y aliados. Si algo no está acá, preguntate:
            ¿esto hace que lo bueno crezca?
          </p>
        </div>
      </div>
    </header>
  );
}

function Section({
  n,
  id,
  title,
  lead,
  children,
  className = "",
}: {
  n: string;
  id: string;
  title: string;
  lead?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`print-break border-b border-tinta/15 py-24 md:py-32 ${className}`} aria-labelledby={`${id}-t`}>
      <p className="label text-verde">{n}</p>
      <Reveal as="h2" id={`${id}-t`} className="display mt-6 text-[clamp(2.8rem,6.4vw,6.4rem)]">
        <span className="line-mask">
          <span>
            <Rich text={title} />
          </span>
        </span>
      </Reveal>
      {lead && <p className="mt-8 max-w-[56ch] text-xl leading-snug text-tinta/75">{lead}</p>}
      <div className="mt-16">{children}</div>
    </section>
  );
}

function Sub({ title, children, note }: { title: string; children: ReactNode; note?: string }) {
  return (
    <div className="mt-20 first:mt-0">
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-tinta/15 pt-5">
        <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
        {note && <p className="label text-tinta/50">{note}</p>}
      </div>
      <div className="mt-8">{children}</div>
    </div>
  );
}

/* ─── 00 ─────────────────────────────────────── */

function Intro() {
  return (
    <Section
      n="00"
      id="intro"
      title="Lo bueno *crece*."
      lead="Esa es la idea que ordena toda la marca. Una fundación no se ve como un banco ni como una campaña de lástima: se ve como algo vivo, cercano y en movimiento. Por eso elegimos colores claros, verdes que juegan entre sí y una tipografía con carácter que no pide permiso."
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          ["Claro", "Fondos papel, mucho aire, una sola idea por pieza."],
          ["Verde", "Del bosque profundo al lima eléctrico: el verde es la marca."],
          ["Con carácter", "Titulares enormes y una palabra en itálica que carga la emoción."],
        ].map(([t, d]) => (
          <div key={t} className="rounded-[var(--radius-card)] bg-hueso/70 p-7">
            <p className="display text-4xl">{t}</p>
            <p className="mt-4 text-tinta/70">{d}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ─── 01 ─────────────────────────────────────── */

function Essence() {
  const values = [
    ["Cercanía", "Estamos en el territorio. Hablamos de vos, no de usted."],
    ["Transparencia", "Cada peso, a la vista. Mostramos números reales y en vivo."],
    ["Constancia", "No venimos una vez: volvemos todas las semanas."],
    ["Alegría", "Trabajamos con esperanza, nunca desde la lástima."],
  ];
  const traits: [string, string, number][] = [
    ["Formal", "Cercana", 78],
    ["Seria", "Optimista", 72],
    ["Clásica", "Contemporánea", 80],
    ["Ruidosa", "Calma", 45],
    ["Abstracta", "Concreta", 85],
  ];
  return (
    <Section n="01" id="esencia" title="Nuestra *esencia*.">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-[var(--radius-card)] bg-bosque p-8 text-papel md:p-10">
          <p className="label text-lima">Propósito</p>
          <p className="mt-6 text-3xl font-semibold leading-tight tracking-tight">
            Que el lugar donde nacés no decida hasta dónde llegás.
          </p>
        </div>
        <div className="rounded-[var(--radius-card)] bg-lima p-8 text-bosque md:p-10">
          <p className="label">Idea de marca</p>
          <p className="display mt-6 text-5xl">
            <Rich text="Lo bueno *crece*." accentClassName="serif-accent" />
          </p>
          <p className="mt-4 text-bosque/80">Todo lo que comunicamos muestra algo que crece: un chico, un barrio, un contador.</p>
        </div>
      </div>

      <Sub title="Valores">
        <div className="grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-tinta/10 sm:grid-cols-2">
          {values.map(([t, d], i) => (
            <div key={t} className="bg-papel p-7">
              <p className="label text-verde">0{i + 1}</p>
              <p className="mt-3 text-2xl font-semibold tracking-tight">{t}</p>
              <p className="mt-2 text-tinta/70">{d}</p>
            </div>
          ))}
        </div>
      </Sub>

      <Sub title="Personalidad" note="Dónde nos paramos">
        <ul className="space-y-6">
          {traits.map(([a, b, v]) => (
            <li key={a} className="grid grid-cols-[6rem_1fr_7rem] items-center gap-4 sm:grid-cols-[8rem_1fr_9rem]">
              <span className="text-right text-tinta/50">{a}</span>
              <span className="relative h-2 rounded-full bg-hueso">
                <span
                  className="absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-verde ring-4 ring-papel"
                  style={{ left: `${v}%` }}
                />
              </span>
              <span className="font-semibold">{b}</span>
            </li>
          ))}
        </ul>
      </Sub>
    </Section>
  );
}

/* ─── 02 ─────────────────────────────────────── */

function LogoSection() {
  // Medidas en unidades del viewBox del logo (ver logo-paths.ts)
  const [vx, vy, vw, vh] = LOGO_VIEWBOX.split(" ").map(Number);
  const x = 52.5; // altura de la "o" = unidad de resguardo
  const box = `${vx - x} ${vy - x} ${vw + 2 * x} ${vh + 2 * x}`;

  return (
    <Section
      n="02"
      id="logo"
      title="La tilde es una *hoja*."
      lead="El logotipo es la palabra “fundación” en Bricolage Grotesque Bold, con un único gesto: la tilde de la ó se convierte en una hoja. Es nuestra firma. Habla en castellano, se lee de un vistazo y resume todo lo que hacemos: algo que brota."
    >
      <div className="grid gap-4 md:grid-cols-5">
        <div className="grid place-items-center rounded-[var(--radius-card)] bg-hueso/70 p-10 md:col-span-3 md:p-16">
          <Wordmark className="w-full max-w-[34rem]" swayLeaf />
        </div>
        <div className="grid place-items-center rounded-[var(--radius-card)] bg-bosque p-10 md:col-span-2">
          <Isotipo className="size-40" bg={null} ink="var(--color-papel)" leaf="var(--color-lima)" />
        </div>
      </div>

      <Sub title="Construcción y área de resguardo" note="x = altura de la “o”">
        <div className="rounded-[var(--radius-card)] border border-tinta/15 bg-papel p-6 md:p-12">
          <svg viewBox={box} className="w-full" role="img" aria-label="Área de resguardo del logotipo">
            <rect
              x={vx - x}
              y={vy - x}
              width={vw + 2 * x}
              height={vh + 2 * x}
              fill="var(--color-menta)"
              opacity="0.55"
            />
            <rect x={vx} y={vy} width={vw} height={vh} fill="var(--color-papel)" />
            <rect
              x={vx}
              y={vy}
              width={vw}
              height={vh}
              fill="none"
              stroke="var(--color-verde)"
              strokeWidth="0.8"
              strokeDasharray="4 3"
            />
            <line x1={vx} x2={vx + vw} y1={100} y2={100} stroke="var(--color-verde)" strokeWidth="0.6" />
            <line x1={vx} x2={vx + vw} y1={100 - 52.5} y2={100 - 52.5} stroke="var(--color-verde)" strokeWidth="0.6" strokeDasharray="2 2" />
            <path fill="var(--color-tinta)" d={WORDMARK_PATH} />
            <path fill="var(--color-verde)" d={LEAF_PATH} />
            {/* cotas x */}
            {[
              [vx - x, vy + vh / 2, vx, vy + vh / 2],
              [vx + vw, vy + vh / 2, vx + vw + x, vy + vh / 2],
              [vx + vw / 2, vy - x, vx + vw / 2, vy],
              [vx + vw / 2, vy + vh, vx + vw / 2, vy + vh + x],
            ].map(([x1, y1, x2, y2], i) => (
              <g key={i}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--color-bosque)" strokeWidth="0.8" />
                <text
                  x={(x1 + x2) / 2 + (x1 === x2 ? 6 : 0)}
                  y={(y1 + y2) / 2 + (y1 === y2 ? -4 : 4)}
                  fontSize="12"
                  fontFamily="var(--font-mono)"
                  textAnchor={x1 === x2 ? "start" : "middle"}
                  fill="var(--color-bosque)"
                >
                  x
                </text>
              </g>
            ))}
          </svg>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <Spec k="Hoja" v="53° de inclinación, dos arcos iguales. Nunca se rota ni se reemplaza por otra forma." />
          <Spec k="Resguardo" v="Mínimo x en los cuatro lados, donde x es la altura de la “o”." />
          <Spec k="Tamaño mínimo" v="Logotipo: 96 px / 25 mm de ancho. Isotipo: 16 px / 6 mm." />
        </div>
      </Sub>

      <Sub title="Versiones">
        <div className="grid gap-4 sm:grid-cols-2">
          <LogoCard bg="var(--color-papel)" border label="Principal · sobre claros">
            <Wordmark className="w-full max-w-[18rem]" />
          </LogoCard>
          <LogoCard bg="var(--color-bosque)" label="Sobre bosque" dark>
            <Wordmark className="w-full max-w-[18rem]" ink="var(--color-papel)" leaf="var(--color-lima)" />
          </LogoCard>
          <LogoCard bg="var(--color-lima)" label="Sobre lima">
            <Wordmark className="w-full max-w-[18rem]" ink="var(--color-bosque)" leaf="var(--color-verde)" />
          </LogoCard>
          <LogoCard bg="#fff" border label="Monocromo · una tinta">
            <Wordmark className="w-full max-w-[18rem]" ink="var(--color-tinta)" leaf="var(--color-tinta)" />
          </LogoCard>
        </div>
      </Sub>

      <Sub title="Isotipo" note="Avatar, favicon, sellos">
        <div className="flex flex-wrap items-end gap-6">
          <Isotipo className="size-36" />
          <Isotipo className="size-36" bg="var(--color-lima)" ink="var(--color-bosque)" leaf="var(--color-verde)" />
          <div className="grid size-36 place-items-center rounded-[30px] border border-tinta/15">
            <Isotipo className="size-36" bg={null} ink="var(--color-tinta)" leaf="var(--color-verde)" />
          </div>
          <Isotipo className="size-16" />
          <Isotipo className="size-8" />
          <Isotipo className="size-4" />
        </div>
      </Sub>

      <Sub title="Usos incorrectos">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Wrong label="No rotar el logotipo">
            <Wordmark className="w-44 -rotate-12" />
          </Wrong>
          <Wrong label="No deformar ni estirar">
            <Wordmark className="w-44 scale-x-[1.45] scale-y-75" />
          </Wrong>
          <Wrong label="No cambiar los colores">
            <Wordmark className="w-44" ink="#5b3fd6" leaf="#e4572e" />
          </Wrong>
          <Wrong label="No usar sin contraste" bg="var(--color-menta)">
            <Wordmark className="w-44" ink="var(--color-salvia)" leaf="var(--color-salvia)" />
          </Wrong>
          <Wrong label="No agregar sombras ni efectos">
            <Wordmark className="w-44 [filter:drop-shadow(4px_6px_0_#e4572e)]" />
          </Wrong>
          <Wrong label="No mover ni reemplazar la hoja">
            <svg viewBox={LOGO_VIEWBOX} className="w-44" aria-hidden="true">
              <path fill="var(--color-tinta)" d={WORDMARK_PATH} />
              <path fill="var(--color-verde)" d={LEAF_PATH} transform="translate(-190 6) rotate(-40 360 30)" />
            </svg>
          </Wrong>
        </div>
      </Sub>
    </Section>
  );
}

function Spec({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-2xl bg-hueso/70 p-5">
      <p className="label text-verde">{k}</p>
      <p className="mt-2 text-tinta/80">{v}</p>
    </div>
  );
}

function LogoCard({
  bg,
  label,
  children,
  dark,
  border,
}: {
  bg: string;
  label: string;
  children: ReactNode;
  dark?: boolean;
  border?: boolean;
}) {
  return (
    <figure
      className={`flex aspect-[16/10] flex-col justify-between rounded-[var(--radius-card)] p-6 ${border ? "border border-tinta/15" : ""}`}
      style={{ background: bg }}
    >
      <div className="grid flex-1 place-items-center">{children}</div>
      <figcaption className={`label ${dark ? "text-papel/60" : "text-tinta/60"}`}>{label}</figcaption>
    </figure>
  );
}

function Wrong({ label, children, bg = "var(--color-hueso)" }: { label: string; children: ReactNode; bg?: string }) {
  return (
    <figure className="overflow-hidden rounded-[var(--radius-card)]" style={{ background: bg }}>
      <div className="relative grid aspect-[4/3] place-items-center">
        {children}
        <span className="absolute right-4 top-4 grid size-8 place-items-center rounded-full bg-tinta text-papel" aria-hidden="true">
          <svg viewBox="0 0 16 16" className="size-3.5">
            <path d="m4 4 8 8M12 4l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </span>
      </div>
      <figcaption className="border-t border-tinta/10 bg-papel px-5 py-4 font-medium">{label}</figcaption>
    </figure>
  );
}

/* ─── 03 ─────────────────────────────────────── */

function ColorSection() {
  const primary = palette.slice(0, 4);
  const secondary = palette.slice(4);
  const pairs: [string, string, string, string][] = [
    ["Tinta sobre Papel", "#0C1A13", "#F5F3EC", "Texto general"],
    ["Lima sobre Bosque", "#D5F35B", "#0E3B2B", "Datos, botones, titulares en oscuro"],
    ["Papel sobre Bosque", "#F5F3EC", "#0E3B2B", "Texto en secciones oscuras"],
    ["Bosque sobre Lima", "#0E3B2B", "#D5F35B", "Llamados a la acción"],
    ["Verde sobre Papel", "#1E7A4C", "#F5F3EC", "Palabras en itálica, enlaces"],
    ["Bosque sobre Menta", "#0E3B2B", "#DCECDC", "Secciones de donación"],
  ];
  const proportions = [
    ["Papel", 55, "#F5F3EC"],
    ["Bosque", 20, "#0E3B2B"],
    ["Verde", 10, "#1E7A4C"],
    ["Lima", 8, "#D5F35B"],
    ["Menta", 4, "#DCECDC"],
    ["Hueso", 3, "#E9E5D8"],
  ] as const;

  return (
    <Section
      n="03"
      id="color"
      title="Claros, con un juego de *verdes*."
      lead="La base es siempre clara: papel cálido, nunca blanco puro. Sobre esa calma, el verde juega en tres registros: bosque para la profundidad, verde para el acento y lima para la energía. El lima es la chispa: se usa poco y donde importa."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {primary.map((c) => (
          <Swatch key={c.key} name={c.name} hex={c.hex} role={c.role} big />
        ))}
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {secondary.map((c) => (
          <Swatch key={c.key} name={c.name} hex={c.hex} role={c.role} />
        ))}
      </div>

      <Sub title="Proporción" note="En una pieza típica">
        <div className="flex h-20 overflow-hidden rounded-[var(--radius-card)] border border-tinta/15">
          {proportions.map(([n, v, hex]) => (
            <div key={n} style={{ width: `${v}%`, background: hex }} title={`${n} ${v}%`} />
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {proportions.map(([n, v, hex]) => (
            <span key={n} className="flex items-center gap-2">
              <span className="size-3 rounded-full border border-tinta/15" style={{ background: hex }} />
              {n} <strong className="tabular">{v}%</strong>
            </span>
          ))}
        </div>
      </Sub>

      <Sub title="Combinaciones accesibles" note="Contraste WCAG 2.2">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pairs.map(([name, fg, bg, use]) => {
            const r = contrast(fg, bg);
            return (
              <div key={name} className="overflow-hidden rounded-[var(--radius-card)] border border-tinta/10">
                <div className="flex aspect-[16/9] items-end justify-between p-6" style={{ background: bg, color: fg }}>
                  <span className="display text-6xl">Aa</span>
                  <span className="label rounded-full px-2.5 py-1" style={{ boxShadow: `inset 0 0 0 1px ${fg}` }}>
                    {wcagLevel(r)}
                  </span>
                </div>
                <div className="bg-papel px-5 py-4">
                  <p className="font-semibold">{name}</p>
                  <p className="text-sm text-tinta/60">
                    <span className="tabular">{r.toFixed(1).replace(".", ",")}:1</span> · {use}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-6 max-w-[60ch] text-tinta/70">
          Lima sobre papel o verde sobre bosque no tienen contraste suficiente para texto: usalos solo en formas,
          ilustraciones o el marcador.
        </p>
      </Sub>
    </Section>
  );
}

function Swatch({ name, hex, role, big }: { name: string; hex: string; role: string; big?: boolean }) {
  const rgb = hexToRgb(hex);
  const cmyk = rgbToCmyk(rgb);
  const dark = contrast(hex, "#0C1A13") < contrast(hex, "#F5F3EC");
  return (
    <figure className="overflow-hidden rounded-[var(--radius-card)] border border-tinta/10">
      <div
        className={`flex flex-col justify-between p-5 ${big ? "aspect-[4/5]" : "aspect-[16/9]"}`}
        style={{ background: hex, color: dark ? "#F5F3EC" : "#0C1A13" }}
      >
        <p className="display text-3xl">{name}</p>
        <p className="label opacity-70">{hex}</p>
      </div>
      <figcaption className="space-y-1 bg-papel px-5 py-4 text-sm">
        <p className="text-tinta/70">{role}</p>
        <p className="label !text-[0.65rem] text-tinta/50">RGB {rgb.join(" ")}</p>
        <p className="label !text-[0.65rem] text-tinta/50">CMYK {cmyk.join(" ")} (aprox.)</p>
      </figcaption>
    </figure>
  );
}

/* ─── 04 ─────────────────────────────────────── */

function TypeSection() {
  const scale = [
    ["Display XL", "Bricolage Bold", "clamp(56px, 12vw, 208px)", "0.9", "−3,4 %"],
    ["Display L", "Bricolage Bold", "clamp(44px, 6.4vw, 104px)", "0.9", "−3,4 %"],
    ["Titular", "Bricolage SemiBold", "clamp(30px, 4.3vw, 70px)", "1.04", "−3,5 %"],
    ["Subtítulo", "Bricolage SemiBold", "24–28 px", "1.15", "−1 %"],
    ["Cuerpo", "Bricolage Regular", "18–20 px", "1.35", "0"],
    ["Etiqueta", "JetBrains Mono Medium", "11–12 px · MAYÚSCULAS", "1.2", "+9 %"],
  ];
  return (
    <Section
      n="04"
      id="tipografia"
      title="Una voz *fuerte* y una que susurra."
      lead="Tres familias, cada una con un trabajo. Bricolage Grotesque es la voz principal: expresiva, con remates de carácter, ideal en tamaños enormes. Instrument Serif Itálica aparece en una sola palabra por titular, la que carga la emoción. JetBrains Mono ordena: etiquetas, cifras y datos."
    >
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-3">
        <div className="rounded-[var(--radius-card)] bg-hueso/70 p-8 lg:col-span-2">
          <p className="label text-verde">Principal · Display y texto</p>
          <p className="display mt-6 text-[clamp(4rem,10vw,9rem)]">Aa Bb</p>
          <p className="mt-4 text-3xl font-semibold tracking-tight">Bricolage Grotesque</p>
          <p className="mt-2 text-tinta/70">Regular 400 · SemiBold 600 · Bold 700 · ejes opsz y wdth · Google Fonts (OFL)</p>
          <p className="mt-6 text-xl [overflow-wrap:anywhere]">ABCDEFGHIJKLMNÑOPQRSTUVWXYZ abcdefghijklmnñopqrstuvwxyz 0123456789 ¿?¡! áéíóú</p>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex-1 rounded-[var(--radius-card)] bg-bosque p-8 text-papel">
            <p className="label text-lima">Acento</p>
            <p className="serif-accent mt-4 text-7xl text-lima">bueno</p>
            <p className="mt-4 text-xl font-semibold">Instrument Serif Itálica</p>
            <p className="mt-1 text-sm text-papel/60">Solo itálica · una palabra por titular</p>
          </div>
          <div className="flex-1 rounded-[var(--radius-card)] border border-tinta/15 p-8">
            <p className="label text-verde">Datos</p>
            <p className="mt-4 font-mono text-4xl tracking-tight">$ 12.480</p>
            <p className="mt-4 text-xl font-semibold">JetBrains Mono</p>
            <p className="mt-1 text-sm text-tinta/60">Etiquetas, cifras, metadatos</p>
          </div>
        </div>
      </div>

      <Sub title="La regla de la palabra en itálica">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-[var(--radius-card)] bg-menta p-8">
            <p className="label text-verde">✓ Así</p>
            <p className="display mt-6 text-5xl">
              <Rich text="Cada peso, a la *vista*." />
            </p>
          </div>
          <div className="rounded-[var(--radius-card)] bg-hueso/70 p-8">
            <p className="label text-tinta/60">✕ Así no</p>
            <p className="display mt-6 text-5xl">
              <Rich text="*Cada* peso, *a la* *vista*." />
            </p>
          </div>
        </div>
      </Sub>

      <Sub title="Escala tipográfica">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[40rem] text-left">
            <thead>
              <tr className="label text-tinta/50">
                <th className="py-3 pr-4 font-medium">Nivel</th>
                <th className="py-3 pr-4 font-medium">Fuente</th>
                <th className="py-3 pr-4 font-medium">Tamaño</th>
                <th className="py-3 pr-4 font-medium">Interlínea</th>
                <th className="py-3 font-medium">Tracking</th>
              </tr>
            </thead>
            <tbody>
              {scale.map((r) => (
                <tr key={r[0]} className="border-t border-tinta/10">
                  {r.map((c, i) => (
                    <td key={i} className={`py-4 pr-4 ${i === 0 ? "font-semibold" : "text-tinta/70"}`}>
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Sub>
    </Section>
  );
}

/* ─── 05 ─────────────────────────────────────── */

function Elements() {
  return (
    <Section
      n="05"
      id="elementos"
      title="Pocos recursos, *siempre* los mismos."
      lead="La marca se reconoce aunque no aparezca el logo, porque repite siempre el mismo puñado de gestos."
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Element title="El marcador" text="Un trazo lima, como resaltador, detrás de la palabra clave. Máximo uno por pieza.">
          <p className="display text-6xl">
            lo{" "}
            <span className="is-in inline-block">
              <Marker>
                <em className="serif-accent text-verde">bueno</em>
              </Marker>
            </span>
          </p>
        </Element>
        <Element title="La hoja" text="Viñeta, separador e ícono. Siempre a 53°, en verde, lima o salvia." dark>
          <div className="flex items-end gap-5">
            <Leaf className="size-24 text-lima" />
            <Leaf className="size-14 text-verde" />
            <Leaf className="size-8 text-salvia" />
          </div>
        </Element>
        <Element title="El campo de puntos" text="Visualiza el avance: cada punto es una parte de la meta. Lima lleno, papel vacío." dark>
          <div className="grid w-full max-w-[16rem] grid-cols-10 gap-1.5" aria-hidden="true">
            {Array.from({ length: 50 }, (_, i) => (
              <span
                key={i}
                className="aspect-square rounded-full"
                style={
                  i < 32
                    ? { background: "var(--color-lima)" }
                    : ({ boxShadow: "inset 0 0 0 1.5px rgb(245 243 236 / .2)" } as CSSProperties)
                }
              />
            ))}
          </div>
        </Element>
        <Element title="La marquesina" text="Banda lima levemente inclinada (−1,4°) con valores que pasan. Separa secciones con energía.">
          <div className="w-[120%] -rotate-[1.4deg] bg-lima py-3 text-bosque">
            <p className="display flex items-center gap-4 whitespace-nowrap px-4 text-2xl !leading-none">
              Educación <Leaf className="size-4 text-verde" /> <em className="serif-accent">Salud</em>{" "}
              <Leaf className="size-4 text-verde" /> Comunidad
            </p>
          </div>
        </Element>
        <Element title="Grano" text="Una textura de papel muy sutil sobre los fondos planos, para que nada se sienta frío.">
          <div className="grain relative grid size-40 place-items-center overflow-hidden rounded-3xl bg-menta">
            <span className="label relative z-10">papel</span>
          </div>
        </Element>
        <Element title="Números en vivo" text="Las cifras ruedan como un cuentakilómetros. La transparencia también se anima." dark>
          <p className="display tabular text-6xl text-lima">$ 15.432</p>
        </Element>
      </div>
    </Section>
  );
}

function Element({ title, text, children, dark }: { title: string; text: string; children: ReactNode; dark?: boolean }) {
  return (
    <figure className="overflow-hidden rounded-[var(--radius-card)] border border-tinta/10">
      <div
        className={`grid aspect-[16/10] place-items-center overflow-hidden p-8 ${dark ? "bg-bosque text-papel" : "bg-hueso/60"}`}
      >
        {children}
      </div>
      <figcaption className="bg-papel px-6 py-5">
        <p className="text-lg font-semibold">{title}</p>
        <p className="mt-1 text-tinta/70">{text}</p>
      </figcaption>
    </figure>
  );
}

/* ─── 06 ─────────────────────────────────────── */

function Photography() {
  const yes = [
    "Luz natural, cálida, de día.",
    "Personas reales del territorio, con consentimiento firmado (y de padres o tutores para menores).",
    "Encuadres cercanos, a la altura de los ojos: miradas, manos, gestos.",
    "Momentos de hacer: aprender, cocinar, jugar, construir.",
    "Espacio libre para tipografía en al menos un tercio del cuadro.",
  ];
  const no = [
    "Imágenes que muestren pobreza como espectáculo o generen lástima.",
    "Caras de menores identificables sin autorización.",
    "Bancos de imágenes genéricos o poses armadas.",
    "Filtros fríos, saturados o en blanco y negro dramático.",
    "Logos de terceros o marcas comerciales protagonistas.",
  ];
  return (
    <Section
      n="06"
      id="fotografia"
      title="Dignidad, *siempre*."
      lead="Mostramos a las personas como protagonistas de su historia, nunca como receptoras pasivas. Si una foto no la publicarías con tu propia familia, no va."
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          ["Natural", "linear-gradient(135deg,#f5e7c8,#d8c39a 45%,#8aa57a)"],
          ["Duotono marca", "linear-gradient(135deg,#0e3b2b,#1e7a4c 55%,#d5f35b)"],
          ["Detalle", "radial-gradient(circle at 30% 35%,#f2d7b6,#c99b74 40%,#6c7f5a)"],
        ].map(([t, g]) => (
          <figure key={t} className="overflow-hidden rounded-[var(--radius-card)]">
            <div className="grain relative aspect-[4/5]" style={{ background: g }}>
              <span className="label absolute bottom-4 left-4 rounded-full bg-papel/90 px-3 py-1.5">{t}</span>
            </div>
          </figure>
        ))}
      </div>
      <p className="mt-4 text-sm text-tinta/60">
        Referencias de tono y temperatura. El duotono (bosque → lima) se usa para fondos de piezas con mucho texto.
      </p>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <List title="Sí" items={yes} positive />
        <List title="No" items={no} />
      </div>
    </Section>
  );
}

function List({ title, items, positive }: { title: string; items: string[]; positive?: boolean }) {
  return (
    <div className={`rounded-[var(--radius-card)] p-8 ${positive ? "bg-menta" : "bg-hueso/70"}`}>
      <p className="display text-4xl">{title}</p>
      <ul className="mt-6 space-y-3">
        {items.map((i) => (
          <li key={i} className="flex gap-3">
            <span className={`mt-1.5 size-2 shrink-0 rounded-full ${positive ? "bg-verde" : "bg-tinta/40"}`} />
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ─── 07 ─────────────────────────────────────── */

function Voice() {
  const principles = [
    ["Cercana", "Hablamos de vos, en castellano rioplatense. Como le contarías a un amigo."],
    ["Concreta", "Números, nombres y hechos. “Útiles para 2 chicos”, no “cambiar vidas”."],
    ["Esperanzadora", "Contamos lo que crece, no lo que falta. Nada de culpa ni lástima."],
    ["Breve", "Una idea por frase. Si sobra una palabra, se va."],
  ];
  const examples = [
    ["Sumate.", "Colabore con nuestra noble causa."],
    ["Con $10.000, dos chicos tienen útiles todo el año.", "Tu donación cambia vidas."],
    ["Este mes abrimos 2 espacios nuevos en Salta.", "Gracias a la generosidad de todos seguimos creciendo."],
    ["Marta, mamá de Luz, 9 años.", "Una beneficiaria carenciada."],
    ["Cada peso, a la vista.", "Garantizamos la correcta administración de los fondos."],
  ];
  return (
    <Section
      n="07"
      id="voz"
      title="Hablamos *como* hacemos."
      lead="El tono cambia según el canal (más cálido en redes, más preciso en un balance), pero la voz es siempre la misma."
    >
      <div className="grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-tinta/10 sm:grid-cols-2">
        {principles.map(([t, d]) => (
          <div key={t} className="bg-papel p-7">
            <p className="display text-4xl">
              <Rich text={`*${t}*`} />
            </p>
            <p className="mt-3 text-tinta/70">{d}</p>
          </div>
        ))}
      </div>
      <Sub title="Así sí / así no">
        <div className="overflow-hidden rounded-[var(--radius-card)] border border-tinta/10">
          {examples.map(([yes, no], i) => (
            <div key={i} className={`grid sm:grid-cols-2 ${i ? "border-t border-tinta/10" : ""}`}>
              <p className="flex gap-3 bg-menta/60 px-6 py-5 font-semibold">
                <span className="text-verde">✓</span> {yes}
              </p>
              <p className="flex gap-3 px-6 py-5 text-tinta/50 line-through decoration-tinta/30">
                <span className="no-underline">✕</span> {no}
              </p>
            </div>
          ))}
        </div>
      </Sub>
      <Sub title="Palabras">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-wrap gap-2">
            {["sumate", "juntos", "crecer", "acompañar", "comunidad", "territorio", "en vivo", "a la vista", "concreto"].map((w) => (
              <span key={w} className="rounded-full bg-bosque px-4 py-2 font-medium text-lima">
                {w}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {["carenciados", "beneficiarios", "pobrecitos", "caridad", "ayudar a los necesitados", "noble causa"].map((w) => (
              <span key={w} className="rounded-full border border-tinta/20 px-4 py-2 text-tinta/50 line-through">
                {w}
              </span>
            ))}
          </div>
        </div>
      </Sub>
    </Section>
  );
}

/* ─── 08 ─────────────────────────────────────── */

function Applications() {
  return (
    <Section n="08" id="aplicaciones" title="La marca, *en uso*.">
      <div className="grid gap-4 md:grid-cols-12">
        {/* Post */}
        <figure className="md:col-span-7">
          <div className="grain relative flex aspect-square flex-col justify-between overflow-hidden rounded-[var(--radius-card)] bg-bosque p-[7%] text-papel">
            <p className="label text-lima">{site.name} · Campaña 2026</p>
            <p className="display text-[clamp(2.4rem,6vw,5.4rem)]">
              <Rich text="Lo bueno crece si lo *compartimos*." accentClassName="serif-accent text-lima" />
            </p>
            <div className="flex items-end justify-between">
              <Isotipo className="size-14" bg="var(--color-lima)" ink="var(--color-bosque)" leaf="var(--color-verde)" />
              <p className="label text-papel/60">Link en bio</p>
            </div>
          </div>
          <figcaption className="label mt-3 text-tinta/50">Post 1:1 · Instagram / LinkedIn</figcaption>
        </figure>

        {/* Story */}
        <figure className="md:col-span-5">
          <div className="relative mx-auto flex aspect-[9/16] max-h-[44rem] flex-col justify-between overflow-hidden rounded-[var(--radius-card)] bg-lima p-[9%] text-bosque">
            <p className="label flex items-center gap-2">
              <span className="live-dot" /> En vivo
            </p>
            <div>
              <p className="font-medium">Llevamos recaudado</p>
              <p className="display tabular mt-2 text-[clamp(2.2rem,4.4vw,3.6rem)]">$15.432.056</p>
              <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-bosque/15">
                <div className="h-full w-[77%] rounded-full bg-bosque" />
              </div>
              <p className="mt-2 text-sm">77% de la meta</p>
            </div>
            <div className="flex items-center justify-between">
              <Wordmark className="h-6 w-auto" ink="var(--color-bosque)" leaf="var(--color-verde)" />
              <span className="rounded-full bg-bosque px-4 py-2 text-sm font-semibold text-lima">Sumate ↑</span>
            </div>
          </div>
          <figcaption className="label mt-3 text-center text-tinta/50">Historia 9:16 · contador</figcaption>
        </figure>

        {/* Tarjeta */}
        <figure className="md:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex aspect-[85/55] flex-col justify-between rounded-2xl border border-tinta/15 bg-papel p-6 shadow-[0_20px_40px_-30px_rgb(12_26_19/.5)]">
              <Wordmark className="h-7 w-auto self-start" />
              <p className="serif-accent text-2xl text-verde">Lo bueno crece.</p>
            </div>
            <div className="flex aspect-[85/55] flex-col justify-between rounded-2xl bg-bosque p-6 text-papel shadow-[0_20px_40px_-30px_rgb(12_26_19/.5)]">
              <div>
                <p className="text-lg font-semibold">Nombre Apellido</p>
                <p className="label mt-1 text-lima">Coordinación</p>
              </div>
              <div className="text-sm text-papel/70">
                <p>{site.contact.email}</p>
                <p>{site.contact.phone}</p>
              </div>
            </div>
          </div>
          <figcaption className="label mt-3 text-tinta/50">Tarjeta personal · 85 × 55 mm</figcaption>
        </figure>

        {/* Firma */}
        <figure className="md:col-span-5">
          <div className="rounded-[var(--radius-card)] border border-tinta/15 bg-white p-6 text-[15px]">
            <p className="text-tinta/60">Abrazo,</p>
            <div className="mt-4 flex items-center gap-4 border-t border-tinta/10 pt-4">
              <Isotipo className="size-12" />
              <div>
                <p className="font-semibold">Nombre Apellido</p>
                <p className="text-tinta/60">Coordinación · {site.name}</p>
                <p className="text-verde">{site.url.replace("https://", "")}</p>
              </div>
            </div>
          </div>
          <figcaption className="label mt-3 text-tinta/50">Firma de email</figcaption>
        </figure>
      </div>
    </Section>
  );
}

/* ─── 09 ─────────────────────────────────────── */

function Downloads() {
  const files = [
    ["Logotipo color", "logo-color.svg"],
    ["Logotipo sobre bosque", "logo-sobre-bosque.svg"],
    ["Logotipo negro", "logo-negro.svg"],
    ["Logotipo blanco", "logo-blanco.svg"],
    ["Isotipo bosque", "isotipo-color.svg"],
    ["Isotipo lima", "isotipo-claro.svg"],
    ["Isotipo sin fondo", "isotipo-solo.svg"],
  ];
  return (
    <Section n="09" id="descargas" title="Todo, *listo* para usar." className="border-b-0">
      <ul className="overflow-hidden rounded-[var(--radius-card)] border border-tinta/15">
        {files.map(([label, file], i) => (
          <li key={file} className={i ? "border-t border-tinta/10" : ""}>
            <a
              href={`/brand/${file}`}
              download
              className="group flex items-center justify-between gap-4 px-6 py-5 transition-colors hover:bg-menta"
            >
              <span className="font-semibold">{label}</span>
              <span className="label flex items-center gap-3 text-tinta/50 group-hover:text-bosque">
                SVG <span aria-hidden="true">↓</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <PrintButton />
        <p className="text-sm text-tinta/60">
          Tipografías gratuitas en Google Fonts: Bricolage Grotesque, Instrument Serif y JetBrains Mono.
        </p>
      </div>
    </Section>
  );
}
