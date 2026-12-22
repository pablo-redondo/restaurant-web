import type { PlatoId } from '@/components/mesa/Vajilla';

/** La carta es dato, no maquetación: la usan la portada y /carta. */

export interface PlatoCarta {
  nombre: string;
  desc: string;
  precio: number;
  tag?: 'Clásico' | 'Firma' | 'Vegetal' | 'Temporada';
}

export interface SeccionCarta {
  id: PlatoId;
  lema: string;
  titulo: string;
  platos: PlatoCarta[];
}

export const CARTA: SeccionCarta[] = [
  {
    id: 'entrantes', lema: 'Para empezar', titulo: 'Entrantes',
    platos: [
      { nombre: 'Croquetas de ibérico y trufa',  desc: 'Bechamel artesana, jamón ibérico D.O., trufa negra de Teruel · 6 uds.', precio: 12, tag: 'Clásico' },
      { nombre: 'Tartar de atún rojo',            desc: 'Atún rojo de almadraba, aguacate, soja, sésamo tostado y yema curada.', precio: 18 },
      { nombre: 'Alcachofas a la brasa',          desc: 'Alcachofas de temporada, alioli de limón ahumado y escamas de sal Maldon.', precio: 14, tag: 'Vegetal' },
      { nombre: 'Burrata con tomate de mercado',  desc: 'Burrata fresca, tomate corazón de buey, albahaca y aceite virgen extra.', precio: 16 },
      { nombre: 'Carpaccio de wagyu',             desc: 'Lomo de wagyu madurado, parmesano 24 meses, rúcula silvestre y trufa.', precio: 22, tag: 'Firma' },
      { nombre: 'Vieiras a la plancha',           desc: 'Vieiras gallegas, puré de coliflor ahumada, caviar Osetra y cebollino.', precio: 26 },
    ],
  },
  {
    id: 'pescados', lema: 'Del mar', titulo: 'Pescados',
    platos: [
      { nombre: 'Rodaballo salvaje a la plancha', desc: 'Rodaballo del Cantábrico, mantequilla de alcaparras y papas a lo pobre.', precio: 38 },
      { nombre: 'Lubina al horno con hinojo',     desc: 'Lubina salvaje, hinojo braseado, limón confitado y aceite de eneldo.', precio: 34, tag: 'Temporada' },
      { nombre: 'Bacalao confitado al pil pil',   desc: 'Lomo de bacalao, pil pil tradicional, pimientos del piquillo y pan cristal.', precio: 28, tag: 'Clásico' },
      { nombre: 'Merluza de pincho a la vasca',   desc: 'Merluza del Cantábrico, salsa verde, almejas y espárragos trigueros.', precio: 32 },
    ],
  },
  {
    id: 'carnes', lema: 'De la tierra', titulo: 'Carnes',
    platos: [
      { nombre: 'Chuletón madurado 45 días',      desc: 'Buey de Galicia, 800 g, maduración propia. Patatas al horno y pimientos asados.', precio: 58, tag: 'Firma' },
      { nombre: 'Solomillo de ternera gallega',   desc: 'Solomillo al punto, salsa de vino tinto Ribera, cebollitas glaseadas y trufa.', precio: 42 },
      { nombre: 'Pichón asado al horno',          desc: 'Pichón de Bresse, salsa de frutos del bosque, foie mi-cuit y brioche.', precio: 36, tag: 'Temporada' },
      { nombre: 'Carrilleras ibéricas estofadas', desc: 'Mejillas de cerdo ibérico 8 horas, puré trufado y cebolla caramelizada.', precio: 28 },
      { nombre: 'Cochinillo confitado',           desc: 'Cochinillo segoviano, piel crujiente, manzana al calvados y reducción de jugo.', precio: 32 },
      { nombre: 'Cordero lechal asado',           desc: 'Cordero de leche churro, romero fresco, ajos confitados y patata panadera.', precio: 34 },
    ],
  },
  {
    id: 'postres', lema: 'El final perfecto', titulo: 'Postres',
    platos: [
      { nombre: 'Tarta de queso al horno',    desc: 'Estilo vasco, compota de frambuesa y galleta de almendra.', precio: 10, tag: 'Clásico' },
      { nombre: 'Coulant de chocolate negro', desc: 'Valrhona 72 %, corazón fundente, helado de vainilla de Madagascar.', precio: 11, tag: 'Firma' },
      { nombre: 'Crema catalana',             desc: 'Receta tradicional, caramelo artesano y lavanda de la Sierra de Guadarrama.', precio: 9 },
      { nombre: 'Sorbete de limón al cava',   desc: 'Limón de Murcia, cava Brut Nature y menta fresca.', precio: 8 },
      { nombre: 'Selección de quesos',        desc: 'Tabla de 5 quesos españoles con membrillo, nueces y miel de romero.', precio: 16 },
      { nombre: 'Milhojas de crema pastelera', desc: 'Hojaldre crujiente, crema pastelera de vainilla y azúcar glas.', precio: 9 },
    ],
  },
];

/** Los platos que se ven ilustrados en la portada, en orden de servicio. */
export const PLATOS_PORTADA: { id: PlatoId; nombre: string; precio: number }[] = [
  { id: 'pescados',  nombre: 'Lubina al horno con hinojo' },
  { id: 'carnes',    nombre: 'Chuletón madurado 45 días' },
  { id: 'postres',   nombre: 'Tarta de queso al horno' },
  { id: 'entrantes', nombre: 'Alcachofas a la brasa' },
].map(({ id, nombre }) => {
  const plato = CARTA.find(s => s.id === id)?.platos.find(p => p.nombre === nombre);
  if (!plato) throw new Error(`«${nombre}» no está en la carta`);
  return { id: id as PlatoId, nombre, precio: plato.precio };
});
