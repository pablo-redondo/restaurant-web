'use client';

import { useAuth } from '@/context/AuthContext';
import CambiarContrasena from '@/components/CambiarContrasena';

export default function AdminCuentaPage() {
  const { user } = useAuth();
  return (
    <div className="tarjeta max-w-[560px] p-6 sm:p-8">
      <h2 className="titulo titulo-sm text-forest">Cambiar contraseña</h2>
      <p className="mb-6 mt-1.5 break-words text-tenue">{user?.email}</p>
      <CambiarContrasena />
    </div>
  );
}
