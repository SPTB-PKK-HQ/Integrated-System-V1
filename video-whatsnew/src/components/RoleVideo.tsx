import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { FPS, FONT, COLOR } from '../theme';
import type { CaptionCard } from '../types';
import { Backdrop, Masthead } from './ui';
import { CaptionTrack } from './CaptionTrack';

export type SceneDef = {
  from: number; // seconds
  to: number; // seconds
  render: React.FC;
};

export const RoleVideo: React.FC<{
  voFile: string;
  cards: CaptionCard[];
  scenes: SceneDef[];
  totalFrames: number;
}> = ({ voFile, cards, scenes, totalFrames }) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLOR.bg,
        fontFamily: FONT,
        color: COLOR.text,
        overflow: 'hidden',
      }}
    >
      <Backdrop />
      <Masthead />
      {scenes.map((scene, index) => {
        const from = Math.round(scene.from * FPS);
        const isLast = index === scenes.length - 1;
        const nextFrom = isLast ? totalFrames : Math.round(scenes[index + 1].from * FPS);
        const durationInFrames = Math.max(1, nextFrom - from);
        const SceneComponent = scene.render;
        return (
          <Sequence key={`${scene.from}-${index}`} from={from} durationInFrames={durationInFrames}>
            <SceneComponent />
          </Sequence>
        );
      })}
      <CaptionTrack cards={cards} />
      <Audio src={staticFile(voFile)} />
    </AbsoluteFill>
  );
};
