import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const COLORS = ['#E9B4C0', '#F3CDD5', '#D98FA0', '#F8E1E5'];

/** Petals drifting down behind the content. Stops while the tab is hidden and for reduced motion. */
export function Petals({ count = 22 }: { count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || reduce) return;

    let width = 0;
    let height = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const petals = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 6 + Math.random() * 9,
      speed: 16 + Math.random() * 26,
      sway: 14 + Math.random() * 26,
      phase: Math.random() * 6.28,
      spin: (Math.random() - 0.5) * 1.4,
      color: COLORS[i % COLORS.length],
      alpha: 0.45 + Math.random() * 0.45,
    }));

    let frame = 0;
    let last = performance.now();
    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = now / 1000;
      ctx.clearRect(0, 0, width, height);
      for (const p of petals) {
        p.y += p.speed * dt;
        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        ctx.save();
        ctx.translate(p.x + Math.sin(t * 0.7 + p.phase) * p.sway, p.y);
        ctx.rotate(p.phase + t * p.spin);
        ctx.scale(1, 0.55 + 0.45 * Math.sin(t * 1.3 + p.phase)); // tumbles as it falls
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, p.size);
        ctx.bezierCurveTo(-p.size, p.size * 0.3, -p.size * 0.7, -p.size, 0, -p.size * 0.75);
        ctx.bezierCurveTo(p.size * 0.7, -p.size, p.size, p.size * 0.3, 0, p.size);
        ctx.fill();
        ctx.restore();
      }
      frame = requestAnimationFrame(draw);
    };
    const start = () => {
      cancelAnimationFrame(frame);
      last = performance.now();
      if (!document.hidden) frame = requestAnimationFrame(draw);
    };
    start();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', start);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', start);
    };
  }, [count, reduce]);

  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-0 size-full" aria-hidden="true" />;
}
