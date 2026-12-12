import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { wedding } from '../config/wedding';
import { ease } from '../lib/motion';
import { Sparkles } from './Celebration';
import { FloralCorner } from './Flora';

/** The envelope opens by itself after this long. Tapping opens it straight away. */
const AUTO_OPEN_MS = 2000;

// Moments in the opening, in ms after it starts. Slow on purpose, so everyone can follow it.
const BURST_AT = 600; // the seal gives way and the butterflies come out
const REVEAL_AT = 5000; // the risen card and envelope melt into the page
const DONE_AT = 6500;

interface CoverProps {
  guestName: string | null;
  /** The seal breaks at this point on the screen. */
  onBurst: (x: number, y: number) => void;
  /** The page should be drawn now: the envelope is about to fade into it. */
  onReveal: () => void;
  onDone: () => void;
}

/** Half of the wax seal, so it can crack down the middle. */
function SealHalf({ side, text, broken }: { side: 'left' | 'right'; text: string; broken: boolean }) {
  const left = side === 'left';
  return (
    <motion.span
      className="absolute inset-0"
      style={{
        clipPath: left
          ? 'polygon(0 0, 52% 0, 45% 22%, 55% 42%, 46% 62%, 54% 82%, 48% 100%, 0 100%)'
          : 'polygon(52% 0, 100% 0, 100% 100%, 48% 100%, 54% 82%, 46% 62%, 55% 42%, 45% 22%)',
      }}
      animate={
        broken
          ? { x: left ? [0, -5, -90] : [0, 5, 90], y: [0, 0, 150], rotate: left ? [0, -6, -120] : [0, 6, 120], opacity: [1, 1, 0] }
          : {}
      }
      transition={{ duration: 1.8, times: [0, 0.35, 1], ease: 'easeIn' }}
    >
      <svg viewBox="0 0 100 100" className="size-full" aria-hidden="true">
        <path
          d="M50 3C62 1 70 9 79 14 90 19 96 29 95 41 94 50 99 58 94 68 89 79 80 82 72 90 63 98 53 95 44 97 32 98 24 90 16 83 7 76 6 66 4 55 2 44 6 35 12 26 18 16 27 13 35 7 40 4 45 4 50 3Z"
          fill="var(--c-wine)"
        />
        <circle cx="50" cy="50" r="35" fill="var(--c-wineDeep)" opacity=".5" />
        <circle cx="50" cy="50" r="35" fill="none" stroke="#C4788A" strokeWidth="1.5" opacity=".8" />
        <path d="M18 34C25 20 38 12 54 12" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="4" strokeLinecap="round" />
        <text x="49" y="62" textAnchor="middle" fontSize="36" fill="#F6DDD9" style={{ fontFamily: 'var(--font-names)' }}>
          {text}
        </text>
      </svg>
    </motion.span>
  );
}

/**
 * The opening scene. A sealed envelope turns into view, the seal cracks on its own and lets out the
 * butterflies, the flap lifts, the card rises, and the scene melts into the invitation.
 */
