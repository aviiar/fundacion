import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { site } from "@/content/site";
import { Arrow, Leaf, Rich } from "@/components/ui";

export const metadata: Metadata = {
  title: "Gracias",
  robots: { index: false },
};

const STATES = {
  ok: {
    title: "¡*Gracias*!",
    text: "Tu donación ya está sumada al contador. En unos minutos te llega el comprobante de Mercado Pago por email.",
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
    text: "El pago no se procesó y no se te cobró nada. Podés intentarlo de nuevo o transferir al CBU de la fundación.",
  },
} as const;

type Estado = keyof typeof STATES;

export default async function Gracias({
  searchParams,
}: {
  searchParams: Promise<{ estado?: string; status?: string; collection_status?: string }>;
}) {
  const sp = await searchParams;
  const mp = sp.collection_status ?? sp.status;
  let estado: Estado = (sp.estado as Estado) in STATES ? (sp.estado as Estado) : "ok";
  if (mp === "rejected" || mp === "null") estado = "error";
  if (mp === "pending" || mp === "in_process") estado = "pendiente";
  const s = STATES[estado];
  const success = estado === "ok" || estado === "mensual";

  const share = encodeURIComponent(`Acabo de donar a ${site.name}. Sumate vos también: ${site.url}`);

  return (
    <section className="grain relative flex min-h-[100svh] items-center overflow-hidden px-5 pb-20 pt-32 md:px-10">
      {success && <FallingLeaves />}
      <div className="relative mx-auto w-full max-w-[1600px]">
        <p className="label flex items-center gap-2">
          <Leaf className="size-3 text-verde" /> {success ? "Donación recibida" : "Estado del pago"}
        </p>
        <h1 className="display mt-8 text-[clamp(3.5rem,13vw,13rem)]">
          <Rich text={s.title} />
        </h1>
        <p className="mt-10 max-w-[46ch] text-xl leading-snug text-tinta/75">{s.text}</p>
        <div className="mt-12 flex flex-wrap gap-3">
          {success ? (
            <a
              href={`https://wa.me/?text=${share}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary text-lg !px-7 !py-5"
            >
              Contalo por WhatsApp
              <Arrow className="arrow size-5" />
            </a>
          ) : (
            <Link href="/#donar" className="btn btn-primary text-lg !px-7 !py-5">
              Intentar de nuevo
              <Arrow className="arrow size-5" />
            </Link>
          )}
          <Link href="/#impacto" className="btn btn-ghost text-lg !px-7 !py-5">
            Ver el contador
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Lluvia suave de hojas verdes y lima. */
function FallingLeaves() {
  const leaves = Array.from({ length: 22 }, (_, i) => {
    const r = (n: number) => {
      const x = Math.sin((i + 1) * n) * 10000;
      return x - Math.floor(x);
    };
    return {
      left: `${r(3.1) * 100}%`,
      size: 14 + r(7.7) * 26,
      delay: `${-r(1.3) * 12}s`,
      dur: `${9 + r(5.2) * 8}s`,
      color: i % 3 === 0 ? "var(--color-lima)" : i % 3 === 1 ? "var(--color-verde)" : "var(--color-salvia)",
    };
  });
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {leaves.map((l, i) => (
        <span
          key={i}
          className="leaf-fall absolute -top-12"
          style={{ left: l.left, animationDelay: l.delay, animationDuration: l.dur } as CSSProperties}
        >
          <Leaf style={{ width: l.size, height: l.size, color: l.color }} />
        </span>
      ))}
    </div>
  );
}
