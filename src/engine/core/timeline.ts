import { useRemotionEnvironment } from 'remotion';
import type { EngineQuality } from '../types';
import { clamp, cueToFrame, progressInRange } from '../utils';

/**
 * یک صحنه در استوری‌برد واحد موتور
 */
export interface StoryboardSceneInput {
  readonly id: string;
  /** مدت زمان صحنه بر حسب ثانیه (در صورت نبود durationInFrames) */
  readonly durationSec?: number;
  /** مدت زمان صریح بر حسب فریم */
  readonly durationInFrames?: number;
  /** همپوشانی انتهای صحنه با صحنه بعدی برای ترنزیشن نرم (فریم) */
  readonly overlapFrames?: number;
  /** عنوان اختیاری صحنه برای نمایش در تایم‌لاین Remotion Studio */
  readonly label?: string;
}

export interface ResolvedStoryboardScene {
  readonly id: string;
  readonly label: string;
  readonly from: number;
  readonly durationInFrames: number;
  readonly end: number;
  readonly overlapFrames: number;
}

export interface StoryboardTimeline<TId extends string> {
  readonly fps: number;
  readonly playbackRate: number;
  readonly totalDurationInFrames: number;
  readonly scenes: readonly ResolvedStoryboardScene[];
  readonly byId: Readonly<Record<TId, ResolvedStoryboardScene>>;
  /** یافتن صحنه فعال در یک فریم مشخص */
  getActiveScene: (frame: number) => ResolvedStoryboardScene;
  /** پیشرفت نرمال‌شده (0 تا 1) داخل یک صحنه خاص */
  getSceneProgress: (id: TId, frame: number) => number;
  /** تبدیل فریم سراسری به فریم محلی یک صحنه */
  toLocalFrame: (id: TId, frame: number) => number;
}

/**
 * ساخت تایم‌لاین یکپارچه، قطعی و تایپ‌سیف از لیست صحنه‌ها.
 * پشتیبانی هم‌زمان از زمان‌بندی ثانیه‌محور (با ضریب سرعت نریشن) و فریم‌محور.
 */
export const defineStoryboard = <
  const TScenes extends readonly StoryboardSceneInput[],
>(
  scenesInput: TScenes,
  options?: {
    fps?: number;
    playbackRate?: number;
  }
): StoryboardTimeline<TScenes[number]['id']> => {
  type TId = TScenes[number]['id'];
  const fps = options?.fps ?? 30;
  const playbackRate = options?.playbackRate ?? 1;

  const resolved: ResolvedStoryboardScene[] = [];
  const byId = {} as Record<TId, ResolvedStoryboardScene>;

  let cursor = 0;

  for (let i = 0; i < scenesInput.length; i++) {
    const item = scenesInput[i];
    const baseDuration =
      typeof item.durationInFrames === 'number'
        ? Math.max(1, Math.round(item.durationInFrames))
        : Math.max(1, cueToFrame(item.durationSec ?? 3, fps, playbackRate));
    const overlap = Math.max(0, Math.round(item.overlapFrames ?? 0));
    const from = cursor;
    const durationInFrames = baseDuration + overlap;
    const end = from + durationInFrames;

    const entry: ResolvedStoryboardScene = {
      id: item.id,
      label: item.label ?? item.id,
      from,
      durationInFrames,
      end,
      overlapFrames: overlap,
    };

    resolved.push(entry);
    byId[item.id as TId] = entry;
    cursor = from + baseDuration;
  }

  const totalDurationInFrames =
    resolved.length > 0 ? resolved[resolved.length - 1].end : 1;

  return {
    fps,
    playbackRate,
    totalDurationInFrames,
    scenes: resolved,
    byId,
    getActiveScene(frame: number): ResolvedStoryboardScene {
      for (let i = resolved.length - 1; i >= 0; i--) {
        const s = resolved[i];
        if (frame >= s.from && frame < s.end) {
          return s;
        }
      }
      return frame < 0 ? resolved[0] : resolved[resolved.length - 1];
    },
    getSceneProgress(id: TId, frame: number): number {
      const s = byId[id];
      if (!s) {
        return 0;
      }
      return progressInRange(frame, s.from, s.end);
    },
    toLocalFrame(id: TId, frame: number): number {
      const s = byId[id];
      if (!s) {
        return 0;
      }
      return clamp(frame - s.from, 0, Math.max(0, s.durationInFrames - 1));
    },
  };
};

