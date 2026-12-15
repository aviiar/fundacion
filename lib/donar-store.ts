"use client";

import { useSyncExternalStore } from "react";
import { padrinos } from "@/content/padrinos";

/**
 * Estado compartido entre la sección Padrinos y la tarjeta de donar:
 * "Quiero ser padrino" en un combo deja la tarjeta en modo padrino con ese combo.
 */
export type Destino = "causa" | "padrino";
type State = { destino: Destino; combo: number };

const initial: State = { destino: "causa", combo: padrinos.defaultCombo };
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
export const setCombo = (combo: number) => set({ combo });
export const elegirCombo = (combo: number) => set({ destino: "padrino", combo });
