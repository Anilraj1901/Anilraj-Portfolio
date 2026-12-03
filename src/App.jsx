import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Heart } from 'lucide-react';
import AmbientBackground from './components/AmbientBackground';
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

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('anilraj-portfolio-theme') || 'emerald-cyan';
  });
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('anilraj-portfolio-theme', theme);
  }, [theme]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen relative text-slate-100">
      <AmbientBackground />
      <Navbar
        theme={theme}
        setTheme={setTheme}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main>
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <StatsAndCapabilities />
        <AboutAndEducation />
        <ExperienceSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <SkillsSection />
        <ContactSection />
      </main>

      <footer className="border-t border-white/[0.07] bg-slate-950/60 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-slate-400 flex items-center gap-1.5 text-center">
            <span>&copy; {new Date().getFullYear()} {PROFILE.name}. Crafted with</span>
            <Heart size={14} className="text-rose-400 fill-rose-400 animate-pulse" />
            <span>in Coimbatore, India.</span>
          </p>

          <motion.button
            whileHover={{ y: -3, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-panel text-xs font-medium text-slate-200 hover:text-white"
          >
            <span>Back to Top</span>
            <ArrowUp size={14} className="text-[var(--accent-primary)]" />
          </motion.button>
        </div>
      </footer>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
