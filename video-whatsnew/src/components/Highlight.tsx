import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLOR, FONT, SPRING_CONFIG } from '../theme';
import { clamp01 } from './ui';

/**
 * Pulsing glass outline over a real UI element. Coordinates are percentages
 * relative to the nearest positioned ancestor.
 */
export const HighlightBox: React.FC<{
  left: number | string;
  top: number | string;
  width: number | string;
  height: number | string;
  delay?: number;
  color?: string;
  label?: string;
  labelPos?: 'top' | 'bottom';
  radius?: number;
}> = ({ left, top, width, height, delay = 10, color = COLOR.cyan, label, labelPos = 'top', radius = 14 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = clamp01(spring({ frame: frame - delay, fps, config: SPRING_CONFIG }));
  const pulse = 0.78 + 0.22 * Math.sin(frame / 15);
  return (
    <div
      style={{
        position: 'absolute',
        left,
        top,
        width,
        height,
        borderRadius: radius,
        border: `3px solid ${color}`,
        boxShadow: `0 0 ${18 + pulse * 8}px ${color}88, inset 0 0 0 2px rgba(255,255,255,0.2)`,
        opacity: p * pulse,
        transform: `scale(${0.97 + p * 0.03})`,
        pointerEvents: 'none',
        zIndex: 12,
      }}
    >
      {label ? (
        <div
          style={{
            position: 'absolute',
            ...(labelPos === 'bottom' ? { bottom: -19 } : { top: -19 }),
            left: 14,
            padding: '6px 13px',
            borderRadius: 999,
            background: color,
            color: '#07112B',
            fontFamily: FONT,
            fontSize: 20,
            fontWeight: 800,
            whiteSpace: 'nowrap',
            boxShadow: '0 6px 18px rgba(0,0,0,0.3)',
          }}
        >
          {label}
        </div>
      ) : null}
    </div>
  );
};
