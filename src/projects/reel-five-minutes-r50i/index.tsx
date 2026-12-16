import React, { useMemo } from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import {
  AudioMixer,
  CaptionOverlay,
  CinemaEngine,
  MusicSpotlightMixer,
  PaperGrainOverlay,
  ProceduralSfxTrack,
  TransitionSeries,
  createAutoDurationMetadata,
  fade,
  scaleNarrationScript,
  scaleStoryboard,
  slide,
  springTiming,
  wipe,
  type ProceduralSfxCue,
} from '../../engine';
// ایمپورت دوحالته فایل‌های صوتی (بدون خطا در AI Studio؛ خودکار روی لوکال با mp3/wav/m4a/ogg/aac فعال می‌شوند):
// 1) voiceover.wav      -> صدای نریشن اصلی
// 2) bgm.mp3            -> موسیقی پس‌زمینه کل ویدیو (در صحنه هدفون کاملاً قطع می‌شود و بعد برمی‌گردد)
// 3) favorite-music.mp3 -> آهنگ موردعلاقه شما که فقط در صحنه هدفون و حذف نویز پخش می‌شود
import voiceoverAudio from './voiceover.wav';
import bgmAudio from './bgm.mp3';
import favoriteMusicAudio from './favorite-music.mp3';
import { Scene1HookFiveMin } from './scenes/Scene1HookFiveMin';
import { Scene2SensoryChaos } from './scenes/Scene2SensoryChaos';
import { Scene3PeaceTwist } from './scenes/Scene3PeaceTwist';
import { Scene4AncSilence } from './scenes/Scene4AncSilence';
import { Scene5ProductReveal } from './scenes/Scene5ProductReveal';
import {
  R50I_FPS,
  R50I_MUSIC_CONFIG,
  R50I_NARRATION,
  R50I_STORYBOARD,
  R50I_VIDEO_CONFIG,
} from './storyboard';

const TRANSITION_OVERLAP = 14;

/** افکت‌های صوتی ۱۰۰٪ کدی (بدون فایل خارجی) هماهنگ با ضرب‌آهنگ صحنه‌ها */
const R50I_SFX_CUES: readonly ProceduralSfxCue[] = [
  // تیک‌تاک ساعت در صحنه شروع
  { frame: 18, preset: 'clockTick', volume: 0.24 },
  { frame: 48, preset: 'clockTick', volume: 0.28 },
  { frame: 78, preset: 'clockTick', volume: 0.32, playbackRate: 1.08 },
  // ترنزیشن به صحنه شلوغی + ورود تلویزیون و تلفن
  { frame: 140, preset: 'whoosh', volume: 0.32 },
  { frame: 150, preset: 'pop', volume: 0.36, playbackRate: 0.85 },
  { frame: 204, preset: 'pop', volume: 0.34, playbackRate: 1.05 },
  // مسابقه بوق ماشین‌ها
  { frame: 300, preset: 'horn', volume: 0.22, playbackRate: 1.0 },
  { frame: 324, preset: 'horn', volume: 0.2, playbackRate: 1.12 },
  // ترنزیشن به صحنه آرامش + جرقه لامپ ایده «ولی صبر کن...»
  { frame: 374, preset: 'whoosh', volume: 0.28 },
  { frame: 468, preset: 'ding', volume: 0.44 },
  { frame: 506, preset: 'pop', volume: 0.32, playbackRate: 0.9 },
  // ترنزیشن به حباب سکوت ANC + سوییپ خلاء شدن صدا (آهنگ موردعلاقه توسط MusicSpotlightMixer پخش می‌شود)
  { frame: 554, preset: 'whoosh', volume: 0.26, playbackRate: 0.9 },
  { frame: 600, preset: 'ancEngage', volume: 0.46 },
  // ترنزیشن به صحنه محصول + ضربه رونمایی Anker Soundcore R50i NC + Calloutها
  { frame: 728, preset: 'whoosh', volume: 0.3 },
  { frame: 798, preset: 'revealHit', volume: 0.45 },
  { frame: 814, preset: 'pop', volume: 0.26, playbackRate: 1.15 },
  { frame: 826, preset: 'pop', volume: 0.26, playbackRate: 1.24 },
];

