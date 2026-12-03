import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu } from 'lucide-react';
import { SKILLS_DATA } from '../data/portfolioData';
import TechIcon from './TechIcon';
import { SpotlightCard } from './LuxuryPrimitives';

const CATEGORIES = [
  { id: 'all', label: 'All Stack' },
  { id: 'frontend', label: 'Languages & Frontend' },
  { id: 'backend', label: 'Backend & APIs' },
  { id: 'database', label: 'Databases & Queues' },
  { id: 'devops', label: 'Cloud, DevOps & Maps' },
];

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState('all');

  const filtered =
    activeTab === 'all'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((skill) => skill.category === activeTab);

  const row1 = SKILLS_DATA.slice(0, 14);
  const row2 = SKILLS_DATA.slice(14);

  return (
    <section id="skills" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3"
      >
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.09] text-xs font-mono uppercase tracking-[0.2em] text-[var(--accent-primary)]">
          <Cpu size={14} className="animate-spin-slow" />
          Technical Arsenal
        </span>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
          Skills &{' '}
          <span className="font-editorial text-4xl sm:text-5xl lg:text-6xl gradient-text font-normal">
            Core Technologies
          </span>
        </h2>
        <p className="text-slate-400 text-sm sm:text-base">
          Full-lifecycle expertise spanning type-safe frontends, distributed message queues, relational databases, and containerized AWS infrastructure.
        </p>
      </motion.div>

      {/* Dual-Row Animated Icon Marquee */}
      <div className="marquee-wrapper relative overflow-hidden py-4 mb-10 space-y-3 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(ellipse 65% 50% at 50% 50%, var(--accent-glow-soft), transparent 75%)',
          }}
          className="pointer-events-none absolute inset-0"
        />
        <div className="animate-marquee-left gap-3">
          {[...row1, ...row1].map((skill, idx) => (
            <div
              key={`r1-${skill.name}-${idx}`}
              className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl glass-panel border border-white/[0.08] hover:border-[var(--accent-primary)] hover:-translate-y-0.5 transition-all duration-300 shrink-0"
            >
              <TechIcon name={skill.name} size={20} alwaysAnimate />
              <span className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors">
                {skill.name}
              </span>
            </div>
          ))}
        </div>

        <div className="animate-marquee-right gap-3">
          {[...row2, ...row2].map((skill, idx) => (
            <div
              key={`r2-${skill.name}-${idx}`}
              className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl glass-panel border border-white/[0.08] hover:border-[var(--accent-secondary)] hover:-translate-y-0.5 transition-all duration-300 shrink-0"
            >
              <TechIcon name={skill.name} size={20} alwaysAnimate />
              <span className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
        {CATEGORIES.map((cat) => {
          const isActive = activeTab === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                isActive ? 'text-slate-950' : 'text-slate-300 hover:text-white bg-white/[0.03] border border-white/[0.07]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="skills-tab-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-xl btn-accent-gradient z-0"
                />
              )}
              <span className="relative z-10">{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Detailed Skills Grid — instant GPU transition without layout thrashing */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4"
        >
          {filtered.map((skill, idx) => {
            const pct =
              skill.level === 'Expert' ? 0.95 : skill.level === 'Advanced' ? 0.86 : 0.78;
            return (
              <SpotlightCard
                key={skill.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: Math.min(idx * 0.015, 0.16),
                  duration: 0.22,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="group glass-panel glass-panel-hover rounded-2xl p-4 flex flex-col justify-between gap-3 cursor-default"
              >
                <div className="flex items-center justify-between relative z-10">
                  <div className="relative w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.1] group-hover:border-[var(--accent-primary)] transition-colors flex items-center justify-center">
                    <TechIcon name={skill.name} size={21} alwaysAnimate />
                  </div>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-white/[0.05] text-[var(--accent-primary)] border border-white/[0.06]">
                    {skill.level}
                  </span>
                </div>

                <div className="relative z-10 space-y-2">
                  <div>
                    <h3 className="font-display font-bold text-sm sm:text-base text-white group-hover:text-[var(--accent-primary)] transition-colors">
                      {skill.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{skill.note}</p>
                  </div>

                  {/* Precision proficiency hairline */}
                  <div className="h-[2px] w-full rounded-full bg-white/[0.07] overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: 0.45,
                        delay: Math.min(idx * 0.015, 0.16),
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{
                        transformOrigin: 'left',
                        width: `${Math.round(pct * 100)}%`,
                        background:
                          'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))',
                      }}
                      className="h-full rounded-full opacity-80 group-hover:opacity-100 transition-opacity"
                    />
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
