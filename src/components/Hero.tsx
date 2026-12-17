import { motion } from 'framer-motion';
import { wedding } from '../config/wedding';
import { Divider, FloralSpray } from './LineFlora';

const fade = (delay: number) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.7, delay, ease: 'easeOut' as const },
});

/** A name that appears as if it were being written, left to right. */
function WrittenName({ children, delay }: { children: string; delay: number }) {
  return (
    <motion.span
      className="names block whitespace-nowrap text-[clamp(3rem,15vw,5rem)] leading-[1] text-wine"
      initial={{ clipPath: 'inset(-25% 100% -25% -5%)' }}
      animate={{ clipPath: 'inset(-25% -5% -25% -5%)' }}
      transition={{ duration: 0.8, delay, ease: 'easeInOut' }}
    >
      {children}
    </motion.span>
  );
}

/** Bismillah and the couple's names, between two sprays of line flowers. */
export function Hero() {
  const { couple, invitation } = wedding;

  return (
    <section id="names" className="relative flex min-h-svh items-center justify-center overflow-hidden px-6 py-16" aria-labelledby="hero-heading">
      <FloralSpray now delay={0.2} className="absolute -left-6 -top-6 w-48 sm:w-80" />
      <FloralSpray now delay={0.5} className="absolute -bottom-6 -right-6 w-48 rotate-180 sm:w-80" />

      <div className="relative w-full max-w-md text-center">
        <motion.p
          {...fade(0.3)}
          lang="ar"
          dir="rtl"
          role="img"
          aria-label={invitation.bismillahTransliteration}
          className="whitespace-nowrap font-arabic text-[clamp(1.1rem,5.4vw,1.5rem)] leading-[2] text-gold-text"
        >
          {invitation.bismillah}
        </motion.p>
        <motion.p {...fade(0.4)} className="font-display text-base italic leading-relaxed text-muted">
          {invitation.bismillahMeaning[0]}
          <br />
          {invitation.bismillahMeaning[1]}
        </motion.p>

        <h1 id="hero-heading" className="mt-10">
          <WrittenName delay={0.6}>{couple.bride}</WrittenName>
          <motion.span {...fade(1.2)} className="caps my-3 block text-xs text-gold-text">
            with
          </motion.span>
          <WrittenName delay={1.3}>{couple.groom}</WrittenName>
        </h1>

        <Divider now delay={1.8} className="mt-8" />
      </div>
    </section>
  );
}
