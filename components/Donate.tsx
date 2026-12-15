"use client";

import { useId, useState, type CSSProperties, type FormEvent } from "react";
import { site } from "@/content/site";
import { formatNumber } from "@/lib/format";
import { Arrow, Rich } from "./ui";

type Frequency = "unica" | "mensual";

export function DonateCard() {
  const { amounts, defaultIndex, min, max } = site.donate;
  const [frequency, setFrequency] = useState<Frequency>("unica");
  const [selected, setSelected] = useState<number | "otro">(defaultIndex);
  const [custom, setCustom] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");
  const [contact, setContact] = useState<string | null>(null);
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
    setContact(null);
    try {
      const res = await fetch("/api/donar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, frequency }),
      });
      const data = (await res.json()) as { url?: string; error?: string; contact?: string };
      if (!res.ok || !data.url) {
        if (data.contact) setContact(data.contact);
        throw new Error(data.error ?? "No pudimos iniciar el pago.");
      }
      window.location.assign(data.url);
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "No pudimos iniciar el pago.");
    }
  }

  return (
    <form
      onSubmit={submit}
      className="card p-5 md:p-7"
      style={{ "--shadow": "var(--color-amarillo)" } as CSSProperties}
      aria-labelledby="donar-title"
    >
      <h2 id="donar-title" className="display text-[clamp(1.6rem,3vw,2.4rem)] !leading-[1]">
        <Rich text={site.donate.title} />
      </h2>
      <p className="mt-2 text-sm font-semibold text-tinta/70 md:text-base">{site.donate.text}</p>

      {/* Única / mensual */}
      <div className="relative mt-5 grid grid-cols-2 border-[2.5px] border-tinta" role="radiogroup" aria-label="Frecuencia">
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
            className={`relative z-10 py-3 text-center font-display text-xs font-extrabold uppercase tracking-wide transition-colors duration-500 sm:text-sm ${
              frequency === f ? "text-blanco" : "text-tinta/70 hover:text-tinta"
            }`}
          >
            {f === "unica" ? "Una vez" : "Todos los meses"}
          </button>
        ))}
      </div>

      {/* Montos */}
      <fieldset className="mt-5">
        <legend className="label mb-3 text-tinta/70">Elegí un monto</legend>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {amounts.map((a, i) => (
            <button
              key={a}
              type="button"
              aria-pressed={selected === i}
              onClick={() => {
                setSelected(i);
                setStatus("idle");
              }}
              className={`border-[2.5px] border-tinta px-2 py-3 text-center transition-[background-color,color,transform,box-shadow] duration-300 ease-[var(--ease-expo)] ${
                selected === i
                  ? "-translate-x-1 -translate-y-1 bg-amarillo shadow-[5px_5px_0_var(--color-tinta)]"
                  : "bg-blanco hover:bg-nube"
              }`}
            >
              <span className="display tabular text-[clamp(1.1rem,4.6vw,1.35rem)] sm:text-[clamp(1rem,1.5vw,1.35rem)]">${formatNumber(a)}</span>
              {frequency === "mensual" && <span className="block text-[0.7rem] font-semibold text-tinta/60">por mes</span>}
            </button>
          ))}
        </div>

        <label
          htmlFor={customId}
          className={`mt-2.5 flex items-center gap-3 border-[2.5px] border-tinta px-4 py-3 transition-colors duration-300 ${
            selected === "otro" ? "bg-amarillo" : "bg-blanco hover:bg-nube"
          }`}
        >
          <span className="label shrink-0 text-tinta/70">Otro monto</span>
          <span className="display text-xl text-tinta/40">$</span>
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
            className="display tabular w-full min-w-0 bg-transparent text-xl outline-none placeholder:text-tinta/25"
            aria-describedby={`${customId}-hint`}
          />
        </label>
        <p id={`${customId}-hint`} className="sr-only">
          Monto mínimo ${formatNumber(min)}
        </p>
      </fieldset>

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn btn-rojo mt-5 w-full !py-4 !text-base disabled:opacity-70 md:!text-lg"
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

      <div className="mt-4 flex items-center justify-center gap-2 text-xs font-semibold text-tinta/70 md:text-sm">
        <svg viewBox="0 0 16 16" className="size-4" fill="none" aria-hidden="true">
          <rect x="3" y="7" width="10" height="7" stroke="currentColor" strokeWidth="1.6" />
          <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" stroke="currentColor" strokeWidth="1.6" />
        </svg>
        Pago seguro con <strong className="font-display font-extrabold text-tinta">Mercado Pago</strong>
      </div>

      {status === "error" && message && (
        <div role="alert" className="mt-4 border-[2.5px] border-tinta bg-amarillo px-4 py-3 text-sm font-semibold">
          <p>{message}</p>
          {contact && (
            <a
              href={contact}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 font-display font-extrabold uppercase tracking-wide underline decoration-2 underline-offset-4"
            >
              Escribinos por WhatsApp
              <Arrow className="size-4" />
            </a>
          )}
        </div>
      )}
    </form>
  );
}

export type TransferData = NonNullable<typeof site.transfer>;

export function Transfer({ t }: { t: TransferData }) {
  return (
    <details className="group mt-5 border-[2.5px] border-tinta bg-blanco px-5 py-4 md:px-7 [&_summary::-webkit-details-marker]:hidden">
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
