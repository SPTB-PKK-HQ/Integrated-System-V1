import type React from 'react';

export const SPRING_CONFIG = {
  damping: 16,
  stiffness: 110,
  mass: 0.9,
} as const;

export const STAGGER_FRAMES = 7;

export const FPS = 60;
export const WIDTH = 1920;
export const HEIGHT = 1080;

export const COLOR = {
  bg: '#070D22',
  bgSoft: '#0B1430',
  navy: '#0B1E4B',
  royal: '#2563EB',
  cyan: '#22D3EE',
  cyanSoft: '#A5F3FC',
  gold: '#F5B942',
  goldSoft: '#FDE68A',
  green: '#34D399',
  greenSoft: '#A7F3D0',
  red: '#FB7185',
  redSoft: '#FECDD3',
  text: '#F8FAFC',
  textSoft: 'rgba(248,250,252,0.82)',
  muted: 'rgba(226,232,240,0.64)',
  border: 'rgba(255,255,255,0.2)',
  borderStrong: 'rgba(255,255,255,0.34)',
} as const;

export const FONT = '"Segoe UI", "Inter", "Helvetica Neue", Arial, sans-serif';

export const GLASS: React.CSSProperties = {
  background: 'linear-gradient(135deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.055) 100%)',
  border: '1.5px solid rgba(255,255,255,0.22)',
  backdropFilter: 'blur(28px) saturate(160%)',
  WebkitBackdropFilter: 'blur(28px) saturate(160%)',
  boxShadow: '0 30px 80px rgba(2,6,20,0.48), inset 0 1px 0 rgba(255,255,255,0.28)',
};

export const GLASS_SUBTLE: React.CSSProperties = {
  background: 'rgba(11,20,48,0.58)',
  border: '1px solid rgba(255,255,255,0.18)',
  backdropFilter: 'blur(22px) saturate(150%)',
  WebkitBackdropFilter: 'blur(22px) saturate(150%)',
  boxShadow: '0 18px 48px rgba(2,6,20,0.38), inset 0 1px 0 rgba(255,255,255,0.16)',
};
