'use client';

import { useEffect, useState } from 'react';

type Category = { id: string; title: string };

export default function CartaCategoryNav({ categories }: { categories: Category[] }) {
  const [active, setActive] = useState(categories[0]?.id);

  useEffect(() => {
    const onScroll = () => {
      let current = categories[0]?.id;
      for (const c of categories) {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top - 180 <= 0) current = c.id;
      }
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [categories]);

  return (
    <nav aria-label="Secciones de la carta" className="sticky top-[72px] z-40 border-b border-forest-200 bg-salvia">
      <ul className="mx-auto flex max-w-[640px] justify-between px-3 sm:justify-center sm:gap-6">
        {categories.map(c => {
          const isActive = active === c.id;
          return (
            <li key={c.id}>
              <a
                href={`#${c.id}`} aria-current={isActive ? 'true' : undefined}
                className={`flex min-h-[56px] items-center border-b-[3px] px-2 pt-[3px] text-[16px] font-semibold transition-colors sm:px-4 ${
                  isActive ? 'border-lime text-forest' : 'border-transparent text-tenue hover:text-forest'
                }`}
              >
                {c.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
