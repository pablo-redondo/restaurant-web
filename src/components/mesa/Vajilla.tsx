import type { ReactNode } from 'react';

/**
 * La vajilla: todo dibujado desde arriba, en recortes planos, con una única luz
 * que entra por la esquina superior izquierda (las sombras caen abajo a la
 * derecha). Son SVG decorativos: el significado va siempre en el texto.
 */

const SOMBRA = 'rgba(11,34,25,.22)';

export type PlatoId = 'entrantes' | 'pescados' | 'carnes' | 'postres';

interface SvgProps { className?: string }

/* ── Plato base ─────────────────────────────────────────────── */
function Loza({ filete, id, children }: { filete: string; id: string; children: ReactNode }) {
  return (
    <>
      <circle cx="314" cy="318" r="280" fill={SOMBRA} />
      <circle cx="300" cy="300" r="280" fill="#fff" />
      <circle cx="300" cy="300" r="266" fill="none" stroke={filete} strokeWidth="7" />
      {/* hondo del plato: el borde de arriba da sombra, el de abajo recoge luz */}
      <circle cx="300" cy="300" r="206" fill="#DDE3E0" />
      <circle cx="305" cy="306" r="201" fill="#F5F6F5" />
      {/* marca de la casa impresa en el ala, como en la vajilla de hostelería */}
      <path id={`ala-${id}`} d="M300 536a236 236 0 1 1 .1 0" fill="none" />
      <text fill={filete} fontSize="25" fontWeight="800" style={{ fontStretch: '112%', letterSpacing: '.12em' }}>
        <textPath href={`#ala-${id}`} startOffset="50%" textAnchor="middle">MARQUÉS</textPath>
      </text>
      {children}
    </>
  );
}

/* ── Alcachofas a la brasa ──────────────────────────────────── */
function MediaAlcachofa({ t }: { t: string }) {
  return (
    <g transform={t}>
      <path d="M8 -92C62 -66 88 -8 74 44 62 84 34 100 8 104-22 100-52 84-62 44-76-8-48-66 8-92Z" fill={SOMBRA} />
      <path d="M0 -104C54 -78 80 -20 66 34 54 74 26 92 0 94-26 92-54 74-66 34-80-20-54-78 0-104Z" fill="#5F7F2C" />
      <path d="M0 -104C54 -78 80 -20 66 34 54 74 26 92 0 94Z" fill="#4C6A20" />
      <path d="M0 -82C40 -58 60 -14 50 30 40 62 20 76 0 78-20 76-40 62-50 30-60-14-40-58 0-82Z" fill="#92B045" />
      <path d="M0 -56C28 -38 42 -6 35 26 28 50 14 60 0 62-14 60-28 50-35 26-42-6-28-38 0-56Z" fill="#CFDB83" />
      <path d="M0 -26C16 -14 26 6 22 28 17 44 9 50 0 51-9 50-17 44-22 28-26 6-16-14 0-26Z" fill="#F3EDB8" />
      {/* brácteas, solapadas de fuera adentro */}
      <path d="M-66 34C-60 14-50 0-38-10M66 34C60 14 50 0 38-10M-74 -6C-62 -22-50 -32-34 -40M74 -6C62 -22 50 -32 34 -40M-54 66C-52 50-46 40-36 32M54 66C52 50 46 40 36 32M-52 -56C-40 -62-28 -66-12 -68M52 -56C40 -62 28 -66 12 -68" stroke="#35500F" strokeWidth="4" fill="none" strokeLinecap="round" opacity=".7" />
      <path d="M-12 26C-6 12 6 12 12 26M-15 36C-7 24 7 24 15 36" stroke="#C9A94B" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M-13 90h26l-4 38h-18Z" fill="#7E9B3B" /><path d="M2 90h11l-4 38h-7Z" fill="#5F7F2C" />
      {/* marcas de la brasa */}
      <path d="M-58 -6 34 -74M-60 32 58 -44M-40 66 60 2" stroke="#33220F" strokeWidth="8" strokeLinecap="round" opacity=".62" />
    </g>
  );
}

function Alcachofas() {
  return (
    <>
      <path d="M212 330c-42 34-42 92 6 112 46 20 116 14 168-6 48-18 70-64 46-100-30-46-170-46-220-6Z" fill="#EFD98A" />
      <path d="M232 346c-30 26-28 66 8 80 38 14 92 10 132-6 36-14 52-46 34-72" fill="none" stroke="#FBF0BF" strokeWidth="12" strokeLinecap="round" />
      <MediaAlcachofa t="translate(214 262) rotate(-34)" />
      <MediaAlcachofa t="translate(392 254) rotate(28)" />
      <MediaAlcachofa t="translate(306 338) rotate(174) scale(.94)" />
      <g fill="#fff" stroke="#C9CFCB" strokeWidth="1.5">
        <path d="m206 398 12-6 6 11-12 5ZM420 372l10-8 8 9-9 8ZM300 206l11-5 5 10-11 5ZM362 416l9-6 7 9-9 6ZM252 430l8-5 5 8-8 5Z" />
      </g>
    </>
  );
}

