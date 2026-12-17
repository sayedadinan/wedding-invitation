import { useEffect, useState } from 'react';

export interface Scene {
  id: string;
  /** How long the scene stays on screen before moving on, in ms. */
  hold: number;
}

const GLIDE_MS = 2000; // moving from one scene to the next
const READ_SPEED = 45; // px per second when a scene is taller than the screen

const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const topOf = (el: HTMLElement) => el.getBoundingClientRect().top + window.scrollY;

/**
 * Plays the page like a film: holds each scene, then glides to the next, and stops at the last one.
 * Any touch, scroll or key press pauses it, so it never moves the page while a guest is using it.
 */
export function useAutoplay(scenes: Scene[]) {
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    let stopped = false;

    // Time only counts while the page is visible (frames stop in a hidden tab, and long gaps are ignored).
    const run = (ms: number, step?: (t: number) => void) =>
      new Promise<void>((resolve) => {
        let spent = 0;
        let last = performance.now();
        const tick = (now: number) => {
          if (stopped) return;
          spent += Math.min(Math.max(now - last, 0), 100);
          last = now;
          step?.(Math.min(spent / ms, 1));
          if (spent >= ms) resolve();
          else frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      });

    const glide = (to: number, ms: number, ease = easeInOut) => {
      const from = window.scrollY;
      return run(ms, (t) => window.scrollTo({ top: from + (to - from) * ease(t), behavior: 'instant' }));
    };

    const play = async () => {
      const els = scenes.map((s) => document.getElementById(s.id));
      const middle = window.scrollY + window.innerHeight / 2;
      let i = Math.max(0, els.filter((el) => el && topOf(el) <= middle).length - 1); // the scene on screen now

      for (; i < scenes.length - 1; i++) {
        const el = els[i];
        const next = els[i + 1];
        if (!el || !next) break;
        // A scene taller than the screen is read slowly from top to bottom.
        const end = topOf(el) + el.offsetHeight - window.innerHeight;
        const left = end - window.scrollY;
        if (left > 40) {
          await run(scenes[i].hold / 2);
          await glide(end, Math.max(2500, (left / READ_SPEED) * 1000), (t) => t);
          await run(scenes[i].hold / 2);
        } else {
          await run(scenes[i].hold);
        }
        await glide(topOf(next), GLIDE_MS);
      }
      if (!stopped) setPlaying(false);
    };
    void play();

    const pause = (event: Event) => {
      // The play / pause and music buttons look after themselves.
      if ((event.target as Element | null)?.closest?.('[data-autoplay], [data-music]')) return;
      setPlaying(false);
    };
    const events = ['pointerdown', 'touchstart', 'wheel', 'keydown'] as const;
    events.forEach((e) => window.addEventListener(e, pause, { passive: true }));

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      events.forEach((e) => window.removeEventListener(e, pause));
    };
  }, [playing, scenes]);

  return { playing, toggle: () => setPlaying((p) => !p) };
}
