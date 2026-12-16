import { ArrowUp } from 'lucide-react';
import { wedding } from '../config/wedding';
import { FloralSpray } from './LineFlora';
import { Reveal } from './Reveal';

export function Closing() {
  const { invitation, couple } = wedding;
  return (
    <footer className="relative z-10 overflow-hidden px-6 pb-48 pt-16 text-center sm:px-12">
      <FloralSpray className="absolute -bottom-6 -left-6 w-40 -scale-y-100 sm:w-64" />
      <FloralSpray className="absolute -bottom-6 -right-6 w-40 rotate-180 sm:w-64" />
      <Reveal className="relative mx-auto max-w-md">
        <p className="font-display text-xl italic leading-relaxed text-ink">{invitation.closing}</p>
        <p className="caps mt-10 text-[0.7rem] text-gold-text">{invitation.signOff}</p>
        <p className="mt-2 font-display text-xl text-ink">{invitation.signOffNames}</p>
        <p className="names mt-8 text-[3.2rem] leading-none text-wine">
          <span className="block">{couple.bride}</span>
          <span className="block">&amp; {couple.groom}</span>
        </p>
        <a
          href="#top"
          className="caps mt-12 inline-flex min-h-11 items-center gap-1.5 text-[0.7rem] text-muted underline-offset-4 hover:text-wine hover:underline"
        >
          <ArrowUp size={14} strokeWidth={1.25} aria-hidden="true" /> Back to top
        </a>
      </Reveal>
    </footer>
  );
}
