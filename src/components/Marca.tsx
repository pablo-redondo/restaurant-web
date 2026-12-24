/** La M que es una corona, con su perla. El mismo dibujo que public/favicon.svg, sin fondo. */
export default function Marca({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="7 7 50 49" className={`shrink-0 ${className}`}>
      <path fill="currentColor" d="M8 45V12L32 32.5 56 12V45H45V34L32 45 19 34V45ZM8 50H56V56H8Z" />
      <circle cx="32" cy="14.5" r="7" fill="#C8DC2E" />
    </svg>
  );
}
