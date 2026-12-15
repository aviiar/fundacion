"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { site } from "@/content/site";
import { useLiveTotals } from "@/lib/live-store";
import { formatCompact } from "@/lib/format";
import { Heart, Logo } from "./ui";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);
  const live = useLiveTotals();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 400 && y > lastY.current + 4);
      if (y < lastY.current - 4 || y < 400) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-tinta focus:px-4 focus:py-2 focus:text-blanco"
      >
        Saltar al contenido
      </a>
      <header
        className={`no-print fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-500 ease-[var(--ease-expo)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${scrolled && !open ? "bg-blanco/95 shadow-[0_2.5px_0_var(--color-tinta)] backdrop-blur-md" : ""}`}
      >
        <div className="mx-auto flex h-[4.75rem] max-w-[1600px] items-center justify-between gap-6 px-5 md:h-[5.5rem] md:px-10">
          <Link
            href="/"
            aria-label={`${site.legalName} — inicio`}
            className="relative z-[60] shrink-0 transition-transform duration-500 ease-[var(--ease-spring)] hover:-rotate-2 hover:scale-105"
            onClick={() => setOpen(false)}
          >
            <Logo priority className="!h-12 md:!h-[3.6rem] xl:!h-[4.1rem]" />
          </Link>

          <nav aria-label="Principal" className="hidden xl:block">
            <ul className="flex items-center gap-5 2xl:gap-7">
              {site.nav.map((item) =>
                "children" in item ? (
                  <SumateMenu key={item.href} label={item.label} items={item.children} />
                ) : (
                  <li key={item.href}>
                    <Link href={item.href} className="ulink whitespace-nowrap font-display text-[0.8rem] font-extrabold uppercase tracking-[0.08em]">
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="relative z-[60] flex items-center gap-3">
            <Link
              href="/#impacto"
              className="hidden items-center gap-2.5 border-[2.5px] border-tinta bg-blanco px-3.5 py-2 transition-colors hover:bg-amarillo sm:flex"
              aria-label="Ver cuánto llevamos recaudado"
            >
              <span className="live-dot text-rojo" />
              <span className="label !text-[0.62rem] opacity-70">En vivo</span>
              <span className="tabular min-w-[4.5ch] font-display text-sm font-extrabold">
                {live ? formatCompact(live.total) : "—"}
              </span>
            </Link>
            <Link href="/#donar" className="btn btn-rojo btn-sm" onClick={() => setOpen(false)}>
              <Heart className="size-4" />
              Donar
            </Link>
            <button
              type="button"
              className="grid size-11 place-items-center border-[2.5px] border-tinta bg-blanco xl:hidden"
              aria-expanded={open}
              aria-controls="menu-movil"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3 w-5">
                <span
                  className={`absolute left-0 block h-[2.5px] w-5 bg-tinta transition-all duration-500 ease-[var(--ease-expo)] ${
                    open ? "top-[5px] rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 block h-[2.5px] w-5 bg-tinta transition-all duration-500 ease-[var(--ease-expo)] ${
                    open ? "top-[5px] -rotate-45" : "top-[10px]"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Menú móvil */}
      <div
        id="menu-movil"
        className={`fixed inset-0 z-40 flex flex-col justify-between gap-8 overflow-y-auto overflow-x-hidden bg-amarillo px-5 pb-8 pt-28 transition-[clip-path] duration-700 ease-[var(--ease-expo)] xl:hidden ${
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <span aria-hidden="true" className="absolute right-0 top-24 h-40 w-24 bg-azul md:w-40" />
        <span aria-hidden="true" className="absolute bottom-0 right-16 top-0 w-[3px] bg-tinta md:right-28" />
        <nav aria-label="Menú" className="relative">
          <ul className="space-y-1">
            {site.nav.map((item, i) =>
              "children" in item ? (
                <li
                  key={item.href}
                  className="py-3 transition-[opacity,transform] duration-700 ease-[var(--ease-expo)]"
                  style={{
                    opacity: open ? 1 : 0,
                    transform: open ? "none" : "translateY(1rem)",
                    transitionDelay: open ? `${120 + i * 60}ms` : "0ms",
                  }}
                >
                  <p className="label mb-2.5">{item.label}</p>
                  <ul className="grid grid-cols-2 gap-2 md:max-w-xl">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link
                          href={c.href}
                          onClick={() => setOpen(false)}
                          className="flex h-full items-center gap-2.5 border-[2.5px] border-tinta bg-blanco px-3 py-2.5 font-display text-[0.8rem] font-extrabold uppercase leading-tight tracking-wide shadow-[4px_4px_0_var(--color-tinta)] sm:text-sm"
                        >
                          <SumateIcon id={c.id} className="size-5 shrink-0" />
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.href} className="line-mask">
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="display block py-1.5 text-[clamp(2.4rem,11vw,4.5rem)] transition-transform duration-[900ms] ease-[var(--ease-expo)]"
                    style={{
                      transform: open ? "none" : "translateY(108%)",
                      transitionDelay: open ? `${120 + i * 60}ms` : "0ms",
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
        <div className="relative flex flex-wrap items-end justify-between gap-6">
          <div className="text-sm font-semibold">
            <p>{site.contact.email}</p>
            <p>@{site.contact.instagram}</p>
          </div>
          <p className="label flex items-center gap-2">
            <span className="live-dot text-rojo" /> {live ? formatCompact(live.total) : "—"} recaudados
          </p>
        </div>
      </div>
    </>
  );
}

/* ─── "¿Querés ser parte?": desplegable con las formas de sumarse ─── */

type SumateItem = { id: string; label: string; href: string; detail: string };

function SumateMenu({ label, items }: { label: string; items: readonly SumateItem[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className={`flex items-center gap-1.5 whitespace-nowrap border-[2.5px] px-2.5 py-1.5 font-display text-[0.8rem] font-extrabold uppercase tracking-[0.08em] transition-colors duration-300 ${
          open ? "border-tinta bg-amarillo" : "border-transparent hover:border-tinta"
        }`}
      >
        {label}
        <svg viewBox="0 0 12 12" className={`size-3 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden="true">
          <path d="m2 4 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </button>

      {/* pt-3: puente invisible para que el mouse llegue al panel sin cerrarlo */}
      <div
        id={panelId}
        className={`absolute left-1/2 top-full z-10 -translate-x-1/2 pt-3 transition-[opacity,transform,visibility] duration-300 ease-[var(--ease-expo)] ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        }`}
      >
        <div className="card w-[36rem] p-2" style={{ "--shadow": "var(--color-azul)" } as CSSProperties}>
          <p className="label px-3 pb-1 pt-2 text-tinta/60">Elegí cómo sumarte</p>
          <ul className="grid grid-cols-2 gap-1">
            {items.map((c) => (
              <li key={c.href}>
                <Link
                  href={c.href}
                  onClick={() => setOpen(false)}
                  className="group flex h-full items-start gap-3 p-3 transition-colors hover:bg-nube focus-visible:bg-nube"
                >
                  <span className="grid size-10 shrink-0 place-items-center border-[2.5px] border-tinta bg-amarillo transition-transform duration-300 group-hover:-rotate-6">
                    <SumateIcon id={c.id} className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-sm font-extrabold uppercase tracking-wide">{c.label}</span>
                    <span className="mt-1 block text-[0.82rem] font-semibold leading-snug text-tinta/70">{c.detail}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  );
}

function SumateIcon({ id, className }: { id: string; className?: string }) {
  const icons: Record<string, ReactNode> = {
    donar: <Heart className={`${className} text-rojo`} />,
    padrinos: (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          d="m12 2.5 2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.2l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8Z"
          fill="var(--color-dorado)"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    ),
    empresas: (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
        <path d="M4 21V4h10v17M14 9h6v12M2 21h20" />
        <path d="M7.5 8h3M7.5 12h3M7.5 16h3M17 13h0M17 17h0" strokeLinecap="round" />
      </svg>
    ),
    preguntas: (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
        <path d="M9 9a3 3 0 1 1 4.2 2.75c-.75.33-1.2 1.07-1.2 1.9V14" />
        <path d="M12 18h0" strokeWidth="3" />
      </svg>
    ),
  };
  return <>{icons[id] ?? null}</>;
}
