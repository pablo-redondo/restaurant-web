'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { tablesApi, reservationsApi, describeApiError } from '@/lib/api';
import { fechaLarga, isoLocal } from '@/lib/fechas';
import { ahoraEnMadrid, cierraElDia, horasReserva } from '@/lib/horario';
import type { Table } from '@/types';
import MesaVista from '@/components/mesa/MesaVista';
import BackButton from '@/components/BackButton';
import ErrorState from '@/components/ErrorState';

/** Aviso de cold start: solo se muestra en la primera petición de la página
 * (la API en Fly.io "duerme" tras un rato de inactividad y la primera
 * respuesta puede tardar varios segundos). */
const COLD_START_HINT = 'Conectando con el servidor. Puede tardar unos segundos si es la primera visita.';

const PENDING_RESERVATION_KEY = 'pendingReservation';

const WEEKDAYS = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'];
const MONTHS = [
  'Enero','Febrero','Marzo','Abril','Mayo','Junio',
  'Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre',
];

function Calendar({ selected, onSelect }: { selected: string; onSelect: (d: string) => void }) {
  const ahora = ahoraEnMadrid();
  const todayDate = new Date(`${ahora.iso}T00:00:00`);
  const [viewYear, setViewYear] = useState(todayDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(todayDate.getMonth());

  const firstDay = new Date(viewYear, viewMonth, 1);
  const lastDay  = new Date(viewYear, viewMonth + 1, 0);
  const startDow = (firstDay.getDay() + 6) % 7;

  const cells: (Date | null)[] = [];
  for (let i = 0; i < startDow; i++) cells.push(null);
  for (let d = 1; d <= lastDay.getDate(); d++) cells.push(new Date(viewYear, viewMonth, d));
  while (cells.length % 7 !== 0) cells.push(null);

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  };

  const esMesActual = viewYear === todayDate.getFullYear() && viewMonth === todayDate.getMonth();
  const flecha = 'grid h-11 w-11 place-items-center rounded-full bg-white transition-colors hover:bg-tinta hover:text-white disabled:opacity-30 disabled:pointer-events-none';

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <p className="cartel text-[34px]" aria-live="polite">{MONTHS[viewMonth]} {viewYear}</p>
        <div className="flex gap-2">
          <button type="button" onClick={prevMonth} disabled={esMesActual} aria-label="Mes anterior" className={flecha}>
            <svg aria-hidden="true" width="11" height="18" viewBox="0 0 11 18" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 2 2 9l7 7" /></svg>
          </button>
          <button type="button" onClick={nextMonth} aria-label="Mes siguiente" className={flecha}>
            <svg aria-hidden="true" width="11" height="18" viewBox="0 0 11 18" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="m2 2 7 7-7 7" /></svg>
          </button>
        </div>
      </div>
      <div className="mb-1 grid grid-cols-7">
        {WEEKDAYS.map(d => <div key={d} className="py-1 text-center text-[15px]">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, i) => {
          if (!day) return <div key={`e${i}`} />;
          const iso = isoLocal(day);
          const isPast = day < todayDate;
          const cierra = cierraElDia(day.getDay());
          // Hoy, pasada la última hora de la cena, ya no queda nada que reservar.
          const completo = !horasReserva(iso, ahora).some(({ horas }) => horas.length > 0);
          const isSelected = iso === selected;
          const isToday = day.getTime() === todayDate.getTime();
          return (
            <button
              key={iso}
              type="button"
              disabled={isPast || completo}
              onClick={() => onSelect(iso)}
              aria-label={cierra ? `${fechaLarga(iso)}, cerrado` : fechaLarga(iso)}
              aria-pressed={isSelected}
              aria-current={isToday ? 'date' : undefined}
              className={`flex aspect-square w-full items-center justify-center rounded-full text-[17px] font-bold tabular-nums transition-colors
                ${isSelected ? 'bg-tomate text-white'
                : isPast || completo ? 'cursor-not-allowed font-normal text-tinta/35'
                : isToday   ? 'border-[3px] border-tinta hover:bg-white'
                :             'hover:bg-white'}`}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>
      <p className="mt-4">Los lunes cerramos.</p>
    </div>
  );
}

const STEPS = ['Día y hora', 'Mesa', 'Confirmar'];
const MAX_GUESTS = 20;

function Stepper({ current }: { current: number }) {
  return (
    <ol className="grid grid-cols-3 gap-2 sm:gap-4">
      {STEPS.map((label, i) => {
        const n = i + 1;
        return (
          <li key={label} aria-current={current === n ? 'step' : undefined} className={current >= n ? '' : 'text-tinta/55'}>
            <span className={`block h-2.5 rounded-full transition-colors duration-500 ${current >= n ? 'bg-tomate' : 'bg-white'}`} />
            <span className="mt-2.5 block text-[15px] font-bold sm:text-[17px]">{label}</span>
          </li>
        );
      })}
    </ol>
  );
}

/** Comanda que se va rellenando con lo elegido. Es también el ticket final. */
function Comanda({ filas, pie, className = '' }: { filas: { label: string; value: string }[]; pie?: React.ReactNode; className?: string }) {
  return (
    <div className={`comanda px-7 pb-10 pt-10 ${className}`}>
      <p className="cartel border-b-2 border-dashed border-linea pb-4 text-center text-[42px] uppercase">Marqués</p>
      <dl className="divide-y-2 divide-dashed divide-linea">
        {filas.map(({ label, value }) => (
          <div key={label} className="flex min-h-[54px] items-center justify-between gap-6 py-3">
            <dt>{label}</dt>
            <dd key={value} className="anim-aparecer text-right font-bold">{value || <span className="font-normal text-tinta/50">Por elegir</span>}</dd>
          </div>
        ))}
      </dl>
      {pie}
    </div>
  );
}

export default function ReservationsPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [step, setStep] = useState(1);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState(2);
  const [locationTab, setLocationTab] = useState<'interior' | 'terraza'>('interior');
  const [tables, setTables] = useState<Table[]>([]);
  const [loadingTables, setLoadingTables] = useState(false);
  const [tablesError, setTablesError] = useState('');
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);
  const [notes, setNotes] = useState('');
  const [booking, setBooking] = useState(false);
  const [bookingError, setBookingError] = useState('');
  const [success, setSuccess] = useState(false);
  const [reservationId, setReservationId] = useState<number | null>(null);

  // La página se prerenderiza en el build: el calendario espera al navegador
  // para no arrastrar como «hoy» el día en que se compiló.
  const [montado, setMontado] = useState(false);
  useEffect(() => { setMontado(true); }, []);

  // Se lee sin re-render: solo decide si mostrar el aviso de cold start en la
  // primerísima petición que hace la página (tablesApi.list o, si se llega a
  // este componente ya en el paso 3 tras volver de login, reservationsApi.create).
  const isFirstRequestRef = useRef(true);

  // La portada enlaza con ?guests=N. Se lee aquí (y no con useSearchParams)
  // para que la página siga prerenderizándose entera.
  useEffect(() => {
    const n = Number(new URLSearchParams(window.location.search).get('guests'));
    if (Number.isInteger(n) && n >= 1 && n <= MAX_GUESTS) setGuests(n);
  }, []);

  useEffect(() => {
    if (authLoading || !user) return;
    const raw = sessionStorage.getItem(PENDING_RESERVATION_KEY);
    if (!raw) return;
    sessionStorage.removeItem(PENDING_RESERVATION_KEY);
    try {
      const draft = JSON.parse(raw) as {
        date: string; time: string; guests: number; notes: string; selectedTable: Table | null;
      };
      setDate(draft.date);
      setTime(draft.time);
      setGuests(draft.guests);
      setNotes(draft.notes || '');
      if (draft.selectedTable) {
        setSelectedTable(draft.selectedTable);
        setLocationTab(draft.selectedTable.location as 'interior' | 'terraza');
        setStep(3);
      }
    } catch { /* draft corrupto, se ignora */ }
  }, [user, authLoading]);

  // Cada paso tiene una altura distinta: al cambiar, se vuelve a la cabecera.
  const cabeceraRef = useRef<HTMLHeadingElement>(null);
  const pasoAnteriorRef = useRef(step);
  useEffect(() => {
    if (pasoAnteriorRef.current === step) return;
    pasoAnteriorRef.current = step;
    cabeceraRef.current?.scrollIntoView?.({ block: 'start' });
  }, [step]);

  // Carga las mesas disponibles para la fecha/hora/comensales actuales. Se
  // separa de goToStep2 para poder usarla también como acción de "Reintentar"
  // sin depender de que el usuario vuelva al paso 1 y pulse Continuar de nuevo.
  const loadTables = useCallback(async () => {
    setLoadingTables(true);
    setTablesError('');
    try {
      const res = await tablesApi.list({ date, time, guests });
      const libres = res.tables.filter(t => t.is_active);
      setTables(libres);
      // Si al cambiar día, hora o comensales la mesa elegida ya no está libre, se suelta.
      setSelectedTable(prev => (prev && libres.some(t => t.id === prev.id) ? prev : null));
    } catch (err) {
      setTablesError(describeApiError(err));
      setTables([]);
    } finally {
      setLoadingTables(false);
      isFirstRequestRef.current = false;
    }
  }, [date, time, guests]);

  const elegirDia = (iso: string) => {
    setDate(iso);
    // Una hora elegida antes puede no existir ese día (cena en domingo): se suelta.
    setTime(prev => (horasReserva(iso, ahoraEnMadrid()).some(({ horas }) => horas.includes(prev)) ? prev : ''));
  };

  const goToStep2 = () => {
    // Antes, el paso avanzaba a 2 solo DESPUÉS de que la petición terminara,
    // así que el usuario se quedaba en el paso 1 sin ningún indicador visible
    // mientras se buscaban mesas (el texto "Buscando..." vivía en el bloque
    // del paso 2, nunca llegaba a pintarse). Ahora se avanza de inmediato y
    // la carga ocurre ya dentro del paso 2, donde el estado sí es visible.
    if (!date || !time || loadingTables) return;
    setStep(2);
    loadTables();
  };

  const handleBook = async () => {
    if (!user) {
      sessionStorage.setItem(PENDING_RESERVATION_KEY, JSON.stringify({ date, time, guests, notes, selectedTable }));
      router.push('/login?redirect=/reservations');
      return;
    }
    if (!selectedTable) return;
    setBooking(true);
    setBookingError('');
    try {
      const { reservation } = await reservationsApi.create({
        table_id: selectedTable.id, date, time, guests,
        notes: notes || undefined,
      });
      setReservationId(reservation.id);
      setSuccess(true);
    } catch (err: unknown) {
      setBookingError(describeApiError(err));
    } finally {
      setBooking(false);
      isFirstRequestRef.current = false;
    }
  };

  const filteredTables = tables.filter(t => t.location === locationTab);

  const personas = `${guests} ${guests === 1 ? 'persona' : 'personas'}`;
  const filas = [
    { label: 'Día', value: date && fechaLarga(date) },
    { label: 'Hora', value: time },
    { label: 'Comensales', value: personas },
    { label: 'Mesa', value: selectedTable ? `Mesa ${selectedTable.number}, ${selectedTable.location}` : '' },
  ];

  if (success) {
    return (
      <section className="margen flex min-h-[100svh] items-center overflow-hidden bg-manzana pb-20 pt-32">
        <div className="mx-auto grid w-full max-w-[1040px] items-center gap-12 lg:grid-cols-[1fr_400px] lg:gap-16">
          <div>
            <h1 className="cartel cartel-lg">Solicitud enviada</h1>
            <p className="mt-5 max-w-[28em] text-[19px]">
              Te confirmaremos la reserva lo antes posible. Puedes ver su estado en «Mis reservas».
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => router.push('/reservations/me')} className="btn btn-tinta">Mis reservas</button>
              <button onClick={() => router.push('/')} className="btn btn-linea">Volver al inicio</button>
            </div>
            <MesaVista comensales={guests} mesa="#DB2A1A" animada className="mt-12 hidden max-h-[230px] max-w-full lg:block" />
          </div>
          <div className="[animation:imprimir_1.1s_steps(14)_both]">
            <Comanda
              filas={filas}
              pie={reservationId && (
                <p className="cartel mt-4 border-t-2 border-dashed border-linea pt-5 text-center text-[30px]">Ref: MRQ-{String(reservationId).padStart(5, '0')}</p>
              )}
            />
          </div>
        </div>
      </section>
    );
  }

  const redondo = 'grid h-14 w-14 place-items-center rounded-full bg-tinta text-[30px] font-bold leading-none text-white transition-transform hover:scale-105 active:scale-95 disabled:opacity-30';

  return (
    <section className="margen min-h-[100svh] bg-rosa pb-20 pt-28 sm:pt-32">
      <div className="mx-auto max-w-[1180px]">
        <BackButton onClick={() => step > 1 ? setStep(s => s - 1) : router.push('/')} className="mb-3" />
        <h1 ref={cabeceraRef} className="cartel cartel-lg mb-8 scroll-mt-36">Reservar mesa</h1>
        <Stepper current={step} />

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-14">
          <div>
            {step === 1 && (
              <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
                {montado ? <Calendar selected={date} onSelect={elegirDia} /> : <div className="min-h-[440px]" />}
                <div className="space-y-9">
                  <div>
                    <h2 className="cartel mb-4 text-[34px]">Hora</h2>
                    {horasReserva(date || undefined, montado ? ahoraEnMadrid() : undefined).map(({ nombre, servicio, horas }) => (
                      <div key={nombre} role="group" aria-label={nombre} className="mb-4">
                        <p className="mb-2">{nombre}</p>
                        <div className="flex min-h-[46px] flex-wrap items-center gap-2">
                          {horas.length === 0 && <p className="font-bold">{servicio ? 'Ya no quedan horas hoy' : 'Sin servicio este día'}</p>}
                          {horas.map(t => (
                            <button key={t} type="button" onClick={() => setTime(t)} aria-pressed={time === t}
                              className={`min-h-[46px] rounded-full px-[18px] font-bold tabular-nums transition-colors ${time === t ? 'bg-tomate text-white' : 'bg-white hover:bg-tinta hover:text-white'}`}>
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div>
                    <h2 className="cartel mb-4 text-[34px]">Comensales</h2>
                    <div className="flex items-center gap-5">
                      <button type="button" aria-label="Quitar un comensal" disabled={guests === 1} onClick={() => setGuests(g => Math.max(1, g - 1))} className={redondo}>−</button>
                      <output aria-live="polite" className="cartel min-w-[1.1em] text-center text-[64px] tabular-nums">{guests}</output>
                      <button type="button" aria-label="Añadir un comensal" disabled={guests === MAX_GUESTS} onClick={() => setGuests(g => Math.min(MAX_GUESTS, g + 1))} className={redondo}>+</button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
                  <h2 className="cartel cartel-sm">Elige sitio</h2>
                  <div className="flex rounded-full bg-white p-1.5" role="group" aria-label="Zona">
                    {(['interior', 'terraza'] as const).map(loc => (
                      <button key={loc} type="button" onClick={() => setLocationTab(loc)} aria-pressed={locationTab === loc}
                        className={`min-h-[44px] rounded-full px-6 font-bold transition-colors ${locationTab === loc ? 'bg-tinta text-white' : 'hover:bg-rosa'}`}>
                        {loc.charAt(0).toUpperCase() + loc.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* El suelo de la sala, visto desde arriba */}
                <div
                  className={`min-h-[380px] rounded-ficha p-4 text-white transition-colors duration-500 sm:p-7 ${locationTab === 'interior' ? 'bg-botella' : 'bg-[#2F6FA3]'}`}
                  style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.07) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,.07) 2px, transparent 2px)', backgroundSize: '56px 56px' }}
                >
                  {loadingTables ? (
                    <div className="grid min-h-[320px] place-content-center justify-items-center text-center" role="status">
                      <MesaVista comensales={guests} animada className="mb-7 h-36 max-w-full animate-pulse" />
                      <p className="cartel text-[30px]">Buscando mesas disponibles...</p>
                      {isFirstRequestRef.current && <p className="mt-3 max-w-[30em]">{COLD_START_HINT}</p>}
                    </div>
                  ) : tablesError ? (
                    <ErrorState message={tablesError} onRetry={loadTables} />
                  ) : filteredTables.length === 0 ? (
                    <div className="grid min-h-[320px] place-content-center text-center">
                      <p className="cartel text-[30px]">No hay mesas disponibles en {locationTab}.</p>
                      <p className="mt-3">Prueba en la otra zona o cambia la hora.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
                      {filteredTables.map(table => {
                        const isSelected = selectedTable?.id === table.id;
                        return (
                          <button key={table.id} type="button" onClick={() => setSelectedTable(table)} aria-pressed={isSelected}
                            className={`group flex flex-col items-center justify-between gap-4 rounded-campo px-3 pb-4 pt-5 text-center transition-colors ${table.capacity > 4 ? 'col-span-2' : ''} ${isSelected ? 'bg-manzana text-tinta' : 'hover:bg-white/15'}`}>
                            <span className="flex h-[118px] w-full items-center justify-center sm:h-[132px]">
                              <MesaVista comensales={table.capacity} mesa={isSelected ? '#DB2A1A' : '#fff'} silla={isSelected ? '#0B2219' : '#FFC4CF'}
                                className="max-h-full max-w-full transition-transform duration-500 ease-[cubic-bezier(.2,1.4,.4,1)] group-hover:scale-[1.06]" />
                            </span>
                            <span>
                              <span className="cartel block text-[28px]">Mesa {table.number}</span>
                              <span className="block text-[16px]">{isSelected ? 'La tuya' : `Hasta ${table.capacity} personas`}</span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}

            {step === 3 && selectedTable && (
              <div className="rounded-ficha bg-white p-6 sm:p-9">
                <h2 className="cartel cartel-sm mb-6">¿Algo que debamos saber?</h2>
                <label htmlFor="reservation-notes" className="campo-label">Notas (opcional)</label>
                <textarea id="reservation-notes" rows={4} maxLength={500} value={notes} onChange={e => setNotes(e.target.value)}
                  className="campo resize-none" placeholder="Alergias, silla para bebé, una celebración..." />
                {bookingError && <p role="alert" className="aviso-error mt-5">{bookingError}</p>}
                <button onClick={handleBook} disabled={booking || authLoading} className="btn btn-tomate mt-6 w-full !min-h-[60px] !text-[18px] sm:w-auto sm:!px-10">
                  {booking ? 'Enviando...' : !user ? 'Inicia sesión para reservar' : 'Solicitar reserva'}
                </button>
                {booking && isFirstRequestRef.current && <p className="mt-3 text-[15px] text-tinta-suave">{COLD_START_HINT}</p>}
              </div>
            )}

            <div className="mt-8 flex justify-between">
              {step > 1 ? (
                <button onClick={() => setStep(s => s - 1)} className="btn btn-linea">Atrás</button>
              ) : <div />}
              {step === 1 && (
                <button onClick={goToStep2} disabled={!date || !time} className="btn btn-tinta !px-10">Continuar</button>
              )}
              {step === 2 && (
                <button onClick={() => setStep(3)} disabled={!selectedTable} className="btn btn-tinta !px-10">Continuar</button>
              )}
            </div>
          </div>

          <div className="lg:sticky lg:top-28">
            <Comanda filas={filas} />
          </div>
        </div>
      </div>
    </section>
  );
}
