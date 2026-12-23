'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import AvisoDemo from '@/components/AvisoDemo';
import { tablesApi, reservationsApi, describeApiError } from '@/lib/api';
import { fechaLarga, isoLocal } from '@/lib/fechas';
import { ahoraEnMadrid, cierraElDia, horasReserva } from '@/lib/horario';
import type { Table } from '@/types';
import MesaPlano from '@/components/MesaPlano';
import PlanoSala from '@/components/PlanoSala';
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
  const flecha = 'grid h-11 w-11 place-items-center rounded-btn border border-[#9DB5A6] text-forest transition-colors hover:bg-forest hover:text-white disabled:pointer-events-none disabled:opacity-30';

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <p className="titulo titulo-sm text-forest" aria-live="polite">{MONTHS[viewMonth]} {viewYear}</p>
        <div className="flex gap-2">
          <button type="button" onClick={prevMonth} disabled={esMesActual} aria-label="Mes anterior" className={flecha}>
            <svg aria-hidden="true" width="11" height="18" viewBox="0 0 11 18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 2 2 9l7 7" /></svg>
          </button>
          <button type="button" onClick={nextMonth} aria-label="Mes siguiente" className={flecha}>
            <svg aria-hidden="true" width="11" height="18" viewBox="0 0 11 18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m2 2 7 7-7 7" /></svg>
          </button>
        </div>
      </div>
      <div className="mb-1 grid grid-cols-7">
        {WEEKDAYS.map(d => <div key={d} className="py-1 text-center text-[15px] text-tenue">{d}</div>)}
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
              className={`flex aspect-square w-full items-center justify-center rounded-btn text-[16px] font-semibold tabular-nums text-forest transition-colors
                ${isSelected ? '!text-lime bg-forest'
                : isPast || completo ? 'cursor-not-allowed !font-normal !text-forest/35'
                : isToday   ? 'border-2 border-forest hover:bg-forest-100'
                :             'hover:bg-forest-100'}`}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>
      <p className="mt-4 text-[15px] text-tenue">Los lunes cerramos.</p>
    </div>
  );
}

const STEPS = ['Día y hora', 'Mesa', 'Confirmar'];
const MAX_GUESTS = 20;

function Stepper({ current }: { current: number }) {
  return (
    <ol className="tarjeta grid grid-cols-3 overflow-hidden">
      {STEPS.map((label, i) => {
        const n = i + 1;
        const hecho = current > n;
        const activo = current === n;
        return (
          <li key={label} aria-current={activo ? 'step' : undefined}
            className={`flex min-h-[64px] items-center gap-3 border-b-[3px] px-3 text-[15px] font-semibold transition-colors sm:px-6 sm:text-[16px] ${activo ? 'border-lime text-forest' : hecho ? 'border-forest text-forest' : 'border-transparent text-tenue'}`}>
            <span aria-hidden="true" className={`hidden h-7 w-7 shrink-0 place-items-center rounded-full text-[14px] sm:grid ${activo || hecho ? 'bg-forest text-lime' : 'bg-forest-100'}`}>{hecho ? '✓' : n}</span>
            {label}
          </li>
        );
      })}
    </ol>
  );
}

