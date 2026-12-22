import Link from 'next/link';
import { Cuchillo, Tenedor } from '@/components/mesa/Vajilla';

export default function NotFound() {
  return (
    <section className="margen relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-rosa pb-16 pt-32 text-center">
      <p className="sr-only">Error 404</p>
      {/* El plato vacío hace de cero */}
      <div aria-hidden="true" className="flex items-center justify-center gap-[2vw]">
        <span className="cartel text-[clamp(150px,30vw,430px)] text-tomate">4</span>
        <span className="relative block w-[clamp(120px,25vw,360px)]">
          <Tenedor className="absolute left-[27%] top-[21%] z-10 h-[58%] rotate-[38deg]" />
          <Cuchillo className="absolute right-[27%] top-[21%] z-10 h-[58%] -rotate-[38deg]" />
          <svg viewBox="0 0 612 612" className="w-full">
            <circle cx="314" cy="318" r="280" fill="rgba(11,34,25,.22)" />
            <circle cx="300" cy="300" r="280" fill="#fff" />
            <circle cx="300" cy="300" r="266" fill="none" stroke="#DB2A1A" strokeWidth="9" />
            <circle cx="300" cy="300" r="206" fill="#DDE3E0" /><circle cx="305" cy="306" r="201" fill="#F5F6F5" />
          </svg>
        </span>
        <span className="cartel text-[clamp(150px,30vw,430px)] text-tomate">4</span>
      </div>
      <h1 className="cartel cartel-md mt-4">Aquí ya hemos recogido</h1>
      <p className="mt-4 max-w-[30em]">Esta página no existe o se ha movido. Vuelve al inicio o reserva mesa directamente.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-tinta">Volver al inicio</Link>
        <Link href="/reservations" className="btn btn-linea">Reservar mesa</Link>
      </div>
    </section>
  );
}
