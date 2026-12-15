"use client";

import type { CSSProperties } from "react";
import { formatNumber } from "@/lib/format";
import { useInView } from "./Reveal";

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

/**
 * Número que "rueda" dígito por dígito, como un cuentakilómetros.
 * Arranca en cero cuando entra en pantalla y luego se mueve con cada cambio.
 */
export function Odometer({
  value,
  prefix = "$",
  className = "",
  stagger = 70,
}: {
  value: number | null;
  prefix?: string;
  className?: string;
  stagger?: number;
}) {
  const [ref, inView] = useInView<HTMLSpanElement>({ rootMargin: "0px" });
  const target = formatNumber(value ?? 0);
  const shown = inView && value != null ? target : target.replace(/\d/g, "0");
  const chars = shown.split("");
  let digitIndex = 0;

  return (
    <span ref={ref} className={`tabular inline-flex items-baseline whitespace-nowrap ${className}`}>
      <span className="sr-only">
        {prefix} {target}
      </span>
      <span aria-hidden="true" className="inline-flex">
        {prefix && <span className="mr-[0.12em]">{prefix}</span>}
        {chars.map((c, i) => {
          if (!/\d/.test(c)) {
            return (
              <span key={`s${chars.length - i}`} className="odo-sep">
                {c}
              </span>
            );
          }
          const d = Number(c);
          const order = digitIndex++;
          return (
            <span key={`d${chars.length - i}`} className="odo-digit">
              <span
                className="odo-strip"
                style={{ transform: `translateY(-${d}em)`, "--d": `${order * stagger}ms` } as CSSProperties}
              >
                {DIGITS.map((n) => (
                  <span key={n}>{n}</span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
