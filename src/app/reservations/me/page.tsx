'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { reservationsApi, describeApiError } from '@/lib/api';
import { fechaLarga, horaCorta } from '@/lib/fechas';
import { ahoraEnMadrid } from '@/lib/horario';
import StatusBadge from '@/components/StatusBadge';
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

const dia = (r: Reservation) => String(r.date).slice(0, 10);

function faltan(iso: string, hoy: string) {
  const n = Math.round((Date.parse(iso) - Date.parse(hoy)) / 86_400_000);
  return n === 0 ? 'Hoy' : n === 1 ? 'Mañana' : `Dentro de ${n} días`;
}

/** La siguiente visita. `null` si no hay o si puede haber otra antes en la página siguiente. */
function proximaVisita(rs: Reservation[], hayMas: boolean): Reservation | null {
  const { iso, hora } = ahoraEnMadrid();
  const futuras = rs.filter(r => `${dia(r)} ${horaCorta(r.time)}` >= `${iso} ${hora}`);
  // La API ordena de la más lejana a la más antigua: si toda la página es futura, falta por ver.
  if (hayMas && futuras.length === rs.length) return null;
  return futuras.filter(r => r.status !== 'cancelled')
    .sort((a, b) => `${dia(a)} ${a.time}`.localeCompare(`${dia(b)} ${b.time}`))[0] ?? null;
}

function ProximaVisita({ r }: { r: Reservation }) {
  return (
    <Link href={`/reservations/${r.id}`} className="group mb-10 grid items-center gap-8 rounded-card-lg bg-forest p-6 text-white transition-colors hover:bg-forest-800 sm:p-9 md:grid-cols-[1fr_auto]">
      <span>
        <span className="flex flex-wrap items-center gap-3">
          <span className="font-semibold text-lime">{faltan(dia(r), ahoraEnMadrid().iso)}</span>
          <StatusBadge status={r.status} />
        </span>
        <span className="titulo titulo-lg mt-4 block first-letter:uppercase">{fechaLarga(r.date)}</span>
        <span className="mt-4 block text-[18px] text-forest-100">
          A las {horaCorta(r.time)}, {r.guests} {r.guests === 1 ? 'comensal' : 'comensales'}, mesa {r.table_number ?? r.table_id}
        </span>
        <span className="mt-1 block text-[15px] text-forest-300">Reserva #{r.id}</span>
      </span>
      <MesaPlano plazas={r.guests} mesa="#C8DC2E" silla="#7AAD94" className="hidden h-[130px] max-w-[380px] transition-transform duration-500 ease-out group-hover:scale-105 md:block" />
    </Link>
  );
}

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

  const proxima = page === 1 && !statusFilter ? proximaVisita(reservations, hasMore) : null;

  return (
    <section className="margen min-h-[calc(100svh-72px)] bg-salvia pb-24 pt-14 sm:pt-20">
      <div className="sala">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h1 className="titulo titulo-lg text-forest">Mis reservas</h1>
          <Link href="/reservations" className="btn btn-lima">Nueva reserva</Link>
        </div>

        <div className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filtrar por estado">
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
                    <div role="status" className="space-y-4">
            <span className="sr-only">Cargando...</span>
            {[0, 1, 2].map(i => <div key={i} className="esqueleto h-[128px]" />)}
          </div>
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
            {proxima && <ProximaVisita r={proxima} />}
            {reservations.filter(r => r !== proxima).map(r => <ReservationCard key={r.id} reservation={r} />)}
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
