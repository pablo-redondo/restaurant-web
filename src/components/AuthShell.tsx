import type { ReactNode } from 'react';
import { CopaVino, Manzana, Plato, type PlatoId } from './mesa/Vajilla';

/** Pantalla partida de acceso y registro: el mantel a un lado, el formulario al otro. */
export default function AuthShell({ titulo, intro, plato, color, children }: {
  titulo: string; intro: string; plato: PlatoId; color: string; children: ReactNode;
}) {
  return (
    <section className={`grid min-h-[100svh] lg:grid-cols-[1.1fr_1fr] ${color}`}>
      <div className="relative min-h-[250px] overflow-hidden lg:min-h-0">
        <Plato id={plato} className="anim-servir absolute -right-[12%] top-[70px] w-[74%] max-w-[380px] lg:-left-[12%] lg:right-auto lg:top-1/2 lg:-mt-[min(24vw,42vh)] lg:w-[min(48vw,84vh)] lg:max-w-none" />
        <CopaVino className="anim-caer absolute right-[6%] top-[16%] hidden w-[20%] [animation-delay:150ms] lg:block" />
        <Manzana sombra className="anim-caer absolute bottom-6 left-[8%] w-20 [animation-delay:260ms] lg:bottom-[12%] lg:left-auto lg:right-[10%] lg:w-[19%]" />
      </div>
      <div className="margen flex flex-col justify-center rounded-t-[32px] bg-white py-12 text-tinta lg:rounded-none lg:!px-[7vw] lg:pt-32">
        <div className="mx-auto w-full max-w-[440px] lg:mx-0">
          <h1 className="cartel cartel-lg !text-[clamp(52px,6.4vw,100px)]">{titulo}</h1>
          <p className="mb-8 mt-4 text-[19px]">{intro}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
