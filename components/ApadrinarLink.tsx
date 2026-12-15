"use client";

import type { CSSProperties, ReactNode } from "react";
import { elegirPerfil } from "@/lib/donar-store";

/** Deja la tarjeta de donar en modo padrino con este perfil y baja hasta ella. */
export function ApadrinarLink({
  perfil,
  className,
  style,
  children,
}: {
  perfil: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <a href="#donar" className={className} style={style} onClick={() => elegirPerfil(perfil)}>
      {children}
    </a>
  );
}
