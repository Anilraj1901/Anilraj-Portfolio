import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Send,
  MessageSquare,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { SiGithub, SiInstagram, SiFacebook, SiWhatsapp } from 'react-icons/si';
import { FaLinkedinIn } from 'react-icons/fa';
import { PROFILE } from '../data/portfolioData';
import { SpotlightCard, Magnetic } from './LuxuryPrimitives';

const SOCIAL_ICON_MAP = {
  github: SiGithub,
  linkedin: FaLinkedinIn,
  whatsapp: SiWhatsapp,
  instagram: SiInstagram,
  facebook: SiFacebook,
};

export default function ContactSection() {
  const [copiedKey, setCopiedKey] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });

  const handleCopy = (value, key) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({ type: 'error', text: 'Please fill in your name, email, and message.' });
      return;
    }

    const subject = encodeURIComponent(
      formData.subject.trim() || `Portfolio Inquiry from ${formData.name.trim()}`
    );
    const body = encodeURIComponent(
      `Hi Anilraj,\n\nName: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;

    setStatus({
      type: 'success',
      text: 'Opening your email client with the message pre-filled! You can also reach me directly via WhatsApp or Email.',
    });
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3"
      >
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.09] text-xs font-mono uppercase tracking-[0.2em] text-[var(--accent-primary)]">
          <MessageSquare size={14} className="animate-bounce" />
          Let&apos;s Connect
        </span>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
          Let&apos;s Build Something{' '}
          <span className="font-editorial text-4xl sm:text-5xl lg:text-6xl gradient-text font-normal">
            Impactful
          </span>
        </h2>
        <p className="text-slate-400 text-sm sm:text-base">
          Open to Senior Full Stack Engineer opportunities, enterprise architecture consulting, and scalable product builds.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        {/* Left: Direct Contact Cards & Social Grid */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 space-y-4"
        >
          {/* Email Card */}
          <SpotlightCard
            whileHover={{ y: -3 }}
            onClick={() => handleCopy(PROFILE.email, 'email')}
            data-cursor="interactive"
            className="group cursor-pointer glass-panel glass-panel-hover rounded-2xl p-5 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4 min-w-0 relative z-10">
              <div className="w-12 h-12 rounded-2xl btn-accent-gradient text-slate-950 flex items-center justify-center shrink-0">
                <Mail size={21} className="transition-transform group-hover:scale-110" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Email Address
                </div>
                <div className="text-sm sm:text-base font-semibold text-white truncate">
                  {PROFILE.email}
                </div>
              </div>
            </div>
            <span className="relative z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.05] text-xs font-medium text-slate-300 shrink-0">
              <AnimatePresence mode="wait">
                {copiedKey === 'email' ? (
                  <motion.span
                    key="copied-email"
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.85, opacity: 0 }}
                    className="inline-flex items-center gap-1.5 text-emerald-300"
                  >
                    <Check size={14} className="text-emerald-400" />
                    <span>Copied!</span>
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy-email"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="inline-flex items-center gap-1.5"
                  >
                    <Copy size={13} />
                    <span>Copy</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
          </SpotlightCard>

          {/* Phone Card */}
          <SpotlightCard
            whileHover={{ y: -3 }}
            onClick={() => handleCopy(PROFILE.phone, 'phone')}
            data-cursor="interactive"
            className="group cursor-pointer glass-panel glass-panel-hover rounded-2xl p-5 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4 min-w-0 relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-white/[0.06] border border-white/[0.1] text-[var(--accent-secondary)] flex items-center justify-center shrink-0">
                <Phone size={21} className="transition-transform group-hover:rotate-12" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Phone / WhatsApp
                </div>
                <div className="text-sm sm:text-base font-semibold text-white">
                  {PROFILE.phoneDisplay}
                </div>
              </div>
            </div>
            <span className="relative z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.05] text-xs font-medium text-slate-300 shrink-0">
              <AnimatePresence mode="wait">
                {copiedKey === 'phone' ? (
                  <motion.span
                    key="copied-phone"
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.85, opacity: 0 }}
                    className="inline-flex items-center gap-1.5 text-emerald-300"
                  >
                    <Check size={14} className="text-emerald-400" />
                    <span>Copied!</span>
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy-phone"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="inline-flex items-center gap-1.5"
                  >
                    <Copy size={13} />
                    <span>Copy</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
          </SpotlightCard>

          {/* Location Card */}
          <SpotlightCard className="glass-panel rounded-2xl p-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 relative z-10">
              <div className="relative w-12 h-12 rounded-2xl bg-white/[0.06] border border-white/[0.1] text-sky-400 flex items-center justify-center shrink-0">
                <span className="absolute inset-0 rounded-2xl border border-sky-400/40 animate-radar-ping" />
                <MapPin size={21} className="relative z-10 animate-pulse" />
              </div>
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Location
                </div>
                <div className="text-sm sm:text-base font-semibold text-white">
                  {PROFILE.location}
                </div>
              </div>
            </div>
            <span className="relative z-10 hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-mono text-emerald-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Replies &lt; 24h
            </span>
          </SpotlightCard>

          {/* Social Profiles Grid */}
          <SpotlightCard className="glass-panel rounded-2xl p-5 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-400 relative z-10">
              Connect Across Platforms
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5 relative z-10">
              {PROFILE.socials.map((s) => {
                const Icon = SOCIAL_ICON_MAP[s.id];
                return (
                  <motion.a
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="group flex items-center justify-between gap-2 p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.07] hover:border-[var(--accent-primary)] transition-all"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        size={17}
                        className="text-[var(--accent-primary)] shrink-0 transition-transform group-hover:scale-110"
                      />
                      <span className="text-xs sm:text-sm font-medium text-slate-200 truncate">
                        {s.label}
                      </span>
                    </div>
                    <ExternalLink size={12} className="text-slate-500 group-hover:text-white shrink-0" />
                  </motion.a>
                );
              })}
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Right: Interactive Message Form */}
        <SpotlightCard
          showCorners
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="group lg:col-span-7 glass-panel luxury-conic-border rounded-3xl p-6 sm:p-8"
        >
          <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  Send a Direct Message
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Share your project details, role opportunity, or technical challenge.
                </p>
              </div>

              {/* Rotating Luxury Availability Stamp */}
              <div className="hidden sm:flex relative w-14 h-14 items-center justify-center shrink-0">
                <motion.svg
                  viewBox="0 0 100 100"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                  className="w-full h-full opacity-70"
                >
                  <defs>
                    <path
                      id="contactSealPath"
                      d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text
                    fill="var(--accent-primary)"
                    fontSize="10.2"
                    fontFamily="JetBrains Mono, monospace"
                    letterSpacing="2.2"
                  >
                    <textPath href="#contactSealPath">
                      AVAILABLE • SENIOR DEV •
                    </textPath>
                  </text>
                </motion.svg>
                <span className="absolute w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="group/input relative space-y-1.5">
                <label htmlFor="contact-name" className="text-xs font-mono uppercase text-slate-300">
                  Full Name
                </label>
                <div className="relative">
                  <input
                    id="contact-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your Name"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.1] focus:border-[var(--accent-primary)] focus:bg-white/[0.06] focus:outline-none text-sm text-white placeholder:text-slate-500 transition-all"
                    required
                  />
                  <span
                    style={{ background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))' }}
                    className="pointer-events-none absolute left-3 right-3 bottom-0 h-[2px] rounded-full scale-x-0 group-focus-within/input:scale-x-100 transition-transform duration-300 origin-center"
                  />
                </div>
              </div>
              <div className="group/input relative space-y-1.5">
                <label htmlFor="contact-email" className="text-xs font-mono uppercase text-slate-300">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    id="contact-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.1] focus:border-[var(--accent-primary)] focus:bg-white/[0.06] focus:outline-none text-sm text-white placeholder:text-slate-500 transition-all"
                    required
                  />
                  <span
                    style={{ background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))' }}
                    className="pointer-events-none absolute left-3 right-3 bottom-0 h-[2px] rounded-full scale-x-0 group-focus-within/input:scale-x-100 transition-transform duration-300 origin-center"
                  />
                </div>
              </div>
            </div>

            <div className="group/input relative space-y-1.5">
              <label htmlFor="contact-subject" className="text-xs font-mono uppercase text-slate-300">
                Subject
              </label>
              <div className="relative">
                <input
                  id="contact-subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Senior Full Stack Role / Project Collaboration"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.1] focus:border-[var(--accent-primary)] focus:bg-white/[0.06] focus:outline-none text-sm text-white placeholder:text-slate-500 transition-all"
                />
                <span
                  style={{ background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))' }}
                  className="pointer-events-none absolute left-3 right-3 bottom-0 h-[2px] rounded-full scale-x-0 group-focus-within/input:scale-x-100 transition-transform duration-300 origin-center"
                />
              </div>
            </div>

            <div className="group/input relative space-y-1.5">
              <label htmlFor="contact-message" className="text-xs font-mono uppercase text-slate-300">
                Message
              </label>
              <div className="relative">
                <textarea
                  id="contact-message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your team, timeline, or project goals..."
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.1] focus:border-[var(--accent-primary)] focus:bg-white/[0.06] focus:outline-none text-sm text-white placeholder:text-slate-500 transition-all resize-none"
                  required
                />
                <span
                  style={{ background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))' }}
                  className="pointer-events-none absolute left-3 right-3 bottom-1.5 h-[2px] rounded-full scale-x-0 group-focus-within/input:scale-x-100 transition-transform duration-300 origin-center"
                />
              </div>
            </div>

            <AnimatePresence>
              {status.text && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className={`p-3.5 rounded-xl flex items-start gap-2.5 text-xs sm:text-sm ${
                    status.type === 'error'
                      ? 'bg-rose-500/15 border border-rose-500/30 text-rose-200'
                      : 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-200'
                  }`}
                >
                  {status.type === 'error' ? (
                    <AlertCircle size={17} className="shrink-0 mt-0.5" />
                  ) : (
                    <CheckCircle2 size={17} className="shrink-0 mt-0.5" />
                  )}
                  <span>{status.text}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-3">
              <Magnetic strength={0.2}>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl btn-accent-gradient btn-luxury-gleam text-slate-950 font-bold text-sm sm:text-base transition-all"
                >
                  <span>Send Message</span>
                  <Send
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                  />
                </motion.button>
              </Magnetic>

              <Magnetic strength={0.18}>
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 font-semibold text-sm transition-colors"
                >
                  <SiWhatsapp size={17} />
                  <span>Chat on WhatsApp</span>
                </a>
              </Magnetic>
            </div>
          </form>
        </SpotlightCard>
      </div>
    </section>
  );
}
