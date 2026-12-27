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
// نسخه ۱٫۱۲ برابری صدا با atempo و حفظ زیر و بمی؛ جزئیات در storyboard.ts
import voiceoverAudio from './voiceover-fast.mp3';
import {
  Scene1Hook,
  Scene2Capacitor,
  Scene3Arc,
  Scene4Sine,
  Scene5Cards,
  Scene6Ending,
} from './scenes/Scenes';
import { SPARK_BEATS, SPARK_NARRATION, SPARK_STORYBOARD, SPARK_VIDEO_CONFIG } from './storyboard';

const TRANSITION_OVERLAP = 12;

const SPARK_THEME = createTheme('cosmicIndigo', {
  id: 'chargerSparkDiorama',
  name: 'Charger Spark Diorama',
  bgTop: '#FFE3C2',
  bgMid: '#FFC9A8',
  bgBottom: '#FFB59E',
  bgDeepest: '#FFE3C2',
  primary: '#FF4D3D',
  primarySoft: '#FFD9E2',
  secondary: '#FFC400',
  secondarySoft: '#FFF3C4',
  accent: '#00A8FF',
  alert: '#FF4D3D',
  success: '#00C853',
  textPrimary: '#10233F',
  textSecondary: '#42617F',
  textMuted: '#6B8299',
  mistPrimary: 'rgba(255, 196, 0, 0.18)',
  mistSecondary: 'rgba(0, 168, 255, 0.14)',
  glowCore: '#FFFFFF',
  silhouette: '#FFFFFF',
  silhouetteEdge: '#D8E6F2',
  vignetteColor: 'rgba(255, 248, 236, 0)',
  grainOpacity: 0,
});

const SFX_CUES: readonly ProceduralSfxCue[] = [
  { frame: SPARK_BEATS.sparkWord, preset: 'pop', volume: 0.3 },
  { frame: SPARK_BEATS.burntQuestion, preset: 'ding', volume: 0.26 },
  { frame: SPARK_BEATS.capacitorWord, preset: 'pop', volume: 0.24 },
  { frame: SPARK_BEATS.surge, preset: 'whoosh', volume: 0.26 },
  { frame: SPARK_BEATS.arcWord, preset: 'pop', volume: 0.28 },
  { frame: SPARK_BEATS.sometimes, preset: 'pop', volume: 0.24 },
  { frame: SPARK_BEATS.normalWord, preset: 'ding', volume: 0.26 },
  { frame: SPARK_BEATS.dangerStart, preset: 'pop', volume: 0.28 },
  { frame: SPARK_BEATS.dangerWord, preset: 'ding', volume: 0.3 },
  { frame: SPARK_BEATS.finalQuestion, preset: 'pop', volume: 0.26 },
];

const ReelChargerSparkV2Inner: React.FC = () => {
  const { byId } = SPARK_STORYBOARD;
  const springCfg = { damping: 18, stiffness: 160, mass: 0.9 };
  const seq = (
    id: keyof typeof byId,
    node: React.ReactNode,
    last = false
  ): React.ReactNode => (
    <TransitionSeries.Sequence
      durationInFrames={byId[id].durationInFrames + (last ? 0 : TRANSITION_OVERLAP)}
      name={byId[id].label}
    >
      {node}
    </TransitionSeries.Sequence>
  );
  return (
    <AbsoluteFill style={{ backgroundColor: '#FFE3C2', overflow: 'hidden' }}>
      <AudioMixer
        voiceover={{ src: voiceoverAudio, volume: 1 }}
        bgm={{
          src: getProceduralSfxUri('subtleBgmLoop'),
          maxVolume: 0.042,
          fadeInFrames: 16,
          fadeOutFrames: 32,
          loop: true,
        }}
      />
      <ProceduralSfxTrack cues={SFX_CUES} masterVolume={0.8} />
      <TransitionSeries>
        {seq('hook', <Scene1Hook />)}
        <TransitionSeries.Transition presentation={slide({ direction: 'from-left' })} timing={springTiming({ durationInFrames: TRANSITION_OVERLAP, config: springCfg })} />
        {seq('capacitor', <Scene2Capacitor />)}
        <TransitionSeries.Transition presentation={wipe({ direction: 'from-top' })} timing={springTiming({ durationInFrames: TRANSITION_OVERLAP, config: springCfg })} />
        {seq('arc', <Scene3Arc />)}
        <TransitionSeries.Transition presentation={slide({ direction: 'from-bottom' })} timing={springTiming({ durationInFrames: TRANSITION_OVERLAP, config: springCfg })} />
        {seq('sine', <Scene4Sine />)}
        <TransitionSeries.Transition presentation={fade()} timing={springTiming({ durationInFrames: TRANSITION_OVERLAP, config: { damping: 22, stiffness: 120 } })} />
        {seq('cards', <Scene5Cards />)}
        <TransitionSeries.Transition presentation={slide({ direction: 'from-left' })} timing={springTiming({ durationInFrames: TRANSITION_OVERLAP, config: springCfg })} />
        {seq('ending', <Scene6Ending />, true)}
      </TransitionSeries>
      <div style={{ position: 'absolute', inset: 0, transform: 'translateY(-60px)', pointerEvents: 'none' }}>
        <CaptionOverlay
          script={SPARK_NARRATION}
          style="minimal"
          highlightColor="#FFC400"
          textColor="#FFFFFF"
          fontSize={56}
          wordByWord
        />
      </div>
      <PaperGrainOverlay opacity={0.025} />
    </AbsoluteFill>
  );
};

export const ReelChargerSparkV2: React.FC = () => (
  <CinemaEngine theme={SPARK_THEME} quality="auto" safeZonePreset="instagram-reels" direction="rtl">
    <ReelChargerSparkV2Inner />
  </CinemaEngine>
);

export { SPARK_VIDEO_CONFIG };
