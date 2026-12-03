import React from 'react';
import { motion } from 'framer-motion';
import {
  UserCheck,
  GraduationCap,
  Award,
  Building2,
  MapPin,
  Calendar,
  Sparkles,
  CheckCircle2,
  ExternalLink,
  Cpu,
} from 'lucide-react';
import {
  PROFILE,
  ENTERPRISE_CLIENTS,
  EDUCATION_DATA,
  PUBLICATIONS_DATA,
} from '../data/portfolioData';
import AnimatedIcon from './AnimatedIcon';
import { SpotlightCard } from './LuxuryPrimitives';

export default function AboutAndEducation() {
  return (
    <section id="about" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3"
      >
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.09] text-xs font-mono uppercase tracking-[0.2em] text-[var(--accent-primary)]">
          <UserCheck size={14} className="animate-pulse" />
          Profile, Research & Qualifications
        </span>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
          Engineering Impact &{' '}
          <span className="font-editorial text-4xl sm:text-5xl lg:text-6xl gradient-text font-normal">
            Academic Roots
          </span>
        </h2>
        <p className="text-slate-400 text-sm sm:text-base">
          4+ years transforming complex enterprise workflows and real-time fleet telemetry into resilient full-stack products.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        {/* Left: Detailed Engineering Bio + Enterprise Clients */}
        <SpotlightCard
          showCorners
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="group lg:col-span-7 glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6"
        >
          <div className="space-y-4 relative z-10">
            <div className="flex items-center gap-3">
              <motion.div
                whileHover={{ rotate: 12, scale: 1.1 }}
                className="w-11 h-11 rounded-2xl btn-accent-gradient text-slate-950 flex items-center justify-center shadow-lg"
              >
                <Sparkles size={22} />
              </motion.div>
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  About Me
                </h3>
                <p className="text-xs font-mono text-[var(--accent-primary)]">
                  Senior Full Stack Developer • Coimbatore, Tamil Nadu
                </p>
              </div>
            </div>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {PROFILE.summary}
            </p>
            <p className="text-slate-300/85 text-sm sm:text-base leading-relaxed">
              {PROFILE.extendedBio}
            </p>
          </div>

          {/* Enterprise Clients Collaborated With */}
          <div className="pt-5 border-t border-white/[0.08] space-y-3 relative z-10">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400">
              <Building2 size={14} className="text-[var(--accent-secondary)]" />
              Enterprise Clients & Brands Served
            </div>
            <div className="flex flex-wrap gap-2">
              {ENTERPRISE_CLIENTS.map((client, idx) => (
                <motion.span
                  key={client}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.03 }}
                  whileHover={{ scale: 1.07, y: -2, borderColor: 'var(--accent-primary)' }}
                  className="px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-medium text-slate-200 transition-colors cursor-default"
                >
                  {client}
                </motion.span>
              ))}
            </div>
          </div>
        </SpotlightCard>

        {/* Right: Education Cards */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          {EDUCATION_DATA.map((edu, idx) => (
            <SpotlightCard
              key={edu.degree}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: idx * 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5 }}
              className="group glass-panel glass-panel-hover rounded-3xl p-6 flex-1 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3 relative z-10">
                <div className="flex items-start justify-between gap-3">
                  <motion.div
                    whileHover={{ rotate: -10, scale: 1.1 }}
                    className="w-11 h-11 rounded-2xl bg-white/[0.05] border border-white/[0.1] text-[var(--accent-primary)] flex items-center justify-center shrink-0"
                  >
                    <GraduationCap size={22} />
                  </motion.div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/25 text-xs font-mono font-semibold text-emerald-300">
                    <Award size={13} />
                    {edu.scoreLabel}: {edu.scoreValue}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-lg font-bold text-white group-hover:text-[var(--accent-primary)] transition-colors">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-medium text-slate-200 mt-1">{edu.institution}</p>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={13} className="text-[var(--accent-primary)]" />
                    {edu.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={13} className="text-[var(--accent-secondary)]" />
                    {edu.location}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-white/[0.07] space-y-1.5 relative z-10">
                {edu.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-2 text-xs text-slate-300/90">
                    <CheckCircle2
                      size={14}
                      className="text-[var(--accent-secondary)] shrink-0 mt-0.5"
                    />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>

      {/* Research Publication Card */}
      <div className="mt-6 sm:mt-8">
        {PUBLICATIONS_DATA.map((pub) => (
          <SpotlightCard
            key={pub.title}
            showCorners
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="group glass-panel glass-panel-hover luxury-conic-border rounded-3xl p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            {/* Diagonal luxury sheen sweep on hover */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-[140%] transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/[0.05] to-transparent skew-x-[-20deg]"
            />
            <div className="flex items-start gap-4 sm:gap-5 relative z-10">
              <div className="w-12 h-12 rounded-2xl btn-accent-gradient text-slate-950 flex items-center justify-center shrink-0 shadow-lg">
                <AnimatedIcon type="book" size={23} showPulseRing />
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.1] text-[11px] font-mono text-[var(--accent-primary)]">
                    Published Research Paper • {pub.publishedDate}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">{pub.journal}</span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold text-white group-hover:text-[var(--accent-primary)] transition-colors">
                  {pub.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed max-w-4xl">
                  {pub.summary}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {pub.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.07] text-[11px] font-medium text-slate-200"
                    >
                      <Cpu size={11} className="text-[var(--accent-secondary)]" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <motion.a
              href={pub.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="self-start lg:self-center inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-[var(--accent-primary)] hover:text-slate-950 border border-white/[0.12] text-xs sm:text-sm font-semibold text-white transition-all shrink-0"
            >
              <span>Read Paper on IJERT</span>
              <ExternalLink size={15} />
            </motion.a>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
