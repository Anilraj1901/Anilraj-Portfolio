import React, { useState } from 'react';
import { motion } from 'framer-motion';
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
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3"
      >
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono uppercase tracking-widest text-[var(--accent-primary)]">
          <MessageSquare size={14} className="animate-bounce" />
          Let&apos;s Connect
        </span>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
          Let&apos;s Build Something <span className="gradient-text">Impactful</span>
        </h2>
        <p className="text-slate-400 text-sm sm:text-base">
          Open to Senior Full Stack Engineer opportunities, enterprise architecture consulting, and scalable product builds.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        {/* Left: Direct Contact Cards & Social Grid */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 space-y-4"
        >
          {/* Email Card */}
          <motion.div
            whileHover={{ y: -3 }}
            onClick={() => handleCopy(PROFILE.email, 'email')}
            className="group cursor-pointer glass-panel glass-panel-hover rounded-2xl p-5 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4 min-w-0">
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
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.05] text-xs font-medium text-slate-300 shrink-0">
              {copiedKey === 'email' ? (
                <>
                  <Check size={14} className="text-emerald-400" />
                  <span className="text-emerald-300">Copied</span>
                </>
              ) : (
                <>
                  <Copy size={13} />
                  <span>Copy</span>
                </>
              )}
            </span>
          </motion.div>

          {/* Phone Card */}
          <motion.div
            whileHover={{ y: -3 }}
            onClick={() => handleCopy(PROFILE.phone, 'phone')}
            className="group cursor-pointer glass-panel glass-panel-hover rounded-2xl p-5 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4 min-w-0">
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
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.05] text-xs font-medium text-slate-300 shrink-0">
              {copiedKey === 'phone' ? (
                <>
                  <Check size={14} className="text-emerald-400" />
                  <span className="text-emerald-300">Copied</span>
                </>
              ) : (
                <>
                  <Copy size={13} />
                  <span>Copy</span>
                </>
              )}
            </span>
          </motion.div>

          {/* Location Card */}
          <div className="glass-panel rounded-2xl p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/[0.06] border border-white/[0.1] text-sky-400 flex items-center justify-center shrink-0">
              <MapPin size={21} className="animate-pulse" />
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

          {/* Social Profiles Grid */}
          <div className="glass-panel rounded-2xl p-5 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Connect Across Platforms
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5">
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
          </div>
        </motion.div>

        {/* Right: Interactive Message Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8"
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                Send a Direct Message
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Share your project details, role opportunity, or technical challenge.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="text-xs font-mono uppercase text-slate-300">
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your Name"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.1] focus:border-[var(--accent-primary)] focus:outline-none text-sm text-white placeholder:text-slate-500 transition-colors"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="text-xs font-mono uppercase text-slate-300">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@company.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.1] focus:border-[var(--accent-primary)] focus:outline-none text-sm text-white placeholder:text-slate-500 transition-colors"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-subject" className="text-xs font-mono uppercase text-slate-300">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Senior Full Stack Role / Project Collaboration"
                className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.1] focus:border-[var(--accent-primary)] focus:outline-none text-sm text-white placeholder:text-slate-500 transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="text-xs font-mono uppercase text-slate-300">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell me about your team, timeline, or project goals..."
                className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.1] focus:border-[var(--accent-primary)] focus:outline-none text-sm text-white placeholder:text-slate-500 transition-colors resize-none"
                required
              />
            </div>

            {status.text && (
              <div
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
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl btn-accent-gradient text-slate-950 font-bold text-sm sm:text-base transition-all"
              >
                <span>Send Message</span>
                <Send
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                />
              </motion.button>

              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 font-semibold text-sm transition-colors"
              >
                <SiWhatsapp size={17} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
