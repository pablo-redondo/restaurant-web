type Zona = 'interior' | 'terraza';

const SUELO: Record<Zona, React.CSSProperties> = {
  // Tarima y baldosa, apenas insinuadas
  interior: {
    backgroundColor: '#F6F3EC',
    backgroundImage: 'repeating-linear-gradient(90deg, rgba(23,46,34,.055) 0 1px, transparent 1px 46px)',
  },
  terraza: {
    backgroundColor: '#EDF3EA',
    backgroundImage: 'linear-gradient(rgba(23,46,34,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(23,46,34,.055) 1px, transparent 1px)',
    backgroundSize: '46px 46px',
  },
};

const rotulo = 'text-[14px] font-semibold text-tenue';

/**
 * La sala vista desde arriba. La API no guarda la posición de cada mesa, así que
 * se reparten por orden de número; lo que se dibuja es el contorno de la zona.
 */
export default function PlanoSala({ zona, children }: { zona: Zona; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-card-lg border-[5px] border-forest" style={SUELO[zona]}>
      {zona === 'interior' ? (
        <div className="flex items-center gap-4 px-4 pt-3 sm:px-6" aria-hidden="true">
          <span className="h-[5px] flex-1 rounded-full bg-[#A9CFDB]" />
          <span className={rotulo}>Ventanas a Gran Vía</span>
          <span className="h-[5px] flex-1 rounded-full bg-[#A9CFDB]" />
        </div>
      ) : (
        <div className="flex justify-between overflow-hidden px-4 pt-3 sm:px-6" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className={`h-6 w-6 shrink-0 rounded-full border-[5px] border-[#8FB58F] bg-[#5E9464] ${i > 7 ? 'hidden sm:block' : ''}`} />
          ))}
        </div>
      )}

      <ul className="grid grid-cols-2 items-end sm:flex sm:flex-wrap sm:justify-around gap-x-2 gap-y-5 px-2 py-7 sm:gap-x-4 sm:px-5 sm:py-9">{children}</ul>

      {zona === 'interior' ? (
        <div className="mx-auto w-[72%] max-w-[520px]" aria-hidden="true">
          <div className="mb-1.5 flex justify-around px-4">
            {Array.from({ length: 7 }, (_, i) => <span key={i} className="h-3.5 w-3.5 rounded-full bg-forest-300" />)}
          </div>
          <div className="rounded-t-[5px] bg-[#7A5638] py-2 text-center text-[14px] font-semibold text-white">Barra</div>
        </div>
      ) : (
        <p className={`${rotulo} pb-3 text-center`} aria-hidden="true">Entrada desde la calle</p>
      )}
    </div>
  );
}
