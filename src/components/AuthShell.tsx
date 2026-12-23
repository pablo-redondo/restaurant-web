import Image from 'next/image';

interface Props {
  titulo: string;
  intro: string;
  children: React.ReactNode;
}

/** Acceso y registro: el formulario junto a la barra del restaurante. */
export default function AuthShell({ titulo, intro, children }: Props) {
  return (
    <section className="grid min-h-[calc(100svh-72px)] grid-rows-[auto_1fr] bg-salvia lg:grid-cols-2 lg:grid-rows-1">
      <div className="relative h-[190px] overflow-hidden bg-noche sm:h-[260px] lg:hidden">
        <Image src="/interior.webp" alt="" fill priority sizes="100vw" className="object-cover object-[50%_52%]" />
      </div>
      <div className="hidden bg-noche lg:block">
        {/* La foto es más alta que la ventana: se ve la sala, no el borde inferior */}
        <div className="sticky top-[72px] h-[calc(100svh-72px)] overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-[122%]">
            <Image src="/interior.webp" alt="" fill priority sizes="50vw" className="object-cover object-top" />
          </div>
        </div>
      </div>
      <div className="flex items-start px-5 py-10 lg:items-center lg:py-14 sm:px-8 lg:px-16">
        <div className="mx-auto w-full max-w-[460px]">
          <h1 className="titulo titulo-lg text-forest">{titulo}</h1>
          <p className="mb-9 mt-4 text-[17px] text-texto">{intro}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
