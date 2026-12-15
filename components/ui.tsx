import Image, { type StaticImageData } from "next/image";
import type { CSSProperties, ElementType, ReactNode } from "react";
import logo from "@/public/brand/logo-sonrisas-del-corazon.png";
import { site } from "@/content/site";
import { Reveal } from "./Reveal";

/* ─── Logo ───────────────────────────────────── */

export function Logo({ className = "", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src={logo}
      alt={site.legalName}
      priority={priority}
      sizes="(min-width: 768px) 220px, 160px"
      className={`h-auto w-auto select-none ${className}`}
      draggable={false}
    />
  );
}

/* ─── Glifos de marca ────────────────────────── */

export const HEART_PATH =
  "M12 21.2s-7.6-4.6-10.1-9.4C.3 8.7 1.9 4.5 5.8 4.1c2.3-.2 4.3.9 6.2 3.2 1.9-2.3 3.9-3.4 6.2-3.2 3.9.4 5.5 4.6 3.9 7.7-2.5 4.8-10.1 9.4-10.1 9.4Z";

export function Heart({ className, style, title }: { className?: string; style?: CSSProperties; title?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <path d={HEART_PATH} fill="currentColor" />
    </svg>
  );
}

/** Moño dorado: símbolo internacional de la lucha contra el cáncer infantil. */
export function Ribbon({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 48 72" className={className} style={style} aria-hidden="true" fill="none">
      <path d="M21.5 37 39 69" stroke="#E2B900" strokeWidth="9" />
      <path
        d="M9 69 26.5 37C33 25 33.5 5 24 5S15 25 21.5 37"
        stroke="var(--color-dorado)"
        strokeWidth="9"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true" fill="none">
      <path d="M3 10h13M11 4.5 16.5 10 11 15.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
    </svg>
  );
}

/* ─── Texto rico: *palabra* → acento ─────────── */

export function Rich({ text, accentClassName = "text-rojo" }: { text: string; accentClassName?: string }) {
  const parts = text.split(/(\*[^*]+\*)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("*") && p.endsWith("*") ? (
          <em key={i} className={`not-italic ${accentClassName}`}>
            {p.slice(1, -1)}
          </em>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

/* ─── Título con bloque: el "juego con el borde" ─── */

type BlockColor = "azul" | "amarillo";

export function BlockTitle({
  as = "h2",
  id,
  children,
  block = "azul",
  rule = false,
  className = "",
}: {
  as?: ElementType;
  id?: string;
  children: ReactNode;
  block?: BlockColor;
  /** Línea negra horizontal que sale del título hacia la derecha. */
  rule?: boolean;
  className?: string;
}) {
  return (
    <Reveal as={as} id={id} className={`display relative isolate ${className}`}>
      <span
        aria-hidden="true"
        className={`block-grow absolute -left-[0.32em] -top-[0.32em] -z-10 size-[1.55em] ${
          block === "azul" ? "bg-azul" : "bg-amarillo"
        }`}
      />
      <span className="relative">{children}</span>
      {rule && (
        <span
          aria-hidden="true"
          className="line-grow-x mt-[0.3em] block h-[3px] w-full bg-tinta"
          style={{ "--d": "250ms" } as CSSProperties}
        />
      )}
    </Reveal>
  );
}

/** Etiqueta chica arriba de los títulos. */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`label flex items-center gap-2 ${className}`}>
      <Heart className="size-3.5 text-rojo" />
      {children}
    </p>
  );
}

/* ─── Foto con bloque desplazado y línea negra ─── */

type Corner = "br" | "bl" | "tr" | "tl";

const OFFSETS: Record<Corner, { translate: string; origin: string }> = {
  br: { translate: "var(--o) var(--o)", origin: "right bottom" },
  bl: { translate: "calc(var(--o) * -1) var(--o)", origin: "left bottom" },
  tr: { translate: "var(--o) calc(var(--o) * -1)", origin: "right top" },
  tl: { translate: "calc(var(--o) * -1) calc(var(--o) * -1)", origin: "left top" },
};

export function Photo({
  src,
  alt,
  className = "",
  aspect = "aspect-[4/5]",
  block = "azul",
  corner = "br",
  line,
  sizes = "(min-width: 1024px) 40vw, 90vw",
  priority = false,
  position,
  delay = 0,
}: {
  src: StaticImageData;
  alt: string;
  className?: string;
  aspect?: string;
  block?: BlockColor | "none";
  corner?: Corner;
  /** Línea negra gruesa que acompaña la foto. */
  line?: "left" | "right" | "top" | "bottom";
  sizes?: string;
  priority?: boolean;
  /** object-position, p. ej. "50% 30%" */
  position?: string;
  delay?: number;
}) {
  const o = OFFSETS[corner];
  return (
    <Reveal
      as="figure"
      className={`relative isolate self-start [--o:12px] md:[--o:18px] ${className}`}
      style={{ "--d": `${delay}ms` } as CSSProperties}
    >
      {block !== "none" && (
        <span
          aria-hidden="true"
          className={`block-grow absolute inset-0 -z-10 ${block === "azul" ? "bg-azul" : "bg-amarillo"}`}
          style={{ translate: o.translate, "--origin": o.origin } as CSSProperties}
        />
      )}
      <div className={`reveal relative overflow-hidden bg-nube ${aspect}`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          placeholder="blur"
          className="object-cover"
          style={position ? { objectPosition: position } : undefined}
        />
      </div>
      {line && <PhotoLine side={line} />}
    </Reveal>
  );
}

function PhotoLine({ side }: { side: "left" | "right" | "top" | "bottom" }) {
  const v = side === "left" || side === "right";
  const pos =
    side === "left"
      ? "-left-4 md:-left-6 -top-8 -bottom-12"
      : side === "right"
        ? "-right-4 md:-right-6 -top-12 -bottom-8"
        : side === "top"
          ? "-top-4 md:-top-6 -left-10 -right-8"
          : "-bottom-4 md:-bottom-6 -left-8 -right-12";
  return (
    <span
      aria-hidden="true"
      className={`absolute ${pos} ${v ? "line-grow-y w-[3px]" : "line-grow-x h-[3px]"} bg-tinta`}
      style={{ "--d": "300ms" } as CSSProperties}
    />
  );
}

/** Línea negra decorativa (vertical u horizontal). */
export function Rule({ className = "", vertical = false, delay = 0 }: { className?: string; vertical?: boolean; delay?: number }) {
  return (
    <Reveal
      as="span"
      aria-hidden="true"
      className={`block bg-tinta ${vertical ? "line-grow-y w-[3px]" : "line-grow-x h-[3px]"} ${className}`}
      style={{ "--d": `${delay}ms` } as CSSProperties}
    />
  );
}