/* ── Lubina entera con limón ────────────────────────────────── */
export function RodajaLimon({ x, y, r = 40, giro = 0 }: { x: number; y: number; r?: number; giro?: number }) {
  const s = r / 40;
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro}) scale(${s})`}>
      <circle cx="4" cy="6" r="40" fill={SOMBRA} />
      <circle r="40" fill="#F6C619" /><circle r="34" fill="#FFF6C9" />
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 45})`} d="M0 -5 9.5 -25C6 -31-6 -31-9.5 -25Z" fill={i % 2 ? '#FBD93A' : '#FFE469'} />
      ))}
    </g>
  );
}

function Lubina() {
  return (
    <>
      <RodajaLimon x={398} y={214} r={44} giro={12} />
      <RodajaLimon x={446} y={274} r={36} giro={30} />
      <g transform="rotate(-28 300 300)">
        <path d="M92 318c58-74 176-96 280-52 28 12 52 28 72 44 24-26 52-42 78-46-10 30-14 60 0 98-28-6-56-20-78-42-98 78-272 88-352-2Z" fill={SOMBRA} />
        {/* cola y aletas */}
        <path d="M418 298c26-30 58-50 88-54-12 34-14 68 0 106-34-8-64-26-88-52Z" fill="#2E5D6B" />
        <path d="M430 298 498 262M432 300l66 0M430 304l68 34" stroke="#79A7B3" strokeWidth="4" strokeLinecap="round" />
        <path d="M212 226c30-34 80-42 116-26l12 40Z" fill="#2E5D6B" />
        <path d="M226 378c20 28 52 36 80 26l4-32Z" fill="#2E5D6B" />
        {/* cuerpo: lomo oscuro, vientre claro */}
        <path d="M78 302c54-88 188-112 294-62 26 12 46 34 62 58-100 96-284 104-356 4Z" fill="#8FB6C0" />
        <path d="M78 302c54-88 188-112 294-62 26 12 46 34 62 58-112-44-250-46-356 4Z" fill="#3F7483" />
        <path d="M104 328c84 52 218 48 304-8-104 26-206 30-304 8Z" fill="#E7F0F0" />
        {/* cabeza */}
        <path d="M78 302c18-30 46-52 78-66 22 40 22 92-2 130-32-12-58-34-76-64Z" fill="#5C909D" />
        <path d="M156 236c22 40 22 92-2 130" fill="none" stroke="#24505D" strokeWidth="5" strokeLinecap="round" />
        <circle cx="122" cy="284" r="13" fill="#fff" /><circle cx="120" cy="284" r="7" fill="#0B2219" />
        <path d="M80 304c12 4 24 6 36 5" stroke="#24505D" strokeWidth="4" strokeLinecap="round" />
        {/* cortes a la plancha */}
        <path d="M218 236c16 34 16 70 2 106M272 226c18 38 18 82 2 122M326 230c16 32 18 72 4 106" fill="none" stroke="#24505D" strokeWidth="9" strokeLinecap="round" />
        <path d="M225 242c14 32 14 62 2 92M279 234c16 36 16 72 2 106M333 238c13 30 14 62 3 90" fill="none" stroke="#F7EFE2" strokeWidth="4" strokeLinecap="round" />
      </g>
      {/* hinojo */}
      <g transform="translate(120 36)">
      <g fill="none" stroke="#6E9A2E" strokeWidth="5" strokeLinecap="round">
        <path d="M168 424c42-6 88-26 128-60M204 416l-14 30M204 416l-26-12M232 404l-8 34M232 404l-26-20M260 388l4 32M260 388l-22-22M284 370l18 24" />
      </g>
      <g fill="#A8C64A"><circle cx="190" cy="448" r="6" /><circle cx="176" cy="402" r="6" /><circle cx="224" cy="440" r="6" /><circle cx="264" cy="424" r="6" /><circle cx="304" cy="396" r="6" /></g>
      </g>
    </>
  );
}

