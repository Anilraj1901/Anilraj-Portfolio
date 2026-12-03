import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { STATS, CAPABILITIES } from '../data/portfolioData';
import AnimatedIcon from './AnimatedIcon';
import { SpotlightCard } from './LuxuryPrimitives';
import { CheckCircle2 } from 'lucide-react';

function AnimatedCounter({ value, prefix = '', suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let rafId;
    const duration = 1350;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease-out for luxury deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

export default function StatsAndCapabilities() {
  return (
    <section className="py-10 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      {/* Metrics Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {STATS.map((stat, idx) => (
          <SpotlightCard
            key={stat.id}
            enableTilt
            showCorners
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ delay: idx * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -5 }}
            className="group glass-panel glass-panel-hover rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between relative z-10">
              <div className="w-11 h-11 rounded-xl bg-white/[0.05] border border-white/[0.1] flex items-center justify-center text-[var(--accent-primary)]">
                <AnimatedIcon type={stat.iconType} size={22} showPulseRing />
              </div>
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-400">
                0{idx + 1}
              </span>
            </div>

            <div className="relative z-10">
              <div className="flex items-end justify-between gap-2">
                <div className="font-display text-3xl sm:text-4xl font-bold gradient-text">
                  <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                </div>
                {/* Animated Telemetry Sparkline */}
                <svg viewBox="0 0 60 22" className="w-14 h-6 opacity-60 group-hover:opacity-100 transition-opacity" aria-hidden="true">
                  <motion.path
                    d="M2 18 L14 13 L24 16 L36 7 L46 10 L58 3"
                    fill="none"
                    stroke="var(--accent-primary)"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 1.1, delay: 0.15 + idx * 0.1, ease: 'easeOut' }}
                  />
                </svg>
              </div>
              <div className="text-sm sm:text-base font-semibold text-white mt-1">
                {stat.label}
              </div>
              <div className="text-xs text-slate-400 mt-0.5">{stat.sublabel}</div>
            </div>
          </SpotlightCard>
        ))}
      </div>

      {/* Engineering Capabilities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {CAPABILITIES.map((cap, idx) => (
          <SpotlightCard
            key={cap.id}
            showCorners
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: idx * 0.09, duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
            className="group glass-panel glass-panel-hover luxury-moving-border rounded-2xl p-6 flex flex-col justify-between gap-5"
          >
            <div className="space-y-4 relative z-10">
              <div className="w-12 h-12 rounded-2xl btn-accent-gradient text-slate-950 flex items-center justify-center shadow-lg">
                <AnimatedIcon type={cap.iconType} size={24} />
              </div>
              <h3 className="font-display text-lg font-bold text-white group-hover:text-[var(--accent-primary)] transition-colors">
                {cap.title}
              </h3>
              <p className="text-sm text-slate-300/85 leading-relaxed">{cap.desc}</p>
            </div>

            <div className="pt-3 border-t border-white/[0.07] space-y-1.5 relative z-10">
              {cap.highlights.map((h) => (
                <div key={h} className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 size={14} className="text-[var(--accent-secondary)] shrink-0" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
