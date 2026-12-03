import React from 'react';
import { motion } from 'framer-motion';
import {
  Gem,
  ShieldCheck,
  Radar,
  Truck,
  Snowflake,
  Gauge,
  Disc3,
  Briefcase,
  Layers,
  Users,
  TrendingUp,
  LayoutGrid,
  ServerCog,
  CloudCog,
  Wrench,
  CarFront,
  BookOpenCheck,
} from 'lucide-react';

const ICON_MAP = {
  gem: Gem,
  shield: ShieldCheck,
  radar: Radar,
  truck: Truck,
  snowflake: Snowflake,
  gauge: Gauge,
  disc: Disc3,
  briefcase: Briefcase,
  layers: Layers,
  users: Users,
  trending: TrendingUp,
  layout: LayoutGrid,
  server: ServerCog,
  cloud: CloudCog,
  wrench: Wrench,
  car: CarFront,
  book: BookOpenCheck,
};

/**
 * AnimatedIcon renders domain-specific Lucide icons with tailored Framer Motion
 * continuous micro-animations and interactive hover reactions.
 */
export default function AnimatedIcon({
  type = 'layers',
  size = 24,
  className = '',
  showPulseRing = false,
  gradient = 'from-cyan-400 to-emerald-400',
}) {
  const Icon = ICON_MAP[type] || Layers;

  const getMotionProps = () => {
    switch (type) {
      case 'disc':
        return {
          animate: { rotate: 360 },
          transition: { duration: 10, repeat: Infinity, ease: 'linear' },
        };
      case 'wrench':
        return {
          animate: { rotate: [-10, 12, -10] },
          transition: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
        };
      case 'snowflake':
        return {
          animate: { rotate: [0, 15, -15, 0], scale: [1, 1.08, 1] },
          transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
        };
      case 'gem':
        return {
          animate: { y: [0, -3, 0], rotate: [0, 4, -4, 0], scale: [1, 1.07, 1] },
          transition: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
        };
      case 'radar':
        return {
          animate: { scale: [1, 1.12, 1] },
          transition: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
        };
      case 'truck':
      case 'car':
        return {
          animate: { x: [-2, 3, -2] },
          transition: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' },
        };
      case 'gauge':
        return {
          animate: { rotate: [-8, 10, -8] },
          transition: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' },
        };
      case 'shield':
        return {
          animate: { scale: [1, 1.08, 1] },
          transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
        };
      default:
        return {
          animate: { y: [0, -2.5, 0] },
          transition: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
        };
    }
  };

  const motionProps = getMotionProps();

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      {showPulseRing && (
        <span
          className={`absolute inset-0 rounded-2xl bg-gradient-to-tr ${gradient} opacity-30 animate-radar-ping`}
        />
      )}
      <motion.div
        whileHover={{ scale: 1.18, rotate: 8 }}
        whileTap={{ scale: 0.94 }}
        {...motionProps}
        className="relative z-10 flex items-center justify-center"
      >
        <Icon size={size} strokeWidth={1.9} />
      </motion.div>
    </div>
  );
}
