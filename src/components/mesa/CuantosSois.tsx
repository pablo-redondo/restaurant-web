'use client';

import Link from 'next/link';
import { useState } from 'react';
import MesaVista from './MesaVista';

const MAX = 12;

/** Cierre de la portada: la mesa crece con el grupo y la reserva hereda el número. */
export default function CuantosSois() {
  const [n, setN] = useState(4);

  return (
    <section className="margen overflow-hidden bg-manzana py-16 text-tinta sm:py-24">
      <div className="mx-auto max-w-sala">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
          <h2 className="cartel cartel-lg">¿Cuántos sois?</h2>
          <div className="flex items-center gap-5" role="group" aria-label="Número de comensales">
            <button
              type="button" aria-label="Quitar un comensal" disabled={n === 1} onClick={() => setN(v => v - 1)}
              className="grid h-16 w-16 place-items-center rounded-full bg-tinta text-[34px] font-bold leading-none text-white transition-transform hover:scale-105 active:scale-95 disabled:opacity-30"
            >−</button>
            <output className="cartel w-[1.1em] text-center text-[88px] tabular-nums" aria-live="polite">{n}</output>
            <button
              type="button" aria-label="Añadir un comensal" disabled={n === MAX} onClick={() => setN(v => v + 1)}
              className="grid h-16 w-16 place-items-center rounded-full bg-tinta text-[34px] font-bold leading-none text-white transition-transform hover:scale-105 active:scale-95 disabled:opacity-30"
            >+</button>
          </div>
        </div>

        <div className="my-10 flex h-[clamp(170px,26vw,320px)] items-center justify-center sm:my-14">
          <MesaVista comensales={n} mesa="#DB2A1A" animada className="h-full max-w-full" />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-6">
          <p className="max-w-[34em] text-[18px]">
            Dinos día y hora y elige tu mesa sobre el plano de la sala. Para grupos grandes está la bodega privada, con sitio para 18.
          </p>
          <Link href={`/reservations?guests=${n}`} className="btn btn-tinta !min-h-[60px] !px-9 !text-[18px]">
            {n === 1 ? 'Reservar para mí' : `Reservar para ${n}`}
          </Link>
        </div>
      </div>
    </section>
  );
}
