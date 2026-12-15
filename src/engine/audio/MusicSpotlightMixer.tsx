import { getAudioData, type MediaUtilsAudioData } from '@remotion/media-utils';
import React, { useEffect, useState } from 'react';
import {
  Audio,
  Sequence,
  continueRender,
  delayRender,
  useVideoConfig,
} from 'remotion';
import { clamp, lerp, smoothstep } from '../utils';
import type { NarrationScript } from './narration';
import {
  getProceduralSfxUri,
  type ProceduralSfxPreset,
} from './proceduralSfx';

const realAudioProbeCache = new Map<string, boolean>();
const speechEnvelopeCache = new Map<string, Float32Array | null>();

function isAudioNonSilent(data: MediaUtilsAudioData): boolean {
  const ch = data.channelWaveforms[0];
  if (!ch || ch.length === 0) {
    return false;
  }
  const step = Math.max(1, Math.floor(ch.length / 2000));
  for (let i = 0; i < ch.length; i += step) {
    if (Math.abs(ch[i]) > 0.0025) {
      return true;
    }
  }
  return false;
}

/**
 * استخراج پوش حضور صدا (Voice Activity Envelope) به ازای هر فریم از فایل واقعی voiceover
 * تا موسیقی پس‌زمینه و آهنگ موردعلاقه دقیقاً بر اساس صدای واقعی گوینده داک شوند (Sidechain Ducking).
 */
function buildSpeechPresenceEnvelope(
  data: MediaUtilsAudioData,
  fps: number
): Float32Array | null {
  if (!isAudioNonSilent(data)) {
    return null;
  }

  const ch = data.channelWaveforms[0];
  const samplesPerFrame = Math.max(1, Math.floor(data.sampleRate / fps));
  const totalFrames = Math.max(1, Math.ceil(ch.length / samplesPerFrame));
  const rawActive = new Uint8Array(totalFrames);

  // ۱. اندازه‌گیری انرژی RMS در هر فریم
  for (let f = 0; f < totalFrames; f++) {
    const start = f * samplesPerFrame;
    const end = Math.min(ch.length, start + samplesPerFrame);
    let sumSq = 0;
    const stride = Math.max(1, Math.floor((end - start) / 160));
    let count = 0;
    for (let i = start; i < end; i += stride) {
      const s = ch[i];
      sumSq += s * s;
      count++;
    }
    const rms = count > 0 ? Math.sqrt(sumSq / count) : 0;
    rawActive[f] = rms > 0.016 ? 1 : 0;
  }

  // ۲. افزودن پیش‌افت (lookahead = 4 فریم) و نگه‌داشت (hold = 7 فریم) برای جلوگیری از نوسان بین هجاها
  const padded = new Uint8Array(totalFrames);
  const lookahead = 4;
  const hold = 7;
  for (let f = 0; f < totalFrames; f++) {
    if (rawActive[f] === 1) {
      const from = Math.max(0, f - lookahead);
      const to = Math.min(totalFrames - 1, f + hold);
      for (let k = from; k <= to; k++) {
        padded[k] = 1;
      }
    }
  }

  // ۳. هموارسازی با میانگین متحرک ۷ فریمی برای داکینگ ابریشمی
  const smoothed = new Float32Array(totalFrames);
  const radius = 3;
  for (let f = 0; f < totalFrames; f++) {
    let sum = 0;
    let count = 0;
    for (let k = Math.max(0, f - radius); k <= Math.min(totalFrames - 1, f + radius); k++) {
      sum += padded[k];
      count++;
    }
    smoothed[f] = count > 0 ? sum / count : 0;
  }

  return smoothed;
}

/**
 * تشخیص خودکار فایل صوتی واقعی روی لوکال در مقابل فایل سکوت موقت AI Studio
 */
