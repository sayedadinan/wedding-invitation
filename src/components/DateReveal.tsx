import { motion } from 'framer-motion';
import { mainEvent, wedding } from '../config/wedding';
import { formatEventDate } from '../lib/date';
import { CountdownStrip } from './CountdownStrip';
import { Heading } from './Heading';
import { Blossom, FloralSpray } from './LineFlora';
import { Reveal } from './Reveal';

/** Where the little petals fly to when the date appears, in px from its centre. */
const BURST = Array.from({ length: 10 }, (_, i) => {
  const a = (Math.PI * 2 * i) / 10 + 0.3;
  const r = i % 2 ? 125 : 98;
  return { x: Math.cos(a) * r, y: Math.sin(a) * r, turn: i % 2 ? 160 : -140 };
});

/** The day number: a ring draws itself around it, a flower opens on the ring and a few pink petals fly out, once. */
function DayRing({ day }: { day: string }) {
  const view = { once: true, amount: 0.6 };
  return (
    <div className="relative flex size-36 items-center justify-center">
      <svg viewBox="0 0 144 144" className="absolute inset-0 size-full -rotate-90 text-gold" aria-hidden="true">
        <motion.circle
          cx="72"
          cy="72"
          r="69"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={view}
          transition={{ duration: 1.1, delay: 0.2, ease: 'easeInOut' }}
        />
      </svg>
      {BURST.map((b, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="petal-shape absolute size-2.5"
          initial={{ opacity: 0, x: 0, y: 0, rotate: 0 }}
          whileInView={{ opacity: [0, 1, 0], x: b.x, y: b.y, rotate: b.turn }}
          viewport={view}
          transition={{ duration: 1.5, delay: 0.45, ease: 'easeOut' }}
        />
      ))}
      <motion.span
        className="font-display text-[5.6rem] font-light lining-nums leading-none text-wine"
        initial={{ opacity: 0, scale: 0.6 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={view}
        transition={{ type: 'spring', stiffness: 170, damping: 14, delay: 0.3 }}
      >
        {day}
      </motion.span>
      <span className="absolute -right-1 bottom-1 rounded-full bg-paper p-0.5">
        <Blossom className="size-9" delay={0.6} />
      </span>
    </div>
  );
}

/** The wedding date, set large near the top of the screen, then a live countdown. */
export function DateReveal() {
  const event = formatEventDate(mainEvent.dateTime, wedding.timeZone);
  if (!event) return null;

  return (
    <section id="date" className="relative flex min-h-svh flex-col overflow-hidden px-6 pb-20 pt-12 sm:justify-center sm:py-20 sm:px-12" aria-labelledby="date-heading">
      <FloralSpray className="absolute -right-6 -top-6 w-32 -scale-x-100 opacity-90 sm:w-72" />
      <div className="relative mx-auto w-full max-w-md">
        <Heading id="date-heading" title="Save the date">
          Insha Allah, we will see you there.
        </Heading>

        <Reveal className="mt-6 text-center" delay={0.1}>
          <p className="caps text-sm text-gold-text">{event.weekday}</p>
          <div className="mt-3 flex items-center justify-center gap-4">
            <span className="h-px w-9 bg-wine/40" aria-hidden="true" />
            <DayRing day={event.day} />
            <span className="h-px w-9 bg-wine/40" aria-hidden="true" />
          </div>
          <p className="names mt-2 text-[3rem] leading-none text-wine">{event.month}</p>
          <p className="caps mt-2 text-sm text-gold-text">{event.year}</p>
        </Reveal>

        <Reveal className="mt-8" delay={0.2}>
          <CountdownStrip />
        </Reveal>
      </div>
    </section>
  );
}
