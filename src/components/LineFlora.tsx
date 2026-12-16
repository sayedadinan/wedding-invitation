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
      <path d={`M0 0C${r1(len * 0.3)} ${r1(-w)} ${r1(len * 0.72)} ${r1(-w)} ${len} 0C${r1(len * 0.72)} ${r1(w)} ${r1(len * 0.3)} ${r1(w)} 0 0Z`} />
      <path d={`M0 0L${r1(len * 0.9)} 0${veins.join('')}`} strokeOpacity=".7" />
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
          <path d={petal(r)} />
          <path d={`M${r1(r * 0.28)} ${r1(-r * 0.08)}L${r1(r * 0.55)} ${r1(-r * 0.16)}M${r1(r * 0.28)} ${r1(r * 0.08)}L${r1(r * 0.55)} ${r1(r * 0.16)}M${r1(r * 0.3)} 0L${r1(r * 0.62)} 0`} strokeOpacity=".55" />
        </g>
      ))}
      {Array.from({ length: n }, (_, i) => (
        <path key={i} d={petal(r * 0.55)} transform={`rotate(${(360 / n) * i + 180 / n})`} />
      ))}
      <circle r={r1(r * 0.15)} />
      {Array.from({ length: n * 2 }, (_, i) => {
        const a = (Math.PI * 2 * i) / (n * 2);
        return <circle key={i} cx={r1(Math.cos(a) * r * 0.26)} cy={r1(Math.sin(a) * r * 0.26)} r=".9" fill="currentColor" stroke="none" />;
      })}
    </g>
  );
}

/** A closed bud on a short neck, with two sepals. */
function Bud({ x, y, deg, len = 18 }: { x: number; y: number; deg: number; len?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${deg})`}>
      <path d={`M0 0C${r1(len * 0.2)} ${r1(-len * 0.45)} ${r1(len * 0.85)} ${r1(-len * 0.4)} ${len} 0C${r1(len * 0.85)} ${r1(len * 0.4)} ${r1(len * 0.2)} ${r1(len * 0.45)} 0 0Z`} />
      <path d={`M${r1(len * 0.25)} 0C${r1(len * 0.45)} ${r1(-len * 0.1)} ${r1(len * 0.7)} ${r1(-len * 0.05)} ${r1(len * 0.95)} 0`} strokeOpacity=".6" />
      <path d={`M0 0C${r1(len * 0.1)} ${r1(-len * 0.5)} ${r1(len * 0.35)} ${r1(-len * 0.45)} ${r1(len * 0.45)} ${r1(-len * 0.3)}M0 0C${r1(len * 0.1)} ${r1(len * 0.5)} ${r1(len * 0.35)} ${r1(len * 0.45)} ${r1(len * 0.45)} ${r1(len * 0.3)}`} />
    </g>
  );
}

/** A fine stem ending in a little cluster of dots (baby's breath). */
function Sprig({ d, tips }: { d: string; tips: [number, number][] }) {
  return (
    <g>
      <path d={d} />
      {tips.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="2.2" />
          <circle cx={x + 4} cy={y - 3} r="1.3" fill="currentColor" stroke="none" />
          <circle cx={x - 3} cy={y + 4} r="1.1" fill="currentColor" stroke="none" />
        </g>
      ))}
    </g>
  );
}

const lines = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

/**
 * A spray of flowers growing out of the top-left corner. Flip it with CSS
 * (rotate-180, -scale-x-100…) to dress the other corners.
 */
export function FloralSpray({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 260" className={`lineart pointer-events-none text-gold ${className}`} aria-hidden="true">
      <g {...lines}>
        {/* stems */}
        <path d="M-6 26C48 36 98 68 132 116" />
        <path d="M18 -6C36 48 50 100 56 152" />
        <path d="M-6 104C16 116 26 146 24 190" />
        <path d="M58 -6C98 18 146 28 196 36" />
        <path d="M92 60C112 52 134 54 158 64" />
        <path d="M40 78C62 98 74 120 80 140" strokeOpacity=".6" />

        {/* leaves */}
        <Leaf x={40} y={40} deg={-20} len={34} />
        <Leaf x={78} y={62} deg={58} len={30} />
        <Leaf x={34} y={70} deg={130} len={28} />
        <Leaf x={50} y={118} deg={-35} len={30} />
        <Leaf x={52} y={128} deg={150} len={26} />
        <Leaf x={116} y={22} deg={-28} len={28} />
        <Leaf x={140} y={30} deg={40} len={24} />
        <Leaf x={20} y={150} deg={20} len={26} />
        <Leaf x={106} y={88} deg={-60} len={22} />

        {/* flowers */}
        <Bloom x={144} y={130} r={30} n={6} rot={12} />
        <Bloom x={60} y={174} r={24} n={8} rot={-8} />
        <Bloom x={200} y={38} r={12} n={5} rot={20} />
        <Bud x={158} y={64} deg={18} len={20} />
        <Bud x={24} y={190} deg={88} len={18} />
        <Bud x={80} y={140} deg={70} len={14} />

        {/* baby's breath */}
        <Sprig d="M96 48C120 40 140 44 160 32M128 42C134 30 142 22 152 16" tips={[[162, 30], [154, 14]]} />
        <Sprig d="M110 92C128 104 150 98 170 96M140 99C150 112 152 124 150 136" tips={[[172, 95]]} />
        <Sprig d="M28 150C12 170 8 196 4 214" tips={[[4, 216]]} />
      </g>
    </svg>
  );
}

/** A small flower between two fine lines: the section divider. */
export function Divider({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 40" className={`lineart mx-auto block h-7 w-44 text-gold ${className}`} aria-hidden="true">
      <g {...lines}>
        <path d="M6 20H82M138 20H214" strokeOpacity=".6" />
        <Leaf x={92} y={20} deg={200} len={14} />
        <Leaf x={128} y={20} deg={-20} len={14} />
        <Bloom x={110} y={20} r={12} n={5} rot={-90} />
      </g>
    </svg>
  );
}

/** One open flower, for small accents. */
export function Blossom({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="-34 -34 68 68" className={`lineart text-gold ${className}`} aria-hidden="true">
      <g {...lines}>
        <Bloom x={0} y={0} r={28} n={6} rot={8} />
      </g>
    </svg>
  );
}
