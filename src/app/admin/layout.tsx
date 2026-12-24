'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import Marca from '@/components/Marca';

const NAV_MAIN = [
  { href: '/admin',              label: 'Hoy' },
  { href: '/admin/reservations', label: 'Reservas' },
  { href: '/admin/tables',       label: 'Mesas' },
  { href: '/admin/reviews',      label: 'Reseñas' },
];
const CUENTA = { href: '/admin/cuenta', label: 'Mi cuenta' };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, loading, logout } = useAuth();
  const router   = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!loading && (!user || user.role !== 'admin')) router.push('/');
  }, [user, loading, router]);

  // Cerrar el menú al cambiar de página
  useEffect(() => { setMenuOpen(false); }, [pathname]);

  if (loading || !user || user.role !== 'admin') return null;

  const today = new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
  const currentLabel = [...NAV_MAIN, CUENTA].find(n => n.href === pathname)?.label ?? 'Panel';

  const enlace = 'flex min-h-[46px] w-full items-center rounded-btn px-4 text-[16px] font-semibold transition-colors';

  return (
    <div className="min-h-screen bg-salvia lg:pl-[240px]">
      {menuOpen && <div className="fixed inset-0 z-40 bg-noche/60 lg:hidden" onClick={() => setMenuOpen(false)} />}

      {/* Barra lateral: fija en escritorio, cajón en móvil */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[240px] flex-col bg-forest text-white transition-[transform,visibility] duration-300 lg:visible lg:translate-x-0 ${
          menuOpen ? 'visible translate-x-0' : 'invisible -translate-x-full'
        }`}
      >
        <Link href="/admin" className="flex h-[72px] items-center gap-3 border-b border-white/10 px-7 font-heading text-[20px] font-bold uppercase tracking-[4px]"><Marca className="size-[28px]" />Marqués</Link>

        <nav aria-label="Panel" className="flex flex-1 flex-col gap-1 p-3 pt-5">
          {NAV_MAIN.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href} href={href} onClick={() => setMenuOpen(false)} aria-current={active ? 'page' : undefined}
                className={`${enlace} ${active ? 'bg-lime/15 text-lime' : 'text-forest-200 hover:bg-white/5 hover:text-white'}`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-3 pb-5">
          <p className="truncate px-4 py-3 text-[15px] text-forest-300">{user.name}</p>
          <Link href={CUENTA.href} aria-current={pathname === CUENTA.href ? 'page' : undefined} className={`${enlace} ${pathname === CUENTA.href ? 'bg-lime/15 text-lime' : 'text-forest-200 hover:bg-white/5 hover:text-white'}`}>{CUENTA.label}</Link>
          <Link href="/" className={`${enlace} text-forest-200 hover:bg-white/5 hover:text-white`}>Ver la web</Link>
          <button onClick={() => { logout(); router.push('/'); }} className={`${enlace} text-forest-200 hover:bg-white/5 hover:text-white`}>Cerrar sesión</button>
        </div>
      </aside>

      <header className="sticky top-0 z-30 flex h-[72px] items-center gap-3 border-b border-forest-200 bg-white px-4 sm:px-8">
        <button
          aria-label="Abrir menú" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}
          className="-ml-2 grid h-11 w-11 shrink-0 place-content-center gap-[5px] lg:hidden"
        >
          {[0, 1, 2].map(n => <span key={n} className="block h-[2px] w-[22px] rounded-full bg-forest" />)}
        </button>
        <h1 className="titulo text-[24px] text-forest">{currentLabel}</h1>
        <p className="ml-auto hidden text-right text-[15px] text-tenue first-letter:uppercase sm:block">{today}</p>
      </header>

      <div className="px-4 pb-16 pt-6 sm:px-8 sm:pt-8">{children}</div>
    </div>
  );
}
