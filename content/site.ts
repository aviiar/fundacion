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
    { label: "Empresas", href: "/#empresas" },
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
      "Fundación Sonrisas del Corazón nació del *amor* y de la decisión de transformar el dolor en una oportunidad para *acompañar* a otros.",
    paragraphs: [
      "Desde hace 16 años trabajamos para llevar alegría, contención y experiencias significativas a niños y niñas que atraviesan tratamientos oncológicos y a sus familias.",
      "Creemos que la infancia merece seguir teniendo lugar para el juego, los sueños, las celebraciones y los momentos felices, incluso en las circunstancias más difíciles.",
      "A lo largo de nuestra trayectoria desarrollamos iniciativas propias que representan nuestra identidad y nuestra manera de entender el acompañamiento, como los Festejos de Últimas Quimios y las Caravanas Doradas.",
    ],
    next: "Hoy queremos dar un nuevo paso: consolidar nuestro trabajo, fortalecer nuestra estructura y construir alianzas empresariales que nos permitan sostener y ampliar esta misión.",
  },

  mission: [
    "Un tratamiento oncológico infantil atraviesa la vida de un niño y de toda su familia. Es un camino que puede estar marcado por la incertidumbre, el cansancio, los cambios cotidianos y momentos de enorme exigencia emocional.",
    "Crear espacios para jugar, celebrar, compartir y disfrutar no significa desconocer las dificultades, sino ofrecer experiencias que permitan a los niños seguir conectados con su infancia y a las familias encontrar momentos de encuentro y alivio emocional.",
    "Por eso, cada festejo y cada sueño cumplido son oportunidades para celebrar la vida cotidiana, reconocer el esfuerzo y recordar que, aun durante un tratamiento, también hay lugar para la alegría, la esperanza y los proyectos.",
  ],

  unique: [
    {
      id: "ultimas-quimios",
      title: "Festejos de Últimas Quimios",
      kicker: "Cada etapa superada merece celebrarse.",
      paragraphs: [
        "Si bien la última quimioterapia no siempre representa el fin del tratamiento, sí marca el cierre de una etapa llena de esfuerzo, valentía y perseverancia, y creemos que merece ser celebrada.",
        "Cada festejo es único y personalizado: cada niño elige la temática de sus sueños, y organizamos una celebración con disfraces, regalos y un toque de campana especialmente preparado para él.",
        "Además, el niño elige regalos para repartir junto a nosotros entre los demás chicos que continúan internados, transformando su celebración en una oportunidad para compartir alegría y esperanza.",
      ],
    },
    {
      id: "caravanas-doradas",
      title: "Caravanas Doradas",
      kicker: "El dorado recorre las calles y despierta conciencia.",
      paragraphs: [
        "Las caravanas salen al encuentro de la comunidad para acompañar a los niños, visibilizar sus historias y acercar esta realidad a personas que quizás nunca habían tenido contacto directo con ella.",
        "Ese encuentro espontáneo genera una huella que trasciende a quienes participan de la caravana. Despierta sensibilidad, invita a reflexionar y promueve una mirada más humana sobre la infancia, la enfermedad y el valor de la vida.",
        "Las Caravanas Doradas convierten las calles en espacios de encuentro y sensibilización, donde cada gesto puede abrir una oportunidad para comprender, valorar y comprometerse.",
      ],
    },
  ],
  uniqueClosing:
    "Dos iniciativas, una misma convicción: acompañar a los niños y sus familias, celebrar cada logro y generar una sociedad más sensible y comprometida con la infancia.",

  more: [
    "Cumplimos sueños y experiencias personalizadas.",
    "Celebraciones de cumpleaños y fechas especiales.",
    "Actividades recreativas y salidas.",
    "Entrega de juguetes, materiales y elementos necesarios para los niños.",
    "Campañas solidarias y articulación con empresas, comercios y colaboradores.",
    "Acciones destinadas a promover el encuentro, la alegría y el acompañamiento de las familias.",
  ],
  moreClosing:
    "Cada iniciativa requiere planificación, coordinación, recursos materiales y económicos, y un equipo humano comprometido con hacerla realidad.",

  impact: [
    "Nuestro trabajo busca generar experiencias positivas para los niños y sus familias, reconocer momentos importantes durante los tratamientos, fortalecer los vínculos y promover una comunidad más consciente y solidaria.",
    "El impacto de las Caravanas Doradas, además, se extiende a las personas que las encuentran en su recorrido. Cada saludo, cada emoción y cada reflexión son parte de una experiencia que permite visibilizar el cáncer infantil y despertar conciencia social.",
  ],
  impactNext:
    "Queremos seguir ampliando ese impacto y, al mismo tiempo, fortalecer nuestra capacidad de trabajo para llegar a más familias.",

  campaign: {
    name: "Campaña 2026",
    goal: 20_000_000,
    currency: "ARS",
  },

  donate: {
    title: "Transformá tu aporte en *sonrisas*.",
    text: "Doná en segundos con Mercado Pago: tarjeta de crédito, débito, dinero en cuenta o efectivo. Recibís el comprobante por email.",
    impact: "Tu aporte sostiene festejos, caravanas y sueños cumplidos para chicos en tratamiento.",
    amounts: [5_000, 10_000, 25_000, 50_000],
    defaultIndex: 1,
    min: 500,
    max: 5_000_000,
  },

  /** Datos para transferencias. Completar cuando la fundación los confirme. */
  transfer: null as null | { holder: string; cuit: string; bank: string; cbu: string; alias: string },

  alliance: {
    why: [
      "Para continuar con nuestra misión y ampliar nuestro alcance, necesitamos construir un modelo de sostenibilidad económica que nos permita planificar a largo plazo.",
      "Hasta ahora, gran parte de nuestro trabajo depende de colaboraciones puntuales, donaciones y del enorme esfuerzo de las personas que sostienen las iniciativas.",
      "Queremos avanzar hacia una estructura más sólida, que nos permita garantizar la continuidad de los proyectos, responder a nuevas necesidades y desarrollar propuestas con mayor alcance.",
      "Por eso, buscamos sponsors y empresas aliadas que quieran comprometerse con Sonrisas del Corazón mediante aportes económicos y alianzas sostenidas en el tiempo.",
      "No buscamos únicamente conseguir recursos para una acción aislada. Queremos construir relaciones de largo plazo con empresas que compartan nuestra visión y comprendan que el impacto social también necesita planificación, continuidad y recursos.",
    ],
    team: [
      "Detrás de cada festejo, cada caravana y cada sueño cumplido hay horas de trabajo que no siempre se ven: reuniones, gestiones, organización, búsqueda de colaboradores, coordinación, preparación de materiales y seguimiento de cada iniciativa.",
      "Sostener una fundación requiere tiempo, dedicación y una tarea constante que va mucho más allá de los momentos visibles.",
      "Para seguir creciendo, necesitamos fortalecer nuestro equipo y construir una estructura que nos permita dedicarnos profesionalmente y a tiempo completo a la misión de Sonrisas del Corazón.",
      "Esto implica contar con recursos para remunerar el trabajo, cubrir los gastos operativos y desarrollar una organización capaz de planificar, ejecutar y evaluar sus proyectos de manera sostenible.",
      "Creemos que el compromiso social también consiste en reconocer y sostener a las personas que hacen posibles las acciones solidarias.",
      "Invertir en Sonrisas del Corazón es invertir en las experiencias que generamos, en el equipo que las hace realidad y en la continuidad de nuestra misión.",
    ],
    proposal:
      "Proponemos construir una alianza empresarial anual, basada en objetivos compartidos y en un compromiso económico que permita sostener el trabajo de la fundación.",
    belong:
      "Ser parte de Sonrisas del Corazón significa contribuir a una causa concreta y acompañar un proyecto que busca generar experiencias significativas y conciencia social.",
    benefits: [
      "Reconocimiento institucional como empresa aliada o sponsor.",
      "Visibilidad en nuestros canales de comunicación.",
      "Comunicación conjunta de iniciativas y resultados.",
      "Información periódica sobre las actividades realizadas.",
      "Informes de resultados e impacto.",
      "Participación en iniciativas de voluntariado corporativo, cuando resulte apropiado.",
      "Acciones de sensibilización vinculadas con la infancia y la lucha contra el cáncer infantil.",
    ],
  },

  transparency: [
    "Proponemos trabajar con presupuestos, objetivos y una planificación anual que contemple las actividades, los gastos operativos y los recursos humanos necesarios.",
    "Nos comprometemos a documentar la utilización de los fondos y comunicar los avances de acuerdo con las obligaciones institucionales y las condiciones acordadas con cada empresa.",
    "Nuestro objetivo es construir alianzas duraderas, en las que la confianza y la responsabilidad sean tan importantes como el propósito social que nos une.",
  ],

  closing: {
    title: "Construyamos juntos lo que viene",
    text: "Queremos multiplicar los Festejos de Últimas Quimios, llevar las Caravanas Doradas a más lugares y crear nuevas experiencias para los chicos y sus familias.",
    how: "Para lograrlo, buscamos empresas que quieran sumarse a nuestra misión a través de alianzas y un compromiso económico que nos permita seguir creciendo.",
    invite: "Los invitamos a transformar juntos el compromiso en sonrisas, experiencias y sueños cumplidos.",
    sign: "Porque cada sonrisa merece ser acompañada y cada historia, celebrada.",
  },

  faq: [
    {
      q: "¿Es seguro donar desde la web?",
      a: "Sí. El pago lo procesa Mercado Pago: la fundación nunca ve ni guarda los datos de tu tarjeta. Al terminar recibís el comprobante por email.",
    },
    {
      q: "¿Puedo donar todos los meses?",
      a: "Sí. Elegí “Todos los meses” al donar y Mercado Pago debita el monto automáticamente. Podés cancelarlo cuando quieras desde tu cuenta.",
    },
    {
      q: "¿Cómo se actualiza el contador?",
      a: "Está conectado a la cuenta de Mercado Pago de la fundación y suma cada donación aprobada automáticamente.",
    },
    {
      q: "Tengo una empresa, ¿cómo nos sumamos?",
      a: "Escribinos a nuestro correo o por WhatsApp. Proponemos una alianza anual con objetivos compartidos, informes de impacto y visibilidad para tu empresa.",
    },
    {
      q: "¿Necesito un comprobante para mi empresa?",
      a: "Mercado Pago te envía el comprobante del pago. Si necesitás documentación de la fundación, escribinos y te la enviamos.",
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
