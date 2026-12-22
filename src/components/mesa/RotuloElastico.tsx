'use client';

import { useEffect, useRef } from 'react';

/**
 * Rótulo a todo el ancho cuyas letras se ensanchan cerca del puntero y ceden
 * sitio las demás, usando el eje de ancho de la tipografía variable. La suma de
 * anchos se mantiene, así que la palabra nunca se sale de la línea.
 */
const MIN = 62, MAX = 125, BASE = 74;

export default function RotuloElastico({ texto, className = '' }: { texto: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const letras = Array.from(el.children) as HTMLElement[];
    const n = letras.length;
    const actual = Array<number>(n).fill(BASE);
    let objetivo = Array<number>(n).fill(BASE);
    let raf = 0;

    const pintar = () => {
      let vivo = false;
      for (let i = 0; i < n; i++) {
        const d = objetivo[i] - actual[i];
        if (Math.abs(d) > 0.15) { actual[i] += d * 0.14; vivo = true; }
        letras[i].style.fontStretch = `${actual[i].toFixed(2)}%`;
      }
      raf = vivo ? requestAnimationFrame(pintar) : 0;
    };
    const arrancar = () => { if (!raf) raf = requestAnimationFrame(pintar); };

    const mover = (e: PointerEvent) => {
      const { left, width } = el.getBoundingClientRect();
      const x = ((e.clientX - left) / width) * n - 0.5;
      const peso = letras.map((_, i) => Math.exp(-((i - x) ** 2) / 1.6));
      const total = peso.reduce((a, b) => a + b, 0);
      const reparto = (BASE - MIN) * n;
      objetivo = peso.map(p => Math.min(MAX, MIN + (p / total) * reparto));
      arrancar();
    };
    const soltar = () => { objetivo = Array<number>(n).fill(BASE); arrancar(); };

    const zona = el.closest('section') ?? el;
    zona.addEventListener('pointermove', mover as EventListener);
    zona.addEventListener('pointerleave', soltar);
    return () => {
      cancelAnimationFrame(raf);
      zona.removeEventListener('pointermove', mover as EventListener);
      zona.removeEventListener('pointerleave', soltar);
    };
  }, []);

  return (
    <span className={`block ${className}`}>
      <span className="sr-only">{texto}</span>
      <span ref={ref} aria-hidden="true" className="flex justify-between">
        {texto.split('').map((l, i) => (
          <span key={i} className="block" style={{ fontStretch: `${BASE}%` }}>
            <span className="anim-subir block" style={{ animationDelay: `${i * 55}ms` }}>{l}</span>
          </span>
        ))}
      </span>
    </span>
  );
}
