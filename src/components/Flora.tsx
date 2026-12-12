/** Hand-built SVG flowers, shared by the cover, arch and section corners. */
const PETAL = 'M0 0C-.5-.22-.58-.86-.14-1Q0-.9 .14-1C.58-.86 .5-.22 0 0Z';
const LEAF = 'M0 0C.22-.28 .24-.72 0-1C-.24-.72-.22-.28 0 0Z';

/** Gradients used by every flower. Render once, near the top of the page. */
export function FloraDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <radialGradient id="fl-blush" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1">
          <stop offset="0" stopColor="#D48B9B" />
          <stop offset=".45" stopColor="#EDBCC6" />
          <stop offset="1" stopColor="#FBE6EA" />
        </radialGradient>
        <radialGradient id="fl-rose" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1">
          <stop offset="0" stopColor="#8C2F45" />
          <stop offset=".5" stopColor="#B9586D" />
          <stop offset="1" stopColor="#DD97A5" />
        </radialGradient>
        <radialGradient id="fl-ivory" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1">
          <stop offset="0" stopColor="#EFCFC9" />
          <stop offset=".5" stopColor="#FBEDE9" />
          <stop offset="1" stopColor="#FFFFFF" />
        </radialGradient>
        <linearGradient id="fl-leaf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B9C2A6" />
          <stop offset="1" stopColor="#8B9A7B" />
        </linearGradient>
        <linearGradient id="gold-rod" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EBD2AE" />
          <stop offset=".45" stopColor="#C79D6C" />
          <stop offset="1" stopColor="#98703F" />
        </linearGradient>
      </defs>
    </svg>
  );
}

type Tone = 'blush' | 'rose' | 'ivory';

function Blossom({ x, y, r, tone, turn = 0 }: { x: number; y: number; r: number; tone: Tone; turn?: number }) {
  const ring = (n: number, scale: number, offset: number) =>
    Array.from({ length: n }, (_, i) => (
      <path
        key={`${scale}-${i}`}
        d={PETAL}
        transform={`rotate(${turn + offset + (360 / n) * i}) scale(${scale})`}
        fill={`url(#fl-${tone})`}
        stroke="#A8485E"
        strokeOpacity=".22"
        strokeWidth={0.02}
      />
    ));
  return (
    <g transform={`translate(${x} ${y}) scale(${r})`}>
      {ring(6, 1, 0)}
      {ring(6, 0.74, 30)}
      {ring(5, 0.46, 12)}
      {Array.from({ length: 9 }, (_, i) => {
        const a = (i / 9) * Math.PI * 2;
        return <circle key={i} cx={Math.cos(a) * 0.15} cy={Math.sin(a) * 0.15} r=".035" fill="#C79D6C" />;
      })}
      <circle r=".08" fill="#A87B47" />
    </g>
  );
}

function Leaf({ x, y, size, turn }: { x: number; y: number; size: number; turn: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
      <path d={LEAF} fill="url(#fl-leaf)" opacity=".85" />
      <path d="M0 0V-.86" stroke="#fff" strokeOpacity=".45" strokeWidth=".025" />
    </g>
  );
}

function Bud({ x, y, size, turn }: { x: number; y: number; size: number; turn: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
      <path d={PETAL} fill="url(#fl-rose)" transform="rotate(-12)" />
      <path d={PETAL} fill="url(#fl-blush)" transform="rotate(10) scale(.9)" />
      <path d={LEAF} fill="url(#fl-leaf)" transform="rotate(-24) scale(.55)" />
      <path d={LEAF} fill="url(#fl-leaf)" transform="rotate(24) scale(.55)" />
    </g>
  );
}

/** A spray that grows out of the top-left corner. Flip it with a className for the other corners. */
export function FloralCorner({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 220" className={`pointer-events-none overflow-visible ${className}`} aria-hidden="true">
      <g className="sway">
        <g fill="none" stroke="#8B9A7B" strokeWidth="1.5" strokeLinecap="round" opacity=".8">
          <path d="M20 20C80 10 140 18 204 44" />
          <path d="M20 20C10 80 18 140 42 204" />
          <path d="M40 40C80 64 104 92 116 126" />
        </g>
        <Leaf x={150} y={24} size={34} turn={68} />
        <Leaf x={166} y={30} size={30} turn={128} />
        <Leaf x={126} y={30} size={36} turn={158} />
        <Leaf x={24} y={150} size={34} turn={204} />
        <Leaf x={30} y={166} size={30} turn={142} />
        <Leaf x={30} y={126} size={36} turn={112} />
        <Leaf x={92} y={80} size={32} turn={96} />
        <Leaf x={80} y={84} size={32} turn={176} />
        <Leaf x={108} y={106} size={24} turn={110} />
        <Bud x={200} y={42} size={22} turn={108} />
        <Bud x={41} y={200} size={22} turn={164} />
        <Bud x={115} y={122} size={18} turn={158} />
        <Blossom x={112} y={30} r={30} tone="ivory" turn={10} />
        <Blossom x={30} y={108} r={31} tone="blush" turn={24} />
        <Blossom x={50} y={48} r={46} tone="rose" turn={6} />
        <Blossom x={84} y={76} r={19} tone="ivory" turn={40} />
      </g>
    </svg>
  );
}

/** Small centred divider: a blossom between two leaves and hairlines. */
export function Flourish({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 28" className={`mx-auto h-7 w-40 ${className}`} aria-hidden="true">
      <path d="M4 14H54M106 14H156" stroke="var(--c-gold)" strokeWidth="1" opacity=".7" />
      <Leaf x={70} y={14} size={14} turn={-90} />
      <Leaf x={90} y={14} size={14} turn={90} />
      <Blossom x={80} y={14} r={11} tone="rose" />
    </svg>
  );
}
