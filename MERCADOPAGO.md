# Conectar Mercado Pago

La web ya tiene todo el código para cobrar donaciones y mostrar lo recaudado en vivo. Solo faltan las credenciales de la cuenta de Mercado Pago de la fundación.

Una vez conectada:

- **Donación única:** quien dona elige el monto, la web crea el pago en Mercado Pago y, al terminar, vuelve a `/gracias`.
- **Donación mensual:** se crea un plan de suscripción por monto. Se crea una sola vez y después se reutiliza.
- **Contador en vivo:** suma los cobros aprobados de la cuenta desde el inicio de la campaña y descuenta reembolsos.
- **Avisos de pago (webhook):** cuando entra un pago, Mercado Pago avisa y el contador se actualiza al instante.

Mientras no esté conectada, la web funciona igual:

- El contador muestra datos de ejemplo, marcados como “Vista previa”.
- El botón **Donar** avisa que las donaciones online se activan pronto y ofrece escribir por WhatsApp.

> **Verificación:** la página **`/estado`** (por ejemplo `https://fundacion.vercel.app/estado`) revisa la conexión y te dice qué está listo y qué falta. No aparece en buscadores y nunca muestra las claves.

---

## Qué necesitás

- Entrar con la **cuenta de Mercado Pago de la fundación**, la que va a recibir el dinero.
- Acceso al proyecto **fundacion** en Vercel.

## Paso a paso

### 1. Crear la aplicación en Mercado Pago

1. Entrá a <https://www.mercadopago.com.ar/developers/panel/app> con la cuenta de la fundación.
2. Tocá **Crear aplicación**, con un nombre como “Web Sonrisas del Corazón”.
3. Tipo de solución: **Pagos online**. Producto: **Checkout Pro**.

### 2. Activar las credenciales de producción

1. Dentro de la aplicación, entrá a **Credenciales de producción**.
2. Completá el rubro (ONG / donaciones) y la dirección de la web.
3. Copiá el **Access Token**. Empieza con `APP_USR-`.

> El **Access Token** es secreto: va solo en Vercel. No lo pegues en el código, en el chat ni en un mail. No confundir con la *Public Key*, que no sirve para esto.

### 3. Cargar las variables en Vercel

En Vercel, dentro del proyecto: **Settings → Environment Variables**. Cargá estas variables para *Production*:

| Variable | ¿Obligatoria? | Ejemplo | Para qué |
| --- | --- | --- | --- |
| `MP_ACCESS_TOKEN` | Sí | `APP_USR-…` | Crear pagos y leer lo recaudado |
| `NEXT_PUBLIC_SITE_URL` | Sí | `https://fundacion.vercel.app` | Volver de Mercado Pago a `/gracias` (sin barra final) |
| `CAMPAIGN_START` | Recomendada | `2026-01-01` | Desde qué día suma el contador (hora argentina) |
| `CAMPAIGN_GOAL` | Recomendada | `20000000` | Meta en pesos, sin puntos |
| `MP_WEBHOOK_SECRET` | Sí (paso 5) | — | Validar los avisos de pago |
| `MP_SOLO_WEB` | No | `true` | Sumar solo las donaciones hechas desde la web |
| `OFFLINE_TOTAL` / `OFFLINE_COUNT` | No | `350000` / `12` | Sumar donaciones recibidas por otros medios |
| `MP_PLANES_MENSUALES` | No | `5000=https://…,10000=https://…` | Usar planes mensuales creados a mano |
| `MP_LINK_DE_PAGO` | No | `https://mpago.la/…` | Respaldo si no hay token (ver abajo) |

### 4. Volver a publicar

En Vercel, entrá a **Deployments**, abrí el último y tocá **⋯ → Redeploy**. Las variables nuevas recién se aplican después de publicar de nuevo.

### 5. Configurar los avisos de pago (webhook)

1. En la aplicación de Mercado Pago, entrá a **Webhooks → Configurar notificaciones → Modo productivo**.
2. URL: `https://TU-DOMINIO/api/webhooks/mercadopago`. La URL exacta figura en `/estado`.
3. Eventos: **Pagos** y **Planes y suscripciones**.
4. Guardá y copiá la **clave secreta** a `MP_WEBHOOK_SECRET` en Vercel.
5. Publicá de nuevo (paso 4).
6. Si querés, probá con **Simular notificación**: tiene que responder `200`.

### 6. Verificar y probar

1. Abrí `/estado`: todos los puntos tienen que decir **Listo** y arriba tiene que aparecer **“Lista para cobrar”**.
2. Hacé una donación chica, por ejemplo $ 500, desde **otra** cuenta: Mercado Pago no deja pagarse a uno mismo.
3. Mirá cómo sube el contador.
4. Si querés, devolvé esa donación desde la actividad de Mercado Pago: el contador descuenta los reembolsos.

---

## Probar sin cobrar de verdad (opcional)

1. En la aplicación, entrá a **Cuentas de prueba** y creá un vendedor y un comprador.
2. Usá las credenciales del vendedor de prueba en `MP_ACCESS_TOKEN`.
3. Pagá con el comprador de prueba y las tarjetas de prueba de la documentación de Mercado Pago.

En este modo, `/estado` muestra **“Conectada en modo prueba”**. Para cobrar, reemplazá el token por el de producción.

## Sin desarrollador: solo link de pago

Si todavía no se pueden activar las credenciales:

1. Creá un **link de pago** desde la app de Mercado Pago.
2. Cargalo en `MP_LINK_DE_PAGO`.

El botón **Donar** abre ese link. **Limitación:** sin `MP_ACCESS_TOKEN` el contador no puede leer la cuenta y sigue mostrando datos de ejemplo.

## Preguntas frecuentes

**¿Se puede conectar el CBU del banco?**
No. Los bancos no ofrecen una forma de que una web lea un CBU. El contador lee la **cuenta de Mercado Pago** (su CVU). Lo que llegue a otros bancos se suma a mano con `OFFLINE_TOTAL` y `OFFLINE_COUNT`.

**¿Qué suma exactamente el contador?**
Todos los cobros **aprobados** en pesos de la cuenta desde `CAMPAIGN_START`, menos los reembolsos. Si la cuenta también recibe otros cobros (ventas, eventos), activá `MP_SOLO_WEB=true` para sumar solo lo donado desde la web (donaciones y padrinos).

**¿Cómo veo a quién apadrinaron y cómo repartieron la plata?**
En la actividad de Mercado Pago, abrí el cobro: cada categoría del combo es un ítem (por ejemplo “Juguetes para Lu · 1 año (30 %) — $ 72.000”). La referencia externa empieza con `pad-` y el nombre del perfil. Los padrinos también suman al contador.

**¿Por qué no puedo apadrinar desde la web?**
Mientras los perfiles sean de ejemplo (`ejemplo: true` en `content/padrinos.ts`), la web no cobra padrinazgos y ofrece WhatsApp. `/estado` lo avisa.

**¿Muestra el monto bruto o neto?**
Bruto: lo que donó cada persona. Mercado Pago descuenta su comisión al acreditar.

**¿Y los datos de las tarjetas?**
Los procesa Mercado Pago. La web y la fundación nunca los ven ni los guardan.

**Cambié una variable y no pasa nada.**
Falta publicar de nuevo en Vercel (paso 4).
