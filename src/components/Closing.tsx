import { ArrowUp } from 'lucide-react';
import { wedding } from '../config/wedding';
import { FloralCorner } from './Flora';
import { Reveal } from './Reveal';

export function Closing() {
  const { invitation, couple } = wedding;
  return (
    <footer className="relative z-10 overflow-hidden px-6 pb-44 pt-12 text-center sm:px-12">
      <FloralCorner className="absolute -bottom-5 -left-5 w-36 -scale-y-100 sm:w-64" />
      <FloralCorner className="absolute -bottom-5 -right-5 w-36 rotate-180 sm:w-64" />
      <Reveal className="mx-auto max-w-md">
        <p className="font-display text-xl italic leading-relaxed text-muted">{invitation.closing}</p>
        <p className="mt-8 text-sm text-muted">{invitation.signOff}</p>
        <p className="mt-1 font-display text-xl text-ink">{invitation.signOffNames}</p>
        <p className="names mt-6 text-[3.4rem] leading-none text-wine">
          <span className="block">{couple.bride}</span>
          <span className="block">&amp; {couple.groom}</span>
        </p>
        <a
          href="#top"
          className="mt-10 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-muted underline-offset-4 hover:text-wine hover:underline"
        >
          <ArrowUp size={15} aria-hidden="true" /> Back to top
        </a>
      </Reveal>
    </footer>
  );
}
