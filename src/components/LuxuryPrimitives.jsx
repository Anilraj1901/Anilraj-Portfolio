import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * SpotlightCard tracks local pointer coordinates via CSS custom properties
 * on the DOM node (zero React re-renders) to project a smooth radial specular
 * highlight, masked border luminescence, optional 3D tilt glare, and corner brackets.
 */
export function SpotlightCard({
  children,
  className = '',
  as: Component = motion.div,
  spotlightColor = 'var(--luxury-highlight)',
  enableTilt = false,
  showCorners = false,
  ...props
}) {
  const cardRef = useRef(null);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const smoothRotateX = useSpring(rotateX, { stiffness: 220, damping: 24 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 220, damping: 24 });

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    el.style.setProperty('--spotlight-opacity', '1');

    if (enableTilt) {
      const px = (x / rect.width - 0.5) * 2;
      const py = (y / rect.height - 0.5) * 2;
      rotateX.set(-py * 4);
      rotateY.set(px * 4);
    }
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (el) {
      el.style.setProperty('--spotlight-opacity', '0');
    }
    if (enableTilt) {
      rotateX.set(0);
      rotateY.set(0);
    }
  };

  return (
    <Component
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        enableTilt
          ? {
              transformPerspective: 950,
              rotateX: smoothRotateX,
              rotateY: smoothRotateY,
              ...props.style,
            }
          : props.style
      }
      className={`relative overflow-hidden ${className}`}
      {...props}
    >
      {/* Interactive cursor spotlight inner glow (pure GPU opacity transition) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: 'var(--spotlight-opacity, 0)',
          background: `radial-gradient(340px circle at var(--mx, 50%) var(--my, 50%), ${spotlightColor}, transparent 65%)`,
        }}
      />

      {/* Glossy 3D specular glare when tilt is enabled */}
      {enableTilt && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: 'calc(var(--spotlight-opacity, 0) * 0.45)',
            background:
              'radial-gradient(220px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.18), transparent 70%)',
          }}
        />
      )}

      {/* Top specular metallic hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-65"
      />

      {/* Optional architectural corner brackets */}
      {showCorners && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 w-2.5 h-2.5 border-t border-l border-white/20 group-hover:border-[var(--accent-primary)] transition-all duration-300 group-hover:scale-110"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 w-2.5 h-2.5 border-t border-r border-white/20 group-hover:border-[var(--accent-primary)] transition-all duration-300 group-hover:scale-110"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 w-2.5 h-2.5 border-b border-l border-white/20 group-hover:border-[var(--accent-secondary)] transition-all duration-300 group-hover:scale-110"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 w-2.5 h-2.5 border-b border-r border-white/20 group-hover:border-[var(--accent-secondary)] transition-all duration-300 group-hover:scale-110"
          />
        </>
      )}

      {children}
    </Component>
  );
}

/**
 * Magnetic subtly pulls interactive elements toward the pointer with spring physics.
 */
export function Magnetic({ children, strength = 0.25, className = '' }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * SectionDivider renders an architectural hairline divider with a centered faceted jewel node.
 */
export function SectionDivider() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2" aria-hidden="true">
      <div className="relative flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-px bg-gradient-to-r from-transparent via-white/[0.16] to-transparent"
        />
        {/* Traveling subtle light spark along divider */}
        <motion.span
          animate={{ x: ['-45vw', '45vw'], opacity: [0, 0.9, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            background:
              'linear-gradient(90deg, transparent, var(--accent-primary), #ffffff, transparent)',
          }}
          className="absolute w-24 h-px pointer-events-none"
        />
        <motion.div
          initial={{ scale: 0, rotate: 0 }}
          whileInView={{ scale: 1, rotate: 45 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          style={{
            borderColor: 'var(--accent-primary)',
            boxShadow: '0 0 16px var(--accent-glow)',
          }}
          className="relative w-2.5 h-2.5 border bg-[#04060e]"
        />
      </div>
    </div>
  );
}

/**
 * MaskedReveal clips and slides editorial text upward with luxury expo easing.
 */
export function MaskedReveal({ children, delay = 0, className = '' }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
