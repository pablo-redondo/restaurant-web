'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ahoraEnMadrid, horasReserva } from '@/lib/horario';
import { isoLocal } from '@/lib/fechas';

const DIAS = 21;
const PERSONAS = 12;

/** Próximos días en los que aún queda alguna hora que reservar. */
function proximosDias() {
  const ahora = ahoraEnMadrid();
  const dias: { iso: string; texto: string }[] = [];
  for (let i = 0; i < DIAS; i++) {
    const d = new Date(`${ahora.iso}T12:00:00`);
    d.setDate(d.getDate() + i);
    const iso = isoLocal(d);
    if (!horasReserva(iso, ahora).some(({ horas }) => horas.length > 0)) continue;
    const fecha = d.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' });
    dias.push({ iso, texto: i === 0 ? `Hoy, ${fecha}` : i === 1 ? `Mañana, ${fecha}` : fecha.charAt(0).toUpperCase() + fecha.slice(1) });
  }
  return dias;
}

/** Día, hora y personas desde la portada: lleva directo a las mesas libres. */
export default function ReservaRapida({ className = '' }: { className?: string }) {
  const router = useRouter();
  // La portada se prerenderiza: los días dependen de hoy, así que esperan al navegador.
  const [dias, setDias] = useState<{ iso: string; texto: string }[]>([]);
  const [dia, setDia] = useState('');
  const [hora, setHora] = useState('');
  const [personas, setPersonas] = useState(2);

  useEffect(() => {
    const d = proximosDias();
    setDias(d);
    setDia(d[0]?.iso ?? '');
  }, []);

  const turnos = dia ? horasReserva(dia, ahoraEnMadrid()).filter(t => t.horas.length > 0) : [];
  const horas = turnos.flatMap(t => t.horas);
  // Si la hora elegida no existe ese día, se propone la última del día (la cena, si la hay).
  const horaActual = horas.includes(hora) ? hora : horas.includes('21:00') ? '21:00' : horas[horas.length - 1] ?? '';

  const buscar = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(dia && horaActual
      ? `/reservations?date=${dia}&time=${horaActual}&guests=${personas}`
      : `/reservations?guests=${personas}`);
  };

  const etiqueta = 'mb-1 block text-[14px] font-semibold text-tenue';
  const campo = 'campo !min-h-[48px] !py-2 font-semibold';

  return (
    <form onSubmit={buscar} aria-label="Reserva rápida"
      className={`grid grid-cols-2 items-end gap-3 rounded-card-lg bg-white p-4 text-forest shadow-[0_24px_60px_rgba(8,18,12,.35)] sm:p-5 md:grid-cols-[1.4fr_1fr_1.1fr] lg:grid-cols-[1.4fr_1fr_1.1fr_auto] ${className}`}>
      <div className="col-span-2 md:col-span-1">
        <label htmlFor="rapida-dia" className={etiqueta}>Día</label>
        <select id="rapida-dia" value={dia} onChange={e => setDia(e.target.value)} className={campo}>
          {dias.length === 0 && <option value="">Elige día</option>}
          {dias.map(d => <option key={d.iso} value={d.iso}>{d.texto}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="rapida-hora" className={etiqueta}>Hora</label>
        <select id="rapida-hora" value={horaActual} onChange={e => setHora(e.target.value)} className={`${campo} tabular-nums`}>
          {turnos.length === 0 && <option value="">Hora</option>}
          {turnos.map(t => (
            <optgroup key={t.nombre} label={t.nombre}>
              {t.horas.map(h => <option key={h} value={h}>{h}</option>)}
            </optgroup>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="rapida-personas" className={etiqueta}>Personas</label>
        <select id="rapida-personas" value={personas} onChange={e => setPersonas(Number(e.target.value))} className={campo}>
          {Array.from({ length: PERSONAS }, (_, i) => i + 1).map(n => <option key={n} value={n}>{n} {n === 1 ? 'persona' : 'personas'}</option>)}
        </select>
      </div>
      <button type="submit" className="btn btn-lima col-span-2 !min-h-[48px] md:col-span-3 lg:col-span-1">Ver mesas libres</button>
    </form>
  );
}