export function Cover({ guestName, onBurst, onReveal, onDone }: CoverProps) {
  const reduce = useReducedMotion();
  const [opening, setOpening] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const started = useRef(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const sealRef = useRef<HTMLSpanElement>(null);
  const { bride, groom } = wedding.couple;
  const initials = `${bride.split(' ').pop()?.[0] ?? ''}${groom[0]}`;

  const open = useCallback(() => {
    if (started.current) return;
    started.current = true;
    if (reduce) {
      onReveal();
      onDone();
      return;
    }
    const at = (ms: number, run: () => void) => timers.current.push(setTimeout(run, ms));
    setOpening(true);
    at(BURST_AT, () => {
      const seal = sealRef.current?.getBoundingClientRect();
      if (seal) onBurst(seal.left + seal.width / 2, seal.top + seal.height / 2);
    });
    at(REVEAL_AT, () => {
      onReveal();
      setLeaving(true);
    });
    at(DONE_AT, onDone);
  }, [onBurst, onDone, onReveal, reduce]);

  // Count down only while the page is actually on screen, so nobody misses the opening.
  const latestOpen = useRef(open);
  latestOpen.current = open;
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const arm = () => {
      clearTimeout(timer);
      if (!document.hidden) timer = setTimeout(() => latestOpen.current(), AUTO_OPEN_MS);
    };
    arm();
    document.addEventListener('visibilitychange', arm);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', arm);
      timers.current.forEach(clearTimeout);
      timers.current = [];
      started.current = false;
    };
  }, []);

  return (
    <motion.section
      className="fixed inset-0 z-40 overflow-hidden"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      aria-label="Invitation cover"
    >
      <motion.div
        className="paper-bg absolute inset-0 flex flex-col items-center justify-center px-6"
        animate={leaving ? { opacity: 0, scale: 1.12 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: 'easeInOut' }}
      >
        <FloralCorner className="absolute -left-5 -top-5 w-44 sm:w-72" />
        <FloralCorner className="absolute -bottom-5 -right-5 w-44 rotate-180 sm:w-72" />

        <motion.div
          className="relative mb-12 text-center"
          initial={{ opacity: 0, y: 14 }}
          animate={opening ? { opacity: 0, y: -14 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          <p className="text-sm font-semibold text-gold-text">Wedding invitation</p>
          <p className="mt-2 break-words font-display text-3xl font-light text-wine">
            {guestName ? `For ${guestName}` : 'A letter for you'}
          </p>
        </motion.div>

        <div className="relative [perspective:1000px]">
          {/* Light that pours out when the seal breaks */}
          <motion.span
            className="light-rays pointer-events-none absolute left-1/2 top-1/2 -ml-[21rem] -mt-[21rem] size-[42rem]"
            initial={{ opacity: 0, scale: 0.2 }}
            animate={opening ? { opacity: [0, 1, 0.75, 0], scale: [0.2, 1, 1.15, 1.3], rotate: [0, 30, 60, 80] } : { opacity: 0, scale: 0.2 }}
            transition={{ duration: 5.6, delay: 0.5, times: [0, 0.25, 0.75, 1] }}
            aria-hidden="true"
          />

          <motion.button
            type="button"
            onClick={open}
            aria-label={`Open the wedding invitation of ${bride} and ${groom}`}
            className="relative block aspect-[3/2] w-[min(82vw,22rem)] cursor-pointer [perspective:1100px]"
            initial={{ opacity: 0, y: 120, scale: 0.35, rotateY: -200, rotateX: 25 }}
            animate={
              opening
                ? { opacity: 1, y: 60, scale: 1, rotateX: 8, rotateY: 0 }
                : { opacity: 1, y: 0, scale: 1, rotateY: [-200, 14, -9, 0], rotateX: [25, -6, 5, 0] }
            }
            transition={
              opening
                ? { duration: 1.6, ease: 'easeInOut' }
                : {
                    duration: 1.1,
                    ease,
                    rotateY: { duration: 1.9, times: [0, 0.55, 0.8, 1], ease: 'easeInOut' },
                    rotateX: { duration: 1.9, times: [0, 0.55, 0.8, 1], ease: 'easeInOut' },
                  }
            }
          >
            {/* Inside of the envelope */}
            <span className="absolute inset-0 rounded-lg bg-[#D9A3AF] shadow-2xl shadow-wine/25" />

            {/* The card */}
            <motion.span
              className="absolute inset-x-[5%] bottom-[4%] top-[5%] z-[2] flex flex-col items-center justify-center rounded-md border border-gold/40 bg-[#FFFCFB] shadow-md"
              animate={opening ? { y: '-72%' } : { y: 0 }}
              transition={{ duration: 2, delay: 2.5, ease: [0.4, 0, 0.2, 1] }}
            >
              <span className="absolute inset-2 rounded-sm border border-gold/30" />
              <span className="names text-[2.5rem] leading-none text-wine">{bride}</span>
              <span className="font-display text-sm italic text-gold-text">with</span>
              <span className="names text-[2.5rem] leading-none text-wine">{groom}</span>
              <span className="h-[14%]" />
            </motion.span>

            {/* Front pocket */}
            <svg viewBox="0 0 300 200" className="absolute inset-0 z-[3] size-full" aria-hidden="true">
              <path d="M0 8Q0 2 5 4L146 108 0 200Z" fill="#EBC3CC" />
              <path d="M300 8Q300 2 295 4L154 108 300 200Z" fill="#EBC3CC" />
              <path d="M6 200Q0 200 3 195L140 98Q150 91 160 98L297 195Q300 200 294 200Z" fill="#F3D4DB" stroke="#fff" strokeOpacity=".7" />
            </svg>

            {/* Flap: swings up, then sits behind the card */}
            <motion.span
              className="absolute inset-x-0 top-0 block h-[66%] origin-top"
              initial={{ rotateX: 0, zIndex: 4 }}
              animate={opening ? { rotateX: 180, zIndex: [4, 4, 1, 1] } : { rotateX: 0, zIndex: 4 }}
              transition={{
                rotateX: { duration: 1.7, delay: 1.1, ease: 'easeInOut' },
                zIndex: { duration: 1.7, delay: 1.1, times: [0, 0.49, 0.5, 1] },
              }}
            >
              <svg viewBox="0 0 300 132" className="size-full overflow-visible drop-shadow-[0_3px_5px_rgba(87,21,39,0.22)]" aria-hidden="true">
                <path d="M5 0H295Q302 2 296 7L160 126Q150 135 140 126L4 7Q-2 2 5 0Z" fill="#F0CBD3" />
                <path d="M22 8H278L156 115Q150 120 144 115Z" fill="none" stroke="var(--c-gold)" strokeOpacity=".65" />
              </svg>
            </motion.span>

            {/* Wax seal, with a gold ring that closes as the moment comes */}
            <span ref={sealRef} className="absolute left-1/2 top-[62%] z-[5] -ml-10 -mt-10 block size-20">
              <svg viewBox="0 0 120 120" className="absolute -inset-3 -rotate-90" aria-hidden="true">
                <motion.circle
                  cx="60"
                  cy="60"
                  r="55"
                  fill="none"
                  stroke="var(--c-gold)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 1 }}
                  animate={opening ? { opacity: 0, scale: 1.7 } : { pathLength: 1 }}
                  style={{ transformOrigin: '60px 60px' }}
                  transition={{ duration: opening ? 0.5 : (AUTO_OPEN_MS - 500) / 1000, delay: opening ? 0 : 0.5, ease: 'easeInOut' }}
                />
              </svg>
              <SealHalf side="left" text={initials} broken={opening} />
              <SealHalf side="right" text={initials} broken={opening} />
              {opening && <Sparkles count={22} />}
            </span>
          </motion.button>
        </div>

        <p className="mt-12 h-5" />
      </motion.div>
    </motion.section>
  );
}
