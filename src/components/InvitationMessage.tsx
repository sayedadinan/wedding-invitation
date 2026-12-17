import { wedding } from '../config/wedding';
import { Blossom, Divider } from './LineFlora';
import { Reveal } from './Reveal';

/** The wording of the printed card, set like the reference: script for names, italic serif, spaced capitals. */
export function InvitationMessage() {
  const { invitation, couple } = wedding;

  return (
    <section id="invitation" className="flex min-h-svh flex-col justify-center px-6 py-20 sm:px-12" aria-label="The invitation">
      <div className="mx-auto max-w-lg text-center">
        <Reveal>
          <p className="caps text-xl text-wine">{invitation.host}</p>
          <p className="mt-2 font-display text-base italic text-ink">{invitation.hostDetail}</p>
          <p className="mt-1 font-display text-base italic text-muted">{invitation.hostAddress}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-10 max-w-sm font-display text-[1.35rem] italic leading-relaxed text-ink">{invitation.line}</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <p className="names whitespace-nowrap text-[clamp(2.7rem,13vw,3.8rem)] leading-none text-wine">{couple.bride}</p>
          <p className="caps my-3 text-xs text-gold-text">with</p>
          <p className="names whitespace-nowrap text-[clamp(2.7rem,13vw,3.8rem)] leading-none text-wine">{couple.groom}</p>
          <p className="mt-5 font-display text-base text-ink">
            {/* On narrow screens, break only before the "&" so each name stays whole. */}
            {invitation.groomParents.split(/ (?=&)/).map((part, i) => (
              <span key={part}>
                {i > 0 && ' '}
                <span className="inline-block">{part}</span>
              </span>
            ))}
          </p>
          <p className="mt-1 font-display text-base italic text-muted">{invitation.groomAddress}</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <p className="names text-[2.4rem] leading-none text-wine">{invitation.inshaAllah}</p>
          <Divider className="mt-8" />
          <figure className="mt-8">
            <blockquote className="font-display text-xl italic leading-relaxed text-ink">“{invitation.verse}”</blockquote>
            <figcaption className="caps mt-3 text-[0.65rem] text-gold-text">{invitation.verseReference}</figcaption>
          </figure>
          <Blossom className="mx-auto mt-10 w-10 opacity-80" />
        </Reveal>
      </div>
    </section>
  );
}
