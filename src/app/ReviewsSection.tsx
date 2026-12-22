'use client';
import { useEffect, useMemo, useState } from 'react';
import { reviewsApi } from '@/lib/api';
import type { Review } from '@/types';

const TIMEOUT_MS   = 5000;
const PER_PAGE     = 3;      // máximo de reseñas visibles a la vez (en móvil, 1)
const ROTATE_MS    = 10000;  // cada cuánto pasa a las siguientes

type Status = 'loading' | 'done' | 'empty';

/** Estrellas decorativas. El valor real se expone aparte como texto accesible. */
function Stars({ rating, className = '' }: { rating: number; className?: string }) {
  const filled = Math.min(5, Math.max(0, Math.round(rating)));
  return (
    <span aria-hidden="true" className={`inline-flex gap-[2px] ${className}`}>
      {[0, 1, 2, 3, 4].map(i => (
        <span key={i} className={i < filled ? 'text-tomate' : 'text-linea'}>★</span>
      ))}
    </span>
  );
}

export default function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [avg,     setAvg]     = useState<number | null>(null);
  const [total,   setTotal]   = useState<number | null>(null);
  const [status,  setStatus]  = useState<Status>('loading');
  const [page,    setPage]    = useState(0);
  const [paused,  setPaused]  = useState(false);
  const [perPage, setPerPage] = useState(PER_PAGE);

  // En móvil, tres comandas apiladas harían la sección larguísima: va de una en una.
  useEffect(() => {
    const mq = window.matchMedia?.('(max-width: 639px)');
    if (!mq) return;
    const ajustar = () => { setPerPage(mq.matches ? 1 : PER_PAGE); setPage(0); };
    ajustar();
    mq.addEventListener('change', ajustar);
    return () => mq.removeEventListener('change', ajustar);
  }, []);

  useEffect(() => {
    let cancelled = false;

    // Si el API tarda más de 5s, desaparecer limpiamente
    const timer = setTimeout(() => {
      if (!cancelled) setStatus('empty');
    }, TIMEOUT_MS);

    reviewsApi.list({ limit: 9 })
      .then(({ reviews, average_rating, total }) => {
        if (cancelled) return;
        clearTimeout(timer);
        if (reviews.length > 0) {
          setReviews(reviews);
          setAvg(average_rating !== null ? Number(average_rating) : null);
          setTotal(total ?? null);
          setStatus('done');
        } else {
          setStatus('empty');
        }
      })
      .catch(() => {
        if (!cancelled) { clearTimeout(timer); setStatus('empty'); }
      });

    return () => { cancelled = true; clearTimeout(timer); };
  }, []);

  // Grupos de hasta 3: cada uno es una "diapositiva" del carrusel.
  const pages = useMemo(() => {
    const out: Review[][] = [];
    for (let i = 0; i < reviews.length; i += perPage) out.push(reviews.slice(i, i + perPage));
    return out;
  }, [reviews, perPage]);

  const hasCarousel = pages.length > 1;

  // Rotación automática. Se detiene al pasar el ratón o al enfocar con teclado,
  // y se desactiva si el usuario pide movimiento reducido.
  const pagesLen = pages.length;
  useEffect(() => {
    if (!hasCarousel || paused) return;
    if (typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const id = setInterval(() => setPage(p => (p + 1) % pagesLen), ROTATE_MS);
    return () => clearInterval(id);
  }, [hasCarousel, paused, pagesLen]);

  // Sin reseñas o timeout → ocultar la sección entera (cabecera incluida).
  if (status === 'empty') return null;

  if (status === 'loading') {
    return (
      <section className="margen bg-rosa py-12">
        <p className="mx-auto max-w-sala font-bold">Cargando reseñas…</p>
      </section>
    );
  }

  // Sin carrusel, la rejilla se ajusta al número real para no dejar huecos.
  const visible = pages[0] ?? [];
  const gridCols = hasCarousel || visible.length >= 3
    ? 'sm:grid-cols-3'
    : visible.length === 2
      ? 'sm:grid-cols-2 max-w-[860px] mx-auto'
      : 'max-w-[460px] mx-auto';

  // Cada reseña es una comanda colgada en el pase de cocina.
  const renderCard = (r: Review, i: number) => {
    const date = new Date(r.created_at).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
    const giro = ['-rotate-[1.6deg]', 'rotate-[1deg]', '-rotate-[.6deg]'][i % 3];

    return (
      <figure
        key={r.id}
        className={`comanda flex h-full origin-top flex-col px-6 pb-8 pt-9 transition-transform duration-500 hover:rotate-0 ${giro}`}
      >
        <div className="mb-3 flex items-center justify-between border-b-2 border-dashed border-linea pb-3">
          <Stars rating={r.rating} className="text-[20px] leading-none" />
          <span className="sr-only">{r.rating} de 5 estrellas.</span>
          <span className="text-[14px] text-tinta-suave first-letter:uppercase">{date}</span>
        </div>
        {r.comment && (
          <blockquote className="mb-4 line-clamp-4 flex-1 text-[17px] leading-[1.45]">{r.comment}</blockquote>
        )}
        <figcaption className="cartel mt-auto truncate text-[26px] !leading-[1.1]">{r.user_name ?? 'Cliente'}</figcaption>
      </figure>
    );
  };

  return (
    <section className="margen overflow-hidden bg-rosa py-14 sm:py-16">
      <div className="mx-auto max-w-sala">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <h2 className="cartel cartel-md">Lo que sale de la mesa</h2>
          {avg !== null && (
            <p className="flex items-center gap-3">
              <span className="cartel text-[56px] tabular-nums text-tomate">{avg.toFixed(1).replace('.', ',')}</span>
              <span className="leading-tight">
                <span className="sr-only">Valoración media {avg.toFixed(1)} sobre 5. </span>
                <span className="font-bold">de 5</span><br />
                {total !== null ? `en ${total} ${total === 1 ? 'reseña' : 'reseñas'}` : 'en reseñas'}
              </span>
            </p>
          )}
        </div>

        <div className="relative">
          {/* el riel del pase, del que cuelgan las comandas */}
          <div aria-hidden="true" className="absolute inset-x-0 top-0 z-10 h-[14px] rounded-full bg-tinta" />

          {hasCarousel ? (
            <div
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocusCapture={() => setPaused(true)}
              onBlurCapture={() => setPaused(false)}
            >
              <div
                className="-mx-3 overflow-hidden pb-3 pt-[5px]"
                role="region"
                aria-roledescription="carrusel"
                aria-label="Reseñas de clientes"
              >
                <div
                  className="flex transition-transform duration-700 ease-[cubic-bezier(.6,0,.2,1)]"
                  style={{ transform: `translateX(-${page * 100}%)` }}
                >
                  {pages.map((group, gi) => (
                    <div
                      key={gi}
                      className="grid w-full shrink-0 items-stretch gap-4 px-5 sm:grid-cols-3 sm:gap-6"
                      aria-hidden={gi !== page}
                    >
                      {group.map(renderCard)}
                    </div>
                  ))}
                </div>
              </div>

              {/* Paginación: además de indicar, permite saltar de grupo */}
              <div className="mt-3 flex items-center justify-center">
                {pages.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setPage(i)}
                    aria-label={perPage === 1 ? `Ver reseña ${i + 1}` : `Ver reseñas ${i * perPage + 1} a ${Math.min((i + 1) * perPage, reviews.length)}`}
                    aria-current={i === page}
                    className="group grid h-11 min-w-[36px] place-items-center px-1"
                  >
                    <span className={`block h-3 rounded-full transition-all duration-300 ${i === page ? 'w-10 bg-tinta' : 'w-3 bg-tinta/30 group-hover:bg-tinta/60'}`} />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className={`grid items-stretch gap-4 px-2 pt-[5px] sm:gap-6 ${gridCols}`}>
              {visible.map(renderCard)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
