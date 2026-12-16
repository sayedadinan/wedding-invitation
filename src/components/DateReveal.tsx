import { mainEvent, wedding } from '../config/wedding';
import { formatEventDate } from '../lib/date';
import { CountdownStrip } from './CountdownStrip';
import { Heading } from './Heading';
import { FloralSpray } from './LineFlora';
import { Reveal } from './Reveal';

/** The wedding date, set large and still, then a live countdown. */
export function DateReveal() {
  const event = formatEventDate(mainEvent.dateTime, wedding.timeZone);
  if (!event) return null;

  return (
    <section id="date" className="relative flex min-h-svh flex-col justify-center overflow-hidden px-6 py-20 sm:px-12" aria-labelledby="date-heading">
      <FloralSpray className="absolute -right-6 -top-6 w-40 -scale-x-100 opacity-90 sm:w-72" />
      <div className="relative mx-auto w-full max-w-md">
        <Heading id="date-heading" title="Save the date">
          Insha Allah, we will see you there.
        </Heading>

        <Reveal className="mt-10 text-center" delay={0.1}>
          <p className="caps text-sm text-gold-text">{event.weekday}</p>
          <div className="mt-2 flex items-center justify-center gap-5">
            <span className="h-px w-12 bg-wine/40" aria-hidden="true" />
            <span className="font-display text-[6.5rem] font-light leading-none text-wine">{event.day}</span>
            <span className="h-px w-12 bg-wine/40" aria-hidden="true" />
          </div>
          <p className="names -mt-1 text-[3rem] leading-none text-wine">{event.month}</p>
          <p className="caps mt-2 text-sm text-gold-text">{event.year}</p>
        </Reveal>

        <Reveal className="mt-12" delay={0.2}>
          <CountdownStrip />
        </Reveal>
      </div>
    </section>
  );
}
