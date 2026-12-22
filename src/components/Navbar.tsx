'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Manzana, Plato } from './mesa/Vajilla';

const ENLACES = [
  { href: '/carta',    label: 'Carta' },
  { href: '/nosotros', label: 'Nosotros' },
  { href: '/contacto', label: 'Contacto' },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const router   = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Cerrar el menú al navegar a otra página
  useEffect(() => { setMenuOpen(false); }, [pathname]);

  // Con el menú abierto: sin scroll de fondo y Escape lo cierra
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setMenuOpen(false); toggleRef.current?.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [menuOpen]);

  const cuenta = user
    ? user.role === 'admin'
      ? { href: '/admin', label: 'Panel' }
      : { href: '/reservations/me', label: 'Mis reservas' }
    : { href: '/login', label: 'Entrar' };

  const salir = () => { logout(); setMenuOpen(false); router.push('/'); };

  const enlace = ({ href, label }: { href: string; label: string }) => {
    const activo = pathname === href;
    return (
      <li key={href}>
        <Link
          href={href}
          aria-current={activo ? 'page' : undefined}
          className={`flex h-11 items-center rounded-full px-4 text-[16px] font-bold transition-colors ${
            activo ? 'bg-manzana' : 'hover:bg-rosa'
          }`}
        >
          {label}
        </Link>
      </li>
    );
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:top-5 sm:px-5">
      <nav
        aria-label="Principal"
        className="pointer-events-auto relative z-10 mx-auto flex max-w-[980px] items-center justify-between gap-2 rounded-full bg-white p-1.5 text-tinta shadow-[0_0_0_1px_rgba(11,34,25,.08),0_10px_30px_-8px_rgba(11,34,25,.35)]"
      >
        <Link href="/" className="group flex h-12 items-center gap-1.5 rounded-full pl-2 pr-1 min-[380px]:gap-2 min-[380px]:pl-3 min-[380px]:pr-3 sm:pr-5">
          <Manzana className="h-8 w-8 transition-transform duration-500 group-hover:-rotate-[20deg]" />
          <span className="cartel text-[24px] min-[380px]:text-[27px] uppercase !leading-none pt-[3px]">Marqués</span>
        </Link>

        <ul className="hidden items-center lg:flex">
          {ENLACES.map(enlace)}
          <li aria-hidden="true" className="mx-2 h-6 w-0.5 bg-linea" />
          {enlace(cuenta)}
          {user && (
            <li>
              <button onClick={salir} className="h-11 rounded-full px-4 text-[16px] font-bold hover:bg-rosa">
                Salir
              </button>
            </li>
          )}
        </ul>

        <div className="flex items-center gap-1.5">
          <Link href="/reservations" className="btn btn-tomate !min-h-[48px] !px-4 min-[380px]:!px-5 sm:!px-7">
            Reservar
          </Link>
          <button
            ref={toggleRef}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            aria-controls="menu-movil"
            onClick={() => setMenuOpen(o => !o)}
            className="relative grid h-12 w-12 place-items-center rounded-full bg-tinta text-white lg:hidden"
          >
            <span className={`absolute h-[3px] w-5 rounded bg-current transition-transform duration-300 ${menuOpen ? 'rotate-45' : '-translate-y-[4px]'}`} />
            <span className={`absolute h-[3px] w-5 rounded bg-current transition-transform duration-300 ${menuOpen ? '-rotate-45' : 'translate-y-[4px]'}`} />
          </button>
        </div>
      </nav>

      {/* Menú móvil: un mantel que tapa la pantalla */}
      {menuOpen && (
        <div id="menu-movil" className="pointer-events-auto fixed inset-0 overflow-hidden bg-tomate text-white lg:hidden">
          <Plato id="pescados" uid="menu" className="anim-servir absolute -bottom-[16vh] -right-[34vw] w-[92vw] max-w-[520px]" />
          <ul className="relative flex h-full flex-col justify-start overflow-y-auto px-6 pb-10 pt-28">
            {[...ENLACES, cuenta].map(({ href, label }, i) => (
              <li key={href} className="overflow-hidden">
                <Link
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={pathname === href ? 'page' : undefined}
                  className={`cartel anim-subir block py-1.5 text-[clamp(52px,16vw,88px)] ${pathname === href ? 'text-rosa' : ''}`}
                  style={{ animationDelay: `${60 + i * 60}ms` }}
                >
                  {label}
                </Link>
              </li>
            ))}
            {user && (
              <li className="mt-6">
                <button onClick={salir} className="btn btn-linea">Cerrar sesión de {user.name.split(' ')[0]}</button>
              </li>
            )}
          </ul>
        </div>
      )}
    </header>
  );
}
