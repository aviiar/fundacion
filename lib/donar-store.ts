"use client";

import { useSyncExternalStore } from "react";
import { padrinos } from "@/content/padrinos";

/**
 * Estado compartido entre la sección Padrinos y la tarjeta de donar:
 * "Apadrinar a Lu" deja la tarjeta en modo padrino con Lu elegida.
 */
export type Destino = "causa" | "padrino";
type State = { destino: Destino; perfil: string };

const initial: State = { destino: "causa", perfil: padrinos.perfiles[0].id };
let state = initial;
const listeners = new Set<() => void>();

function set(next: Partial<State>) {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useDonar() {
  return useSyncExternalStore(subscribe, () => state, () => initial);
}

export const setDestino = (destino: Destino) => set({ destino });
export const elegirPerfil = (perfil: string) => set({ destino: "padrino", perfil });
