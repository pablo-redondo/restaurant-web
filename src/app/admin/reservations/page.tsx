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
        <div className="flex max-w-full overflow-x-auto rounded-full bg-white p-1.5" role="group" aria-label="Filtrar por estado">
          {TABS.map(({ value, label }) => (
            <button
              key={value} aria-pressed={statusFilter === value}
              onClick={() => { setStatusFilter(value); setPage(1); }}
              className={`min-h-[42px] shrink-0 rounded-full px-4 text-[16px] font-bold transition-colors ${statusFilter === value ? 'bg-tinta text-white' : 'hover:bg-[#EEF2F0]'}`}
            >
              {label}
            </button>
          ))}
        </div>
        <input
          aria-label="Buscar en esta página por nombre o email" type="search" value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Nombre o email" className="campo min-w-[180px] flex-1 !rounded-full !px-5"
        />
        <div className="flex items-center gap-2">
          <input
            aria-label="Filtrar por fecha" type="date" value={dateFilter}
            onChange={e => { setDateFilter(e.target.value); setPage(1); }} className="campo !w-auto !rounded-full !px-5"
          />
          <button onClick={() => { setDateFilter(dateFilter ? '' : isoLocal(new Date())); setPage(1); }} className="btn btn-linea btn-sm !min-h-[54px]">
            {dateFilter ? 'Todas las fechas' : 'Hoy'}
          </button>
        </div>
      </div>

      {aviso && <p role="alert" className="aviso-error mb-4">{aviso}</p>}

      <div className="overflow-hidden rounded-ficha bg-white">
        {loading ? (
          <p role="status" className="p-14 text-center font-bold">Cargando...</p>
        ) : error ? (
          <ErrorState message={error} onRetry={load} className="!rounded-none" />
        ) : filtered.length === 0 ? (
          <p className="p-14 text-center">No hay reservas.</p>
        ) : (
          <div className="relative overflow-x-auto">
            <table className="w-full min-w-[860px] text-left">
              <thead className="border-b-2 border-linea text-[15px]">
                <tr>
                  {['Fecha', 'Cliente', 'Mesa', 'Pers.', 'Estado', ''].map((h, i) => (
                    <th key={i} scope="col" className="px-5 py-4 font-bold">{h || <span className="sr-only">Acciones</span>}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-[#EEF2F0]">
                {filtered.map(r => (
                  <tr key={r.id} className="hover:bg-[#F8FAF9]">
                    <td className="whitespace-nowrap px-5 py-3.5">
                      <span className="cartel block text-[28px] tabular-nums">{horaCorta(r.time)}</span>
                      <span className="text-[15px]">{formatDate(r.date)}</span>
                    </td>
                    <td className="max-w-[320px] px-5 py-3.5">
                      <span className="block font-bold">{r.user_name ?? '—'} <span className="font-normal text-tinta-suave">#{r.id}</span></span>
                      <span className="block text-[15px] text-tinta-suave">{r.user_email ?? ''}</span>
                      {r.notes && <span className="mt-1 block text-[15px]">{r.notes}</span>}
                    </td>
                    <td className="px-5 py-3.5 font-bold tabular-nums">{r.table_number ?? r.table_id}</td>
                    <td className="px-5 py-3.5 font-bold tabular-nums">{r.guests}</td>
                    <td className="px-5 py-3.5"><StatusBadge status={r.status} /></td>
                    <td className="px-5 py-3.5">
                      <div className="flex justify-end gap-2">
                        {r.status === 'pending' && (
                          <button onClick={() => updateStatus(r.id, 'confirmed')} className="btn btn-tinta btn-sm">Confirmar</button>
                        )}
                        {r.status !== 'cancelled' && (
                          <button onClick={() => updateStatus(r.id, 'cancelled')} className="btn btn-linea btn-sm text-tomate-hondo">Cancelar</button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {!loading && !error && (page > 1 || hayMas) && (
          <div className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-linea px-5 py-4">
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
