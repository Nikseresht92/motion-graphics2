import {
  getAudioData,
  visualizeAudio,
  type MediaUtilsAudioData,
} from '@remotion/media-utils';
import { useEffect, useMemo, useState } from 'react';
import { continueRender, delayRender, useCurrentFrame, useVideoConfig } from 'remotion';
import type { LipSyncState } from '../rigging/kinematics';
import { computeLipSync } from '../rigging/kinematics';
import { clamp, cueToFrame, lerp, seededRandom } from '../utils';

/* ============================================================================
   ۱. تعریف اسکریپت نریشن هوشمند (پشتیبانی هم‌زمان از حالت فقط-متن و حالت با-تایم‌کد)
============================================================================ */

export interface NarrationBeatInput {
  readonly id: string;
  /** متن فارسی (یا ترکیبی فارسی/انگلیسی) نریشن */
  readonly text: string;
  /** ثانیه شروع خام فایل صوتی (اختیاری — در حالت فقط-متن خودکار محاسبه می‌شود) */
  readonly startSec?: number;
  /** ثانیه پایان خام فایل صوتی (اختیاری) */
  readonly endSec?: number;
  /** مدت زمان دلخواه بر حسب ثانیه (اگر startSec/endSec ندارید) */
  readonly durationSec?: number;
  /** مکث کوتاه قبل از این جمله بر حسب ثانیه (فقط در حالت تخمین خودکار) */
  readonly pauseBeforeSec?: number;
  /** کلمه یا عبارت کلیدی برای هایلایت در زیرنویس */
  readonly highlight?: string;
  /** نام گوینده برای صحنه‌های چندکاراکتری (اختیاری) */
  readonly speaker?: string;
}

export interface ResolvedNarrationWord {
  readonly text: string;
  readonly from: number;
  readonly end: number;
}

export interface ResolvedNarrationBeat {
  readonly id: string;
  readonly text: string;
  readonly from: number;
  readonly end: number;
  readonly durationInFrames: number;
  readonly highlight?: string;
  readonly speaker?: string;
  readonly words: readonly ResolvedNarrationWord[];
}

export interface NarrationScript {
  readonly fps: number;
  readonly playbackRate: number;
  readonly totalDurationInFrames: number;
  readonly beats: readonly ResolvedNarrationBeat[];
  readonly byId: Readonly<Record<string, ResolvedNarrationBeat>>;
  /** دریافت جمله فعال در یک فریم مشخص */
  readonly getActiveBeat: (frame: number, speaker?: string) => ResolvedNarrationBeat | null;
  /** آیا گوینده در این فریم در حال صحبت کردن است؟ */
  readonly isSpeakingAt: (frame: number, speaker?: string) => boolean;
}

const estimatePersianDurationSec = (text: string, wordsPerSecond: number): number => {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const punctCount = (text.match(/[،؛.؟!…]/g) ?? []).length;
  const baseSec = words.length / Math.max(1, wordsPerSecond);
  return Math.max(1.1, baseSec + punctCount * 0.18);
};

const splitBeatIntoWords = (
  text: string,
  from: number,
  end: number
): ResolvedNarrationWord[] => {
  const rawWords = text.trim().split(/\s+/).filter(Boolean);
  if (rawWords.length === 0) {
    return [];
  }
  const totalSpan = Math.max(1, end - from);
  const weights = rawWords.map((w) => {
    const cleanLen = Math.max(2, w.replace(/[،؛.؟!«»]/g, '').length);
    const punctBonus = /[،؛.؟!]$/.test(w) ? 2.2 : 0;
    return cleanLen + punctBonus;
  });
  const sumWeights = weights.reduce((acc, v) => acc + v, 0);

  const result: ResolvedNarrationWord[] = [];
  let accW = 0;
  for (let i = 0; i < rawWords.length; i++) {
    const wStart = from + Math.round((accW / sumWeights) * totalSpan);
    accW += weights[i];
    const wEnd =
      i === rawWords.length - 1
        ? end
        : Math.max(wStart + 1, from + Math.round((accW / sumWeights) * totalSpan));
    result.push({
      text: rawWords[i],
      from: wStart,
      end: wEnd,
    });
  }
  return result;
};

/**
 * تبدیل متن نریشن فارسی (چه فقط متن خام بدون فایل صدا، چه با تایم‌کد دقیق صوتی)
 * به یک اسکریپت فریم‌به‌فریم برای زیرنویس، تایم‌لاین و لیپ‌سینک هوشمند.
 */
