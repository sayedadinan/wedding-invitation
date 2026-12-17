import { useEffect, useState } from 'react';

export interface Scene {
  id: string;
  /** How long the scene stays on screen before moving on, in ms. */
  hold: number;
}

const GLIDE_MS = 850; // moving from one scene to the next
const READ_SPEED = 110; // px per second when a scene is taller than the screen

const RESUME_MS = 5000; // quiet time after a touch or scroll before it carries on

/** 'waiting' = paused by a touch or scroll, carries on by itself; 'off' = stopped until play is pressed. */
type Mode = 'playing' | 'waiting' | 'off';

const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const topOf = (el: HTMLElement) => el.getBoundingClientRect().top + window.scrollY;

/**
 * Plays the page like a film: holds each scene, then glides to the next, and stops at the last one.
 * A touch or scroll pauses it for a moment, then it carries on by itself. Using a button, link or the
 * form (or the keyboard) stops it until the guest presses play, so it never moves the page under them.
 */
export function useAutoplay(scenes: Scene[]) {
  const [mode, setMode] = useState<Mode>(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'off' : 'playing',
  );

  useEffect(() => {
    if (mode !== 'playing') return;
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
          await glide(end, Math.max(1200, (left / READ_SPEED) * 1000), (t) => t);
          await run(scenes[i].hold / 2);
        } else {
          await run(scenes[i].hold);
        }
        await glide(topOf(next), GLIDE_MS);
      }
      if (!stopped) setMode('off');
    };
    void play();


    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
    };
  }, [mode, scenes]);

  // Give way to the guest, then carry on once they have been still for a while.
  useEffect(() => {
    if (mode === 'off') return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const wait = () => {
      clearTimeout(timer);
      timer = setTimeout(() => setMode('playing'), RESUME_MS);
    };
    if (mode === 'waiting') wait();

    const onInput = (event: Event) => {
      const target = event.target as Element | null;
      // The play / pause and music buttons look after themselves.
      if (target?.closest?.('[data-autoplay], [data-music]')) return;
      const using = target?.closest?.('a, button, input, label') && !target.closest('[data-scene-nav]');
      if (event.type === 'keydown' || using) setMode('off');
      else if (mode === 'playing') setMode('waiting');
      else wait();
    };
    const events = ['pointerdown', 'touchstart', 'touchmove', 'touchend', 'wheel', 'keydown'] as const;
    events.forEach((e) => window.addEventListener(e, onInput, { passive: true }));
    // Momentum scrolling after a swipe also counts as the guest moving the page.
    if (mode === 'waiting') window.addEventListener('scroll', wait, { passive: true });

    return () => {
      clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, onInput));
      window.removeEventListener('scroll', wait);
    };
  }, [mode]);

  return { playing: mode === 'playing', toggle: () => setMode((m) => (m === 'playing' ? 'off' : 'playing')) };
}
