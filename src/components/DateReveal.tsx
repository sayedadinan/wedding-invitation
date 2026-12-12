import { useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from 'framer-motion';
import { mainEvent, wedding } from '../config/wedding';
import { formatEventDate } from '../lib/date';
import { ease } from '../lib/motion';
import { Poppers } from './Celebration';
import { CountdownStrip } from './CountdownStrip';
import { Heading } from './Heading';

const FULL = 300;
const CATCH = 90; // pulled this far, it opens the rest of the way on its own

function Rod() {
  return (
    <svg viewBox="0 0 320 22" className="relative z-10 block w-full drop-shadow-md" aria-hidden="true">
      <rect x="14" y="5" width="292" height="12" rx="6" fill="url(#gold-rod)" />
      <circle cx="11" cy="11" r="10" fill="url(#gold-rod)" />
      <circle cx="309" cy="11" r="10" fill="url(#gold-rod)" />
    </svg>
  );
}

/** A rolled scroll. Pull the tassel (or tap it) to unroll the wedding date. */
export function DateReveal() {
  const event = formatEventDate(mainEvent.dateTime, wedding.timeZone);
  const height = useMotionValue(0);
  const contentOpacity = useTransform(height, [60, FULL * 0.8], [0, 1]);
  const [revealed, setRevealed] = useState(false);
  const [burst, setBurst] = useState(0);
  const startHeight = useRef(0);
  const panned = useRef(false);

  if (!event) return null;

  const finish = () => {
    if (revealed) return;
    void animate(height, FULL, { type: 'spring', stiffness: 120, damping: 17 });
    setRevealed(true);
    setBurst((b) => b + 1);
  };

  return (
    <section className="px-6 py-16 sm:px-12" aria-labelledby="date-heading">
      <Poppers burst={burst} />
      <div className="mx-auto max-w-md">
        <Heading id="date-heading" title="Save the date">
          {revealed ? 'Insha Allah, we will see you there.' : 'Pull the tassel down to see the day.'}
        </Heading>

        <div className="mx-auto mt-8 w-[19rem] max-w-full">
          <Rod />
          <motion.div
            style={{ height }}
            className="relative mx-auto -my-1.5 w-[86%] overflow-hidden bg-white/90 shadow-inner"
            aria-hidden={!revealed}
          >
            <motion.div
              style={{ opacity: contentOpacity, height: FULL }}
              className="absolute inset-x-0 bottom-0 flex flex-col items-center justify-center text-center"
            >
              <span className="absolute inset-x-3 inset-y-5 border border-gold/45" />
              <p className="font-display text-xl text-ink">{event.weekday}</p>
              <p className="font-display text-[6.5rem] font-light leading-none text-wine">{event.day}</p>
              <p className="mt-1 font-display text-2xl italic text-wine">{event.month}</p>
              <p className="mt-1 text-sm font-semibold text-gold-text">{event.year}</p>
            </motion.div>
          </motion.div>
          <Rod />

          <motion.button
            type="button"
            className="relative mx-auto -mt-1 block h-28 w-24 cursor-grab touch-none select-none active:cursor-grabbing"
            aria-label={revealed ? `The wedding is on ${event.weekday}, ${event.date}` : 'Reveal the wedding date'}
            onPointerDown={() => {
              panned.current = false;
            }}
            onPanStart={() => {
              panned.current = true;
              if (revealed) return;
              height.stop();
              startHeight.current = height.get();
            }}
            onPan={(_, info) => {
              if (!revealed) height.set(Math.max(0, Math.min(FULL, startHeight.current + info.offset.y)));
            }}
            onPanEnd={() => {
              if (revealed) return;
              if (height.get() > CATCH) finish();
              else void animate(height, 0, { type: 'spring', stiffness: 200, damping: 22 });
            }}
            onClick={() => {
              if (!panned.current) finish();
              panned.current = false;
            }}
          >
            <svg viewBox="0 0 60 100" className={`mx-auto h-full ${revealed ? '' : 'nudge'}`} aria-hidden="true">
              <path d="M30 0V30" stroke="var(--c-gold)" strokeWidth="2" />
              <circle cx="30" cy="34" r="7" fill="var(--c-wine)" />
              <rect x="23" y="41" width="14" height="6" rx="2" fill="#C79D6C" />
              {[-9, -6, -3, 0, 3, 6, 9].map((x) => (
                <path
                  key={x}
                  d={`M${30 + x * 0.6} 47Q${30 + x} 66 ${30 + x * 1.25} ${88 - Math.abs(x) * 0.5}`}
                  stroke="var(--c-wine)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  fill="none"
                />
              ))}
            </svg>
          </motion.button>
        </div>

        <AnimatePresence>
          {revealed && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.5, ease }}>
              <CountdownStrip />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
