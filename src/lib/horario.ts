/**
 * Horario de apertura: única fuente para el pie, contacto, el «abierto ahora» y las reservas.
 * La API lo repite en `src/utils/horario.ts` (restaurant-api) para rechazar reservas fuera de él.
 */

type Turno = [apertura: string, cierre: string];

/** Índice = Date.getDay(): 0 domingo … 6 sábado */
const TURNOS: Turno[][] = [
  [['13:30', '16:30']],
  [],
  [['13:30', '16:00'], ['20:30', '23:00']],
  [['13:30', '16:00'], ['20:30', '23:00']],
  [['13:30', '16:00'], ['20:30', '23:00']],
  [['13:30', '16:30'], ['20:30', '23:30']],
  [['13:30', '16:30'], ['20:30', '23:30']],
];

const NOMBRES = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

export const HORARIO = [
  { dias: 'Lunes',           diasSemana: [1],       comida: null,            cena: null },
  { dias: 'Martes a jueves', diasSemana: [2, 3, 4], comida: '13:30 – 16:00', cena: '20:30 – 23:00' },
  { dias: 'Viernes y sábado', diasSemana: [5, 6],   comida: '13:30 – 16:30', cena: '20:30 – 23:30' },
  { dias: 'Domingo',         diasSemana: [0],       comida: '13:30 – 16:30', cena: null },
];

/** Horas a las que se puede pedir mesa, siempre que el local esté abierto ese día. */
const HORAS_RESERVA = [
  { nombre: 'Comida', horas: ['13:30', '14:00', '14:30', '15:00'] },
  { nombre: 'Cena',   horas: ['20:30', '21:00', '21:30', '22:00'] },
];

/** `dia` = Date.getDay() */
export const cierraElDia = (dia: number) => TURNOS[dia].length === 0;

/**
 * Horas reservables por servicio. Sin fecha (YYYY-MM-DD), las de cualquier día de apertura.
 * Con `ahora` se quitan las que ya han pasado; `servicio` dice si ese día se abre en ese turno.
 */
export function horasReserva(
  iso?: string,
  ahora?: { iso: string; hora: string },
): { nombre: string; servicio: boolean; horas: string[] }[] {
  const turnos = iso ? TURNOS[new Date(`${iso}T12:00:00`).getDay()] : TURNOS.flat();
  return HORAS_RESERVA.map(({ nombre, horas }) => {
    const abiertas = horas.filter(h => turnos.some(([a, c]) => h >= a && h < c));
    return {
      nombre,
      servicio: abiertas.length > 0,
      horas: iso && ahora ? abiertas.filter(h => `${iso} ${h}` > `${ahora.iso} ${ahora.hora}`) : abiertas,
    };
  });
}

/** Fecha, día de la semana y hora en Madrid, esté donde esté quien mira la web. */
export function ahoraEnMadrid(fecha = new Date()): { iso: string; dia: number; hora: string } {
  const p = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(fecha);
  const de = (t: string) => p.find(x => x.type === t)?.value ?? '';
  return {
    iso: `${de('year')}-${de('month')}-${de('day')}`,
    dia: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(de('weekday')),
    hora: `${de('hour')}:${de('minute')}`,
  };
}

export function estadoLocal(dia: number, hora: string): { abierto: boolean; texto: string } {
  const actual = TURNOS[dia].find(([a, c]) => hora >= a && hora < c);
  if (actual) return { abierto: true, texto: `Abierto ahora, hasta las ${actual[1]}` };

  const luego = TURNOS[dia].find(([a]) => hora < a);
  if (luego) return { abierto: false, texto: `Abrimos hoy a las ${luego[0]}` };

  for (let i = 1; i <= 7; i++) {
    const d = (dia + i) % 7;
    if (TURNOS[d].length) {
      return { abierto: false, texto: `Abrimos ${i === 1 ? 'mañana' : `el ${NOMBRES[d]}`} a las ${TURNOS[d][0][0]}` };
    }
  }
  return { abierto: false, texto: 'Cerrado' };
}
