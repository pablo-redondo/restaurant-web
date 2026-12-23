'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { authApi, ApiRequestError, describeApiError } from '@/lib/api';
import CampoContrasena from './CampoContrasena';

const minimo = (admin: boolean) => (admin ? 12 : 6);   // los mismos que exige la API

export default function CambiarContrasena() {
  const { user } = useAuth();
  const [actual, setActual] = useState('');
  const [nueva, setNueva] = useState('');
  const [repetida, setRepetida] = useState('');
  const [error, setError] = useState('');
  const [hecho, setHecho] = useState(false);
  const [enviando, setEnviando] = useState(false);

  if (!user) return null;
  const min = minimo(user.role === 'admin');

  if (user.is_demo) {
    return (
      <p className="text-[17px] leading-[1.65] text-texto">
        Esta es la cuenta de la demo y la comparte todo el que entra a probar, así que su contraseña no se puede cambiar.
      </p>
    );
  }

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setHecho(false);
    if (nueva !== repetida) { setError('Las dos contraseñas nuevas no coinciden.'); return; }
    setEnviando(true);
    try {
      await authApi.changePassword(actual, nueva);
      setActual(''); setNueva(''); setRepetida('');
      setHecho(true);
    } catch (err) {
      setError((err instanceof ApiRequestError && err.errors?.[0]?.message) || describeApiError(err));
    } finally {
      setEnviando(false);
    }
  };

  return (
    <form onSubmit={enviar} className="space-y-5">
      {/* Para que el gestor de contraseñas sepa de qué cuenta es */}
      <input type="email" name="email" autoComplete="username" value={user.email} readOnly hidden />
      <div>
        <label htmlFor="clave-actual" className="campo-label">Contraseña actual</label>
        <CampoContrasena id="clave-actual" required autoComplete="current-password" value={actual} onChange={e => setActual(e.target.value)} />
      </div>
      <div>
        <label htmlFor="clave-nueva" className="campo-label">Contraseña nueva</label>
        <CampoContrasena id="clave-nueva" required minLength={min} maxLength={72} autoComplete="new-password" aria-describedby="clave-nueva-ayuda" value={nueva} onChange={e => setNueva(e.target.value)} />
        <p id="clave-nueva-ayuda" className="mt-1.5 text-[15px] text-tenue">Mínimo {min} caracteres</p>
      </div>
      <div>
        <label htmlFor="clave-repetida" className="campo-label">Repite la contraseña nueva</label>
        <CampoContrasena id="clave-repetida" required autoComplete="new-password" value={repetida} onChange={e => setRepetida(e.target.value)} />
      </div>
      {error && <p role="alert" className="aviso-error">{error}</p>}
      {hecho && <p role="status" className="rounded-btn bg-[#DCEFDD] px-4 py-3 font-semibold text-[#1F5A35]">Contraseña cambiada. Úsala la próxima vez que entres.</p>}
      <button type="submit" disabled={enviando} className="btn btn-bosque w-full sm:w-auto">{enviando ? 'Guardando...' : 'Cambiar contraseña'}</button>
    </form>
  );
}
