'use client';

import { useEffect, useState } from 'react';
import { HORARIO, ahoraEnMadrid } from '@/lib/horario';

/** Tabla de horarios con el día de hoy resaltado (hora de Madrid). */
export default function HorarioSemana() {
  const [hoy, setHoy] = useState<number | null>(null);
  useEffect(() => { setHoy(ahoraEnMadrid().dia); }, []);

  return (
    <dl className="border-t border-[#CFCBBF]">
      {HORARIO.map(h => {
        const esHoy = hoy !== null && h.diasSemana.includes(hoy);
        return (
          <div key={h.dias} className="flex items-baseline justify-between gap-4 border-b border-[#CFCBBF] py-5">
            <dt className="titulo titulo-sm text-forest">
              {h.dias}{' '}
              {esHoy && <span className="mr-1 inline-block rounded-btn bg-lime px-2 py-1 align-middle font-body text-[14px] font-bold leading-none tracking-normal">Hoy</span>}
            </dt>
            <dd className="shrink-0 whitespace-nowrap text-right text-[17px] leading-[1.6] tabular-nums text-texto">
              {h.comida ? <>{h.comida}{h.cena && <><br />{h.cena}</>}</> : 'Cerrado'}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
