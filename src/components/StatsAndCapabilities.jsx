import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { STATS, CAPABILITIES } from '../data/portfolioData';
import AnimatedIcon from './AnimatedIcon';
import { CheckCircle2 } from 'lucide-react';

function AnimatedCounter({ value, prefix = '', suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1200;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = value / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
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
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ delay: idx * 0.08, duration: 0.45 }}
            whileHover={{ y: -4 }}
            className="glass-panel glass-panel-hover rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-[var(--accent-primary)]">
                <AnimatedIcon type={stat.iconType} size={22} showPulseRing />
              </div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                0{idx + 1}
              </span>
            </div>

            <div>
              <div className="font-display text-3xl sm:text-4xl font-bold gradient-text">
                <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </div>
              <div className="text-sm sm:text-base font-semibold text-white mt-1">
                {stat.label}
              </div>
              <div className="text-xs text-slate-400 mt-0.5">{stat.sublabel}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Engineering Capabilities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {CAPABILITIES.map((cap, idx) => (
          <motion.div
            key={cap.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: idx * 0.08, duration: 0.5 }}
            whileHover={{ y: -5 }}
            className="group glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between gap-5"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl btn-accent-gradient text-slate-950 flex items-center justify-center shadow-lg">
                <AnimatedIcon type={cap.iconType} size={24} />
              </div>
              <h3 className="font-display text-lg font-bold text-white group-hover:text-[var(--accent-primary)] transition-colors">
                {cap.title}
              </h3>
              <p className="text-sm text-slate-300/85 leading-relaxed">{cap.desc}</p>
            </div>

            <div className="pt-3 border-t border-white/[0.07] space-y-1.5">
              {cap.highlights.map((h) => (
                <div key={h} className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 size={14} className="text-[var(--accent-secondary)] shrink-0" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
