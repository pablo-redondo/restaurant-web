/**
 * Una mesa vista desde arriba con un cubierto por comensal. Crece a lo largo
 * según cuántos se sientan. Se usa en la portada, al reservar y en el panel.
 */
interface Props {
  comensales: number;
  /** color de la mesa y de las sillas */
  mesa?: string;
  silla?: string;
  manzana?: boolean;
  className?: string;
  /** anima la llegada de cada silla */
  animada?: boolean;
}

export default function MesaVista({
  comensales, mesa = '#fff', silla = '#0B2219', manzana = true, className, animada = false,
}: Props) {
  const n = Math.max(1, comensales);
  const arriba = Math.ceil(n / 2);
  const abajo  = Math.floor(n / 2);
  const PASO = 92;
  const ancho = Math.max(arriba * PASO + 28, 132);
  const W = ancho + 24;
  const H = 268;
  const x0 = 12;

  const fila = (cuantos: number, lado: 'arriba' | 'abajo') =>
    Array.from({ length: cuantos }, (_, i) => {
      const cx = x0 + ancho / 2 + (i - (cuantos - 1) / 2) * PASO;
      const t = lado === 'arriba' ? `translate(${cx} 0)` : `translate(${cx} ${H}) scale(1 -1)`;
      return (
        <g key={`${lado}${i}`} transform={t}>
          <g className={animada ? 'anim-sentar' : undefined}>
            <rect x="-29" y="14" width="58" height="50" rx="16" fill={silla} />
            <path d="M-31 30C-31 6-14 4 0 4S31 6 31 30" fill="none" stroke={silla} strokeWidth="8" strokeLinecap="round" />
          </g>
        </g>
      );
    });

  const cubiertos = (cuantos: number, lado: 'arriba' | 'abajo') =>
    Array.from({ length: cuantos }, (_, i) => {
      const cx = x0 + ancho / 2 + (i - (cuantos - 1) / 2) * PASO;
      const cy = lado === 'arriba' ? 88 : H - 88;
      return (
        <g key={`${lado}${i}`} transform={`translate(${cx} ${cy})`}>
          <g className={animada ? 'anim-sentar' : undefined}>
            <circle cx="2" cy="3" r="22" fill="rgba(11,34,25,.2)" />
            <circle r="22" fill="#fff" stroke="#DB2A1A" strokeWidth="2.5" />
            <circle r="13" fill="#EBEFED" />
            <path d="M-33 -14v28M33 -14v28" stroke="#8FA097" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        </g>
      );
    });

  return (
    <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className={className}>
      {fila(arriba, 'arriba')}
      {fila(abajo, 'abajo')}
      <rect x={x0 + 6} y="58" width={ancho} height={H - 100} rx="22" fill="rgba(11,34,25,.22)" />
      <rect x={x0} y="50" width={ancho} height={H - 100} rx="22" fill={mesa} />
      {cubiertos(arriba, 'arriba')}
      {cubiertos(abajo, 'abajo')}
      {manzana && (
        <g transform={`translate(${x0 + ancho / 2} ${H / 2})`}>
          <circle cx="1.5" cy="2" r="10" fill="rgba(11,34,25,.25)" />
          <circle r="10" fill="#BFD730" />
          <path d="M0 0 4 -8" stroke="#4A2A12" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M4 -7c2-6 8-6 11-4-2 5-7 7-11 4Z" fill="#0F4030" />
        </g>
      )}
    </svg>
  );
}
