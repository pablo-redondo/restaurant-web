'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import AuthShell from '@/components/AuthShell';
import CampoContrasena from '@/components/CampoContrasena';
import AvisoDemo from '@/components/AvisoDemo';

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors([]);
    setLoading(true);
    try {
      await register(name, email, password);
      router.push('/reservations');
    } catch (err: unknown) {
      const e = err as { error?: string; errors?: { field: string; message: string }[] };
      if (e?.errors) setErrors(e.errors.map((v) => v.message));
      else setErrors([e?.error ?? 'Error al registrarse']);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell titulo="Crear cuenta" intro="Crea tu cuenta y haz tu primera reserva en un minuto.">
      <form onSubmit={handleSubmit} className="space-y-5">
        <AvisoDemo>Pon una contraseña que no tengas en otro sitio.</AvisoDemo>
        {errors.length > 0 && (
          <div role="alert" className="aviso-error space-y-1">
            {errors.map((e, i) => <p key={i}>{e}</p>)}
          </div>
        )}

        {[
          { id: 'register-name', label: 'Nombre completo', type: 'text', value: name, set: setName, placeholder: 'Juan García', min: undefined, auto: 'name', ayuda: undefined },
          { id: 'register-email', label: 'Email', type: 'email', value: email, set: setEmail, placeholder: 'tu@email.com', min: undefined, auto: 'email', ayuda: undefined },
          { id: 'register-password', label: 'Contraseña', type: 'password', value: password, set: setPassword, placeholder: undefined, min: 6, auto: 'new-password', ayuda: 'Mínimo 6 caracteres' },
        ].map(({ id, label, type, value, set, placeholder, min, auto, ayuda }) => (
          <div key={id}>
            <label htmlFor={id} className="campo-label">{label}</label>
            {type === 'password' ? (
              <CampoContrasena
                id={id} required value={value} minLength={min} autoComplete={auto}
                aria-describedby={ayuda ? `${id}-ayuda` : undefined} onChange={(e) => set(e.target.value)}
              />
            ) : (
              <input
                id={id} type={type} required value={value} autoComplete={auto}
                onChange={(e) => set(e.target.value)} className="campo" placeholder={placeholder}
              />
            )}
            {ayuda && <p id={`${id}-ayuda`} className="mt-1.5 text-[15px] text-tenue">{ayuda}</p>}
          </div>
        ))}

        <button type="submit" disabled={loading} className="btn btn-bosque w-full">
          {loading ? 'Creando cuenta...' : 'Registrarse'}
        </button>

        <p className="pt-2">
          ¿Ya tienes cuenta? <Link href="/login" className="enlace">Inicia sesión</Link>
        </p>
      </form>
    </AuthShell>
  );
}
