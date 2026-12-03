import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const ITEMS = [
  'FULL-STACK ARCHITECTURE',
  'REAL-TIME GPS TELEMATICS',
  'ENTERPRISE ERP SYSTEMS',
  'BULLMQ & REDIS PIPELINES',
  'POSTGRESQL & PRISMA',
  'CLOUD-NATIVE AWS & DOCKER',
  'HIGH-PRECISION INTERFACES',
];

export default function LuxuryMarqueeRibbon() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const rawX = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const x = useSpring(rawX, { stiffness: 120, damping: 24 });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative py-4 sm:py-5 my-2 overflow-hidden border-y border-white/[0.06] bg-white/[0.015] backdrop-blur-sm select-none [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
    >
      <motion.div style={{ x }} className="flex items-center gap-8 w-max">
        {[...ITEMS, ...ITEMS, ...ITEMS].map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-8 shrink-0">
            <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.28em] text-slate-300/80">
              {label}
            </span>
            <Sparkles size={12} className="text-[var(--accent-primary)] opacity-75 shrink-0" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
