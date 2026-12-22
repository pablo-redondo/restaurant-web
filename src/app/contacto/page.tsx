import type { Metadata } from 'next';
import Link from 'next/link';
import EstadoLocal from '@/components/EstadoLocal';
import HorarioSemana from '@/components/HorarioSemana';
import { Limon } from '@/components/mesa/Vajilla';

export const metadata: Metadata = {
  title: 'Dónde estamos y horarios',
  description: 'Restaurante Marqués en Calle Gran Vía, 45, Madrid. Horarios de apertura, cómo llegar y teléfono de contacto. Abierto de martes a domingo.',
  openGraph: {
    title: 'Dónde estamos · Restaurante Marqués',
    description: 'Gran Vía, 45 · Madrid · Martes a domingo · +34 91 000 0000',
    url: '/contacto',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Restaurante Marqués' }],
  },
};

const METRO = [
  { estacion: 'Gran Vía', lineas: ['1', '5'], tiempo: '3 min a pie' },
  { estacion: 'Callao',   lineas: ['3', '5'], tiempo: '5 min a pie' },
];

const COLOR_LINEA: Record<string, string> = {
  '1': 'bg-[#2DBEF0] text-tinta', '3': 'bg-[#FFD000] text-tinta', '5': 'bg-[#5B9B0E] text-white',
};

export default function ContactoPage() {
  return (
    <>
      {/* ── La placa del portal ── */}
      <header className="margen relative overflow-hidden bg-botella pb-16 pt-32 text-white sm:pt-40">
        <div className="mx-auto grid max-w-sala items-center gap-x-16 gap-y-12 lg:grid-cols-[1fr_auto]">
          <div>
            <h1 className="cartel cartel-xl">Gran Vía, cuarenta y cinco</h1>
            <p className="mt-10 max-w-[32em] text-[19px]">
              En el corazón de Madrid, a tres minutos del metro. Reserva con antelación, sobre todo
              los fines de semana.
            </p>
            <EstadoLocal className="mt-6 text-[19px] text-manzana" />
          </div>
          <div aria-hidden="true" className="relative mx-auto w-[min(76vw,400px)] rotate-[4deg]">
            <div className="absolute inset-0 translate-x-4 translate-y-5 rounded-[34px] bg-black/30" />
            <div className="relative rounded-[34px] bg-white p-4 text-tomate">
              <div className="rounded-[22px] border-[7px] border-tomate px-5 pb-6 pt-7 text-center">
                <p className="cartel text-[38px] text-tinta">Gran Vía</p>
                <p className="cartel text-[230px] !leading-[.86] [font-stretch:74%]">45</p>
              </div>
              {['left-3 top-3', 'right-3 top-3', 'left-3 bottom-3', 'right-3 bottom-3'].map(p => (
                <span key={p} className={`absolute h-3.5 w-3.5 rounded-full bg-[#B9C5BF] ${p}`} />
              ))}
            </div>
          </div>
        </div>
      </header>

      <section className="margen bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-sala gap-16 lg:grid-cols-[1.25fr_1fr] lg:gap-24">
          <div>
            <h2 className="cartel cartel-md mb-8">Cuándo abrimos</h2>
            <HorarioSemana />
            <p className="mt-6 max-w-[34em] text-tinta-suave">
              La cocina cierra 30 minutos antes de la hora indicada.
            </p>
          </div>

          <div>
            <h2 className="cartel cartel-md mb-8">Cómo llegar</h2>
            <address className="text-[19px] not-italic">Calle Gran Vía, 45<br />28013 Madrid</address>
            <ul className="mt-6 space-y-3">
              {METRO.map(m => (
                <li key={m.estacion} className="flex flex-wrap items-center gap-2.5">
                  {m.lineas.map(l => (
                    <span key={l} className={`grid h-8 w-8 place-items-center rounded-lg font-extrabold ${COLOR_LINEA[l]}`}>
                      <span className="sr-only">Línea </span>{l}
                    </span>
                  ))}
                  <span className="ml-1"><strong>{m.estacion}</strong>, {m.tiempo}</span>
                </li>
              ))}
            </ul>
            <a href="https://maps.google.com/?q=Gran+Via+45+Madrid" target="_blank" rel="noopener noreferrer" className="btn btn-tinta mt-8">
              Abrir en Google Maps
            </a>
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-2">
        <a href="tel:+34910000000" className="margen group relative overflow-hidden bg-manzana py-16 sm:py-24 lg:!px-14">
          <span className="font-bold">Llámanos</span>
          <span className="cartel mt-3 block text-[clamp(44px,5.6vw,86px)] tabular-nums transition-[font-stretch] duration-500 group-hover:[font-stretch:70%]">+34 91 000 0000</span>
          <Limon className="absolute -bottom-16 -right-12 w-48 transition-transform duration-700 group-hover:rotate-90" />
        </a>
        <a href="mailto:info@marquesmadrid.es" className="margen group bg-rosa py-16 sm:py-24 lg:!px-14">
          <span className="font-bold">Escríbenos</span>
          <span className="cartel mt-3 block break-words text-[clamp(38px,4.3vw,66px)] transition-[font-stretch] duration-500 group-hover:[font-stretch:68%]">info@<wbr />marquesmadrid.es</span>
        </a>
      </section>

      <section className="margen bg-tomate py-20 text-white">
        <div className="mx-auto flex max-w-sala flex-wrap items-center justify-between gap-8">
          <h2 className="cartel cartel-lg">¿Te guardamos mesa?</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/reservations" className="btn btn-manzana">Reservar mesa</Link>
            <Link href="/carta" className="btn btn-blanco">Ver la carta</Link>
          </div>
        </div>
      </section>
    </>
  );
}
