import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { wedding } from '../config/wedding';
import { ease } from '../lib/motion';
import { FloralCorner, FloralCrown, Flourish, Lantern } from './Flora';

/** The same pointed arch, stepped in by `n`, so sheets of paper can be stacked inside each other. */
const arch = (n: number) =>
  `M${n} ${600 - n}V${192 + n / 2}C${n} ${110 + n} ${92 + n / 2} ${92 + n} 180 ${10 + n * 1.4} ${268 - n / 2} ${92 + n} ${360 - n} ${110 + n} ${360 - n} ${192 + n / 2}V${600 - n}Z`;

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

/** A name that appears as if it were being written, left to right. */
function WrittenName({ children, delay }: { children: string; delay: number }) {
  return (
    <motion.span
      className="names block whitespace-nowrap text-[clamp(2.7rem,13.6vw,4.1rem)] leading-[1] text-wine"
      initial={{ clipPath: 'inset(-20% 100% -20% -5%)' }}
      animate={{ clipPath: 'inset(-20% -5% -20% -5%)' }}
      transition={{ duration: 1.3, delay, ease: 'easeInOut' }}
    >
      {children}
    </motion.span>
  );
}

/** The couple's names inside a layered paper arch, crowned with flowers, between two lanterns. */
export function Hero() {
  const { couple, invitation } = wedding;

  return (
    <section className="relative flex min-h-svh items-center justify-center overflow-hidden px-4 py-8" aria-labelledby="hero-heading">
      {[
        { key: 'left', place: 'left-[3%] sm:left-[12%]', cord: 78 },
        { key: 'right', place: 'right-[3%] sm:right-[12%]', cord: 40 },
      ].map(({ key, place, cord }) => (
        <motion.div
          key={key}
          className={`absolute top-0 w-14 sm:w-24 ${place}`}
          initial={{ y: '-110%' }}
          animate={{ y: 0 }}
          transition={{ duration: 1.6, delay: 0.5, ease }}
        >
          <Lantern cord={cord} />
        </motion.div>
      ))}
      <div className="relative flex aspect-[360/600] w-full max-w-[27rem] flex-col items-center justify-center text-center">
        {/* Three sheets of paper, each lifted a little off the one behind it */}
        <motion.svg
          viewBox="0 0 360 600"
          preserveAspectRatio="none"
          className="absolute inset-0 size-full overflow-visible"
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease }}
        >
          {[
            { inset: 0, fill: '#F2D2D9' },
            { inset: 9, fill: '#FAE9EC' },
            { inset: 18, fill: '#FFFDFC' },
          ].map(({ inset, fill }) => (
            <g key={inset}>
              {[12, 8, 4.5].map((w) => (
                <path key={w} d={arch(inset)} transform="translate(0 2)" fill="none" stroke="#571527" strokeOpacity=".045" strokeWidth={w} />
              ))}
              <path d={arch(inset)} fill={fill} />
            </g>
          ))}
          {[
            { inset: 9, width: 2.2, delay: 0.2 },
            { inset: 24, width: 1, delay: 0.5 },
          ].map(({ inset, width, delay }) => (
            <motion.path
              key={inset}
              d={arch(inset)}
              fill="none"
              stroke="url(#gold-foil)"
              strokeWidth={width}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay, ease: 'easeInOut' }}
            />
          ))}
        </motion.svg>

        {[
          { key: 'left', place: '-left-5 sm:-left-14', flip: '-scale-y-100', delay: 0.6 },
          { key: 'right', place: '-right-5 sm:-right-14', flip: 'rotate-180', delay: 0.8 },
        ].map(({ key, place, flip, delay }) => (
          <motion.div
            key={key}
            className={`absolute -bottom-5 w-32 sm:w-48 ${place}`}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay, ease }}
          >
            <FloralCorner className={flip} />
          </motion.div>
        ))}
        <motion.div
          className="absolute left-1/2 top-0 -ml-[34%] w-[68%] -translate-y-[18%]"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.4, ease }}
        >
          <FloralCrown />
        </motion.div>

        <div className="relative w-full px-6 pt-[17%]">
          <motion.p
            {...fade(0.6)}
            lang="ar"
            dir="rtl"
            role="img"
            aria-label={invitation.bismillahTransliteration}
            className="whitespace-nowrap font-arabic text-[clamp(1rem,5vw,1.35rem)] leading-[2] text-gold-text"
          >
            {invitation.bismillah}
          </motion.p>
          <motion.p {...fade(0.8)} className="text-xs leading-relaxed text-muted">
            {invitation.bismillahMeaning[0]}
            <br />
            {invitation.bismillahMeaning[1]}
          </motion.p>

          <h1 id="hero-heading" className="mt-6">
            <WrittenName delay={1.1}>{couple.bride}</WrittenName>
            <motion.span {...fade(2.1)} className="my-1 block font-display text-lg italic text-gold-text">
              with
            </motion.span>
            <WrittenName delay={2.3}>{couple.groom}</WrittenName>
          </h1>

          <motion.div {...fade(3.2)}>
            <Flourish className="mt-5" />
            <a href="#invitation" className="mt-4 inline-flex min-h-11 flex-col items-center text-xs font-semibold text-wine">
              Read the invitation
              <ChevronDown size={18} className="nudge mt-1" aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
