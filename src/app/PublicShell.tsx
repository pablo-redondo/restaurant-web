'use client';

import { ViewTransition, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Navbar, { RUTAS_CON_FOTO } from '@/components/Navbar';
import Footer from '@/components/Footer';

/** Páginas con su propio formulario: ahí el botón fijo sobra o lo taparía. */
const SIN_BOTON_FIJO = ['/reservations', '/login', '/register', '/cuenta'];

/** «Reservar mesa» siempre a mano en el móvil, una vez pasada la cabecera. */
function BotonFijo() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const alBajar = () => setVisible(window.scrollY > window.innerHeight * 0.75);
    window.addEventListener('scroll', alBajar, { passive: true });
    alBajar();
    return () => window.removeEventListener('scroll', alBajar);
  }, []);

  return (
    <div className={`fixed inset-x-0 bottom-0 z-40 border-t border-forest-200 bg-crema/95 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-[transform,visibility] duration-300 md:hidden ${visible ? 'visible' : 'invisible translate-y-full'}`}>
      <Link href="/reservations" className="btn btn-bosque w-full">Reservar mesa</Link>
    </div>
  );
}

export default function PublicShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith('/admin')) return <main className="flex-1">{children}</main>;

  const conBotonFijo = !SIN_BOTON_FIJO.some(r => pathname.startsWith(r));

  return (
    <>
      <Navbar />
      <ViewTransition key={pathname} enter="pagina" exit="pagina" default="none">
        <main className={`flex-1${RUTAS_CON_FOTO.includes(pathname) ? '' : ' pt-[72px]'}`}>{children}</main>
      </ViewTransition>
      <div className={`bg-[#0F1F17] ${conBotonFijo ? 'pb-[79px] md:pb-0' : ''}`}><Footer /></div>
      {conBotonFijo && <BotonFijo />}
    </>
  );
}
