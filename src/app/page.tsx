import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import ReviewsSection from './ReviewsSection';
import AnimateIn from '@/components/AnimateIn';
import EstadoLocal from '@/components/EstadoLocal';
import { CARTA } from '@/lib/carta';
import { HORARIO } from '@/lib/horario';

export const metadata: Metadata = {
  title: { absolute: 'Restaurante Marqués — Alta cocina en Madrid desde 1987' },
  description: 'Restaurante Marqués, cocina de temporada en el corazón de Madrid desde 1987. Reserva tu mesa en Gran Vía, 45.',
  openGraph: {
    title: 'Restaurante Marqués — Alta cocina en Madrid desde 1987',
    description: 'Cocina de temporada, ingredientes de mercado y una sala única en el centro de Madrid.',
    url: '/',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Restaurante Marqués' }],
  },
};

/** Un plato por sección de la carta. */
const DESTACADOS = ['Carpaccio de wagyu', 'Lubina al horno con hinojo', 'Chuletón madurado 45 días', 'Tarta de queso al horno'];
const platos = CARTA.flatMap(s => s.platos.filter(p => DESTACADOS.includes(p.nombre)).map(p => ({ ...p, seccion: s.titulo })));


export default function HomePage() {
  return (
    <>
      {/* La sala, encuadrada a la altura de las mesas. Solo se oscurece el lado del texto. */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-noche">
        <Image
          src="/hero.webp" alt="Sala del restaurante Marqués, con lámparas de cristal y banco de terciopelo verde"
          fill priority sizes="100vw" className="anim-fade-in object-cover object-[35%_40%] md:object-[50%_66%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,18,12,.72)_0%,rgba(8,18,12,.05)_26%,rgba(8,18,12,.1)_42%,rgba(8,18,12,.93)_88%)] md:bg-[linear-gradient(180deg,rgba(8,18,12,.7)_0%,rgba(8,18,12,0)_24%),linear-gradient(8deg,rgba(8,18,12,.95)_12%,rgba(8,18,12,.62)_42%,rgba(8,18,12,0)_72%)]" />

        <div className="relative mx-auto w-full max-w-[1320px] px-5 pb-28 pt-32 sm:px-8 md:pb-16 lg:px-[52px]">
          <h1 className="anim-text-reveal titulo titulo-xl text-white" style={{ animationDelay: '0.15s' }}>
            Una experiencia<br />que <em className="not-italic text-lime">no olvidarás</em>
          </h1>
          <div className="anim-fade-up mt-7 flex flex-wrap items-end justify-between gap-x-12 gap-y-8 md:mt-9" style={{ animationDelay: '0.35s' }}>
            <div>
              <p className="max-w-[30em] text-[17px] leading-[1.65] text-[#E2ECE6] md:text-[19px]">
                Cocina de temporada, ingredientes de mercado y una terraza que enamora en cada estación del año.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/reservations" className="btn btn-lima">Reservar mesa</Link>
                <Link href="/carta" className="btn btn-linea-clara">Ver carta</Link>
              </div>
            </div>
            <div className="hidden text-right text-[16px] leading-[1.7] text-white lg:block">
              <EstadoLocal className="font-semibold text-lime" />
              <p>Gran Vía, 45, Madrid</p>
            </div>
          </div>
        </div>
      </section>

      {/* La casa */}
      <section className="overflow-x-clip bg-crema margen py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1216px] items-center gap-12 md:grid-cols-[5fr_6fr] lg:gap-24">
          <AnimateIn from="left" className="relative aspect-[5/6] overflow-hidden rounded-[6px]">
            <Image src="/interior.webp" alt="Dos personas cenando junto a la barra de Marqués" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover object-top" />
          </AnimateIn>
          <AnimateIn from="right">
            <h2 className="titulo titulo-lg text-forest">El sabor de lo auténtico</h2>
            <div className="mt-8 max-w-[33em] space-y-5 text-[18px] leading-[1.75] text-texto">
              <p>Trabajamos con productores locales que comparten nuestra forma de entender la cocina. Cada ingrediente tiene nombre, origen y una historia que vale la pena contar.</p>
              <p>Desde los campos de Castilla hasta tu mesa, respetamos el producto y la memoria de la cocina española de siempre.</p>
            </div>
            <Link href="/nosotros" className="enlace mt-10 inline-block text-[17px]">Nuestra historia</Link>
          </AnimateIn>
        </div>
      </section>

      {/* La carta: cuatro platos, como en la carta de papel */}
      <section className="bg-forest margen py-20 text-white sm:py-28">
        <div className="sala">
          <AnimateIn className="mb-12 flex flex-wrap items-end justify-between gap-8">
            <h2 className="titulo titulo-lg">Platos que cuentan<br />una historia</h2>
            <Link href="/carta" className="btn btn-linea-clara">Ver carta</Link>
          </AnimateIn>
          <ul className="border-t border-white/20">
            {platos.map((p, i) => (
              <li key={p.nombre} className="border-b border-white/20">
                <AnimateIn delay={i * 70}>
                  <Link href={`/carta#${p.seccion.toLowerCase()}`} className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-2 py-7 md:grid-cols-[130px_1fr_auto] md:py-8">
                    <span className="col-span-2 text-[15px] text-[#A8CCBA] md:col-span-1">{p.seccion}</span>
                    <span className="transition-transform duration-300 ease-out md:group-hover:translate-x-3">
                      <span className="block font-heading text-[clamp(22px,2.7vw,38px)] font-semibold leading-[1.15] tracking-[-0.01em] transition-colors group-hover:text-lime">{p.nombre}</span>
                      <span className="mt-2 block max-w-[44em] text-[16px] leading-[1.6] text-[#C4D5CA]">{p.desc}</span>
                    </span>
                    <span className="font-heading text-[clamp(22px,2.7vw,38px)] font-semibold tabular-nums text-lime">{p.precio} €</span>
                  </Link>
                </AnimateIn>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ReviewsSection />

      {/* Cierre: las lámparas de la sala, el horario y la reserva */}
      <section className="relative overflow-hidden bg-noche margen py-20 text-white sm:py-32">
        <Image src="/hero.webp" alt="" fill sizes="100vw" className="object-cover object-[50%_14%]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,18,12,.9)_0%,rgba(8,18,12,.62)_55%,rgba(8,18,12,.8)_100%)]" />
        <div className="relative mx-auto grid max-w-[1216px] items-end gap-14 md:grid-cols-[1fr_380px]">
          <AnimateIn>
            <h2 className="titulo titulo-lg">Te guardamos<br />una mesa</h2>
            <p className="mt-6 text-[18px] text-[#E2ECE6]">Gran Vía, 45, Madrid. <a href="tel:+34910000000" className="underline decoration-lime decoration-2 underline-offset-4">+34 91 000 0000</a></p>
            <Link href="/reservations" className="btn btn-lima mt-9">Reservar mesa</Link>
          </AnimateIn>
          <dl className="divide-y divide-white/20 text-[16px]">
            {HORARIO.map(h => (
              <div key={h.dias} className="flex justify-between gap-6 py-3.5">
                <dt className="font-semibold">{h.dias}</dt>
                <dd className="text-right tabular-nums text-[#E2ECE6]">{h.comida ? <>{h.comida}{h.cena && <><br />{h.cena}</>}</> : 'Cerrado'}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
