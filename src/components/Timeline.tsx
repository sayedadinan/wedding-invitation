import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { wedding, type WeddingEvent } from '../config/wedding';
import { formatEventDate } from '../lib/date';
import { Heading } from './Heading';
import { Reveal } from './Reveal';

const draw = (delay: number) => ({
  initial: { pathLength: 0, opacity: 0 },
  whileInView: { pathLength: 1, opacity: 1 },
  viewport: { once: true },
  transition: { duration: 1.2, delay, ease: 'easeInOut' as const },
});

/** Line drawings that sketch themselves in: rings for the Nikah, a lantern for the reception. */
function EventArt({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 80 60" className="h-16 w-20 shrink-0" fill="none" stroke="var(--c-wine)" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      {id === 'nikah' ? (
        <>
          <motion.path {...draw(0.1)} d="M31 20a17 17 0 1 0 .1 0Z" />
          <motion.path {...draw(0.4)} d="M50 20a17 17 0 1 0 .1 0Z" />
          <motion.path {...draw(0.9)} stroke="var(--c-gold)" strokeLinejoin="round" d="M44 5H56L61 10 50 19 39 10ZM39 10H61" />
        </>
      ) : (
        <>
          <motion.path {...draw(0.1)} strokeLinejoin="round" d="M28 24H52L56 50H24ZM22 50H58V55H22Z" />
          <motion.path {...draw(0.4)} strokeLinejoin="round" d="M28 24Q30 13 40 11 50 13 52 24ZM40 11V7" />
          <motion.path {...draw(0.8)} stroke="var(--c-gold)" d="M40 44c-6-4-4-9 0-14 4 5 6 10 0 14ZM36 4a4 4 0 0 1 8 0" />
        </>
      )}
    </svg>
  );
}

function timeLabel(event: WeddingEvent, start: string) {
  if (!event.showEnd || !event.durationMinutes) return start;
  const end = new Date(Date.parse(event.dateTime) + event.durationMinutes * 60_000).toISOString();
  return `${start} to ${formatEventDate(end, wedding.timeZone)?.time}`;
}

/** The day's events on a line that fills as the guest scrolls. */
export function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const events = [...wedding.events].sort((a, b) => Date.parse(a.dateTime) - Date.parse(b.dateTime));

  return (
    <section className="px-6 py-16 sm:px-12" aria-labelledby="plan-heading">
      <div className="mx-auto max-w-xl">
        <Heading id="plan-heading" title="The celebration" />

        <ol ref={ref} className="relative mt-10 space-y-6 pl-8">
          <span className="absolute bottom-0 left-2 top-0 w-px bg-line" aria-hidden="true" />
          <motion.span style={{ scaleY: progress }} className="absolute bottom-0 left-[0.45rem] top-0 w-0.5 origin-top bg-wine" aria-hidden="true" />
          {events.map((event, i) => {
            const date = formatEventDate(event.dateTime, wedding.timeZone);
            return (
              <li key={event.id} className="relative">
                <motion.span
                  className="absolute -left-8 top-9 size-4 rounded-full border-[3px] border-wine bg-paper"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 300, damping: 14, delay: 0.25 }}
                  aria-hidden="true"
                />
                <Reveal delay={i * 0.08}>
                  <article className="paper-card flex items-center justify-between gap-3 rounded-3xl p-6">
                    <div>
                      <h3 className="font-display text-3xl text-wine">{event.name}</h3>
                      <p className="mt-2 font-semibold text-ink">{date ? timeLabel(event, date.time) : 'Time to be announced'}</p>
                      {date && (
                        <p className="text-sm text-muted">
                          {date.weekday}, {date.date}
                        </p>
                      )}
                      <p className="mt-2 text-sm text-muted">{event.venueName}</p>
                    </div>
                    <EventArt id={event.id} />
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
