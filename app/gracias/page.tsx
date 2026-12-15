import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { site } from "@/content/site";
import personaje from "@/public/brand/personaje-corazon.png";
import { Arrow, Heart, Ribbon, Rich } from "@/components/ui";
import { perfilPorId } from "@/lib/padrinos";

export const metadata: Metadata = {
  title: "Gracias",
  robots: { index: false },
};

const STATES = {
  ok: {
    title: "¡*Gracias*!",
    text: "Tu donación ya está sumada al contador. En unos minutos te llega el comprobante de Mercado Pago por email.",
  },
  padrino: {
    title: "¡Gracias por *apadrinar*!",
    text: "Gracias por acompañar a {nombre} durante todo un año. En unos minutos te llega el comprobante de Mercado Pago por email.",
  },
  mensual: {
    title: "Sos parte, *todos* los meses.",
    text: "Tu donación mensual quedó activa. Podés pausarla o cancelarla cuando quieras desde tu cuenta de Mercado Pago.",
  },
  pendiente: {
    title: "Casi *listo*.",
    text: "Tu pago quedó pendiente (por ejemplo, si elegiste efectivo). Apenas se acredite, se suma solo al contador.",
  },
  error: {
    title: "No se pudo *completar*.",
    text: "El pago no se procesó y no se te cobró nada. Podés intentarlo de nuevo o escribirnos y te ayudamos.",
  },
} as const;

type Estado = keyof typeof STATES;

export default async function Gracias({
  searchParams,
}: {
  searchParams: Promise<{ estado?: string; status?: string; collection_status?: string; ahijado?: string }>;
}) {
  const sp = await searchParams;
  const mp = sp.collection_status ?? sp.status;
  let estado: Estado = (sp.estado as Estado) in STATES ? (sp.estado as Estado) : "ok";
  if (mp === "rejected" || mp === "null") estado = "error";
  if (mp === "pending" || mp === "in_process") estado = "pendiente";
  if (estado === "padrino" && !perfilPorId(sp.ahijado)) estado = "ok";
  const nombre = perfilPorId(sp.ahijado)?.nombre ?? "";
  const s = { ...STATES[estado], text: STATES[estado].text.replace("{nombre}", nombre) };
  const success = estado === "ok" || estado === "mensual" || estado === "padrino";

  const share = encodeURIComponent(
    estado === "padrino"
      ? `Ahora acompaño a un chico durante un año con ${site.legalName}. Sumate vos también: ${site.url}/#padrinos`
      : `Acabo de donar a ${site.legalName}. Sumate vos también: ${site.url}`,
  );

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pb-20 pt-32 md:px-10">
      {success && <FallingHearts />}
      <span aria-hidden="true" className="absolute bottom-0 right-[18%] top-0 hidden w-[3px] bg-tinta md:block" />
      <span aria-hidden="true" className="absolute right-[calc(18%-7rem)] top-28 hidden h-40 w-28 bg-azul md:block" />

      <div className="relative mx-auto w-full max-w-[1600px]">
        <p className="label flex items-center gap-3">
          <Ribbon className="h-7 w-auto" /> {success ? "Donación recibida" : "Estado del pago"}
        </p>
        <h1 className="display mt-8 text-[clamp(3.2rem,11vw,10rem)]">
          <Rich text={s.title} />
        </h1>
        <p className="mt-10 max-w-[46ch] text-xl font-semibold leading-relaxed text-tinta/80">{s.text}</p>
        <div className="mt-12 flex flex-wrap gap-4">
          {success ? (
            <a href={`https://wa.me/?text=${share}`} target="_blank" rel="noopener noreferrer" className="btn btn-rojo !px-6 !py-4">
              Contalo por WhatsApp
              <Arrow className="arrow size-5" />
            </a>
          ) : (
            <Link href="/#donar" className="btn btn-rojo !px-6 !py-4">
              Intentar de nuevo
              <Arrow className="arrow size-5" />
            </Link>
          )}
          <Link href="/#impacto" className="btn btn-blanco !px-6 !py-4" style={{ "--shadow": "var(--color-amarillo)" } as CSSProperties}>
            Ver el contador
          </Link>
        </div>
      </div>

      <Image
        src={personaje}
        alt=""
        aria-hidden="true"
        sizes="260px"
        className="wave pointer-events-none absolute bottom-10 right-6 hidden h-auto w-56 lg:block xl:right-[8%] xl:w-64"
      />
    </section>
  );
}

/** Lluvia suave de corazones y moños dorados. */
function FallingHearts() {
  const items = Array.from({ length: 24 }, (_, i) => {
    const r = (n: number) => {
      const x = Math.sin((i + 1) * n) * 10000;
      return x - Math.floor(x);
    };
    return {
      left: `${r(3.1) * 100}%`,
      size: 14 + r(7.7) * 26,
      delay: `${-r(1.3) * 12}s`,
      dur: `${9 + r(5.2) * 8}s`,
      kind: i % 4 === 3 ? "ribbon" : "heart",
      color: i % 3 === 0 ? "var(--color-rojo)" : i % 3 === 1 ? "var(--color-azul)" : "var(--color-amarillo)",
    };
  });
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {items.map((l, i) => (
        <span
          key={i}
          className="fall absolute -top-12"
          style={{ left: l.left, animationDelay: l.delay, animationDuration: l.dur } as CSSProperties}
        >
          {l.kind === "ribbon" ? (
            <Ribbon style={{ height: l.size * 1.4, width: "auto" }} />
          ) : (
            <Heart style={{ width: l.size, height: l.size, color: l.color }} />
          )}
        </span>
      ))}
    </div>
  );
}
