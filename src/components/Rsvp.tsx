import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, Check, CircleHelp, Loader2, Pencil, X } from 'lucide-react';
import { wedding } from '../config/wedding';
import { ease } from '../lib/motion';
import { RsvpError, submitRsvp, type RsvpStatus } from '../lib/rsvp';
import { CountdownStrip } from './CountdownStrip';
import { Heading } from './Heading';
import { Stepper } from './Stepper';

const MAX_NAME = 60;

const STATUS_OPTIONS: { value: RsvpStatus; label: string; icon: typeof Check }[] = [
  { value: 'attending', label: 'Attending', icon: Check },
  { value: 'declined', label: 'Unable to attend', icon: X },
  { value: 'maybe', label: 'Not sure yet', icon: CircleHelp },
];

const STATUS_LABEL: Record<RsvpStatus, string> = {
  attending: 'Attending',
  declined: 'Unable to attend',
  maybe: 'Not sure yet',
};

const panel = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.35, ease },
};

const primaryBtn =
  'flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-wine px-6 text-lg font-semibold text-paper transition-colors hover:bg-wine-deep disabled:cursor-not-allowed disabled:opacity-45';
const ghostBtn =
  'flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-wine/40 px-6 text-sm font-semibold text-wine transition-colors hover:bg-wine/5';

const people = (n: number) => `${n} ${n === 1 ? 'person' : 'people'}`;

