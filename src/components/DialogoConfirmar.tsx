'use client';

import { useEffect, useRef } from 'react';

interface Props {
  abierto: boolean;
  titulo: string;
  texto: string;
  confirmar: string;
  volver: string;
  onConfirmar: () => void;
  onCerrar: () => void;
}

/** Confirmación de algo que no se puede deshacer. El foco empieza en la salida segura. */
export default function DialogoConfirmar({ abierto, titulo, texto, confirmar, volver, onConfirmar, onCerrar }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const seguroRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (abierto && !d.open) { d.showModal(); seguroRef.current?.focus(); }
    if (!abierto && d.open) d.close();
  }, [abierto]);

  return (
    <dialog
      ref={ref} onClose={onCerrar} aria-labelledby="dialogo-titulo" aria-describedby="dialogo-texto"
      onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
      className="m-auto w-[min(460px,calc(100vw-40px))] rounded-card-lg bg-white p-0 text-forest shadow-[0_30px_80px_rgba(8,18,12,.4)]"
    >
      <div className="p-6 sm:p-8">
        <h2 id="dialogo-titulo" className="titulo titulo-md">{titulo}</h2>
        <p id="dialogo-texto" className="mt-3 text-[17px] leading-[1.6] text-texto">{texto}</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row-reverse sm:justify-start">
          <button type="button" onClick={() => { ref.current?.close(); onConfirmar(); }} className="btn btn-sm bg-err text-white hover:brightness-110">{confirmar}</button>
          <button type="button" ref={seguroRef} onClick={() => ref.current?.close()} className="btn btn-sm btn-linea">{volver}</button>
        </div>
      </div>
    </dialog>
  );
}
