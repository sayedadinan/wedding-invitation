import { mainEvent, wedding } from '../config/wedding';
import { formatEventDate } from '../lib/date';
import { useCountdown } from '../hooks/useCountdown';

const pad = (n: number) => String(n).padStart(2, '0');

function Unit({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center px-1 py-2">
      <span className="font-display text-[2rem] font-light leading-none tabular-nums text-wine">{value}</span>
      <span className="caps mt-2 text-[0.6rem] text-muted">{label}</span>
    </div>
  );
}

/** Live countdown to the main event, with its date and time, between two hairlines. */
export function CountdownStrip() {
  const event = formatEventDate(mainEvent.dateTime, wedding.timeZone);
  const { days, hours, minutes, seconds, expired } = useCountdown(event?.timestamp ?? NaN);
  if (!event) return null;

  return (
    <div className="border-y border-wine/25 px-2 py-5 text-center">
      <p className="caps text-[0.7rem] text-gold-text">
        {expired ? 'The day is here' : `Counting down to the ${mainEvent.name}`}
      </p>
      <p className="mt-1 font-display text-lg italic text-ink">
        {event.weekday}, {event.date} · <span className="whitespace-nowrap">{event.time}</span>
      </p>
      {!expired && (
        <div
          className="mt-3 grid grid-cols-4 divide-x divide-wine/20"
          role="timer"
          aria-label={`${days} days, ${hours} hours, ${minutes} minutes to go`}
        >
          <Unit value={String(days)} label="Days" />
          <Unit value={pad(hours)} label="Hours" />
          <Unit value={pad(minutes)} label="Mins" />
          <Unit value={pad(seconds)} label="Secs" />
        </div>
      )}
    </div>
  );
}
