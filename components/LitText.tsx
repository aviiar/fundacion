"use client";

import { useEffect, useRef } from "react";

/**
 * Texto que se "enciende" palabra por palabra a medida que scrolleás.
 * Las palabras entre *asteriscos* van en rojo corazón.
 */
export function LitText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  const tokens = text.split(/\s+/).map((w) => {
    const m = w.match(/^\*([^*]+)\*(.*)$/);
    return m ? { accent: m[1], rest: m[2] } : { accent: "", rest: w };
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>("[data-w]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      words.forEach((w) => (w.style.opacity = "1"));
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.9;
      const end = vh * 0.4;
      const p = Math.min(1, Math.max(0, (start - r.top) / (r.height + start - end)));
      const lit = p * words.length * 1.2;
      words.forEach((w, i) => {
        w.style.opacity = String(Math.min(1, Math.max(0.18, lit - i)));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <p ref={ref} className={className}>
      {tokens.map((t, i) => (
        <span key={i}>
          <span data-w className="transition-opacity duration-300" style={{ opacity: 0.18 }}>
            {t.accent && <em className="not-italic text-rojo">{t.accent}</em>}
            {t.rest}
          </span>{" "}
        </span>
      ))}
    </p>
  );
}
