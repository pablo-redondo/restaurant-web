'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { reviewsApi } from '@/lib/api';
import type { Review } from '@/types';
import AnimateIn from '@/components/AnimateIn';

const TIMEOUT_MS   = 20000;  // la API puede tardar en despertar
const PER_PAGE     = 3;      // reseñas visibles a la vez (una en el móvil)
const ROTATE_MS    = 10000;  // cada cuánto pasa a las siguientes

type Status = 'loading' | 'done' | 'empty';

/** Estrellas decorativas. El valor real se expone aparte como texto accesible. */
function Stars({ rating, className = '' }: { rating: number; className?: string }) {
  const filled = Math.min(5, Math.max(0, Math.round(rating)));
  return (
    <span aria-hidden="true" className={`inline-flex gap-[3px] ${className}`}>
      {[0, 1, 2, 3, 4].map(i => (
        <span key={i} className={i < filled ? 'text-[#8A9C1E]' : 'text-[#C9D2C6]'}>★</span>
      ))}
    </span>
  );
}

function Resena({ r }: { r: Review }) {
  const date = new Date(r.created_at).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
  return (
    <figure className="flex h-full flex-col rounded-card-lg border border-[#E0DCD0] bg-white p-6">
      <Stars rating={r.rating} className="mb-4 text-[17px]" />
      <span className="sr-only">{r.rating} de 5 estrellas.</span>
      {r.comment && (
        <blockquote className="mb-5 line-clamp-4 flex-1 text-[17px] leading-[1.6] text-forest">&ldquo;{r.comment}&rdquo;</blockquote>
      )}
      <figcaption className="mt-auto flex items-baseline justify-between gap-x-3 sm:max-lg:flex-col border-t border-[#EFEDE5] pt-4">
        <span className="max-w-full truncate font-semibold text-forest">{r.user_name ?? 'Cliente'}</span>
        <span className="shrink-0 text-[14px] text-tenue first-letter:uppercase">{date}</span>
      </figcaption>
    </figure>
  );
}

/** Carrusel sobre scroll nativo: se puede arrastrar con el dedo y avanza solo. */
function Carrusel({ reviews }: { reviews: Review[] }) {
  const pista = useRef<HTMLUListElement>(null);
  const [porPagina, setPorPagina] = useState(PER_PAGE);
  const [page, setPage] = useState(0);
  const [encima, setEncima] = useState(false);   // ratón o foco sobre las reseñas
  const [parado, setParado] = useState(false);   // botón de pausa

  const total = Math.ceil(reviews.length / porPagina);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 640px)');
    const medir = () => setPorPagina(mq.matches ? PER_PAGE : 1);
    medir();
    mq.addEventListener('change', medir);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setParado(true);
    return () => mq.removeEventListener('change', medir);
  }, []);

  const destino = useCallback((i: number) => {
    const el = pista.current;
    const tarjeta = el?.children[i * porPagina] as HTMLElement | undefined;
    if (!el || !tarjeta) return 0;
    return Math.min(tarjeta.offsetLeft - (el.children[0] as HTMLElement).offsetLeft, el.scrollWidth - el.clientWidth);
  }, [porPagina]);

  const irA = useCallback((i: number) => {
    const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    pista.current?.scrollTo({ left: destino(i), behavior: suave ? 'smooth' : 'instant' });
  }, [destino]);

  const alDesplazar = () => {
    const x = pista.current?.scrollLeft ?? 0;
    let cerca = 0;
    for (let i = 1; i < total; i++) if (Math.abs(destino(i) - x) < Math.abs(destino(cerca) - x)) cerca = i;
    setPage(cerca);
  };

  // `page` entre las dependencias: si alguien pasa a mano, los 10 segundos vuelven a empezar.
  useEffect(() => {
    if (encima || parado) return;
    const id = setTimeout(() => irA((page + 1) % total), ROTATE_MS);
    return () => clearTimeout(id);
  }, [encima, parado, page, total, irA]);

  return (
    <div
      role="region" aria-roledescription="carrusel" aria-label="Reseñas de clientes"
      onPointerEnter={e => { if (e.pointerType === 'mouse') setEncima(true); }} onPointerLeave={() => setEncima(false)}
      onFocusCapture={e => { if (e.target.matches(':focus-visible')) setEncima(true); }} onBlurCapture={() => setEncima(false)}
    >
      <ul
        ref={pista} onScroll={alDesplazar} tabIndex={0} aria-label="Reseñas"
        className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map(r => (
          <li key={r.id} className="w-full shrink-0 snap-start sm:w-[calc((100%-2rem)/3)]"><Resena r={r} /></li>
        ))}
      </ul>

      <div className="mt-5 flex items-center justify-center gap-1">
        {Array.from({ length: total }, (_, i) => (
          <button
            key={i} type="button" onClick={() => irA(i)} aria-current={i === page ? 'true' : undefined}
            aria-label={porPagina === 1 ? `Ver reseña ${i + 1} de ${reviews.length}` : `Ver reseñas ${i * porPagina + 1} a ${Math.min((i + 1) * porPagina, reviews.length)}`}
            className="group grid h-8 min-w-[24px] place-items-center"
          >
            <span className={`block h-[6px] rounded-full transition-[width,background-color] duration-300 ${i === page ? 'w-7 bg-forest' : 'w-[6px] bg-[#8E998F] group-hover:bg-forest'}`} />
          </button>
        ))}
        <button type="button" onClick={() => setParado(p => !p)} aria-label={parado ? 'Reanudar el paso automático' : 'Pausar el paso automático'}
          className="ml-2 grid h-8 w-8 place-items-center rounded-btn text-forest transition-colors hover:bg-white">
          <svg aria-hidden="true" width="12" height="14" viewBox="0 0 12 14" fill="currentColor">
            {parado ? <path d="M1 0v14l11-7z" /> : <path d="M0 0h4v14H0zM8 0h4v14H8z" />}
          </svg>
        </button>
      </div>
    </div>
  );
}

