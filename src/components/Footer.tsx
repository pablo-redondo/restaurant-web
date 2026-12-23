import Link from 'next/link';
import EstadoLocal from './EstadoLocal';

const enlace = 'inline-flex min-h-[32px] items-center transition-colors hover:text-white';

/** El horario completo está en Contacto: aquí basta con saber si está abierto. */
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="margen overflow-hidden bg-[#0F1F17] pt-14 text-[15px] leading-[1.6] text-forest-300 sm:pt-20">
      <div className="sala">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.6fr_.8fr_1fr_1.5fr]">
          <div className="col-span-2 max-w-[340px] md:col-span-1">
            <EstadoLocal className="text-[17px] text-lime" />
            <p className="mt-3">Cocina de temporada con ingredientes de mercado, en el corazón de Madrid.</p>
          </div>
          <nav aria-label="Pie" className="flex flex-col items-start gap-1">
            <Link href="/carta" className={enlace}>Carta</Link>
            <Link href="/nosotros" className={enlace}>Nosotros</Link>
            <Link href="/contacto" className={enlace}>Contacto</Link>
          </nav>
          <nav aria-label="Reservas" className="flex flex-col items-start gap-1">
            <Link href="/reservations" className={enlace}>Reservar mesa</Link>
            <Link href="/reservations/me" className={enlace}>Mis reservas</Link>
            <Link href="/contacto" className={enlace}>Horario</Link>
          </nav>
          <address className="col-span-2 not-italic sm:col-span-1">
            <p className="py-1">Calle Gran Vía, 45, 28013 Madrid</p>
            <p><a href="tel:+34910000000" className={enlace}>+34 91 000 0000</a></p>
            {/* Sin enlace: el correo es inventado y el dominio podría ser de alguien. */}
            <p className="py-1">info@marquesmadrid.es</p>
          </address>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/15 pt-6">
          <p>
            &copy; {year} Restaurante ficticio. Es una demo de{' '}
            <a href="https://pablo-redondo.dev" className="text-white underline underline-offset-4">Pablo Redondo</a>
          </p>
          <div className="flex gap-6">
            <Link href="/privacidad" className={enlace}>Privacidad</Link>
            <Link href="/aviso-legal" className={enlace}>Aviso legal</Link>
          </div>
        </div>

        {/* El rótulo, a todo el ancho */}
        <svg viewBox="0 -42 1000 192" aria-hidden="true" className="mt-6 block w-full translate-y-[8%]">
          <text x="500" y="148" textAnchor="middle" textLength="996" lengthAdjust="spacingAndGlyphs" fontSize="196" fontWeight="700" className="fill-forest font-heading">MARQUÉS</text>
        </svg>
      </div>
    </footer>
  );
}
