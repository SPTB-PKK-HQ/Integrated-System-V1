import React from 'react';
import {
  AbsoluteFill,
  Img,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLOR, FONT, GLASS, GLASS_SUBTLE, SPRING_CONFIG } from '../theme';

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export const Reveal: React.FC<{
  delay?: number;
  children: React.ReactNode;
  distance?: number;
  fromScale?: number;
  style?: React.CSSProperties;
}> = ({ delay = 0, children, distance = 56, fromScale = 0.9, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = clamp01(spring({ frame: frame - delay, fps, config: SPRING_CONFIG }));
  return (
    <div
      style={{
        ...style,
        opacity: p,
        transform: `translateY(${(1 - p) * distance}px) scale(${fromScale + p * (1 - fromScale)})`,
      }}
    >
      {children}
    </div>
  );
};

/** Gentle ambient float driven by sin/cos, never random. */
export const useFloat = (amplitude = 4, period = 46, phase = 0) => {
  const frame = useCurrentFrame();
  return Math.sin(frame / period + phase) * amplitude;
};

export const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const orbA = [Math.sin(t * 0.55) * 44, Math.cos(t * 0.42) * 36];
  const orbB = [Math.cos(t * 0.48) * 48, Math.sin(t * 0.6) * 40];
  const orbC = [Math.sin(t * 0.37 + 1.4) * 38, Math.cos(t * 0.5 + 0.8) * 32];
  const orbD = [Math.cos(t * 0.44 + 2.2) * 34, Math.sin(t * 0.52 + 1.1) * 30];

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg, overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          width: 980,
          height: 980,
          borderRadius: '50%',
          left: -330 + orbA[0],
          top: -360 + orbA[1],
          background: 'radial-gradient(circle at 45% 45%, rgba(37,99,235,0.62) 0%, rgba(37,99,235,0) 68%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 880,
          height: 880,
          borderRadius: '50%',
          right: -320 + orbB[0],
          top: -300 + orbB[1],
          background: 'radial-gradient(circle at 50% 50%, rgba(34,211,238,0.40) 0%, rgba(34,211,238,0) 66%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 900,
          height: 900,
          borderRadius: '50%',
          left: -280 + orbC[0],
          bottom: -430 + orbC[1],
          background: 'radial-gradient(circle at 50% 50%, rgba(245,185,66,0.26) 0%, rgba(245,185,66,0) 66%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 720,
          height: 720,
          borderRadius: '50%',
          right: -180 + orbD[0],
          bottom: -300 + orbD[1],
          background: 'radial-gradient(circle at 50% 50%, rgba(20,184,166,0.34) 0%, rgba(20,184,166,0) 66%)',
        }}
      />
      {/* Dot grid gives the glass something to refract; kept very subtle. */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.085) 1.2px, transparent 1.2px)',
          backgroundSize: '34px 34px',
          maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.55), rgba(0,0,0,0.12) 55%, rgba(0,0,0,0.45))',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.55), rgba(0,0,0,0.12) 55%, rgba(0,0,0,0.45))',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(4,8,22,0.12) 0%, rgba(4,8,22,0.06) 46%, rgba(4,8,22,0.64) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};

export const Masthead: React.FC = () => (
  <div
    style={{
      position: 'absolute',
      top: 26,
      left: 54,
      right: 54,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      zIndex: 30,
      color: 'rgba(248,250,252,0.62)',
      fontSize: 19,
      fontWeight: 600,
      letterSpacing: 0.2,
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <span
        style={{
          width: 10,
          height: 10,
          borderRadius: '50%',
          background: COLOR.cyan,
          boxShadow: `0 0 16px ${COLOR.cyan}`,
          display: 'inline-block',
        }}
      />
      <span>Sistem Pengurusan Permohonan STB (PKK HQ)</span>
    </div>
    <span>Kemas kini Disember 2026 · V7.13.1</span>
  </div>
);

export type BadgeTone = 'before' | 'now' | 'neutral' | 'gold';

export const Badge: React.FC<{ tone: BadgeTone; children: React.ReactNode; style?: React.CSSProperties }> = ({
  tone,
  children,
  style,
}) => {
  const palette =
    tone === 'before'
      ? { bg: 'rgba(245,185,66,0.16)', border: 'rgba(245,185,66,0.55)', dot: COLOR.gold, color: '#FDE68A' }
      : tone === 'now'
        ? { bg: 'rgba(52,211,153,0.16)', border: 'rgba(52,211,153,0.52)', dot: COLOR.green, color: '#D1FAE5' }
        : tone === 'gold'
          ? { bg: 'rgba(245,185,66,0.2)', border: 'rgba(245,185,66,0.6)', dot: COLOR.gold, color: '#FEF3C7' }
          : { bg: 'rgba(255,255,255,0.1)', border: 'rgba(255,255,255,0.24)', dot: COLOR.cyanSoft, color: COLOR.text };
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        padding: '9px 18px',
        borderRadius: 999,
        background: palette.bg,
        border: `1.5px solid ${palette.border}`,
        color: palette.color,
        fontSize: 25,
        fontWeight: 700,
        lineHeight: 1.1,
        ...style,
      }}
    >
      <span
        style={{
          width: 10,
          height: 10,
          borderRadius: '50%',
          background: palette.dot,
          display: 'inline-block',
          boxShadow: `0 0 12px ${palette.dot}`,
        }}
      />
      {children}
    </div>
  );
};

