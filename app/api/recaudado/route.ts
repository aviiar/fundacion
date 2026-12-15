import { getLiveTotals } from "@/lib/mercadopago";

export async function GET() {
  try {
    const totals = await getLiveTotals();
    return Response.json(totals, {
      headers: {
        // CDN de Vercel: 10 s frescos, luego sirve el último valor mientras actualiza.
        "Cache-Control": "public, s-maxage=10, stale-while-revalidate=50",
      },
    });
  } catch (err) {
    console.error("[recaudado]", err);
    return Response.json({ error: "No pudimos consultar Mercado Pago." }, { status: 502 });
  }
}
