import React from 'react';
import { Composition } from 'remotion';
import { FPS, HEIGHT, WIDTH } from './theme';
import { PengesyorVideo, PENGESYOR_TOTAL_FRAMES } from './videos/PengesyorVideo';
import { PelulusVideo, PELULUS_TOTAL_FRAMES } from './videos/PelulusVideo';
import { PkaVideo, PKA_TOTAL_FRAMES } from './videos/PkaVideo';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="PengesyorWhatNew"
        component={PengesyorVideo}
        durationInFrames={PENGESYOR_TOTAL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PelulusWhatNew"
        component={PelulusVideo}
        durationInFrames={PELULUS_TOTAL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PkaSemuaWhatNew"
        component={PkaVideo}
        durationInFrames={PKA_TOTAL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    </>
  );
};
