import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import AnimateIn from '@/components/AnimateIn';
import CabeceraFoto from '@/components/CabeceraFoto';

export const metadata: Metadata = {
  title: 'Nuestra historia',
  description: 'Conoce la historia de Restaurante Marqués: casi cuatro décadas en Madrid, dos generaciones en la cocina y una filosofía construida sobre el respeto al producto y la hospitalidad genuina.',
  openGraph: {
    title: 'Nuestra historia · Restaurante Marqués',
    description: 'Desde 1987 en el corazón de Madrid. Conoce a la familia Marqués y su forma de entender la cocina.',
    url: '/nosotros',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Interior del restaurante Marqués' }],
  },
};

const values = [
  { title: 'Respeto al producto', desc: 'Cada ingrediente es seleccionado a diario en los mercados de Madrid. Trabajamos con productores locales y de temporada, porque la mejor cocina empieza antes de encender los fogones.' },
  { title: 'Técnica al servicio del sabor', desc: 'No cocinamos para impresionar, cocinamos para emocionar. La técnica existe para realzar el producto, nunca para ocultarlo. Sencillez elaborada con años de oficio.' },
  { title: 'Hospitalidad de verdad', desc: 'Un restaurante es, ante todo, un lugar donde la gente se siente bien. Nuestro equipo cuida cada detalle para que cada visita sea memorable, desde la primera copa hasta los postres.' },
];

const milestones = [
  { year: '1987', text: 'Alejandro Marqués abre una taberna de 20 cubiertos en Malasaña con una carta de 8 platos.' },
  { year: '1998', text: 'Traslado al local actual en Gran Vía. Reforma del espacio y apertura de la bodega privada.' },
  { year: '2008', text: 'Diego Marqués, segunda generación, se incorpora a la cocina tras formarse en Lyon y San Sebastián.' },
  { year: '2015', text: 'Primera distinción Bib Gourmand Michelin. La carta de temporada se convierte en seña de identidad.' },
  { year: '2019', text: 'Apertura de la terraza interior y la sala privada para eventos. 120 comensales y lista de espera.' },
  { year: '2024', text: 'Nuevo proyecto digital y carta renovada. Sigue siendo un restaurante familiar, como el primer día.' },
];

const stats = [
  { cifra: '120',  label: 'comensales' },
  { cifra: '200+', label: 'vinos en la bodega' },
  { cifra: '18',   label: 'en la sala privada' },
];

