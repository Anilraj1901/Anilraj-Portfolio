import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function AmbientBackground() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const handleMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  return (
    <>
      {/* Top Scroll Progress Beam */}
      <motion.div
        style={{
          scaleX,
          transformOrigin: '0%',
          background:
            'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary), var(--accent-tertiary))',
          boxShadow: '0 0 14px var(--accent-glow)',
        }}
        className="fixed top-0 left-0 right-0 h-[3px] z-[100] pointer-events-none"
      />

      {/* Fixed Obsidian Background + Aurora Mesh + Grid */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-[#050811]">
        <div className="absolute inset-0 bg-tech-grid opacity-70" />

        {/* Ambient Floating Aurora Orbs */}
        <motion.div
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -30, 25, 0],
            scale: [1, 1.1, 0.96, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          style={{ background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)' }}
          className="absolute -top-32 -left-24 w-[480px] h-[480px] rounded-full blur-3xl opacity-55"
        />

        <motion.div
          animate={{
            x: [0, -45, 25, 0],
            y: [0, 35, -20, 0],
            scale: [1, 0.94, 1.08, 1],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            background: 'radial-gradient(circle, var(--accent-glow-soft) 0%, transparent 70%)',
          }}
          className="absolute top-[38%] -right-28 w-[520px] h-[520px] rounded-full blur-3xl opacity-80"
        />

        <motion.div
          animate={{
            x: [0, 30, -30, 0],
            y: [0, -25, 20, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          style={{ background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 72%)' }}
          className="absolute -bottom-40 left-[25%] w-[460px] h-[460px] rounded-full blur-3xl opacity-35"
        />

        {/* Subtle Pointer Spotlight (Desktop only) */}
        <div
          className="hidden lg:block fixed w-[540px] h-[540px] rounded-full pointer-events-none transition-transform duration-150 ease-out"
          style={{
            transform: `translate(${mousePos.x - 270}px, ${mousePos.y - 270}px)`,
            background: 'radial-gradient(circle, rgba(255,255,255,0.045) 0%, transparent 65%)',
          }}
        />
      </div>
    </>
  );
}
