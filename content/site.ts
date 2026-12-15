/**
 * TODO EL CONTENIDO DE LA WEB VIVE ACÁ.
 *
 * ⚠️  Textos, cifras y datos de este archivo son de EJEMPLO hasta cargar la
 * información real de la fundación. Mientras `draft` sea `true`, la web muestra
 * una etiqueta "Borrador" para que nadie la confunda con datos reales.
 */

export const site = {
  draft: true,

  name: "Fundación",
  wordmark: "fundación",
  tagline: "Hacemos que lo bueno crezca.",
  description:
    "Fundación sin fines de lucro. Acompañamos a chicos, chicas y familias para que la educación, la salud y las oportunidades lleguen a quienes más las necesitan.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://fundacion.vercel.app",
  city: "Buenos Aires, Argentina",
  founded: 2014,

  nav: [
    { label: "Nosotros", href: "/#nosotros" },
    { label: "Programas", href: "/#programas" },
    { label: "Impacto", href: "/#impacto" },
    { label: "Transparencia", href: "/#transparencia" },
  ],

  hero: {
    eyebrow: "Fundación · Desde 2014",
    lead:
      "Trabajamos codo a codo con comunidades de todo el país para que nadie quede afuera por el lugar donde nació. Cada aporte, por chico que sea, se convierte en algo concreto.",
    values: ["Educación", "Salud", "Comunidad", "Oportunidades", "Cuidado", "Futuro"],
  },

  manifesto:
    "Creemos que el lugar donde nacés no debería decidir hasta dónde llegás. Por eso estamos en el territorio todos los días, escuchando primero y actuando después, para que la *educación*, la *salud* y las *oportunidades* lleguen a cada chico, cada chica y cada familia. No hacemos caridad: construimos *comunidad*.",

  campaign: {
    name: "Campaña 2026",
    goal: 20_000_000,
    currency: "ARS",
    description: "Meta anual para sostener los cuatro programas durante 2026.",
  },

  programs: [
    {
      n: "01",
      title: "Educación",
      text: "Apoyo escolar, becas y bibliotecas comunitarias para que ningún chico abandone la escuela.",
      metric: "1.200 chicos acompañados",
    },
    {
      n: "02",
      title: "Salud",
      text: "Operativos de salud, controles pediátricos y talleres de nutrición en barrios sin acceso.",
      metric: "38 operativos al año",
    },
    {
      n: "03",
      title: "Comunidad",
      text: "Espacios de encuentro, comedores y redes de voluntariado gestionados con las propias familias.",
      metric: "14 espacios activos",
    },
    {
      n: "04",
      title: "Oportunidades",
      text: "Formación en oficios y primer empleo para jóvenes de 16 a 24 años.",
      metric: "320 jóvenes formados",
    },
  ],

  stats: [
    { value: "12", label: "años de trabajo" },
    { value: "9", label: "provincias" },
    { value: "+4.500", label: "personas alcanzadas" },
    { value: "260", label: "voluntarios" },
  ],

  donate: {
    title: "Tu aporte se convierte en algo *concreto*.",
    text: "Elegí un monto y donás en segundos con Mercado Pago: tarjeta de crédito, débito, dinero en cuenta o efectivo. Recibís el comprobante por email.",
    amounts: [
      { value: 5_000, impact: "Una merienda completa para 10 chicos." },
      { value: 10_000, impact: "Útiles escolares para 2 chicos durante todo el año." },
      { value: 25_000, impact: "Un control pediátrico completo para 5 familias." },
      { value: 50_000, impact: "Un mes de taller de oficios para un joven." },
    ],
    defaultIndex: 1,
    min: 500,
    max: 5_000_000,
  },

  transfer: {
    holder: "Fundación (razón social)",
    cuit: "30-00000000-0",
    bank: "Mercado Pago",
    cbu: "0000003100000000000000",
    alias: "FUNDACION.DONA",
  },

  quote: {
    text: "Llegaron cuando nadie venía. Hoy mi hija lee, escribe y quiere ser *maestra*.",
    author: "Marta",
    role: "Mamá, participa del programa de Educación",
  },

  transparency: {
    title: "Cada peso, a la *vista*.",
    text: "Publicamos nuestros balances auditados todos los años. Así se distribuye cada $100 que recibimos:",
    split: [
      { label: "Programas en territorio", value: 82, color: "var(--color-verde)" },
      { label: "Operación y equipo", value: 12, color: "var(--color-salvia)" },
      { label: "Fondo de emergencias", value: 6, color: "var(--color-lima)" },
    ],
    reportUrl: "#",
  },

  faq: [
    {
      q: "¿Es seguro donar desde la web?",
      a: "Sí. El pago lo procesa Mercado Pago: nosotros nunca vemos ni guardamos los datos de tu tarjeta. Al terminar recibís el comprobante por email.",
    },
    {
      q: "¿Mi donación es deducible de Ganancias?",
      a: "Si la fundación cuenta con exención vigente ante ARCA, las donaciones son deducibles dentro de los límites que fija la ley. Escribinos y te enviamos el certificado.",
    },
    {
      q: "¿Puedo donar todos los meses?",
      a: "Sí. Elegí “Mensual” al donar y Mercado Pago debita el monto automáticamente. Podés cancelarlo cuando quieras desde tu cuenta.",
    },
    {
      q: "¿Cómo se actualiza el contador?",
      a: "El contador está conectado a la cuenta de la fundación en Mercado Pago y suma cada donación aprobada en tiempo real. Las transferencias desde otros bancos se suman al conciliarlas.",
    },
    {
      q: "¿Puedo sumarme como voluntario?",
      a: "¡Claro! Escribinos a nuestro email contándonos un poco de vos y te contactamos con la próxima convocatoria.",
    },
  ],

  contact: {
    email: "hola@fundacion.org",
    phone: "+54 9 11 0000-0000",
    address: "Buenos Aires, Argentina",
  },

  social: [
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "LinkedIn", href: "https://linkedin.com/" },
    { label: "YouTube", href: "https://youtube.com/" },
  ],

  legal: {
    legalName: "Fundación (razón social)",
    cuit: "30-00000000-0",
    registry: "Personería Jurídica IGJ N.º 0000",
  },
} as const;

export type Site = typeof site;
