import React, { useState, useEffect } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { ArrowUp, Heart, Clock } from 'lucide-react';
import AmbientBackground from './components/AmbientBackground';
import LuxuryPreloader from './components/LuxuryPreloader';
import LuxuryCursor from './components/LuxuryCursor';
import LuxuryClickBurst from './components/LuxuryClickBurst';
import LuxuryMarqueeRibbon from './components/LuxuryMarqueeRibbon';
import SectionIndicatorRail from './components/SectionIndicatorRail';
import ScrollProgressOrb from './components/ScrollProgressOrb';
import CommandPaletteModal from './components/CommandPaletteModal';
import { SectionDivider, Magnetic } from './components/LuxuryPrimitives';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsAndCapabilities from './components/StatsAndCapabilities';
import AboutAndEducation from './components/AboutAndEducation';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';
import ProjectDetailModal from './components/ProjectDetailModal';
import ResumeModal from './components/ResumeModal';
import { PROFILE } from './data/portfolioData';

function LiveLocalTime() {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date());
        setTimeStr(formatted);
      } catch {
        setTimeStr('');
      }
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!timeStr) return null;

  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-[11px] font-mono text-slate-300">
      <Clock size={12} className="text-[var(--accent-primary)] animate-pulse" />
      <span>Coimbatore • {timeStr} IST</span>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('anilraj-portfolio-theme') || 'emerald-cyan';
  });
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('anilraj-portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen relative text-slate-100">
      <LuxuryPreloader />
      <LuxuryCursor />
      <LuxuryClickBurst />
      <AmbientBackground />
      <SectionIndicatorRail />
      <ScrollProgressOrb />
      <Navbar
        theme={theme}
        setTheme={setTheme}
        onOpenResume={() => setResumeOpen(true)}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <main>
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <LuxuryMarqueeRibbon />
        <StatsAndCapabilities />
        <SectionDivider />
        <AboutAndEducation />
        <SectionDivider />
        <ExperienceSection />
        <SectionDivider />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <SectionDivider />
        <SkillsSection />
        <SectionDivider />
        <ContactSection />
      </main>

      <footer className="relative border-t border-white/[0.08] bg-slate-950/75 backdrop-blur-xl overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-primary)]/45 to-transparent"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-slate-400 flex items-center gap-1.5 text-center">
            <span>&copy; {new Date().getFullYear()} {PROFILE.name}. Crafted with</span>
            <Heart size={14} className="text-rose-400 fill-rose-400 animate-pulse" />
            <span>in Coimbatore, India.</span>
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <LiveLocalTime />

            <Magnetic strength={0.22}>
              <motion.button
                whileHover={{ y: -3, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-panel hover:border-[var(--accent-primary)] text-xs font-medium text-slate-200 hover:text-white transition-colors"
              >
                <span>Back to Top</span>
                <ArrowUp size={14} className="text-[var(--accent-primary)]" />
              </motion.button>
            </Magnetic>
          </div>
        </div>
      </footer>

      <CommandPaletteModal
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectProject={setSelectedProject}
        onOpenResume={() => setResumeOpen(true)}
        setTheme={setTheme}
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}
