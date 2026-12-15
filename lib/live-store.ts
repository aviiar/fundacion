"use client";

import { useSyncExternalStore } from "react";
import type { LiveTotals } from "./types";

/**
 * Un único "poll" compartido por toda la página: el header, el hero y la
 * sección de impacto leen el mismo estado sin duplicar requests.
 */
const POLL_MS = 15_000;

let state: LiveTotals | null = null;
let timer: ReturnType<typeof setInterval> | null = null;
const listeners = new Set<() => void>();

async function refresh() {
  try {
    const res = await fetch("/api/recaudado", { cache: "no-store" });
    if (!res.ok) return;
    const next = (await res.json()) as LiveTotals;
    state = next;
    listeners.forEach((l) => l());
  } catch {
    /* sin conexión: mantenemos el último valor */
  }
}

function onVisible() {
  if (document.visibilityState === "visible") refresh();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) {
    refresh();
    timer = setInterval(() => {
      if (document.visibilityState === "visible") refresh();
    }, POLL_MS);
    document.addEventListener("visibilitychange", onVisible);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      if (timer) clearInterval(timer);
      timer = null;
      document.removeEventListener("visibilitychange", onVisible);
    }
  };
}

export function useLiveTotals() {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => null,
  );
}

/** Para forzar una actualización (p. ej. al volver de Mercado Pago). */
export const refreshLiveTotals = refresh;
