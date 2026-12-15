"use client";

import { useId, useState, type CSSProperties, type FormEvent } from "react";
import { site } from "@/content/site";
import { formatNumber } from "@/lib/format";
import { Arrow, Heart, Rich } from "./ui";
import { Reveal } from "./Reveal";

type Frequency = "unica" | "mensual";

export function Donate() {
  return (
    <section id="donar" className="relative overflow-hidden px-5 py-24 md:px-10 md:py-36" aria-labelledby="donar-title">
      {/* Bloque amarillo de fondo + línea negra */}
      <span aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-[44%] bg-amarillo lg:block" />
      <span aria-hidden="true" className="absolute inset-y-0 right-[44%] hidden w-[3px] bg-tinta lg:block" />

      <div className="relative mx-auto grid max-w-[1600px] grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal as="h2" id="donar-title" className="display relative isolate text-[clamp(2.1rem,9.4vw,4.4rem)] lg:text-[clamp(3rem,4.3vw,4.4rem)]">
            <span aria-hidden="true" className="block-grow absolute -left-[0.3em] -top-[0.3em] -z-10 size-[1.5em] bg-azul" />
            <span className="relative">
              <Rich text={site.donate.title} />
            </span>
          </Reveal>
          <Reveal self delay={150}>
            <p className="mt-8 max-w-[44ch] text-lg leading-relaxed text-tinta/80">{site.donate.text}</p>
            <ul className="mt-10 space-y-4">
              {[
                "Pago 100% seguro procesado por Mercado Pago",
                "Comprobante al instante en tu email",
                "La donación mensual se cancela cuando quieras",
              ].map((t) => (
                <li key={t} className="flex items-center gap-3 font-semibold">
                  <span className="grid size-7 shrink-0 place-items-center border-2 border-tinta bg-amarillo">
                    <svg viewBox="0 0 16 16" className="size-3.5" fill="none" aria-hidden="true">
                      <path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
                    </svg>
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-10 max-w-[44ch] border-l-[3px] border-tinta pl-5 text-base font-semibold leading-relaxed">
              ¿Sos empresa? Conocé nuestra{" "}
              <a href="#empresas" className="ulink font-display font-extrabold uppercase tracking-wide text-azul-marca">
                propuesta de alianza
              </a>
              .
            </p>
          </Reveal>
        </div>

        <Reveal self delay={120} className="lg:col-span-6 lg:col-start-7 lg:pl-6">
          <DonateCard />
          {site.transfer && <Transfer t={site.transfer} />}
        </Reveal>
      </div>
    </section>
  );
}

function DonateCard() {
  const { amounts, defaultIndex, min, max, impact } = site.donate;
  const [frequency, setFrequency] = useState<Frequency>("unica");
  const [selected, setSelected] = useState<number | "otro">(defaultIndex);
  const [custom, setCustom] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");
  const customId = useId();

  const amount = selected === "otro" ? Number(custom.replace(/\D/g, "")) || 0 : amounts[selected];
  const valid = amount >= min && amount <= max;

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!valid) {
      setStatus("error");
      setMessage(`Ingresá un monto entre $${formatNumber(min)} y $${formatNumber(max)}.`);
      return;
    }
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/donar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, frequency }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) throw new Error(data.error ?? "No pudimos iniciar el pago.");
      window.location.assign(data.url);
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "No pudimos iniciar el pago.");
    }
  }

  return (
    <form
      onSubmit={submit}
      className="card p-6 md:p-10"
      style={{ "--shadow": "var(--color-azul)" } as CSSProperties}
      aria-label="Formulario de donación"
    >
      {/* Única / mensual */}
      <div className="relative grid grid-cols-2 border-[2.5px] border-tinta" role="radiogroup" aria-label="Frecuencia">
        <span
          className="absolute inset-y-0 left-0 w-1/2 bg-tinta transition-transform duration-500 ease-[var(--ease-expo)]"
          style={{ transform: frequency === "mensual" ? "translateX(100%)" : "none" }}
          aria-hidden="true"
        />
        {(["unica", "mensual"] as const).map((f) => (
          <button
            key={f}
            type="button"
            role="radio"
            aria-checked={frequency === f}
            onClick={() => setFrequency(f)}
            className={`relative z-10 py-3.5 text-center font-display text-sm font-extrabold uppercase tracking-wide transition-colors duration-500 ${
              frequency === f ? "text-blanco" : "text-tinta/70 hover:text-tinta"
            }`}
          >
            {f === "unica" ? "Una vez" : "Todos los meses"}
          </button>
        ))}
      </div>

      {/* Montos */}
      <fieldset className="mt-8">
        <legend className="label mb-4 text-tinta/70">Elegí un monto</legend>
        <div className="grid grid-cols-2 gap-3">
          {amounts.map((a, i) => (
            <button
              key={a}
              type="button"
              aria-pressed={selected === i}
              onClick={() => {
                setSelected(i);
                setStatus("idle");
              }}
              className={`border-[2.5px] border-tinta px-4 py-5 text-left transition-[background-color,color,transform,box-shadow] duration-300 ease-[var(--ease-expo)] ${
                selected === i
                  ? "-translate-x-1 -translate-y-1 bg-amarillo shadow-[5px_5px_0_var(--color-tinta)]"
                  : "bg-blanco hover:bg-nube"
              }`}
            >
              <span className="display tabular text-[clamp(1.4rem,2.4vw,2rem)]">${formatNumber(a)}</span>
              {frequency === "mensual" && <span className="ml-1 text-sm font-semibold text-tinta/60">/mes</span>}
            </button>
          ))}
        </div>

        <label
          htmlFor={customId}
          className={`mt-3 flex items-center gap-3 border-[2.5px] border-tinta px-4 py-4 transition-colors duration-300 ${
            selected === "otro" ? "bg-amarillo" : "bg-blanco hover:bg-nube"
          }`}
        >
          <span className="label shrink-0 text-tinta/70">Otro monto</span>
          <span className="display text-2xl text-tinta/40">$</span>
          <input
            id={customId}
            inputMode="numeric"
            autoComplete="off"
            placeholder="0"
            value={custom}
            onFocus={() => setSelected("otro")}
            onChange={(e) => {
              const digits = e.target.value.replace(/\D/g, "").slice(0, 8);
              setCustom(digits ? formatNumber(Number(digits)) : "");
              setSelected("otro");
              setStatus("idle");
            }}
            className="display tabular w-full min-w-0 bg-transparent text-2xl outline-none placeholder:text-tinta/25"
            aria-describedby={`${customId}-hint`}
          />
        </label>
        <p id={`${customId}-hint`} className="sr-only">
          Monto mínimo ${formatNumber(min)}
        </p>
      </fieldset>

      <p className="mt-6 flex items-start gap-3 text-base font-semibold leading-snug">
        <Heart className="mt-0.5 size-5 shrink-0 text-rojo" />
        <span>{impact}</span>
      </p>

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn btn-rojo mt-8 w-full !py-5 !text-lg disabled:opacity-70"
        style={{ "--shadow": "var(--color-tinta)" } as CSSProperties}
      >
        {status === "loading" ? (
          "Abriendo Mercado Pago…"
        ) : (
          <>
            Donar {amount > 0 ? `$${formatNumber(amount)}` : ""}
            {frequency === "mensual" ? " por mes" : ""}
            <Arrow className="arrow size-5" />
          </>
        )}
      </button>

      <div className="mt-5 flex items-center justify-center gap-2 text-sm font-semibold text-tinta/70">
        <svg viewBox="0 0 16 16" className="size-4" fill="none" aria-hidden="true">
          <rect x="3" y="7" width="10" height="7" stroke="currentColor" strokeWidth="1.6" />
          <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" stroke="currentColor" strokeWidth="1.6" />
        </svg>
        Pago seguro con <strong className="font-display font-extrabold text-tinta">Mercado Pago</strong>
      </div>

      {status === "error" && message && (
        <p role="alert" className="mt-5 border-[2.5px] border-tinta bg-amarillo px-5 py-4 font-semibold">
          {message}
        </p>
      )}
    </form>
  );
}

