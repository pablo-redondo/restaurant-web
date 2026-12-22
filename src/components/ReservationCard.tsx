import Link from 'next/link';
import type { Reservation } from '@/types';
import { fechaLarga, horaCorta } from '@/lib/fechas';
import StatusBadge from './StatusBadge';

export default function ReservationCard({ reservation: r }: { reservation: Reservation }) {
  return (
    <Link
      href={`/reservations/${r.id}`}
      className={`tarjeta group grid items-center gap-x-8 gap-y-4 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-forest sm:grid-cols-[96px_minmax(0,1fr)_auto] sm:p-7 ${r.status === 'cancelled' ? 'opacity-75' : ''}`}
    >
      <span className="titulo text-[30px] tabular-nums text-forest">{horaCorta(r.time)}</span>
      <span className="min-w-0">
        <span className="titulo titulo-sm block text-forest first-letter:uppercase">{fechaLarga(r.date)}</span>
        <span className="mt-1.5 block text-[16px] text-texto">{r.guests} {r.guests === 1 ? 'comensal' : 'comensales'}</span>
        <span className="block text-[15px] text-tenue">Reserva #{r.id}</span>
        {r.notes && <span className="mt-1.5 block truncate text-[15px] text-tenue">{r.notes}</span>}
      </span>
      <span className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
        <StatusBadge status={r.status} />
        <span className="enlace text-[15px]">Ver detalle</span>
      </span>
    </Link>
  );
}
