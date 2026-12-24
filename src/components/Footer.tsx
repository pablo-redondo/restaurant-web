import Link from 'next/link';
import EstadoLocal from './EstadoLocal';
import Marca from '@/components/Marca';

const enlace = 'inline-flex min-h-[44px] items-center transition-colors hover:text-white md:min-h-[32px]';

/** Dos líneas en escritorio. El horario completo está en Contacto: aquí basta con saber si está abierto. */
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="margen bg-[#0F1F17] py-7 text-[15px] leading-[1.5] text-forest-300">
      <div className="sala">
        <div className="flex flex-col gap-x-10 gap-y-3 md:flex-row md:flex-wrap md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/" aria-label="Marqués, inicio" className="inline-flex min-h-[44px] items-center gap-3 font-heading text-[19px] font-bold tracking-[.14em] text-white"><Marca className="size-[26px]" />MARQUÉS</Link>
            <EstadoLocal className="text-[15px] text-lime" />
          </div>
          <nav aria-label="Pie" className="flex flex-wrap gap-x-4 text-[15px] sm:gap-x-7 sm:text-[16px] font-semibold text-white">
            <Link href="/carta" className={`${enlace} hover:text-lime`}>Carta</Link>
            <Link href="/nosotros" className={`${enlace} hover:text-lime`}>Nosotros</Link>
            <Link href="/contacto" className={`${enlace} hover:text-lime`}>Contacto</Link>
            <Link href="/reservations/me" className={`${enlace} hover:text-lime`}>Mis reservas</Link>
          </nav>
        </div>

        <div className="mt-4 flex flex-col gap-x-10 border-t border-white/15 pt-4 xl:flex-row xl:items-center xl:justify-between">
          <address className="flex flex-wrap items-center gap-x-5 not-italic">
            <span className="w-full sm:w-auto">Calle Gran Vía, 45, Madrid</span>
            <a href="tel:+34910000000" className={enlace}>+34 91 000 0000</a>
            {/* Sin enlace: el correo es inventado y el dominio podría ser de alguien. */}
            <span>info@marquesmadrid.es</span>
          </address>
          <div className="flex flex-wrap items-center gap-x-5">
            <p>
              &copy; {year} Demo de{' '}
              <a href="https://pablo-redondo.dev" className="text-white underline underline-offset-4">Pablo Redondo</a>, restaurante ficticio
            </p>
            <Link href="/privacidad" className={enlace}>Privacidad</Link>
            <Link href="/aviso-legal" className={enlace}>Aviso legal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
