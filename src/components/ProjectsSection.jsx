import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FolderKanban,
  ArrowUpRight,
  Calendar,
  MapPin,
  Building2,
  Maximize2,
} from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import AnimatedIcon from './AnimatedIcon';
import TechIcon from './TechIcon';

const PROJECT_FILTERS = [
  { id: 'all', label: `All Projects (${PROJECTS_DATA.length})` },
  { id: 'enterprise', label: 'Enterprise & ERP' },
  { id: 'telematics', label: 'Telematics & GPS' },
  { id: 'fullstack', label: 'Full-Stack & IoT' },
];

export default function ProjectsSection({ onSelectProject }) {
  const [filter, setFilter] = useState('all');

  const filteredProjects =
    filter === 'all'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3"
      >
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono uppercase tracking-widest text-[var(--accent-primary)]">
          <FolderKanban size={14} className="animate-pulse" />
          Production Case Studies
        </span>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <p className="text-slate-400 text-sm sm:text-base">
          Click any project card to open its{' '}
          <span className="text-slate-200 font-medium">Detailed Architectural View</span>, system flow, and business impact.
        </p>
      </motion.div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
        {PROJECT_FILTERS.map((tab) => {
          const isActive = filter === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                isActive
                  ? 'text-slate-950'
                  : 'text-slate-300 hover:text-white bg-white/[0.03] border border-white/[0.07]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="projects-tab-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-xl btn-accent-gradient -z-10"
                />
              )}
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: idx * 0.05, duration: 0.35 }}
              whileHover={{ y: -6 }}
              onClick={() => onSelectProject(project)}
              className="group cursor-pointer glass-panel glass-panel-hover rounded-3xl p-6 flex flex-col justify-between gap-5 relative overflow-hidden"
            >
              {/* Subtle top gradient hairline */}
              <div
                className={`absolute top-0 left-6 right-6 h-[2px] rounded-full bg-gradient-to-r ${project.accentGradient} opacity-60 group-hover:opacity-100 transition-opacity`}
              />

              <div className="space-y-4">
                {/* Top Icon + Category */}
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`w-13 h-13 p-3 rounded-2xl bg-gradient-to-br ${project.accentGradient} text-slate-950 shadow-lg flex items-center justify-center`}
                  >
                    <AnimatedIcon
                      type={project.iconType}
                      size={25}
                      showPulseRing
                      gradient={project.accentGradient}
                    />
                  </div>

                  <div className="flex flex-col items-end gap-1.5">
                    <span className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] text-[11px] font-mono text-[var(--accent-primary)]">
                      {project.categoryLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                      <Calendar size={11} />
                      {project.duration}
                    </span>
                  </div>
                </div>

                {/* Title & Client */}
                <div>
                  <h3 className="font-display text-xl font-bold text-white group-hover:text-[var(--accent-primary)] transition-colors flex items-center justify-between gap-2">
                    <span>{project.title}</span>
                    <Maximize2
                      size={15}
                      className="text-slate-500 group-hover:text-[var(--accent-primary)] transition-transform group-hover:scale-110 shrink-0"
                    />
                  </h3>
                  <p className="text-xs font-medium text-slate-400 mt-0.5">{project.subtitle}</p>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2.5 text-xs text-slate-300">
                    <span className="inline-flex items-center gap-1 text-emerald-300 font-medium">
                      <Building2 size={12} />
                      {project.client}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-400">
                      <MapPin size={12} />
                      {project.location}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-slate-300/90 leading-relaxed line-clamp-3">
                  {project.shortDesc}
                </p>
              </div>

              {/* Tech Stack + Open Detailed View CTA */}
              <div className="space-y-4 pt-3 border-t border-white/[0.07]">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 5).map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/[0.04] border border-white/[0.07] text-[11px] font-medium text-slate-200"
                    >
                      <TechIcon name={t} size={12} />
                      <span>{t}</span>
                    </span>
                  ))}
                  {project.tech.length > 5 && (
                    <span className="px-2 py-1 rounded-lg bg-white/[0.04] border border-white/[0.07] text-[11px] font-mono text-slate-400">
                      +{project.tech.length - 5}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-[var(--accent-primary)]">
                  <span>Open Detailed Case Study</span>
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-white/[0.05] group-hover:bg-[var(--accent-primary)] group-hover:text-slate-950 transition-all">
                    <ArrowUpRight
                      size={16}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
