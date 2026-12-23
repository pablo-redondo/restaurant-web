interface Props {
  className?: string;
  /** Lo que haya que añadir en ese formulario en concreto. */
  children?: React.ReactNode;
}

/** El restaurante no existe, pero lo que se escribe en los formularios se guarda. */
export default function AvisoDemo({ className = '', children }: Props) {
  return (
    <p className={`rounded-btn border border-forest-200 bg-white px-4 py-3 text-[15px] text-texto ${className}`}>
      <strong className="text-forest">Esto es una demo.</strong> El restaurante es ficticio: no uses datos reales. {children}
    </p>
  );
}