export const Panel: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
  subtle?: boolean;
}> = ({ children, style, subtle }) => (
  <div style={{ ...(subtle ? GLASS_SUBTLE : GLASS), borderRadius: 30, ...style }}>{children}</div>
);

export const BrowserWindow: React.FC<{
  src: string;
  label: string;
  width: number;
  height: number;
  tone?: BadgeTone;
  style?: React.CSSProperties;
  imageStyle?: React.CSSProperties;
}> = ({ src, label, width, height, tone = 'neutral', style, imageStyle }) => {
  const dotColor = tone === 'before' ? COLOR.gold : tone === 'now' ? COLOR.green : COLOR.cyan;
  return (
    <div
      style={{
        ...GLASS,
        width,
        borderRadius: 26,
        overflow: 'hidden',
        padding: 10,
        ...style,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '2px 8px 10px 8px',
        }}
      >
        <div style={{ display: 'flex', gap: 7 }}>
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: i === 0 ? dotColor : 'rgba(255,255,255,0.28)',
                display: 'inline-block',
              }}
            />
          ))}
        </div>
        <div
          style={{
            color: 'rgba(248,250,252,0.8)',
            fontSize: 21,
            fontWeight: 600,
            background: 'rgba(7,13,34,0.42)',
            border: '1px solid rgba(255,255,255,0.14)',
            borderRadius: 999,
            padding: '6px 16px',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            maxWidth: width - 170,
          }}
        >
          {label}
        </div>
        <span style={{ width: 44 }} />
      </div>
      <div
        style={{
          width: '100%',
          height: height - 58,
          borderRadius: 18,
          overflow: 'hidden',
          background: '#E8F0FB',
        }}
      >
        <Img
          src={staticFile(src)}
          style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block', ...imageStyle }}
        />
      </div>
    </div>
  );
};

/** Shows a normalised crop of a captured screenshot, pixel-sharp at any zoom. */
export const CropView: React.FC<{
  src: string;
  naturalWidth: number;
  naturalHeight: number;
  crop: { x: number; y: number; w: number; h: number };
  width: number;
  height: number;
  radius?: number;
  style?: React.CSSProperties;
  background?: string;
}> = ({ src, naturalWidth, naturalHeight, crop, width, height, radius = 18, style, background = '#E8F0FB' }) => {
  const scale = Math.max(width / (crop.w * naturalWidth), height / (crop.h * naturalHeight));
  const imgW = naturalWidth * scale;
  const imgH = naturalHeight * scale;
  const left = width / 2 - (crop.x + crop.w / 2) * naturalWidth * scale;
  const top = height / 2 - (crop.y + crop.h / 2) * naturalHeight * scale;
  return (
    <div
      style={{
        width,
        height,
        borderRadius: radius,
        overflow: 'hidden',
        position: 'relative',
        background,
        ...style,
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          position: 'absolute',
          width: imgW,
          height: imgH,
          left,
          top,
          display: 'block',
          maxWidth: 'none',
        }}
      />
    </div>
  );
};

export const Chip: React.FC<{
  children: React.ReactNode;
  tone?: 'before' | 'now' | 'neutral';
  style?: React.CSSProperties;
}> = ({ children, tone = 'neutral', style }) => {
  const bg =
    tone === 'before'
      ? 'rgba(245,185,66,0.14)'
      : tone === 'now'
        ? 'rgba(52,211,153,0.15)'
        : 'rgba(255,255,255,0.09)';
  const border =
    tone === 'before'
      ? 'rgba(245,185,66,0.42)'
      : tone === 'now'
        ? 'rgba(52,211,153,0.42)'
        : 'rgba(255,255,255,0.2)';
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        padding: '12px 20px',
        borderRadius: 16,
        background: bg,
        border: `1px solid ${border}`,
        color: COLOR.text,
        fontSize: 26,
        fontWeight: 600,
        lineHeight: 1.2,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const CheckIcon: React.FC<{ color?: string }> = ({ color = COLOR.green }) => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
    <circle cx="12" cy="12" r="10.5" fill={color} opacity="0.22" />
    <path d="M7.2 12.2l3.2 3.3 6.4-6.9" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const WarnIcon: React.FC<{ color?: string }> = ({ color = COLOR.gold }) => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
    <circle cx="12" cy="12" r="10.5" fill={color} opacity="0.2" />
    <path d="M12 7.2v6.1" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="12" cy="16.7" r="1.3" fill={color} />
  </svg>
);

export const SceneHeading: React.FC<{
  tone: BadgeTone;
  badge: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  style?: React.CSSProperties;
}> = ({ tone, badge, title, subtitle, align = 'left', style }) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: align === 'center' ? 'center' : 'flex-start',
      textAlign: align,
      gap: 16,
      ...style,
    }}
  >
    <Badge tone={tone}>{badge}</Badge>
    <div
      style={{
        color: COLOR.text,
        fontFamily: FONT,
        fontSize: 58,
        fontWeight: 800,
        lineHeight: 1.06,
        letterSpacing: -1.4,
        textShadow: '0 8px 30px rgba(0,0,0,0.28)',
      }}
    >
      {title}
    </div>
    {subtitle ? (
      <div style={{ color: COLOR.textSoft, fontSize: 29, fontWeight: 500, lineHeight: 1.25 }}>{subtitle}</div>
    ) : null}
  </div>
);

export const InfoPill: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => (
  <div
    style={{
      ...GLASS_SUBTLE,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      borderRadius: 999,
      padding: '12px 20px',
      color: COLOR.text,
      fontSize: 25,
      fontWeight: 650,
      ...style,
    }}
  >
    {children}
  </div>
);
