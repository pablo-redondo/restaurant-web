'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { reservationsApi, tablesApi, reviewsApi, describeApiError } from '@/lib/api';
import { horaCorta, isoLocal } from '@/lib/fechas';
import type { Reservation } from '@/types';
import ErrorState from '@/components/ErrorState';
import StatusBadge from '@/components/StatusBadge';

const DIAS = 7;

interface Dia { iso: string; etiqueta: string; numero: number; comensales: number; reservas: number }

interface Panel {
  hoy: Reservation[];
  semana: Dia[];
  pendientes: number;
  mesas: { activas: number; total: number };
  nota: number | null;
  resenas: number;
}

const vivas = (rs: Reservation[]) => rs.filter(r => r.status !== 'cancelled');
const comensales = (rs: Reservation[]) => rs.reduce((n, r) => n + r.guests, 0);

export default function AdminDashboard() {
  const [panel, setPanel] = useState<Panel | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    setError(null);
    const fechas = Array.from({ length: DIAS }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() + i);
      return d;
    });
    Promise.all([
      Promise.all(fechas.map(d => reservationsApi.listAll({ date: isoLocal(d), limit: 100 }))),
      reservationsApi.listAll({ status: 'pending', limit: 100 }),
      tablesApi.list({ includeInactive: true }),
      reviewsApi.list({ limit: 100 }),
    ]).then(([porDia, pendientes, mesas, resenas]) => {
      setPanel({
        hoy: vivas(porDia[0].reservations).sort((a, b) => a.time.localeCompare(b.time)),
        semana: porDia.map((r, i) => ({
          iso: isoLocal(fechas[i]),
          etiqueta: i === 0 ? 'Hoy' : fechas[i].toLocaleDateString('es-ES', { weekday: 'short' }),
          numero: fechas[i].getDate(),
          comensales: comensales(vivas(r.reservations)),
          reservas: vivas(r.reservations).length,
        })),
        pendientes: pendientes.total ?? pendientes.reservations.length,
        mesas: { activas: mesas.tables.filter(t => t.is_active).length, total: mesas.tables.length },
        nota: resenas.average_rating !== null ? Number(resenas.average_rating) : null,
        resenas: resenas.total ?? resenas.reviews.length,
      });
    }).catch((err) => setError(describeApiError(err)));
  }, []);

  useEffect(() => { load(); }, [load]);

  if (error) return <ErrorState message={error} onRetry={load} />;
  if (!panel) return (
    <div role="status" className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
      <span className="sr-only">Cargando el día...</span>
      {[0, 1, 2, 3].map(i => <div key={i} className="esqueleto h-[136px]" />)}
      {[4, 5].map(i => <div key={i} className="esqueleto col-span-2 h-[340px]" />)}
    </div>
  );

  const max = Math.max(1, ...panel.semana.map(d => d.comensales));

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
      {/* Cifras del día */}
      {[
        { label: 'Reservas hoy', valor: panel.hoy.length, nota: `${comensales(panel.hoy)} comensales`, clase: 'bg-forest text-white border-forest', href: undefined },
        { label: 'Pendientes', valor: panel.pendientes, nota: 'por confirmar', clase: panel.pendientes ? 'bg-[#FCEFCB] border-[#E6CF8E] text-forest' : 'bg-white border-forest-200 text-forest', href: '/admin/reservations?status=pending' },
        { label: 'Mesas activas', valor: panel.mesas.activas, nota: `de ${panel.mesas.total}`, clase: 'bg-white border-forest-200 text-forest', href: '/admin/tables' },
        { label: 'Valoración media', valor: panel.nota !== null ? panel.nota.toFixed(1).replace('.', ',') : '—', nota: `en ${panel.resenas} ${panel.resenas === 1 ? 'reseña' : 'reseñas'}`, clase: 'bg-white border-forest-200 text-forest', href: '/admin/reviews' },
      ].map(({ label, valor, nota, clase, href }) => {
        const contenido = (
          <>
            <span className="block text-[15px] font-semibold">{label}</span>
            <span className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="titulo text-[44px] sm:text-[52px] !leading-none tabular-nums">{valor}</span>
              <span>{nota}</span>
            </span>
          </>
        );
        const c = `block min-w-0 rounded-card-lg border p-5 sm:p-6 ${clase}`;
        return href
          ? <Link key={label} href={href} className={`${c} transition-colors hover:!border-forest`}>{contenido}</Link>
          : <div key={label} className={c}>{contenido}</div>;
      })}

      {/* Próximos siete días */}
      <section className="col-span-2 min-w-0 tarjeta p-5 sm:p-6">
        <h2 className="titulo titulo-sm text-forest">Comensales, próximos 7 días</h2>
        <ol className="mt-8 grid h-[240px] grid-cols-7 gap-2 sm:gap-4">
          {panel.semana.map((d, i) => (
            <li key={d.iso} className="group relative flex h-full flex-col justify-end text-center">
              <span className="mb-1.5 font-bold tabular-nums">{d.comensales}</span>
              <span
                className={`mx-auto block w-full max-w-[44px] rounded-t-[4px] ${i === 0 ? 'bg-lime' : 'bg-forest'}`}
                style={{ height: `${(d.comensales / max) * 66}%`, minHeight: 3 }}
              />
              <span className={`border-t border-forest-200 pt-2 text-[15px] ${i === 0 ? 'font-bold' : ''}`}><span className="block leading-tight">{d.etiqueta}</span><span className="block leading-tight">{d.numero}</span></span>
              <span role="tooltip" className="pointer-events-none absolute -top-3 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-btn bg-forest px-3 py-1 text-[14px] text-white opacity-0 transition-opacity group-hover:opacity-100">
                {d.reservas} {d.reservas === 1 ? 'reserva' : 'reservas'}
              </span>
              <span className="sr-only">, {d.reservas} reservas</span>
            </li>
          ))}
        </ol>
      </section>

      {/* El servicio de hoy */}
      <section className="col-span-2 min-w-0 tarjeta p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="titulo titulo-sm text-forest">El servicio de hoy</h2>
          <Link href="/admin/reservations" className="enlace">Ver todas</Link>
        </div>
        {panel.hoy.length === 0 ? (
          <p className="py-12 text-center">Sin reservas para hoy.</p>
        ) : (
          <ul className="max-h-[270px] divide-y divide-forest-100 overflow-y-auto">
            {panel.hoy.map(r => (
              <li key={r.id} className="flex items-center gap-4 py-3">
                <span className="titulo w-[70px] shrink-0 text-[20px] text-forest tabular-nums">{horaCorta(r.time)}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-bold">{r.user_name ?? `Reserva #${r.id}`}</span>
                  <span className="block text-[15px] text-tenue">Mesa {r.table_number ?? r.table_id}, {r.guests} pers.</span>
                </span>
                <StatusBadge status={r.status} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
