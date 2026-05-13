import { motion } from 'framer-motion';

function AiLoader() {
  return (
    <div className="glass-panel rounded-3xl p-6 text-center">
      <motion.div
        className="mx-auto mb-4 h-16 w-16 rounded-full border-2 border-cyan-300/30 border-t-cyan-300"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
      />
      <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/70">Synthesizing output</p>
      <p className="mt-2 text-lg font-medium text-white">Your AI stack is drafting content and rendering visuals.</p>
    </div>
  );
}

export default AiLoader;
