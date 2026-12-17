import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useAutoScroll } from '../hooks/useAutoScroll';
import { Seed } from './LineFlora';

/** The invitation's scenes, in order. Each id is a section on the page. */
const SCENES = [
  { id: 'names', label: 'The couple' },
  { id: 'invitation', label: 'The invitation' },
  { id: 'date', label: 'Save the date' },
  { id: 'celebration', label: 'The celebration' },
  { id: 'venue', label: 'How to reach us' },
  { id: 'rsvp', label: 'Reply' },
];

/**
 * Leads the guest through the invitation scene by scene, like the reference video. The page
 * scrolls by itself down to the reply form, with
 * a "next" button at the bottom and small dots at the side that show where they are.
 */
export function Flow() {
  const [active, setActive] = useState(0);
  useAutoScroll('rsvp');

  useEffect(() => {
    const els = SCENES.map((s) => document.getElementById(s.id));
    // A scene is "current" when it crosses the middle of the screen.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const i = els.indexOf(e.target as HTMLElement);
          if (e.isIntersecting && i >= 0) setActive(i);
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const go = (i: number) => document.getElementById(SCENES[i].id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  const next = SCENES[active + 1];

  return (
    <>
      <nav data-scene-nav aria-label="Parts of the invitation" className="fixed right-2 top-1/2 z-30 -translate-y-1/2 sm:right-5">
        <ol className="flex flex-col items-center gap-1">
          {SCENES.map((s, i) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-label={s.label}
                aria-current={i === active ? 'step' : undefined}
                className="flex size-6 items-center justify-center"
              >
                <span
                  className={`block w-1.5 rounded-full transition-all duration-500 ${
                    i === active ? 'h-5 bg-wine' : 'h-1.5 bg-wine/35'
                  }`}
                />
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <AnimatePresence>
        {next && (
          <motion.button
            key="next"
            type="button"
            data-scene-nav
            onClick={() => go(active + 1)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-30 flex min-h-11 -translate-x-1/2 flex-col items-center rounded-full border border-wine/20 bg-paper/90 px-5 py-1.5 text-gold-text shadow-lg shadow-ink/10 backdrop-blur-sm"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={next.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="caps whitespace-nowrap text-[0.62rem]"
              >
                {next.label}
              </motion.span>
            </AnimatePresence>
            <ChevronDown size={18} strokeWidth={1.25} className="float-down" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

/** Falling petals: where each starts (left), its size, fall time and head start. Few and small, so phones stay smooth. */
const PETALS = [
  { left: '8%', size: 13, fall: 11, start: -2 },
  { left: '27%', size: 10, fall: 14, start: -9 },
  { left: '48%', size: 12, fall: 12, start: -5 },
  { left: '69%', size: 10, fall: 15, start: -12 },
  { left: '88%', size: 14, fall: 10, start: -7 },
];

/** Two little seed heads drifting across the screen, as in the reference, among pink petals. Decoration only. */
export function Drifters() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[45] overflow-hidden" aria-hidden="true">
      <div className="drift">
        <Seed className="w-6 opacity-80" />
      </div>
      <div className="drift drift-b">
        <Seed className="w-5 opacity-70" />
      </div>
      {PETALS.map((p) => (
        <span
          key={p.left}
          className="petal"
          style={{ left: p.left, width: p.size, height: p.size, animationDuration: `${p.fall}s`, animationDelay: `${p.start}s` }}
        />
      ))}
    </div>
  );
}
