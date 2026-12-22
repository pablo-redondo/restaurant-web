import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import ReviewsSection from './ReviewsSection';
import MesaPortada from '@/components/mesa/MesaPortada';
import CuantosSois from '@/components/mesa/CuantosSois';
import { Limon, Manzana, Plato } from '@/components/mesa/Vajilla';
import { CARTA } from '@/lib/carta';

export const metadata: Metadata = {
  title: { absolute: 'Restaurante Marqués, cocina de mercado en Gran Vía desde 1987' },
  description: 'Restaurante Marqués, cocina de temporada en el corazón de Madrid desde 1987. Reserva tu mesa en Gran Vía, 45.',
  openGraph: {
    title: 'Restaurante Marqués, cocina de mercado en Gran Vía desde 1987',
    description: 'Cocina de temporada, ingredientes de mercado y una sala única en el centro de Madrid.',
    url: '/',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Restaurante Marqués, una mesa puesta vista desde arriba' }],
  },
};

const FRANJAS = {
  entrantes: 'bg-manzana text-tinta',
  pescados:  'bg-rosa text-tinta',
  carnes:    'bg-tomate text-white',
  postres:   'bg-botella text-white',
} as const;

const enLinea = 'inline-block h-[.78em] w-[.78em] align-[-.06em] mx-[.06em]';

export default function HomePage() {
  return (
    <>
      <MesaPortada />

      {/* ── Manifiesto ── */}
      <section className="margen bg-white py-20 sm:py-32">
        <div className="mx-auto max-w-sala">
          <p className="cartel text-[clamp(44px,7.6vw,118px)] !leading-[.95]">
            Cada mañana vamos al mercado <Limon className={enLinea} /> y lo que encontramos
            lo cocinamos <Manzana className={enLinea} /> sin disfrazarlo.
          </p>
          <div className="mt-12 grid gap-8 sm:mt-16 md:grid-cols-[1fr_1fr] md:gap-16 lg:grid-cols-[1.4fr_1fr_1fr]">
            <span className="hidden lg:block" />
            <p>
              Trabajamos con productores locales que comparten nuestra forma de entender la cocina.
              Cada ingrediente tiene nombre, origen y una historia que vale la pena contar.
            </p>
            <div>
              <p>
                Desde los campos de Castilla hasta tu mesa, respetamos el producto y la memoria de la
                cocina española de siempre.
              </p>
              <Link href="/nosotros" className="enlace mt-6 inline-block">Nuestra historia</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── La carta en cuatro franjas ── cada una se abre al pasar por encima ── */}
      <section aria-labelledby="titulo-carta">
        <h2 id="titulo-carta" className="sr-only">La carta</h2>
        <div className="flex flex-col lg:h-[min(820px,92vh)] lg:flex-row">
          {CARTA.map(({ id, titulo, platos }) => (
            <Link
              key={id}
              href={`/carta#${id}`}
              className={`group relative flex min-h-[270px] flex-1 basis-0 flex-col overflow-hidden transition-[flex-grow] duration-700 ease-[cubic-bezier(.2,.9,.2,1)] sm:min-h-[320px] lg:min-h-0 lg:hover:grow-[1.9] lg:focus-visible:grow-[1.9] ${FRANJAS[id]}`}
            >
              <span className="relative z-10 block p-5 sm:p-8">
                <span className="cartel cartel-md block !text-[clamp(44px,4.8vw,76px)]">{titulo}</span>
                <span className="mt-3 block font-bold">Desde {Math.min(...platos.map(p => p.precio))} €</span>
                <span className="mt-6 block max-w-[300px] space-y-2 lg:w-[300px] lg:opacity-0 lg:transition-opacity lg:duration-300 lg:group-hover:opacity-100 lg:group-hover:delay-200 lg:group-focus-visible:opacity-100">
                  {platos.slice(0, 3).map(p => (
                    <span key={p.nombre} className="hidden justify-between gap-4 text-[16px] leading-snug lg:flex">
                      <span>{p.nombre}</span><span className="font-bold tabular-nums">{p.precio} €</span>
                    </span>
                  ))}
                </span>
              </span>
              <span className="absolute -right-[24%] top-[10%] block w-[74%] max-w-[420px] transition-transform duration-1000 ease-[cubic-bezier(.2,.9,.2,1)] sm:-right-[6%] sm:w-[50%] lg:-bottom-[12%] lg:-right-[16%] lg:top-auto lg:w-[min(36vw,560px)] lg:max-w-none lg:group-hover:-rotate-[40deg]">
                <Plato id={id} uid={`franja-${id}`} className="w-full" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── La sala ── dos fotos a sangre y el plato que se abre entre ellas ── */}
      <section className="relative overflow-hidden bg-botella text-white">
        <div className="scroll-abrir grid md:h-[min(820px,92vh)] md:grid-cols-2">
          <div className="relative aspect-[9/10] overflow-hidden md:aspect-auto">
            <Image src="/hero.webp" alt="La sala: lámparas de cristal, madera de nogal y banquetas de terciopelo verde" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover object-top" />
          </div>
          <div className="relative hidden overflow-hidden md:block">
            <Image src="/interior.webp" alt="Dos personas conversan junto a la barra; en cada mesa, una manzana verde" fill sizes="50vw" className="object-cover object-top" />
          </div>
        </div>
        <div className="margen relative -mt-16 pb-16 md:absolute md:inset-x-0 md:bottom-0 md:mt-0 md:pb-12">
          <div className="mx-auto flex max-w-sala flex-wrap items-end justify-between gap-8">
            <h2 className="cartel cartel-lg max-w-[7em] [text-shadow:0_2px_40px_rgba(10,46,34,.8)]">En cada mesa, una manzana</h2>
            <p className="max-w-[380px] rounded-ficha bg-botella md:p-6">
              Techos altos, cristal soplado y nogal. 120 comensales, una terraza interior y una bodega
              privada en el centro de Madrid.
            </p>
          </div>
        </div>
      </section>

      {/* Reseñas: el componente controla la sección entera y desaparece si no hay */}
      <ReviewsSection />

      <CuantosSois />
    </>
  );
}
