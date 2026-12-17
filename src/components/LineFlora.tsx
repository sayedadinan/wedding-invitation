import { useRef, type CSSProperties } from 'react';
import { useInView } from 'framer-motion';

/**
 * Engraved-style line flowers in rose gold: outline only, fine hatching, thin even strokes.
 * Drawn in code so they stay sharp at every size. All of it is decoration (aria-hidden).
 */

const r1 = (n: number) => Math.round(n * 10) / 10;

/** An almond leaf with a midrib and a few veins, pointing along `deg` from (x, y). */
function Leaf({ x, y, deg, len }: { x: number; y: number; deg: number; len: number }) {
  const w = len * 0.26;
  const veins = [0.3, 0.5, 0.7].map((t) => {
    const vx = r1(len * t);
    return `M${vx} 0L${r1(vx + len * 0.12)} ${r1(-w * 0.62)}M${vx} 0L${r1(vx + len * 0.12)} ${r1(w * 0.62)}`;
  });
  return (
    <g transform={`translate(${x} ${y}) rotate(${deg})`}>
      <path pathLength={1} d={`M0 0C${r1(len * 0.3)} ${r1(-w)} ${r1(len * 0.72)} ${r1(-w)} ${len} 0C${r1(len * 0.72)} ${r1(w)} ${r1(len * 0.3)} ${r1(w)} 0 0Z`} />
      <path pathLength={1} d={`M0 0L${r1(len * 0.9)} 0${veins.join('')}`} strokeOpacity=".7" />
    </g>
  );
}

/** An open flower: two rings of petals, hatching near the heart, a stamen ring. */
function Bloom({ x, y, r, n = 6, rot = 0 }: { x: number; y: number; r: number; n?: number; rot?: number }) {
  const petal = (len: number) =>
    `M0 0C${r1(len * 0.15)} ${r1(-len * 0.5)} ${r1(len * 0.92)} ${r1(-len * 0.55)} ${len} 0C${r1(len * 0.92)} ${r1(len * 0.55)} ${r1(len * 0.15)} ${r1(len * 0.5)} 0 0Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {Array.from({ length: n }, (_, i) => (
        <g key={i} transform={`rotate(${(360 / n) * i})`}>
          <path pathLength={1} d={petal(r)} />
          <path pathLength={1} d={`M${r1(r * 0.28)} ${r1(-r * 0.08)}L${r1(r * 0.55)} ${r1(-r * 0.16)}M${r1(r * 0.28)} ${r1(r * 0.08)}L${r1(r * 0.55)} ${r1(r * 0.16)}M${r1(r * 0.3)} 0L${r1(r * 0.62)} 0`} strokeOpacity=".55" />
        </g>
      ))}
      {Array.from({ length: n }, (_, i) => (
        <path pathLength={1} key={i} d={petal(r * 0.55)} transform={`rotate(${(360 / n) * i + 180 / n})`} />
      ))}
      <circle pathLength={1} r={r1(r * 0.15)} />
      {Array.from({ length: n * 2 }, (_, i) => {
        const a = (Math.PI * 2 * i) / (n * 2);
        return <circle pathLength={1} key={i} cx={r1(Math.cos(a) * r * 0.26)} cy={r1(Math.sin(a) * r * 0.26)} r=".9" fill="currentColor" stroke="none" />;
      })}
    </g>
  );
}

/** A closed bud on a short neck, with two sepals. */
function Bud({ x, y, deg, len = 18 }: { x: number; y: number; deg: number; len?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${deg})`}>
      <path pathLength={1} d={`M0 0C${r1(len * 0.2)} ${r1(-len * 0.45)} ${r1(len * 0.85)} ${r1(-len * 0.4)} ${len} 0C${r1(len * 0.85)} ${r1(len * 0.4)} ${r1(len * 0.2)} ${r1(len * 0.45)} 0 0Z`} />
      <path pathLength={1} d={`M${r1(len * 0.25)} 0C${r1(len * 0.45)} ${r1(-len * 0.1)} ${r1(len * 0.7)} ${r1(-len * 0.05)} ${r1(len * 0.95)} 0`} strokeOpacity=".6" />
      <path pathLength={1} d={`M0 0C${r1(len * 0.1)} ${r1(-len * 0.5)} ${r1(len * 0.35)} ${r1(-len * 0.45)} ${r1(len * 0.45)} ${r1(-len * 0.3)}M0 0C${r1(len * 0.1)} ${r1(len * 0.5)} ${r1(len * 0.35)} ${r1(len * 0.45)} ${r1(len * 0.45)} ${r1(len * 0.3)}`} />
    </g>
  );
}

/** A fine stem ending in a little cluster of dots (baby's breath). */
function Sprig({ d, tips }: { d: string; tips: [number, number][] }) {
  return (
    <g>
      <path pathLength={1} d={d} />
      {tips.map(([x, y], i) => (
        <g key={i}>
          <circle pathLength={1} cx={x} cy={y} r="2.2" />
          <circle pathLength={1} cx={x + 4} cy={y - 3} r="1.3" fill="currentColor" stroke="none" />
          <circle pathLength={1} cx={x - 3} cy={y + 4} r="1.1" fill="currentColor" stroke="none" />
        </g>
      ))}
    </g>
  );
}

const lines = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

/** Delay a group of lines within one drawing (stems first, then leaves, then flowers). */
const after = (s: number) => ({ '--o': `${s}s` }) as CSSProperties;

