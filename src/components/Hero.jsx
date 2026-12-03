import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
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
  ChevronDown,
} from 'lucide-react';
import { SiGithub, SiInstagram, SiFacebook, SiWhatsapp } from 'react-icons/si';
import { FaLinkedinIn } from 'react-icons/fa';
import { PROFILE, HERO_ORBIT_TECHS } from '../data/portfolioData';
import TechIcon from './TechIcon';
import { Magnetic, MaskedReveal } from './LuxuryPrimitives';
import profileImg from '../assets/profile.jpg';
import resumePdf from '../assets/Anilraj_MI.pdf';

const SOCIAL_ICON_MAP = {
  github: SiGithub,
  linkedin: FaLinkedinIn,
  whatsapp: SiWhatsapp,
  instagram: SiInstagram,
  facebook: SiFacebook,
};

const TICK_ANGLES = Array.from({ length: 60 }, (_, i) => i * 6);

export default function Hero({ onOpenResume }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [portraitPulses, setPortraitPulses] = useState([]);

  const triggerPortraitPulse = () => {
    const id = Date.now();
    setPortraitPulses((prev) => [...prev.slice(-2), id]);
    setTimeout(() => {
      setPortraitPulses((prev) => prev.filter((p) => p !== id));
    }, 950);
  };

  // 3D Tilt for Orbital Portrait HUD
  const hudRef = useRef(null);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothTiltX = useSpring(tiltX, { stiffness: 180, damping: 22 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 180, damping: 22 });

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

  const handleHudMove = (e) => {
    const el = hudRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    tiltX.set(-py * 12);
    tiltY.set(px * 12);
  };

  const handleHudLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <section
      id="home"
      className="relative pt-28 sm:pt-32 lg:pt-36 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Editorial Hero Copy */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-6 text-center lg:text-left"
        >
          {/* Availability & Location Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5"
          >
            <span className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-panel luxury-moving-border text-xs font-medium text-emerald-300 border-emerald-500/25 shadow-[0_0_24px_-6px_rgba(16,185,129,0.4)]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              <span>{PROFILE.availability}</span>
              <span className="flex items-end gap-[2px] h-3 ml-0.5" aria-hidden="true">
                {[0.5, 1, 0.7].map((h, i) => (
                  <motion.span
                    key={i}
                    animate={{ scaleY: [0.4, 1, 0.45] }}
                    transition={{
                      duration: 1.1,
                      delay: i * 0.2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    style={{ originY: 1, height: `${h * 10}px` }}
                    className="w-[2px] rounded-full bg-emerald-400/80"
                  />
                ))}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs text-slate-300">
              <MapPin size={13} className="text-[var(--accent-primary)]" />
              Coimbatore, India
            </span>
          </motion.div>

          {/* Display Heading */}
          <div className="space-y-3">
            <MaskedReveal delay={0.18}>
              <p className="text-sm sm:text-base font-mono uppercase tracking-[0.22em] text-slate-400 flex items-center justify-center lg:justify-start gap-2">
                <Sparkles size={15} className="text-[var(--accent-primary)] animate-pulse" />
                Hello, I&apos;m
              </p>
            </MaskedReveal>

            <MaskedReveal delay={0.26}>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-white leading-[1.08]">
                {PROFILE.firstName}{' '}
                <span className="gradient-text-shimmer relative inline-block">
                  {PROFILE.lastName}
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.7, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      background:
                        'linear-gradient(90deg, var(--accent-primary), #ffffff, var(--accent-secondary))',
                      transformOrigin: 'left',
                    }}
                    className="absolute -bottom-1 left-0 right-0 h-[3px] rounded-full opacity-80"
                  />
                </span>
              </h1>
            </MaskedReveal>

            {/* Smooth Animated Role Switcher */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="h-9 sm:h-11 flex items-center justify-center lg:justify-start overflow-hidden"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={roleIndex}
                  initial={{ y: 22, opacity: 0, filter: 'blur(4px)' }}
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                  exit={{ y: -22, opacity: 0, filter: 'blur(4px)' }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center gap-2.5 text-lg sm:text-2xl font-display font-semibold text-slate-200"
                >
                  <Terminal size={20} className="text-[var(--accent-primary)] shrink-0" />
                  <span className="gradient-text">{PROFILE.roles[roleIndex]}</span>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Summary Copy */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="text-slate-300/90 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0"
          >
            {PROFILE.summary}
          </motion.p>

          {/* Compact Live Telemetry Highlights Strip */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.55 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-[11px] sm:text-xs font-mono"
          >
            {[
              { label: '10K+ Live Tracking Users', dot: 'bg-cyan-400' },
              { label: '30% Faster Load Time', dot: 'bg-emerald-400' },
              { label: '₹10L+ Automated Recovery', dot: 'bg-amber-400' },
            ].map((item) => (
              <span
                key={item.label}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-white/[0.03] border border-white/[0.07] text-slate-300"
              >
                <span className={`w-1.5 h-1.5 rounded-full ${item.dot} animate-pulse`} />
                {item.label}
              </span>
            ))}
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1"
          >
            <Magnetic strength={0.22}>
              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                href="#projects"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl btn-accent-gradient btn-luxury-gleam text-slate-950 font-bold text-sm sm:text-base transition-all"
              >
                <span>Explore Case Studies</span>
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </motion.a>
            </Magnetic>

            <Magnetic strength={0.18}>
              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={onOpenResume}
                className="group inline-flex items-center gap-2 px-5 py-3.5 rounded-xl glass-panel hover:border-white/25 text-white font-semibold text-sm sm:text-base transition-all"
              >
                <Eye
                  size={17}
                  className="text-[var(--accent-primary)] transition-transform group-hover:scale-110"
                />
                <span>Detailed Resume</span>
              </motion.button>
            </Magnetic>

            <Magnetic strength={0.18}>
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
            </Magnetic>
          </motion.div>

          {/* Social Links & Quick Email Copy */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.6 }}
            className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3"
          >
            <div className="flex items-center gap-2">
              {PROFILE.socials.map((s, idx) => {
                const Icon = SOCIAL_ICON_MAP[s.id];
                return (
                  <Magnetic key={s.id} strength={0.28}>
                    <motion.a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      title={`${s.label}: ${s.handle}`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.68 + idx * 0.05 }}
                      whileHover={{ y: -4, scale: 1.12 }}
                      whileTap={{ scale: 0.92 }}
                      className="group relative w-10 h-10 rounded-xl glass-panel flex items-center justify-center text-slate-300 hover:text-white hover:border-[var(--accent-primary)] transition-colors"
                    >
                      <Icon size={17} className="transition-transform duration-300 group-hover:rotate-6" />
                    </motion.a>
                  </Magnetic>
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
          </motion.div>
        </motion.div>

        {/* Right Column: Interactive 3D Tilt Orbital Portrait HUD */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex items-center justify-center"
        >
          <motion.div
            ref={hudRef}
            onPointerMove={handleHudMove}
            onPointerLeave={handleHudLeave}
            style={{
              transformPerspective: 1000,
              rotateX: smoothTiltX,
              rotateY: smoothTiltY,
            }}
            className="relative w-[300px] h-[300px] sm:w-[375px] sm:h-[375px] flex items-center justify-center"
          >
            {/* Ambient Glow Behind Portrait */}
            <div
              style={{
                background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 66%)',
              }}
              className="absolute inset-4 rounded-full blur-2xl opacity-80 animate-pulse-glow"
            />

            {/* Precision Horology-Style Degree Ticks Ring */}
            <motion.svg
              viewBox="0 0 200 200"
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-[-10px] w-[calc(100%+20px)] h-[calc(100%+20px)] pointer-events-none opacity-65"
            >
              {TICK_ANGLES.map((angle, i) => {
                const isMajor = i % 5 === 0;
                const rad = (angle * Math.PI) / 180;
                const r1 = isMajor ? 92 : 95;
                const r2 = 98;
                return (
                  <line
                    key={angle}
                    x1={100 + r1 * Math.cos(rad)}
                    y1={100 + r1 * Math.sin(rad)}
                    x2={100 + r2 * Math.cos(rad)}
                    y2={100 + r2 * Math.sin(rad)}
                    stroke={isMajor ? 'var(--accent-primary)' : 'rgba(255,255,255,0.22)'}
                    strokeWidth={isMajor ? 1.4 : 0.7}
                    strokeLinecap="round"
                  />
                );
              })}
              {/* Luminous Sweep Arc */}
              <circle
                cx="100"
                cy="100"
                r="86"
                fill="none"
                stroke="var(--accent-primary)"
                strokeWidth="1.2"
                strokeDasharray="65 480"
                strokeLinecap="round"
                opacity="0.7"
              />
            </motion.svg>

            {/* Outer Dashed Ring */}
            <div className="absolute inset-0 rounded-full border border-dashed border-white/15 animate-spin-slow" />

            {/* Inner Glowing Ring */}
            <div
              style={{ borderColor: 'var(--accent-primary)' }}
              className="absolute inset-7 rounded-full border border-opacity-30 opacity-45 animate-spin-reverse-slow"
            />

            {/* Secondary Counter-Rotating Gyroscope Arcs */}
            <motion.svg
              viewBox="0 0 200 200"
              animate={{ rotate: -360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-4 w-[calc(100%-32px)] h-[calc(100%-32px)] pointer-events-none opacity-65"
            >
              <circle
                cx="100"
                cy="100"
                r="82"
                fill="none"
                stroke="var(--accent-secondary)"
                strokeWidth="0.9"
                strokeDasharray="36 160"
                strokeLinecap="round"
              />
              <circle cx="100" cy="18" r="2.2" fill="var(--accent-primary)" />
              <circle cx="100" cy="182" r="2" fill="var(--accent-secondary)" />
            </motion.svg>

            {/* Orbiting Tech Stack Icons */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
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
                      transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
                      whileHover={{ scale: 1.28, boxShadow: '0 0 24px var(--accent-glow)' }}
                      title={tech.name}
                      className="group w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#0a1022]/95 backdrop-blur-md flex items-center justify-center shadow-xl cursor-pointer border border-white/20 hover:border-[var(--accent-primary)] transition-colors"
                    >
                      <TechIcon name={tech.name} size={22} />
                    </motion.div>
                  </div>
                );
              })}
            </motion.div>

            {/* Click-to-Pulse Aura Waves */}
            <AnimatePresence>
              {portraitPulses.map((id) => (
                <motion.div
                  key={id}
                  initial={{ scale: 0.72, opacity: 0.8 }}
                  animate={{ scale: 1.55, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  style={{ borderColor: 'var(--accent-primary)' }}
                  className="pointer-events-none absolute w-56 h-56 rounded-full border-2 z-0"
                />
              ))}
            </AnimatePresence>

            {/* Central Profile Portrait with Luxury Metallic Rim & Holographic Sweep */}
            <motion.div
              onClick={triggerPortraitPulse}
              whileHover={{ scale: 1.035 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              title="Click for pulse wave"
              className="group cursor-pointer relative z-10 w-48 h-48 sm:w-56 sm:h-56 rounded-full p-[3px] bg-gradient-to-br from-white/40 via-[var(--accent-primary)]/55 to-white/10 shadow-[0_24px_65px_-14px_var(--accent-glow)]"
            >
              <div className="w-full h-full rounded-full p-1 bg-[#060a16]">
                <div className="w-full h-full rounded-full overflow-hidden relative">
                  <img
                    src={profileImg}
                    alt="Anilraj MI"
                    className="w-full h-full object-cover object-top scale-[1.03] transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04060e]/50 via-transparent to-white/10 pointer-events-none" />
                  {/* Holographic lens flare sweep */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-[150%] transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-22deg]"
                  />
                </div>
              </div>
            </motion.div>

            {/* Floating Telemetry Badges */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ scale: 1.06 }}
              className="hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl glass-panel border border-white/15 absolute -bottom-7 -left-8 z-20 shadow-2xl"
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
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ scale: 1.06 }}
              className="hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl glass-panel border border-white/15 absolute -top-5 -right-8 z-20 shadow-2xl"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-primary)] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[var(--accent-primary)]" />
              </span>
              <div className="text-left leading-tight">
                <div className="text-xs font-bold text-white">Close BI</div>
                <div className="text-[10px] text-slate-400">Senior Engineer</div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Subtle Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.7 }}
        className="hidden sm:flex flex-col items-center justify-center mt-10 lg:mt-12"
      >
        <a
          href="#about"
          className="group flex flex-col items-center gap-2 text-[10px] font-mono uppercase tracking-[0.28em] text-slate-400 hover:text-white transition-colors"
        >
          <span>Scroll to Explore</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-6 h-9 rounded-full border border-white/15 group-hover:border-[var(--accent-primary)] flex items-start justify-center p-1.5 transition-colors"
          >
            <motion.span
              animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1 h-2 rounded-full bg-[var(--accent-primary)]"
            />
          </motion.div>
          <ChevronDown size={13} className="text-[var(--accent-primary)] opacity-70" />
        </a>
      </motion.div>
    </section>
  );
}