type TransferData = NonNullable<typeof site.transfer>;

function Transfer({ t }: { t: TransferData }) {
  return (
    <details className="group mt-6 border-[2.5px] border-tinta bg-blanco px-6 py-5 md:px-10 [&_summary::-webkit-details-marker]:hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display font-extrabold uppercase tracking-wide">
        ¿Preferís transferir?
        <span className="grid size-9 place-items-center border-2 border-tinta transition-transform duration-500 group-open:rotate-45">
          <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
            <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="2" />
          </svg>
        </span>
      </summary>
      <dl className="mt-6 grid gap-4 pb-2 sm:grid-cols-2">
        <CopyRow label="Alias" value={t.alias} />
        <CopyRow label="CBU / CVU" value={t.cbu} />
        <div>
          <dt className="label text-tinta/60">Titular</dt>
          <dd className="mt-1 font-semibold">{t.holder}</dd>
        </div>
        <div>
          <dt className="label text-tinta/60">CUIT · Banco</dt>
          <dd className="mt-1 font-semibold">
            {t.cuit} · {t.bank}
          </dd>
        </div>
      </dl>
    </details>
  );
}

function CopyRow({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div>
      <dt className="label text-tinta/60">{label}</dt>
      <dd className="mt-1 flex items-center gap-2">
        <span className="tabular break-all font-semibold">{value}</span>
        <button
          type="button"
          onClick={async () => {
            await navigator.clipboard?.writeText(value);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          }}
          className="label shrink-0 border-2 border-tinta px-2 py-1.5 transition-colors hover:bg-amarillo"
          aria-label={`Copiar ${label}`}
        >
          {copied ? "¡Copiado!" : "Copiar"}
        </button>
      </dd>
    </div>
  );
}
