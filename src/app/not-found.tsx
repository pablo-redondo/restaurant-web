import Link from 'next/link';
import MesaPlano from '@/components/MesaPlano';

export default function NotFound() {
  return (
    <section className="margen flex min-h-[calc(100svh-72px)] items-center overflow-hidden bg-forest py-16 text-white">
      <div className="sala">
        {/* El cero es una mesa puesta para cuatro */}
        <p aria-hidden="true" className="anim-fade-up titulo flex items-center gap-[2vw] text-[clamp(110px,24vw,300px)] !leading-[0.8] text-forest-700">
          4<MesaPlano plazas={4} mesa="#C8DC2E" silla="#7AAD94" className="h-[.62em] w-auto" />4
        </p>
        <h1 className="titulo titulo-lg mt-10">Esta mesa no existe</h1>
        <p className="mt-5 max-w-[30em] text-[18px] leading-[1.7] text-forest-100">
          La página que buscas se ha movido o nunca estuvo aquí. En la sala sí nos quedan mesas.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/reservations" className="btn btn-lima">Reservar mesa</Link>
          <Link href="/" className="btn btn-linea-clara">Volver al inicio</Link>
        </div>
      </div>
    </section>
  );
}
