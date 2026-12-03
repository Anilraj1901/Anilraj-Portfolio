import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  Palette,
  FileText,
  Sparkles,
  Home,
  User,
  Briefcase,
  FolderKanban,
  Cpu,
  Mail,
  Command,
} from 'lucide-react';
import { Magnetic } from './LuxuryPrimitives';

const NAV_LINKS = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'about', label: 'About', Icon: User },
  { id: 'experience', label: 'Experience', Icon: Briefcase },
  { id: 'projects', label: 'Projects', Icon: FolderKanban },
  { id: 'skills', label: 'Skills', Icon: Cpu },
  { id: 'contact', label: 'Contact', Icon: Mail },
];

const THEMES = [
  { id: 'emerald-cyan', label: 'Emerald Cyan', colors: ['#06b6d4', '#10b981'] },
  { id: 'royal-indigo', label: 'Royal Indigo', colors: ['#6366f1', '#a855f7'] },
  { id: 'champagne-gold', label: 'Champagne Gold', colors: ['#f59e0b', '#eab308'] },
  { id: 'crimson-coral', label: 'Crimson Coral', colors: ['#f43f5e', '#fb923c'] },
];

export default function Navbar({ theme, setTheme, onOpenResume, onOpenCommand }) {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);

  const currentTheme = THEMES.find((t) => t.id === theme) || THEMES[0];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_LINKS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4">
      <motion.nav
        initial={{ y: -28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className={`relative mx-auto max-w-7xl rounded-2xl transition-all duration-300 ${
          scrolled
            ? 'glass-panel-blur shadow-2xl shadow-black/60 px-4 py-2.5 sm:px-6'
            : 'bg-slate-950/55 backdrop-blur-md border border-white/[0.07] px-4 py-3 sm:px-6'
        }`}
      >
        {/* Top specular luxury hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />

        <div className="flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <Magnetic strength={0.18}>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home');
              }}
              className="group flex items-center gap-2.5 shrink-0"
            >
              <div className="relative">
                <motion.div
                  whileHover={{ rotate: 180, scale: 1.08 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                  className="w-9 h-9 rounded-xl btn-accent-gradient flex items-center justify-center text-slate-950 font-display font-bold text-sm shadow-lg"
                >
                  AR
                </motion.div>
                <span
                  style={{ borderColor: 'var(--accent-primary)' }}
                  className="pointer-events-none absolute -inset-1 rounded-[14px] border opacity-0 group-hover:opacity-45 scale-90 group-hover:scale-100 transition-all duration-300"
                />
              </div>
              <div className="leading-tight">
                <span className="font-display font-bold text-base sm:text-lg tracking-tight text-white">
                  Anilraj<span className="gradient-text">.dev</span>
                </span>
                <span className="hidden sm:block text-[10px] font-mono uppercase tracking-[0.22em] text-slate-400">
                  Full Stack Engineer
                </span>
              </div>
            </a>
          </Magnetic>

          {/* Desktop Navigation Pills */}
          <div className="hidden lg:flex items-center gap-1 rounded-xl bg-white/[0.03] border border-white/[0.07] p-1">
            {NAV_LINKS.map(({ id, label, Icon }) => {
              const isActive = activeSection === id;
              return (
                <button
                  key={id}
                  onClick={() => handleNavClick(id)}
                  className={`relative px-3.5 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-colors ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-white/[0.09] border border-white/[0.14] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] z-0"
                    />
                  )}
                  <Icon
                    size={14}
                    className={`relative z-10 ${isActive ? 'text-[var(--accent-primary)]' : 'opacity-70'}`}
                  />
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Controls: Command + Theme + Resume + Mobile Toggle */}
          <div className="flex items-center gap-2">
            {/* Command Palette Launcher */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              onClick={onOpenCommand}
              aria-label="Open Command Palette (Ctrl+K)"
              title="Quick Navigation (Ctrl+K / ⌘K)"
              className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] text-slate-300 hover:text-white transition-colors"
            >
              <Command size={14} className="text-[var(--accent-primary)]" />
              <span className="text-[11px] font-mono">K</span>
            </motion.button>

            {/* Theme Accent Picker */}
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => setThemeMenuOpen((prev) => !prev)}
                aria-label="Switch color theme"
                className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] text-slate-200 transition-colors flex items-center gap-2"
              >
                <Palette size={17} className="text-[var(--accent-primary)]" />
                <span className="hidden xl:inline text-xs font-medium text-slate-300">
                  {currentTheme.label.split(' ')[0]}
                </span>
                <span className="hidden sm:flex items-center gap-0.5">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ background: currentTheme.colors[0] }}
                  />
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ background: currentTheme.colors[1] }}
                  />
                </span>
              </motion.button>

              <AnimatePresence>
                {themeMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 mt-2.5 w-52 rounded-2xl glass-panel-blur p-2 shadow-2xl z-50"
                  >
                    <div className="px-2.5 py-1.5 text-[11px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                      <Sparkles size={12} className="text-[var(--accent-primary)]" />
                      Luxury Palette
                    </div>
                    <div className="space-y-1 mt-1">
                      {THEMES.map((t) => (
                        <button
                          key={t.id}
                          onClick={() => {
                            setTheme(t.id);
                            setThemeMenuOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-medium transition-colors ${
                            theme === t.id
                              ? 'bg-white/[0.1] text-white'
                              : 'text-slate-300 hover:bg-white/[0.05]'
                          }`}
                        >
                          <span>{t.label}</span>
                          <span className="flex items-center gap-1">
                            <span
                              className="w-3 h-3 rounded-full"
                              style={{ background: t.colors[0] }}
                            />
                            <span
                              className="w-3 h-3 rounded-full"
                              style={{ background: t.colors[1] }}
                            />
                          </span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Quick Resume Modal Button */}
            <Magnetic strength={0.2}>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={onOpenResume}
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl btn-accent-gradient text-slate-950 font-semibold text-xs sm:text-sm transition-all"
              >
                <FileText size={15} />
                <span>Resume</span>
              </motion.button>
            </Magnetic>

            {/* Mobile Hamburger Button */}
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2.5 rounded-xl bg-white/[0.05] border border-white/[0.08] text-slate-100"
            >
              {mobileOpen ? <X size={19} /> : <Menu size={19} />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="lg:hidden overflow-hidden"
            >
              <div className="pt-4 pb-2 mt-3 border-t border-white/[0.08] grid grid-cols-2 gap-2">
                {NAV_LINKS.map(({ id, label, Icon }) => {
                  const isActive = activeSection === id;
                  return (
                    <button
                      key={id}
                      onClick={() => handleNavClick(id)}
                      className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-white/[0.1] text-white border border-white/[0.12]'
                          : 'bg-white/[0.03] text-slate-300 hover:bg-white/[0.06]'
                      }`}
                    >
                      <Icon
                        size={16}
                        className={isActive ? 'text-[var(--accent-primary)]' : 'text-slate-400'}
                      />
                      {label}
                    </button>
                  );
                })}
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="col-span-2 mt-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl btn-accent-gradient text-slate-950 font-semibold text-sm"
                >
                  <FileText size={16} />
                  Preview & Download Resume
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}
