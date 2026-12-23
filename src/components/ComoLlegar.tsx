interface Parada { nombre: string; minutos: number; lineas: { n: string; color: string }[] }

const IZQUIERDA: Parada = { nombre: 'Gran Vía', minutos: 3, lineas: [{ n: '1', color: '#7CC8EC' }, { n: '5', color: '#A9D046' }] };
const DERECHA: Parada = { nombre: 'Callao', minutos: 5, lineas: [{ n: '3', color: '#FFE14D' }, { n: '5', color: '#A9D046' }] };

function Estacion({ p, className = '' }: { p: Parada; className?: string }) {
  return (
    <div className={className}>
      <p className="font-semibold text-white">{p.nombre}</p>
      <p className={`mt-1.5 flex gap-1.5 ${className ? 'justify-end' : ''}`}>
        {p.lineas.map(l => (
          <span key={l.n} className="grid h-6 min-w-[24px] place-items-center rounded-[3px] px-1 text-[14px] font-bold text-noche" style={{ background: l.color }}>
            <span className="sr-only">Línea </span>{l.n}
          </span>
        ))}
      </p>
    </div>
  );
}

const nudo = 'relative z-[1] h-4 w-4 shrink-0 rounded-full border-[4px] border-white bg-forest';

/** El restaurante entre sus dos metros. Los tramos guardan la proporción de minutos a pie. */
export default function ComoLlegar() {
  return (
    <div className="rounded-card-lg bg-forest p-6 sm:p-8">
      <h3 className="titulo titulo-sm text-white">En metro</h3>
      <div className="mt-7 flex items-center" aria-hidden="true">
        <span className={nudo} />
        <span className="h-[4px] bg-lime" style={{ flexGrow: IZQUIERDA.minutos }} />
        <span className="titulo rounded-btn bg-lime px-3 py-2 text-[15px] text-forest">Marqués</span>
        <span className="h-[4px] bg-lime" style={{ flexGrow: DERECHA.minutos }} />
        <span className={nudo} />
      </div>
      <div className="mt-3 flex justify-between text-[16px]">
        <Estacion p={IZQUIERDA} />
        <Estacion p={DERECHA} className="text-right" />
      </div>
      <p className="mt-5 text-[16px] text-forest-200">A {IZQUIERDA.minutos} minutos a pie de {IZQUIERDA.nombre} y a {DERECHA.minutos} de {DERECHA.nombre}.</p>
    </div>
  );
}