function useHasRealAudio(src?: string): boolean {
  const cached = src ? realAudioProbeCache.get(src) : undefined;
  const [isReal, setIsReal] = useState<boolean>(cached ?? false);

  useEffect(() => {
    if (!src) {
      setIsReal(false);
      return;
    }
    const existing = realAudioProbeCache.get(src);
    if (existing !== undefined) {
      setIsReal(existing);
      return;
    }

    let cancelled = false;
    const handle = delayRender(`Probing music track: ${src}`);
    getAudioData(src)
      .then((data) => {
        const nonSilent = isAudioNonSilent(data);
        realAudioProbeCache.set(src, nonSilent);
        if (!cancelled) {
          setIsReal(nonSilent);
        }
      })
      .catch(() => {
        realAudioProbeCache.set(src, false);
        if (!cancelled) {
          setIsReal(false);
        }
      })
      .finally(() => {
        continueRender(handle);
      });

    return () => {
      cancelled = true;
    };
  }, [src]);

  return isReal;
}

/**
 * خواندن پوش واقعی صدای گوینده (در صورت وجود فایل voiceover روی لوکال)
 */
function useVoiceoverSpeechEnvelope(
  voiceoverSrc: string | undefined,
  fps: number
): Float32Array | null {
  const cacheKey = voiceoverSrc ? `${voiceoverSrc}@${fps}` : '';
  const cached = cacheKey ? speechEnvelopeCache.get(cacheKey) : undefined;
  const [envelope, setEnvelope] = useState<Float32Array | null>(cached ?? null);

  useEffect(() => {
    if (!voiceoverSrc) {
      setEnvelope(null);
      return;
    }
    if (speechEnvelopeCache.has(cacheKey)) {
      setEnvelope(speechEnvelopeCache.get(cacheKey) ?? null);
      return;
    }

    let cancelled = false;
    const handle = delayRender(`Analyzing voiceover for sidechain ducking: ${voiceoverSrc}`);
    getAudioData(voiceoverSrc)
      .then((data) => {
        const env = buildSpeechPresenceEnvelope(data, fps);
        speechEnvelopeCache.set(cacheKey, env);
        if (!cancelled) {
          setEnvelope(env);
        }
      })
      .catch(() => {
        speechEnvelopeCache.set(cacheKey, null);
        if (!cancelled) {
          setEnvelope(null);
        }
      })
      .finally(() => {
        continueRender(handle);
      });

    return () => {
      cancelled = true;
    };
  }, [voiceoverSrc, fps, cacheKey]);

  return envelope;
}

/**
 * محاسبه نرم کاهش ولوم موسیقی هنگام صحبت گوینده (Voiceover Auto-Ducking)
 * - اگر فایل voiceover واقعی روی لوکال باشد، مستقیماً از انرژی موج صدای واقعی (Sidechain) داک می‌شود.
 * - در غیر این صورت از تایمینگ اسکریپت نریشن استفاده می‌شود تا پیش‌نمایش AI Studio هم دقیق باشد.
 */
function computeSpeechDuckFactor(
  globalFrame: number,
  script: NarrationScript | undefined,
  speechEnvelope: Float32Array | null,
  duckLevel = 0.35,
  rampFrames = 8
): number {
  if (speechEnvelope && speechEnvelope.length > 0) {
    const idx = Math.floor(globalFrame);
    const presence =
      idx >= 0 && idx < speechEnvelope.length ? speechEnvelope[idx] : 0;
    return clamp(lerp(1, duckLevel, presence), 0, 1);
  }

  if (!script || script.beats.length === 0) {
    return 1;
  }

  let factor = 1;
  for (let i = 0; i < script.beats.length; i++) {
    const b = script.beats[i];
    if (globalFrame <= b.from - rampFrames || globalFrame >= b.end + rampFrames) {
      continue;
    }
    let f = duckLevel;
    if (globalFrame < b.from) {
      const t = smoothstep(b.from - rampFrames, b.from, globalFrame);
      f = lerp(1, duckLevel, t);
    } else if (globalFrame > b.end) {
      const t = smoothstep(b.end, b.end + rampFrames, globalFrame);
      f = lerp(duckLevel, 1, t);
    }
    factor = Math.min(factor, f);
  }

  return clamp(factor, 0, 1);
}

