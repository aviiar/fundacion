import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import type { CSSProperties } from "react";
import { getConnectionStatus, type CheckState } from "@/lib/mercadopago";
import { Arrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Estado de Mercado Pago",
  robots: { index: false, follow: false },
};

const BADGE: Record<CheckState, { text: string; className: string }> = {
  ok: { text: "Listo", className: "bg-azul text-tinta" },
  warn: { text: "Revisar", className: "bg-amarillo text-tinta" },
  error: { text: "Falta", className: "bg-rojo text-blanco" },
  off: { text: "Pendiente", className: "bg-nube text-tinta/70" },
};

const STEPS = [
  {
    t: "Crear la aplicación",
    d: "En mercadopago.com.ar/developers/panel/app, con la cuenta de la fundación: Crear aplicación → Pagos online → Checkout Pro.",
  },
  {
    t: "Activar las credenciales de producción",
    d: "Dentro de la aplicación: Credenciales de producción. Completá rubro (ONG / donaciones) y la dirección de la web, y copiá el Access Token (empieza con APP_USR-).",
  },
  {
    t: "Cargar las variables en Vercel",
    d: "Settings → Environment Variables: MP_ACCESS_TOKEN, NEXT_PUBLIC_SITE_URL, CAMPAIGN_START y CAMPAIGN_GOAL. Después, Deployments → Redeploy.",
  },
  {
    t: "Configurar los avisos de pago",
    d: "En la aplicación: Webhooks → Modo productivo. Pegá la URL de abajo, marcá Pagos y Planes y suscripciones, guardá y copiá la clave secreta a MP_WEBHOOK_SECRET. Redeploy.",
  },
  {
    t: "Probar",
    d: "Volvé a esta página: todo tiene que decir “Listo”. Hacé una donación chica real desde otra cuenta y mirá cómo sube el contador.",
  },
];

export default async function Estado() {
  await connection();
  const s = await getConnectionStatus();

  const headline = s.ready
    ? { title: "Lista para cobrar", text: "La web está conectada a la cuenta de Mercado Pago de la fundación.", bg: "!bg-azul" }
    : s.mode === "checkout" && !s.connected
      ? { title: "No se pudo conectar", text: "Mercado Pago no acepta las credenciales cargadas. Revisá el token.", bg: "!bg-rojo text-blanco" }
      : s.mode === "checkout"
      ? {
          title: s.testAccount ? "Conectada en modo prueba" : "Conectada, con pendientes",
          text: s.testAccount ? "Los pagos no son reales. Cambiá a las credenciales de producción para cobrar." : "Revisá los puntos marcados abajo.",
          bg: "!bg-amarillo",
        }
      : s.mode === "link"
        ? { title: "Funcionando con link de pago", text: "El botón Donar abre el link de Mercado Pago. Para el contador en vivo falta el token.", bg: "!bg-amarillo" }
        : {
            title: "Falta conectar Mercado Pago",
            text: "La web está lista: solo faltan las credenciales. Mientras tanto, el contador muestra datos de ejemplo y el botón Donar ofrece WhatsApp.",
            bg: "!bg-nube",
          };

  return (
    <section className="px-5 pb-20 pt-28 md:px-10 md:pb-28 md:pt-36" aria-labelledby="estado-title">
      <div className="mx-auto max-w-[1100px]">
        <p className="label text-azul-marca">Uso interno · no aparece en buscadores</p>
        <h1 id="estado-title" className="display mt-3 text-[clamp(2rem,5vw,3.6rem)]">
          Conexión con Mercado Pago
        </h1>

        <div className={`card mt-8 p-6 md:p-8 ${headline.bg}`} style={{ "--shadow": "var(--color-tinta)" } as CSSProperties}>
          <p className="display text-[clamp(1.4rem,3vw,2.2rem)]">{headline.title}</p>
          <p className="mt-2 max-w-[60ch] font-semibold">{headline.text}</p>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-2">
          {s.checks.map((c) => (
            <li key={c.id} className="flex flex-col gap-2 border-[2.5px] border-tinta bg-blanco p-4 md:p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="font-display font-extrabold uppercase tracking-wide">{c.label}</span>
                <span className={`label shrink-0 border-2 border-tinta px-2 py-0.5 !text-[0.62rem] ${BADGE[c.state].className}`}>
                  {BADGE[c.state].text}
                </span>
              </div>
              <p className="text-[0.95rem] leading-snug text-tinta/80">{c.detail}</p>
            </li>
          ))}
        </ul>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="display text-[clamp(1.5rem,3vw,2.2rem)]">Cómo conectarla</h2>
            <ol className="mt-6 space-y-5">
              {STEPS.map((st, i) => (
                <li key={st.t} className="grid grid-cols-[2.5rem_1fr] gap-3">
                  <span className="display tabular grid size-9 place-items-center border-[2.5px] border-tinta bg-amarillo text-sm">{i + 1}</span>
                  <div>
                    <p className="font-display font-extrabold">{st.t}</p>
                    <p className="mt-1 text-[0.95rem] leading-relaxed text-tinta/80">{st.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <aside className="lg:col-span-5">
            <div className="card p-5 md:p-6" style={{ "--shadow": "var(--color-azul)" } as CSSProperties}>
              <p className="label text-tinta/60">URL para los webhooks</p>
              <p className="mt-2 break-all font-display font-bold">{s.webhookUrl}</p>
              <p className="label mt-5 text-tinta/60">Eventos</p>
              <p className="mt-1 font-semibold">Pagos · Planes y suscripciones</p>
              <p className="label mt-5 text-tinta/60">Variables</p>
              <ul className="mt-1 space-y-1 font-mono text-sm">
                <li>MP_ACCESS_TOKEN</li>
                <li>MP_WEBHOOK_SECRET</li>
                <li>NEXT_PUBLIC_SITE_URL</li>
                <li>CAMPAIGN_START · CAMPAIGN_GOAL</li>
              </ul>
            </div>
            <Link href="/" className="btn btn-blanco mt-8 !px-5 !py-3.5 text-sm">
              Volver a la web
              <Arrow className="arrow size-5" />
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
