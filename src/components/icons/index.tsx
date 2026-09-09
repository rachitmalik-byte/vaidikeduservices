import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
  color?: string;
}

export const VaidikLogo: React.FC<IconProps & { showText?: boolean }> = ({ 
  className = '', 
  size = 40,
  showText = false 
}) => (
  <div className={`flex items-center gap-3 ${className}`}>
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
      {/* Main V Shape - Thick Left Arm */}
      <path 
        d="M 27 26 H 41 L 52 64 L 48 88 L 27 26 Z" 
        fill="url(#vaidik-brand-grad)" 
      />
      {/* Main V Shape - Right Arm extending up */}
      <path 
        d="M 48 88 L 52 64 L 66 38 H 76 L 58 88 H 48 Z" 
        fill="url(#vaidik-brand-grad)" 
      />
      {/* Top Horizontal Beam with hollow center (student arms/bar) */}
      <path 
        fillRule="evenodd" 
        clipRule="evenodd" 
        d="M 40 26 H 73 V 37 H 45 Z M 46 29.5 H 68.5 V 33.5 H 48.5 Z" 
        fill="url(#vaidik-brand-grad)" 
      />
      {/* Head Circle */}
      <circle cx="79" cy="31.5" r="7" fill="url(#vaidik-brand-grad)" />
      {/* Bottom Right Hollow Chevron / Triangle */}
      <path 
        fillRule="evenodd" 
        clipRule="evenodd" 
        d="M 61 65 L 72 88 H 89 L 79 65 Z M 67 69 L 75 84 H 83.5 L 77.5 69 Z" 
        fill="url(#vaidik-brand-grad)" 
      />
      <defs>
        <linearGradient id="vaidik-brand-grad" x1="25" y1="26" x2="89" y2="88" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1E8E8E" />
          <stop offset="0.5" stopColor="#2AA6A6" />
          <stop offset="1" stopColor="#5CC9B5" />
        </linearGradient>
      </defs>
    </svg>
    {showText && (
      <div className="flex flex-col">
        <span className="text-[1.25rem] font-extrabold tracking-wider text-brand-teal-900 leading-none" style={{ fontFamily: 'var(--font-syne)' }}>
          VAIDIK
        </span>
        <span className="text-[0.55rem] font-bold tracking-[0.18em] text-brand-teal-700/70 uppercase mt-0.5">
          Innovate • Educate • Elevate
        </span>
      </div>
    )}
  </div>
);

export const IconExpertInstructors: React.FC<IconProps> = ({ className = '', size = 48 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className}>
    <circle cx="24" cy="14" r="8" stroke="currentColor" strokeWidth="2" fill="none" />
    <path d="M8 42C8 33.163 15.163 26 24 26C32.837 26 40 33.163 40 42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
    <path d="M16 8L24 2L32 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <line x1="24" y1="2" x2="24" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const IconFlexibleLearning: React.FC<IconProps> = ({ className = '', size = 48 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className}>
    <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="2" fill="none" />
    <polyline points="24,12 24,24 34,28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d="M4 24H8M40 24H44M24 4V8M24 40V44" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
  </svg>
);

export const IconCareerAdvancement: React.FC<IconProps> = ({ className = '', size = 48 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className}>
    <polyline points="4,40 16,28 24,32 44,8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <polyline points="34,8 44,8 44,18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <line x1="4" y1="44" x2="44" y2="44" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
  </svg>
);

