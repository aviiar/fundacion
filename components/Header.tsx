"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { useLiveTotals } from "@/lib/live-store";
import { formatCompact } from "@/lib/format";
import { Arrow, Wordmark } from "./ui";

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
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-bosque focus:px-4 focus:py-2 focus:text-lima"
      >
        Saltar al contenido
      </a>
      <header
        className={`no-print fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-500 ease-[var(--ease-expo)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${scrolled && !open ? "bg-papel/80 shadow-[0_1px_0_rgb(12_26_19/0.08)] backdrop-blur-xl" : ""}`}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-[1600px] items-center justify-between gap-6 px-5 md:px-10">
          <Link href="/" aria-label={`${site.name} — inicio`} className="relative z-[60] shrink-0" onClick={() => setOpen(false)}>
            <Wordmark
              className="h-7 w-auto md:h-8"
              ink={open ? "var(--color-papel)" : "var(--color-tinta)"}
              leaf={open ? "var(--color-lima)" : "var(--color-verde)"}
            />
          </Link>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="ulink text-[0.95rem] font-medium">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative z-[60] flex items-center gap-3">
            <Link
              href="/#impacto"
              className={`hidden items-center gap-2.5 rounded-full px-4 py-2.5 text-sm font-medium transition-colors sm:flex ${
                open ? "text-papel" : "bg-hueso/70 hover:bg-hueso"
              }`}
              aria-label="Ver cuánto llevamos recaudado"
            >
              <span className={`live-dot ${open ? "text-lima" : "text-verde"}`} />
              <span className="label !text-[0.65rem] opacity-60">En vivo</span>
              <span className="tabular min-w-[4.5ch] font-semibold">{live ? formatCompact(live.total) : "—"}</span>
            </Link>
            <Link href="/#donar" className={`btn ${open ? "btn-lima" : "btn-primary"} !py-3 !px-5`} onClick={() => setOpen(false)}>
              Donar
              <Arrow className="arrow size-4" />
            </Link>
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full lg:hidden"
              aria-expanded={open}
              aria-controls="menu-movil"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3 w-6">
                <span
                  className={`absolute left-0 block h-[2px] w-6 transition-all duration-500 ease-[var(--ease-expo)] ${
                    open ? "top-[5px] rotate-45 bg-papel" : "top-0 bg-tinta"
                  }`}
                />
                <span
                  className={`absolute left-0 block h-[2px] w-6 transition-all duration-500 ease-[var(--ease-expo)] ${
                    open ? "top-[5px] -rotate-45 bg-papel" : "top-[10px] bg-tinta"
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
        className={`on-dark grain grain-dark fixed inset-0 z-40 flex flex-col justify-between bg-bosque px-5 pb-8 pt-28 text-papel transition-[clip-path] duration-700 ease-[var(--ease-expo)] lg:hidden ${
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <nav aria-label="Menú">
          <ul className="space-y-1">
            {site.nav.map((item, i) => (
              <li key={item.href} className="line-mask">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="display block py-1 text-[clamp(3rem,14vw,5rem)] transition-transform duration-[900ms] ease-[var(--ease-expo)]"
                  style={{
                    transform: open ? "none" : "translateY(105%)",
                    transitionDelay: open ? `${120 + i * 60}ms` : "0ms",
                  }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-end justify-between gap-6">
          <div className="text-sm text-papel/70">
            <p>{site.contact.email}</p>
            <p>{site.contact.address}</p>
          </div>
          <p className="label flex items-center gap-2 text-lima">
            <span className="live-dot" /> {live ? formatCompact(live.total) : "—"} recaudados
          </p>
        </div>
      </div>
    </>
  );
}
