import Link from 'next/link';
import EstadoLocal from './EstadoLocal';
import { HORARIO } from '@/lib/horario';
import { Manzana } from './mesa/Vajilla';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="margen bg-tinta pb-8 pt-16 text-white sm:pt-20">
      <div className="mx-auto max-w-sala">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:gap-12 lg:grid-cols-[1.5fr_1fr_1.2fr_.8fr]">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3">
              <Manzana className="h-12 w-12" />
              <span className="cartel pt-1 text-[56px] uppercase !leading-none">Marqués</span>
            </Link>
            <EstadoLocal className="mt-6 text-manzana" />
          </div>

          <div className="col-span-2 sm:col-span-1">
            <h2 className="rotulo mb-4 text-rosa">Dónde</h2>
            <address className="space-y-1 not-italic">
              <p>Calle Gran Vía, 45</p>
              <p>28013 Madrid</p>
              <p className="pt-2"><a href="tel:+34910000000" className="hover:text-manzana">+34 91 000 0000</a></p>
              <p><a href="mailto:info@marquesmadrid.es" className="hover:text-manzana">info@marquesmadrid.es</a></p>
            </address>
          </div>

          <div>
            <h2 className="rotulo mb-4 text-rosa">Horario</h2>
            <dl className="space-y-3">
              {HORARIO.map(h => (
                <div key={h.dias}>
                  <dt className="font-bold">{h.dias}</dt>
                  <dd className="tabular-nums text-white/80">
                    {h.comida
                      ? [h.comida, h.cena].filter(Boolean).map(t => <span key={t} className="block whitespace-nowrap">{t}</span>)
                      : 'Cerrado'}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <nav aria-label="Pie">
            <h2 className="rotulo mb-4 text-rosa">La casa</h2>
            <ul className="space-y-1">
              {[['/carta', 'Carta'], ['/nosotros', 'Nosotros'], ['/contacto', 'Contacto'], ['/reservations', 'Reservar mesa']].map(([href, label]) => (
                <li key={href}><Link href={href} className="hover:text-manzana">{label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t-2 border-white/15 pt-6 text-[15px] text-white/75">
          <p>© {year} Restaurante Marqués</p>
          <p className="flex gap-6">
            <Link href="/privacidad" className="hover:text-manzana">Privacidad</Link>
            <Link href="/aviso-legal" className="hover:text-manzana">Aviso legal</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
