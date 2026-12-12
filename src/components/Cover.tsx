import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { wedding } from '../config/wedding';
import { ease } from '../lib/motion';
import { FloralCorner } from './Flora';

const OPEN_MS = 2500;

interface CoverProps {
  guestName: string | null;
  /** Runs inside the tap itself, so the browser allows the music. */
  onTap: () => void;
  /** Runs when the envelope has finished opening. */
  onOpened: () => void;
}

/** First screen: a sealed envelope. Tapping it breaks the seal, lifts the flap and draws the card out. */
export function Cover({ guestName, onTap, onOpened }: CoverProps) {
  const [opening, setOpening] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const { bride, groom } = wedding.couple;

  useEffect(() => () => clearTimeout(timer.current), []);

  const open = () => {
    if (opening) return;
    setOpening(true);
    onTap();
    timer.current = setTimeout(onOpened, OPEN_MS);
  };

  return (
    <motion.section
      className="paper-bg fixed inset-0 z-40 flex flex-col items-center justify-center overflow-hidden px-6"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease }}
      aria-label="Invitation cover"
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

      <motion.button
        type="button"
        onClick={open}
        aria-label={`Open the wedding invitation of ${bride} and ${groom}`}
        className="relative aspect-[3/2] w-[min(82vw,22rem)] cursor-pointer [perspective:1100px]"
        initial={{ opacity: 0, y: 40, scale: 0.94 }}
        animate={opening ? { opacity: 1, y: [0, 40, 40, 70], scale: [1, 1, 1, 1.12] } : { opacity: 1, y: 0, scale: 1 }}
        transition={opening ? { duration: OPEN_MS / 1000, times: [0, 0.3, 0.8, 1], ease: 'easeInOut' } : { duration: 0.9, ease }}
      >
        {/* Inside of the envelope */}
        <span className="absolute inset-0 rounded-lg bg-[#D9A3AF] shadow-2xl shadow-wine/25" />

        {/* The card */}
        <motion.span
          className="absolute inset-x-[5%] bottom-[4%] top-[5%] z-[2] flex flex-col items-center justify-center rounded-md border border-gold/40 bg-[#FFFCFB] shadow-md"
          animate={opening ? { y: '-62%' } : { y: 0 }}
          transition={{ duration: 1, delay: 0.95, ease }}
        >
          <span className="absolute inset-2 rounded-sm border border-gold/30" />
          <span className="names text-[1.9rem] leading-none text-wine">{bride}</span>
          <span className="font-display text-sm italic text-gold-text">with</span>
          <span className="names text-[1.9rem] leading-none text-wine">{groom}</span>
          <span className="h-[26%]" />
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
            rotateX: { duration: 0.75, delay: 0.35, ease: 'easeInOut' },
            zIndex: { duration: 0.75, delay: 0.35, times: [0, 0.49, 0.5, 1] },
          }}
        >
          <svg viewBox="0 0 300 132" className="size-full overflow-visible drop-shadow-[0_3px_5px_rgba(87,21,39,0.22)]" aria-hidden="true">
            <path d="M5 0H295Q302 2 296 7L160 126Q150 135 140 126L4 7Q-2 2 5 0Z" fill="#F0CBD3" />
            <path d="M22 8H278L156 115Q150 120 144 115Z" fill="none" stroke="var(--c-gold)" strokeOpacity=".65" />
          </svg>
        </motion.span>

        {/* Wax seal */}
        <motion.span
          className="absolute left-1/2 top-[62%] z-[5] -ml-10 -mt-10 block size-20"
          animate={opening ? { scale: [1, 1.18, 0.5], opacity: [1, 1, 0], rotate: [0, -8, 14] } : {}}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <svg viewBox="0 0 100 100" className={`size-full drop-shadow-lg ${opening ? '' : 'breathe'}`} aria-hidden="true">
            <path
              d="M50 3C62 1 70 9 79 14 90 19 96 29 95 41 94 50 99 58 94 68 89 79 80 82 72 90 63 98 53 95 44 97 32 98 24 90 16 83 7 76 6 66 4 55 2 44 6 35 12 26 18 16 27 13 35 7 40 4 45 4 50 3Z"
              fill="var(--c-wine)"
            />
            <circle cx="50" cy="50" r="35" fill="var(--c-wineDeep)" opacity=".5" />
            <circle cx="50" cy="50" r="35" fill="none" stroke="#C4788A" strokeWidth="1.5" opacity=".8" />
            <path d="M18 34C25 20 38 12 54 12" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="4" strokeLinecap="round" />
            <text x="49" y="60" textAnchor="middle" fontSize="30" fill="#F6DDD9" style={{ fontFamily: 'var(--font-names)' }}>
              {bride.split(' ').pop()?.[0]}
              {groom[0]}
            </text>
          </svg>
        </motion.span>
      </motion.button>

      <motion.p
        className="mt-12 text-sm font-medium text-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: opening ? 0 : 1 }}
        transition={{ duration: 0.5, delay: opening ? 0 : 0.9 }}
        aria-hidden="true"
      >
        <span className="nudge inline-block">Tap the seal to open</span>
      </motion.p>
    </motion.section>
  );
}