function Resumen({ filas }: { filas: { label: string; value: string }[] }) {
  return (
    <dl className="divide-y divide-forest-100">
      {filas.map(({ label, value }) => (
        <div key={label} className="flex min-h-[54px] items-center justify-between gap-6 py-3 text-[16px]">
          <dt className="text-tenue">{label}</dt>
          <dd className="text-right font-semibold text-forest">{value || <span className="font-normal text-tenue">Por elegir</span>}</dd>
        </div>
      ))}
    </dl>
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
  const [sala, setSala] = useState<Table[]>([]);
  const [buscarAlEntrar, setBuscarAlEntrar] = useState(false);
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

  // La reserva rápida de la portada enlaza con ?date&time&guests. Se lee aquí (y no
  // con useSearchParams) para que la página siga prerenderizándose entera.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const n = Number(q.get('guests'));
    if (Number.isInteger(n) && n >= 1 && n <= MAX_GUESTS) setGuests(n);

    const dia = q.get('date') ?? '';
    const hora = q.get('time') ?? '';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dia) || Number.isNaN(new Date(`${dia}T12:00:00`).getTime())) return;
    // Un enlace viejo puede traer una hora que ya pasó o un día cerrado: se queda en el paso 1.
    if (!horasReserva(dia, ahoraEnMadrid()).some(({ horas }) => horas.includes(hora))) return;
    setDate(dia);
    setTime(hora);
    setStep(2);
    setBuscarAlEntrar(true);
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
      // El resto de la sala solo completa el plano: si falla, se ven las libres y ya está.
      tablesApi.plano().then(r => setSala(r.tables.filter(t => t.is_active))).catch(() => {});
    } catch (err) {
      setTablesError(describeApiError(err));
      setTables([]);
    } finally {
      setLoadingTables(false);
      isFirstRequestRef.current = false;
    }
  }, [date, time, guests]);

  useEffect(() => {
    if (!buscarAlEntrar) return;
    setBuscarAlEntrar(false);
    loadTables();
  }, [buscarAlEntrar, loadTables]);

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
  const libres = new Set(tables.map(t => t.id));
  const mesasPlano = [...filteredTables, ...sala.filter(t => t.location === locationTab && !libres.has(t.id))]
    .sort((a, b) => a.number - b.number);

  const personas = `${guests} ${guests === 1 ? 'persona' : 'personas'}`;
  const filas = [
    { label: 'Día', value: date && fechaLarga(date) },
    { label: 'Hora', value: time },
    { label: 'Comensales', value: personas },
    { label: 'Mesa', value: selectedTable ? `Mesa ${selectedTable.number}, ${selectedTable.location}` : '' },
  ];

  if (success) {
    return (
      <section className="margen flex min-h-[calc(100svh-72px)] items-center bg-forest py-16 text-white sm:py-24">
        <div className="sala grid items-center gap-x-20 gap-y-12 lg:grid-cols-[1fr_420px]">
          <div className="anim-fade-up">
            <h1 className="titulo titulo-xl !text-[clamp(38px,6vw,88px)] text-lime">Solicitud enviada</h1>
            <p className="mt-7 max-w-[30em] text-[18px] leading-[1.7] text-forest-100">
              Confirmaremos tu reserva lo antes posible. Puedes ver su estado en «Mis reservas».
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <button onClick={() => router.push('/reservations/me')} className="btn btn-lima">Mis reservas</button>
              <button onClick={() => router.push('/')} className="btn btn-linea-clara">Volver al inicio</button>
            </div>
          </div>
          <div className="anim-scale-in rounded-card-lg bg-white p-7 sm:p-9">
            {reservationId && <p className="titulo titulo-sm mb-4 text-forest">Ref: MRQ-{String(reservationId).padStart(5, '0')}</p>}
            <Resumen filas={filas} />
          </div>
        </div>
      </section>
    );
  }

  const cantidad = 'grid h-[52px] w-[52px] place-items-center rounded-btn border border-[#9DB5A6] text-[26px] leading-none text-forest transition-colors hover:bg-forest hover:text-white disabled:pointer-events-none disabled:opacity-30';

  return (
    <div className="min-h-[calc(100svh-72px)] bg-salvia">
      <header className="margen bg-forest pb-24 pt-8 text-white sm:pt-12">
        <div className="sala">
          <BackButton onClick={() => step > 1 ? setStep(s => s - 1) : router.push('/')} className="mb-5 text-forest-200" />
          <h1 ref={cabeceraRef} className="titulo titulo-lg scroll-mt-[110px]">Reservar mesa</h1>
          <p className="mt-4 text-[17px] text-forest-100">Elige día, hora y número de comensales para ver las mesas disponibles.</p>
        </div>
      </header>

      <div className="margen -mt-12 pb-20">
        <div className="sala">
          <Stepper current={step} />

          <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
            <div>
              {step === 1 && (
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="tarjeta p-5 sm:p-7">
                    {montado ? <Calendar selected={date} onSelect={elegirDia} /> : <div className="min-h-[440px]" />}
                  </div>
                  <div className="space-y-6">
                    <div className="tarjeta p-5 sm:p-7">
                      <h2 className="titulo titulo-sm mb-5 text-forest">Hora</h2>
                      {horasReserva(date || undefined, montado ? ahoraEnMadrid() : undefined).map(({ nombre, servicio, horas }) => (
                        <div key={nombre} role="group" aria-label={nombre} className="mb-5 last:mb-0">
                          <p className="mb-2 text-[15px] text-tenue">{nombre}</p>
                          {horas.length === 0 ? (
                            <p className="flex min-h-[48px] items-center font-semibold text-forest">{servicio ? 'Ya no quedan horas hoy' : 'Sin servicio este día'}</p>
                          ) : (
                            <div className="grid grid-cols-4 gap-2">
                              {horas.map(t => (
                                <button key={t} type="button" onClick={() => setTime(t)} aria-pressed={time === t}
                                  className={`min-h-[48px] rounded-btn border text-[16px] font-semibold tabular-nums transition-colors ${time === t ? 'border-forest bg-forest text-lime' : 'border-[#9DB5A6] text-forest hover:border-forest hover:bg-forest-100'}`}>
                                  {t}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="tarjeta p-5 sm:p-7">
                      <h2 className="titulo titulo-sm mb-5 text-forest">Comensales</h2>
                      <div className="flex items-center gap-5">
                        <button type="button" aria-label="Quitar un comensal" disabled={guests === 1} onClick={() => setGuests(g => Math.max(1, g - 1))} className={cantidad}>−</button>
                        <output aria-live="polite" className="titulo min-w-[1.6em] text-center text-[42px] tabular-nums text-forest">{guests}</output>
                        <button type="button" aria-label="Añadir un comensal" disabled={guests === MAX_GUESTS} onClick={() => setGuests(g => Math.min(MAX_GUESTS, g + 1))} className={cantidad}>+</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="tarjeta p-5 sm:p-7">
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                    <h2 className="titulo titulo-md text-forest">Elige tu mesa</h2>
                    <div className="flex rounded-card bg-forest-100 p-1" role="group" aria-label="Zona">
                      {(['interior', 'terraza'] as const).map(loc => (
                        <button key={loc} type="button" onClick={() => setLocationTab(loc)} aria-pressed={locationTab === loc}
                          className={`pastilla ${locationTab === loc ? 'bg-forest text-white' : 'text-forest hover:bg-white'}`}>
                          {loc.charAt(0).toUpperCase() + loc.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>

                  {loadingTables ? (
                    <div className="grid min-h-[280px] place-content-center justify-items-center text-center" role="status">
                      <MesaPlano plazas={4} className="mb-6 animate-pulse" />
                      <p className="titulo titulo-sm text-forest">Buscando mesas disponibles...</p>
                      {isFirstRequestRef.current && <p className="mt-3 max-w-[30em] text-[15px] text-tenue">{COLD_START_HINT}</p>}
                    </div>
                  ) : tablesError ? (
                    <ErrorState message={tablesError} onRetry={loadTables} />
                  ) : filteredTables.length === 0 ? (
                    <div className="grid min-h-[280px] place-content-center text-center">
                      <p className="titulo titulo-sm text-forest">No hay mesas disponibles en {locationTab}.</p>
                      <p className="mt-3 text-texto">Prueba en la otra zona o cambia la hora.</p>
                    </div>
                  ) : (
                    <>
                      <PlanoSala zona={locationTab}>
                        {mesasPlano.map(table => {
                          const libre = libres.has(table.id);
                          const isSelected = selectedTable?.id === table.id;
                          const detalle = isSelected ? 'Seleccionada' : libre ? `Hasta ${table.capacity} personas` : table.capacity < guests ? 'Pequeña' : 'Ocupada';
                          return (
                            <li key={table.id}>
                              <button type="button" disabled={!libre} onClick={() => setSelectedTable(table)} aria-pressed={isSelected}
                                className={`flex w-full flex-col sm:min-w-[132px] items-center rounded-card-lg px-2 py-3 text-center text-forest sm:px-3 transition-[transform,background-color] duration-200 ${isSelected ? 'bg-forest !text-white' : libre ? 'hover:-translate-y-1 hover:bg-white' : 'cursor-not-allowed opacity-60'}`}>
                                <MesaPlano plazas={table.capacity}
                                  mesa={isSelected ? '#C8DC2E' : libre ? '#172E22' : '#B9C2BA'} silla={isSelected ? '#7AAD94' : libre ? '#7AAD94' : '#D3D9D2'}
                                  className="h-[76px] max-w-full" />
                                <span className="titulo mt-3 block text-[18px]">Mesa {table.number}</span>
                                <span className={`mt-1 block text-[14px] ${isSelected ? 'font-semibold text-lime' : 'text-texto'}`}>{detalle}</span>
                              </button>
                            </li>
                          );
                        })}
                      </PlanoSala>
                      <p className="mt-4 text-[15px] text-tenue">
                        {filteredTables.length === 1 ? '1 mesa libre' : `${filteredTables.length} mesas libres`} en {locationTab} para {personas}, a las {time}. La posición en el plano es orientativa.
                      </p>
                    </>
                  )}
                </div>
              )}

              {step === 3 && selectedTable && (
                <div className="tarjeta p-5 sm:p-8">
                  <h2 className="titulo titulo-md mb-6 text-forest">Confirmar reserva</h2>
                  <AvisoDemo className="mb-6" />
                  <label htmlFor="reservation-notes" className="campo-label">Notas (opcional)</label>
                  <textarea id="reservation-notes" rows={4} maxLength={500} value={notes} onChange={e => setNotes(e.target.value)}
                    className="campo resize-none" placeholder="Alergias, silla para bebé, una celebración..." />
                  {bookingError && <p role="alert" className="aviso-error mt-5">{bookingError}</p>}
                  <button onClick={handleBook} disabled={booking || authLoading} className="btn btn-bosque mt-6 w-full sm:w-auto">
                    {booking ? 'Enviando...' : !user ? 'Inicia sesión para reservar' : 'Solicitar reserva'}
                  </button>
                  {booking && isFirstRequestRef.current && <p className="mt-3 text-[15px] text-tenue">{COLD_START_HINT}</p>}
                </div>
              )}

              <div className="mt-6 flex justify-between">
                {step > 1 ? <button onClick={() => setStep(s => s - 1)} className="btn btn-linea">Atrás</button> : <div />}
                {step === 1 && <button onClick={goToStep2} disabled={!date || !time} className="btn btn-bosque">Continuar</button>}
                {step === 2 && <button onClick={() => setStep(3)} disabled={!selectedTable} className="btn btn-bosque">Continuar</button>}
              </div>
            </div>

            <aside className="tarjeta p-6 sm:p-7 lg:sticky lg:top-[96px]">
              <h2 className="titulo titulo-sm mb-3 text-forest">Tu reserva</h2>
              <Resumen filas={filas} />
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
