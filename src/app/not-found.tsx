import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="margen flex min-h-[calc(100svh-72px)] items-center bg-forest py-24 text-white">
      <div className="sala">
        <h1 className="titulo titulo-xl">Página no<br /><span className="text-lime">encontrada</span></h1>
        <p className="mt-8 max-w-[30em] text-[18px] leading-[1.7] text-forest-100">
          Parece que esta página no existe o se ha movido. Prueba desde el inicio o haz una reserva directamente.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-lima">Volver al inicio</Link>
          <Link href="/reservations" className="btn btn-linea-clara">Reservar mesa</Link>
        </div>
      </div>
    </section>
  );
}
