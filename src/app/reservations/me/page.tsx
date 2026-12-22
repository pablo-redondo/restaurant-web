'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { reservationsApi, describeApiError } from '@/lib/api';
import type { Reservation } from '@/types';
import ReservationCard from '@/components/ReservationCard';
import MesaVista from '@/components/mesa/MesaVista';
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
    <section className="margen min-h-[90vh] bg-white pb-24 pt-32 sm:pt-40">
      <div className="mx-auto max-w-[1040px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h1 className="cartel cartel-lg">Mis reservas</h1>
          <Link href="/reservations" className="btn btn-tomate">Nueva reserva</Link>
        </div>

        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filtrar por estado">
          {STATUS_OPTIONS.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => { setStatusFilter(value); setPage(1); }}
              aria-pressed={statusFilter === value}
              className={`min-h-[44px] rounded-full px-5 text-[16px] font-bold transition-colors ${
                statusFilter === value ? 'bg-tinta text-white' : 'bg-[#EEF2F0] hover:bg-linea'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="py-16 text-center font-bold" role="status">Cargando...</p>
        ) : error ? (
          <ErrorState message={error} onRetry={load} />
        ) : reservations.length === 0 ? (
          <div className="grid place-items-center rounded-ficha bg-rosa-claro px-6 py-16 text-center">
            <MesaVista comensales={2} mesa="#DB2A1A" className="mb-8 h-44" />
            <p className="cartel cartel-sm mb-6">No tienes reservas{statusFilter ? ' con este estado' : ''}.</p>
            <button onClick={() => router.push('/reservations')} className="btn btn-tinta">Hacer una reserva</button>
          </div>
        ) : (
          <div className="space-y-4">
            {reservations.map(r => <ReservationCard key={r.id} reservation={r} />)}
          </div>
        )}

        {(page > 1 || hasMore) && (
          <div className="mt-10 flex items-center justify-center gap-4">
            <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="btn btn-linea btn-sm">Anterior</button>
            <span className="cartel text-[32px]">{page}</span>
            <button disabled={!hasMore} onClick={() => setPage(p => p + 1)} className="btn btn-linea btn-sm">Siguiente</button>
          </div>
        )}
      </div>
    </section>
  );
}