/* ── Chuletón ───────────────────────────────────────────────── */
function Chuleton() {
  return (
    <>
      {/* patatas y piquillos */}
      {[[420, 384, 34], [366, 428, 30], [444, 316, 26]].map(([x, y, r]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <circle cx="5" cy="7" r={r} fill={SOMBRA} /><circle r={r} fill="#E2A83B" />
          <path d={`M${-r} 0a${r} ${r} 0 0 1 ${r} ${-r}a${r} ${r} 0 0 1 ${r * 0.7} ${r * 0.3}Z`} fill="#F7D27A" />
        </g>
      ))}
      <path d="M150 414c26 34 84 48 132 34 12-4 16-18 6-26-34-10-82-22-106-50-12-10-42 24-32 42Z" fill="#B51E10" />
      <path d="M160 408c26 26 74 38 112 32" fill="none" stroke="#F0563F" strokeWidth="9" strokeLinecap="round" />
      <g transform="rotate(-14 290 280)">
        <path d="M150 232c10-72 98-108 188-92 82 14 134 72 124 142-10 72-86 112-166 104-30-3-52-16-80-14-46 4-74-34-66-140Z" transform="translate(10 13)" fill={SOMBRA} />
        <path d="M150 232c10-72 98-108 188-92 82 14 134 72 124 142-10 72-86 112-166 104-30-3-52-16-80-14-46 4-74-34-66-140Z" fill="#F3D3A9" />
        <path d="M172 236c12-56 88-88 164-74 68 12 112 60 104 116-8 58-72 92-140 86-32-3-54-16-84-14-32 2-52-36-44-114Z" fill="#6A2517" />
        <path d="M172 236c12-56 88-88 164-74 40 7 72 27 90 53-60-30-190-34-254 21Z" fill="#8B3823" />
        {/* hueso */}
        <path d="M168 214c-34-8-60-34-62-60-2-18 16-28 30-18 4-20 32-24 40-4 10 28 26 52 46 70 26 24 40 66 42 116 0 14-20 16-24 2-10-44-34-88-72-106Z" fill="#FFF6E2" />
        <path d="M168 214c34 16 60 58 72 106 4 14 24 12 24-2-1-18-3-35-7-50-14-24-44-46-89-54Z" fill="#E5CFA6" />
        {/* parrilla */}
        <path d="M284 176 420 250M262 204 428 296M286 252l122 70M290 294l80 48" stroke="#2A0D07" strokeWidth="10" strokeLinecap="round" opacity=".75" />
        <g fill="#fff"><path d="m330 214 9-5 5 9-9 4ZM372 262l9-5 5 9-9 4ZM318 318l9-5 5 9-9 4ZM396 220l8-4 4 8-8 4Z" /></g>
      </g>
      {/* romero */}
      <g stroke="#5F7F2C" strokeWidth="6" strokeLinecap="round" fill="none">
        <path d="M352 176C388 158 424 162 462 190M374 168l-8-20M392 164l0-22M412 166l8-20M432 172l14-16M384 166l4 20M404 166l0 22M424 170l-6 20" />
      </g>
    </>
  );
}

/* ── Tarta de queso con frambuesa ───────────────────────────── */
function Frambuesa({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="5" cy="7" r="27" fill={SOMBRA} />
      {[[0, -17], [15, -8], [15, 9], [0, 18], [-15, 9], [-15, -8]].map(([a, b]) => (
        <circle key={`${a}${b}`} cx={a} cy={b} r="11" fill="#C3103F" />
      ))}
      <circle r="11" fill="#E02A58" />
      <circle cx="-14" cy="-10" r="4" fill="#F58AA6" /><circle cx="1" cy="-20" r="3.5" fill="#F58AA6" /><circle cx="-3" cy="-3" r="4" fill="#F9A9BE" />
    </g>
  );
}

function Tarta() {
  return (
    <>
      <path d="M184 372c-34 30-16 74 34 76 34 2 50-14 88-8 52 8 128-8 138-58 8-40-30-60-76-56-66 6-140 10-184 46Z" fill="#B80F3B" />
      <path d="M204 382c-18 20-6 42 26 42" fill="none" stroke="#EE5C81" strokeWidth="9" strokeLinecap="round" />
      <g transform="rotate(8 300 280)">
        <path d="M158 262 398 158c10-4 20 2 24 12 18 54 18 108 2 160l-14 44L172 300Z" transform="translate(12 16)" fill={SOMBRA} />
        {/* canto de crema y cara tostada */}
        <path d="M158 262 410 340v34L172 300Z" fill="#F8E3A4" />
        <path d="M158 262C152 258 152 250 158 246L398 158c10-4 20 2 24 12 18 54 18 108 2 160-3 10-10 14-20 11Z" fill="#7A3A17" />
        <path d="M190 256 396 180c14 44 14 88 2 130Z" fill="#B4622A" />
        <path d="M232 256 384 202c8 32 8 62 1 92Z" fill="#DB9444" />
        <path d="M282 254 370 224c4 18 4 34 1 50Z" fill="#F0BA68" />
      </g>
      <Frambuesa x={222} y={412} /><Frambuesa x={272} y={432} s={.8} /><Frambuesa x={436} y={384} s={.9} />
      <g fill="#C98A45"><path d="m176 318 14-4 4 12-13 4ZM196 344l11-3 3 9-10 3ZM160 344l9-3 3 9-9 2ZM330 446l12-4 4 11-12 3Z" /></g>
      <g fill="#6E9A2E"><path d="M246 386c4-24 26-34 44-28-4 20-22 34-44 28Z" /><path d="M246 386c-20-10-24-30-14-44 16 8 22 28 14 44Z" /></g>
    </>
  );
}

