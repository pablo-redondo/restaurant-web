'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Manzana } from '@/components/mesa/Vajilla';

const NAV_MAIN = [
  { href: '/admin',              label: 'Hoy' },
  { href: '/admin/reservations', label: 'Reservas' },
  { href: '/admin/tables',       label: 'Mesas' },
  { href: '/admin/reviews',      label: 'Reseñas' },
];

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
  const currentLabel = NAV_MAIN.find(n => n.href === pathname)?.label ?? 'Panel';

  return (
    <div className="min-h-screen bg-[#F2F5F3] lg:pl-[240px]">
      {menuOpen && <div className="fixed inset-0 z-40 bg-tinta/60 lg:hidden" onClick={() => setMenuOpen(false)} />}

      {/* Barra lateral: fija en escritorio, cajón en móvil */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[240px] flex-col bg-tinta p-4 text-white transition-[transform,visibility] duration-300 lg:visible lg:translate-x-0 ${
          menuOpen ? 'visible translate-x-0' : 'invisible -translate-x-full'
        }`}
      >
        <Link href="/admin" className="flex items-center gap-2.5 px-3 pb-8 pt-3">
          <Manzana className="h-9 w-9" />
          <span className="cartel pt-1 text-[34px] uppercase !leading-none">Marqués</span>
        </Link>

        <nav aria-label="Panel" className="flex flex-1 flex-col gap-1">
          {NAV_MAIN.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href} href={href} onClick={() => setMenuOpen(false)} aria-current={active ? 'page' : undefined}
                className={`flex min-h-[46px] items-center rounded-full px-5 font-bold transition-colors ${active ? 'bg-manzana text-tinta' : 'hover:bg-white/10'}`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-1 border-t-2 border-white/15 pt-4">
          <p className="truncate px-5 pb-2 text-[15px] text-white/75">{user.name}</p>
          <Link href="/" className="flex min-h-[44px] items-center rounded-full px-5 font-bold hover:bg-white/10">Ver la web</Link>
          <button onClick={() => { logout(); router.push('/'); }} className="flex min-h-[44px] w-full items-center rounded-full px-5 font-bold hover:bg-white/10">
            Cerrar sesión
          </button>
        </div>
      </aside>

      <header className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 pb-6 pt-5 sm:px-8 sm:pt-8">
        <button
          aria-label="Abrir menú" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}
          className="relative grid h-12 w-12 place-items-center rounded-full bg-tinta text-white lg:hidden"
        >
          <span className="absolute h-[3px] w-5 -translate-y-1 rounded bg-current" />
          <span className="absolute h-[3px] w-5 translate-y-1 rounded bg-current" />
        </button>
        <h1 className="cartel text-[clamp(40px,4.4vw,60px)]">{currentLabel}</h1>
        <p className="ml-auto first-letter:uppercase">{today}</p>
      </header>

      <div className="px-4 pb-16 sm:px-8">{children}</div>
    </div>
  );
}
