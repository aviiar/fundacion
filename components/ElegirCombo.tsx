"use client";

import type { CSSProperties, ReactNode } from "react";
import { elegirCombo } from "@/lib/donar-store";

/** Deja la tarjeta de donar en modo padrino con este combo y baja hasta ella. */
export function ElegirCombo({
  combo,
  className,
  style,
  children,
}: {
  combo: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <a href="#donar" className={className} style={style} onClick={() => elegirCombo(combo)}>
      {children}
    </a>
  );
}
