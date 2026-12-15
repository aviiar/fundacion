"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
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
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="ulink whitespace-nowrap font-display text-[0.8rem] font-extrabold uppercase tracking-[0.08em]">
                    {item.label}
                  </Link>
                </li>
              ))}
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
        className={`fixed inset-0 z-40 flex flex-col justify-between overflow-hidden bg-amarillo px-5 pb-8 pt-28 transition-[clip-path] duration-700 ease-[var(--ease-expo)] xl:hidden ${
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <span aria-hidden="true" className="absolute right-0 top-24 h-40 w-24 bg-azul md:w-40" />
        <span aria-hidden="true" className="absolute bottom-0 right-16 top-0 w-[3px] bg-tinta md:right-28" />
        <nav aria-label="Menú" className="relative">
          <ul className="space-y-1">
            {site.nav.map((item, i) => (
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
            ))}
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