export const defineNarrationScript = (
  beatsInput: readonly NarrationBeatInput[],
  options?: {
    fps?: number;
    playbackRate?: number;
    /** سرعت طبیعی خوانش فارسی هنگام نبود فایل صوتی (پیش‌فرض 2.35 کلمه در ثانیه) */
    wordsPerSecond?: number;
    /** مکث پیش‌فرض بین جملات در حالت خودکار (ثانیه) */
    gapSec?: number;
    /** فریم شروع کل نریشن */
    startOffsetFrames?: number;
  }
): NarrationScript => {
  const fps = options?.fps ?? 30;
  const playbackRate = options?.playbackRate ?? 1;
  const wps = options?.wordsPerSecond ?? 2.35;
  const gapSec = options?.gapSec ?? 0.22;
  const offsetFrames = Math.max(0, Math.round(options?.startOffsetFrames ?? 0));

  const beats: ResolvedNarrationBeat[] = [];
  const byId: Record<string, ResolvedNarrationBeat> = {};

  let cursorSec = 0;

  for (let i = 0; i < beatsInput.length; i++) {
    const item = beatsInput[i];
    const pauseBefore = item.pauseBeforeSec ?? (i === 0 ? 0 : gapSec);
    const startSec =
      typeof item.startSec === 'number' ? item.startSec : cursorSec + pauseBefore;
    const estDur =
      typeof item.durationSec === 'number'
        ? item.durationSec
        : estimatePersianDurationSec(item.text, wps);
    const endSec =
      typeof item.endSec === 'number'
        ? Math.max(startSec + 0.15, item.endSec)
        : startSec + estDur;

    const from = offsetFrames + cueToFrame(startSec, fps, playbackRate);
    const end = Math.max(from + 2, offsetFrames + cueToFrame(endSec, fps, playbackRate));
    const resolved: ResolvedNarrationBeat = {
      id: item.id,
      text: item.text,
      from,
      end,
      durationInFrames: end - from,
      highlight: item.highlight,
      speaker: item.speaker,
      words: splitBeatIntoWords(item.text, from, end),
    };

    beats.push(resolved);
    byId[item.id] = resolved;
    cursorSec = endSec;
  }

  const totalDurationInFrames =
    beats.length > 0 ? beats[beats.length - 1].end : 1;

  const getActiveBeat = (
    frame: number,
    speaker?: string
  ): ResolvedNarrationBeat | null => {
    for (let i = 0; i < beats.length; i++) {
      const b = beats[i];
      if (frame >= b.from && frame <= b.end) {
        if (!speaker || !b.speaker || b.speaker === speaker) {
          return b;
        }
      }
    }
    return null;
  };

  return {
    fps,
    playbackRate,
    totalDurationInFrames,
    beats,
    byId,
    getActiveBeat,
    isSpeakingAt: (frame: number, speaker?: string) =>
      getActiveBeat(frame, speaker) !== null,
  };
};

/* ============================================================================
   ۲. لیپ‌سینک هوشمند مبتنی بر واج‌های فارسی (برای وقتی فایل صوتی هنوز آپلود نشده!)
============================================================================ */

const OPEN_VOWELS = new Set(['ا', 'آ', 'ع', 'ء', 'أ', 'إ', 'a', 'A']);
const ROUND_VOWELS = new Set(['و', 'o', 'O', 'u', 'U']);
const WIDE_VOWELS = new Set(['ی', 'ي', 'ه', 'ة', 'e', 'E', 'i', 'I']);
const CLOSED_LABIALS = new Set(['ب', 'پ', 'م', 'ف', 'b', 'p', 'm', 'f', 'B', 'P', 'M', 'F']);
const PAUSE_CHARS = new Set(['،', '؛', '.', '؟', '!', ':', '…', ' ', '\u200c']);

/**
 * تبدیل دقیق متن فارسی جمله فعال در هر فریم به حرکت واقعی دهان (Viseme Mapping).
 * باعث می‌شود در پیش‌نمایش AI Studio بدون داشتن فایل صوتی، لب‌خوانی کاراکتر
 * دقیقاً هماهنگ با زیرنویس و هجاهای فارسی عمل کند.
 */
