/**
 * TODO EL CONTENIDO DE LA WEB VIVE ACÁ.
 * Fuente: presentación institucional de Fundación Sonrisas del Corazón.
 *
 * Pendiente de completar por la fundación:
 *  - transfer: CBU / CVU y alias para transferencias (mientras sea null, no se muestra).
 */

export const site = {
  name: "Sonrisas del Corazón",
  legalName: "Fundación Sonrisas del Corazón",
  tagline: "Transformamos momentos difíciles en recuerdos que acompañan toda la vida.",
  description:
    "Fundación Sonrisas del Corazón: hace 16 años llevamos alegría, contención y experiencias significativas a niños y niñas que atraviesan tratamientos oncológicos y a sus familias.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://fundacion.vercel.app",
  years: 16,

  nav: [
    { label: "Quiénes somos", href: "/#nosotros" },
    { label: "Qué hacemos", href: "/#que-hacemos" },
    { label: "Impacto", href: "/#impacto" },
    {
      label: "¿Querés ser parte?",
      href: "/#padrinos",
      children: [
        { id: "donar", label: "Doná", href: "/#donar", detail: "Una vez o todos los meses, para todos los chicos." },
        { id: "padrinos", label: "Sé padrino", href: "/#padrinos", detail: "Un combo de un año y vos elegís en qué se usa." },
        { id: "empresas", label: "Empresas", href: "/empresas", detail: "Alianzas anuales con objetivos compartidos." },
        { id: "preguntas", label: "Preguntas frecuentes", href: "/preguntas", detail: "Todo lo que necesitás saber antes de sumarte." },
      ],
    },
    { label: "Contacto", href: "/#contacto" },
  ],

  hero: {
    eyebrow: "Fundación · Hace 16 años acompañando",
    lead:
      "Acompañamos a niños y niñas que atraviesan tratamientos oncológicos y a sus familias con alegría, contención y experiencias que se recuerdan toda la vida.",
    marquee: [
      "Festejos de Últimas Quimios",
      "Caravanas Doradas",
      "Sueños cumplidos",
      "Cumpleaños",
      "Salidas",
      "Juguetes",
      "Familias",
    ],
  },

  about: {
    intro:
      "Nacimos del *amor* y de la decisión de transformar el dolor en una oportunidad para *acompañar* a otros.",
    summary:
      "Llevamos alegría, contención y experiencias significativas a niños y niñas que atraviesan tratamientos oncológicos y a sus familias.",
    mission:
      "Creamos espacios para jugar, celebrar y compartir, para que los chicos sigan conectados con su infancia y las familias encuentren momentos de encuentro y alivio.",
    missionClose: "Aun durante un tratamiento, también hay lugar para la alegría, la esperanza y los proyectos.",
  },

  unique: [
    {
      id: "ultimas-quimios",
      title: "Festejos de Últimas Quimios",
      kicker: "Cada etapa superada merece celebrarse.",
      summary:
        "Cada chico elige la temática de sus sueños y armamos su festejo con disfraces, regalos y un toque de campana. Y elige regalos para repartir entre los que siguen internados.",
    },
    {
      id: "caravanas-doradas",
      title: "Caravanas Doradas",
      kicker: "El dorado recorre las calles y despierta conciencia.",
      summary:
        "Salimos al encuentro de la comunidad para acompañar a los chicos, visibilizar sus historias y promover una mirada más humana sobre la infancia y la enfermedad.",
    },
  ],

  more: [
    "Sueños cumplidos",
    "Cumpleaños y fechas especiales",
    "Salidas y actividades recreativas",
    "Juguetes y materiales",
    "Campañas solidarias",
    "Encuentros con las familias",
  ],

  impact:
    "Generamos experiencias positivas para los chicos y sus familias, fortalecemos vínculos y visibilizamos el cáncer infantil para despertar conciencia social.",

  campaign: {
    name: "Campaña 2026",
    goal: 20_000_000,
    currency: "ARS",
  },

  donate: {
    title: "Transformá tu aporte en *sonrisas*.",
    text: "Doná en segundos con Mercado Pago: tarjeta, dinero en cuenta o efectivo.",
    impact: "Tu aporte sostiene festejos, caravanas y sueños cumplidos para chicos en tratamiento.",
    amounts: [5_000, 10_000, 25_000, 50_000],
    defaultIndex: 1,
    min: 500,
    max: 5_000_000,
  },

  /** Datos para transferencias. Completar cuando la fundación los confirme. */
  transfer: null as null | { holder: string; cuit: string; bank: string; cbu: string; alias: string },

  alliance: {
    title: "Alianzas empresariales",
    why:
      "Buscamos empresas que se comprometan con aportes económicos y alianzas sostenidas en el tiempo. No para una acción aislada: para dar continuidad a los proyectos y llegar a más familias.",
    team: "Sostener al equipo es sostener la misión.",
    proposal:
      "Proponemos una alianza anual, con objetivos compartidos y un compromiso económico que sostenga el trabajo de la fundación.",
    benefits: [
      "Reconocimiento como empresa aliada o sponsor",
      "Visibilidad en nuestros canales",
      "Comunicación conjunta de iniciativas y resultados",
      "Informes periódicos de actividades e impacto",
      "Voluntariado corporativo, cuando resulte apropiado",
      "Acciones de sensibilización sobre cáncer infantil",
    ],
  },

  transparency: [
    "Presupuesto, objetivos y planificación anual",
    "Uso de los fondos documentado",
    "Avances comunicados a cada empresa",
  ],

  closing: {
    sign: "Porque cada sonrisa merece ser acompañada y cada historia, celebrada.",
  },

  faq: [
    {
      q: "¿Es seguro donar desde la web?",
      a: "Sí. El pago lo procesa Mercado Pago: la fundación nunca ve los datos de tu tarjeta. Recibís el comprobante por email.",
    },
    {
      q: "¿Puedo donar todos los meses?",
      a: "Sí. Elegí “Todos los meses” y Mercado Pago debita el monto automáticamente. Lo cancelás cuando quieras.",
    },
    {
      q: "¿Cómo funciona ser padrino o madrina?",
      a: "Elegís un combo de un año y en qué se usa: juguetes, remedios, salidas o festejos. Tu aporte acompaña a todos los chicos. Lo pagás una vez, en hasta 12 cuotas con tarjeta.",
    },
    {
      q: "¿Cómo se actualiza el contador?",
      a: "Está conectado a la cuenta de Mercado Pago de la fundación y suma solo cada donación aprobada.",
    },
    {
      q: "Tengo una empresa, ¿cómo nos sumamos?",
      a: "Escribinos por correo o WhatsApp. Proponemos una alianza anual con objetivos compartidos e informes de impacto.",
    },
    {
      q: "¿Necesito un comprobante para mi empresa?",
      a: "Mercado Pago te envía el comprobante. Si necesitás documentación de la fundación, escribinos.",
    },
  ],

  contact: {
    email: "sonrisasdelcorazonfundacion@gmail.com",
    phone: "+54 9 11 5969-9346",
    whatsapp: "5491159699346",
    instagram: "sonrisasdelcorazonfundacion",
    responsible: "María Gimena Gómez Renauld",
  },

  legal: {
    cuit: "30-71648972-4",
  },
} as const;

export type Site = typeof site;
