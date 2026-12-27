import React from 'react';
import { AbsoluteFill, Audio, Sequence, continueRender, delayRender, useCurrentFrame } from 'remotion';
import { AudioMixer, CaptionOverlay, CinemaEngine, createTheme } from '../../engine';
import voiceoverAudio from './voiceover.mp3';
import bgmAudio from './bgm-extended.mp3';
import sfxAudio from './sfx.mp3';
import andikaBold from './assets/Andika-Bold.ttf';
import andikaRegular from './assets/Andika-Regular.ttf';

// فونت آموزشی Andika (SIL OFL 1.1) برای متن انگلیسی؛ حروف واضح برای زبان‌آموز مبتدی
const fontHandle = delayRender('Loading Andika educational font');
Promise.all([
  new FontFace('Andika', `url(${andikaRegular})`, { weight: '400' }).load(),
  new FontFace('Andika', `url(${andikaBold})`, { weight: '700' }).load(),
])
  .then((faces) => {
    faces.forEach((f) => document.fonts.add(f));
    continueRender(fontHandle);
  })
  .catch(() => continueRender(fontHandle));
import {
  SceneClosing, SceneComment, SceneDemo, SceneExercise, SceneHierarchy, SceneHook,
  SceneNotKey, SceneP1Are, SceneP1I, SceneP1Is, SceneRecap, SceneSentA, SceneSentB,
  SceneSentC, SceneSummary, SceneTraps, SceneTwoWays,
} from './scenes/Scenes';
import { G9P3_BEATS, G9P3_NARRATION, G9P3_SCENES, G9P3_VIDEO_CONFIG } from './storyboard';

const G9_THEME = createTheme('cosmicIndigo', {
  id: 'grammar9L1Part3',
  name: 'Grammar 9 L1 Part 3',
  bgTop: '#6C3CE9',
  bgMid: '#FF2E63',
  bgBottom: '#00A8FF',
  bgDeepest: '#6C3CE9',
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

// آهنگ: فایل خود کاربر (bgm-loop.mp3، ۱۴۰ ثانیه)؛ افکت‌ها ساخته‌شده با کد (scripts/make-audio.py).
// ترک‌ها جدا هستند تا در Studio بشود حجمشان را تغییر داد یا حذفشان کرد.
// آهنگ اصلی کاربر ۱۴۰٫۴ ثانیه و ریل ۲۱۳٫۶ ثانیه است؛ bgm-extended نسخه کشیده‌شده همان فایل است
// (شروع دوم در ثانیه ۱۳۷ روی محو شدن انتهای اول، بدون قطع و بدون کلیک) و فایل اصلی دست نخورده مانده.
// در پایان با fade-out قطع می‌شود؛ زیر گویندگی ducking دارد.
const BGM_DUCK_WINDOWS = [
  { from: 0, to: G9P3_BEATS.exPause, level: 0.62, rampFrames: 10 },
  { from: G9P3_BEATS.exAnswer, to: G9P3_VIDEO_CONFIG.durationInFrames, level: 0.62, rampFrames: 10 },
];

const SCENE_NODES: Record<string, React.ReactNode> = {
  hook: <SceneHook />, recap: <SceneRecap />, notKey: <SceneNotKey />, demo: <SceneDemo />,
  twoWays: <SceneTwoWays />, p1I: <SceneP1I />, p1Is: <SceneP1Is />, p1Are: <SceneP1Are />,
  hierarchy: <SceneHierarchy />, sentA: <SceneSentA />, sentB: <SceneSentB />, sentC: <SceneSentC />,
  traps: <SceneTraps />, exercise: <SceneExercise />, summary: <SceneSummary />,
  comment: <SceneComment />, closing: <SceneClosing />,
};

const ReelGrammar9L1Part3Inner: React.FC = () => {
  useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#6C3CE9', overflow: 'hidden' }}>
      <AudioMixer
        voiceover={{ src: voiceoverAudio, volume: 0.7 }}
        bgm={{
          src: bgmAudio,
          maxVolume: 0.19,
          fadeInFrames: 16,
          fadeOutFrames: 45,
          loop: false,
          duckWindows: BGM_DUCK_WINDOWS,
        }}
      />
      <Audio src={sfxAudio} volume={0.6} />
      {G9P3_SCENES.map((s) => (
        <Sequence key={s.id} from={s.from} durationInFrames={s.durationInFrames} name={s.label}>
          {SCENE_NODES[s.id]}
        </Sequence>
      ))}
      <div style={{ position: 'absolute', inset: 0, transform: 'translateY(-64px)', pointerEvents: 'none' }}>
        <CaptionOverlay
          script={G9P3_NARRATION}
          style="minimal"
          highlightColor="#FFC400"
          textColor="#FFFFFF"
          fontSize={54}
          wordByWord
        />
      </div>
    </AbsoluteFill>
  );
};

export const ReelGrammar9L1Part3: React.FC = () => (
  <CinemaEngine theme={G9_THEME} quality="auto" safeZonePreset="instagram-reels" direction="rtl">
    <ReelGrammar9L1Part3Inner />
  </CinemaEngine>
);

export { G9P3_VIDEO_CONFIG };
