import React, { useEffect } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import LuxuryCanvas from './LuxuryCanvas';

const AMBIENT_MOTES = [
  { left: '14%', top: '20%', size: 3, duration: 9, delay: 0 },
  { left: '32%', top: '68%', size: 2, duration: 12, delay: 1.5 },
  { left: '66%', top: '74%', size: 3, duration: 13, delay: 2.2 },
  { left: '80%', top: '30%', size: 2, duration: 11, delay: 0.4 },
  { left: '72%', top: '14%', size: 2.5, duration: 9.5, delay: 1.1 },
];

export default function AmbientBackground() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Scroll-linked subtle parallax for aurora depth
  const orbTopY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const orbMidY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const orbBottomY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  // Zero-re-render pointer spotlight via MotionValues
  const rawX = useMotionValue(-600);
  const rawY = useMotionValue(-600);
  const spotlightX = useSpring(rawX, { stiffness: 150, damping: 24, mass: 0.5 });
  const spotlightY = useSpring(rawY, { stiffness: 150, damping: 24, mass: 0.5 });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const handleMove = (e) => {
      rawX.set(e.clientX - 300);
      rawY.set(e.clientY - 300);
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [rawX, rawY]);

  return (
    <>
      {/* Top Scroll Progress Beam */}
      <motion.div
        style={{
          scaleX,
          transformOrigin: '0%',
          background:
            'linear-gradient(90deg, var(--accent-primary), #ffffff, var(--accent-secondary), var(--accent-tertiary))',
          boxShadow: '0 0 14px var(--accent-glow)',
        }}
        className="fixed top-0 left-0 right-0 h-[2.5px] z-[100] pointer-events-none"
      />

      {/* Fixed Obsidian Background + Interactive Particle Canvas + Soft Radial Auroras */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-[#04060e]">
        <div className="absolute inset-0 bg-tech-grid opacity-55" />

        {/* Volumetric Stage Light Rays (smooth soft gradient without expensive blur filter) */}
        <motion.div
          animate={{ opacity: [0.28, 0.45, 0.28], rotate: [-1.5, 1.5, -1.5] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            background:
              'conic-gradient(from 165deg at 50% -10%, transparent 0deg, var(--accent-glow-soft) 18deg, transparent 36deg, rgba(255,255,255,0.025) 48deg, transparent 62deg)',
            willChange: 'transform, opacity',
          }}
          className="absolute -top-20 left-1/2 -translate-x-1/2 w-[130vw] h-[75vh]"
        />

        <LuxuryCanvas />
        <div className="absolute inset-0 bg-luxury-vignette" />
        <div className="absolute inset-0 luxury-grain" />

        {/* Pre-softened Radial Aurora Orbs (zero expensive CSS blur filter repaints) */}
        <motion.div
          style={{
            y: orbTopY,
            willChange: 'transform',
            background:
              'radial-gradient(circle, var(--accent-glow) 0%, var(--accent-glow-soft) 36%, transparent 70%)',
          }}
          animate={{
            x: [0, 36, -18, 0],
            scale: [1, 1.08, 0.96, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-40 -left-28 w-[640px] h-[640px] rounded-full opacity-45"
        />

        <motion.div
          style={{
            y: orbMidY,
            willChange: 'transform',
            background:
              'radial-gradient(circle, var(--accent-glow-soft) 0%, transparent 68%)',
          }}
          animate={{
            x: [0, -36, 20, 0],
            scale: [1, 0.95, 1.07, 1],
          }}
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[34%] -right-32 w-[660px] h-[660px] rounded-full opacity-75"
        />

        <motion.div
          style={{
            y: orbBottomY,
            willChange: 'transform',
            background:
              'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)',
          }}
          animate={{
            x: [0, 28, -28, 0],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-48 left-[22%] w-[580px] h-[580px] rounded-full opacity-25"
        />

        {/* Subtle Luminous Dust Motes */}
        {AMBIENT_MOTES.map((mote, i) => (
          <motion.span
            key={i}
            style={{
              left: mote.left,
              top: mote.top,
              width: mote.size,
              height: mote.size,
              backgroundColor: i % 2 === 0 ? 'var(--accent-primary)' : '#e2e8f0',
              willChange: 'transform, opacity',
            }}
            animate={{
              y: [0, -24, 0],
              opacity: [0.15, 0.6, 0.15],
            }}
            transition={{
              duration: mote.duration,
              delay: mote.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full"
          />
        ))}

        {/* Silky Spring Pointer Spotlight (Desktop only, zero re-renders) */}
        <motion.div
          className="hidden lg:block fixed w-[560px] h-[560px] rounded-full pointer-events-none"
          style={{
            x: spotlightX,
            y: spotlightY,
            willChange: 'transform',
            background:
              'radial-gradient(circle, rgba(255,255,255,0.04) 0%, var(--accent-glow-soft) 26%, transparent 64%)',
          }}
        />
      </div>
    </>
  );
}
