import Image from 'next/image';

interface Props {
  titulo: string;
  texto: string;
  /** Encuadre de la foto de la sala (object-position). */
  encuadre: string;
}

/** Apertura de las páginas interiores: la sala a sangre y el titular abajo. */
export default function CabeceraFoto({ titulo, texto, encuadre }: Props) {
  return (
    <section className="relative flex h-[66svh] min-h-[460px] items-end overflow-hidden bg-noche">
      <div className="paralaje absolute inset-0"><Image src="/hero.webp" alt="" fill priority sizes="(min-width: 768px) 100vw, 120vw" className="anim-fade-in max-md:origin-top-left max-md:scale-[1.18] object-cover" style={{ objectPosition: encuadre }} /></div>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,18,12,.72)_0%,rgba(8,18,12,0)_30%),linear-gradient(8deg,rgba(8,18,12,.94)_10%,rgba(8,18,12,.55)_45%,rgba(8,18,12,0)_78%)]" />
      <div className="margen relative w-full pb-12 sm:pb-16">
        <div className="sala">
          <h1 className="anim-text-reveal titulo titulo-xl text-white" style={{ animationDelay: '0.12s' }}>{titulo}</h1>
          <p className="anim-fade-up mt-6 max-w-[32em] text-[17px] leading-[1.65] text-forest-100 md:text-[19px]" style={{ animationDelay: '0.3s' }}>{texto}</p>
        </div>
      </div>
    </section>
  );
}
