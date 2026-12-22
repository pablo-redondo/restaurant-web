'use client';

import Link from 'next/link';

interface Props {
  label?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export default function BackButton({ label = 'Volver', href, onClick, className = '' }: Props) {
  const contenido = (
    <>
      <svg aria-hidden="true" width="20" height="16" viewBox="0 0 20 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8H2m6-6L2 8l6 6" /></svg>
      {label}
    </>
  );
  const clase = `inline-flex min-h-[44px] items-center gap-2.5 text-[16px] font-semibold hover:underline underline-offset-4 decoration-2 ${className}`;

  return href
    ? <Link href={href} className={clase}>{contenido}</Link>
    : <button type="button" onClick={onClick} className={clase}>{contenido}</button>;
}
