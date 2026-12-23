/** Avance de lectura. Lo mueve el CSS (`.progreso-pagina`), sin escuchar el scroll. */
export default function ScrollProgress() {
  return (
    <div
      aria-hidden="true"
      className="progreso-pagina pointer-events-none fixed inset-x-0 top-0 z-[9997] hidden h-[2px] bg-lime motion-safe:supports-[(animation-timeline:view())_and_(animation-range:entry)]:block"
    />
  );
}
