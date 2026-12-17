import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { wedding } from '../config/wedding';
import { FloralSpray } from './LineFlora';

/** The cover opens by itself after this long. Tapping opens it straight away. */
const AUTO_OPEN_MS = 3000;

interface CoverProps {
  guestName: string | null;
  /** Draw the page now and remove the cover; it fades away slowly on its own. */
  onOpen: () => void;
}

const fade = (delay: number) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.7, delay, ease: 'easeOut' as const },
});

/**
 * The opening card: the couple's initials as a monogram with a spray of line flowers,
 * like the first scene of the reference: the letters are written and the flowers draw themselves.
 * A tap (or a few seconds) and it fades into the invitation.
 */
export function Cover({ guestName, onOpen }: CoverProps) {
  const started = useRef(false);
  // Write the monogram only once its font has arrived, so the pen follows the real letter shapes.
  const [fontsReady, setFontsReady] = useState(false);
  useEffect(() => {
    let done = false;
    const ready = () => !done && setFontsReady((done = true));
    document.fonts?.ready.then(ready);
    const fallback = setTimeout(ready, 1500);
    return () => clearTimeout(fallback);
  }, []);
  const { bride, groom } = wedding.couple;
  const first = bride.split(' ').pop()?.[0] ?? '';
  const second = groom[0] ?? '';

  const open = useCallback(() => {
    if (started.current) return;
    started.current = true;
    onOpen();
  }, [onOpen]);

  // Count down only while the page is actually on screen, so nobody misses the cover.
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
    };
  }, []);

  return (
    <motion.section
      className="velvet fixed inset-0 z-40 overflow-hidden"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: 'easeInOut' }}
      aria-label="Invitation cover"
    >
      <button
        type="button"
        onClick={open}
        aria-label={`Open the wedding invitation of ${bride} and ${groom}`}
        className="flex size-full cursor-pointer flex-col items-center justify-center px-6 text-center"
      >
        <motion.p {...fade(0.2)} className="caps text-xs text-gold-text">
          Wedding invitation
        </motion.p>

        {/* Monogram: two light serif initials written stroke by stroke on a diagonal, a flower spray growing behind them */}
        <span className="relative my-8 block size-[15rem] sm:size-[17.5rem]" aria-hidden="true">
          <FloralSpray now delay={0.2} className="absolute -right-16 -top-10 w-[13rem] -scale-x-100 opacity-80 sm:w-[15rem]" />
          {fontsReady && (
            <svg viewBox="0 0 270 270" className="absolute inset-0 size-full overflow-visible text-wine">
              <text x="14" y="150" fontSize="172" fontWeight="300" className="write font-display" style={{ '--d': '0.1s' } as CSSProperties}>
                {first}
              </text>
              <text x="128" y="262" fontSize="172" fontWeight="300" className="write font-display" style={{ '--d': '0.5s' } as CSSProperties}>
                {second}
              </text>
            </svg>
          )}
        </span>

        <motion.span {...fade(1.3)} className="block">
          <span className="block break-words font-display text-2xl italic text-ink">
            {guestName ? `For ${guestName}` : 'A letter for you'}
          </span>
        </motion.span>
        <motion.span {...fade(1.6)} className="block">
          <span className="caps mt-6 inline-block border-b border-wine/40 pb-1 text-[0.7rem] text-gold-text">Tap to open</span>
        </motion.span>
      </button>
    </motion.section>
  );
}
