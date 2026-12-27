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
import { Scene1Hook, Scene2Paths, Scene3Recording, Scene4Payoff } from './scenes/Scenes';
import { VOICE_MSG_NARRATION, VOICE_MSG_STORYBOARD, VOICE_MSG_VIDEO_CONFIG } from './storyboard';

const TRANSITION_OVERLAP = 12;

const VOICE_MSG_THEME = createTheme('cosmicIndigo', {
  id: 'voiceMessageBright',
  name: 'Voice Message Bright',
  bgTop: '#FF7A2D',
  bgMid: '#FF2E63',
  bgBottom: '#6C3CE9',
  bgDeepest: '#FF7A2D',
  primary: '#FF4D3D',
  primarySoft: '#FFD9E2',
  secondary: '#FFC400',
  secondarySoft: '#FFF3C4',
  accent: '#00B8A9',
  alert: '#FF4D3D',
  success: '#00B8A9',
  textPrimary: '#10233F',
  textSecondary: '#42617F',
  textMuted: '#6B8299',
  mistPrimary: 'rgba(255, 196, 0, 0.18)',
  mistSecondary: 'rgba(0, 184, 169, 0.14)',
  glowCore: '#FFFFFF',
  silhouette: '#FFFFFF',
  silhouetteEdge: '#D8E6F2',
  vignetteColor: 'rgba(255, 248, 236, 0)',
  grainOpacity: 0,
});

// فریم‌های SFX روی همان بیت‌های بصری storyboard.ts هستند (تایم‌لاین نهایی).
const SFX_CUES: readonly ProceduralSfxCue[] = [
  { frame: 6, preset: 'pop', volume: 0.3 },
  { frame: 97, preset: 'ding', volume: 0.28 },
  { frame: 111, preset: 'whoosh', volume: 0.24 },
  { frame: 168, preset: 'pop', volume: 0.26 },
  { frame: 228, preset: 'pop', volume: 0.24 },
  { frame: 323, preset: 'pop', volume: 0.24 },
  { frame: 386, preset: 'pop', volume: 0.24 },
  { frame: 545, preset: 'pop', volume: 0.2 },
  { frame: 600, preset: 'ding', volume: 0.26 },
  { frame: 726, preset: 'ding', volume: 0.26 },
  { frame: 767, preset: 'whoosh', volume: 0.24 },
  { frame: 879, preset: 'pop', volume: 0.2 },
  { frame: 915, preset: 'pop', volume: 0.26 },
  { frame: 968, preset: 'pop', volume: 0.22 },
  { frame: 994, preset: 'whoosh', volume: 0.24 },
  { frame: 1029, preset: 'ding', volume: 0.3 },
  { frame: 1112, preset: 'pop', volume: 0.26 },
];

const ReelVoiceMessageInner: React.FC = () => {
  const { byId } = VOICE_MSG_STORYBOARD;
  const springCfg = { damping: 18, stiffness: 160, mass: 0.9 };
  return (
    <AbsoluteFill style={{ backgroundColor: '#FF7A2D', overflow: 'hidden' }}>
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
        <TransitionSeries.Sequence durationInFrames={byId.hook.durationInFrames + TRANSITION_OVERLAP} name={byId.hook.label}>
          <Scene1Hook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-left' })}
          timing={springTiming({ durationInFrames: TRANSITION_OVERLAP, config: springCfg })}
        />
        <TransitionSeries.Sequence durationInFrames={byId.paths.durationInFrames + TRANSITION_OVERLAP} name={byId.paths.label}>
          <Scene2Paths />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-top' })}
          timing={springTiming({ durationInFrames: TRANSITION_OVERLAP, config: springCfg })}
        />
        <TransitionSeries.Sequence durationInFrames={byId.recording.durationInFrames + TRANSITION_OVERLAP} name={byId.recording.label}>
          <Scene3Recording />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={springTiming({ durationInFrames: TRANSITION_OVERLAP, config: { damping: 22, stiffness: 120 } })}
        />
        <TransitionSeries.Sequence durationInFrames={byId.payoff.durationInFrames} name={byId.payoff.label}>
          <Scene4Payoff />
        </TransitionSeries.Sequence>
      </TransitionSeries>
      {/* کپشن ۶۰ فریم بالاتر از پیش‌فرض موتور است تا از ناحیه کپشن/پروفایل پایین اینستاگرام بیرون بماند */}
      <div style={{ position: 'absolute', inset: 0, transform: 'translateY(-60px)', pointerEvents: 'none' }}>
        <CaptionOverlay
          script={VOICE_MSG_NARRATION}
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

export const ReelVoiceMessage: React.FC = () => (
  <CinemaEngine theme={VOICE_MSG_THEME} quality="auto" safeZonePreset="instagram-reels" direction="rtl">
    <ReelVoiceMessageInner />
  </CinemaEngine>
);

export { VOICE_MSG_VIDEO_CONFIG };
