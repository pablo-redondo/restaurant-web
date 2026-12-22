'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { reservationsApi, reviewsApi } from '@/lib/api';
import { fechaLarga, horaCorta } from '@/lib/fechas';
import type { Reservation } from '@/types';
import MesaVista from '@/components/mesa/MesaVista';
import StatusBadge from '@/components/StatusBadge';
import StarRating from '@/components/StarRating';
import BackButton from '@/components/BackButton';

export default function ReservationDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [reservation, setReservation] = useState<Reservation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cancelling, setCancelling] = useState(false);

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
    if (!reservation || !confirm('¿Cancelar esta reserva?')) return;
    setCancelling(true);
    try {
      const { reservation: updated } = await reservationsApi.update(reservation.id, { status: 'cancelled' });
      setReservation(updated);
    } catch { alert('Error al cancelar'); }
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
    return <p role="status" className="grid min-h-[90vh] place-items-center font-bold">Cargando...</p>;
  }
  if (error) {
    return (
      <div className="margen grid min-h-[90vh] place-content-center justify-items-center gap-6 text-center">
        <p role="alert" className="cartel cartel-md">{error}</p>
        <Link href="/reservations/me" className="btn btn-tinta">Ver mis reservas</Link>
      </div>
    );
  }
  if (!reservation) return null;

  const cancelada = reservation.status === 'cancelled';

  return (
    <section className={`margen min-h-[100svh] pb-24 pt-28 sm:pt-32 ${cancelada ? 'bg-[#E6EBE8]' : 'bg-rosa'}`}>
      <div className="mx-auto max-w-[1040px]">
        <BackButton onClick={() => router.back()} className="mb-8" />

        <div className="grid items-start gap-10 lg:grid-cols-[1fr_400px] lg:gap-16">
          <div>
            <h1 className="cartel cartel-lg first-letter:uppercase">{fechaLarga(reservation.date)}</h1>
            <p className="cartel cartel-md mt-3 text-tomate">a las {horaCorta(reservation.time)}</p>
            <MesaVista comensales={reservation.guests} mesa={cancelada ? '#C3CEC8' : '#DB2A1A'} className="mt-10 max-h-[260px] max-w-full" />

            {reservation.status === 'confirmed' && (
              <div className="mt-12 rounded-ficha bg-white p-6 sm:p-9">
                <h2 className="cartel cartel-sm mb-5">
                  {reservation.review_id ? 'Tu reseña' : 'Deja tu reseña'}
                </h2>
                {reviewDone ? (
                  <p role="status" className="font-bold">¡Gracias por tu valoración!</p>
                ) : reservation.review_id ? (
                  <div className="space-y-3">
                    <StarRating value={reservation.review_rating ?? 0} size="lg" />
                    {reservation.review_comment && <p>{reservation.review_comment}</p>}
                    <p className="text-[15px] text-tinta-suave">Ya has valorado esta visita. Solo se admite una reseña por reserva.</p>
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
                    <button type="submit" disabled={reviewLoading || rating === 0} className="btn btn-tinta">
                      {reviewLoading ? 'Enviando...' : 'Enviar reseña'}
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>

          <div className="comanda px-7 pb-10 pt-10 lg:sticky lg:top-28">
            <div className="flex items-start justify-between gap-4 border-b-2 border-dashed border-linea pb-5">
              <p className="cartel text-[34px]">Reserva #{reservation.id}</p>
              <StatusBadge status={reservation.status} />
            </div>
            <dl className="divide-y-2 divide-dashed divide-linea">
              {[
                { label: 'Fecha', value: fechaLarga(reservation.date, true) },
                { label: 'Hora', value: horaCorta(reservation.time) },
                { label: 'Comensales', value: reservation.guests },
                { label: 'Mesa', value: reservation.table_number ?? reservation.table_id },
                ...(reservation.notes ? [{ label: 'Notas', value: reservation.notes }] : []),
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between gap-6 py-3.5">
                  <dt>{label}</dt>
                  <dd className="text-right font-bold">{value}</dd>
                </div>
              ))}
            </dl>
            {!cancelada && (
              <button onClick={handleCancel} disabled={cancelling} className="btn btn-linea btn-sm mt-4 w-full text-tomate-hondo">
                {cancelling ? 'Cancelando...' : 'Cancelar reserva'}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