export const IconOnlineCourses: React.FC<IconProps> = ({ className = '', size = 48 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className}>
    <rect x="4" y="6" width="40" height="28" rx="4" stroke="currentColor" strokeWidth="2" fill="none" />
    <polygon points="20,15 20,29 32,22" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" fill="none" />
    <line x1="16" y1="42" x2="32" y2="42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <line x1="24" y1="34" x2="24" y2="42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const IconMentorship: React.FC<IconProps> = ({ className = '', size = 48 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className}>
    <circle cx="16" cy="16" r="7" stroke="currentColor" strokeWidth="2" fill="none" />
    <circle cx="34" cy="16" r="5" stroke="currentColor" strokeWidth="2" fill="none" />
    <path d="M2 40C2 32.268 8.268 26 16 26C18.5 26 20.8 26.6 22.8 27.7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
    <path d="M26 38C26 31.925 29.925 28 34 28C38.075 28 42 31.925 42 38" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
    <path d="M22 32L28 28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
  </svg>
);

export const IconSkills: React.FC<IconProps> = ({ className = '', size = 48 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className}>
    <path d="M24 4L30 16L44 18L34 28L36 42L24 36L12 42L14 28L4 18L18 16L24 4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" fill="none" />
  </svg>
);

export const IconArrowRight: React.FC<IconProps> = ({ className = '', size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className}>
    <path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconArrowUpRight: React.FC<IconProps> = ({ className = '', size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className}>
    <path d="M6 14L14 6M14 6H7M14 6V13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconCheck: React.FC<IconProps> = ({ className = '', size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className}>
    <polyline points="4,10 8,14 16,6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconMenu: React.FC<IconProps> = ({ className = '', size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <line x1="3" y1="12" x2="15" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <line x1="3" y1="18" x2="18" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const IconClose: React.FC<IconProps> = ({ className = '', size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const IconLinkedIn: React.FC<IconProps> = ({ className = '', size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="currentColor" className={className}>
    <path d="M4.5 3C3.67 3 3 3.67 3 4.5S3.67 6 4.5 6 6 5.33 6 4.5 5.33 3 4.5 3ZM3 8H6V17H3V8ZM8 8H10.7V9.3C11.2 8.5 12.2 7.7 13.8 7.7C16.6 7.7 17 9.5 17 12V17H14V12.5C14 11.4 13.8 10.5 12.6 10.5C11.3 10.5 11 11.5 11 12.5V17H8V8Z" />
  </svg>
);

export const IconTwitter: React.FC<IconProps> = ({ className = '', size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="currentColor" className={className}>
    <path d="M11.5 8.5L17.5 2H16L10.8 7.5L6.5 2H2L8.3 11L2 17.5H3.5L9 12L13.5 17.5H18L11.5 8.5ZM9.7 11L9 10L4 3H6L10.4 8.5L11.1 9.5L16 17H14L9.7 11Z" />
  </svg>
);

export const IconMail: React.FC<IconProps> = ({ className = '', size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className}>
    <rect x="2" y="4" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
    <polyline points="2,4 10,11 18,4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconPhone: React.FC<IconProps> = ({ className = '', size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className}>
    <path d="M3 4.5C3 3.67 3.67 3 4.5 3H7L9 7L7 8.5C7 8.5 8 11 10 13C12 15 14.5 16 14.5 16L16 14L17 17V18.5C17 19.33 16.33 20 15.5 20C8.5 20 3 14.5 3 7.5V4.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconLocation: React.FC<IconProps> = ({ className = '', size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className}>
    <path d="M10 1C6.13 1 3 4.13 3 8C3 13.25 10 19 10 19S17 13.25 17 8C17 4.13 13.87 1 10 1Z" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="10" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export const IconSparkle: React.FC<IconProps> = ({ className = '', size = 20, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} className={className}>
    <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
  </svg>
);

export const IconBolt: React.FC<IconProps> = ({ className = '', size = 20, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} className={className}>
    <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" />
  </svg>
);

export const IconStarSolid: React.FC<IconProps> = ({ className = '', size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} className={className}>
    <path d="M12 1.5L15.09 7.76L22 8.77L17 13.64L18.18 20.51L12 17.27L5.82 20.51L7 13.64L2 8.77L8.91 7.76L12 1.5Z" />
  </svg>
);

export const IconAward: React.FC<IconProps> = ({ className = '', size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="8" r="6" />
    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
  </svg>
);

