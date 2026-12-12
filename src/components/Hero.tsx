import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { wedding } from '../config/wedding';
import { ease } from '../lib/motion';
import { Butterfly } from './Butterflies';
import { FloralCorner, Flourish } from './Flora';

const ARCH = 'M8 592V190C8 108 92 92 180 10 268 92 352 108 352 190V592Z';
const ARCH_INNER = 'M18 582V194C18 118 96 102 180 24 264 102 342 118 342 194V582Z';

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

/** A name that appears as if it were being written, left to right. */
function WrittenName({ children, delay }: { children: string; delay: number }) {
  return (
    <motion.span
      className="names block whitespace-nowrap text-[clamp(2.7rem,14.2vw,4.5rem)] leading-[1] text-wine"
      initial={{ clipPath: 'inset(-20% 100% -20% -5%)' }}
      animate={{ clipPath: 'inset(-20% -5% -20% -5%)' }}
      transition={{ duration: 1.3, delay, ease: 'easeInOut' }}
    >
      {children}
    </motion.span>
  );
}

/** The couple's names inside a pointed arch that draws itself. */
export function Hero() {
  const { couple, invitation } = wedding;

  return (
    <section className="relative flex min-h-svh items-center justify-center overflow-hidden px-4 py-8" aria-labelledby="hero-heading">
      <div className="relative flex aspect-[360/600] w-full max-w-[27rem] flex-col items-center justify-center text-center">
        <svg viewBox="0 0 360 600" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
          <motion.path
            d={ARCH}
            fill="#fff"
            stroke="var(--c-gold)"
            strokeWidth="1.6"
            initial={{ fillOpacity: 0, pathLength: 0 }}
            animate={{ fillOpacity: 0.72, pathLength: 1 }}
            transition={{ duration: 1.8, ease: 'easeInOut' }}
          />
          <motion.path
            d={ARCH_INNER}
            fill="none"
            stroke="var(--c-wine)"
            strokeOpacity=".28"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.2, ease: 'easeInOut' }}
          />
        </svg>

        <motion.div
          className="absolute -left-3 top-[7%] w-32 sm:-left-12 sm:w-44"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.5, ease }}
        >
          <FloralCorner />
          <span className="absolute left-[44%] top-[2%] rotate-[24deg]">
            <Butterfly size={34} tone={2} flap={1.1} />
          </span>
        </motion.div>
        <motion.div
          className="absolute -bottom-3 -right-3 w-32 sm:-right-12 sm:w-44"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.7, ease }}
        >
          <FloralCorner className="rotate-180" />
          <span className="absolute left-[30%] top-[34%] -rotate-[28deg]">
            <Butterfly size={30} tone={0} flap={1.4} />
          </span>
        </motion.div>

        <div className="relative w-full px-6 pt-[14%]">
          <motion.p
            {...fade(0.6)}
            lang="ar"
            dir="rtl"
            role="img"
            aria-label={invitation.bismillahTransliteration}
            className="whitespace-nowrap font-arabic text-[clamp(1rem,5vw,1.35rem)] leading-[2] text-gold-text"
          >
            {invitation.bismillah}
          </motion.p>
          <motion.p {...fade(0.8)} className="text-xs leading-relaxed text-muted">
            {invitation.bismillahMeaning[0]}
            <br />
            {invitation.bismillahMeaning[1]}
          </motion.p>

          <h1 id="hero-heading" className="mt-6">
            <WrittenName delay={1.1}>{couple.bride}</WrittenName>
            <motion.span {...fade(2.1)} className="my-1 block font-display text-lg italic text-gold-text">
              with
            </motion.span>
            <WrittenName delay={2.3}>{couple.groom}</WrittenName>
          </h1>

          <motion.div {...fade(3.2)}>
            <Flourish className="mt-5" />
            <a href="#invitation" className="mt-4 inline-flex min-h-11 flex-col items-center text-xs font-semibold text-wine">
              Read the invitation
              <ChevronDown size={18} className="nudge mt-1" aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