export default function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [avg,     setAvg]     = useState<number | null>(null);
  const [total,   setTotal]   = useState<number | null>(null);
  const [status,  setStatus]  = useState<Status>('loading');

  useEffect(() => {
    let cancelled = false;

    // Si la API no llega a responder, la sección desaparece sin dejar rastro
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

  if (status === 'empty') return null;

  // Sin carrusel, la rejilla se ajusta al número real para no dejar huecos.
  const rejilla = ['', 'max-w-[560px]', 'max-w-[800px] sm:grid-cols-2', 'sm:grid-cols-3'][reviews.length] ?? '';

  return (
    <section className="margen bg-crema py-14 sm:py-[68px]">
      <div className="sala">
        <AnimateIn className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <h2 className="titulo titulo-md text-forest">Nuestros clientes</h2>
          {avg !== null && (
            <div className="flex items-center gap-3.5">
              <p className="titulo text-[42px] !leading-none tabular-nums text-forest">{avg.toFixed(1).replace('.', ',')}</p>
              <div className="leading-tight">
                <Stars rating={avg} className="text-[15px]" />
                <p className="mt-1 text-[14px] text-tenue">
                  <span className="sr-only">Valoración media {avg.toFixed(1)} sobre 5. </span>
                  {total !== null
                    ? `${total} ${total === 1 ? 'reseña verificada' : 'reseñas verificadas'}`
                    : 'Reseñas verificadas'}
                </p>
              </div>
            </div>
          )}
        </AnimateIn>

        {status === 'loading' ? (
          <div role="status" className="grid gap-4 sm:grid-cols-3">
            <span className="sr-only">Cargando reseñas…</span>
            {[0, 1, 2].map(i => <div key={i} className={`esqueleto h-[232px] ${i ? 'hidden sm:block' : ''}`} />)}
          </div>
        ) : reviews.length > PER_PAGE ? (
          <Carrusel reviews={reviews} />
        ) : (
          <div className={`grid gap-4 ${rejilla}`}>{reviews.map(r => <Resena key={r.id} r={r} />)}</div>
        )}
      </div>
    </section>
  );
}
