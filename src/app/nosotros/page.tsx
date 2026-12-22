import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DeVeinteACientoVeinte from '@/components/mesa/DeVeinteACientoVeinte';
import { Limon, Manzana, Plato } from '@/components/mesa/Vajilla';

export const metadata: Metadata = {
  title: 'Nuestra historia',
  description: 'Conoce la historia de Restaurante Marqués: casi cuatro décadas en Madrid, dos generaciones en la cocina y una filosofía construida sobre el respeto al producto y la hospitalidad genuina.',
  openGraph: {
    title: 'Nuestra historia · Restaurante Marqués',
    description: 'Desde 1987 en el corazón de Madrid. Conoce a la familia Marqués y su forma de entender la cocina.',
    url: '/nosotros',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Restaurante Marqués' }],
  },
};

const HITOS = [
  { anio: '1987', texto: 'Alejandro Marqués abre una taberna de 20 cubiertos en Malasaña con una carta de 8 platos.' },
  { anio: '1998', texto: 'Traslado al local actual en Gran Vía. Reforma del espacio y apertura de la bodega privada.' },
  { anio: '2008', texto: 'Diego Marqués, segunda generación, se incorpora a la cocina tras formarse en Lyon y San Sebastián.' },
  { anio: '2015', texto: 'Primera distinción Bib Gourmand Michelin. La carta de temporada se convierte en seña de identidad.' },
  { anio: '2019', texto: 'Apertura de la terraza interior y la sala privada para eventos. 120 comensales y lista de espera.' },
  { anio: '2024', texto: 'Nuevo proyecto digital y carta renovada. Sigue siendo un restaurante familiar, como el primer día.' },
];

const PRINCIPIOS = [
  { titulo: 'Respeto al producto', texto: 'Elegimos cada ingrediente a diario en los mercados de Madrid, con productores locales y de temporada. La mejor cocina empieza antes de encender los fogones.' },
  { titulo: 'La técnica, al servicio del sabor', texto: 'La técnica existe para realzar el producto, nunca para ocultarlo. Sencillez elaborada, con años de oficio detrás.' },
  { titulo: 'Hospitalidad de verdad', texto: 'Un restaurante es un lugar donde la gente se siente bien. Cuidamos cada detalle, desde la primera copa hasta los postres.' },
];

const ESPACIOS = [
  { nombre: 'El salón', dato: '120', unidad: 'comensales', texto: 'Techos altos, lámparas de cristal soplado y madera de nogal.' },
  { nombre: 'La bodega', dato: '18', unidad: 'personas', texto: 'Sala privada para grupos y celebraciones, con acceso directo a la cava de vinos.' },
  { nombre: 'La terraza', dato: 'Mar–oct', unidad: 'climatizada', texto: 'Terraza interior con entrada propia desde la calle.' },
];

