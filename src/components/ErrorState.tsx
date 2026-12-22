interface Props {
  message: string;
  onRetry: () => void;
  className?: string;
}

/**
 * Estado de error para listados que consumen la API, con opción de
 * reintentar. Se usa para distinguir "sin datos" (estado vacío legítimo)
 * de "no se pudieron cargar los datos" (fallo de red/API) — ver docs/AUDIT.md.
 */
export default function ErrorState({ message, onRetry, className = '' }: Props) {
  return (
    <div role="alert" className={`rounded-card-lg border border-err/25 bg-[#FDF3F1] px-6 py-10 text-center text-err ${className}`}>
      <p className="mx-auto mb-5 max-w-[36em] font-semibold">{message}</p>
      <button type="button" onClick={onRetry} className="btn btn-linea btn-sm">Reintentar</button>
    </div>
  );
}