/**
 * تشخیص هوشمند کیفیت رندر:
 * - در پیش‌نمایش AI Studio / Remotion Studio روی 'preview' (سبک و سریع)
 * - در رندر محلی (`npx remotion render`) به صورت خودکار روی 'final' (حداکثر کیفیت)
 */
export const useResolvedQuality = (
  requested: EngineQuality | 'auto' = 'auto'
): EngineQuality => {
  const env = useRemotionEnvironment();
  if (requested === 'auto') {
    return env.isRendering ? 'final' : 'preview';
  }
  return requested;
};

/**
 * محاسبه بازه محلی یک ضرب (Beat) داخل صحنه با خروجی نرمال‌شده [0..1]
 */
export const beatProgress = (
  localFrame: number,
  startFrame: number,
  durationFrames: number
): number => {
  if (durationFrames <= 0) {
    return localFrame >= startFrame ? 1 : 0;
  }
  return progressInRange(localFrame, startFrame, startFrame + durationFrames);
};

/**
 * مقیاس‌دهی خودکار و دقیق تمام صحنه‌های یک استوری‌برد به طول جدید کامپوزیشن
 * (مثلاً وقتی فایل voiceover لوکال ۴۴ ثانیه است به‌جای ۳۰.۸ ثانیه، کل ۵ صحنه بدون فریم سیاه پایانی کش می‌آیند).
 */
export const scaleStoryboard = <TId extends string>(
  timeline: StoryboardTimeline<TId>,
  targetDurationInFrames: number
): StoryboardTimeline<TId> => {
  const safeTarget = Math.max(timeline.scenes.length, Math.round(targetDurationInFrames));
  if (safeTarget === timeline.totalDurationInFrames || timeline.scenes.length === 0) {
    return timeline;
  }

  const ratio = safeTarget / Math.max(1, timeline.totalDurationInFrames);
  const resolved: ResolvedStoryboardScene[] = [];
  const byId = {} as Record<TId, ResolvedStoryboardScene>;

  let cursor = 0;
  for (let i = 0; i < timeline.scenes.length; i++) {
    const s = timeline.scenes[i];
    const isLast = i === timeline.scenes.length - 1;
    const baseNet = Math.max(1, s.durationInFrames - s.overlapFrames);
    const scaledNet = isLast
      ? Math.max(1, safeTarget - cursor)
      : Math.max(1, Math.round(baseNet * ratio));
    const durationInFrames = scaledNet + s.overlapFrames;
    const from = cursor;
    const end = from + durationInFrames;

    const entry: ResolvedStoryboardScene = {
      id: s.id,
      label: s.label,
      from,
      durationInFrames,
      end,
      overlapFrames: s.overlapFrames,
    };

    resolved.push(entry);
    byId[s.id as TId] = entry;
    cursor = from + scaledNet;
  }

  const totalDurationInFrames =
    resolved.length > 0 ? resolved[resolved.length - 1].end : safeTarget;

  return {
    fps: timeline.fps,
    playbackRate: timeline.playbackRate,
    totalDurationInFrames,
    scenes: resolved,
    byId,
    getActiveScene(frame: number): ResolvedStoryboardScene {
      for (let i = resolved.length - 1; i >= 0; i--) {
        const s = resolved[i];
        if (frame >= s.from && frame < s.end) {
          return s;
        }
      }
      return frame < 0 ? resolved[0] : resolved[resolved.length - 1];
    },
    getSceneProgress(id: TId, frame: number): number {
      const s = byId[id];
      if (!s) {
        return 0;
      }
      return progressInRange(frame, s.from, s.end);
    },
    toLocalFrame(id: TId, frame: number): number {
      const s = byId[id];
      if (!s) {
        return 0;
      }
      return clamp(frame - s.from, 0, Math.max(0, s.durationInFrames - 1));
    },
  };
};