export default function NosotrosPage() {
  return (
    <>
      {/* ── Cabecera ── */}
      <header className="relative overflow-hidden bg-rosa pt-28 sm:pt-32">
        <div className="margen mx-auto max-w-[1416px]">
          <div className="grid items-end gap-x-14 gap-y-8 lg:grid-cols-[1.25fr_1fr]">
            <div className="lg:pb-16">
              <h1 className="cartel cartel-xl !text-[clamp(64px,11.4vw,180px)] text-tomate">Una familia, una mesa</h1>
              <p className="mt-7 max-w-[30em] text-[19px]">
                Casi cuatro décadas dando de comer a Madrid con las mismas ganas y los mismos valores
                con los que empezamos.
              </p>
            </div>
            <div className="relative">
              <div className="relative aspect-[7/8] max-h-[78vh] w-full overflow-hidden rounded-t-full">
                <Image src="/interior.webp" alt="Dos personas conversan junto a la barra de Marqués" fill priority sizes="(min-width:1024px) 42vw, 100vw" className="object-cover object-[60%_0%]" />
              </div>
              <Manzana sombra className="absolute -left-6 bottom-6 w-28 sm:-left-14 sm:w-40" />
            </div>
          </div>
        </div>
      </header>

      {/* ── De 20 a 120 ── */}
      <section className="margen bg-botella py-20 text-white sm:py-28">
        <div className="mx-auto max-w-sala">
          <div className="mb-14 grid gap-x-16 gap-y-8 lg:grid-cols-[1.1fr_1fr]">
            <h2 className="cartel cartel-lg">De veinte sillas a ciento veinte</h2>
            <div className="space-y-5 lg:pt-2">
              <p>
                En 1987, Alejandro Marqués abrió una pequeña taberna en Malasaña con veinte sillas, una
                carta de ocho platos y la convicción de que la cocina honesta siempre tiene cabida en Madrid.
              </p>
              <p>
                Once años después, el local de Gran Vía pasó a ser nuestro hogar. Hoy somos dos generaciones
                en la cocina: Diego Marqués, formado en Lyon y San Sebastián, aporta técnica y viaje sin
                olvidar las raíces.
              </p>
            </div>
          </div>
          <DeVeinteACientoVeinte />
        </div>
      </section>

      {/* ── Años ── */}
      <section className="margen bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-sala">
          <h2 className="sr-only">Año a año</h2>
          <ol>
            {HITOS.map(h => (
              <li key={h.anio} className="group grid items-center gap-x-12 gap-y-2 border-b-2 border-linea py-5 last:border-0 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] sm:py-6">
                <span className="cartel cartel-lg text-tomate transition-[font-stretch] duration-700 ease-[cubic-bezier(.2,.9,.2,1)] group-hover:[font-stretch:112%]">{h.anio}</span>
                <p className="max-w-[32em] text-[19px]">{h.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Principios ── */}
      <section className="margen relative overflow-hidden bg-manzana py-20 sm:py-28">
        <div className="mx-auto max-w-sala">
          <h2 className="cartel cartel-lg max-w-[8em]">Cocinamos para emocionar, no para impresionar</h2>
          <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-12">
            {PRINCIPIOS.map(p => (
              <div key={p.titulo} className="border-t-[6px] border-tinta pt-5">
                <h3 className="cartel cartel-sm">{p.titulo}</h3>
                <p className="mt-4">{p.texto}</p>
              </div>
            ))}
          </div>
        </div>
        <Limon className="absolute -right-10 -top-10 hidden w-[24vw] max-w-[360px] md:block" />
      </section>

      {/* ── El espacio ── */}
      <section className="grid bg-tinta text-white lg:grid-cols-2">
        <div className="relative aspect-[9/10] overflow-hidden lg:aspect-auto lg:min-h-[820px]">
          <Image src="/hero.webp" alt="El salón de Marqués, con lámparas de cristal y banquetas verdes" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover object-top" />
        </div>
        <div className="margen flex flex-col justify-center py-16 lg:!px-14">
          <h2 className="cartel cartel-md">Un sitio para quedarse</h2>
          <dl className="mt-8">
            {ESPACIOS.map(e => (
              <div key={e.nombre} className="grid grid-cols-[minmax(0,.85fr)_minmax(0,1fr)] items-center gap-6 border-t-2 border-white/20 py-6">
                <dd>
                  <span className="cartel block text-[clamp(44px,5vw,76px)] text-manzana">{e.dato}</span>
                  <span className="font-bold">{e.unidad}</span>
                </dd>
                <dt>
                  <span className="cartel block text-[28px]">{e.nombre}</span>
                  <span className="mt-2 block text-white/85">{e.texto}</span>
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── Cita y cierre ── */}
      <section className="margen relative overflow-hidden bg-tomate py-24 text-white sm:py-32">
        <Plato id="carnes" uid="cierre" className="scroll-rodar absolute -bottom-[9%] -right-[24%] w-[72%] max-w-[640px] sm:-right-[8%] lg:-bottom-[24%] lg:w-[44%]" />
        <div className="relative mx-auto max-w-sala">
          <blockquote className="max-w-[820px]">
            <p className="cartel cartel-lg">«Cocinar bien es dar lo mejor de uno mismo en cada plato. No hay otra fórmula»</p>
            <footer className="mt-6 font-bold">Alejandro Marqués, fundador</footer>
          </blockquote>
          <div className="mt-10 flex flex-wrap gap-3 pb-[34vw] sm:pb-0">
            <Link href="/reservations" className="btn btn-manzana">Reservar mesa</Link>
            <Link href="/carta" className="btn btn-blanco">Ver la carta</Link>
          </div>
        </div>
      </section>
    </>
  );
}