export const computeTextLipSync = (
  script: NarrationScript,
  frame: number,
  options?: { speaker?: string; intensity?: number; seed?: number }
): LipSyncState => {
  const intensity = options?.intensity ?? 1;
  const seed = options?.seed ?? 1;
  const beat = script.getActiveBeat(frame, options?.speaker);
  if (!beat || intensity <= 0.01) {
    return { open: 0, width: 1 };
  }

  // پیدا کردن کلمه فعال در همین فریم
  let activeWord: ResolvedNarrationWord | null = null;
  for (let i = 0; i < beat.words.length; i++) {
    const w = beat.words[i];
    if (frame >= w.from && frame <= w.end) {
      activeWord = w;
      break;
    }
  }
  if (!activeWord) {
    return { open: 0, width: 1 };
  }

  const wordSpan = Math.max(1, activeWord.end - activeWord.from);
  const wordProgress = clamp((frame - activeWord.from) / wordSpan, 0, 0.999);
  const chars = Array.from(activeWord.text);
  const charIdx = Math.min(chars.length - 1, Math.floor(wordProgress * chars.length));
  const ch = chars[charIdx] ?? '';

  // پاکت نرم ابتدا و انتهای هر کلمه برای جلوگیری از پرش ناگهانی فک
  const wordEnv = Math.sin(clamp(wordProgress, 0, 1) * Math.PI);
  const syllPulse = 0.55 + 0.45 * Math.sin(wordProgress * Math.PI * Math.max(2, chars.length * 0.75));
  const jitter = 0.85 + 0.3 * seededRandom(seed * 31 + charIdx * 7.1 + activeWord.from);

  if (PAUSE_CHARS.has(ch)) {
    return { open: 0.04, width: 0.98 };
  }
  if (CLOSED_LABIALS.has(ch)) {
    return { open: 0.05 * intensity, width: 0.92 };
  }
  if (OPEN_VOWELS.has(ch)) {
    return {
      open: clamp(0.88 * syllPulse * jitter * intensity, 0, 1),
      width: 1.08,
    };
  }
  if (ROUND_VOWELS.has(ch)) {
    return {
      open: clamp(0.7 * syllPulse * jitter * intensity, 0, 1),
      width: 0.68,
    };
  }
  if (WIDE_VOWELS.has(ch)) {
    return {
      open: clamp(0.56 * syllPulse * jitter * intensity, 0, 1),
      width: 1.24,
    };
  }

  // صامت‌های میانی فارسی (ت، د، ر، س، ش، ن، ل، ک، گ ...)
  return {
    open: clamp((0.28 + 0.38 * wordEnv * syllPulse) * jitter * intensity, 0, 0.95),
    width: lerp(0.88, 1.1, seededRandom(seed * 19 + charIdx * 11.3)),
  };
};

/* ============================================================================
   ۳. هوک لیپ‌سینک دوحالته خودکار (useSmartLipSync)
   - روی لوکال با فایل صوتی واقعی -> تحلیل فرکانس واقعی صدا (@remotion/media-utils)
   - در AI Studio بدون فایل صوتی (یا فایل سایلنت موقت) -> لیپ‌سینک خودکار از متن فارسی!
============================================================================ */

export interface SmartLipSyncOptions {
  /** آدرس فایل صوتی (اختیاری — اگر در AI Studio سایلنت باشد خودکار به حالت متنی سوییچ می‌کند) */
  readonly audioSrc?: string;
  /** اسکریپت نریشن فارسی (برای لیپ‌سینک خودکار هنگام نبود فایل صوتی) */
  readonly script?: NarrationScript;
  /** سرعت پخش نریشن (پیش‌فرض 1) */
  readonly playbackRate?: number;
  /** فریم شروع فایل صوتی */
  readonly audioStartFrame?: number;
  /** افست سینک بر حسب فریم */
  readonly syncOffsetFrames?: number;
  /** نام گوینده در صورت وجود چند کاراکتر */
  readonly speaker?: string;
  /** شدت باز شدن دهان (پیش‌فرض 1) */
  readonly intensity?: number;
  /** بذر قطعی */
  readonly seed?: number;
  /** فعال یا غیرفعال بودن صحبت در کل */
  readonly active?: boolean;
}

export interface SmartLipSyncResult extends LipSyncState {
  /** منبع فعال لیپ‌سینک: 'audio' (موج واقعی صدا)، 'script' (متن فارسی)، یا 'procedural' */
  readonly mode: 'audio' | 'script' | 'procedural' | 'silent';
}

const isAudioBufferNonSilent = (data: MediaUtilsAudioData): boolean => {
  const channel = data.channelWaveforms[0];
  if (!channel || channel.length === 0) {
    return false;
  }
  // نمونه‌برداری سریع از کل فایل (حدود ۱۲۰۰ نمونه) برای تشخیص فایل سایلنت fallback
  const step = Math.max(1, Math.floor(channel.length / 1200));
  let maxPeak = 0;
  for (let i = 0; i < channel.length; i += step) {
    const abs = Math.abs(channel[i]);
    if (abs > maxPeak) {
      maxPeak = abs;
      if (maxPeak > 0.008) {
        return true;
      }
    }
  }
  return maxPeak > 0.004;
};

