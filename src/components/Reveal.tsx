import { motion } from 'framer-motion';
import { ease } from '../lib/motion';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/** A block rises gently into place once it scrolls into view. */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  );
}
