'use client';

import { useEffect, useState } from 'react';
import { reservationsApi, describeApiError } from '@/lib/api';
import type { Reservation } from '@/types';
import { horaCorta, isoLocal } from '@/lib/fechas';
import StatusBadge from '@/components/StatusBadge';
import ErrorState from '@/components/ErrorState';

function formatDate(dateStr: string) {
  const d = new Date(String(dateStr).substring(0, 10) + 'T12:00:00');
  return d.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' });
}

const TABS = [
  { value: '',          label: 'Todas' },
  { value: 'pending',   label: 'Pendientes' },
  { value: 'confirmed', label: 'Confirmadas' },
  { value: 'cancelled', label: 'Canceladas' },
];

const LIMIT = 10;

function Acciones({ r, onCambiar }: { r: Reservation; onCambiar: (id: number, status: string) => void }) {
  if (r.status === 'cancelled') return null;
  return (
    <div className="flex justify-end gap-2">
      {r.status === 'pending' && (
        <button onClick={() => onCambiar(r.id, 'confirmed')} aria-label={`Confirmar la reserva ${r.id}`} className="btn btn-bosque btn-sm flex-1 xl:flex-none">Confirmar</button>
      )}
      <button onClick={() => onCambiar(r.id, 'cancelled')} aria-label={`Cancelar la reserva ${r.id}`} className="btn btn-linea btn-sm flex-1 xl:flex-none !text-err">Cancelar</button>
    </div>
  );
}


