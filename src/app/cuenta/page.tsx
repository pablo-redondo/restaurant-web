'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import CambiarContrasena from '@/components/CambiarContrasena';

export default function CuentaPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.push('/login?redirect=/cuenta');
  }, [user, loading, router]);

  if (loading || !user) return null;

  return (
    <section className="margen min-h-[calc(100svh-72px)] bg-salvia pb-24 pt-14 sm:pt-20">
      <div className="sala grid items-start gap-x-20 gap-y-10 lg:grid-cols-[1fr_520px]">
        <div>
          <h1 className="titulo titulo-lg text-forest">Mi cuenta</h1>
          <p className="mt-6 text-[19px] font-semibold text-forest">{user.name}</p>
          <p className="break-words text-[17px] text-texto">{user.email}</p>
        </div>
        <div className="tarjeta p-6 sm:p-8">
          <h2 className="titulo titulo-sm mb-6 text-forest">Cambiar contraseña</h2>
          <CambiarContrasena />
        </div>
      </div>
    </section>
  );
}
