import { noise2D, noise3D } from '@remotion/noise';
import {
  evolvePath,
  getLength,
  getPointAtLength,
  getTangentAtLength,
  interpolatePath,
} from '@remotion/paths';
import { Easing, interpolate, spring } from 'remotion';
import type { CameraEasingPreset, MotionSpringConfig } from '../types';
import { clamp, lerp, MOTION_SPRINGS, resolveEasing } from '../utils';

/* ============================================================================
   ۱. کی‌فریم ژنریک و فیزیک انیمیشن کلاسیک (Anticipation, Squash & Stretch)
============================================================================ */

export interface ScalarKeyframe {
  readonly frame: number;
  readonly value: number;
  readonly easing?: CameraEasingPreset;
}

/**
 * درون‌یابی هر ویژگی عددی (زاویه مفصل، مختصات، شفافیت و ...) روی آرایه‌ای از کی‌فریم‌ها
 */
export const evaluateScalarTrack = (
  frame: number,
  keyframes: readonly ScalarKeyframe[],
  defaultEasing: CameraEasingPreset = 'cinematic'
): number => {
  if (keyframes.length === 0) {
    return 0;
  }
  if (keyframes.length === 1 || frame <= keyframes[0].frame) {
    return keyframes[0].value;
  }
  const last = keyframes[keyframes.length - 1];
  if (frame >= last.frame) {
    return last.value;
  }

  for (let i = 0; i < keyframes.length - 1; i++) {
    const curr = keyframes[i];
    const next = keyframes[i + 1];
    if (frame >= curr.frame && frame <= next.frame) {
      const span = Math.max(1, next.frame - curr.frame);
      const rawT = (frame - curr.frame) / span;
      const easedT = resolveEasing(next.easing ?? defaultEasing)(rawT);
      return lerp(curr.value, next.value, easedT);
    }
  }
  return last.value;
};

/**
 * فشردگی و کشیدگی با حفظ حجم (Volume-Preserving Squash & Stretch).
 * factor > 0 => کشیدگی عمودی، factor < 0 => فشردگی عمودی (Squash).
 */
export const squashAndStretch = (
  factor: number,
  maxIntensity = 0.25
): { scaleX: number; scaleY: number } => {
  const clamped = clamp(factor, -1, 1) * maxIntensity;
  const scaleY = Math.max(0.5, 1 + clamped);
  const scaleX = 1 / scaleY;
  return { scaleX, scaleY };
};

/**
 * حرکت کلاسیک با پیش‌حرکت (Anticipation) و نشست فنری
 */
export const anticipationMove = (
  frame: number,
  startFrame: number,
  durationFrames: number,
  from: number,
  to: number,
  pullBackRatio = 0.14
): number => {
  const t = clamp((frame - startFrame) / Math.max(1, durationFrames), 0, 1);
  const delta = to - from;
  if (t <= 0) {
    return from;
  }
  if (t >= 1) {
    return to;
  }
  if (t < 0.22) {
    const p = t / 0.22;
    const ease = Math.sin(p * Math.PI * 0.5);
    return from - delta * pullBackRatio * ease;
  }
  const p = (t - 0.22) / 0.78;
  const eased = Easing.out(Easing.back(1.35))(p);
  return lerp(from - delta * pullBackRatio, to, eased);
};

/**
 * فنر سریع و خوانا با پریست‌های استاندارد موتور
 */
export const springPreset = (
  frame: number,
  fps: number,
  startFrame = 0,
  preset: keyof typeof MOTION_SPRINGS | MotionSpringConfig = 'snappy',
  durationInFrames?: number
): number => {
  const config = typeof preset === 'string' ? MOTION_SPRINGS[preset] : preset;
  return spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config,
    durationInFrames,
  });
};

/**
 * تاخیر پلکانی (Stagger) برای ورود آبجکت‌ها یا اعضای گروه
 */
export const staggerSpring = (
  frame: number,
  fps: number,
  index: number,
  options?: {
    startFrame?: number;
    stepFrames?: number;
    preset?: keyof typeof MOTION_SPRINGS;
  }
): number => {
  const start = (options?.startFrame ?? 0) + index * (options?.stepFrames ?? 4);
  return springPreset(frame, fps, start, options?.preset ?? 'snappy');
};

