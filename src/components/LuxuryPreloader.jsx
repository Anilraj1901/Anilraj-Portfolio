import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LuxuryPreloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => setVisible(false), 950);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.72, ease: [0.77, 0, 0.175, 1] },
          }}
          className="fixed inset-0 z-[200] bg-[#03050c] flex flex-col items-center justify-center overflow-hidden select-none"
        >
          {/* Ambient radial glow */}
          <div
            style={{
              background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 65%)',
            }}
            className="absolute w-96 h-96 rounded-full blur-3xl opacity-35 pointer-events-none"
          />

          {/* Monogram Crest */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center gap-6"
          >
            <div className="relative w-20 h-20 flex items-center justify-center">
              {/* Rotating outer precision ring */}
              <motion.svg
                viewBox="0 0 100 100"
                className="absolute inset-0 w-full h-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              >
                <circle
                  cx="50"
                  cy="50"
                  r="46"
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="46"
                  fill="none"
                  stroke="var(--accent-primary)"
                  strokeWidth="1.5"
                  strokeDasharray="60 240"
                  strokeLinecap="round"
                />
              </motion.svg>

              <div className="w-14 h-14 rounded-2xl btn-accent-gradient flex items-center justify-center font-display font-bold text-xl text-slate-950 shadow-2xl">
                AR
              </div>
            </div>

            <div className="text-center space-y-2">
              <motion.div
                initial={{ opacity: 0, letterSpacing: '0.4em' }}
                animate={{ opacity: 1, letterSpacing: '0.28em' }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className="font-mono text-[11px] uppercase text-slate-300"
              >
                Anilraj MI <span className="text-[var(--accent-primary)]">•</span> Senior Engineer
              </motion.div>

              {/* Precision progress beam */}
              <div className="w-44 h-[2px] rounded-full bg-white/[0.08] overflow-hidden mx-auto">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    transformOrigin: 'left',
                    background:
                      'linear-gradient(90deg, var(--accent-primary), #ffffff, var(--accent-secondary))',
                  }}
                  className="h-full w-full"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
