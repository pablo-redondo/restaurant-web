'use client';

import { useCallback, useEffect, useState } from 'react';
import { reviewsApi, describeApiError } from '@/lib/api';
import type { Review } from '@/types';
import ErrorState from '@/components/ErrorState';
import StarRating from '@/components/StarRating';

const FILTROS = [
  { id: 'todas', label: 'Todas',   incluye: () => true },
  { id: '5',     label: '5 ★',     incluye: (n: number) => n === 5 },
  { id: '4',     label: '4 ★',     incluye: (n: number) => n === 4 },
  { id: '3',     label: '3 ★',     incluye: (n: number) => n === 3 },
  { id: '1-2',   label: '1 y 2 ★', incluye: (n: number) => n <= 2 },
];

export default function AdminReviewsPage() {
  const [reviews,   setReviews]   = useState<Review[]>([]);
  const [avg,       setAvg]       = useState<number | null>(null);
  const [total,     setTotal]     = useState(0);
  const [loading,   setLoading]   = useState(true);
  const [error,     setError]     = useState<string | null>(null);
  const [filtro,    setFiltro]    = useState('todas');
  const [search,    setSearch]    = useState('');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

  const load = useCallback(() => {
    setLoading(true);
    setError(null);
    reviewsApi.list({ limit: 100 }).then(({ reviews, average_rating, total }) => {
      setReviews(reviews);
      setAvg(average_rating !== null ? Number(average_rating) : null);
      setTotal(total ?? reviews.length);
    }).catch((err) => setError(describeApiError(err))).finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  if (loading) return (
    <div role="status" className="space-y-4">
      <span className="sr-only">Cargando reseñas...</span>
      {[0, 1, 2, 3].map(i => <div key={i} className="esqueleto h-[132px]" />)}
    </div>
  );
  if (error) return <ErrorState message={error} onRetry={load} />;

  const incluye = FILTROS.find(f => f.id === filtro)!.incluye;
  const q = search.toLowerCase();
  const lista = reviews
    .filter(r => incluye(r.rating) && (!q || `${r.comment ?? ''} ${r.user_name ?? ''}`.toLowerCase().includes(q)))
    .sort((a, b) => {
      const diff = new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      return sortOrder === 'newest' ? diff : -diff;
    });

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
      {/* Resumen y reparto por estrellas */}
      <aside className="rounded-card-lg bg-forest p-6 text-white lg:sticky lg:top-6">
        <p className="titulo text-[72px] !leading-none tabular-nums text-lime">{avg !== null ? avg.toFixed(1).replace('.', ',') : '—'}</p>
        <p className="mt-4 font-bold">de media en {total} {total === 1 ? 'reseña' : 'reseñas'}</p>
        <dl className="mt-6 space-y-2.5">
          {[5, 4, 3, 2, 1].map(n => {
            const cuantas = reviews.filter(r => r.rating === n).length;
            return (
              <div key={n} className="grid grid-cols-[34px_1fr_24px] items-center gap-2.5">
                <dt className="font-bold">{n} ★</dt>
                <dd className="contents">
                  <span className="h-3 overflow-hidden rounded-[4px] bg-white/15">
                    <span className="block h-full rounded-r-[4px] bg-lime" style={{ width: `${reviews.length ? (cuantas / reviews.length) * 100 : 0}%` }} />
                  </span>
                  <span className="text-right tabular-nums">{cuantas}</span>
                </dd>
              </div>
            );
          })}
        </dl>
      </aside>

      <div>
        <div className="mb-5 flex flex-wrap gap-3">
          <div className="flex max-w-full overflow-x-auto rounded-card border border-forest-200 bg-white p-1" role="group" aria-label="Filtrar por valoración">
            {FILTROS.map(f => (
              <button
                key={f.id} onClick={() => setFiltro(f.id)} aria-pressed={filtro === f.id}
                className={`pastilla ${filtro === f.id ? 'bg-forest text-white' : 'text-forest hover:bg-forest-100'}`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <input
            aria-label="Buscar reseña por texto o autor" type="search" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Texto o autor" className="campo min-w-[160px] flex-1 !min-h-[54px]"
          />
          <select aria-label="Orden" value={sortOrder} onChange={e => setSortOrder(e.target.value as 'newest' | 'oldest')} className="campo !w-auto !min-h-[54px]">
            <option value="newest">Más recientes</option>
            <option value="oldest">Más antiguas</option>
          </select>
        </div>

        {lista.length === 0 ? (
          <p className="tarjeta p-14 text-center">No hay reseñas.</p>
        ) : (
          <ul className="space-y-4">
            {lista.map(r => (
              <li key={r.id} className={`tarjeta p-6 ${r.rating <= 2 ? '!border-err/60' : ''}`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="titulo titulo-sm text-forest">{r.user_name ?? 'Cliente'}</p>
                  <StarRating value={r.rating} />
                </div>
                {r.comment && <p className="mt-3 max-w-[44em] text-texto">{r.comment}</p>}
                <p className="mt-3 text-[15px] text-tenue">
                  {new Date(r.created_at).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
