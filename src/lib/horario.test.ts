import { ahoraEnMadrid, cierraElDia, estadoLocal, horasReserva } from './horario';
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
    expect(ahoraEnMadrid(new Date('2026-12-22T12:45:00Z'))).toEqual({ iso: '2026-12-22', dia: 2, hora: '13:45' });
    // Y la fecha: a las 23:30 UTC en Madrid ya es el día siguiente.
    expect(ahoraEnMadrid(new Date('2026-12-22T23:30:00Z'))).toEqual({ iso: '2026-12-23', dia: 3, hora: '00:30' });
  });
});

describe('horas reservables', () => {
  const de = (iso?: string) => horasReserva(iso).map(t => t.horas);

  it('de martes a sábado, comida y cena desde la apertura', () => {
    expect(de('2026-12-22')).toEqual([['13:30', '14:00', '14:30', '15:00'], ['20:30', '21:00', '21:30', '22:00']]);
    expect(de('2026-12-26')).toEqual(de('2026-12-22'));
  });

  it('el domingo solo comida y el lunes nada', () => {
    expect(de('2026-12-27')).toEqual([['13:30', '14:00', '14:30', '15:00'], []]);
    expect(de('2026-12-28')).toEqual([[], []]);
    expect([0, 1, 2, 3, 4, 5, 6].filter(cierraElDia)).toEqual([1]);
  });

  it('hoy quita las horas que ya han pasado, también la de este mismo minuto', () => {
    const hoy = (hora: string) => horasReserva('2026-12-22', { iso: '2026-12-22', hora }).map(t => t.horas);
    expect(hoy('14:00')).toEqual([['14:30', '15:00'], ['20:30', '21:00', '21:30', '22:00']]);
    expect(hoy('22:10')).toEqual([[], []]);
    expect(horasReserva('2026-12-22', { iso: '2026-12-22', hora: '18:00' })[0].servicio).toBe(true);
    expect(horasReserva('2026-12-23', { iso: '2026-12-22', hora: '22:10' }).map(t => t.horas)).toEqual(de('2026-12-23'));
  });

  it('sin fecha elegida ofrece todas las horas de apertura', () => {
    expect(de()).toEqual(de('2026-12-22'));
  });
});

describe('isoLocal', () => {
  it('conserva el día elegido aunque sea medianoche local', () => {
    expect(isoLocal(new Date(2026, 11, 24))).toBe('2026-12-24');
    expect(isoLocal(new Date(2026, 6, 1))).toBe('2026-07-01');
  });
});
