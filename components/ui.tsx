import type { CSSProperties, ReactNode } from "react";
import { LEAF_PATH, LOGO_VIEWBOX, WORDMARK_PATH, ISO_VIEWBOX, ISO_TRANSFORM, O_PATH } from "./logo-paths";

/* ─── Logo ───────────────────────────────────── */

export function Wordmark({
  className,
  ink = "currentColor",
  leaf = "var(--color-verde)",
  title = "fundación",
  swayLeaf = false,
}: {
  className?: string;
  ink?: string;
  leaf?: string;
  title?: string;
  swayLeaf?: boolean;
}) {
  return (
    <svg viewBox={LOGO_VIEWBOX} className={className} role="img" aria-label={title}>
      <path fill={ink} d={WORDMARK_PATH} />
      <path fill={leaf} d={LEAF_PATH} className={swayLeaf ? "sway" : undefined} />
    </svg>
  );
}

export function Isotipo({
  className,
  bg = "var(--color-bosque)",
  ink = "var(--color-papel)",
  leaf = "var(--color-lima)",
  rounded = true,
}: {
  className?: string;
  bg?: string | null;
  ink?: string;
  leaf?: string;
  rounded?: boolean;
}) {
  return (
    <svg viewBox={ISO_VIEWBOX} className={className} aria-hidden="true">
      {bg && <rect width="130" height="130" rx={rounded ? 30 : 0} fill={bg} />}
      <g transform={ISO_TRANSFORM}>
        <path fill={ink} d={O_PATH} />
        <path fill={leaf} d={LEAF_PATH} />
      </g>
    </svg>
  );
}

/** La hoja sola, como glifo (para usar inline en titulares o listas). */
export function Leaf({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <path
        d="M3 21A18 18 0 0 1 21 3A18 18 0 0 1 3 21Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true" fill="none">
      <path d="M3 10h13M11 4.5 16.5 10 11 15.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ─── Texto rico: *palabra* → serif itálica verde ───── */

export function Rich({
  text,
  accentClassName = "serif-accent text-verde",
}: {
  text: string;
  accentClassName?: string;
}) {
  const parts = text.split(/(\*[^*]+\*)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("*") && p.endsWith("*") ? (
          <em key={i} className={accentClassName}>
            {p.slice(1, -1)}
          </em>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

/* ─── Marcador lima dibujado a mano ─────────────── */

export function Marker({ children, color = "var(--color-lima)" }: { children: ReactNode; color?: string }) {
  return (
    <span className="marker">
      {children}
      <svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M2 13 C 18 8, 40 6, 62 8 S 92 10, 98 7"
          pathLength={1}
          fill="none"
          stroke={color}
          strokeWidth="13"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

/* ─── Etiqueta de sección: (01) Nosotros ────────── */

export function SectionLabel({ n, children, className = "" }: { n: string; children: ReactNode; className?: string }) {
  return (
    <p className={`label flex items-center gap-2 ${className}`}>
      <span className="opacity-50">({n})</span>
      <span>{children}</span>
    </p>
  );
}
