interface Props {
  value: number;
  max?: number;
  /** Sin onChange es solo lectura y no crea botones. */
  onChange?: (v: number) => void;
  size?: 'sm' | 'md' | 'lg';
}

const TALLA = { sm: 'text-[17px]', md: 'text-[22px]', lg: 'text-[44px]' };

export default function StarRating({ value, max = 5, onChange, size = 'md' }: Props) {
  const estrellas = Array.from({ length: max }, (_, i) => i + 1);

  if (!onChange) {
    return (
      <span className={`inline-flex gap-0.5 leading-none ${TALLA[size]}`} role="img" aria-label={`${value} de ${max} estrellas`}>
        {estrellas.map(n => <span key={n} aria-hidden="true" className={n <= value ? 'text-[#8A9C1E]' : 'text-forest-200'}>★</span>)}
      </span>
    );
  }

  return (
    <span className={`-ml-1 inline-flex leading-none ${TALLA[size]}`}>
      {estrellas.map(n => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          aria-label={`${n} ${n === 1 ? 'estrella' : 'estrellas'}`}
          aria-pressed={n === value}
          className={`min-h-[48px] px-1 transition-transform hover:scale-110 ${n <= value ? 'text-[#8A9C1E]' : 'text-[#B4C5BA]'}`}
        >
          ★
        </button>
      ))}
    </span>
  );
}
