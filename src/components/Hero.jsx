import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Sparkles,
  Check,
  Copy,
  Eye,
  Terminal,
  Zap,
} from 'lucide-react';
import { SiGithub, SiInstagram, SiFacebook, SiWhatsapp } from 'react-icons/si';
import { FaLinkedinIn } from 'react-icons/fa';
import { PROFILE, HERO_ORBIT_TECHS } from '../data/portfolioData';
import TechIcon from './TechIcon';
import profileImg from '../assets/profile.jpg';
import resumePdf from '../assets/Anilraj_MI.pdf';

const SOCIAL_ICON_MAP = {
  github: SiGithub,
  linkedin: FaLinkedinIn,
  whatsapp: SiWhatsapp,
  instagram: SiInstagram,
  facebook: SiFacebook,
};

export default function Hero({ onOpenResume }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section
      id="home"
      className="relative pt-28 sm:pt-32 lg:pt-36 pb-14 sm:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Editorial Hero Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="lg:col-span-7 space-y-6 text-center lg:text-left"
        >
          {/* Availability & Location Badge */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel text-xs font-medium text-emerald-300 border-emerald-500/25">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              {PROFILE.availability}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.07] text-xs text-slate-300">
              <MapPin size={13} className="text-[var(--accent-primary)]" />
              Coimbatore, India
            </span>
          </div>

          {/* Display Heading */}
          <div className="space-y-3">
            <motion.p
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
              className="text-sm sm:text-base font-mono uppercase tracking-[0.2em] text-slate-400 flex items-center justify-center lg:justify-start gap-2"
            >
              <Sparkles size={15} className="text-[var(--accent-primary)] animate-pulse" />
              Hello, I&apos;m
            </motion.p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-white leading-[1.08]">
              {PROFILE.firstName}{' '}
              <span className="gradient-text relative inline-block">
                {PROFILE.lastName}
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.5, duration: 0.7 }}
                  style={{
                    background:
                      'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))',
                    transformOrigin: 'left',
                  }}
                  className="absolute -bottom-1 left-0 right-0 h-1 rounded-full opacity-70"
                />
              </span>
            </h1>

            {/* Smooth Animated Role Switcher */}
            <div className="h-9 sm:h-11 flex items-center justify-center lg:justify-start overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={roleIndex}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="flex items-center gap-2.5 text-lg sm:text-2xl font-display font-semibold text-slate-200"
                >
                  <Terminal size={20} className="text-[var(--accent-primary)] shrink-0" />
                  <span className="gradient-text">{PROFILE.roles[roleIndex]}</span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Summary Copy */}
          <p className="text-slate-300/90 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
            {PROFILE.summary}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              href="#projects"
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl btn-accent-gradient text-slate-950 font-bold text-sm sm:text-base transition-all"
            >
              <span>Explore Case Studies</span>
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </motion.a>

            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenResume}
              className="group inline-flex items-center gap-2 px-5 py-3.5 rounded-xl glass-panel hover:border-white/20 text-white font-semibold text-sm sm:text-base transition-all"
            >
              <Eye
                size={17}
                className="text-[var(--accent-primary)] transition-transform group-hover:scale-110"
              />
              <span>Detailed Resume</span>
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              href={resumePdf}
              download="Anilraj_MI_Resume.pdf"
              className="group inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.09] text-slate-200 font-medium text-sm sm:text-base transition-all"
            >
              <Download
                size={17}
                className="text-[var(--accent-secondary)] transition-transform group-hover:translate-y-0.5"
              />
              <span>PDF</span>
            </motion.a>
          </div>

          {/* Social Links & Quick Email Copy */}
          <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <div className="flex items-center gap-2">
              {PROFILE.socials.map((s) => {
                const Icon = SOCIAL_ICON_MAP[s.id];
                return (
                  <motion.a
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={`${s.label}: ${s.handle}`}
                    whileHover={{ y: -4, scale: 1.12 }}
                    whileTap={{ scale: 0.92 }}
                    className="group relative w-10 h-10 rounded-xl glass-panel flex items-center justify-center text-slate-300 hover:text-white hover:border-[var(--accent-primary)] transition-colors"
                  >
                    <Icon size={17} className="transition-transform duration-300 group-hover:rotate-6" />
                  </motion.a>
                );
              })}
            </div>

            <div className="h-5 w-px bg-white/10 hidden sm:block" />

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={copyEmail}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.08] text-xs sm:text-sm font-mono text-slate-300 transition-colors"
            >
              <Mail size={14} className="text-[var(--accent-primary)]" />
              <span>{PROFILE.email}</span>
              {copiedEmail ? (
                <Check size={14} className="text-emerald-400" />
              ) : (
                <Copy size={13} className="text-slate-400" />
              )}
            </motion.button>
          </div>
        </motion.div>

        {/* Right Column: Interactive Orbital Portrait HUD */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
          className="lg:col-span-5 flex items-center justify-center"
        >
          <div className="relative w-[300px] h-[300px] sm:w-[370px] sm:h-[370px] flex items-center justify-center">
            {/* Ambient Glow Behind Portrait */}
            <div
              style={{
                background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 68%)',
              }}
              className="absolute inset-4 rounded-full blur-2xl opacity-75 animate-pulse-glow"
            />

            {/* Outer Dashed Ring */}
            <div className="absolute inset-0 rounded-full border border-dashed border-white/15 animate-spin-slow" />

            {/* Inner Glowing Ring */}
            <div
              style={{ borderColor: 'var(--accent-primary)' }}
              className="absolute inset-7 rounded-full border border-opacity-30 opacity-40 animate-spin-reverse-slow"
            />

            {/* Orbiting Tech Stack Icons */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 z-10"
            >
              {HERO_ORBIT_TECHS.map((tech) => {
                const rad = (tech.angle * Math.PI) / 180;
                const radiusPct = 46;
                const left = 50 + radiusPct * Math.cos(rad);
                const top = 50 + radiusPct * Math.sin(rad);
                return (
                  <div
                    key={tech.name}
                    style={{ left: `${left}%`, top: `${top}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                  >
                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
                      whileHover={{ scale: 1.25 }}
                      title={tech.name}
                      className="group w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#0c1428]/95 backdrop-blur-md flex items-center justify-center shadow-xl cursor-pointer border border-white/20 hover:border-[var(--accent-primary)]"
                    >
                      <TechIcon name={tech.name} size={22} />
                    </motion.div>
                  </div>
                );
              })}
            </motion.div>

            {/* Central Profile Portrait */}
            <div className="relative z-10 w-48 h-48 sm:w-56 sm:h-56 rounded-full p-1.5 glass-panel shadow-2xl">
              <div className="w-full h-full rounded-full overflow-hidden relative">
                <img
                  src={profileImg}
                  alt="Anilraj MI"
                  className="w-full h-full object-cover object-top scale-[1.03] transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050811]/45 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Floating Telemetry Badges (Positioned cleanly outside orbit) */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-[#0b1326]/95 backdrop-blur-xl border border-white/15 absolute -bottom-7 -left-8 z-20 shadow-2xl"
            >
              <span className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Zap size={15} />
              </span>
              <div className="text-left leading-tight">
                <div className="text-xs font-bold text-white">4+ Years</div>
                <div className="text-[10px] text-slate-400">Production Full-Stack</div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-[#0b1326]/95 backdrop-blur-xl border border-white/15 absolute -top-5 -right-8 z-20 shadow-2xl"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-primary)] animate-ping" />
              <div className="text-left leading-tight">
                <div className="text-xs font-bold text-white">Close BI</div>
                <div className="text-[10px] text-slate-400">Senior Engineer</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
