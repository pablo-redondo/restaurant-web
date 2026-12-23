import type { Metadata } from 'next';
import BackButton from '@/components/BackButton';

export const metadata: Metadata = {
  title: 'Aviso legal',
  description: 'Marqués es un restaurante ficticio: una demo del portfolio de Pablo Redondo.',
};

const h2 = 'titulo titulo-sm text-forest mb-3';

export default function AvisoLegalPage() {
  return (
    <section className="bg-crema margen py-16 sm:py-[88px]">
      <div className="max-w-3xl mx-auto">
        <h1 className="titulo titulo-lg text-forest mb-10">
          Aviso legal
        </h1>

        <div className="prose-custom space-y-8 text-texto text-[17px] leading-[1.8]">
          <div>
            <h2 className={h2}>Quién está detrás</h2>
            <p>Esta web es una demo hecha por Pablo Redondo para su portfolio. Contacto: <a href="mailto:pablo.redondo.costas@gmail.com" className="enlace">pablo.redondo.costas@gmail.com</a>.</p>
          </div>

          <div>
            <h2 className={h2}>Todo es ficticio</h2>
            <p>El restaurante, la dirección, el teléfono, el correo, la carta y los precios son inventados. Una reserva hecha aquí no te guarda mesa en ningún sitio.</p>
          </div>

          <div>
            <h2 className={h2}>Sin actividad comercial</h2>
            <p>No se vende nada ni se cobra nada. La demo puede dejar de funcionar o borrar sus datos en cualquier momento.</p>
          </div>

          <p className="text-[15px] text-tenue border-t border-[#D8E2DC] pt-6">Última actualización: diciembre de 2026</p>
        </div>

        <div className="mt-12">
          <BackButton href="/" label="Volver al inicio" />
        </div>
      </div>
    </section>
  );
}
