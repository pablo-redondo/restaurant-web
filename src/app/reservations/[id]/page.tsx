'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { reservationsApi, reviewsApi, describeApiError } from '@/lib/api';
import { fechaLarga, horaCorta } from '@/lib/fechas';
import type { Reservation } from '@/types';
import StatusBadge from '@/components/StatusBadge';
import StarRating from '@/components/StarRating';
import DialogoConfirmar from '@/components/DialogoConfirmar';
import MesaPlano from '@/components/MesaPlano';
import BackButton from '@/components/BackButton';

export default function ReservationDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [reservation, setReservation] = useState<Reservation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cancelling, setCancelling] = useState(false);
  const [preguntar, setPreguntar] = useState(false);
  const [errorCancelar, setErrorCancelar] = useState('');

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewError, setReviewError] = useState('');
  const [reviewDone, setReviewDone] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) { router.push('/login'); return; }
    if (!user) return;
    reservationsApi.get(Number(id))
      .then(({ reservation }) => setReservation(reservation))
      .catch((e) => setError(e?.error ?? 'No encontrado'))
      .finally(() => setLoading(false));
  }, [id, user, authLoading, router]);

  const handleCancel = async () => {
    if (!reservation) return;
    setErrorCancelar('');
    setCancelling(true);
    try {
      const { reservation: updated } = await reservationsApi.update(reservation.id, { status: 'cancelled' });
      setReservation(updated);
    } catch (err) { setErrorCancelar(describeApiError(err)); }
    finally { setCancelling(false); }
  };

  const handleReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reservation || rating === 0) return;
    setReviewLoading(true);
    setReviewError('');
    try {
      await reviewsApi.create({ reservation_id: reservation.id, rating, comment: comment || undefined });
      setReviewDone(true);
    } catch (err: unknown) {
      const e = err as { error?: string };
      setReviewError(e?.error ?? 'Error al enviar la reseña');
    } finally { setReviewLoading(false); }
  };

  if (authLoading || loading) {
    return (
      <div role="status" className="grid min-h-[calc(100svh-72px)] place-content-center justify-items-center gap-6 bg-salvia text-texto">
        <MesaPlano plazas={4} className="animate-pulse" />
        <p>Cargando tu reserva...</p>
      </div>
    );
  }
  if (error) {
    return (
      <div className="margen grid min-h-[calc(100svh-72px)] bg-salvia place-content-center justify-items-center gap-6 text-center">
        <p role="alert" className="titulo titulo-md text-forest">{error}</p>
        <Link href="/reservations/me" className="btn btn-bosque">Ver mis reservas</Link>
      </div>
    );
  }
  if (!reservation) return null;

  const cancelada = reservation.status === 'cancelled';

  return (
    <div className="min-h-[calc(100svh-72px)] bg-salvia">
      <header className="margen bg-forest pb-24 pt-8 text-white sm:pt-12">
        <div className="sala">
          <BackButton onClick={() => router.back()} className="mb-5 text-forest-200" />
          <div className="flex items-end justify-between gap-8">
            <div>
              <h1 className="titulo titulo-lg first-letter:uppercase">{fechaLarga(reservation.date)}</h1>
              <p className="titulo titulo-md mt-3 text-lime">a las {horaCorta(reservation.time)}</p>
            </div>
            <MesaPlano plazas={reservation.guests} mesa={cancelada ? '#2A4A38' : '#C8DC2E'} silla={cancelada ? '#2A4A38' : '#7AAD94'} className="hidden h-[116px] max-w-[45%] shrink-0 md:block lg:h-[136px]" />
          </div>
        </div>
      </header>

      <div className="margen -mt-12 pb-20">
        <div className={`sala grid items-start gap-6 ${reservation.status === 'confirmed' ? 'lg:grid-cols-2' : ''}`}>
          <div className={`tarjeta p-6 sm:p-8 ${reservation.status === 'confirmed' ? '' : 'w-full max-w-[640px]'}`}>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-4">
              <h2 className="titulo titulo-sm text-forest">Reserva #{reservation.id}</h2>
              <StatusBadge status={reservation.status} />
            </div>
            <dl className="divide-y divide-forest-100">
              {[
                { label: 'Fecha', value: fechaLarga(reservation.date, true) },
                { label: 'Hora', value: horaCorta(reservation.time) },
                { label: 'Comensales', value: reservation.guests },
                { label: 'Mesa', value: reservation.table_number ?? reservation.table_id },
                ...(reservation.notes ? [{ label: 'Notas', value: reservation.notes }] : []),
              ].map(({ label, value }) => (
                <div key={label} className="flex min-h-[54px] items-center justify-between gap-6 py-3 text-[16px]">
                  <dt className="text-tenue">{label}</dt>
                  <dd className="text-right font-semibold text-forest">{value}</dd>
                </div>
              ))}
            </dl>
            {!cancelada && (
              <button type="button" onClick={() => setPreguntar(true)} disabled={cancelling} className="btn btn-sm mt-5 border border-err/40 text-err hover:bg-err/5">
                {cancelling ? 'Cancelando...' : 'Cancelar reserva'}
              </button>
            )}
            {errorCancelar && <p role="alert" className="aviso-error mt-4">{errorCancelar}</p>}
            <DialogoConfirmar
              abierto={preguntar} onCerrar={() => setPreguntar(false)} onConfirmar={handleCancel}
              titulo="¿Cancelar la reserva?"
              texto={`Perderás la mesa del ${fechaLarga(reservation.date)} a las ${horaCorta(reservation.time)}. No se puede deshacer.`}
              confirmar="Cancelar reserva" volver="Mantenerla"
            />
          </div>

            {reservation.status === 'confirmed' && (
              <div className="tarjeta p-6 sm:p-8">
                <h2 className="titulo titulo-sm mb-5 text-forest">
                  {reservation.review_id ? 'Tu reseña' : 'Deja tu reseña'}
                </h2>
                {reviewDone ? (
                  <p role="status" className="font-semibold text-forest">¡Gracias por tu valoración!</p>
                ) : reservation.review_id ? (
                  <div className="space-y-3">
                    <StarRating value={reservation.review_rating ?? 0} size="lg" />
                    {reservation.review_comment && <p className="text-texto">{reservation.review_comment}</p>}
                    <p className="text-[15px] text-tenue">Ya has valorado esta visita. Solo se admite una reseña por reserva.</p>
                  </div>
                ) : (
                  <form onSubmit={handleReview} className="space-y-5">
                    <fieldset>
                      <legend className="campo-label !mb-0">Valoración</legend>
                      <StarRating value={rating} onChange={setRating} size="lg" />
                    </fieldset>
                    <div>
                      <label htmlFor="review-comment" className="campo-label">Comentario (opcional)</label>
                      <textarea
                        id="review-comment" rows={3} maxLength={1000}
                        value={comment} onChange={(e) => setComment(e.target.value)}
                        className="campo resize-none" placeholder="Cuéntanos cómo fue"
                      />
                    </div>
                    {reviewError && <p role="alert" className="aviso-error">{reviewError}</p>}
                    <button type="submit" disabled={reviewLoading || rating === 0} className="btn btn-bosque">
                      {reviewLoading ? 'Enviando...' : 'Enviar reseña'}
                    </button>
                  </form>
                )}
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
