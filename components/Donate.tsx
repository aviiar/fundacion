"use client";

import { useId, useState, type FormEvent } from "react";
import { site } from "@/content/site";
import { formatNumber } from "@/lib/format";
import { Arrow, Leaf, Rich, SectionLabel } from "./ui";
import { Reveal } from "./Reveal";

type Frequency = "unica" | "mensual";

export function Donate() {
  return (
    <section
      id="donar"
      className="grain relative bg-menta px-5 py-28 md:px-10 md:py-36"
      aria-labelledby="donar-title"
    >
      <div className="mx-auto grid max-w-[1600px] gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionLabel n="04">Doná</SectionLabel>
          <Reveal as="h2" id="donar-title" className="display mt-8 text-[clamp(2.6rem,5.6vw,5.6rem)]">
            <span className="line-mask">
              <span>
                <Rich text={site.donate.title} />
              </span>
            </span>
          </Reveal>
          <Reveal self delay={150}>
            <p className="mt-8 max-w-[44ch] text-lg leading-snug text-tinta/75">{site.donate.text}</p>
            <ul className="mt-10 space-y-3">
              {[
                "Pago 100% seguro procesado por Mercado Pago",
                "Comprobante al instante en tu email",
                "La donación mensual se cancela cuando quieras",
              ].map((t) => (
                <li key={t} className="flex items-center gap-3 font-medium">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-bosque text-lima">
                    <svg viewBox="0 0 16 16" className="size-3.5" fill="none" aria-hidden="true">
                      <path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal self delay={120} className="lg:col-span-6 lg:col-start-7">
          <DonateCard />
          <Transfer />
        </Reveal>
      </div>
    </section>
  );
}

function DonateCard() {
  const { amounts, defaultIndex, min, max } = site.donate;
  const [frequency, setFrequency] = useState<Frequency>("unica");
  const [selected, setSelected] = useState<number | "otro">(defaultIndex);
  const [custom, setCustom] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");
  const customId = useId();

  const amount = selected === "otro" ? Number(custom.replace(/\D/g, "")) || 0 : amounts[selected].value;
  const impact =
    selected === "otro"
      ? "Cada peso suma. Gracias por elegir cuánto."
      : amounts[selected].impact;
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
      className="rounded-[2rem] bg-papel p-6 shadow-[0_30px_80px_-40px_rgb(14_59_43/0.45)] md:p-10"
      aria-label="Formulario de donación"
    >
      {/* Única / mensual */}
      <div className="relative grid grid-cols-2 rounded-full bg-hueso p-1.5" role="radiogroup" aria-label="Frecuencia">
        <span
          className="absolute inset-y-1.5 left-1.5 w-[calc(50%-0.375rem)] rounded-full bg-bosque transition-transform duration-500 ease-[var(--ease-expo)]"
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
            className={`relative z-10 rounded-full py-3 text-center font-semibold transition-colors duration-500 ${
              frequency === f ? "text-lima" : "text-tinta/70 hover:text-tinta"
            }`}
          >
            {f === "unica" ? "Una vez" : "Todos los meses"}
          </button>
        ))}
      </div>

      {/* Montos */}
      <fieldset className="mt-8">
        <legend className="label mb-4 text-tinta/60">Elegí un monto</legend>
        <div className="grid grid-cols-2 gap-3">
          {amounts.map((a, i) => (
            <button
              key={a.value}
              type="button"
              aria-pressed={selected === i}
              onClick={() => {
                setSelected(i);
                setStatus("idle");
              }}
              className={`group relative overflow-hidden rounded-2xl border-[1.5px] px-5 py-5 text-left transition-all duration-500 ease-[var(--ease-expo)] ${
                selected === i
                  ? "border-bosque bg-bosque text-lima"
                  : "border-tinta/15 hover:border-tinta/50"
              }`}
            >
              <span className="display tabular text-[clamp(1.6rem,2.6vw,2.2rem)] !tracking-[-0.03em]">
                ${formatNumber(a.value)}
              </span>
              {frequency === "mensual" && (
                <span className={`ml-1 text-sm ${selected === i ? "text-lima/70" : "text-tinta/50"}`}>/mes</span>
              )}
            </button>
          ))}
        </div>

        <label
          htmlFor={customId}
          className={`mt-3 flex items-center gap-3 rounded-2xl border-[1.5px] px-5 py-4 transition-colors duration-500 ${
            selected === "otro" ? "border-bosque" : "border-tinta/15 hover:border-tinta/50"
          }`}
        >
          <span className="label shrink-0 text-tinta/60">Otro monto</span>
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

      {/* Impacto del monto */}
      <p key={impact} className="mt-6 flex min-h-[3.5rem] items-start gap-3 text-lg leading-snug" aria-live="polite">
        <Leaf className="mt-1 size-5 shrink-0 text-verde" />
        <span className="animate-[fadeUp_.6s_var(--ease-expo)]">{impact}</span>
      </p>

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn btn-primary mt-6 w-full justify-center !py-6 text-xl disabled:opacity-70"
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

      <div className="mt-4 flex items-center justify-center gap-2 text-sm text-tinta/60">
        <svg viewBox="0 0 16 16" className="size-4" fill="none" aria-hidden="true">
          <rect x="3" y="7" width="10" height="7" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        Pago seguro con <strong className="font-semibold text-tinta">Mercado Pago</strong>
      </div>

      {status === "error" && message && (
        <p role="alert" className="mt-5 rounded-2xl bg-lima/50 px-5 py-4 text-[0.95rem] font-medium text-bosque">
          {message}
        </p>
      )}
    </form>
  );
}

function Transfer() {
  const t = site.transfer;
  return (
    <details className="group mt-4 rounded-[2rem] border-[1.5px] border-tinta/15 px-6 py-5 md:px-10 [&_summary::-webkit-details-marker]:hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
        ¿Preferís transferir?
        <span className="grid size-9 place-items-center rounded-full bg-hueso transition-transform duration-500 group-open:rotate-45">
          <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
            <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </span>
      </summary>
      <dl className="mt-6 grid gap-4 pb-2 sm:grid-cols-2">
        <CopyRow label="Alias" value={t.alias} />
        <CopyRow label="CBU / CVU" value={t.cbu} />
        <div>
          <dt className="label text-tinta/50">Titular</dt>
          <dd className="mt-1 font-medium">{t.holder}</dd>
        </div>
        <div>
          <dt className="label text-tinta/50">CUIT · Banco</dt>
          <dd className="mt-1 font-medium">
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
      <dt className="label text-tinta/50">{label}</dt>
      <dd className="mt-1 flex items-center gap-2">
        <span className="tabular break-all font-mono text-[0.95rem] font-medium">{value}</span>
        <button
          type="button"
          onClick={async () => {
            await navigator.clipboard?.writeText(value);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          }}
          className="label shrink-0 rounded-full bg-hueso px-2.5 py-1.5 transition-colors hover:bg-lima"
          aria-label={`Copiar ${label}`}
        >
          {copied ? "¡Copiado!" : "Copiar"}
        </button>
      </dd>
    </div>
  );
}