export function Rsvp({ guestName }: { guestName: string | null }) {
  const { maxAttendees } = wedding.rsvp;
  const max = Math.max(1, Math.floor(maxAttendees));

  const [view, setView] = useState<'form' | 'review' | 'done'>('form');
  const [name, setName] = useState(guestName ?? '');
  const [status, setStatus] = useState<RsvpStatus | null>(null);
  const [count, setCount] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inFlight = useRef(false);

  const attending = status === 'attending';
  const canReview = status !== null && (!attending || (count >= 1 && count <= max));
  const cleanName = name.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, MAX_NAME);

  async function send() {
    if (inFlight.current || !status) return; // guard against double taps
    inFlight.current = true;
    setSubmitting(true);
    setError(null);
    try {
      await submitRsvp({
        status,
        count: attending ? count : 0,
        guestName: cleanName || null,
      });
      setView('done');
    } catch (err) {
      setError(err instanceof RsvpError ? err.message : 'Something went wrong. Please try again.');
    } finally {
      inFlight.current = false;
      setSubmitting(false);
    }
  }

  const summary = (
    <dl className="divide-y divide-line text-left">
      <SummaryRow term="Name" detail={cleanName || 'Not given'} />
      <SummaryRow term="Attendance" detail={status ? STATUS_LABEL[status] : '—'} />
      {attending && (
        <SummaryRow term="Number attending" detail={people(count)} />
      )}
    </dl>
  );

  return (
    <section id="rsvp" className="flex min-h-svh flex-col justify-center px-6 py-20 sm:px-12" aria-labelledby="rsvp-heading">
      <div className="mx-auto w-full max-w-xl">
        <Heading id="rsvp-heading" title="Coming to celebrate with us?" />

        <div className="panel mt-10 rounded-2xl p-5 sm:p-7" aria-live="polite">
          <AnimatePresence mode="wait">
            {view === 'form' && (
              <motion.form
                key="form"
                {...panel}
                onSubmit={(e) => {
                  e.preventDefault();
                  if (canReview) setView('review');
                }}
                noValidate
              >
                <label htmlFor="rsvp-name" className="text-sm font-semibold text-ink">
                  Your name <span className="font-normal text-muted">(optional)</span>
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  autoComplete="name"
                  maxLength={MAX_NAME}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-2 min-h-12 w-full rounded-xl border border-line bg-paper-deep/60 px-4 text-base text-ink placeholder:text-muted/60 focus:border-wine"
                  placeholder="So the family knows who replied"
                />

                <fieldset className="mt-7">
                  <legend className="text-sm font-semibold text-ink">Will you attend?</legend>
                  <div className="mt-3 grid gap-2.5">
                    {STATUS_OPTIONS.map(({ value, label, icon: Icon }) => {
                      const selected = status === value;
                      return (
                        <label
                          key={value}
                          className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border px-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-wine ${
                            selected ? 'border-wine bg-wine text-paper' : 'border-line bg-paper-deep/40 text-ink hover:border-wine/40'
                          }`}
                        >
                          <input
                            type="radio"
                            name="attendance"
                            value={value}
                            checked={selected}
                            onChange={() => setStatus(value)}
                            className="sr-only"
                          />
                          <span
                            className={`flex size-8 items-center justify-center rounded-full ${
                              selected ? 'bg-paper/15' : 'bg-wine/5 text-wine'
                            }`}
                            aria-hidden="true"
                          >
                            <Icon size={17} />
                          </span>
                          <span className="font-semibold">{label}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <AnimatePresence initial={false}>
                  {attending && (
                    <motion.div
                      key="attending-details"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease }}
                      className="overflow-hidden"
                    >
                      <div className="mt-8 border-t border-line pt-7">
                        <p className="text-sm font-semibold text-ink">How many people are coming, including you?</p>
                        <div className="mt-3 flex items-center justify-between gap-3">
                          <Stepper label="People attending" value={count} min={1} max={max} onChange={setCount} />
                          <span className="text-xs text-muted">Up to {max}</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button type="submit" disabled={!canReview} className={`${primaryBtn} mt-8`}>
                  Review my response
                </button>
                {status === null && <p className="mt-2 text-center text-xs text-muted">Choose an option above to continue.</p>}
              </motion.form>
            )}

            {view === 'review' && (
              <motion.div key="review" {...panel}>
                <p className="caps text-sm text-gold-text">Please check</p>
                <div className="mt-3">{summary}</div>

                {error && (
                  <p className="mt-5 flex gap-2 rounded-xl bg-wine/10 px-4 py-3 text-sm text-wine" role="alert">
                    <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                    {error}
                  </p>
                )}

                <button type="button" onClick={send} disabled={submitting} className={`${primaryBtn} mt-7`}>
                  {submitting ? (
                    <>
                      <Loader2 size={18} className="animate-spin" aria-hidden="true" /> Sending…
                    </>
                  ) : error ? (
                    'Try again'
                  ) : (
                    'Send response'
                  )}
                </button>
                <button type="button" onClick={() => setView('form')} disabled={submitting} className={`${ghostBtn} mt-3`}>
                  <Pencil size={15} aria-hidden="true" /> Edit
                </button>
              </motion.div>
            )}

            {view === 'done' && status && (
              <motion.div key="done" {...panel} className="text-center">
                <span className="mx-auto flex size-14 items-center justify-center rounded-full border border-wine/60 text-wine">
                  <Check size={24} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <p className="names mt-5 text-[2.6rem] leading-tight text-wine">
                  {status === 'attending' ? 'Alhamdulillah! See you there.' : 'Thank you for letting us know.'}
                </p>
                <p className="mt-2 font-display text-lg italic text-muted">
                  {status === 'attending' && wedding.invitation.closing}
                  {status === 'declined' && 'You will be in our thoughts and duas.'}
                  {status === 'maybe' && 'Please update your response when you know.'}
                </p>
                {status !== 'declined' && (
                  <div className="mt-6">
                    <CountdownStrip />
                  </div>
                )}
                <div className="mt-6 rounded-2xl bg-paper-deep/60 px-4 py-2">{summary}</div>
                <button type="button" onClick={() => setView('form')} className={`${ghostBtn} mt-6`}>
                  <Pencil size={15} aria-hidden="true" /> Change my response
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <p className="mx-auto mt-6 max-w-sm text-center font-display text-sm italic leading-relaxed text-muted">
          Your name and attendance are recorded only to help the family plan the wedding. They are not
          shown to other guests.
        </p>
      </div>
    </section>
  );
}

function SummaryRow({ term, detail }: { term: string; detail: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 py-3">
      <dt className="text-sm text-muted">{term}</dt>
      <dd className="text-right font-semibold text-ink">{detail}</dd>
    </div>
  );
}
