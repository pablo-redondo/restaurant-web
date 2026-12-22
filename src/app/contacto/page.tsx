import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import AnimateIn from '@/components/AnimateIn';
import EstadoLocal from '@/components/EstadoLocal';
import HorarioSemana from '@/components/HorarioSemana';

export const metadata: Metadata = {
  title: 'Dónde estamos y horarios',
  description: 'Restaurante Marqués en Calle Gran Vía, 45, Madrid. Horarios de apertura, cómo llegar y teléfono de contacto. Abierto de martes a domingo.',
  openGraph: {
    title: 'Dónde estamos · Restaurante Marqués',
    description: 'Gran Vía, 45 · Madrid · Martes a domingo · +34 91 000 0000',
    url: '/contacto',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Restaurante Marqués' }],
  },
};

const contactInfo = [
  {
    icon: <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C8DC2E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
    label: 'Dirección',
    content: <><span>Calle Gran Vía, 45</span><br /><span>28013 Madrid</span></>,
  },
  {
    icon: <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C8DC2E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.29 6.29l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
    label: 'Teléfono',
    content: <a href="tel:+34910000000" className="hover:underline">+34 91 000 0000</a>,
  },
  {
    icon: <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C8DC2E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
    label: 'Email',
    content: <a href="mailto:info@marquesmadrid.es" className="hover:underline">info@marquesmadrid.es</a>,
  },
  {
    icon: <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C8DC2E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M8 21l2-4m6 4-2-4M9 14h.01M15 14h.01"/></svg>,
    label: 'Metro',
    content: <><span>Gran Vía (L1, L5) · 3 min a pie</span><br /><span>Callao (L3, L5) · 5 min a pie</span></>,
  },
];

export default function ContactoPage() {
  return (
    <>
      <section className="margen bg-forest pb-16 pt-14 text-white sm:pb-20 sm:pt-20">
        <div className="sala">
          <h1 className="anim-text-reveal titulo titulo-xl">Dónde estamos</h1>
          <div className="anim-fade-up mt-7 flex flex-wrap items-end justify-between gap-x-12 gap-y-6" style={{ animationDelay: '0.2s' }}>
            <p className="max-w-[32em] text-[17px] leading-[1.65] text-forest-100 md:text-[19px]">
              En plena Gran Vía, en el corazón de Madrid. Reserva con antelación, especialmente los fines de semana.
            </p>
            <EstadoLocal className="text-[17px] text-lime" />
          </div>
        </div>
      </section>

      <section className="margen overflow-x-clip bg-crema py-20 sm:py-28">
        <div className="sala grid gap-x-24 gap-y-16 md:grid-cols-2">
          <AnimateIn from="left">
            <h2 className="titulo titulo-md mb-8 text-forest">Cuándo visitarnos</h2>
            <HorarioSemana />
            <p className="mt-6 max-w-[34em] text-[15px] leading-[1.65] text-tenue">
              La cocina cierra 30 minutos antes del horario indicado. Recomendamos reservar mesa con antelación.
            </p>
          </AnimateIn>
          <AnimateIn from="right">
            <h2 className="titulo titulo-md mb-8 text-forest">Dónde encontrarnos</h2>
            <ul className="space-y-8">
              {contactInfo.map(item => (
                <li key={item.label} className="flex gap-5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-forest">{item.icon}</span>
                  <div>
                    <p className="titulo titulo-sm text-forest">{item.label}</p>
                    <p className="mt-1 text-[17px] leading-[1.65] text-texto">{item.content}</p>
                  </div>
                </li>
              ))}
            </ul>
            <a href="https://maps.google.com/?q=Gran+Via+45+Madrid" target="_blank" rel="noopener noreferrer" className="btn btn-linea mt-10">Ver en Google Maps</a>
          </AnimateIn>
        </div>
      </section>

      <section className="margen relative overflow-hidden bg-noche py-20 text-white sm:py-28">
        <Image src="/hero.webp" alt="" fill sizes="(min-width: 768px) 100vw, 120vw" className="max-md:origin-top-left max-md:scale-[1.18] object-cover object-[50%_66%]" />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(8,18,12,.93)_0%,rgba(8,18,12,.68)_55%,rgba(8,18,12,.2)_100%)]" />
        <AnimateIn className="sala relative">
          <h2 className="titulo titulo-lg">Te guardamos<br />una mesa</h2>
          <p className="mt-6 max-w-[30em] text-[18px] text-forest-100">Asegúrate tu sitio con antelación, sobre todo en fin de semana.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/reservations" className="btn btn-lima">Reservar mesa</Link>
            <Link href="/carta" className="btn btn-linea-clara">Ver carta</Link>
          </div>
        </AnimateIn>
      </section>
    </>
  );
}
