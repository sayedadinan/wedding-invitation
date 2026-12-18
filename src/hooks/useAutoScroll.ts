import { useEffect } from 'react';

const SPEED = 140; // px per second
const START_MS = 900; // a moment for the names to start writing themselves
const RAMP_S = 1.2; // time to reach full speed, so it never starts with a jerk
const RESUME_MS = 1500; // after a touch or scroll
const RESUME_CONTROL_MS = 6000; // after using a button or link, e.g. to read a phone number

/**
 * Scrolls the page by itself in one continuous movement, down to the element with this id (the reply form).
 * A touch or scroll only interrupts it for a moment. Once the guest has reached the form it is finished,
 * so it never pulls them away while they are replying or looking back.
 */
export function useAutoScroll(targetId: string) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    let last = performance.now();
    let resumeAt = last + START_MS;
    let held = false; // a finger is on the screen
    let speed = 0;
    let y = window.scrollY; // kept here because the browser may round its own value

    const wait = (ms: number) => {
      resumeAt = Math.max(resumeAt, performance.now() + ms);
    };

    const tick = (now: number) => {
      const dt = Math.min(Math.max(now - last, 0), 100) / 1000;
      last = now;
      const left = document.getElementById(targetId)?.getBoundingClientRect().top ?? 0;
      if (left <= 1) return; // arrived
      frame = requestAnimationFrame(tick);

      if (held || now < resumeAt) {
        speed = 0;
        y = window.scrollY;
        return;
      }
      // Build up to full speed, then settle gently onto the form.
      speed = Math.min(speed + (SPEED / RAMP_S) * dt, SPEED, Math.max(left * 3, 40));
      y += Math.min(speed * dt, left);
      window.scrollTo({ top: y, behavior: 'instant' });
    };
    frame = requestAnimationFrame(tick);

    const onInput = (event: Event) => {
      if (event.type === 'touchstart') held = true;
      if (event.type === 'touchend' || event.type === 'touchcancel') held = (event as TouchEvent).touches.length > 0;
      const target = event.target as Element | null;
      if (target?.closest?.('[data-music]')) return;
      const control = target?.closest?.('a, button') && !target.closest('[data-scene-nav]');
      wait(control || event.type === 'keydown' ? RESUME_CONTROL_MS : RESUME_MS);
    };
    // Momentum after a swipe, or the glide of the "next" button, also has to finish first.
    const onScroll = () => {
      if (performance.now() < resumeAt) wait(RESUME_MS / 3);
    };
    const events = ['pointerdown', 'touchstart', 'touchend', 'touchcancel', 'wheel', 'keydown'] as const;
    events.forEach((e) => window.addEventListener(e, onInput, { passive: true }));
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      events.forEach((e) => window.removeEventListener(e, onInput));
      window.removeEventListener('scroll', onScroll);
    };
  }, [targetId]);
}
