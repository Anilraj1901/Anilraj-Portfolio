import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Building2,
  MapPin,
  Calendar,
  UserCog,
  CheckCircle2,
  Sparkles,
  Layers,
  ArrowRight,
  Cpu,
} from 'lucide-react';
import AnimatedIcon from './AnimatedIcon';
import TechIcon from './TechIcon';
import { PROJECTS_DATA } from '../data/portfolioData';

export default function ProjectDetailModal({ project, onClose, onSelectProject }) {
  const currentIndex = project
    ? PROJECTS_DATA.findIndex((p) => p.id === project.id)
    : -1;

  const handlePrev = () => {
    if (currentIndex < 0) return;
    const prevIdx = (currentIndex - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length;
    onSelectProject(PROJECTS_DATA[prevIdx]);
  };

  const handleNext = () => {
    if (currentIndex < 0) return;
    const nextIdx = (currentIndex + 1) % PROJECTS_DATA.length;
    onSelectProject(PROJECTS_DATA[nextIdx]);
  };

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, currentIndex]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[92vh] overflow-y-auto glass-panel-blur rounded-t-3xl sm:rounded-3xl border border-white/15 shadow-2xl relative"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent z-30"
            />
            {/* Sticky Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-5 sm:px-8 py-4 bg-[#070b17]/90 backdrop-blur-xl border-b border-white/[0.08]">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${project.accentGradient} text-slate-950 flex items-center justify-center shrink-0`}
                >
                  <AnimatedIcon type={project.iconType} size={20} />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent-primary)] block">
                    Case Study {String(currentIndex + 1).padStart(2, '0')} / {String(PROJECTS_DATA.length).padStart(2, '0')}
                  </span>
                  <h3 className="font-display font-bold text-base sm:text-lg text-white truncate">
                    {project.title}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handlePrev}
                  aria-label="Previous Project"
                  className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-slate-200 transition-colors"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next Project"
                  className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-slate-200 transition-colors"
                >
                  <ChevronRight size={18} />
                </button>
                <button
                  onClick={onClose}
                  aria-label="Close Detailed View"
                  className="p-2 rounded-xl bg-white/[0.07] hover:bg-rose-500/20 hover:text-rose-300 border border-white/[0.1] text-slate-200 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-5 sm:p-8 space-y-7">
              {/* Hero Summary Block */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.1] text-xs font-mono text-[var(--accent-primary)]">
                    {project.categoryLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-xs font-medium text-emerald-300">
                    <UserCog size={13} />
                    {project.role}
                  </span>
                </div>

                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {project.title} — <span className="gradient-text">{project.subtitle}</span>
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.07] flex items-center gap-3">
                    <Building2 size={18} className="text-[var(--accent-primary)] shrink-0" />
                    <div>
                      <div className="text-[11px] font-mono text-slate-400 uppercase">Client</div>
                      <div className="text-sm font-semibold text-white">{project.client}</div>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.07] flex items-center gap-3">
                    <Calendar size={18} className="text-[var(--accent-secondary)] shrink-0" />
                    <div>
                      <div className="text-[11px] font-mono text-slate-400 uppercase">Timeline</div>
                      <div className="text-sm font-semibold text-white">{project.duration}</div>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.07] flex items-center gap-3">
                    <MapPin size={18} className="text-sky-400 shrink-0" />
                    <div>
                      <div className="text-[11px] font-mono text-slate-400 uppercase">Location</div>
                      <div className="text-sm font-semibold text-white">{project.location}</div>
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.07]">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                    Project Overview & Problem Solved
                  </h4>
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                    {project.overview}
                  </p>
                </div>
              </div>

              {/* System Architecture Pipeline */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-2">
                  <Layers size={14} className="text-[var(--accent-primary)]" />
                  System Architecture Flow
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {project.architecture.map((arch, idx) => (
                    <motion.div
                      key={arch.stage}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.08 }}
                      className="relative p-4 rounded-2xl bg-white/[0.035] border border-white/[0.08] space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-mono text-[var(--accent-primary)]">
                          0{idx + 1} • {arch.stage}
                        </span>
                        {idx < project.architecture.length - 1 && (
                          <ArrowRight size={13} className="text-slate-500 hidden lg:block" />
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-200 font-medium leading-snug">
                        {arch.detail}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Key Engineering Features & Business Impact */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-8 space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Key Engineering Features & Modules
                  </h4>
                  <ul className="space-y-2.5">
                    {project.features.map((feat, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.08 + i * 0.05, duration: 0.35 }}
                        className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.025] hover:bg-white/[0.05] border border-white/[0.06] text-xs sm:text-sm text-slate-200 leading-relaxed transition-colors"
                      >
                        <CheckCircle2
                          size={16}
                          className="text-[var(--accent-primary)] shrink-0 mt-0.5"
                        />
                        <span>{feat}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-4 space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Sparkles size={13} className="text-emerald-400" />
                    Outcomes & Impact
                  </h4>
                  <div className="space-y-2.5">
                    {project.impact.map((imp, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.14 + i * 0.06, duration: 0.35 }}
                        whileHover={{ x: 3 }}
                        className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs sm:text-sm font-medium text-emerald-200"
                      >
                        {imp}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Full Technology Stack */}
              <div className="space-y-3 pt-4 border-t border-white/[0.08]">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-2">
                  <Cpu size={14} className="text-[var(--accent-secondary)]" />
                  Full Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs sm:text-sm font-medium text-slate-100"
                    >
                      <TechIcon name={t} size={15} alwaysAnimate />
                      <span>{t}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-4 border-t border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrev}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] text-xs sm:text-sm font-medium text-slate-200 transition-colors"
                  >
                    <ChevronLeft size={16} />
                    Prev Project
                  </button>
                  <button
                    onClick={handleNext}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] text-xs sm:text-sm font-medium text-slate-200 transition-colors"
                  >
                    Next Project
                    <ChevronRight size={16} />
                  </button>
                </div>

                <a
                  href="#contact"
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl btn-accent-gradient text-slate-950 font-bold text-xs sm:text-sm"
                >
                  <span>Build Something Similar</span>
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
