import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  X,
  ArrowRight,
  Compass,
  FolderKanban,
  Palette,
  FileText,
  Copy,
  Check,
  Sparkles,
} from 'lucide-react';
import { PROFILE, PROJECTS_DATA } from '../data/portfolioData';

const SECTIONS = [
  { id: 'home', label: 'Overview & Orbital Hero', group: 'Navigate' },
  { id: 'about', label: 'About, Clients & Education', group: 'Navigate' },
  { id: 'experience', label: 'Career Experience Timeline', group: 'Navigate' },
  { id: 'projects', label: 'Production Case Studies', group: 'Navigate' },
  { id: 'skills', label: 'Technical Arsenal & Stack', group: 'Navigate' },
  { id: 'contact', label: 'Contact & Direct Message', group: 'Navigate' },
];

const THEMES = [
  { id: 'emerald-cyan', label: 'Emerald Cyan Luxury' },
  { id: 'royal-indigo', label: 'Royal Indigo Obsidian' },
  { id: 'champagne-gold', label: 'Champagne Gold Couture' },
  { id: 'crimson-coral', label: 'Crimson Coral Velvet' },
];

export default function CommandPaletteModal({
  open,
  onClose,
  onSelectProject,
  onOpenResume,
  setTheme,
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const items = useMemo(() => {
    const all = [
      ...SECTIONS.map((s) => ({
        key: `nav-${s.id}`,
        group: s.group,
        label: s.label,
        hint: `#${s.id}`,
        icon: Compass,
        action: () => {
          onClose();
          document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' });
        },
      })),
      ...PROJECTS_DATA.map((p) => ({
        key: `proj-${p.id}`,
        group: 'Case Studies',
        label: `${p.title} — ${p.subtitle}`,
        hint: p.client,
        icon: FolderKanban,
        action: () => {
          onClose();
          onSelectProject(p);
        },
      })),
      ...THEMES.map((t) => ({
        key: `theme-${t.id}`,
        group: 'Luxury Themes',
        label: `Switch Theme: ${t.label}`,
        hint: 'Palette',
        icon: Palette,
        action: () => {
          setTheme(t.id);
          onClose();
        },
      })),
      {
        key: 'action-resume',
        group: 'Quick Actions',
        label: 'Open Interactive Resume Modal',
        hint: 'PDF & Summary',
        icon: FileText,
        action: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        key: 'action-email',
        group: 'Quick Actions',
        label: `Copy Email (${PROFILE.email})`,
        hint: copiedEmail ? 'Copied!' : 'Clipboard',
        icon: copiedEmail ? Check : Copy,
        action: () => {
          navigator.clipboard.writeText(PROFILE.email);
          setCopiedEmail(true);
          setTimeout(() => setCopiedEmail(false), 1600);
        },
      },
    ];

    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [query, copiedEmail, onClose, onSelectProject, onOpenResume, setTheme]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (items.length ? (prev + 1) % items.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          items.length ? (prev - 1 + items.length) % items.length : 0
        );
      } else if (e.key === 'Enter' && items[activeIndex]) {
        e.preventDefault();
        items[activeIndex].action();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, items, activeIndex, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[150] bg-black/75 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl glass-panel-blur luxury-conic-border rounded-3xl overflow-hidden shadow-2xl"
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/[0.08]">
              <Search size={18} className="text-[var(--accent-primary)] shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, open a case study, or switch luxury theme..."
                className="w-full bg-transparent text-sm sm:text-base text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button
                onClick={onClose}
                aria-label="Close Command Palette"
                className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[54vh] overflow-y-auto p-2.5 space-y-1">
              {items.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-400">
                  No matching commands found.
                </div>
              ) : (
                items.map((item, idx) => {
                  const Icon = item.icon;
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={item.key}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.action}
                      className={`relative w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors ${
                        isSelected ? 'text-white' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="cmd-active-row"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-xl bg-white/[0.08] border border-white/[0.12] z-0"
                        />
                      )}

                      <div className="relative z-10 flex items-center gap-3 min-w-0">
                        <span className="w-8 h-8 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center shrink-0 text-[var(--accent-primary)]">
                          <Icon size={15} />
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-medium truncate">
                            {item.label}
                          </div>
                          <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                            {item.group}
                          </div>
                        </div>
                      </div>

                      <div className="relative z-10 flex items-center gap-2 shrink-0 text-xs font-mono text-slate-400">
                        <span>{item.hint}</span>
                        <ArrowRight
                          size={13}
                          className={`transition-transform ${
                            isSelected ? 'translate-x-0.5 text-[var(--accent-primary)]' : 'opacity-40'
                          }`}
                        />
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-5 py-2.5 border-t border-white/[0.07] bg-white/[0.02] flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span className="flex items-center gap-1.5">
                <Sparkles size={12} className="text-[var(--accent-primary)]" />
                Quick Navigation
              </span>
              <span className="hidden sm:inline">↑↓ Navigate • Enter Select • Esc Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
