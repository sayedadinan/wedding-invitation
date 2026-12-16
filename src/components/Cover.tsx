import { useCallback, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { wedding } from '../config/wedding';
import { FloralSpray } from './LineFlora';

/** The cover opens by itself after this long. Tapping opens it straight away. */
const AUTO_OPEN_MS = 4000;

interface CoverProps {
  guestName: string | null;
  /** Draw the page now and remove the cover; it fades away slowly on its own. */
  onOpen: () => void;
}

const fade = (delay: number) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 1.4, delay, ease: 'easeOut' as const },
});

/**
 * The opening card: the couple's initials as a monogram with a spray of line flowers,
 * like the first scene of the reference. It simply fades into the invitation.
 */
export function Cover({ guestName, onOpen }: CoverProps) {
  const started = useRef(false);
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
      transition={{ duration: 1.2, ease: 'easeInOut' }}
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

        {/* Monogram: two light serif initials set on a diagonal, a flower spray behind them */}
        <motion.span {...fade(0.5)} className="relative my-8 block h-[15rem] w-[15rem] sm:h-[17.5rem] sm:w-[17.5rem]" aria-hidden="true">
          <FloralSpray className="absolute -right-16 -top-10 w-[13rem] -scale-x-100 opacity-75 sm:w-[15rem]" />
          <span className="absolute left-[6%] top-0 font-display text-[9.5rem] font-light leading-none text-wine sm:text-[11rem]">
            {first}
          </span>
          <span className="absolute bottom-0 right-[6%] font-display text-[9.5rem] font-light leading-none text-wine sm:text-[11rem]">
            {second}
          </span>
        </motion.span>

        <motion.span {...fade(0.9)} className="block">
          <span className="block break-words font-display text-2xl italic text-ink">
            {guestName ? `For ${guestName}` : 'A letter for you'}
          </span>
          <span className="caps mt-6 inline-block border-b border-wine/40 pb-1 text-[0.7rem] text-gold-text">Tap to open</span>
        </motion.span>
      </button>
    </motion.section>
  );
}
