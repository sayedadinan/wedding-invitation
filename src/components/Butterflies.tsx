import { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const TONES = [
  { wing: '#B9586D', inner: '#F3CDD5', edge: '#7A2338' },
  { wing: '#E9B4C0', inner: '#FFF4F5', edge: '#B9586D' },
  { wing: '#DDB98C', inner: '#FBEFDD', edge: '#A87B47' },
  { wing: '#F6DDE2', inner: '#FFFFFF', edge: '#D98FA0' },
];

const rand = (min: number, max: number) => min + Math.random() * (max - min);

function Wing({ tone }: { tone: (typeof TONES)[number] }) {
  return (
    <svg viewBox="0 0 50 100" className="wing absolute inset-0 size-full overflow-visible">
      <g stroke={tone.edge} strokeWidth="1.6" strokeLinejoin="round">
        <path d="M50 50C38 52 16 58 14 74 13 91 30 95 38 82 45 72 49 60 50 50Z" fill={tone.inner} />
        <path d="M50 50C46 20 24 1 8 7-5 13 3 43 20 50 32 55 44 54 50 50Z" fill={tone.wing} />
      </g>
      <path d="M48 47C42 28 28 15 15 16 8 19 13 36 24 43 33 48 42 49 48 47Z" fill={tone.inner} opacity=".75" />
      <path d="M48 47 18 20M48 47 13 33M48 55 22 76M48 56 31 84" stroke={tone.edge} strokeWidth=".9" opacity=".55" />
      <circle cx="11" cy="13" r="2" fill="#fff" />
      <circle cx="7" cy="22" r="1.5" fill="#fff" />
      <circle cx="20" cy="78" r="2.4" fill={tone.wing} />
    </svg>
  );
}

/** One butterfly, head up. `flap` is the length of a wing beat in seconds. */
export function Butterfly({ size = 34, tone = 0, flap = 0.22 }: { size?: number; tone?: number; flap?: number }) {
  const t = TONES[tone % TONES.length];
  return (
    <span className="relative block" style={{ width: size, height: size, ['--flap' as string]: `${flap}s` }} aria-hidden="true">
      <span className="absolute inset-y-0 left-0 w-1/2">
        <Wing tone={t} />
      </span>
      <span className="absolute inset-y-0 right-0 w-1/2 -scale-x-100">
        <Wing tone={t} />
      </span>
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible" fill="none" stroke="#4A1522" strokeLinecap="round">
        <path d="M50 38V74" strokeWidth="5" />
        <path d="M50 36C48 26 43 20 37 18M50 36C52 26 57 20 63 18" strokeWidth="1.8" />
      </svg>
    </span>
  );
}

/** A flock that bursts out of one point on the screen and flies off in every direction. */
export function ButterflyBurst({ x, y, count = 16 }: { x: number; y: number; count?: number }) {
  const reduce = useReducedMotion();
  const flock = useMemo(() => {
    const reach = Math.max(window.innerWidth, 420);
    return Array.from({ length: count }, (_, i) => {
      // Fan out from left to right, mostly upwards.
      const angle = -Math.PI * (0.02 + (0.96 * (i + rand(0.2, 0.8))) / count);
      const far = reach * rand(0.75, 1.25);
      const dx = Math.cos(angle) * far * 0.8;
      const dy = Math.sin(angle) * far - rand(40, 160);
      const bend = rand(-90, 90);
      const heading = (Math.atan2(dx, -dy) * 180) / Math.PI;
      return {
        x: [0, dx * 0.22 + bend * 0.4, dx * 0.5 - bend, dx * 0.76 + bend, dx],
        y: [0, dy * 0.2, dy * 0.42 + 24, dy * 0.7 - 18, dy],
        rotate: [heading * 0.3, heading + 18, heading - 22, heading + 16, heading],
        size: rand(26, 58),
        flap: rand(0.13, 0.24),
        duration: rand(4.6, 7),
        delay: i * 0.09 + rand(0, 0.2),
      };
    });
  }, [count]);

  if (reduce) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {flock.map((b, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: x - b.size / 2, top: y - b.size / 2 }}
          initial={{ opacity: 0, scale: 0.1 }}
          animate={{ x: b.x, y: b.y, rotate: b.rotate, scale: [0.1, 0.9, 1.15, 1.05, 0.9], opacity: [0, 1, 1, 1, 0] }}
          transition={{ duration: b.duration, delay: b.delay, ease: 'easeOut', times: [0, 0.18, 0.45, 0.75, 1] }}
        >
          <Butterfly size={b.size} tone={i} flap={b.flap} />
        </motion.div>
      ))}
    </div>
  );
}

const WANDER = [
  { size: 30, tone: 0, duration: 30, delay: 4, x: ['-12vw', '22vw', '58vw', '84vw', '112vw'], y: ['70vh', '42vh', '56vh', '20vh', '8vh'], rotate: [50, 25, 80, 30, 60] },
  { size: 24, tone: 2, duration: 36, delay: 14, x: ['112vw', '80vw', '46vw', '14vw', '-12vw'], y: ['58vh', '74vh', '36vh', '46vh', '14vh'], rotate: [-60, -95, -25, -80, -40] },
];

/** Two butterflies that now and then cross the screen while the guest reads. */
export function WanderingButterflies() {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden="true">
      {WANDER.map((b) => (
        <motion.div
          key={b.tone}
          className="absolute left-0 top-0"
          initial={{ x: b.x[0], y: b.y[0] }}
          animate={{ x: b.x, y: b.y, rotate: b.rotate }}
          transition={{ duration: b.duration, delay: b.delay, repeat: Infinity, repeatDelay: 6, ease: 'easeInOut' }}
        >
          <Butterfly size={b.size} tone={b.tone} flap={0.2} />
        </motion.div>
      ))}
    </div>
  );
}
