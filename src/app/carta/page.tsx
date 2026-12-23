import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import AnimateIn from '@/components/AnimateIn';
import CabeceraFoto from '@/components/CabeceraFoto';
import CartaCategoryNav from '@/components/CartaCategoryNav';
import { CARTA, type SeccionId } from '@/lib/carta';

export const metadata: Metadata = {
  title: 'Carta',
  description: 'Descubre la carta de Restaurante Marqués: entrantes, pescados, carnes y postres elaborados con ingredientes de mercado y productos de temporada en Madrid.',
  openGraph: {
    title: 'Carta · Restaurante Marqués',
    description: 'Cocina de temporada con ingredientes de mercado seleccionados cada mañana. Ver la carta completa.',
    url: '/carta',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Restaurante Marqués' }],
  },
};

/** Cada sección con su color: huerta, mar, tierra y dulce. */
const COLOR: Record<SeccionId, { fondo: string; acento: string }> = {
  entrantes: { fondo: '#F1F4EB', acento: '#4C732B' },
  pescados:  { fondo: '#E9F2F4', acento: '#266B7A' },
  carnes:    { fondo: '#F7EEEA', acento: '#A34B2B' },
  postres:   { fondo: '#F8F1E6', acento: '#8F5A18' },
};

export default function CartaPage() {
  return (
    <>
      <CabeceraFoto
        titulo="Nuestra carta" encuadre="50% 62%"
        texto="Ingredientes de mercado seleccionados cada mañana. Carta renovada con cada estación."
      />
      <CartaCategoryNav categories={CARTA.map(({ id, titulo }) => ({ id, title: titulo }))} />

      {CARTA.map(({ id, lema, titulo, platos }) => (
        <section
          key={id} id={id} aria-labelledby={`t-${id}`} className="margen scroll-mt-[128px] py-16 sm:py-24"
          style={{ backgroundColor: COLOR[id].fondo, '--acento': COLOR[id].acento } as React.CSSProperties}
        >
          <div className="sala grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
            <AnimateIn className="self-start lg:sticky lg:top-[180px]">
              <h2 id={`t-${id}`} className="titulo titulo-lg text-[color:var(--acento)]">{titulo}</h2>
              <p className="mt-3 text-[18px] text-texto">{lema}</p>
            </AnimateIn>
            <ul className="border-t border-forest/20">
              {platos.map(p => (
                <li key={p.nombre} className={`group border-b border-forest/20 py-6 sm:py-7 ${p.tag === 'Firma' ? 'firma -mx-5 my-3 !border-0 bg-forest px-5 sm:mx-0 sm:my-4 sm:rounded-card-lg sm:px-8 sm:!py-9' : ''}`}>
                  <div className="flex items-baseline justify-between gap-6">
                    <h3 className="titulo text-[clamp(20px,2vw,27px)] !leading-[1.2] text-forest transition-colors duration-200 group-hover:text-[color:var(--acento)] group-[.firma]:!text-white sm:group-[.firma]:text-[32px]">{p.nombre}</h3>
                    <p className="titulo shrink-0 text-[clamp(20px,2vw,27px)] tabular-nums text-[color:var(--acento)] group-[.firma]:!text-lime sm:group-[.firma]:text-[32px]">{p.precio} €</p>
                  </div>
                  <p className="mt-2 max-w-[38em] text-[16px] leading-[1.65] text-texto group-[.firma]:text-forest-100">
                    {p.desc}
                  </p>
                  {p.tag && (
                    <p className={`mt-3 inline-block rounded-btn px-2.5 py-1 text-[14px] font-semibold ${p.tag === 'Firma' ? 'bg-lime text-forest' : 'bg-white text-forest'}`}>
                      {p.tag === 'Firma' ? 'Plato firma del chef' : p.tag}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      {/* Bodega */}
      <section className="margen relative overflow-hidden bg-noche py-20 text-white sm:py-28">
        <Image src="/hero.webp" alt="" fill sizes="(min-width: 768px) 100vw, 120vw" className="max-md:origin-top-left max-md:scale-[1.18] object-cover object-[50%_70%]" />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(8,18,12,.93)_0%,rgba(8,18,12,.7)_55%,rgba(8,18,12,.25)_100%)]" />
        <AnimateIn className="sala relative">
          <h2 className="titulo titulo-lg">Bodega con más de{' '}<br className="hidden sm:block" /><span className="text-lime">200 referencias</span></h2>
          <p className="mt-6 text-[18px] text-forest-100">Nuestro sumiller te asesora en sala.</p>
          <Link href="/reservations" className="btn btn-lima mt-9">Reservar mesa</Link>
        </AnimateIn>
      </section>

      {/* Alérgenos */}
      <section className="margen bg-crema py-16 sm:py-20">
        <AnimateIn className="sala flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <h2 className="titulo titulo-md text-forest">¿Alguna alergia?</h2>
            <p className="mt-4 max-w-[40em] text-[17px] leading-[1.7] text-texto">
              Disponemos de información detallada sobre los <strong className="text-forest">14 alérgenos de declaración obligatoria</strong>.
              Si tienes alguna alergia o intolerancia, comunícaselo a nuestro equipo antes de pedir. Los precios están en euros, IVA incluido.
            </p>
          </div>
          <Link href="/contacto" className="btn btn-bosque shrink-0">Contactar</Link>
        </AnimateIn>
      </section>
    </>
  );
}
