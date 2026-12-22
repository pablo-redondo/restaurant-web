'use client';

import { useEffect, useState } from 'react';
import { HORARIO, ahoraEnMadrid } from '@/lib/horario';

/** Tabla de horarios con el día de hoy resaltado (hora de Madrid). */
export default function HorarioSemana() {
  const [hoy, setHoy] = useState<number | null>(null);
  useEffect(() => { setHoy(ahoraEnMadrid().dia); }, []);

  return (
    <dl className="-mx-4">
      {HORARIO.map(h => {
        const esHoy = hoy !== null && h.diasSemana.includes(hoy);
        return (
          <div key={h.dias} className={`flex flex-wrap items-center justify-between gap-x-6 gap-y-1 rounded-campo px-4 py-4 ${esHoy ? 'bg-tinta text-white' : ''}`}>
            <dt className="cartel text-[30px]">
              {h.dias}
              {esHoy && <span className="ml-3 inline-block rounded-full bg-manzana px-2.5 py-1 align-middle font-sans text-[14px] font-bold leading-none text-tinta [font-stretch:100%] [letter-spacing:0]">Hoy</span>}
            </dt>
            <dd className="text-[18px] font-bold tabular-nums">
              {h.comida ? (
                <>
                  <span className="whitespace-nowrap">{h.comida}</span>
                  {h.cena && <><span className="mx-2 font-normal">y</span><span className="whitespace-nowrap">{h.cena}</span></>}
                </>
              ) : 'Cerrado'}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
