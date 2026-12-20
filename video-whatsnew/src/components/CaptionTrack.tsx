import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLOR, FONT, GLASS_SUBTLE, SPRING_CONFIG } from '../theme';
import type { CaptionCard } from '../types';
import { clamp01, Reveal } from './ui';

/**
 * Word-by-word karaoke captions generated from the actual VO timestamps.
 * The full phrase stays visible while the currently spoken word is highlighted.
 */
export const CaptionTrack: React.FC<{ cards: CaptionCard[] }> = ({ cards }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const cardIndex = cards.findIndex((c) => time >= c.start && time < c.end);
  if (cardIndex < 0) return null;
  const card = cards[cardIndex];
  const startFrame = Math.round(card.start * fps);
  const words = card.phrases.flatMap((p) => p.words);

  let activeIndex = words.findIndex((w) => time >= w.start && time < w.end);
  if (activeIndex < 0) activeIndex = time < words[0].start ? -1 : words.length - 1;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 24,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 70,
        padding: '0 70px',
        pointerEvents: 'none',
      }}
    >
      <Reveal delay={startFrame} distance={26} fromScale={0.965}>
        <div
          key={cardIndex}
          style={{
            ...GLASS_SUBTLE,
            background: 'rgba(5,10,26,0.8)',
            border: '1.5px solid rgba(255,255,255,0.22)',
            borderRadius: 24,
            padding: '15px 34px 16px 34px',
            maxWidth: 1580,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '5px 10px',
            color: COLOR.text,
            fontFamily: FONT,
            fontSize: 31,
            fontWeight: 600,
            lineHeight: 1.34,
            textAlign: 'center',
            boxShadow: '0 20px 56px rgba(0,0,0,0.46), inset 0 1px 0 rgba(255,255,255,0.14)',
          }}
        >
          {words.map((w, i) => {
            const isActive = i === activeIndex;
            const pop = isActive
              ? clamp01(spring({ frame: frame - Math.round(w.start * fps), fps, config: SPRING_CONFIG }))
              : 0;
            return (
              <span
                key={`${cardIndex}-${i}-${w.word}`}
                style={{
                  display: 'inline-block',
                  padding: isActive ? '2px 11px 3px 11px' : '2px 2px 3px 2px',
                  margin: isActive ? '-2px -8px -3px -8px' : undefined,
                  borderRadius: 11,
                  background: isActive ? COLOR.gold : 'transparent',
                  color: isActive ? '#08122B' : i < activeIndex ? 'rgba(248,250,252,0.82)' : 'rgba(248,250,252,0.95)',
                  fontWeight: isActive ? 750 : 600,
                  transform: isActive
                    ? `translateY(${(1 - pop) * 7}px) scale(${0.94 + pop * 0.06})`
                    : undefined,
                  boxShadow: isActive ? '0 6px 20px rgba(245,185,66,0.28)' : undefined,
                  textShadow: isActive ? 'none' : '0 1px 3px rgba(0,0,0,0.35)',
                }}
              >
                {w.word}
              </span>
            );
          })}
        </div>
      </Reveal>
    </div>
  );
};
