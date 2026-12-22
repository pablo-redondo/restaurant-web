interface Props {
  plazas: number;
  mesa?: string;
  silla?: string;
  className?: string;
}

const PASO = 34;

/** Una mesa vista en planta, con tantas sillas como plazas. */
export default function MesaPlano({ plazas, mesa = '#172E22', silla = '#A8CCBA', className = '' }: Props) {
  const lados = Math.max(1, Math.ceil(plazas / 2));
  const ancho = lados * PASO + 14;
  return (
    <svg viewBox={`0 0 ${ancho} 84`} width={ancho} height={84} className={className} aria-hidden="true">
      {Array.from({ length: plazas }, (_, i) => (
        <rect key={i} x={7 + Math.floor(i / 2) * PASO + 6} y={i % 2 ? 67 : 3} width={PASO - 12} height={14} rx={5} fill={silla} />
      ))}
      <rect x={1} y={21} width={ancho - 2} height={42} rx={5} fill={mesa} />
    </svg>
  );
}
