'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import AuthShell from '@/components/AuthShell';

function LoginForm() {
  const { login } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(email, password);
      const redirect = searchParams.get('redirect');
      if (user.role === 'admin') {
        router.push('/admin');
      } else {
        router.push(redirect || '/reservations/me');
      }
    } catch (err: unknown) {
      const e = err as { error?: string };
      setError(e?.error ?? 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell titulo="Pasa, pasa" intro="Entra en tu cuenta para gestionar tus reservas." plato="pescados" color="bg-tomate">
      <form onSubmit={handleSubmit} className="space-y-5">
        {error && <p role="alert" className="aviso-error">{error}</p>}

        <div>
          <label htmlFor="login-email" className="campo-label">Email</label>
          <input
            id="login-email" type="email" required autoComplete="email"
            value={email} onChange={(e) => setEmail(e.target.value)}
            className="campo" placeholder="tu@email.com"
          />
        </div>

        <div>
          <label htmlFor="login-password" className="campo-label">Contraseña</label>
          <input
            id="login-password" type="password" required autoComplete="current-password"
            value={password} onChange={(e) => setPassword(e.target.value)}
            className="campo"
          />
        </div>

        <button type="submit" disabled={loading} className="btn btn-tinta w-full">
          {loading ? 'Entrando...' : 'Iniciar sesión'}
        </button>

        <p className="pt-2">
          ¿No tienes cuenta? <Link href="/register" className="enlace">Regístrate</Link>
        </p>
      </form>
    </AuthShell>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
