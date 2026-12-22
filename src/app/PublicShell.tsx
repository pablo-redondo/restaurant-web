'use client';

import { usePathname } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function PublicShell({ children }: { children: React.ReactNode }) {
  const isAdmin = usePathname().startsWith('/admin');
  if (isAdmin) return <main className="flex-1">{children}</main>;

  return (
    <>
      <a
        href="#contenido"
        className="btn btn-tinta fixed left-4 top-4 z-[70] -translate-y-24 focus:translate-y-0"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido" className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
