'use client';

import { useEffect, useState } from 'react';
import { ahoraEnMadrid, estadoLocal } from '@/lib/horario';

/** «Abierto ahora…» en directo. Se calcula solo en el cliente para no fijar en
 *  el HTML la hora a la que se generó la página. */
export default function EstadoLocal({ className = '' }: { className?: string }) {
  const [estado, setEstado] = useState<ReturnType<typeof estadoLocal> | null>(null);

  useEffect(() => {
    const calcular = () => {
      const { dia, hora } = ahoraEnMadrid();
      setEstado(estadoLocal(dia, hora));
    };
    calcular();
    const id = setInterval(calcular, 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <p className={`inline-flex items-center gap-2.5 font-bold min-h-[1.5em] ${className}`}>
      {estado && (
        <>
          <span aria-hidden="true" className={`h-3 w-3 rounded-full ${estado.abierto ? 'bg-manzana' : 'border-[3px] border-current'}`} />
          {estado.texto}
        </>
      )}
    </p>
  );
}
