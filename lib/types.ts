export type LiveTotals = {
  /** "live" = datos reales de Mercado Pago · "demo" = datos de ejemplo (sin credenciales) */
  mode: "live" | "demo";
  total: number;
  count: number;
  goal: number;
  currency: string;
  lastDonationAt: string | null;
  updatedAt: string;
};
