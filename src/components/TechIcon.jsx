import React from 'react';
import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiPython,
  SiNodedotjs,
  SiNestjs,
  SiExpress,
  SiFastapi,
  SiPostgresql,
  SiPrisma,
  SiRedis,
  SiRabbitmq,
  SiMongodb,
  SiMongoose,
  SiSequelize,
  SiDocker,
  SiLinux,
  SiGit,
  SiGooglemaps,
  SiBootstrap,
  SiJquery,
  SiPug,
  SiHtml5,
  SiCss,
  SiSocketdotio,
  SiGithubactions,
  SiNginx,
  SiJsonwebtokens,
  SiJson,
  SiNpm,
  SiArduino,
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa';
import { Webhook, Layers, HardDrive, Radio, Globe } from 'lucide-react';

const TECH_META = {
  'React.js': { Icon: SiReact, color: '#61DAFB', anim: 'spin-slow' },
  TypeScript: { Icon: SiTypescript, color: '#3178C6', anim: 'pop' },
  JavaScript: { Icon: SiJavascript, color: '#F7DF1E', anim: 'pop' },
  Python: { Icon: SiPython, color: '#3776AB', anim: 'bob' },
  'Node.js': { Icon: SiNodedotjs, color: '#5FA04E', anim: 'bob' },
  NestJS: { Icon: SiNestjs, color: '#E0234E', anim: 'pulse' },
  'Express.js': { Icon: SiExpress, color: '#E2E8F0', anim: 'pop' },
  FastAPI: { Icon: SiFastapi, color: '#009688', anim: 'pulse' },
  'REST APIs': { Icon: Webhook, color: '#38BDF8', anim: 'spin-hover' },
  WebSockets: { Icon: Radio, color: '#22D3EE', anim: 'pulse' },
  'Socket.io': { Icon: SiSocketdotio, color: '#F8FAFC', anim: 'pulse' },
  JWT: { Icon: SiJsonwebtokens, color: '#FB015B', anim: 'pop' },
  JSON: { Icon: SiJson, color: '#94A3B8', anim: 'pop' },
  AJAX: { Icon: Globe, color: '#38BDF8', anim: 'bob' },
  PostgreSQL: { Icon: SiPostgresql, color: '#4169E1', anim: 'bob' },
  Prisma: { Icon: SiPrisma, color: '#2D3748', lightColor: '#94A3B8', anim: 'pop' },
  Redis: { Icon: SiRedis, color: '#FF4438', anim: 'pulse' },
  BullMQ: { Icon: Layers, color: '#F43F5E', anim: 'bob' },
  RabbitMQ: { Icon: SiRabbitmq, color: '#FF6600', anim: 'bob' },
  MongoDB: { Icon: SiMongodb, color: '#47A248', anim: 'bob' },
  Sequelize: { Icon: SiSequelize, color: '#52B0E7', anim: 'pop' },
  Mongoose: { Icon: SiMongoose, color: '#AA2222', anim: 'pop' },
  Docker: { Icon: SiDocker, color: '#2496ED', anim: 'bob' },
  AWS: { Icon: FaAws, color: '#FF9900', anim: 'bob' },
  'AWS S3': { Icon: HardDrive, color: '#F59E0B', anim: 'bob' },
  Nginx: { Icon: SiNginx, color: '#009639', anim: 'pop' },
  'CI/CD': { Icon: SiGithubactions, color: '#2088FF', anim: 'spin-hover' },
  Linux: { Icon: SiLinux, color: '#FCC624', anim: 'pop' },
  Git: { Icon: SiGit, color: '#F05032', anim: 'pop' },
  NPM: { Icon: SiNpm, color: '#CB3837', anim: 'pop' },
  'Google Maps API': { Icon: SiGooglemaps, color: '#4285F4', anim: 'pulse' },
  Bootstrap: { Icon: SiBootstrap, color: '#7952B3', anim: 'pop' },
  jQuery: { Icon: SiJquery, color: '#0769AD', anim: 'pop' },
  Pug: { Icon: SiPug, color: '#A86454', anim: 'bob' },
  HTML5: { Icon: SiHtml5, color: '#E34F26', anim: 'pop' },
  CSS3: { Icon: SiCss, color: '#1572B6', anim: 'pop' },
  Arduino: { Icon: SiArduino, color: '#00979D', anim: 'bob' },
};

export default function TechIcon({ name, size = 18, className = '', alwaysAnimate = false }) {
  const meta = TECH_META[name] || { Icon: Webhook, color: '#38BDF8', anim: 'pop' };
  const IconComp = meta.Icon;
  const color = meta.lightColor || meta.color;

  const animClass =
    alwaysAnimate && meta.anim === 'spin-slow'
      ? 'animate-spin-slow'
      : alwaysAnimate && meta.anim === 'bob'
      ? 'animate-float-slow'
      : '';

  return (
    <span
      className={`inline-flex items-center justify-center transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6 ${animClass} ${className}`}
      style={{ color }}
      aria-hidden="true"
    >
      <IconComp size={size} />
    </span>
  );
}
