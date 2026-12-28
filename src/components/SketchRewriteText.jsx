import { motion, useReducedMotion } from 'framer-motion';

const SketchRewriteText = ({ text, className = '' }) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <p className={`relative inline-flex items-center px-2.5 py-1 bg-[#F5F5F5] text-[#080808] font-bold ${className}`}>
        {text}
      </p>
    );
  }

  return (
    <p className={`relative inline-grid place-items-center px-3 py-1.5 ${className}`}>
      {/* Screen-reader accessible single copy */}
      <span className="visually-hidden">{text}</span>

      {/* Step 1: Original muted text (visible first, then gently covered by white sketch) */}
      <motion.span
        aria-hidden="true"
        className="col-start-1 row-start-1 relative z-10 text-[#94A3B8] select-none"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.2, delay: 1.55, ease: 'easeOut' }}
      >
        {text}
      </motion.span>

      {/* Step 2: Proper white marker/sketch strokes drawn smoothly over the text */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 44"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-1 -inset-y-0.5 w-[calc(100%+8px)] h-[calc(100%+4px)] z-20 overflow-visible"
      >
        {/* Solid-feel overlapping brush strokes sweeping back & forth cleanly */}
        <motion.path
          d="M 4 14 C 95 10, 220 15, 416 12"
          fill="none"
          stroke="#F5F5F5"
          strokeWidth="15"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            pathLength: { duration: 0.42, delay: 1.0, ease: [0.4, 0, 0.2, 1] },
            opacity: { duration: 0.05, delay: 1.0 },
          }}
        />
        <motion.path
          d="M 416 23 C 300 26, 140 20, 4 24"
          fill="none"
          stroke="#F5F5F5"
          strokeWidth="16"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            pathLength: { duration: 0.38, delay: 1.32, ease: [0.4, 0, 0.2, 1] },
            opacity: { duration: 0.05, delay: 1.32 },
          }}
        />
        <motion.path
          d="M 6 33 C 150 30, 290 35, 414 31"
          fill="none"
          stroke="#F5F5F5"
          strokeWidth="14"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            pathLength: { duration: 0.36, delay: 1.62, ease: [0.4, 0, 0.2, 1] },
            opacity: { duration: 0.05, delay: 1.62 },
          }}
        />
      </svg>

      {/* Step 3: Bold highlight rewrite smoothly revealed over the white sketch */}
      <motion.span
        aria-hidden="true"
        className="col-start-1 sm:text-lg row-start-1 relative z-30 font-bold text-[#080808] tracking-[0.14em]"
        initial={{ clipPath: 'inset(0% 100% 0% 0%)', opacity: 0 }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
        transition={{
          clipPath: { duration: 0.72, delay: 2.05, ease: [0.22, 1, 0.36, 1] },
          opacity: { duration: 0.1, delay: 2.05 },
        }}
      >
        {text}
      </motion.span>
    </p>
  );
};

export default SketchRewriteText;
