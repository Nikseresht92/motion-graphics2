import React from 'react';
import { AbsoluteFill } from 'remotion';
import {
  AudioMixer,
  CaptionOverlay,
  CinemaEngine,
  PaperGrainOverlay,
  ProceduralSfxTrack,
  TransitionSeries,
  createTheme,
  fade,
  getProceduralSfxUri,
  slide,
  springTiming,
  wipe,
  type ProceduralSfxCue,
} from '../../engine';
import voiceoverAudio from './voiceover.wav';
import {
  Scene1Hook,
  Scene2Bottle,
  Scene3Sizes,
  Scene4Fit,
  Scene5Checklist,
} from './scenes/Scenes';
import {
  TIP_FIT_NARRATION,
  TIP_FIT_PALETTE,
  TIP_FIT_STORYBOARD,
  TIP_FIT_VIDEO_CONFIG,
} from './storyboard';

const TRANSITION_OVERLAP = 12;

const TIP_FIT_THEME = createTheme('cosmicIndigo', {
  id: 'earbudTipBright',
  name: 'Earbud Tip Bright',
  bgTop: '#FF7A2D',
  bgMid: '#FF2E63',
  bgBottom: '#6C3CE9',
  bgDeepest: '#FF7A2D',
  primary: TIP_FIT_PALETTE.coral,
  primarySoft: '#FFD9E2',
  secondary: TIP_FIT_PALETTE.yellow,
  secondarySoft: '#FFF3C4',
  accent: TIP_FIT_PALETTE.teal,
  alert: TIP_FIT_PALETTE.coral,
  success: TIP_FIT_PALETTE.teal,
  textPrimary: TIP_FIT_PALETTE.ink,
  textSecondary: '#42617F',
  textMuted: '#6B8299',
  mistPrimary: 'rgba(255, 201, 60, 0.18)',
  mistSecondary: 'rgba(0, 169, 157, 0.14)',
  glowCore: '#FFFFFF',
  silhouette: '#FFFFFF',
  silhouetteEdge: '#D8E6F2',
  vignetteColor: 'rgba(255, 248, 236, 0)',
  grainOpacity: 0,
});

const SFX_CUES: readonly ProceduralSfxCue[] = [
  { frame: 8, preset: 'pop', volume: 0.3, playbackRate: 1.12 },
  { frame: 70, preset: 'whoosh', volume: 0.2, playbackRate: 1.18 },
  { frame: 177, preset: 'whoosh', volume: 0.26 },
  { frame: 247, preset: 'pop', volume: 0.24, playbackRate: 0.92 },
  { frame: 346, preset: 'whoosh', volume: 0.24, playbackRate: 1.08 },
  { frame: 371, preset: 'pop', volume: 0.22, playbackRate: 0.88 },
  { frame: 477, preset: 'pop', volume: 0.22, playbackRate: 1.18 },
  { frame: 593, preset: 'whoosh', volume: 0.24, playbackRate: 0.96 },
  { frame: 631, preset: 'ancEngage', volume: 0.32 },
  { frame: 800, preset: 'ding', volume: 0.3, playbackRate: 1.08 },
  { frame: 882, preset: 'whoosh', volume: 0.24 },
  { frame: 968, preset: 'pop', volume: 0.24, playbackRate: 1.08 },
  { frame: 1002, preset: 'pop', volume: 0.24, playbackRate: 1.16 },
  { frame: 1036, preset: 'ding', volume: 0.32, playbackRate: 1.12 },
];

const ReelEarbudTipFitInner: React.FC = () => {
  const { byId } = TIP_FIT_STORYBOARD;
  const springCfg = { damping: 18, stiffness: 160, mass: 0.9 };
  return (
    <AbsoluteFill style={{ backgroundColor: '#FF7A2D', overflow: 'hidden' }}>
      <AudioMixer
        voiceover={{ src: voiceoverAudio, volume: 1 }}
        bgm={{
          src: getProceduralSfxUri('subtleBgmLoop'),
          maxVolume: 0.042,
          fadeInFrames: 18,
          fadeOutFrames: 36,
          loop: true,
        }}
      />
      <ProceduralSfxTrack cues={SFX_CUES} masterVolume={0.8} />

      <TransitionSeries>
        <TransitionSeries.Sequence
          durationInFrames={byId.hook.durationInFrames + TRANSITION_OVERLAP}
          name={byId.hook.label}
        >
          <Scene1Hook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-left' })}
          timing={springTiming({ durationInFrames: TRANSITION_OVERLAP, config: springCfg })}
        />
        <TransitionSeries.Sequence
          durationInFrames={byId.bottle.durationInFrames + TRANSITION_OVERLAP}
          name={byId.bottle.label}
        >
          <Scene2Bottle />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-top' })}
          timing={springTiming({ durationInFrames: TRANSITION_OVERLAP, config: springCfg })}
        />
        <TransitionSeries.Sequence
          durationInFrames={byId.sizes.durationInFrames + TRANSITION_OVERLAP}
          name={byId.sizes.label}
        >
          <Scene3Sizes />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={springTiming({
            durationInFrames: TRANSITION_OVERLAP,
            config: { damping: 22, stiffness: 120 },
          })}
        />
        <TransitionSeries.Sequence
          durationInFrames={byId.fit.durationInFrames + TRANSITION_OVERLAP}
          name={byId.fit.label}
        >
          <Scene4Fit />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-bottom' })}
          timing={springTiming({ durationInFrames: TRANSITION_OVERLAP, config: springCfg })}
        />
        <TransitionSeries.Sequence
          durationInFrames={byId.checklist.durationInFrames}
          name={byId.checklist.label}
        >
          <Scene5Checklist />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <CaptionOverlay
        script={TIP_FIT_NARRATION}
        style="kurzgesagt"
        highlightColor="#FFC400"
        textColor="#FFFFFF"
        fontSize={58}
        wordByWord
      />
      <PaperGrainOverlay opacity={0.025} />
    </AbsoluteFill>
  );
};

export const ReelEarbudTipFit: React.FC = () => (
  <CinemaEngine
    theme={TIP_FIT_THEME}
    quality="auto"
    safeZonePreset="instagram-reels"
    direction="rtl"
  >
    <ReelEarbudTipFitInner />
  </CinemaEngine>
);

export { TIP_FIT_VIDEO_CONFIG };
