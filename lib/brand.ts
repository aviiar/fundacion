/** Paleta oficial. Fuente única para el manual de marca (los tokens CSS viven en globals.css). */
export const palette = [
  { key: "bosque", name: "Bosque", hex: "#0E3B2B", role: "Principal · fondos profundos, botones" },
  { key: "verde", name: "Verde", hex: "#1E7A4C", role: "Principal · acentos, palabras en itálica" },
  { key: "lima", name: "Lima", hex: "#D5F35B", role: "Principal · energía, marcador, datos en vivo" },
  { key: "papel", name: "Papel", hex: "#F5F3EC", role: "Principal · fondo base de todo" },
  { key: "menta", name: "Menta", hex: "#DCECDC", role: "Secundario · fondos de sección" },
  { key: "salvia", name: "Salvia", hex: "#A8C8B0", role: "Secundario · gráficos, estados suaves" },
  { key: "hueso", name: "Hueso", hex: "#E9E5D8", role: "Secundario · superficies, chips" },
  { key: "tinta", name: "Tinta", hex: "#0C1A13", role: "Texto · nunca negro puro" },
] as const;

export type PaletteKey = (typeof palette)[number]["key"];

export function hexToRgb(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255] as const;
}

/** Conversión aproximada a CMYK (validar siempre con prueba de imprenta). */
export function rgbToCmyk([r, g, b]: readonly [number, number, number]) {
  const rr = r / 255,
    gg = g / 255,
    bb = b / 255;
  const k = 1 - Math.max(rr, gg, bb);
  if (k === 1) return [0, 0, 0, 100];
  const c = (1 - rr - k) / (1 - k);
  const m = (1 - gg - k) / (1 - k);
  const y = (1 - bb - k) / (1 - k);
  return [c, m, y, k].map((v) => Math.round(v * 100));
}

function luminance(hex: string) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Contraste WCAG 2.x entre dos colores. */
export function contrast(a: string, b: string) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

export function wcagLevel(ratio: number) {
  if (ratio >= 7) return "AAA";
  if (ratio >= 4.5) return "AA";
  if (ratio >= 3) return "AA grande";
  return "No usar";
}
