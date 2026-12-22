'use client';

import { useEffect, useState } from 'react';

type Category = { id: string; title: string };

/** Índice de la carta: flota abajo, al alcance del pulgar. */
export default function CartaCategoryNav({ categories }: { categories: Category[] }) {
  const [active, setActive] = useState<string | undefined>(categories[0]?.id);

  useEffect(() => {
    const onScroll = () => {
      let current = categories[0]?.id;
      for (const c of categories) {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = c.id;
      }
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [categories]);

  return (
    <nav aria-label="Secciones de la carta" className="pointer-events-none sticky bottom-3 z-40 -mt-[72px] flex justify-center px-3 pb-3 sm:bottom-5">
      <ul className="pointer-events-auto flex rounded-full bg-tinta p-1.5 text-white shadow-[0_0_0_2px_rgba(255,255,255,.16),0_12px_30px_-6px_rgba(11,34,25,.5)]">
        {categories.map(c => (
          <li key={c.id}>
            <a
              href={`#${c.id}`}
              aria-current={active === c.id ? 'true' : undefined}
              className={`flex h-11 items-center rounded-full px-3 text-[15px] font-bold transition-colors sm:px-6 sm:text-[16px] ${
                active === c.id ? 'bg-white text-tinta' : 'hover:bg-white/15'
              }`}
            >
              {c.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
