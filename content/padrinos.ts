/**
 * PADRINOS: ser padrino o madrina de todos los chicos de la fundación.
 *
 * Quien se suma elige un combo de un año y decide en qué se usa la plata
 * (juguetes, remedios, salidas, festejos). No se apadrina a un chico en
 * particular: el aporte acompaña a todos.
 *
 * El reparto viaja en el pago de Mercado Pago (cada categoría es un ítem),
 * así la fundación lo ve en el detalle de cada cobro.
 */

export const padrinos = {
  title: "Padrinos",
  lead: "Ser padrino es acompañar a todos los chicos. Elegí tu combo y decidí en qué se usa tu aporte.",
  pasos: ["Elegí tu combo de un año.", "Repartilo en lo que quieras.", "Tu aporte llega a todos los chicos."],
  nota: "Lo que elegís viaja con tu pago: así sabemos en qué usar cada peso.",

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
    { id: "juguetes", label: "Juguetes", detail: "Para jugar en casa y en la internación" },
    { id: "remedios", label: "Remedios", detail: "Medicamentos e insumos del tratamiento" },
    { id: "salidas", label: "Salidas", detail: "Paseos y planes en familia" },
    { id: "festejos", label: "Festejos", detail: "Cumpleaños y últimas quimios" },
  ],
  /** Lo que no se asigna a ninguna categoría: lo decide la fundación. */
  libre: { id: "libre", label: "Lo que más se necesite", detail: "Lo decide la fundación" },
  repartoInicial: { juguetes: 30, remedios: 30, salidas: 20, festejos: 20 },
} as const;

export type Categoria = (typeof padrinos.categorias)[number];
export type CategoriaId = Categoria["id"];
export type Combo = (typeof padrinos.combos)[number];
