import { ahoraEnMadrid, estadoLocal } from './horario';
import { isoLocal } from './fechas';

describe('estado de apertura', () => {
  it('durante un turno, dice hasta qué hora está abierto', () => {
    expect(estadoLocal(2, '14:00')).toEqual({ abierto: true, texto: 'Abierto ahora, hasta las 16:00' });
  });

  it('entre turnos, anuncia el siguiente del mismo día', () => {
    expect(estadoLocal(5, '18:00')).toEqual({ abierto: false, texto: 'Abrimos hoy a las 20:30' });
  });

  it('el domingo por la noche salta el lunes, que se cierra', () => {
    expect(estadoLocal(0, '21:00')).toEqual({ abierto: false, texto: 'Abrimos el martes a las 13:30' });
  });

  it('el lunes anuncia la apertura de mañana', () => {
    expect(estadoLocal(1, '12:00').texto).toBe('Abrimos mañana a las 13:30');
  });

  it('usa la hora de Madrid, no la del visitante', () => {
    // 22 dic 2026 es martes; 12:45 UTC son las 13:45 en Madrid.
    expect(ahoraEnMadrid(new Date('2026-12-22T12:45:00Z'))).toEqual({ dia: 2, hora: '13:45' });
  });
});

describe('isoLocal', () => {
  it('conserva el día elegido aunque sea medianoche local', () => {
    expect(isoLocal(new Date(2026, 11, 24))).toBe('2026-12-24');
    expect(isoLocal(new Date(2026, 6, 1))).toBe('2026-07-01');
  });
});
