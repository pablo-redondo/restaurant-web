type Status = 'pending' | 'confirmed' | 'cancelled';

const ESTADOS: Record<Status, { label: string; clase: string }> = {
  pending:   { label: 'Pendiente',  clase: 'bg-[#FCEFCB] text-[#74500A]' },
  confirmed: { label: 'Confirmada', clase: 'bg-[#DCEFDD] text-[#1F5A35]' },
  cancelled: { label: 'Cancelada',  clase: 'bg-[#F9E3E0] text-[#8F1D14]' },
};

export default function StatusBadge({ status }: { status: Status }) {
  const { label, clase } = ESTADOS[status];
  return <span className={`inline-block shrink-0 whitespace-nowrap rounded-btn px-2.5 py-1 text-[14px] font-semibold ${clase}`}>{label}</span>;
}