/**
 * هوک هوشمند لیپ‌سینک برای گردش‌کار «متن در AI Studio + فایل صدا روی لوکال».
 * بدون نیاز به تغییر حتی یک خط کد بین پیش‌نمایش ابری و رندر محلی،
 * به محض قرار دادن فایل صوتی واقعی روی سیستم شما به موج صوتی واقعی سوییچ می‌کند.
 */
export const useSmartLipSync = (
  options: SmartLipSyncOptions
): SmartLipSyncResult => {
  const rawFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const {
    audioSrc,
    script,
    playbackRate = 1,
    audioStartFrame = 0,
    syncOffsetFrames = 0,
    speaker,
    intensity = 1,
    seed = 1,
    active = true,
  } = options;

  const [audioData, setAudioData] = useState<MediaUtilsAudioData | null>(null);

  useEffect(() => {
    if (!audioSrc) {
      setAudioData(null);
      return;
    }

    let cancelled = false;
    const handle = delayRender(`smart-lipsync-load`, {
      timeoutInMilliseconds: 10000,
    });

    getAudioData(audioSrc)
      .then((data) => {
        if (!cancelled) {
          setAudioData(data);
        }
        continueRender(handle);
      })
      .catch(() => {
        if (!cancelled) {
          setAudioData(null);
        }
        continueRender(handle);
      });

    return () => {
      cancelled = true;
    };
  }, [audioSrc]);

  const hasRealAudio = useMemo(() => {
    if (!audioData) {
      return false;
    }
    return isAudioBufferNonSilent(audioData);
  }, [audioData]);

  if (!active || intensity <= 0.01) {
    return { open: 0, width: 1, mode: 'silent' };
  }

  const syncedFrame = rawFrame - syncOffsetFrames;

  // حالت ۱: فایل صوتی واقعی موجود است (مثلاً روی کامپیوتر لوکال شما) -> تحلیل فرکانس گفتار!
  if (hasRealAudio && audioData) {
    // اگر speaker مشخص شده و در اسکریپت گوینده دیگری صحبت می‌کند، دهان این کاراکتر بسته بماند
    if (speaker && script && !script.isSpeakingAt(syncedFrame, speaker)) {
      return { open: 0, width: 1, mode: 'audio' };
    }

    const audioLocalFrame = Math.max(
      0,
      Math.round((syncedFrame - audioStartFrame) * playbackRate)
    );
    const audioSec = audioLocalFrame / Math.max(1, fps);

    if (audioSec <= audioData.durationInSeconds) {
      const bins = visualizeAudio({
        fps,
        frame: audioLocalFrame,
        audioData,
        numberOfSamples: 16,
        smoothing: true,
      });

      // انرژی باند فرکانسی گفتار انسان (باندهای ۱ تا ۷)
      const speechEnergy =
        (bins[1] + bins[2] * 1.4 + bins[3] * 1.5 + bins[4] * 1.3 + bins[5] + bins[6] * 0.8) /
        7;
      const highEnergy = (bins[7] + bins[8] + bins[9] + bins[10]) / 4;

      const gated = Math.max(0, speechEnergy - 0.015);
      const open = clamp(Math.pow(gated * 4.8, 0.78) * intensity, 0, 1);
      const width = clamp(0.84 + highEnergy * 2.2 - speechEnergy * 0.25, 0.68, 1.3);

      return { open, width, mode: 'audio' };
    }
  }

  // حالت ۲: در AI Studio بدون فایل صدا (یا با فایل سایلنت موقت) -> لیپ‌سینک دقیق از متن فارسی!
  if (script) {
    const lip = computeTextLipSync(script, syncedFrame, {
      speaker,
      intensity,
      seed,
    });
    return { ...lip, mode: 'script' };
  }

  // حالت ۳: بدون صدا و بدون اسکریپت -> الگوی گفتار رویه‌ای
  const fallback = computeLipSync(syncedFrame, seed, true, intensity);
  return { ...fallback, mode: 'procedural' };
};

/**
 * مقیاس‌دهی خودکار کل اسکریپت نریشن (جملات و تک‌تک کلمات) به نسبت طول واقعی فایل voiceover
 * تا زیرنویس‌ها، لیپ‌سینک و داکینگ موسیقی دقیقاً هم‌گام با کل مدت جدید ویدیو پخش شوند.
 */