export default function AdminReservationsPage() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading,      setLoading]      = useState(true);
  const [error,        setError]        = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState('');
  const [dateFilter,   setDateFilter]   = useState('');
  const [search,       setSearch]       = useState('');
  const [page,         setPage]         = useState(1);
  const [total,        setTotal]        = useState<number | null>(null);
  const [hayMas,       setHayMas]       = useState(false);
  const [aviso,        setAviso]        = useState('');

  // El panel enlaza aquí con ?status=pending
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get('status');
    if (s && TABS.some(t => t.value === s)) setStatusFilter(s);
  }, []);

  const load = () => {
    setLoading(true);
    setError(null);
    reservationsApi.listAll({
      status: statusFilter || undefined,
      date:   dateFilter   || undefined,
      page,
      limit: LIMIT,
    }).then((res) => {
      setReservations(res.reservations);
      setTotal(res.total ?? null);
      setHayMas(res.total !== undefined ? page * LIMIT < res.total : res.reservations.length === LIMIT);
    }).catch((err) => setError(describeApiError(err))).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [statusFilter, dateFilter, page]); // eslint-disable-line react-hooks/exhaustive-deps

  const updateStatus = async (id: number, status: string) => {
    setAviso('');
    try {
      const { reservation } = await reservationsApi.update(id, { status });
      setReservations(prev => prev.map(r => r.id === id ? { ...r, ...reservation } : r));
    } catch (err) { setAviso(describeApiError(err)); }
  };

  const filtered = search
    ? reservations.filter(r =>
        (r.user_name  ?? '').toLowerCase().includes(search.toLowerCase()) ||
        (r.user_email ?? '').toLowerCase().includes(search.toLowerCase()))
    : reservations;


  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div className="flex max-w-full overflow-x-auto rounded-card border border-forest-200 bg-white p-1" role="group" aria-label="Filtrar por estado">
          {TABS.map(({ value, label }) => (
            <button
              key={value} aria-pressed={statusFilter === value}
              onClick={() => { setStatusFilter(value); setPage(1); }}
              className={`pastilla ${statusFilter === value ? 'bg-forest text-white' : 'text-forest hover:bg-forest-100'}`}
            >
              {label}
            </button>
          ))}
        </div>
        <input
          aria-label="Buscar en esta página por nombre o email" type="search" value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Nombre o email" className="campo min-w-[180px] flex-1 !min-h-[54px]"
        />
        <div className="flex items-center gap-2">
          <input
            aria-label="Filtrar por fecha" type="date" value={dateFilter}
            onChange={e => { setDateFilter(e.target.value); setPage(1); }} className="campo !w-auto !min-h-[54px]"
          />
          <button onClick={() => { setDateFilter(dateFilter ? '' : isoLocal(new Date())); setPage(1); }} className="btn btn-linea btn-sm !min-h-[54px]">
            {dateFilter ? 'Todas las fechas' : 'Hoy'}
          </button>
        </div>
      </div>

      {aviso && <p role="alert" className="aviso-error mb-4">{aviso}</p>}

      <div className="overflow-hidden tarjeta">
        {loading ? (
          <div role="status" className="space-y-3 p-5"><span className="sr-only">Cargando...</span>{[0, 1, 2, 3, 4].map(i => <div key={i} className="esqueleto h-[64px]" />)}</div>
        ) : error ? (
          <ErrorState message={error} onRetry={load} className="!rounded-none" />
        ) : filtered.length === 0 ? (
          <p className="p-14 text-center">No hay reservas.</p>
        ) : (
          <>
          {/* Por debajo de 1280 px la tabla no cabe entera: cada reserva pasa a ser una ficha */}
          <ul className="grid gap-px bg-forest-100 md:grid-cols-2 xl:hidden">
            {filtered.map(r => (
              <li key={r.id} className="flex flex-col bg-white p-5">
                <div className="flex items-start justify-between gap-3">
                  <p>
                    <span className="titulo mr-2.5 text-[24px] tabular-nums text-forest">{horaCorta(r.time)}</span>
                    <span className="text-[15px] text-texto">{formatDate(r.date)}</span>
                  </p>
                  <StatusBadge status={r.status} />
                </div>
                <p className="mt-2 font-bold">{r.user_name ?? '—'} <span className="font-normal text-tenue">#{r.id}</span></p>
                <p className="truncate text-[15px] text-tenue">{r.user_email ?? ''}</p>
                <p className="mt-2 text-[15px]">Mesa {r.table_number ?? r.table_id}, {r.guests} {r.guests === 1 ? 'persona' : 'personas'}</p>
                {r.notes && <p className="mt-1 text-[15px] text-texto">{r.notes}</p>}
                <div className="mt-auto pt-4 empty:hidden"><Acciones r={r} onCambiar={updateStatus} /></div>
              </li>
            ))}
          </ul>
          <div className="relative hidden overflow-x-auto xl:block">
            <table className="w-full min-w-[860px] text-left">
              <thead className="border-b border-forest-200 text-[15px]">
                <tr>
                  {['Fecha', 'Cliente', 'Mesa', 'Pers.', 'Estado', ''].map((h, i) => (
                    <th key={i} scope="col" className="px-5 py-4 font-bold">{h || <span className="sr-only">Acciones</span>}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-forest-100">
                {filtered.map(r => (
                  <tr key={r.id} className="hover:bg-forest-50">
                    <td className="whitespace-nowrap px-5 py-3.5">
                      <span className="titulo block titulo-sm text-forest tabular-nums">{horaCorta(r.time)}</span>
                      <span className="text-[15px]">{formatDate(r.date)}</span>
                    </td>
                    <td className="max-w-[320px] px-5 py-3.5">
                      <span className="block font-bold">{r.user_name ?? '—'} <span className="font-normal text-tenue">#{r.id}</span></span>
                      <span className="block text-[15px] text-tenue">{r.user_email ?? ''}</span>
                      {r.notes && <span className="mt-1 block text-[15px]">{r.notes}</span>}
                    </td>
                    <td className="px-5 py-3.5 font-bold tabular-nums">{r.table_number ?? r.table_id}</td>
                    <td className="px-5 py-3.5 font-bold tabular-nums">{r.guests}</td>
                    <td className="px-5 py-3.5"><StatusBadge status={r.status} /></td>
                    <td className="px-5 py-3.5">
                      <Acciones r={r} onCambiar={updateStatus} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          </>
        )}
        {!loading && !error && (page > 1 || hayMas) && (
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-forest-200 px-5 py-4">
            <p>{total !== null && `Del ${(page - 1) * LIMIT + 1} al ${Math.min(page * LIMIT, total)} de ${total}`}</p>
            <div className="flex items-center gap-3">
              <button onClick={() => setPage(p => p - 1)} disabled={page === 1} className="btn btn-linea btn-sm">Anterior</button>
              <span className="font-bold tabular-nums">Página {page}</span>
              <button onClick={() => setPage(p => p + 1)} disabled={!hayMas} className="btn btn-linea btn-sm">Siguiente</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
