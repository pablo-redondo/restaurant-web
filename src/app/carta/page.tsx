import type { Metadata } from 'next';
import Link from 'next/link';
import CartaCategoryNav from '@/components/CartaCategoryNav';
import { CopaVino, Manzana, Plato } from '@/components/mesa/Vajilla';
import { CARTA } from '@/lib/carta';

export const metadata: Metadata = {
  title: 'Carta',
  description: 'Descubre la carta de Restaurante Marqués: entrantes, pescados, carnes y postres elaborados con ingredientes de mercado y productos de temporada en Madrid.',
  openGraph: {
    title: 'Carta · Restaurante Marqués',
    description: 'Cocina de temporada con ingredientes de mercado seleccionados cada mañana. Ver la carta completa.',
    url: '/carta',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Restaurante Marqués' }],
  },
};

const COLOR = {
  entrantes: { fondo: 'bg-manzana text-tinta', raya: 'border-tinta/25', tag: 'bg-tinta text-white' },
  pescados:  { fondo: 'bg-rosa text-tinta',    raya: 'border-tinta/25', tag: 'bg-tinta text-white' },
  carnes:    { fondo: 'bg-tomate text-white',  raya: 'border-white/40', tag: 'bg-white text-tinta' },
  postres:   { fondo: 'bg-botella text-white', raya: 'border-white/30', tag: 'bg-white text-tinta' },
} as const;

export default function CartaPage() {
  return (
    <>
      <header className="margen bg-white pb-12 pt-32 sm:pb-16 sm:pt-40">
        <div className="mx-auto flex max-w-sala flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <h1 className="cartel cartel-xl">La carta</h1>
          <p className="max-w-[360px] pb-2">
            Ingredientes de mercado elegidos cada mañana. La carta cambia con cada estación.
            Precios en euros, IVA incluido.
          </p>
        </div>
      </header>

      <div>
        {CARTA.map(({ id, titulo, lema, platos }) => {
          const c = COLOR[id];
          return (
            <section key={id} id={id} aria-labelledby={`t-${id}`} className={`${c.fondo} scroll-mt-0 overflow-x-clip`}>
              <div className="margen mx-auto grid max-w-[1416px] gap-x-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
                {/* El plato se queda a la vista y rueda mientras se lee la lista */}
                <div className="relative pt-16 lg:pb-32 lg:pt-28">
                  <div className="lg:sticky lg:top-28">
                    <h2 id={`t-${id}`} className="cartel cartel-lg">{titulo}</h2>
                    <p className="mt-3 text-[19px] font-bold">{lema}</p>
                    <div className="absolute -right-24 top-10 w-[230px] sm:-right-12 sm:w-[300px] lg:relative lg:right-auto lg:top-auto lg:-ml-[5%] lg:mt-8 lg:w-[min(92%,calc(100vh-330px))] lg:min-w-[380px]">
                      <Plato id={id} className="scroll-rodar w-full" />
                    </div>
                  </div>
                </div>

                <ul className="pb-28 pt-24 sm:pt-32 lg:pt-28">
                  {platos.map(p => (
                    <li key={p.nombre} className={`group border-b-2 py-6 first:border-t-2 ${c.raya}`}>
                      <div className="flex items-start justify-between gap-6">
                        <h3 className="cartel cartel-sm transition-[font-stretch] duration-500 ease-[cubic-bezier(.2,.9,.2,1)] lg:group-hover:[font-stretch:74%]">
                          {p.nombre}
                        </h3>
                        <p className="cartel cartel-sm shrink-0 tabular-nums">{p.precio} €</p>
                      </div>
                      <p className="mt-2.5 max-w-[34em]">{p.desc}</p>
                      {p.tag && (
                        <p className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[14px] font-bold ${c.tag}`}>
                          {p.tag === 'Firma' && <Manzana plana="currentColor" className="h-3.5 w-3.5" />}
                          {p.tag === 'Firma' ? 'Plato firma' : p.tag}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })}
        <CartaCategoryNav categories={CARTA.map(({ id, titulo }) => ({ id, title: titulo }))} />
      </div>

      {/* Bodega y alérgenos */}
      <section className="grid lg:grid-cols-[1.35fr_1fr]">
        <div className="margen relative overflow-hidden bg-[#5C0B22] py-20 text-white sm:py-28">
          <CopaVino className="absolute -bottom-[22%] -right-[14%] w-[62%] max-w-[560px]" />
          <div className="relative max-w-[560px]">
            <h2 className="cartel cartel-lg">200 vinos en la bodega</h2>
            <p className="mt-6 max-w-[22em] text-[19px]">
              Más de doscientas referencias y un sumiller en sala que te ayuda a elegir.
            </p>
            <Link href="/reservations" className="btn btn-blanco mt-8">Reservar mesa</Link>
          </div>
        </div>
        <div className="margen flex flex-col justify-between gap-10 bg-white py-20 sm:py-28 lg:!px-14">
          <div>
            <h2 className="cartel cartel-md">¿Alguna alergia?</h2>
            <p className="mt-6 max-w-[30em]">
              Tenemos información detallada sobre los <strong>14 alérgenos de declaración obligatoria</strong>.
              Si tienes alguna alergia o intolerancia, díselo a nuestro equipo antes de pedir, o apúntalo
              en las notas de tu reserva.
            </p>
          </div>
          <Link href="/contacto" className="btn btn-linea self-start">Hablar con el restaurante</Link>
        </div>
      </section>
    </>
  );
}
