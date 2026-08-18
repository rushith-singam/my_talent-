import { useMemo, useRef, useEffect, useState } from 'react';
import type { Role } from '@/data/roles';

/**
 * Animated AI assistant character — a modern, professional 3D-style
 * representation built with layered SVG + CSS animations.
 * Each role gets its own color identity and iconography.
 */

type AICharacterProps = {
  role: Role;
  size?: 'sm' | 'md' | 'lg';
  talking?: boolean;
};

export default function AICharacter({ role, size = 'lg', talking = false }: AICharacterProps) {
  const sizes = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44',
  };
  const s = sizes[size];

  const blinkRef = useRef<SVGGElement | null>(null);
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 150);
    }, Math.random() * 2000 + 2600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`${s} relative select-none`}>
      {/* Outer glow ring */}
      <div
        className="absolute inset-0 rounded-full blur-xl opacity-40 animate-pulse-slow"
        style={{ background: `radial-gradient(circle, ${role.glow} 0%, transparent 60%)` }}
      />

      {/* Orbital rings */}
      <svg
        className="absolute inset-0 w-full h-full animate-spin-slow"
        viewBox="0 0 100 100"
        aria-hidden="true"
      >
        <ellipse cx="50" cy="50" rx="48" ry="20" fill="none" stroke={role.accent} strokeOpacity="0.25" strokeWidth="0.8" transform="rotate(-15 50 50)" />
      </svg>
      <svg
        className="absolute inset-0 w-full h-full animate-spin-slower"
        viewBox="0 0 100 100"
        aria-hidden="true"
      >
        <ellipse cx="50" cy="50" rx="47" ry="18" fill="none" stroke={role.accent} strokeOpacity="0.18" strokeWidth="0.7" transform="rotate(25 50 50)" />
      </svg>

      {/* Main character body */}
      <div className="absolute inset-0 grid place-items-center animate-float-slow">
        <svg viewBox="0 0 120 120" className="w-[85%] h-[85%] drop-shadow-2xl">
          <defs>
            <radialGradient id={`bg-${role.id}`} cx="38%" cy="32%" r="75%">
              <stop offset="0%" stopColor={role.accent} stopOpacity="0.28" />
              <stop offset="100%" stopColor={role.accent} stopOpacity="0.06" />
            </radialGradient>
            <linearGradient id={`body-${role.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e2a4a" />
              <stop offset="100%" stopColor="#0d152b" />
            </linearGradient>
            <linearGradient id={`head-${role.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#23325a" />
              <stop offset="100%" stopColor="#131f40" />
            </linearGradient>
            <radialGradient id={`cap-${role.id}`} cx="45%" cy="35%" r="65%">
              <stop offset="0%" stopColor={role.accent} stopOpacity="0.5" />
              <stop offset="100%" stopColor={role.accent} stopOpacity="0.12" />
            </radialGradient>
            <filter id={`glow-${role.id}`} x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Background halo */}
          <circle cx="60" cy="60" r="54" fill={`url(#bg-${role.id})`} />

          {/* Body */}
          <g className="animate-body-bob">
            <ellipse cx="60" cy="92" rx="26" ry="18" fill={`url(#body-${role.id})`} stroke={role.accent} strokeOpacity="0.35" strokeWidth="1.2" />
            {/* Shoulder line */}
            <path d="M42 84 Q60 78 78 84" fill="none" stroke={role.accent} strokeOpacity="0.3" strokeWidth="1" />
            {/* Torso glow */}
            <circle cx="60" cy="86" r="12" fill={role.accent} fillOpacity="0.08" filter={`url(#glow-${role.id})`} />
          </g>

          {/* Head */}
          <g ref={blinkRef} className="animate-head-move">
            {/* Neck */}
            <rect x="55" y="66" width="10" height="10" rx="3" fill="#0d152b" />
            {/* Head capsule */}
            <ellipse cx="60" cy="48" rx="21" ry="23" fill={`url(#head-${role.id})`} stroke={role.accent} strokeOpacity="0.4" strokeWidth="1.5" />
            {/* Cap / visor */}
            <path d="M39 44 Q60 28 81 44 Q60 40 39 44 Z" fill={`url(#cap-${role.id})`} />
            <path d="M41 46 Q60 33 79 46" fill="none" stroke={role.accent} strokeOpacity="0.6" strokeWidth="1.2" />
            <circle cx="66" cy="41" r="2" fill={role.accent} fillOpacity="0.8" filter={`url(#glow-${role.id})`} />

            {/* Eyes */}
            <g className={blink ? 'ai-eyes-blink' : ''}>
              <ellipse cx="52" cy="50" rx="3.4" ry={blink ? 0.4 : 3.4} fill="#e8eef9" />
              <ellipse cx="68" cy="50" rx="3.4" ry={blink ? 0.4 : 3.4} fill="#e8eef9" />
              <circle cx="53" cy="49.5" r="1.4" fill="#3b82f6" />
              <circle cx="69" cy="49.5" r="1.4" fill="#3b82f6" />
              <circle cx="53.8" cy="48.6" r="0.5" fill="#fff" />
              <circle cx="69.8" cy="48.6" r="0.5" fill="#fff" />
            </g>

            {/* Mouth - subtle smile, animates when talking */}
            <g className={talking ? 'animate-talk' : ''}>
              <path
                d={talking ? 'M55 61 Q60 65 65 61' : 'M55 60 Q60 64 65 60'}
                fill="none"
                stroke="#7ea4d8"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </g>

            {/* Head side accents */}
            <circle cx="42" cy="54" r="1.8" fill={role.accent} fillOpacity="0.5" />
            <circle cx="78" cy="54" r="1.8" fill={role.accent} fillOpacity="0.5" />
          </g>

          {/* Hands */}
          <g className="animate-hands">
            <circle cx="34" cy="82" r="4" fill={`url(#head-${role.id})`} stroke={role.accent} strokeOpacity="0.3" strokeWidth="0.8">
              <animate attributeName="cy" values="82;80;82" dur="4s" repeatCount="indefinite" />
            </circle>
            <circle cx="86" cy="82" r="4" fill={`url(#head-${role.id})`} stroke={role.accent} strokeOpacity="0.3" strokeWidth="0.8">
              <animate attributeName="cy" values="82;80;82" dur="4.3s" repeatCount="indefinite" />
            </circle>
          </g>

          {/* Role icon badge */}
          <g>
            <circle cx="60" cy="18" r="10" fill="#0b1020" stroke={role.accent} strokeOpacity="0.5" strokeWidth="1" />
            <text x="60" y="23" textAnchor="middle" fontSize="11">{role.icon}</text>
          </g>
        </svg>
      </div>

      {/* Floating particles around character */}
      <div className="absolute inset-0 pointer-events-none">
        <span
          className="absolute top-[10%] left-[8%] w-1 h-1 rounded-full animate-float-particle"
          style={{ background: role.accent, opacity: 0.6 }}
        />
        <span
          className="absolute top-[20%] right-[10%] w-0.5 h-0.5 rounded-full animate-float-particle-delayed"
          style={{ background: role.accent, opacity: 0.5 }}
        />
        <span
          className="absolute bottom-[15%] left-[15%] w-0.5 h-0.5 rounded-full animate-float-particle-delayed-2"
          style={{ background: role.accent, opacity: 0.4 }}
        />
        <span
          className="absolute bottom-[25%] right-[15%] w-1 h-1 rounded-full animate-float-particle-delayed"
          style={{ background: role.accent, opacity: 0.5 }}
        />
      </div>
    </div>
  );
}