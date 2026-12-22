/** 120 sillas vistas desde arriba; las 20 primeras son las de la taberna de 1987. */
export default function DeVeinteACientoVeinte() {
  return (
    <figure>
      <div className="grid grid-cols-[repeat(12,minmax(0,1fr))] gap-[clamp(4px,.8vw,12px)] sm:grid-cols-[repeat(20,minmax(0,1fr))]" aria-hidden="true">
        {Array.from({ length: 120 }, (_, i) => (
          <svg key={i} viewBox="0 0 60 62" className={i < 20 ? 'text-manzana' : 'text-white/25'}>
            <rect x="8" y="12" width="44" height="46" rx="13" fill="currentColor" />
            <path d="M6 28C6 6 20 5 30 5s24 1 24 23" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
          </svg>
        ))}
      </div>
      <figcaption className="mt-6 flex flex-wrap gap-x-8 gap-y-2 font-bold">
        <span className="flex items-center gap-2.5"><span aria-hidden="true" className="h-4 w-4 rounded bg-manzana" />20 sillas en Malasaña, 1987</span>
        <span className="flex items-center gap-2.5"><span aria-hidden="true" className="h-4 w-4 rounded bg-white/25" />120 comensales en Gran Vía, hoy</span>
      </figcaption>
    </figure>
  );
}
