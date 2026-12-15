# Fundación Sonrisas del Corazón

Web institucional de la Fundación Sonrisas del Corazón: hace 16 años acompaña a niños y niñas que atraviesan tratamientos oncológicos y a sus familias.

Incluye un contador de donaciones en vivo conectado a Mercado Pago, donación única y mensual, **Padrinos** (apadrinar a un chico durante un año y elegir en qué se usa la plata), una sección para empresas aliadas y el manual de marca en `/marca`.

Next.js 16 · React 19 · Tailwind CSS 4 · listo para Vercel.

## Páginas

| Ruta | Qué es |
| --- | --- |
| `/` | Home resumida, una pantalla por sección: portada, quiénes somos y misión, qué hacemos (Festejos de Últimas Quimios, Caravanas Doradas y más), padrinos, impacto en vivo y donación (a la causa o a alguien especial), empresas y transparencia, preguntas frecuentes y contacto |
| `/marca` | Manual de marca: esencia, logotipo, color, tipografía, elementos gráficos, fotografía, voz y tono, aplicaciones y descargas. Botón “Descargar PDF”. |
| `/gracias` | Vuelta desde Mercado Pago (aprobado, pendiente, error, mensual, padrino) |
| `/estado` | Uso interno: revisa la conexión con Mercado Pago y dice qué falta (no se indexa, no muestra claves) |
| `/api/donar` | `POST { amount, frequency: "unica" \| "mensual" }` → `{ url }` del checkout de Mercado Pago |
| `/api/apadrinar` | `POST { perfil, combo, reparto }` → `{ url }`. Pago único del combo anual, con un ítem por categoría |
| `/api/recaudado` | Total recaudado, cantidad de donaciones, meta y última donación |
| `/api/webhooks/mercadopago` | Recibe avisos de pagos y actualiza el contador al instante |

## Contenido

**Todo el texto vive en [`content/site.ts`](content/site.ts)** y sale de la presentación institucional de la fundación.

Pendiente de completar:

- `transfer`: CBU/CVU y alias para transferencias. Mientras sea `null`, el bloque “¿Preferís transferir?” no se muestra.
- La meta de la campaña (`CAMPAIGN_GOAL`, hoy $ 20.000.000 de ejemplo).

## Padrinos

Quien dona puede elegir **a la causa** (todos los chicos) o **a alguien especial**. En ese caso:

1. Elige un perfil (apodo, edad, qué le encanta, con qué sueña).
2. Elige un combo de un año: Sonrisa $120.000, Abrazo $240.000 o Corazón $480.000. Es un pago único, en hasta 12 cuotas con tarjeta.
3. Reparte la plata de a 10 % entre juguetes, remedios, salidas y festejos. Siempre suma 100 %: lo que saca de una categoría va a “Lo que más necesite”, que decide la fundación con la familia.

El reparto viaja en el pago: en Mercado Pago, cada categoría aparece como un ítem (“Juguetes para Lu · 1 año (30 %)”) y la referencia empieza con `pad-<perfil>-`. Así la fundación sabe a quién se apadrinó y en qué usar cada parte, sin base de datos.

Todo se edita en [`content/padrinos.ts`](content/padrinos.ts): perfiles, combos, categorías y reparto inicial.

**Los perfiles actuales son de ejemplo** (`ejemplo: true`): se ven marcados y la web no cobra padrinazgos; ofrece escribir por WhatsApp con el detalle armado. Para activarlo:

- Cargar los perfiles reales con **autorización escrita** de madre, padre o tutor.
- Solo apodo, edad y gustos: sin apellido, diagnóstico, hospital ni fotos (Ley 26.061 y Ley 25.326).
- Poner `ejemplo: false`.

Las fotos están en `assets/fotos/` (salen de la presentación). Todas muestran menores: hay que tener la autorización de las familias para publicarlas.

## Cómo funciona el contador en vivo

1. Quien dona elige un monto en la web. `/api/donar` crea un checkout de Mercado Pago y la persona paga ahí.
2. `/api/recaudado` suma los pagos **aprobados** de la cuenta de Mercado Pago de la fundación desde `CAMPAIGN_START`. Descuenta reembolsos, ignora otras monedas y guarda el resultado en caché unos segundos.
3. Cuando entra un pago, Mercado Pago llama al webhook, que invalida la caché. El próximo visitante ya ve el número nuevo, y la página se refresca sola cada 15 s.

**Sobre el CBU:** los bancos tradicionales no ofrecen una API para leer un CBU desde una web. Lo que sí se puede conectar es la **cuenta de Mercado Pago** (su CVU): el contador lee directamente esa cuenta. Las transferencias que lleguen a otros bancos se suman a mano con `OFFLINE_TOTAL`.

Sin `MP_ACCESS_TOKEN`, el contador muestra datos de ejemplo marcados como “Vista previa · datos de ejemplo”, y el botón de donar avisa que las donaciones online se activan pronto y ofrece WhatsApp.

**Para conectar la cuenta, seguí [MERCADOPAGO.md](MERCADOPAGO.md)** y verificá en `/estado`.

## Poner en marcha

```bash
npm install
cp .env.example .env.local   # completar las credenciales
npm run dev
```

### Deploy en Vercel

1. Importar el repo en Vercel (framework: Next.js, sin cambios).
2. Conectar Mercado Pago siguiendo [MERCADOPAGO.md](MERCADOPAGO.md): credenciales, variables en Vercel y webhook.
3. Abrir `/estado` y confirmar que diga “Lista para cobrar”.

## Marca

- Colores y tokens: `app/globals.css` (`@theme`) y `lib/brand.ts`.
  - Azul bloque `#6282B0`, amarillo `#FDDE55`, tinta `#111111` y blanco.
  - Acentos: rojo corazón `#E10019`, azul logo `#0060A8`, dorado `#FCD200` y naranja `#EE7D00`.
- Tipografías: Montserrat (títulos en Black, mayúsculas) y Raleway (texto). Ambas de Google Fonts, licencia OFL.
- Logo y piezas en `public/brand/`: logo completo, letras, personaje corazón, isotipos y mariposa. Salen del logo original de la presentación.
- “Juego con el borde”:
  - Bloques de color planos desplazados detrás de títulos y fotos.
  - Líneas negras de 3 px.
  - Botones y tarjetas con borde negro y sombra sólida.
  - Esquinas rectas.
