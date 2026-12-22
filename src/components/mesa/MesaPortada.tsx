'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { PLATOS_PORTADA } from '@/lib/carta';
import { CopaVino, Cuchillo, Manzana, Plato, Tenedor } from './Vajilla';
import RotuloElastico from './RotuloElastico';

const SERVICIO_MS = 6000;

/** Portada: el mantel puesto. Los platos se sirven y se retiran solos. */
export default function MesaPortada() {
  const [turno, setTurno] = useState(0);
  const [saliente, setSaliente] = useState<number | null>(null);
  const [pausa, setPausa] = useState(false);
  const mesaRef = useRef<HTMLDivElement>(null);

  const actual = PLATOS_PORTADA[turno % PLATOS_PORTADA.length];

  const servir = useCallback(() => {
    setSaliente(turno);
    setTurno(turno + 1);
  }, [turno]);

  useEffect(() => {
    if (pausa || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setTimeout(servir, SERVICIO_MS);
    return () => clearTimeout(id);
  }, [pausa, servir]);

  // Profundidad: cada pieza se desplaza un poco distinto con el puntero.
  useEffect(() => {
    const el = mesaRef.current;
    if (!el || !window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const mover = (e: PointerEvent) => {
      el.style.setProperty('--px', String((e.clientX / window.innerWidth - 0.5) * 2));
      el.style.setProperty('--py', String((e.clientY / window.innerHeight - 0.5) * 2));
    };
    window.addEventListener('pointermove', mover);
    return () => window.removeEventListener('pointermove', mover);
  }, []);

  const flota = (k: number) => ({
    translate: `calc(var(--px, 0) * ${k}px) calc(var(--py, 0) * ${k}px)`,
    transition: 'translate .5s cubic-bezier(.2,.8,.3,1)',
  });

  return (
    <section ref={mesaRef} className="relative isolate flex min-h-[max(660px,100svh)] flex-col overflow-hidden bg-tomate text-white">
      {/* Rótulo a sangre */}
      <h1 className="cartel w-full whitespace-nowrap px-[1.4vw] pt-[92px] uppercase text-rosa sm:pt-[96px]">
        <span className="sr-only">Restaurante </span>
        <RotuloElastico texto="MARQUÉS" className="overflow-hidden pt-[.06em] text-[22.2vw] !leading-[.93]" />
      </h1>

      {/* La mesa */}
      <div
        className="absolute left-[58%] top-[calc(84px+17vw)] z-10 aspect-square w-[min(116vw,58svh)] -translate-x-1/2 lg:bottom-[-7vh] lg:left-[57.5%] lg:top-auto lg:w-[min(44vw,78svh)]"
        onMouseEnter={() => setPausa(true)}
        onMouseLeave={() => setPausa(false)}
      >
        <div className="absolute -left-[19%] top-[12%] hidden h-[76%] lg:block" style={flota(-10)}>
          <Tenedor className="anim-caer h-full" />
        </div>
        <div className="absolute -right-[13%] top-[12%] hidden h-[76%] lg:block" style={flota(-10)}>
          <Cuchillo className="anim-caer h-full [animation-delay:90ms]" />
        </div>
        <div className="absolute -right-[41%] top-[12%] xl:top-[27%] hidden w-[26%] lg:block" style={flota(16)}>
          <CopaVino className="anim-caer w-full [animation-delay:200ms]" />
        </div>
        <div className="absolute -left-[48%] top-[33%] hidden w-[20%] xl:block" style={flota(24)}>
          <Manzana sombra className="anim-caer w-full [animation-delay:320ms]" />
        </div>

        <button
          type="button"
          onClick={servir}
          onFocus={() => setPausa(true)}
          onBlur={() => setPausa(false)}
          aria-label={`${actual.nombre}, ${actual.precio} euros. Servir otro plato`}
          className="absolute inset-0 rounded-full"
          style={flota(7)}
        >
          {saliente !== null && (
            <span key={`s${saliente}`} className="anim-retirar absolute inset-0" onAnimationEnd={() => setSaliente(null)}>
              <Plato id={PLATOS_PORTADA[saliente % PLATOS_PORTADA.length].id} uid="saliente" className="h-full w-full" />
            </span>
          )}
          <span key={turno} className="anim-servir absolute inset-0" style={{ animationDelay: turno ? '.12s' : '.35s' }}>
            <Plato id={actual.id} uid="portada" className="h-full w-full" />
          </span>
        </button>

        <div className="absolute -left-[3%] top-[2%] w-[21%] lg:hidden" style={flota(26)}>
          <Manzana sombra className="anim-caer w-full [animation-delay:320ms]" />
        </div>
      </div>

      {/* Texto */}
      <div className="margen relative z-20 mt-auto pb-7 sm:pb-12 lg:pointer-events-none">
        <div className="mx-auto max-w-sala lg:mx-0 lg:max-w-[330px] lg:[&_a]:pointer-events-auto">
          <p className="cartel cartel-sm max-w-[10.5em] lg:max-w-[6em] xl:max-w-[10.5em]">Cocina de mercado en Gran Vía desde 1987</p>
          <div className="mt-6 flex flex-wrap gap-3 lg:flex-col lg:items-start xl:flex-row">
            <Link href="/reservations" className="btn btn-manzana !px-6">Reservar mesa</Link>
            <Link href="/carta" className="btn btn-blanco !px-6">La carta</Link>
          </div>
        </div>
      </div>

      {/* Lo que hay en el plato */}
      <p
        key={`n${turno}`}
        aria-hidden="true"
        className="anim-aparecer absolute bottom-12 right-8 z-20 xl:right-12 hidden max-w-[120px] text-right xl:max-w-[150px] font-bold leading-tight lg:block"
      >
        {actual.nombre}
        <span className="cartel mt-2 block text-[52px]">{actual.precio} €</span>
      </p>
    </section>
  );
}