export default function NosotrosPage() {
  return (
    <>
      <CabeceraFoto
        titulo="Nuestra historia" encuadre="50% 36%"
        texto="Casi cuatro décadas sirviendo Madrid con la misma pasión y los mismos valores con los que empezamos."
      />

      {/* Historia y cronología */}
      <section className="margen bg-salvia py-20 sm:py-28">
        <div className="sala grid items-start gap-x-20 gap-y-16 lg:grid-cols-2">
          <AnimateIn from="left" className="lg:sticky lg:top-[120px]">
            <h2 className="titulo titulo-lg text-forest">Un restaurante familiar desde el primer día</h2>
            <div className="mt-8 max-w-[34em] space-y-5 text-[17px] leading-[1.75] text-texto">
              <p>En 1987, Alejandro Marqués abrió una pequeña taberna en el barrio de Malasaña con veinte sillas, una carta de ocho platos y la convicción de que la cocina honesta siempre tiene cabida en Madrid.</p>
              <p>Once años después, el local de Gran Vía pasó a ser nuestro hogar. Un espacio que hemos ido construyendo despacio, con materiales nobles, sin prisas y con el mismo carácter de siempre.</p>
              <p>Hoy somos dos generaciones en la cocina. Diego Marqués, formado en Lyon y San Sebastián, aporta técnica y viaje a una cocina que nunca ha olvidado sus raíces.</p>
            </div>
          </AnimateIn>
          <ol className="relative border-l-2 border-forest-200">
            <li aria-hidden="true" className="linea-tiempo absolute inset-y-0 -left-[3px] hidden w-[4px] rounded-full bg-lime motion-safe:supports-[(animation-timeline:view())_and_(animation-range:entry)]:block" />
            {milestones.map(m => (
              <li key={m.year} className="relative pb-11 pl-8 last:pb-0 sm:pl-12">
                <span aria-hidden="true" className="absolute -left-[10px] top-[9px] h-[18px] w-[18px] rounded-full border-[5px] border-forest bg-lime" />
                <AnimateIn>
                  <p className="titulo titulo-md text-forest">{m.year}</p>
                  <p className="mt-2 max-w-[30em] text-[17px] leading-[1.7] text-texto">{m.text}</p>
                </AnimateIn>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Filosofía */}
      <section className="margen bg-forest py-20 text-white sm:py-28">
        <div className="sala">
          <AnimateIn><h2 className="titulo titulo-lg">Nuestra filosofía</h2></AnimateIn>
          <div className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-3">
            {values.map((v, i) => (
              <AnimateIn key={v.title} delay={i * 100} className="border-t-[3px] border-lime pt-7">
                <h3 className="titulo text-[25px] !leading-[1.2]">{v.title}</h3>
                <p className="mt-4 text-[17px] leading-[1.7] text-forest-200">{v.desc}</p>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* El espacio */}
      <section className="margen overflow-x-clip bg-crema py-20 sm:py-28">
        <div className="sala grid items-center gap-12 md:grid-cols-[6fr_5fr] lg:gap-20">
          <AnimateIn from="left" className="relative aspect-[6/7] overflow-hidden rounded-card-lg">
            <Image src="/hero.webp" alt="El salón de Marqués, con sus lámparas de cristal soplado" fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover object-top" />
          </AnimateIn>
          <AnimateIn from="right">
            <h2 className="titulo titulo-lg text-forest">Un lugar pensado para disfrutar</h2>
            <div className="mt-8 space-y-5 text-[17px] leading-[1.75] text-texto">
              <p>120 comensales en un salón de techos altos, iluminado con lámparas de cristal soplado y revestido en madera de nogal.</p>
              <p>Una bodega privada para grupos y celebraciones con capacidad para 18 personas y acceso directo a nuestra cava de vinos.</p>
              <p>Terraza interior climatizada disponible de marzo a octubre, con entrada propia desde la calle.</p>
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-[#CFCBBF] pt-7">
              {stats.map(s => (
                <div key={s.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1.5 text-[15px] leading-snug text-texto">{s.label}</dt>
                  <dd className="titulo text-[clamp(28px,3vw,40px)] text-forest">{s.cifra}</dd>
                </div>
              ))}
            </dl>
          </AnimateIn>
        </div>
      </section>

      {/* Cita */}
      <section className="margen relative overflow-hidden bg-noche py-24 sm:py-36">
        <Image src="/interior.webp" alt="" fill sizes="(min-width: 768px) 100vw, 120vw" className="max-md:origin-top-left max-md:scale-[1.18] object-cover object-[50%_52%]" />
        <div className="absolute inset-0 bg-noche/70" />
        <AnimateIn className="sala relative">
          <blockquote className="max-w-[900px]">
            <p className="titulo titulo-lg text-white">Cocinar bien es dar lo mejor de uno mismo en cada plato. <span className="inline-block text-lime">No hay otra fórmula.</span></p>
            <footer className="mt-8 text-[17px] text-forest-100">Alejandro Marqués, fundador</footer>
          </blockquote>
        </AnimateIn>
      </section>

      {/* Cierre */}
      <section className="margen bg-crema py-16 sm:py-20">
        <AnimateIn className="sala flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <h2 className="titulo titulo-md text-forest">Ven a conocernos</h2>
            <p className="mt-3 text-[17px] text-texto">Calle Gran Vía, 45, Madrid. De martes a domingo.</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link href="/reservations" className="btn btn-bosque">Reservar mesa</Link>
            <Link href="/carta" className="btn btn-linea">Ver carta</Link>
          </div>
        </AnimateIn>
      </section>
    </>
  );
}
