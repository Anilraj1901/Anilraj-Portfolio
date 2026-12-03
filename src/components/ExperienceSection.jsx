import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  Briefcase,
  Calendar,
  MapPin,
  Sparkles,
  CheckCircle2,
  Building,
} from 'lucide-react';
import { EXPERIENCE_DATA } from '../data/portfolioData';
import TechIcon from './TechIcon';
import { SpotlightCard } from './LuxuryPrimitives';

export default function ExperienceSection() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3"
      >
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.09] text-xs font-mono uppercase tracking-[0.2em] text-[var(--accent-primary)]">
          <Briefcase size={14} className="animate-bounce" />
          Career Journey
        </span>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
          Detailed Work{' '}
          <span className="font-editorial text-4xl sm:text-5xl lg:text-6xl gradient-text font-normal">
            Experience
          </span>
        </h2>
        <p className="text-slate-400 text-sm sm:text-base">
          Complete architectural ownership, enterprise client deliveries, and technical stacks across every role.
        </p>
      </motion.div>

      {/* Vertical Timeline (All Details Always Visible) */}
      <div ref={timelineRef} className="relative pl-6 sm:pl-10 space-y-7">
        {/* Static Subtle Base Track */}
        <div className="absolute left-2 sm:left-4 top-2 bottom-2 w-[2px] rounded-full bg-white/[0.07]" />

        {/* Scroll-Linked Illuminated Timeline Beam */}
        <motion.div
          style={{
            scaleY,
            transformOrigin: 'top',
            background:
              'linear-gradient(180deg, var(--accent-primary) 0%, #ffffff 55%, var(--accent-secondary) 100%)',
            boxShadow: '0 0 14px var(--accent-glow)',
          }}
          className="absolute left-2 sm:left-4 top-2 bottom-2 w-[2px] rounded-full"
        />

        {/* Continuous Traveling Data-Pulse Droplet Along Timeline */}
        <motion.div
          aria-hidden="true"
          animate={{ top: ['2%', '96%'], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            background:
              'linear-gradient(180deg, transparent, #ffffff, var(--accent-primary))',
            boxShadow: '0 0 14px var(--accent-primary)',
          }}
          className="absolute left-[7px] sm:left-[15px] w-[4px] h-10 rounded-full pointer-events-none"
        />

        {EXPERIENCE_DATA.map((exp, idx) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ delay: idx * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Animated Timeline Node */}
            <div className="absolute -left-6 sm:-left-10 top-6 flex items-center justify-center">
              <span className="relative flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center">
                {idx === 0 && (
                  <span
                    style={{ background: 'var(--accent-primary)' }}
                    className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60"
                  />
                )}
                <span
                  style={{
                    background:
                      'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                    boxShadow: '0 0 12px var(--accent-glow)',
                  }}
                  className="relative inline-flex rounded-full h-3.5 w-3.5 sm:h-4 sm:w-4 border-2 border-[#04060e]"
                />
              </span>
            </div>

            {/* Experience Card */}
            <SpotlightCard showCorners className="group glass-panel glass-panel-hover rounded-3xl p-5 sm:p-7">
              <div className="space-y-2 relative z-10">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.1] text-[11px] font-mono text-[var(--accent-primary)]">
                    {exp.type}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                    <Calendar size={13} className="text-[var(--accent-secondary)]" />
                    {exp.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin size={13} className="text-[var(--accent-primary)]" />
                    {exp.location}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  {exp.role}
                </h3>

                <div className="flex items-center gap-2 text-sm sm:text-base font-semibold text-slate-200">
                  <Building size={16} className="text-[var(--accent-primary)] shrink-0" />
                  <span>{exp.company}</span>
                </div>
              </div>

              {/* Role Summary */}
              <p className="mt-4 text-sm sm:text-base text-slate-300/90 leading-relaxed relative z-10">
                {exp.summary}
              </p>

              {/* Impact Badges */}
              <div className="mt-4 flex flex-wrap gap-2 relative z-10">
                {exp.impactBadges.map((badge) => (
                  <motion.span
                    key={badge}
                    whileHover={{ scale: 1.05, y: -1 }}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs font-medium text-emerald-300"
                  >
                    <Sparkles size={12} />
                    {badge}
                  </motion.span>
                ))}
              </div>

              {/* Detailed Responsibilities (Always Open) */}
              <div className="mt-5 pt-5 border-t border-white/[0.08] space-y-3 relative z-10">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Key Contributions & Engineering Deliverables
                </h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {exp.responsibilities.map((item, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.04, duration: 0.35 }}
                      whileHover={{ x: 3 }}
                      className="group/item relative flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.025] hover:bg-white/[0.05] border border-white/[0.06] hover:border-white/[0.12] text-xs sm:text-sm text-slate-300 leading-relaxed transition-all overflow-hidden"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-2 bottom-2 w-[2px] rounded-full bg-[var(--accent-primary)] opacity-0 group-hover/item:opacity-100 transition-opacity"
                      />
                      <CheckCircle2
                        size={15}
                        className="text-[var(--accent-primary)] shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Chips with Brand Icons */}
              <div className="mt-5 pt-4 border-t border-white/[0.06] flex flex-wrap gap-2 relative z-10">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="group inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.07] hover:border-[var(--accent-primary)] text-xs font-medium text-slate-200 transition-colors"
                  >
                    <TechIcon name={t} size={14} />
                    <span>{t}</span>
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
