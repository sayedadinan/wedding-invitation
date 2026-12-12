import { motion } from 'framer-motion';

/** Decorative journey: a path draws itself and a pin lands on the hall. Not a real map. */
export function RouteArt() {
  return (
    <svg viewBox="0 0 320 150" className="w-full rounded-2xl bg-paper-deep/60" aria-hidden="true">
      <path d="M0 118C60 96 110 132 170 116S270 96 320 112V150H0Z" fill="#F1D3DA" />
      <path d="M0 132C70 114 130 146 200 130S290 118 320 128V150H0Z" fill="#E9C0CA" />
      {[26, 48, 292].map((x, i) => (
        <g key={x} transform={`translate(${x} ${108 - i * 2})`} fill="none" stroke="#8B9A7B" strokeWidth="2.2" strokeLinecap="round">
          <path d="M0 12Q3-6 0-24" stroke="#A58A72" />
          <path d="M0-24Q-10-30-17-20M0-24Q10-30 17-20M0-24Q-6-36-15-34M0-24Q6-36 15-34M0-24Q0-34 2-38" />
        </g>
      ))}
      <motion.path
        d="M72 112C104 70 138 122 168 92S190 96 204 106"
        fill="none"
        stroke="var(--c-wine)"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 1.6, ease: 'easeInOut' }}
      />
      <circle cx="72" cy="112" r="5" fill="#fff" stroke="var(--c-wine)" strokeWidth="2.5" />
      <g fill="#FFFBFA" stroke="var(--c-gold)" strokeWidth="1.5">
        <path d="M208 112V84H264V112Z" />
        <path d="M202 84 236 66 270 84Z" />
        <path d="M229 112V100a7 7 0 0 1 14 0v12M215 94v10M257 94v10" fill="none" />
      </g>
      <motion.g
        initial={{ y: -46, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 260, damping: 13, delay: 1.5 }}
      >
        <path d="M236 62C222 44 220 38 220 32a16 16 0 0 1 32 0c0 6-2 12-16 30Z" fill="var(--c-wine)" />
        <path d="M236 39c-9-6-8-12-4-12 2 0 3 1 4 3 1-2 2-3 4-3 4 0 5 6-4 12Z" fill="#FBE6EA" />
      </motion.g>
    </svg>
  );
}