const PLATOS: Record<PlatoId, { filete: string; comida: () => ReactNode }> = {
  entrantes: { filete: '#0F4030', comida: Alcachofas },
  pescados:  { filete: '#DB2A1A', comida: Lubina },
  carnes:    { filete: '#0F4030', comida: Chuleton },
  postres:   { filete: '#DB2A1A', comida: Tarta },
};

export function Plato({ id, uid = id, className }: SvgProps & { id: PlatoId; uid?: string }) {
  const { filete, comida: Comida } = PLATOS[id];
  return (
    <svg viewBox="0 0 612 612" aria-hidden="true" className={className}>
      <Loza filete={filete} id={uid}><Comida /></Loza>
    </svg>
  );
}

/* ── Acompañamiento ─────────────────────────────────────────── */
export function Tenedor({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 80 460" aria-hidden="true" className={className}>
      <path d="M22 12v112c0 26 8 38 14 44l-6 262c0 24 32 24 32 0l-6-262c8-6 16-18 16-44V12" transform="translate(6 10)" fill={SOMBRA} />
      <path d="M12 10c0-8 10-8 10 0v84h6V10c0-8 10-8 10 0v84h6V10c0-8 10-8 10 0v84h6V10c0-8 10-8 10 0v110c0 28-10 40-18 46l6 264c0 24-32 24-32 0l6-264c-10-6-20-18-20-46Z" fill="#F1F4F2" />
      <path d="M42 94h2V10c0-8 10-8 10 0v84h6V10c0-8 10-8 10 0v110c0 28-10 40-18 46l6 264c0 12-8 18-16 18Z" fill="#C6D0CB" />
    </svg>
  );
}

export function Cuchillo({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 70 460" aria-hidden="true" className={className}>
      <path d="M28 14c30 40 36 130 28 222H40l6 200c0 22-30 22-30 0Z" transform="translate(5 10)" fill={SOMBRA} />
      <path d="M22 8c32 40 40 132 30 226H36l4 196c0 24-30 24-28 0Z" fill="#F1F4F2" />
      <path d="M22 8c32 40 40 132 30 226H36l4 196c0 12-7 18-14 18Z" fill="#C6D0CB" />
      <path d="M12 238h28" stroke="#9FAEA6" strokeWidth="4" />
    </svg>
  );
}

export function CopaVino({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 220 220" aria-hidden="true" className={className}>
      <circle cx="122" cy="126" r="90" fill={SOMBRA} />
      <circle cx="108" cy="108" r="96" fill="#fff" opacity=".38" />
      <circle cx="108" cy="108" r="93" fill="none" stroke="#fff" strokeWidth="6" />
      <circle cx="108" cy="108" r="76" fill="#6B0D27" />
      <path d="M36 128a76 76 0 0 0 148-14c-30 34-96 44-148 14Z" fill="#8F1B3B" />
      <path d="M58 82a58 58 0 0 1 40-32" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity=".8" />
      <circle cx="52" cy="102" r="5" fill="#fff" opacity=".8" />
    </svg>
  );
}

export function Limon({ className }: SvgProps) {
  return <svg viewBox="-46 -46 94 94" aria-hidden="true" className={className}><RodajaLimon x={0} y={0} /></svg>;
}

/** La manzana verde que hay en cada mesa. Es el icono de la casa. */
export function Manzana({ className, sombra = false, plana }: SvgProps & { sombra?: boolean; plana?: string }) {
  const cuerpo = 'M50 32C38 20 10 22 8 52c-2 26 16 44 28 44 6 0 9-3 14-3s8 3 14 3c12 0 30-18 28-44C90 22 62 20 50 32Z';
  return (
    <svg viewBox="0 0 104 106" aria-hidden="true" className={className}>
      {sombra && <path d={cuerpo} transform="translate(5 7)" fill={SOMBRA} />}
      <path d={cuerpo} fill={plana ?? '#BFD730'} />
      {!plana && <path d="M50 32C62 20 90 22 92 52c2 26-16 44-28 44-6 0-9-3-14-3 26-6 34-40 14-66-5 0-10 2-14 5Z" fill="#94AC1C" />}
      {!plana && <path d="M20 50c0-9 5-14 12-15" stroke="#F0F8B8" strokeWidth="6" strokeLinecap="round" fill="none" />}
      <path d="M50 34C49 24 51 14 57 6" stroke={plana ?? '#4A2A12'} strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M58 22C64 8 80 4 92 8 88 22 74 30 58 22Z" fill={plana ?? '#0F4030'} />
    </svg>
  );
}
