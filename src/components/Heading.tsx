import { Divider } from './LineFlora';
import { Reveal } from './Reveal';

/** Centred section title in script, with a small line-flower divider. */
export function Heading({ id, title, children }: { id: string; title: string; children?: React.ReactNode }) {
  return (
    <Reveal className="text-center">
      <h2 id={id} className="names text-balance text-[clamp(2.6rem,11vw,3.4rem)] leading-[1.05] text-wine">
        {title}
      </h2>
      <Divider className="mt-3" />
      {children && <p className="mx-auto mt-3 max-w-sm font-display text-lg italic text-muted">{children}</p>}
    </Reveal>
  );
}
