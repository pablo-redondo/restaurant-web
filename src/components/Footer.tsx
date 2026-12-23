import Link from 'next/link';
import { HORARIO } from '@/lib/horario';

const titulo = 'mb-4 text-[15px] font-bold text-white';
const enlace = 'transition-colors hover:text-white';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="margen bg-[#0F1F17] pb-8 pt-16 text-[15px] leading-[1.6] text-forest-300">
      <div className="sala">
        <div className="grid gap-x-10 gap-y-12 border-b border-white/15 pb-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.3fr_1fr]">
          <div className="max-w-[300px]">
            <Link href="/" className="font-heading text-[24px] font-bold uppercase tracking-[4px] text-white">Marqués</Link>
            <p className="mt-4">Cocina de temporada con ingredientes de mercado, en el corazón de Madrid.</p>
          </div>
          <nav aria-label="Pie" className="flex flex-col items-start gap-2.5">
            <p className={`${titulo} !mb-1.5`}>La casa</p>
            <Link href="/nosotros" className={enlace}>Nosotros</Link>
            <Link href="/carta" className={enlace}>Carta</Link>
            <Link href="/contacto" className={enlace}>Contacto</Link>
            <Link href="/reservations" className={enlace}>Reservar mesa</Link>
          </nav>
          <div>
            <p className={titulo}>Horario</p>
            <dl className="space-y-2.5">
              {HORARIO.map(h => (
                <div key={h.dias} className="flex justify-between gap-5 lg:max-w-[270px]">
                  <dt>{h.dias}</dt>
                  <dd className="whitespace-nowrap text-right tabular-nums">{h.comida ? <>{h.comida}{h.cena && <><br />{h.cena}</>}</> : 'Cerrado'}</dd>
                </div>
              ))}
            </dl>
          </div>
          <address className="not-italic">
            <p className={titulo}>Dónde</p>
            <p>Calle Gran Vía, 45<br />28013 Madrid</p>
            <p className="mt-3"><a href="tel:+34910000000" className={enlace}>+34 91 000 0000</a></p>
            {/* Sin enlace: el correo es inventado y el dominio podría ser de alguien. */}
            <p>info@marquesmadrid.es</p>
          </address>
        </div>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
          <p>
            &copy; {year} Restaurante ficticio. Es una demo de{' '}
            <a href="https://pablo-redondo.dev" className="text-white underline underline-offset-4">Pablo Redondo</a>
          </p>
          <div className="flex gap-6">
            <Link href="/privacidad" className={enlace}>Privacidad</Link>
            <Link href="/aviso-legal" className={enlace}>Aviso legal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
