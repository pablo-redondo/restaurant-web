/** Horario de apertura: única fuente para el pie, contacto y el «abierto ahora». */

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

/** Día de la semana y hora en Madrid, esté donde esté quien mira la web. */
export function ahoraEnMadrid(fecha = new Date()): { dia: number; hora: string } {
  const p = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Madrid', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(fecha);
  const de = (t: string) => p.find(x => x.type === t)?.value ?? '';
  return {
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
