'use client';

import { useState } from 'react';

type Props = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'className'>;

/** Contraseña con opción de verla: en el móvil se falla mucho escribiendo a ciegas. */
export default function CampoContrasena(props: Props) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <input {...props} type={visible ? 'text' : 'password'} autoCapitalize="none" spellCheck={false} className="campo !pr-24" />
      <button type="button" onClick={() => setVisible(v => !v)} aria-controls={props.id}
        className="absolute inset-y-1 right-1 min-w-[76px] rounded-btn text-[15px] font-semibold text-forest transition-colors hover:bg-forest-100">
        {visible ? 'Ocultar' : 'Mostrar'}
      </button>
    </div>
  );
}
