import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CHAPTERS = [
  { id: 'home', num: '01', label: 'Overview' },
  { id: 'about', num: '02', label: 'Profile' },
  { id: 'experience', num: '03', label: 'Career' },
  { id: 'projects', num: '04', label: 'Case Studies' },
  { id: 'skills', num: '05', label: 'Arsenal' },
  { id: 'contact', num: '06', label: 'Connect' },
];

export default function SectionIndicatorRail() {
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      for (let i = CHAPTERS.length - 1; i >= 0; i--) {
        const el = document.getElementById(CHAPTERS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActive(CHAPTERS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jumpTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <aside
      aria-label="Section Chapter Navigation"
      className="hidden 2xl:flex fixed right-7 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3.5"
    >
      {CHAPTERS.map((chap) => {
        const isActive = active === chap.id;
        return (
          <button
            key={chap.id}
            onClick={() => jumpTo(chap.id)}
            className="group flex items-center gap-3 focus:outline-none"
          >
            <span
              className={`font-mono text-[10px] uppercase tracking-[0.22em] transition-all duration-300 ${
                isActive
                  ? 'opacity-100 text-[var(--accent-primary)] translate-x-0'
                  : 'opacity-0 group-hover:opacity-90 text-slate-400 translate-x-2 group-hover:translate-x-0'
              }`}
            >
              {chap.num} · {chap.label}
            </span>

            <span className="relative flex items-center justify-center w-4 h-4">
              {isActive && (
                <motion.span
                  layoutId="chapter-rail-halo"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  style={{ borderColor: 'var(--accent-primary)' }}
                  className="absolute inset-0 rounded-full border opacity-80"
                />
              )}
              <span
                className={`rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-2 h-2 bg-[var(--accent-primary)] shadow-[0_0_10px_var(--accent-glow)]'
                    : 'w-1.5 h-1.5 bg-white/25 group-hover:bg-white/70'
                }`}
              />
            </span>
          </button>
        );
      })}
    </aside>
  );
}
