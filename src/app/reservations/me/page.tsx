'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { reservationsApi, describeApiError } from '@/lib/api';
import type { Reservation } from '@/types';
import ReservationCard from '@/components/ReservationCard';
import MesaPlano from '@/components/MesaPlano';
import ErrorState from '@/components/ErrorState';

const STATUS_OPTIONS = [
  { value: '', label: 'Todas' },
  { value: 'pending', label: 'Pendientes' },
  { value: 'confirmed', label: 'Confirmadas' },
  { value: 'cancelled', label: 'Canceladas' },
];

export default function MyReservationsPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) router.push('/login');
  }, [user, authLoading, router]);

  const load = useCallback(() => {
    if (!user) return;
    setLoading(true);
    setError(null);
    reservationsApi.listMine({ status: statusFilter || undefined, page })
      .then(({ reservations }) => {
        setReservations(reservations);
        setHasMore(reservations.length === 10);
      })
      .catch((err) => setError(describeApiError(err)))
      .finally(() => setLoading(false));
  }, [user, statusFilter, page]);

  useEffect(() => { load(); }, [load]);

  if (authLoading || !user) return null;

  return (
    <section className="margen min-h-[calc(100svh-72px)] bg-salvia pb-24 pt-14 sm:pt-20">
      <div className="sala">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h1 className="titulo titulo-lg text-forest">Mis reservas</h1>
          <Link href="/reservations" className="btn btn-lima">Nueva reserva</Link>
        </div>

        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filtrar por estado">
          {STATUS_OPTIONS.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => { setStatusFilter(value); setPage(1); }}
              aria-pressed={statusFilter === value}
              className={`pastilla border ${
                statusFilter === value ? 'border-forest bg-forest text-white' : 'border-forest-200 bg-white text-forest hover:border-forest'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="py-16 text-center text-texto" role="status">Cargando...</p>
        ) : error ? (
          <ErrorState message={error} onRetry={load} />
        ) : reservations.length === 0 ? (
          <div className="tarjeta grid place-items-center px-6 py-16 text-center">
            <MesaPlano plazas={4} className="mb-7" />
            <p className="titulo titulo-sm mb-6 text-forest">No tienes reservas{statusFilter ? ' con este estado' : ''}.</p>
            <button onClick={() => router.push('/reservations')} className="btn btn-bosque">Hacer una reserva</button>
          </div>
        ) : (
          <div className="space-y-4">
            {reservations.map(r => <ReservationCard key={r.id} reservation={r} />)}
          </div>
        )}

        {(page > 1 || hasMore) && (
          <div className="mt-10 flex items-center justify-center gap-4">
            <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="btn btn-linea btn-sm">Anterior</button>
            <span className="titulo titulo-sm text-forest">{page}</span>
            <button disabled={!hasMore} onClick={() => setPage(p => p + 1)} className="btn btn-linea btn-sm">Siguiente</button>
          </div>
        )}
      </div>
    </section>
  );
}
