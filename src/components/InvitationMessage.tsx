import { motion } from 'framer-motion';
import { wedding } from '../config/wedding';
import { ease } from '../lib/motion';
import { FloralCorner, Flourish } from './Flora';
import { Reveal } from './Reveal';

/** Words come into focus one after another as the letter scrolls into view. */
function Words({ text, className }: { text: string; className: string }) {
  return (
    <motion.p
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.5 }}
      transition={{ staggerChildren: 0.07 }}
    >
      <span className="sr-only">{text}</span>
      {text.split(' ').map((word, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="inline-block whitespace-pre"
          variants={{
            hidden: { opacity: 0, filter: 'blur(6px)' },
            shown: { opacity: 1, filter: 'blur(0px)', transition: { duration: 0.6, ease } },
          }}
        >
          {word}{' '}
        </motion.span>
      ))}
    </motion.p>
  );
}

/** The wording of the printed card. */
export function InvitationMessage() {
  const { invitation, couple } = wedding;

  return (
    <section id="invitation" className="scroll-mt-4 px-5 py-16 sm:px-12" aria-label="The invitation">
      <div className="paper-card relative mx-auto max-w-xl rounded-[2rem] px-6 py-20 text-center sm:px-14">
        <FloralCorner className="absolute -right-4 -top-5 w-28 -scale-x-100 sm:w-40" />
        <FloralCorner className="absolute -bottom-5 -left-4 w-28 -scale-y-100 sm:w-40" />

        <Reveal>
          <p className="font-display text-3xl text-wine">{invitation.host}</p>
          <p className="mt-1 text-sm text-ink">{invitation.hostDetail}</p>
          <p className="mt-1 text-sm text-muted">{invitation.hostAddress}</p>
        </Reveal>

        <Words text={invitation.line} className="mx-auto mt-8 max-w-sm font-display text-xl font-light leading-relaxed text-ink" />

        <Reveal delay={0.15} className="mt-8">
          <p className="names whitespace-nowrap text-[clamp(2.5rem,13vw,3.6rem)] leading-none text-wine">{couple.bride}</p>
          <p className="my-2 font-display italic text-gold-text">with</p>
          <p className="names whitespace-nowrap text-[clamp(2.5rem,13vw,3.6rem)] leading-none text-wine">{couple.groom}</p>
          <p className="mt-4 text-sm text-ink">{invitation.groomParents}</p>
          <p className="mt-1 text-sm text-muted">{invitation.groomAddress}</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-8">
          <p className="font-display text-xl italic text-wine">{invitation.inshaAllah}</p>
          <Flourish className="mt-6" />
          <figure className="mt-6">
            <blockquote className="font-display text-lg italic text-ink">“{invitation.verse}”</blockquote>
            <figcaption className="mt-2 text-xs font-semibold text-gold-text">{invitation.verseReference}</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
