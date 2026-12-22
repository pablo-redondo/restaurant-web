import Link from 'next/link';
import type { Reservation } from '@/types';
import { fechaLarga, horaCorta } from '@/lib/fechas';
import MesaVista from './mesa/MesaVista';
import StatusBadge from './StatusBadge';

export default function ReservationCard({ reservation: r }: { reservation: Reservation }) {
  const cancelada = r.status === 'cancelled';
  return (
    <Link
      href={`/reservations/${r.id}`}
      className={`group grid items-center gap-x-8 gap-y-4 rounded-ficha p-5 transition-colors sm:grid-cols-[150px_minmax(0,1fr)_auto] sm:p-6 ${
        cancelada ? 'bg-[#F1F4F2] text-tinta-suave' : 'bg-rosa-claro hover:bg-rosa'
      }`}
    >
      <span className="hidden h-[92px] items-center justify-center sm:flex">
        <MesaVista
          comensales={Math.min(r.guests, 8)}
          mesa={cancelada ? '#C3CEC8' : '#DB2A1A'} silla={cancelada ? '#9FAEA6' : '#0B2219'} manzana={!cancelada}
          className="max-h-full max-w-full"
        />
      </span>
      <span className="min-w-0">
        <span className="cartel cartel-sm block first-letter:uppercase">{fechaLarga(r.date)}</span>
        <span className="mt-2 block font-bold">
          {horaCorta(r.time)}, {r.guests} {r.guests === 1 ? 'comensal' : 'comensales'}
        </span>
        <span className="block text-[15px]">Reserva #{r.id}</span>
        {r.notes && <span className="mt-2 block truncate text-[15px]">{r.notes}</span>}
      </span>
      <span className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
        <StatusBadge status={r.status} />
        <span className="font-bold underline decoration-2 underline-offset-4 group-hover:decoration-4">Ver detalle</span>
      </span>
    </Link>
  );
}
