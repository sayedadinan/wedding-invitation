import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { wedding } from '../config/wedding';
import { Divider, FloralSpray } from './LineFlora';

const fade = (delay: number) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 1.4, delay, ease: 'easeOut' as const },
});

/** Bismillah and the couple's names, between two sprays of line flowers. */
export function Hero() {
  const { couple, invitation } = wedding;

  return (
    <section className="relative flex min-h-svh items-center justify-center overflow-hidden px-6 py-16" aria-labelledby="hero-heading">
      <motion.div {...fade(0)} className="absolute -left-6 -top-6 w-48 sm:w-80">
        <FloralSpray />
      </motion.div>
      <motion.div {...fade(0.2)} className="absolute -bottom-6 -right-6 w-48 rotate-180 sm:w-80">
        <FloralSpray />
      </motion.div>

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
        <motion.p {...fade(0.5)} className="font-display text-base italic leading-relaxed text-muted">
          {invitation.bismillahMeaning[0]}
          <br />
          {invitation.bismillahMeaning[1]}
        </motion.p>

        <motion.h1 {...fade(0.8)} id="hero-heading" className="mt-10">
          <span className="names block whitespace-nowrap text-[clamp(3rem,15vw,5rem)] leading-[1] text-wine">{couple.bride}</span>
          <span className="caps my-3 block text-xs text-gold-text">with</span>
          <span className="names block whitespace-nowrap text-[clamp(3rem,15vw,5rem)] leading-[1] text-wine">{couple.groom}</span>
        </motion.h1>

        <motion.div {...fade(1.3)}>
          <Divider className="mt-8" />
          <a href="#invitation" className="caps mt-5 inline-flex min-h-11 flex-col items-center text-[0.7rem] text-gold-text">
            Read the invitation
            <ChevronDown size={18} strokeWidth={1.25} className="mt-1" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
