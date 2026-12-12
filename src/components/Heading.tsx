import { Flourish } from './Flora';
import { Reveal } from './Reveal';

/** Centred section title with a small floral divider. */
export function Heading({ id, title, children }: { id: string; title: string; children?: React.ReactNode }) {
  return (
    <Reveal className="text-center">
      <h2 id={id} className="text-balance font-display text-[2.1rem] font-light leading-tight text-wine sm:text-5xl">
        {title}
      </h2>
      <Flourish className="mt-3" />
      {children && <p className="mx-auto mt-3 max-w-sm text-muted">{children}</p>}
    </Reveal>
  );
}
