import type { CSSProperties } from "react";
import type { Perfil } from "@/content/padrinos";
import type { RepartoKey } from "@/lib/padrinos";
import { HEART_PATH } from "./ui";

/* ─── Monograma: la inicial del chico en un bloque (sin fotos) ─── */

const MONO: Record<Perfil["color"], { bg: string; text: string; block: string }> = {
  amarillo: { bg: "bg-amarillo", text: "text-tinta", block: "bg-azul" },
  azul: { bg: "bg-azul", text: "text-tinta", block: "bg-amarillo" },
  nube: { bg: "bg-nube", text: "text-azul-marca", block: "bg-amarillo" },
};

export function Monogram({
  perfil,
  className = "size-16 text-[2.1rem]",
  offset = true,
}: {
  perfil: Pick<Perfil, "nombre" | "color">;
  className?: string;
  /** Bloque de color desplazado detrás: el juego con el borde. */
  offset?: boolean;
}) {
  const c = MONO[perfil.color];
  return (
    <span className={`relative isolate inline-grid shrink-0 ${className}`} aria-hidden="true">
      {offset && <span className={`absolute inset-0 -z-10 translate-x-[5px] translate-y-[5px] ${c.block}`} />}
      <span className={`display grid place-items-center border-[2.5px] border-tinta !leading-none ${c.bg} ${c.text}`}>
        {perfil.nombre.charAt(0)}
      </span>
    </span>
  );
}

/* ─── Categorías del combo ───────────────────── */

export const CAT_STYLE: Record<RepartoKey, { tile: string; bar: string; tileStyle?: CSSProperties; barStyle?: CSSProperties }> = {
  juguetes: { tile: "bg-amarillo text-tinta", bar: "bg-amarillo", tileStyle: { "--tile-bg": "var(--color-amarillo)" } as CSSProperties },
  remedios: { tile: "bg-azul text-tinta", bar: "bg-azul" },
  salidas: { tile: "bg-azul-marca text-blanco", bar: "bg-azul-marca" },
  festejos: { tile: "bg-rojo text-blanco", bar: "bg-rojo" },
  libre: {
    tile: "bg-blanco text-rojo",
    bar: "bg-blanco",
    barStyle: { backgroundImage: "repeating-linear-gradient(-45deg, var(--color-tinta) 0 2px, transparent 2px 6px)" },
  },
};

export function CategoriaIcon({ id, className = "size-5" }: { id: RepartoKey; className?: string }) {
  const common = {
    viewBox: "0 0 24 24",
    className,
    "aria-hidden": true,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  } as const;
  switch (id) {
    case "juguetes": // osito
      return (
        <svg {...common}>
          <circle cx="6.5" cy="6.5" r="2.6" />
          <circle cx="17.5" cy="6.5" r="2.6" />
          <circle cx="12" cy="13.2" r="7.2" fill="var(--tile-bg, transparent)" />
          <circle cx="9.4" cy="12" r="0.4" fill="currentColor" />
          <circle cx="14.6" cy="12" r="0.4" fill="currentColor" />
          <path d="M10.4 15.6c.9.8 2.3.8 3.2 0" />
        </svg>
      );
    case "remedios": // cápsula
      return (
        <svg {...common}>
          <g transform="rotate(-40 12 12)">
            <rect x="3" y="8.3" width="18" height="7.4" rx="3.7" />
            <path d="M12 8.3v7.4" />
          </g>
        </svg>
      );
    case "salidas": // entrada de cine / paseo
      return (
        <svg {...common}>
          <path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4Z" />
          <path d="M15 7.5v1.5M15 11.2v1.6M15 15v1.5" />
        </svg>
      );
    case "festejos": // globo
      return (
        <svg {...common}>
          <path d="M12 2.8c3.4 0 6 2.6 6 6.1 0 3.9-3.2 7.1-6 7.1s-6-3.2-6-7.1c0-3.5 2.6-6.1 6-6.1Z" />
          <path d="m12 16-1 1.6h2L12 16Z" fill="currentColor" />
          <path d="M12 17.6c0 1.7-1.6 2-.8 3.6" />
        </svg>
      );
    default: // lo que más necesite
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d={HEART_PATH} fill="currentColor" />
        </svg>
      );
  }
}
