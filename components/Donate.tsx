"use client";

import { useEffect, useId, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { site } from "@/content/site";
import { padrinos } from "@/content/padrinos";
import { formatNumber } from "@/lib/format";
import { elegirPerfil, setDestino, useDonar, type Destino } from "@/lib/donar-store";
import {
  ajustarReparto,
  lcFirst,
  montosDelReparto,
  perfilPorId,
  repartoInicial,
  REPARTO_KEYS,
  type Reparto,
} from "@/lib/padrinos";
import { Arrow, Heart, Rich } from "./ui";
import { CAT_STYLE, CategoriaIcon, Monogram } from "./PadrinoBits";

/* ─── Tarjeta de donar: a la causa o a alguien especial (padrinos) ─── */

export function DonateCard() {
  const { destino } = useDonar();
  return (
    <div
      className="card p-5 md:p-7 lg:p-6"
      style={{ "--shadow": "var(--color-amarillo)" } as CSSProperties}
      role="region"
      aria-labelledby="donar-title"
    >
      <h2 id="donar-title" className="display text-[clamp(1.6rem,3vw,2.4rem)] !leading-[1]">
        <Rich text={site.donate.title} />
      </h2>
      <p className={`mt-2 text-sm font-semibold text-tinta/70 md:text-base lg:[@media(max-height:820px)]:hidden ${destino === "padrino" ? "lg:hidden" : ""}`}>
        {destino === "causa" ? site.donate.text : padrinos.lead}
      </p>

      <DestinoToggle destino={destino} />

      {/* Los dos formularios quedan montados para no perder lo elegido al cambiar. */}
      <CausaForm hidden={destino !== "causa"} />
      <PadrinoForm hidden={destino !== "padrino"} />
    </div>
  );
}

const DESTINOS: { id: Destino; title: string; sub: string; icon: ReactNode }[] = [
  { id: "causa", title: "A la causa", sub: "Para todos los chicos", icon: <Heart className="size-4 text-rojo" /> },
  {
    id: "padrino",
    title: "Alguien especial",
    sub: "Padrinos · un año",
    icon: (
      <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
        <path d="m12 2.5 2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.2l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8Z" fill="var(--color-dorado)" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
  },
];

function DestinoToggle({ destino }: { destino: Destino }) {
  return (
    <div className="mt-5 grid grid-cols-2 gap-2.5 lg:mt-4" role="radiogroup" aria-label="¿A quién querés ayudar?">
      {DESTINOS.map((d) => {
        const on = destino === d.id;
        return (
          <button
            key={d.id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => setDestino(d.id)}
            className={`flex min-w-0 items-start gap-2.5 border-[2.5px] border-tinta p-2.5 text-left transition-[background-color,transform,box-shadow] duration-300 ease-[var(--ease-expo)] sm:p-3 ${
              on ? "-translate-x-1 -translate-y-1 bg-amarillo shadow-[5px_5px_0_var(--color-tinta)]" : "bg-blanco hover:bg-nube"
            }`}
          >
            <span className="mt-px hidden size-7 shrink-0 place-items-center border-2 border-tinta bg-blanco min-[400px]:grid">{d.icon}</span>
            <span className="min-w-0">
              <span className="block font-display text-[0.78rem] font-extrabold uppercase leading-tight tracking-wide sm:text-sm">{d.title}</span>
              <span className="mt-0.5 block text-[0.72rem] font-semibold leading-tight text-tinta/65 sm:text-xs lg:[@media(max-height:820px)]:hidden">{d.sub}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* ─── Inicio del pago, compartido por los dos formularios ─── */

function useCheckout(endpoint: string) {
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");
  const [contact, setContact] = useState<string | null>(null);

  // Al volver con "atrás" desde Mercado Pago, el botón no tiene que quedar en "Abriendo…".
  useEffect(() => {
    const onShow = (e: PageTransitionEvent) => e.persisted && setStatus("idle");
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);

  async function start(body: unknown) {
    setStatus("loading");
    setMessage("");
    setContact(null);
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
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

  return {
    status,
    start,
    fail: (msg: string) => {
      setStatus("error");
      setMessage(msg);
      setContact(null);
    },
    reset: () => setStatus("idle"),
    alert:
      status === "error" && message ? (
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
      ) : null,
  };
}

/* ─── A la causa ─────────────────────────────── */

type Frequency = "unica" | "mensual";

function CausaForm({ hidden }: { hidden: boolean }) {
  const { amounts, defaultIndex, min, max } = site.donate;
  const [frequency, setFrequency] = useState<Frequency>("unica");
  const [selected, setSelected] = useState<number | "otro">(defaultIndex);
  const [custom, setCustom] = useState("");
  const customId = useId();
  const checkout = useCheckout("/api/donar");

  const amount = selected === "otro" ? Number(custom.replace(/\D/g, "")) || 0 : amounts[selected];
  const valid = amount >= min && amount <= max;

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!valid) return checkout.fail(`Ingresá un monto entre $${formatNumber(min)} y $${formatNumber(max)}.`);
    checkout.start({ amount, frequency });
  }

  return (
    <form onSubmit={submit} hidden={hidden} aria-label="Donar a la causa">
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
                checkout.reset();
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
              checkout.reset();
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
        disabled={checkout.status === "loading"}
        className="btn btn-rojo mt-5 w-full !py-4 !text-base disabled:opacity-70 md:!text-lg"
        style={{ "--shadow": "var(--color-tinta)" } as CSSProperties}
      >
        {checkout.status === "loading" ? (
          "Abriendo Mercado Pago…"
        ) : (
          <>
            Donar {amount > 0 ? `$${formatNumber(amount)}` : ""}
            {frequency === "mensual" ? " por mes" : ""}
            <Arrow className="arrow size-5" />
          </>
        )}
      </button>

      <SecureNote>
        Pago seguro con <strong className="font-display font-extrabold text-tinta">Mercado Pago</strong>
      </SecureNote>
      {checkout.alert}
    </form>
  );
}

/* ─── Alguien especial: padrinos ─────────────── */

function PadrinoForm({ hidden }: { hidden: boolean }) {
  const { perfil: perfilId } = useDonar();
  const perfil = perfilPorId(perfilId) ?? padrinos.perfiles[0];
  const [comboIdx, setComboIdx] = useState<number>(padrinos.defaultCombo);
  const [reparto, setReparto] = useState<Reparto>(repartoInicial);
  const checkout = useCheckout("/api/apadrinar");

  const combo = padrinos.combos[comboIdx];
  const monto = Object.fromEntries(montosDelReparto(combo.amount, reparto).map((p) => [p.id, p.monto])) as Partial<Reparto>;
  const lastVisible = [...REPARTO_KEYS].reverse().find((k) => reparto[k] > 0);

  function mover(id: (typeof padrinos.categorias)[number]["id"], delta: 1 | -1) {
    setReparto((r) => ajustarReparto(r, id, delta));
    checkout.reset();
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    checkout.start({ perfil: perfil.id, combo: combo.id, reparto });
  }

  return (
    <form onSubmit={submit} hidden={hidden} aria-label={`Apadrinar a ${perfil.nombre}`}>
      {/* Perfil */}
      <fieldset className="mt-5 lg:mt-4">
        <legend className="label mb-2.5 flex w-full items-center justify-between gap-3 text-tinta/70 lg:mb-2">
          Elegí a quién
          {padrinos.ejemplo && <span className="border-2 border-tinta bg-amarillo px-1.5 py-0.5 !text-[0.58rem] text-tinta">Ejemplo</span>}
        </legend>
        <div className="grid grid-cols-6 gap-1.5 sm:gap-2.5">
          {padrinos.perfiles.map((p) => {
            const on = p.id === perfil.id;
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={on}
                aria-label={`${p.nombre}, ${p.edad} años`}
                onClick={() => {
                  elegirPerfil(p.id);
                  checkout.reset();
                }}
                className={`flex min-w-0 flex-col items-center gap-1.5 pt-1 transition-opacity duration-300 ${on ? "" : "opacity-55 hover:opacity-100"}`}
              >
                <span className={`transition-transform duration-300 ease-[var(--ease-expo)] ${on ? "-translate-x-0.5 -translate-y-0.5" : ""}`}>
                  <Monogram perfil={p} offset={on} className="size-10 text-xl sm:size-12 sm:text-2xl lg:size-11" />
                </span>
                <span className="label w-full truncate text-center !text-[0.6rem] !tracking-[0.06em]">{p.nombre}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-2.5 text-sm font-semibold leading-snug text-tinta/80 lg:mt-2" aria-live="polite">
          <strong className="font-display font-extrabold uppercase text-tinta">{perfil.nombre}</strong>, {perfil.edad} años · sueña con{" "}
          {lcFirst(perfil.sueno)}.
        </p>
      </fieldset>

      {/* Combo anual */}
      <fieldset className="mt-5 lg:mt-4">
        <legend className="label mb-2.5 text-tinta/70 lg:mb-2">Combo de un año</legend>
        <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
          {padrinos.combos.map((c, i) => {
            const on = i === comboIdx;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setComboIdx(i);
                  checkout.reset();
                }}
                className={`min-w-0 border-[2.5px] border-tinta px-1 py-2.5 text-center lg:py-2 transition-[background-color,transform,box-shadow] duration-300 ease-[var(--ease-expo)] ${
                  on ? "-translate-x-1 -translate-y-1 bg-amarillo shadow-[5px_5px_0_var(--color-tinta)]" : "bg-blanco hover:bg-nube"
                }`}
              >
                <span className="label block !text-[0.6rem] text-tinta/60">{c.name}</span>
                <span className="display tabular mt-1 block text-[clamp(0.95rem,4.3vw,1.2rem)] sm:text-[clamp(0.95rem,1.45vw,1.2rem)]">
                  ${formatNumber(c.amount)}
                </span>
                <span className="mt-0.5 block text-[0.68rem] font-semibold leading-tight text-tinta/60">
                  ≈ ${formatNumber(c.amount / 12)}/mes
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Reparto */}
      <fieldset className="mt-5 lg:mt-4">
        <legend className="label mb-2.5 flex w-full items-baseline justify-between gap-3 text-tinta/70 lg:mb-2">
          Repartilo como quieras
          <span className="hidden shrink-0 whitespace-nowrap font-sans text-[0.68rem] font-semibold normal-case tracking-normal text-tinta/50 sm:inline">Siempre suma 100&nbsp;%</span>
        </legend>
        <div className="flex h-4 overflow-hidden border-[2.5px] border-tinta bg-blanco" aria-hidden="true">
          {REPARTO_KEYS.map((k) => (
            <span
              key={k}
              className={`h-full shrink-0 transition-[width] duration-500 ease-[var(--ease-expo)] ${CAT_STYLE[k].bar} ${
                reparto[k] > 0 && k !== lastVisible ? "border-r-2 border-tinta" : ""
              }`}
              style={{ width: `${reparto[k]}%`, ...CAT_STYLE[k].barStyle }}
            />
          ))}
        </div>
        <ul className="mt-1.5">
          {padrinos.categorias.map((c) => (
            <li key={c.id} className="flex items-center gap-3 border-b-2 border-tinta/10 py-1.5 sm:py-1 lg:py-[3px]">
              <CatTile id={c.id} />
              <span className="min-w-0 flex-1 leading-tight sm:flex sm:items-baseline sm:gap-2.5">
                <span className="block truncate font-display text-[0.78rem] font-extrabold uppercase tracking-wide">{c.label}</span>
                <span className="tabular block text-xs font-semibold text-tinta/60">${formatNumber(monto[c.id] ?? 0)}</span>
              </span>
              <Stepper
                label={c.label}
                value={reparto[c.id]}
                canDec={reparto[c.id] > 0}
                canInc={reparto[c.id] < 100}
                onChange={(d) => mover(c.id, d)}
              />
            </li>
          ))}
          <li className={`flex items-center gap-3 py-1.5 transition-opacity sm:py-1 lg:pb-0 ${reparto.libre ? "" : "opacity-55"}`}>
            <CatTile id="libre" />
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block font-display text-[0.78rem] font-extrabold uppercase tracking-wide">{padrinos.libre.label}</span>
              <span className="block text-xs font-semibold text-tinta/60">
                {reparto.libre ? `$${formatNumber(monto.libre ?? 0)}` : ""}
                <span className={reparto.libre ? "hidden sm:inline" : ""}>
                  {reparto.libre ? " · " : ""}
                  {padrinos.libre.detail}
                </span>
              </span>
            </span>
            <output className="display tabular w-[7.4rem] shrink-0 text-center text-base lg:w-[6.9rem]">{reparto.libre}&nbsp;%</output>
          </li>
        </ul>
      </fieldset>

      <button
        type="submit"
        disabled={checkout.status === "loading"}
        className="btn btn-rojo mt-5 w-full !whitespace-normal !py-4 text-center !text-base disabled:opacity-70 md:!text-lg lg:mt-4 lg:!py-3.5"
        style={{ "--shadow": "var(--color-tinta)" } as CSSProperties}
      >
        {checkout.status === "loading" ? (
          "Abriendo Mercado Pago…"
        ) : (
          <>
            <span className="flex min-w-0 flex-col items-center gap-1 sm:flex-row sm:gap-2">
              <span>Apadrinar a {perfil.nombre}</span>
              <span className="tabular text-[0.85em] opacity-90 sm:text-[1em] sm:opacity-100">
                <span className="hidden sm:inline">· </span>${formatNumber(combo.amount)}
              </span>
            </span>
            <Arrow className="arrow size-5 shrink-0" />
          </>
        )}
      </button>
      <SecureNote>
        Pago único · hasta {padrinos.cuotas} cuotas con tarjeta en <strong className="font-display font-extrabold text-tinta">Mercado Pago</strong>
      </SecureNote>
      {checkout.alert}
    </form>
  );
}

function CatTile({ id }: { id: keyof Reparto }) {
  return (
    <span className={`grid size-8 shrink-0 place-items-center border-2 border-tinta lg:size-7 ${CAT_STYLE[id].tile}`} style={CAT_STYLE[id].tileStyle}>
      <CategoriaIcon id={id} className="size-[1.1rem]" />
    </span>
  );
}

function Stepper({
  label,
  value,
  canDec,
  canInc,
  onChange,
}: {
  label: string;
  value: number;
  canDec: boolean;
  canInc: boolean;
  onChange: (delta: 1 | -1) => void;
}) {
  const btn =
    "grid size-8 place-items-center border-2 border-tinta bg-blanco transition-colors hover:bg-amarillo disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-blanco lg:size-7";
  return (
    <span className="flex shrink-0 items-center">
      <button type="button" className={btn} disabled={!canDec} onClick={() => onChange(-1)} aria-label={`Menos para ${label}`}>
        <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
          <path d="M3 8h10" stroke="currentColor" strokeWidth="2.4" />
        </svg>
      </button>
      <output className="display tabular w-[3.4rem] text-center text-base" aria-live="polite">
        {value}&nbsp;%
      </output>
      <button type="button" className={btn} disabled={!canInc} onClick={() => onChange(1)} aria-label={`Más para ${label}`}>
        <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
          <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="2.4" />
        </svg>
      </button>
    </span>
  );
}

function SecureNote({ children }: { children: ReactNode }) {
  return (
    <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs font-semibold text-tinta/70 md:text-sm lg:mt-3">
      <svg viewBox="0 0 16 16" className="size-4 shrink-0" fill="none" aria-hidden="true">
        <rect x="3" y="7" width="10" height="7" stroke="currentColor" strokeWidth="1.6" />
        <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" stroke="currentColor" strokeWidth="1.6" />
      </svg>
      <span>{children}</span>
    </p>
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