/**
 * Lines draw themselves in: straight away (`now`), or when the drawing scrolls into view.
 * `delay` is in seconds.
 */
function useDraw(now: boolean, delay: number) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  return {
    ref,
    cls: now || inView ? 'draw-go' : 'draw-wait',
    style: { '--draw-delay': `${delay}s` } as CSSProperties,
  };
}

interface DrawProps {
  className?: string;
  /** Start drawing straight away instead of waiting to be seen. */
  now?: boolean;
  delay?: number;
}

/**
 * A spray of flowers growing out of the top-left corner. Flip it with CSS
 * (rotate-180, -scale-x-100…) to dress the other corners.
 */
export function FloralSpray({ className = '', now = false, delay = 0 }: DrawProps) {
  const d = useDraw(now, delay);
  return (
    <svg ref={d.ref} style={d.style} viewBox="0 0 260 260" className={`${d.cls} sway pointer-events-none text-gold ${className}`} aria-hidden="true">
      <g {...lines} strokeWidth={1.2}>
        {/* stems */}
        <g>
          <path pathLength={1} d="M-6 26C48 36 98 68 132 116" />
          <path pathLength={1} d="M18 -6C36 48 50 100 56 152" />
          <path pathLength={1} d="M-6 104C16 116 26 146 24 190" />
          <path pathLength={1} d="M58 -6C98 18 146 28 196 36" />
          <path pathLength={1} d="M92 60C112 52 134 54 158 64" />
          <path pathLength={1} d="M40 78C62 98 74 120 80 140" strokeOpacity=".6" />
        </g>

        {/* leaves */}
        <g style={after(0.6)}>
          <Leaf x={40} y={40} deg={-20} len={34} />
          <Leaf x={78} y={62} deg={58} len={30} />
          <Leaf x={34} y={70} deg={130} len={28} />
          <Leaf x={50} y={118} deg={-35} len={30} />
          <Leaf x={52} y={128} deg={150} len={26} />
          <Leaf x={116} y={22} deg={-28} len={28} />
          <Leaf x={140} y={30} deg={40} len={24} />
          <Leaf x={20} y={150} deg={20} len={26} />
          <Leaf x={106} y={88} deg={-60} len={22} />
        </g>

        {/* flowers */}
        <g style={after(1.1)}>
          <Bloom x={144} y={130} r={30} n={6} rot={12} />
          <Bloom x={60} y={174} r={24} n={8} rot={-8} />
          <Bloom x={200} y={38} r={12} n={5} rot={20} />
          <Bud x={158} y={64} deg={18} len={20} />
          <Bud x={24} y={190} deg={88} len={18} />
          <Bud x={80} y={140} deg={70} len={14} />
        </g>

        {/* baby's breath */}
        <g style={after(1.5)}>
          <Sprig d="M96 48C120 40 140 44 160 32M128 42C134 30 142 22 152 16" tips={[[162, 30], [154, 14]]} />
          <Sprig d="M110 92C128 104 150 98 170 96M140 99C150 112 152 124 150 136" tips={[[172, 95]]} />
          <Sprig d="M28 150C12 170 8 196 4 214" tips={[[4, 216]]} />
        </g>
      </g>
    </svg>
  );
}

/** A small flower between two fine lines: the section divider. */
export function Divider({ className = '', now = false, delay = 0 }: DrawProps) {
  const d = useDraw(now, delay);
  return (
    <svg ref={d.ref} style={d.style} viewBox="0 0 220 40" className={`${d.cls} mx-auto block h-7 w-44 text-gold ${className}`} aria-hidden="true">
      <g {...lines} strokeWidth={1.3}>
        <path pathLength={1} d="M110 20H6M110 20H214" strokeOpacity=".6" />
        <g style={after(0.5)}>
          <Leaf x={92} y={20} deg={200} len={14} />
          <Leaf x={128} y={20} deg={-20} len={14} />
          <Bloom x={110} y={20} r={12} n={5} rot={-90} />
        </g>
      </g>
    </svg>
  );
}

/** One open flower, for small accents. */
export function Blossom({ className = '', now = false, delay = 0 }: DrawProps) {
  const d = useDraw(now, delay);
  return (
    <svg ref={d.ref} style={d.style} viewBox="-34 -34 68 68" className={`${d.cls} text-gold ${className}`} aria-hidden="true">
      <g {...lines} strokeWidth={1.8}>
        <Bloom x={0} y={0} r={28} n={6} rot={8} />
      </g>
    </svg>
  );
}

/** A tiny floating seed head (like the ones drifting through the reference). */
export function Seed({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="-16 -18 32 44" className={`text-wine ${className}`} aria-hidden="true">
      <g {...lines} strokeWidth={1}>
        <path d="M0 24C1.5 14 -1 6 0 0" />
        {[-58, -34, -12, 12, 34, 58].map((a) => {
          const rad = ((a - 90) * Math.PI) / 180;
          const x = r1(Math.cos(rad) * 13);
          const y = r1(Math.sin(rad) * 13);
          return (
            <g key={a}>
              <path d={`M0 0L${x} ${y}`} />
              <circle cx={x} cy={y} r="1.3" fill="currentColor" stroke="none" />
            </g>
          );
        })}
        <path d="M-3 2C-2 -1 2 -1 3 2" />
      </g>
    </svg>
  );
}