const ReelFiveMinutesInner: React.FC = () => {
  const { durationInFrames } = useVideoConfig();

  // همگام‌سازی خودکار کل ۵ صحنه، افکت‌ها، موسیقی و زیرنویس با طول واقعی voiceover (مثلاً ۴۴ ثانیه)
  const timeScale = durationInFrames / R50I_STORYBOARD.totalDurationInFrames;
  const scaledStoryboard = useMemo(
    () => scaleStoryboard(R50I_STORYBOARD, durationInFrames),
    [durationInFrames]
  );
  const scaledNarration = useMemo(
    () => scaleNarrationScript(R50I_NARRATION, timeScale),
    [timeScale]
  );
  const scaledSfxCues = useMemo(
    () =>
      R50I_SFX_CUES.map((cue) => ({
        ...cue,
        frame: Math.round(cue.frame * timeScale),
      })),
    [timeScale]
  );

  const { byId } = scaledStoryboard;
  const springCfg = { damping: 18, stiffness: 160, mass: 0.9 };

  return (
    <AbsoluteFill style={{ backgroundColor: '#060A14', overflow: 'hidden' }}>
      {/* میکس صوتی خودکار نریشن (روی لوکال به محض گذاشتن voiceover.wav پخش می‌شود) */}
      <AudioMixer voiceover={{ src: voiceoverAudio, volume: 1 }} />

      {/* میکسر هوشمند موسیقی پس‌زمینه + موسیقی موردعلاقه در صحنه هدفون با داکینگ خودکار نریشن */}
      <MusicSpotlightMixer
        bgmSrc={bgmAudio}
        bgmFallbackPreset="subtleBgmLoop"
        bgmStartFromSec={R50I_MUSIC_CONFIG.bgmStartFromSec}
        bgmVolume={R50I_MUSIC_CONFIG.bgmVolume}
        bgmDuckedVolume={R50I_MUSIC_CONFIG.bgmDuckedVolume}
        voiceoverSrc={voiceoverAudio}
        script={scaledNarration}
        spotlights={[
          {
            id: 'anc-favorite-song',
            src: favoriteMusicAudio,
            fallbackPreset: 'lofiChillPad',
            from: byId.ancSilence.from + Math.round(38 * timeScale),
            to: byId.productReveal.from + Math.round(6 * timeScale),
            startFromSec: R50I_MUSIC_CONFIG.favoriteStartFromSec,
            volume: R50I_MUSIC_CONFIG.favoriteVolume,
            duckedVolume: R50I_MUSIC_CONFIG.favoriteDuckedVolume,
            crossfadeFrames: R50I_MUSIC_CONFIG.crossfadeFrames,
          },
        ]}
      />

      {/* افکت‌های صوتی ۱۰۰٪ کدی هماهنگ با اکشن صحنه‌ها */}
      <ProceduralSfxTrack cues={scaledSfxCues} masterVolume={0.85} />

      {/* ترنزیشن‌های هم‌پوشان واقعی با @remotion/transitions (طول کل دقیقاً ۱۰۰٪ هم‌تراز طول نهایی ویدیو) */}
      <TransitionSeries>
        <TransitionSeries.Sequence
          durationInFrames={byId.fiveMinutesHook.durationInFrames + TRANSITION_OVERLAP}
          name={byId.fiveMinutesHook.label}
        >
          <Scene1HookFiveMin
            audioSrc={voiceoverAudio}
            sceneStart={byId.fiveMinutesHook.from}
            sceneDuration={byId.fiveMinutesHook.durationInFrames}
            script={scaledNarration}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-left' })}
          timing={springTiming({
            durationInFrames: TRANSITION_OVERLAP,
            config: springCfg,
          })}
        />

        <TransitionSeries.Sequence
          durationInFrames={byId.sensoryChaos.durationInFrames + TRANSITION_OVERLAP}
          name={byId.sensoryChaos.label}
        >
          <Scene2SensoryChaos
            audioSrc={voiceoverAudio}
            sceneStart={byId.sensoryChaos.from}
            sceneDuration={byId.sensoryChaos.durationInFrames}
            script={scaledNarration}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-top' })}
          timing={springTiming({
            durationInFrames: TRANSITION_OVERLAP,
            config: springCfg,
          })}
        />

        <TransitionSeries.Sequence
          durationInFrames={byId.peaceTwist.durationInFrames + TRANSITION_OVERLAP}
          name={byId.peaceTwist.label}
        >
          <Scene3PeaceTwist
            audioSrc={voiceoverAudio}
            sceneStart={byId.peaceTwist.from}
            sceneDuration={byId.peaceTwist.durationInFrames}
            script={scaledNarration}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={springTiming({
            durationInFrames: TRANSITION_OVERLAP,
            config: { damping: 22, stiffness: 120 },
          })}
        />

        <TransitionSeries.Sequence
          durationInFrames={byId.ancSilence.durationInFrames + TRANSITION_OVERLAP}
          name={byId.ancSilence.label}
        >
          <Scene4AncSilence
            audioSrc={voiceoverAudio}
            sceneStart={byId.ancSilence.from}
            sceneDuration={byId.ancSilence.durationInFrames}
            script={scaledNarration}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-bottom' })}
          timing={springTiming({
            durationInFrames: TRANSITION_OVERLAP,
            config: springCfg,
          })}
        />

        <TransitionSeries.Sequence
          durationInFrames={byId.productReveal.durationInFrames}
          name={byId.productReveal.label}
        >
          <Scene5ProductReveal
            audioSrc={voiceoverAudio}
            sceneStart={byId.productReveal.from}
            sceneDuration={byId.productReveal.durationInFrames}
            script={scaledNarration}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* زیرنویس فارسی کلمه‌به‌کلمه (در لحظه رونمایی نام بزرگ برند موقتاً مخفی می‌شود تا تمرکز روی محصول بماند) */}
      <CaptionOverlay
        script={scaledNarration}
        style="kurzgesagt"
        highlightColor="#FEF08A"
        wordByWord
        hideRanges={[
          {
            from: byId.productReveal.from + Math.round(64 * timeScale),
            to: byId.productReveal.from + Math.round(114 * timeScale),
          },
        ]}
      />

      {/* بافت لطیف کاغذ (در حالت auto فقط در رندر نهایی لوکال فعال می‌شود) */}
      <PaperGrainOverlay opacity={0.05} />
    </AbsoluteFill>
  );
};

/**
 * همگام‌سازی خودکار مدت کل رندر با طول فایل voiceover لوکال
 */
export const calculateR50iMetadata = createAutoDurationMetadata({
  defaultDurationInFrames: R50I_VIDEO_CONFIG.durationInFrames,
  fps: R50I_FPS,
  audioSrc: voiceoverAudio,
  tailPaddingSec: 0.6,
  keepMinimumDuration: false,
});

/**
 * ریلز «فقط پنج دقیقه...! — Anker Soundcore R50i NC» (Engine v3.0)
 * شامل ترنزیشن‌های هم‌پوشان واقعی، افکت صوتی کدی، موشن‌بلور سینمایی، اسلات عکس محصول واقعی و همگام‌سازی خودکار صدا.
 */
export const ReelFiveMinutesR50iNC: React.FC = () => {
  return (
    <CinemaEngine
      theme="cosmicIndigo"
      quality="auto"
      safeZonePreset="instagram-reels"
      direction="rtl"
    >
      <ReelFiveMinutesInner />
    </CinemaEngine>
  );
};

export { R50I_VIDEO_CONFIG };