export interface MusicSpotlightWindow {
  readonly id: string;
  /** فایل موسیقی موردعلاقه روی لوکال (مثلاً import favoriteMusic from './favorite-music.mp3') */
  readonly src?: string;
  /** ترک کدی جایگزین در AI Studio وقتی هنوز فایل واقعی گذاشته نشده */
  readonly fallbackPreset?: ProceduralSfxPreset;
  /** فریم شروع بازه پخش موسیقی موردعلاقه */
  readonly from: number;
  /** فریم پایان بازه پخش موسیقی موردعلاقه */
  readonly to: number;
  /** از چه ثانیه‌ای از آهنگ موردعلاقه شروع شود (مثلاً ثانیه 0 یا ثانیه اوج آهنگ) */
  readonly startFromSec?: number;
  /** ولوم در مکث‌های بین صحبت (پیش‌فرض 0.32) */
  readonly volume?: number;
  /** ولوم هنگام صحبت گوینده تا به voiceover آسیبی نرسد (پیش‌فرض 0.11) */
  readonly duckedVolume?: number;
  /** طول کراس‌فید نرم ورود و خروج به فریم (پیش‌فرض 14) */
  readonly crossfadeFrames?: number;
}

export interface MusicSpotlightMixerProps {
  /** فایل موسیقی پس‌زمینه اصلی (مثلاً import bgm from './bgm.mp3') */
  bgmSrc?: string;
  /** موسیقی پس‌زمینه کدی جایگزین در AI Studio در صورت نبود bgm.mp3 */
  bgmFallbackPreset?: ProceduralSfxPreset;
  /** از چه ثانیه‌ای از موسیقی پس‌زمینه شروع شود */
  bgmStartFromSec?: number;
  /** ولوم موسیقی پس‌زمینه در مکث‌ها (پیش‌فرض 0.16) */
  bgmVolume?: number;
  /** ولوم موسیقی پس‌زمینه هنگام صحبت گوینده (پیش‌فرض 0.065) */
  bgmDuckedVolume?: number;
  /** فایل نریشن اصلی برای Sidechain Ducking دقیق روی موج صدای واقعی گوینده */
  voiceoverSrc?: string;
  /** اسکریپت نریشن برای داکینگ خودکار در پیش‌نمایش بدون فایل صوتی */
  script?: NarrationScript;
  /** بازه‌های موسیقی ویژه (مثل آهنگ موردعلاقه کاربر در صحنه هدفون) — در این بازه‌ها BGM کاملاً قطع می‌شود */
  spotlights: readonly MusicSpotlightWindow[];
  fadeInFrames?: number;
  fadeOutFrames?: number;
}

interface SpotlightTrackPlayerProps {
  win: MusicSpotlightWindow;
  script?: NarrationScript;
  speechEnvelope: Float32Array | null;
  fps: number;
}

const SpotlightTrackPlayer: React.FC<SpotlightTrackPlayerProps> = ({
  win,
  script,
  speechEnvelope,
  fps,
}) => {
  const hasRealFavorite = useHasRealAudio(win.src);
  const resolvedSrc = hasRealFavorite
    ? win.src
    : win.fallbackPreset
      ? getProceduralSfxUri(win.fallbackPreset)
      : undefined;

  if (!resolvedSrc) {
    return null;
  }

  const duration = Math.max(1, win.to - win.from);
  const fadeFrames = Math.max(1, win.crossfadeFrames ?? 14);
  const peakVol = clamp(win.volume ?? 0.32, 0, 1);
  const duckedVol = clamp(win.duckedVolume ?? 0.11, 0, peakVol);
  const duckRatio = peakVol > 0 ? duckedVol / peakVol : 0.35;
  const startFromFrames = hasRealFavorite
    ? Math.max(0, Math.round((win.startFromSec ?? 0) * fps))
    : 0;

  return (
    <Sequence from={win.from} durationInFrames={duration} layout="none">
      <Audio
        src={resolvedSrc}
        startFrom={startFromFrames}
        loop
        volume={(localFrame) => {
          const globalFrame = win.from + localFrame;
          const fadeIn = smoothstep(0, fadeFrames, localFrame);
          const fadeOut = 1 - smoothstep(duration - fadeFrames, duration, localFrame);
          const windowEnv = Math.min(fadeIn, fadeOut);
          const speechDuck = computeSpeechDuckFactor(
            globalFrame,
            script,
            speechEnvelope,
            duckRatio,
            8
          );
          return clamp(peakVol * windowEnv * speechDuck, 0, 1);
        }}
      />
    </Sequence>
  );
};

