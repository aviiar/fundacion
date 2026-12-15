# fundación

Web de la fundación: home con contador de donaciones en vivo conectado a Mercado Pago, checkout de donación única y mensual, y manual de marca en `/marca`.

Next.js 16 · React 19 · Tailwind CSS 4 · listo para Vercel.

## Páginas

| Ruta | Qué es |
| --- | --- |
| `/` | Home: hero, manifiesto, impacto en vivo, programas, donación, testimonio, transparencia, preguntas frecuentes |
| `/marca` | Manual de marca (logo, color, tipografía, elementos, fotografía, voz, aplicaciones, descargas). Botón “Descargar PDF”. |
| `/gracias` | Vuelta desde Mercado Pago (aprobado, pendiente, error, mensual) |
| `/api/donar` | `POST { amount, frequency: "unica" \| "mensual" }` → `{ url }` del checkout de Mercado Pago |
| `/api/recaudado` | Total recaudado, cantidad de donaciones, meta y última donación |
| `/api/webhooks/mercadopago` | Recibe avisos de pagos y actualiza el contador al instante |

## Contenido

**Todo el texto vive en [`content/site.ts`](content/site.ts).** Hoy es contenido de ejemplo: mientras `draft: true`, la web muestra la etiqueta “Borrador · contenido de ejemplo” y no se indexa en buscadores. Al cargar la información real, pasar `draft` a `false`.

## Cómo funciona el contador en vivo

1. Quien dona elige monto en la web → `/api/donar` crea un checkout de Mercado Pago → paga ahí.
2. `/api/recaudado` suma los pagos **aprobados** de la cuenta de Mercado Pago de la fundación desde `CAMPAIGN_START` (descuenta reembolsos, ignora otras monedas). Se cachea unos segundos.
3. Cuando entra un pago, Mercado Pago llama al webhook, que invalida la caché: el próximo visitante ya ve el número nuevo. La página se refresca sola cada 15 s.

**Sobre el CBU:** un CBU de un banco tradicional no se puede leer desde una web (los bancos no ofrecen esa API). Lo que sí se puede conectar es la **cuenta de Mercado Pago** (su CVU): el contador lee directamente esa cuenta. Las transferencias que lleguen a otros bancos se suman a mano con `OFFLINE_TOTAL`.

Sin `MP_ACCESS_TOKEN`, el contador muestra datos de ejemplo marcados como “Vista previa” y el botón de donar avisa que falta conectar la cuenta.

## Poner en marcha

```bash
npm install
cp .env.example .env.local   # completar las credenciales
npm run dev
```

### Deploy en Vercel

1. Importar el repo en Vercel (framework: Next.js, sin cambios).
2. Cargar las variables de `.env.example` en *Settings → Environment Variables*.
3. En Mercado Pago → *Tus integraciones → Webhooks*: URL `https://TU-DOMINIO/api/webhooks/mercadopago`, evento **Pagos** (y **Planes y suscripciones** si se usa la donación mensual). Copiar la clave secreta a `MP_WEBHOOK_SECRET`.

## Marca

- Colores, tipografías y escalas: `app/globals.css` (`@theme`) y `/marca`.
- Logos en `public/brand/*.svg`. Se generan en vectores desde la tipografía con `npm run logo` (`scripts/gen-logo.mjs`).
- Tipografías: Bricolage Grotesque, Instrument Serif y JetBrains Mono (Google Fonts, licencia OFL).
