import { Fragment } from 'react';
import { wedding, type WeddingEvent } from '../config/wedding';
import { formatEventDate } from '../lib/date';
import { Heading } from './Heading';
import { Divider, FloralSpray } from './LineFlora';
import { Reveal } from './Reveal';

function timeLabel(event: WeddingEvent, start: string) {
  if (!event.showEnd || !event.durationMinutes) return start;
  const end = new Date(Date.parse(event.dateTime) + event.durationMinutes * 60_000).toISOString();
  return `${start} to ${formatEventDate(end, wedding.timeZone)?.time}`;
}

/** The day's events, one under the other, like the lines of a printed card. */
export function Timeline() {
  const events = [...wedding.events].sort((a, b) => Date.parse(a.dateTime) - Date.parse(b.dateTime));

  return (
    <section id="celebration" className="relative flex min-h-svh flex-col justify-center overflow-hidden px-6 py-20 sm:px-12" aria-labelledby="plan-heading">
      <FloralSpray className="absolute -bottom-6 -left-6 w-40 -scale-y-100 opacity-90 sm:w-72" />
      <div className="relative mx-auto w-full max-w-xl">
        <Heading id="plan-heading" title="The celebration" />

        <ol className="mt-12 text-center">
          {events.map((event, i) => {
            const date = formatEventDate(event.dateTime, wedding.timeZone);
            return (
              <Fragment key={event.id}>
                {i > 0 && (
                  <li aria-hidden="true" className="my-10">
                    <Divider className="w-28 opacity-70" />
                  </li>
                )}
                <li>
                  <Reveal>
                    <article>
                      <h3 className="names text-[2.9rem] leading-none text-wine">{event.name}</h3>
                      <p className="caps mt-4 text-sm text-ink">{date ? timeLabel(event, date.time) : 'Time to be announced'}</p>
                      {date && (
                        <p className="mt-1 font-display text-lg italic text-muted">
                          {date.weekday}, {date.date}
                        </p>
                      )}
                      <p className="mt-1 font-display text-lg italic text-gold-text">{event.venueName}</p>
                    </article>
                  </Reveal>
                </li>
              </Fragment>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
