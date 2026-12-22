/**
 * Fecha local en formato YYYY-MM-DD.
 *
 * No vale `d.toISOString().split('T')[0]`: convierte a UTC y, para una
 * medianoche en España (UTC+1/+2), devuelve el día ANTERIOR.
 */
export function isoLocal(d: Date): string {
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${dd}`;
}

/** «jueves, 24 de diciembre» a partir de una fecha de la API o del calendario. */
export function fechaLarga(iso: string, conAnio = false): string {
  return new Date(String(iso).substring(0, 10) + 'T12:00:00').toLocaleDateString('es-ES', {
    weekday: 'long', day: 'numeric', month: 'long', ...(conAnio ? { year: 'numeric' } : {}),
  });
}

/** La API devuelve «21:00:00»; en pantalla basta con «21:00». */
export const horaCorta = (t: string | undefined | null) => String(t ?? '').slice(0, 5);