export const scaleNarrationScript = (
  script: NarrationScript,
  scale: number
): NarrationScript => {
  if (!Number.isFinite(scale) || Math.abs(scale - 1) < 0.001) {
    return script;
  }

  const safeScale = Math.max(0.25, scale);
  const beats: ResolvedNarrationBeat[] = [];
  const byId: Record<string, ResolvedNarrationBeat> = {};

  for (let i = 0; i < script.beats.length; i++) {
    const b = script.beats[i];
    const from = Math.round(b.from * safeScale);
    const end = Math.max(from + 2, Math.round(b.end * safeScale));
    const words: ResolvedNarrationWord[] = b.words.map((w) => {
      const wFrom = Math.round(w.from * safeScale);
      const wEnd = Math.max(wFrom + 1, Math.round(w.end * safeScale));
      return { text: w.text, from: wFrom, end: wEnd };
    });

    const resolved: ResolvedNarrationBeat = {
      id: b.id,
      text: b.text,
      from,
      end,
      durationInFrames: end - from,
      highlight: b.highlight,
      speaker: b.speaker,
      words,
    };

    beats.push(resolved);
    byId[b.id] = resolved;
  }

  const totalDurationInFrames =
    beats.length > 0 ? beats[beats.length - 1].end : script.totalDurationInFrames;

  const getActiveBeat = (
    frame: number,
    speaker?: string
  ): ResolvedNarrationBeat | null => {
    for (let i = 0; i < beats.length; i++) {
      const b = beats[i];
      if (frame >= b.from && frame <= b.end) {
        if (!speaker || !b.speaker || b.speaker === speaker) {
          return b;
        }
      }
    }
    return null;
  };

  return {
    fps: script.fps,
    playbackRate: script.playbackRate,
    totalDurationInFrames,
    beats,
    byId,
    getActiveBeat,
    isSpeakingAt: (frame: number, speaker?: string) =>
      getActiveBeat(frame, speaker) !== null,
  };
};

/* ============================================================================
   ۴. همگام‌سازی خودکار طول کامپوزیشن با فایل صوتی لوکال (calculateMetadata)
============================================================================ */

export interface AutoDurationMetadataOptions {
  readonly defaultDurationInFrames: number;
  readonly fps: number;
  readonly audioSrc?: string;
  /** مکث کوتاه پایان ویدیو بعد از اتمام نریشن (پیش‌فرض 0.6 ثانیه) */
  readonly tailPaddingSec?: number;
  /** اگر false باشد، ویدیو دقیقاً با طول نریشن (چه کوتاه‌تر چه بلندتر) هماهنگ می‌شود */
  readonly keepMinimumDuration?: boolean;
  /** حداقل مجاز طول ویدیو به فریم وقتی keepMinimumDuration=false است (پیش‌فرض 180 فریم) */
  readonly minDurationFrames?: number;
}

/**
 * ساخت خودکار تابع `calculateMetadata` برای Remotion `<Composition>`:
 * - در AI Studio (فایل صوتی سایلنت موقت): دقیقاً `defaultDurationInFrames` را برمی‌گرداند.
 * - روی کامپیوتر شخصی با فایل صوتی واقعی: مدت دقیق صدا را با `getAudioData` می‌خواند
 *   و طول کل کامپوزیشن را دقیقاً با فایل نریشن شما هماهنگ می‌کند.
 */
export function createAutoDurationMetadata(
  options: AutoDurationMetadataOptions
) {
  const {
    defaultDurationInFrames,
    fps,
    audioSrc,
    tailPaddingSec = 0.6,
    keepMinimumDuration = false,
    minDurationFrames = 180,
  } = options;

  return async () => {
    if (!audioSrc) {
      return { durationInFrames: defaultDurationInFrames };
    }
    try {
      const data = await getAudioData(audioSrc);
      const isRealRecording =
        isAudioBufferNonSilent(data) || data.durationInSeconds > 1.8;
      if (!isRealRecording) {
        return { durationInFrames: defaultDurationInFrames };
      }
      const audioFrames = Math.ceil((data.durationInSeconds + tailPaddingSec) * fps);
      const durationInFrames = keepMinimumDuration
        ? Math.max(defaultDurationInFrames, audioFrames)
        : Math.max(minDurationFrames, audioFrames);
      return { durationInFrames };
    } catch {
      return { durationInFrames: defaultDurationInFrames };
    }
  };
}

