'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import EstadoLocal from './EstadoLocal';
import Marca from './Marca';

/** Páginas que abren con foto a sangre: la barra flota encima hasta hacer scroll. */
export const RUTAS_CON_FOTO = ['/', '/carta', '/nosotros'];

export default function Navbar() {
  const { user, logout } = useAuth();
  const router   = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // al entrar a media página (/carta#pescados) no llega ningún evento
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Diálogo nativo: el navegador se ocupa del foco, de Escape y de bloquear el fondo.
  const cerrarMenu = () => menuRef.current?.close();

  // Si la ventana crece hasta la barra de escritorio, el menú abierto sobra.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const alCrecer = () => { if (mq.matches) menuRef.current?.close(); };
    mq.addEventListener('change', alCrecer);
    return () => mq.removeEventListener('change', alCrecer);
  }, []);

  const isAdmin = user?.role === 'admin';
  const cuenta = isAdmin ? '/admin/cuenta' : '/cuenta';
  const sobreFoto = RUTAS_CON_FOTO.includes(pathname) && !scrolled;
  const enlace = sobreFoto ? 'text-white/85 hover:text-white' : 'text-[#A8CCBA] hover:text-white';

  const navLinkContent = (href: string, label: string) => {
    const active = pathname === href;
    return (
      <Link
        href={href} aria-current={active ? 'page' : undefined}
        className={`group relative px-1 py-2 text-[15px] font-semibold transition-colors ${
          active ? 'text-white' : enlace
        }`}
      >
        {label}
        {/* Indicador centrado bajo el texto, en vez de subrayado completo */}
        <span
          className={`absolute left-1/2 -translate-x-1/2 bottom-0 h-[3px] rounded-full bg-[#C8DC2E] transition-all duration-300 ease-out ${
            active ? 'w-[16px]' : 'w-0 group-hover:w-[16px]'
          }`}
        />
      </Link>
    );
  };

  const navLink = (href: string, label: string) => <li>{navLinkContent(href, label)}</li>;

  const mobileLink = (href: string, label: string) => (
    <li>
      <Link
        href={href} onClick={cerrarMenu} aria-current={pathname === href ? 'page' : undefined}
        className={`titulo block py-3 text-[clamp(32px,9.5vw,52px)] transition-colors ${pathname === href ? 'text-lime' : 'text-white hover:text-lime'}`}
      >
        {label}
      </Link>
    </li>
  );

  return (
    <header
      className={`barra fixed top-0 inset-x-0 z-50 h-[72px] border-b transition-all duration-300 ${
        scrolled
          ? 'border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.28)]'
          : 'border-transparent'
      }`}
      style={{ background: sobreFoto ? 'transparent' : '#172E22' }}
    >
      {/* En móvil: flex con logo + hamburguesa. En md+: grid de 3 columnas con
          extremos iguales (1fr) para que el bloque central quede siempre centrado. */}
      <nav className="px-5 sm:px-8 lg:px-[52px] h-full flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-6">
        <Link
          href="/"
          className="lg:justify-self-start inline-flex items-center gap-3 font-heading font-bold text-[20px] tracking-[3px] uppercase text-white"
        >
          <Marca className="size-[28px]" />
          MARQUÉS
        </Link>

        <ul className="hidden lg:flex items-center gap-9">
          {navLink('/nosotros', 'Nosotros')}
          {navLink('/carta',    'Carta')}
          {navLink('/contacto', 'Contacto')}
        </ul>

        <div className="hidden lg:flex justify-self-end items-center gap-3">
          {user ? (
            <>
              {isAdmin && (
                <Link
                  href="/admin"
                  className="text-[15px] font-semibold text-[#A8CCBA] hover:text-white transition-colors"
                >
                  Panel
                </Link>
              )}
              {!isAdmin && navLinkContent('/reservations/me', 'Mis reservas')}
              <Link href={cuenta} title="Mi cuenta" className="flex min-h-[44px] items-center rounded-btn bg-white/10 px-4 text-[14px] font-semibold text-white transition-colors hover:bg-white/20">
                <span className="sr-only">Mi cuenta: </span>{user.name.split(' ')[0]}
              </Link>
              <button
                onClick={() => { logout(); router.push('/'); }}
                className="min-h-[44px] px-4 rounded-btn text-[14px] font-semibold border border-white/15 text-[#A8CCBA] hover:bg-white/5 hover:border-white/30 hover:text-white transition-all"
              >
                Salir
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className={`flex min-h-[44px] items-center px-4 text-[15px] font-semibold transition-colors ${enlace}`}
              >
                Entrar
              </Link>
              <Link
                href="/reservations"
                className="btn btn-lima btn-sm btn-cta-shimmer-lime"
              >
                Reservar mesa
              </Link>
            </div>
          )}
        </div>

        <button type="button" aria-label="Abrir menú" aria-haspopup="dialog" onClick={() => menuRef.current?.showModal()}
          className="-mr-2.5 grid h-11 w-11 place-content-center gap-[7px] lg:hidden">
          <span className="block h-[2px] w-6 rounded-full bg-white" />
          <span className="block h-[2px] w-6 rounded-full bg-white" />
        </button>
      </nav>

      {/* Menú móvil a pantalla completa */}
      <dialog ref={menuRef} aria-label="Menú" className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-forest text-white">
        <div className="flex min-h-full flex-col px-5 pb-8 sm:px-8">
          <div className="flex h-[72px] shrink-0 items-center justify-between">
            <Link href="/" onClick={cerrarMenu} className="inline-flex items-center gap-3 font-heading text-[20px] font-bold uppercase tracking-[3px]"><Marca className="size-[28px]" />Marqués</Link>
            <button type="button" aria-label="Cerrar menú" onClick={cerrarMenu} className="-mr-2.5 grid h-11 w-11 place-items-center">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m2 2 16 16M18 2 2 18" /></svg>
            </button>
          </div>

          <nav aria-label="Menú principal" className="my-auto py-8">
            <ul>
              {mobileLink('/', 'Inicio')}
              {mobileLink('/carta', 'Carta')}
              {mobileLink('/nosotros', 'Nosotros')}
              {mobileLink('/contacto', 'Contacto')}
              {user && !isAdmin && mobileLink('/reservations/me', 'Mis reservas')}
              {isAdmin && mobileLink('/admin', 'Panel')}
              {user && mobileLink(cuenta, 'Mi cuenta')}
            </ul>
          </nav>

          <div className="border-t border-white/15 pt-6">
            <EstadoLocal className="text-lime" />
            <p className="mt-1 text-forest-200">Gran Vía, 45, Madrid</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <Link href="/reservations" onClick={cerrarMenu} className="btn btn-lima !px-3">Reservar mesa</Link>
              {user ? (
                <button type="button" onClick={() => { cerrarMenu(); logout(); router.push('/'); }} className="btn btn-linea-clara !px-3">Cerrar sesión</button>
              ) : (
                <Link href="/login" onClick={cerrarMenu} className="btn btn-linea-clara !px-3">Entrar</Link>
              )}
            </div>
          </div>
        </div>
      </dialog>
    </header>
  );
}
