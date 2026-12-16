import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarPlus, Check, Copy, Navigation, Phone } from 'lucide-react';
import { mainEvent } from '../config/wedding';
import { googleCalendarUrl, ICS_PATH } from '../lib/calendar';
import { mapsLink, phoneLinks } from '../lib/links';
import { ease } from '../lib/motion';
import { Heading } from './Heading';
import { Reveal } from './Reveal';
import { Blossom } from './LineFlora';

const secondaryBtn =
  'inline-flex min-h-12 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-wine/40 px-3 text-[0.8rem] font-semibold text-wine transition-colors hover:bg-wine/5';

export function Venue() {
  const phones = phoneLinks();
  const google = googleCalendarUrl(mainEvent);
  const [open, setOpen] = useState<'calendar' | 'call' | null>(null);
  const [copied, setCopied] = useState(false);

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(`${mainEvent.venueName}, ${mainEvent.address}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the address is still on screen to select by hand.
    }
  }

  return (
    <section id="venue" className="flex min-h-svh flex-col justify-center px-6 py-20 sm:px-12" aria-labelledby="venue-heading">
      <div className="mx-auto w-full max-w-xl">
        <Heading id="venue-heading" title="How to reach us" />

        <Reveal className="panel mt-10 rounded-2xl p-5 text-center sm:p-7">
          <Blossom className="mx-auto w-12 opacity-80" />
          <h3 className="caps mt-5 text-lg leading-snug text-wine">{mainEvent.venueName}</h3>
          <address className="mt-2 font-display text-lg italic leading-relaxed text-muted">{mainEvent.address}</address>
          <button type="button" onClick={copyAddress} className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-wine">
            {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            <span aria-live="polite">{copied ? 'Address copied' : 'Copy address'}</span>
          </button>

          <a
            href={mapsLink(mainEvent)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-wine px-6 text-lg font-semibold text-paper transition-colors hover:bg-wine-deep"
          >
            <Navigation size={18} aria-hidden="true" />
            Get directions
          </a>

          <div className="mt-3 grid grid-cols-2 gap-3">
            <button
              type="button"
              className={secondaryBtn}
              aria-expanded={open === 'calendar'}
              aria-controls="calendar-options"
              onClick={() => setOpen((o) => (o === 'calendar' ? null : 'calendar'))}
            >
              <CalendarPlus size={17} aria-hidden="true" />
              Add to calendar
            </button>
            <button
              type="button"
              className={secondaryBtn}
              aria-expanded={open === 'call'}
              aria-controls="call-options"
              onClick={() => setOpen((o) => (o === 'call' ? null : 'call'))}
            >
              <Phone size={17} aria-hidden="true" />
              Call for details
            </button>
          </div>

          <AnimatePresence initial={false}>
            {open === 'call' && (
              <motion.div
                key="call"
                id="call-options"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease }}
                className="overflow-hidden"
              >
                <div className="mt-3 grid gap-2 rounded-2xl bg-paper-deep/70 p-3">
                  {phones.map(({ name, phone, href }) => (
                    <a key={href} href={href} className={secondaryBtn}>
                      <Phone size={15} aria-hidden="true" />
                      {phone} {name && <span className="font-normal text-muted">· {name}</span>}
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
            {open === 'calendar' && (
              <motion.div
                key="calendar"
                id="calendar-options"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease }}
                className="overflow-hidden"
              >
                <div className="mt-3 grid gap-2 rounded-2xl bg-paper-deep/70 p-3">
                  {google && (
                    <a href={google} target="_blank" rel="noopener noreferrer" className={secondaryBtn}>
                      Google Calendar <span className="font-normal text-muted">· Android</span>
                    </a>
                  )}
                  <a href={ICS_PATH} className={secondaryBtn}>
                    Apple / Outlook <span className="font-normal text-muted">· iPhone</span>
                  </a>
                  <p className="px-1 pt-1 text-xs leading-relaxed text-muted">
                    {google
                      ? 'Google adds the Nikah. The Apple / Outlook file adds every event, with a reminder the day before.'
                      : 'Adds every event, with a reminder the day before.'}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
