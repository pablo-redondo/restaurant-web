'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Navbar, { RUTAS_CON_FOTO } from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function PublicShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith('/admin');
  // En las páginas de reservas el botón fijo sobra: taparía el propio formulario.
  const conBotonFijo = !isAdmin && !pathname.startsWith('/reservations');

  return (
    <>
      {!isAdmin && <Navbar />}
      <main className={`flex-1${!isAdmin && !RUTAS_CON_FOTO.includes(pathname) ? ' pt-[72px]' : ''}`}>
        {children}
      </main>
      {!isAdmin && <div className={`bg-[#0F1F17] ${conBotonFijo ? 'pb-[79px] md:pb-0' : ''}`}><Footer /></div>}

      {/* Botón flotante reservar — solo móvil */}
      {conBotonFijo && (
        <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[rgba(241,239,233,0.97)] border-t border-[#C4D5CA] px-4 py-3" style={{ backdropFilter: 'blur(12px)' }}>
          <Link
            href="/reservations"
            className="btn btn-bosque w-full"
          >
            Reservar mesa
          </Link>
        </div>
      )}
    </>
  );
}
