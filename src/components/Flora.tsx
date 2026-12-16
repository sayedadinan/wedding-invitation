/** Hand-built SVG flowers, shared by the cover, arch and section corners. */
const PETAL = 'M0 0C-.5-.22-.62-.84-.2-.98Q0-.88 .2-.98C.62-.84 .5-.22 0 0Z';
const LEAF = 'M0 0C.22-.28 .24-.72 0-1C-.24-.72-.22-.28 0 0Z';

/** Gradients used by every flower. Render once, near the top of the page. */
export function FloraDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        {(
          [
            ['rose', '#6E1C31', '#A8435A', '#D98C9C'],
            ['deep', '#4F1124', '#7A2338', '#B05468'],
            ['blush', '#C9778A', '#EBB4C0', '#FBE3E8'],
            ['ivory', '#E8BFB8', '#FAE9E4', '#FFFDFC'],
          ] as const
        ).map(([tone, heart, middle, edge]) => (
          <radialGradient key={tone} id={`fl-${tone}`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1">
            <stop offset="0" stopColor={heart} />
            <stop offset=".5" stopColor={middle} />
            <stop offset="1" stopColor={edge} />
          </radialGradient>
        ))}
        <linearGradient id="fl-leaf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B9C2A6" />
          <stop offset="1" stopColor="#8B9A7B" />
        </linearGradient>
        <linearGradient id="gold-foil" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#A87B47" />
          <stop offset=".2" stopColor="#EFD9B4" />
          <stop offset=".38" stopColor="#B98D58" />
          <stop offset=".56" stopColor="#F0DCBA" />
          <stop offset=".76" stopColor="#AE8150" />
          <stop offset="1" stopColor="#E3C69C" />
        </linearGradient>
        <linearGradient id="gold-dome" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#A0743F" />
          <stop offset=".4" stopColor="#F0DCBA" />
          <stop offset="1" stopColor="#A0743F" />
        </linearGradient>
        <radialGradient id="lantern-glow">
          <stop offset="0" stopColor="#FFE3A8" stopOpacity=".95" />
          <stop offset=".45" stopColor="#FFDFA6" stopOpacity=".4" />
          <stop offset="1" stopColor="#FFDFA6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="gold-rod" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EBD2AE" />
          <stop offset=".45" stopColor="#C79D6C" />
          <stop offset="1" stopColor="#98703F" />
        </linearGradient>
      </defs>
    </svg>
  );
}

type Tone = 'blush' | 'rose' | 'ivory' | 'deep';

