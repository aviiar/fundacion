/**
 * PADRINOS: apadrinar a un chico durante un año.
 *
 * Quien dona elige un perfil, un combo anual y cómo se reparte la plata.
 * El reparto viaja en el pago de Mercado Pago (cada categoría es un ítem),
 * así la fundación lo ve en el detalle de cada cobro.
 *
 * ANTES DE PUBLICAR PERFILES REALES:
 *  - Autorización escrita de la madre, el padre o tutor de cada chico.
 *  - Solo apodo, edad y gustos: sin apellido, diagnóstico, hospital ni foto
 *    (Ley 26.061 de protección de niñas, niños y adolescentes; Ley 25.326 de datos personales).
 *  - Cambiar `ejemplo` a false. Mientras sea true, la web no cobra padrinazgos:
 *    ofrece escribir por WhatsApp.
 */

export const padrinos = {
  /** true = perfiles de ejemplo: se muestran marcados y no se puede pagar online. */
  ejemplo: true,

  title: "Padrinos",
  lead: "Elegí a alguien especial y acompañalo durante un año entero. Vos decidís en qué se usa tu aporte.",
  pasos: ["Elegí a quién acompañar.", "Elegí tu combo de un año.", "Repartilo en lo que quieras."],
  cuidado: "Para cuidar a cada chico mostramos solo su apodo, su edad y lo que le gusta, con permiso de su familia.",

  /** Combos anuales. El pago es único y se puede hacer en cuotas con tarjeta. */
  combos: [
    { id: "sonrisa", name: "Sonrisa", amount: 120_000 },
    { id: "abrazo", name: "Abrazo", amount: 240_000 },
    { id: "corazon", name: "Corazón", amount: 480_000 },
  ],
  defaultCombo: 1,
  cuotas: 12,

  /** En qué se puede usar el combo. El reparto va de a 10 %. */
  categorias: [
    { id: "juguetes", label: "Juguetes", detail: "Para jugar en casa y en la internación", color: "amarillo" },
    { id: "remedios", label: "Remedios", detail: "Medicamentos e insumos del tratamiento", color: "azul" },
    { id: "salidas", label: "Salidas", detail: "Paseos y planes en familia", color: "azul-marca" },
    { id: "festejos", label: "Festejos", detail: "Su cumpleaños y su última quimio", color: "rojo" },
  ],
  /** Lo que no se asigna a ninguna categoría: lo decide la fundación con la familia. */
  libre: { id: "libre", label: "Lo que más necesite", detail: "Lo decide la fundación con su familia" },
  repartoInicial: { juguetes: 30, remedios: 30, salidas: 20, festejos: 20 },

  perfiles: [
    { id: "lu", nombre: "Lu", edad: 6, leEncanta: "Pintar con témperas", sueno: "Conocer el mar", color: "amarillo" },
    { id: "benja", nombre: "Benja", edad: 9, leEncanta: "Los dinosaurios", sueno: "Ir a ver a su equipo a la cancha", color: "azul" },
    { id: "mili", nombre: "Mili", edad: 4, leEncanta: "Bailar y disfrazarse", sueno: "Un festejo de princesas", color: "nube" },
    { id: "tomi", nombre: "Tomi", edad: 11, leEncanta: "Los autos de carrera", sueno: "Subirse a un avión", color: "amarillo" },
    { id: "cata", nombre: "Cata", edad: 7, leEncanta: "Los animales", sueno: "Pasar un día en una granja", color: "nube" },
    { id: "santi", nombre: "Santi", edad: 13, leEncanta: "La música y la guitarra", sueno: "Tocar en un escenario", color: "azul" },
  ],
} as const;

export type Perfil = (typeof padrinos.perfiles)[number];
export type Categoria = (typeof padrinos.categorias)[number];
export type CategoriaId = Categoria["id"];
export type Combo = (typeof padrinos.combos)[number];
