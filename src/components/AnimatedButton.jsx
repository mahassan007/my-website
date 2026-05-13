import { motion } from 'framer-motion';
import clsx from 'clsx';

function AnimatedButton({ children, className, ...props }) {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={clsx(
        'rounded-2xl border border-emerald-400/30 bg-emerald-400/15 px-4 py-3 text-sm font-semibold text-emerald-100 transition hover:border-cyan-300/40 hover:bg-cyan-400/15',
        className,
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export default AnimatedButton;