function Blossom({ x, y, r, tone, turn = 0 }: { x: number; y: number; r: number; tone: Tone; turn?: number }) {
  const ring = (n: number, scale: number, offset: number) =>
    Array.from({ length: n }, (_, i) => (
      <path
        key={`${scale}-${i}`}
        d={PETAL}
        transform={`rotate(${turn + offset + (360 / n) * i + Math.sin(i * 2.4 + n) * 4}) scale(${scale})`}
        fill={`url(#fl-${tone})`}
        stroke={tone === 'deep' ? '#E7A9B6' : '#8C2F45'}
        strokeOpacity=".2"
        strokeWidth={0.02}
      />
    ));
  return (
    <g transform={`translate(${x} ${y}) scale(${r})`}>
      <circle cx=".05" cy=".12" r="1.05" fill="#571527" opacity=".07" />
      {ring(8, 1, 0)}
      {ring(7, 0.8, 22)}
      {ring(6, 0.58, 9)}
      {ring(5, 0.36, 30)}
      {Array.from({ length: 9 }, (_, i) => {
        const a = (i / 9) * Math.PI * 2;
        return <circle key={i} cx={Math.cos(a) * 0.12} cy={Math.sin(a) * 0.12} r=".028" fill="#E2BE8C" />;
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

/** A leafy stem along a curve from (x0,y0) to (x2,y2), ending in a bud. */
function Branch({ curve, pairs, size }: { curve: [number, number, number, number, number, number]; pairs: number; size: number }) {
  const [x0, y0, x1, y1, x2, y2] = curve;
  return (
    <g>
      <path d={`M${x0} ${y0}Q${x1} ${y1} ${x2} ${y2}`} fill="none" stroke="#8B9A7B" strokeWidth="1.4" strokeLinecap="round" />
      {Array.from({ length: pairs }, (_, i) => {
        const t = (i + 1) / (pairs + 0.6);
        const u = 1 - t;
        const x = u * u * x0 + 2 * u * t * x1 + t * t * x2;
        const y = u * u * y0 + 2 * u * t * y1 + t * t * y2;
        const angle = (Math.atan2(2 * u * (y1 - y0) + 2 * t * (y2 - y1), 2 * u * (x1 - x0) + 2 * t * (x2 - x1)) * 180) / Math.PI + 90;
        const length = size * (1.1 - t * 0.45);
        return (
          <g key={i}>
            <Leaf x={x} y={y} size={length} turn={angle - 48} />
            <Leaf x={x} y={y} size={length} turn={angle + 48} />
          </g>
        );
      })}
      <Bud x={x2} y={y2} size={size * 0.85} turn={(Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI + 90} />
    </g>
  );
}

/** A full bouquet that grows out of the top-left corner. Flip it with a className for the other corners. */
export function FloralCorner({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 220" className={`pointer-events-none overflow-visible ${className}`} aria-hidden="true">
      <g className="sway">
        <Branch curve={[70, 28, 140, 4, 208, 34]} pairs={5} size={23} />
        <Branch curve={[28, 70, 4, 140, 34, 208]} pairs={5} size={23} />
        <Branch curve={[70, 64, 112, 76, 128, 122]} pairs={4} size={20} />
        <Blossom x={118} y={24} r={27} tone="ivory" turn={10} />
        <Blossom x={22} y={112} r={28} tone="blush" turn={24} />
        <Blossom x={88} y={62} r={20} tone="deep" turn={40} />
        <Blossom x={50} y={46} r={46} tone="rose" turn={6} />
        <Blossom x={60} y={96} r={17} tone="ivory" turn={18} />
      </g>
    </svg>
  );
}

/** The flowers that sit on the point of the arch. */
export function FloralCrown({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 130" className={`pointer-events-none overflow-visible ${className}`} aria-hidden="true">
      <Branch curve={[112, 46, 58, 66, 22, 116]} pairs={5} size={21} />
      <Branch curve={[148, 46, 202, 66, 238, 116]} pairs={5} size={21} />
      <Branch curve={[112, 38, 72, 18, 34, 42]} pairs={4} size={17} />
      <Branch curve={[148, 38, 188, 18, 226, 42]} pairs={4} size={17} />
      <Blossom x={88} y={46} r={20} tone="ivory" turn={12} />
      <Blossom x={172} y={46} r={20} tone="blush" turn={30} />
      <Blossom x={106} y={28} r={16} tone="deep" />
      <Blossom x={155} y={27} r={16} tone="ivory" turn={20} />
      <Blossom x={130} y={42} r={32} tone="rose" turn={8} />
    </svg>
  );
}

/** A glowing gold lantern that swings gently. `cord` is the length of its chain. */
export function Lantern({ cord, className = '' }: { cord: number; className?: string }) {
  const pane = (x: number, w: number) => (
    <path
      d={`M${x - w} 62V34C${x - w} 26 ${x - w * 0.4} 23 ${x} 18C${x + w * 0.4} 23 ${x + w} 26 ${x + w} 34V62Z`}
      fill="#FFF1D2"
      stroke="#A87B47"
      strokeWidth=".9"
    />
  );
  return (
    <svg viewBox={`-40 0 80 ${cord + 112}`} className={`sway-center pointer-events-none overflow-visible ${className}`} aria-hidden="true">
      <path d={`M-.7 0H.7V${cord}H-.7Z`} fill="#B98D58" />
      <circle cy={cord + 44} r="62" fill="url(#lantern-glow)" />
      <g transform={`translate(0 ${cord})`}>
        <circle cy="-3" r="4" fill="none" stroke="#A87B47" strokeWidth="1.6" />
        <path d="M0 0C3 6 17 7 19 15H-19C-17 7-3 6 0 0Z" fill="url(#gold-dome)" />
        <path d="M-21 15H21V18.5H-21Z" fill="url(#gold-dome)" />
        <path d="M-18 18.5H18L21 64H-21Z" fill="#F3D9A8" stroke="#A87B47" />
        {pane(-12.2, 4.4)}
        {pane(0, 5.6)}
        {pane(12.2, 4.4)}
        <path d="M-23 64H23V68H-23Z" fill="url(#gold-dome)" />
        <path d="M-17 68H17L9 76H-9Z" fill="url(#gold-dome)" />
        <circle cy="79" r="3" fill="#B98D58" />
        <path d="M-3 82H3L5 104H-5Z" fill="#8C2F45" />
      </g>
    </svg>
  );
}

/** Small centred divider: a blossom between two leaves and hairlines. */
export function Flourish({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 28" className={`mx-auto h-7 w-40 ${className}`} aria-hidden="true">
      <path d="M4 14H54M106 14H156" stroke="var(--c-gold)" strokeWidth="1" opacity=".8" />
      <Leaf x={70} y={14} size={14} turn={-90} />
      <Leaf x={90} y={14} size={14} turn={90} />
      <Blossom x={80} y={14} r={11} tone="rose" />
    </svg>
  );
}