/* ============================================================================
   ۲. نویز ارگانیک دترمینستیک (Powered by @remotion/noise)
============================================================================ */

/**
 * حرکت ارگانیک و غیرتکراری دو‌بعدی (مناسب باد، شناوری ابر، لرزش دست، دم یا مو)
 */
export const organicDrift2D = (
  frame: number,
  seed: string | number,
  amplitudeX = 12,
  amplitudeY = 8,
  speed = 0.018
): { x: number; y: number } => {
  const t = frame * speed;
  const x = noise2D(`${seed}-x`, t, 0.37) * amplitudeX;
  const y = noise2D(`${seed}-y`, 0.71, t) * amplitudeY;
  return { x, y };
};

/**
 * مقدار نویز ۱بعدی پیوسته و قطعی در بازه [-1, 1]
 */
export const organicWave = (
  frame: number,
  seed: string | number,
  speed = 0.025,
  offset = 0
): number => {
  return noise2D(`wave-${seed}`, frame * speed + offset, 0.5);
};

/**
 * نویز سه‌بعدی قطعی برای شیدرها، میدان باد یا ذرات
 */
export const organicField3D = (
  x: number,
  y: number,
  z: number,
  seed: string | number = 'field'
): number => {
  return noise3D(`f3d-${seed}`, x, y, z);
};

/**
 * محاسبه حرکت ثانویه (Secondary Motion / Follow-through) کاملاً قطعی بدون state.
 * با نمونه‌برداری تاخیری از تابع حرکت والد، اینرسی و عقب‌ماندگی طبیعی مو، شال و دم را می‌سازد.
 */
export const secondaryLag = (
  frame: number,
  driverFn: (f: number) => number,
  lagFrames = 4,
  damping = 0.85
): number => {
  const current = driverFn(frame);
  const delayed = driverFn(Math.max(0, frame - lagFrames));
  return (delayed - current) * damping;
};

/* ============================================================================
   ۳. ابزارهای مسیر SVG (Powered by @remotion/paths)
============================================================================ */

/**
 * رسم تدریجی خط SVG (Stroke Draw-on) با پشتیبانی از درصد [0..1]
 */
export const drawSvgPath = (
  path: string,
  progress: number
): { strokeDasharray: string; strokeDashoffset: number } => {
  const p = clamp(progress, 0, 1);
  const evolved = evolvePath(p, path);
  return {
    strokeDasharray: evolved.strokeDasharray,
    strokeDashoffset: evolved.strokeDashoffset,
  };
};

/**
 * مورفینگ نرم بین دو مسیر SVG (مثلاً تغییر شکل دهان، برگ یا آیکون)
 */
export const morphSvgPaths = (
  pathA: string,
  pathB: string,
  progress: number
): string => {
  const p = clamp(progress, 0, 1);
  if (p <= 0.0001) {
    return pathA;
  }
  if (p >= 0.9999) {
    return pathB;
  }
  return interpolatePath(p, pathA, pathB);
};

/**
 * محاسبه مختصات و زاویه مماس روی یک مسیر SVG در درصد [0..1] (Motion Path)
 */
export const sampleSvgPath = (
  path: string,
  progress: number
): { x: number; y: number; angleDeg: number } => {
  const p = clamp(progress, 0, 1);
  const totalLen = getLength(path);
  const dist = totalLen * p;
  const pt = getPointAtLength(path, dist) ?? { x: 0, y: 0 };
  const tan = getTangentAtLength(path, dist) ?? { x: 1, y: 0 };
  const angleDeg = (Math.atan2(tan.y, tan.x) * 180) / Math.PI;
  return { x: pt.x, y: pt.y, angleDeg };
};

/**
 * تابع کمکی برای ریمپ تمیز بازه‌ها با clamp پیش‌فرض
 */
export const rangeMap = (
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number,
  easing?: CameraEasingPreset
): number => {
  if (inMin === inMax) {
    return value >= inMax ? outMax : outMin;
  }
  return interpolate(value, [inMin, inMax], [outMin, outMax], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easing ? resolveEasing(easing) : undefined,
  });
};