/**
 * MusicSpotlightMixer — میکسر حرفه‌ای دوگانه موسیقی پس‌زمینه + موسیقی موردعلاقه با داکینگ خودکار نریشن:
 * ۱. موسیقی پس‌زمینه اصلی (bgm.mp3 یا بستر کدی) در کل ویدیو زیر صدای نریشن به‌نرمی پخش می‌شود.
 * ۲. در بازه‌های `spotlights` (مثلاً صحنه موزیک و ANC)، موسیقی پس‌زمینه با کراس‌فید نرم به صفر می‌رسد
 *    و موسیقی موردعلاقه کاربر (`favorite-music.mp3`) جایگزین آن می‌شود.
 * ۳. در تمام لحظات صحبت گوینده، هر دو ترک به‌طور خودکار داک (کم‌صدا) می‌شوند تا voiceover ۱۰۰٪ شفاف بماند.
 * ۴. پس از پایان صحنه موسیقی، آهنگ موردعلاقه نرم محو شده و موسیقی پس‌زمینه اصلی دوباره برمی‌گردد.
 */
export const MusicSpotlightMixer: React.FC<MusicSpotlightMixerProps> = ({
  bgmSrc,
  bgmFallbackPreset,
  bgmStartFromSec = 0,
  bgmVolume = 0.16,
  bgmDuckedVolume = 0.065,
  voiceoverSrc,
  script,
  spotlights,
  fadeInFrames = 18,
  fadeOutFrames = 30,
}) => {
  const { fps, durationInFrames } = useVideoConfig();
  const hasRealBgm = useHasRealAudio(bgmSrc);
  const speechEnvelope = useVoiceoverSpeechEnvelope(voiceoverSrc, fps);

  const resolvedBgmSrc = hasRealBgm
    ? bgmSrc
    : bgmFallbackPreset
      ? getProceduralSfxUri(bgmFallbackPreset)
      : undefined;

  const bgmDuckRatio = bgmVolume > 0 ? clamp(bgmDuckedVolume / bgmVolume, 0, 1) : 0.4;
  const bgmStartFrom = hasRealBgm ? Math.max(0, Math.round(bgmStartFromSec * fps)) : 0;

  return (
    <>
      {/* ۱. موسیقی پس‌زمینه اصلی — در بازه موسیقی موردعلاقه کاملاً به ۰ می‌رود و بعد برمی‌گردد */}
      {resolvedBgmSrc && bgmVolume > 0 ? (
        <Audio
          src={resolvedBgmSrc}
          startFrom={bgmStartFrom}
          loop
          volume={(frame) => {
            const fadeIn = fadeInFrames > 0 ? smoothstep(0, fadeInFrames, frame) : 1;
            const fadeOut =
              fadeOutFrames > 0
                ? 1 - smoothstep(Math.max(0, durationInFrames - fadeOutFrames), durationInFrames, frame)
                : 1;
            const edgeEnv = Math.min(fadeIn, fadeOut);

            // در طول بازه هر Spotlight (آهنگ موردعلاقه)، موسیقی پس‌زمینه کاملاً قطع می‌شود (0)
            let spotlightCut = 1;
            for (let i = 0; i < spotlights.length; i++) {
              const sp = spotlights[i];
              const ramp = Math.max(1, sp.crossfadeFrames ?? 14);
              if (frame <= sp.from - ramp || frame >= sp.to + ramp) {
                continue;
              }
              if (frame < sp.from) {
                spotlightCut = Math.min(spotlightCut, 1 - smoothstep(sp.from - ramp, sp.from, frame));
              } else if (frame > sp.to) {
                spotlightCut = Math.min(spotlightCut, smoothstep(sp.to, sp.to + ramp, frame));
              } else {
                spotlightCut = 0;
              }
            }

            const speechDuck = computeSpeechDuckFactor(
              frame,
              script,
              speechEnvelope,
              bgmDuckRatio,
              8
            );
            return clamp(bgmVolume * edgeEnv * spotlightCut * speechDuck, 0, 1);
          }}
        />
      ) : null}

      {/* ۲. موسیقی‌های موردعلاقه در بازه‌های مشخص با کراس‌فید و داکینگ خودکار نریشن */}
      {spotlights.map((win) => (
        <SpotlightTrackPlayer
          key={win.id}
          win={win}
          script={script}
          speechEnvelope={speechEnvelope}
          fps={fps}
        />
      ))}
    </>
  );
};
