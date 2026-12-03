import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Download,
  FileText,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  GraduationCap,
  Code2,
} from 'lucide-react';
import {
  PROFILE,
  EXPERIENCE_DATA,
  PROJECTS_DATA,
  EDUCATION_DATA,
  PUBLICATIONS_DATA,
} from '../data/portfolioData';
import resumePdf from '../assets/Anilraj_MI.pdf';

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[125] bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6 overflow-y-auto"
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
            {/* Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-5 sm:px-8 py-4 bg-[#070b17]/95 backdrop-blur-xl border-b border-white/[0.08]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl btn-accent-gradient text-slate-950 flex items-center justify-center">
                  <FileText size={20} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-white">
                    {PROFILE.name} — Detailed Resume
                  </h3>
                  <p className="text-xs text-slate-400">{PROFILE.role}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={resumePdf}
                  download="Anilraj_MI_Resume.pdf"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl btn-accent-gradient text-slate-950 font-bold text-xs sm:text-sm"
                >
                  <Download size={15} />
                  <span>Download PDF</span>
                </a>
                <button
                  onClick={onClose}
                  aria-label="Close Resume Modal"
                  className="p-2 rounded-xl bg-white/[0.07] hover:bg-rose-500/20 hover:text-rose-300 border border-white/[0.1] text-slate-200 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Structured Resume Content */}
            <div className="p-5 sm:p-8 space-y-6 text-sm text-slate-200">
              {/* Contact Strip */}
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={14} className="text-[var(--accent-primary)]" />
                  {PROFILE.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail size={14} className="text-[var(--accent-primary)]" />
                  {PROFILE.email}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Phone size={14} className="text-[var(--accent-secondary)]" />
                  {PROFILE.phoneDisplay}
                </span>
              </div>

              {/* Summary */}
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)] mb-2">
                  Professional Summary
                </h4>
                <p className="leading-relaxed text-slate-300">
                  {PROFILE.summary} {PROFILE.extendedBio}
                </p>
              </div>

              {/* Experience */}
              <div className="space-y-4">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)] flex items-center gap-2">
                  <Briefcase size={14} />
                  Work Experience
                </h4>
                {EXPERIENCE_DATA.map((exp) => (
                  <div
                    key={exp.id}
                    className="p-4 rounded-2xl bg-white/[0.025] border border-white/[0.07] space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h5 className="font-display font-bold text-white text-base">
                          {exp.role}
                        </h5>
                        <p className="text-xs text-[var(--accent-secondary)] font-medium">
                          {exp.company} • {exp.location}
                        </p>
                      </div>
                      <span className="text-xs font-mono text-slate-400">{exp.duration}</span>
                    </div>
                    <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-300">
                      {exp.responsibilities.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Projects Summary */}
              <div className="space-y-3">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)] flex items-center gap-2">
                  <Code2 size={14} />
                  Key Projects
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PROJECTS_DATA.map((p) => (
                    <div
                      key={p.id}
                      className="p-3.5 rounded-2xl bg-white/[0.025] border border-white/[0.07]"
                    >
                      <div className="font-display font-bold text-white">{p.title}</div>
                      <div className="text-xs text-[var(--accent-secondary)] mb-1">
                        {p.client} ({p.duration})
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">{p.shortDesc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div className="space-y-3">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)] flex items-center gap-2">
                  <GraduationCap size={14} />
                  Education
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {EDUCATION_DATA.map((edu) => (
                    <div
                      key={edu.degree}
                      className="p-3.5 rounded-2xl bg-white/[0.025] border border-white/[0.07]"
                    >
                      <div className="font-display font-bold text-white">{edu.degree}</div>
                      <div className="text-xs text-slate-300 mt-0.5">{edu.institution}</div>
                      <div className="text-xs text-slate-400 mt-1">
                        {edu.duration} • {edu.scoreLabel}: {edu.scoreValue}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Research Publication */}
              <div className="space-y-3">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
                  Research Publication
                </h4>
                {PUBLICATIONS_DATA.map((pub) => (
                  <div
                    key={pub.title}
                    className="p-3.5 rounded-2xl bg-white/[0.025] border border-white/[0.07] space-y-1"
                  >
                    <div className="font-display font-bold text-white">{pub.title}</div>
                    <div className="text-xs text-[var(--accent-secondary)]">
                      {pub.journal} • {pub.publishedDate}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{pub.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
