type Status = 'pending' | 'confirmed' | 'cancelled';

const ESTADOS: Record<Status, { label: string; icono: string; clase: string }> = {
  pending:   { label: 'Pendiente',  icono: '…', clase: 'bg-[#FFE08A] text-[#4A3300]' },
  confirmed: { label: 'Confirmada', icono: '✓', clase: 'bg-manzana text-tinta' },
  cancelled: { label: 'Cancelada',  icono: '×', clase: 'bg-[#E6EBE8] text-tinta-suave' },
};

export default function StatusBadge({ status }: { status: Status }) {
  const { label, icono, clase } = ESTADOS[status];
  return (
    <span className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-[14px] font-bold ${clase}`}>
      <span aria-hidden="true">{icono}</span>{label}
    </span>
  );
}
