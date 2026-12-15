import React from 'react';
import { clamp, lerp, seededRandom } from '../utils';

/* ============================================================================
   ۱. حل‌کننده سینماتیک معکوس دومفصلی (2-Bone Analytical IK Solver)
============================================================================ */

export interface Vec2 {
  readonly x: number;
  readonly y: number;
}

export interface TwoBoneIKResult {
  /** زاویه استخوان اول (شانه یا لگن) بر حسب درجه در سیستم مختصات SVG (0 = پایین به سمت +Y) */
  readonly upperDeg: number;
  /** زاویه نسبی مفصل دوم (آرنج یا زانو) بر حسب درجه */
  readonly lowerDeg: number;
  /** موقعیت محاسبه‌شده مفصل میانی */
  readonly joint: Vec2;
  /** موقعیت واقعی انتهای اندام پس از clamp طول */
  readonly endEffector: Vec2;
}

/**
 * حل دقیق سینماتیک معکوس (IK) برای بازو یا پای دو‌مفصلی.
 * قرارداد زاویه: 0 درجه یعنی امتداد عمودی رو به پایین (+Y)، زاویه مثبت چرخش ساعتگرد در SVG.
 */
export const solveTwoBoneIK = (
  origin: Vec2,
  target: Vec2,
  upperLen: number,
  lowerLen: number,
  bendDirection: 1 | -1 = 1
): TwoBoneIKResult => {
  const dx = target.x - origin.x;
  const dy = target.y - origin.y;
  const rawDist = Math.hypot(dx, dy);
  const minDist = Math.max(0.001, Math.abs(upperLen - lowerLen) + 0.001);
  const maxDist = Math.max(minDist, upperLen + lowerLen - 0.001);
  const dist = clamp(rawDist, minDist, maxDist);

  // زاویه خط واصل از مبدا تا هدف نسبت به محور +Y (پایین)
  const baseAngleRad = Math.atan2(-dx, dy);

  const cosAlpha = clamp(
    (upperLen * upperLen + dist * dist - lowerLen * lowerLen) /
      (2 * upperLen * dist),
    -1,
    1
  );
  const alpha = Math.acos(cosAlpha);

  const cosBeta = clamp(
    (upperLen * upperLen + lowerLen * lowerLen - dist * dist) /
      (2 * upperLen * lowerLen),
    -1,
    1
  );
  const beta = Math.acos(cosBeta);

  const upperRad = baseAngleRad + bendDirection * alpha;
  const lowerRad = -bendDirection * (Math.PI - beta);

  const jointX = origin.x - Math.sin(upperRad) * upperLen;
  const jointY = origin.y + Math.cos(upperRad) * upperLen;

  const endAngle = upperRad + lowerRad;
  const endX = jointX - Math.sin(endAngle) * lowerLen;
  const endY = jointY + Math.cos(endAngle) * lowerLen;

  return {
    upperDeg: (upperRad * 180) / Math.PI,
    lowerDeg: (lowerRad * 180) / Math.PI,
    joint: { x: jointX, y: jointY },
    endEffector: { x: endX, y: endY },
  };
};

/* ============================================================================
   ۲. کامپوننت سلسله‌مراتبی استخوان SVG (Hierarchical Bone Pivot)
============================================================================ */

export interface BoneProps {
  /** مختصات مفصل نسبت به استخوان والد */
  x?: number;
  y?: number;
  /** زاویه چرخش محلی مفصل (درجه) */
  rotation?: number;
  scaleX?: number;
  scaleY?: number;
  /** نمایش نقطه مفصل برای دیباگ ریگ در Remotion Studio */
  debug?: boolean;
  debugColor?: string;
  debugLength?: number;
  children?: React.ReactNode;
}

export const Bone: React.FC<BoneProps> = ({
  x = 0,
  y = 0,
  rotation = 0,
  scaleX = 1,
  scaleY = 1,
  debug = false,
  debugColor = '#22D3EE',
  debugLength = 0,
  children,
}) => {
  const parts: string[] = [];
  if (x !== 0 || y !== 0) {
    parts.push(`translate(${x.toFixed(2)}, ${y.toFixed(2)})`);
  }
  if (Math.abs(rotation) > 0.001) {
    parts.push(`rotate(${rotation.toFixed(2)})`);
  }
  if (Math.abs(scaleX - 1) > 0.001 || Math.abs(scaleY - 1) > 0.001) {
    parts.push(`scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`);
  }

  return (
    <g transform={parts.length > 0 ? parts.join(' ') : undefined}>
      {children}
      {debug ? (
        <g pointerEvents="none">
          {debugLength !== 0 ? (
            <line
              x1={0}
              y1={0}
              x2={0}
              y2={debugLength}
              stroke={debugColor}
              strokeWidth={2}
              strokeDasharray="4 3"
              opacity={0.85}
            />
          ) : null}
          <circle
            cx={0}
            cy={0}
            r={4.5}
            fill="#090D16"
            stroke={debugColor}
            strokeWidth={2}
          />
        </g>
      ) : null}
    </g>
  );
};

/* ============================================================================
   ۳. پلک‌زدن طبیعی، تنفس و لیپ‌سینک دترمینستیک (Deterministic Bio-Motion)
============================================================================ */

export interface BlinkOptions {
  fps?: number;
  /** میانگین فاصله بین پلک‌ها به ثانیه (پیش‌فرض 3.6 ثانیه) */
  avgIntervalSec?: number;
  /** مدت بسته و باز شدن یک پلک به فریم (پیش‌فرض 7 فریم) */
  blinkDurationFrames?: number;
  /** احتمال دوپلک طبیعی پشت‌سرهم (0 تا 1) */
  doubleBlinkChance?: number;
}

/**
 * تولید الگوی پلک‌زدن غیرتکراری و کاملاً قطعی (0 = چشم باز، 1 = چشم کاملاً بسته).
 * سرعت بسته‌شدن کمی سریع‌تر از بازشدن است (دقیقاً شبیه فیزیولوژی واقعی پلک).
 */
export const computeBlink = (
  frame: number,
  seed = 1,
  options?: BlinkOptions
): number => {
  const fps = options?.fps ?? 30;
  const avgFrames = Math.max(36, Math.round((options?.avgIntervalSec ?? 3.6) * fps));
  const dur = Math.max(4, Math.round(options?.blinkDurationFrames ?? 7));
  const doubleChance = clamp(options?.doubleBlinkChance ?? 0.22, 0, 0.8);

  const cycleIndex = Math.floor(Math.max(0, frame) / avgFrames);
  const localInCycle = Math.max(0, frame) - cycleIndex * avgFrames;

  const jitter = Math.floor(
    seededRandom(seed * 97 + cycleIndex * 31.7) * Math.max(12, avgFrames - dur * 3 - 12)
  );
  const firstStart = 10 + jitter;

  const evalSingleBlink = (tFrame: number, start: number): number => {
    const elapsed = tFrame - start;
    if (elapsed < 0 || elapsed > dur) {
      return 0;
    }
    const closeSpan = dur * 0.38;
    if (elapsed <= closeSpan) {
      const p = elapsed / Math.max(0.5, closeSpan);
      return p * p;
    }
    const openP = (elapsed - closeSpan) / Math.max(0.5, dur - closeSpan);
    return 1 - openP * (2 - openP);
  };

  let closed = evalSingleBlink(localInCycle, firstStart);

  const shouldDouble =
    seededRandom(seed * 193 + cycleIndex * 53.1) < doubleChance;
  if (shouldDouble) {
    const secondStart = firstStart + dur + 3;
    closed = Math.max(closed, evalSingleBlink(localInCycle, secondStart));
  }

  return clamp(closed, 0, 1);
};

export interface LipSyncState {
  /** میزان باز بودن دهان (0 تا 1) */
  readonly open: number;
  /** عرض نسبی دهان (0.65 = گرد مثل او، 1.25 = کشیده مثل ای/آ) */
  readonly width: number;
}

/**
 * شبیه‌سازی ریتم طبیعی دهان هنگام صحبت کردن (کاملاً دترمینستیک بدون نیاز به فایل خارجی)
 */
export const computeLipSync = (
  frame: number,
  seed = 1,
  active = true,
  intensity = 1,
  syllableRate = 0.42
): LipSyncState => {
  if (!active || intensity <= 0.01) {
    return { open: 0, width: 1 };
  }
  const t = frame * syllableRate;
  const syll = Math.floor(t);
  const frac = t - syll;

  // هر هجا شدت و شکل متفاوتی دارد و گاهی مکث کوتاه بین کلمات می‌اندازد
  const pause = seededRandom(seed * 41 + syll * 13.3) < 0.18 ? 0.08 : 1;
  const amp = (0.35 + 0.65 * seededRandom(seed * 73 + syll * 19.7)) * pause;
  const envelope = Math.sin(frac * Math.PI);
  const open = clamp(envelope * amp * intensity, 0, 1);

  const shapeRand = seededRandom(seed * 127 + syll * 29.1);
  const width = lerp(0.72, 1.22, shapeRand);

  return { open, width };
};

export interface BreathingState {
  /** مقدار چرخه تنفس [-1..1] */
  readonly phase: number;
  /** بالا آمدن سینه/شانه به پیکسل */
  readonly chestLift: number;
  /** انبساط قفسه سینه */
  readonly chestScaleX: number;
  readonly chestScaleY: number;
  /** حرکت میکرو سر همگام با تنفس */
  readonly headNodDeg: number;
}

/**
 * چرخه تنفس طبیعی برای تمام کاراکترهای انسان و حیوان
 */
export const computeBreathing = (
  frame: number,
  fps = 30,
  breathsPerMinute = 16,
  depth = 1,
  phaseOffset = 0
): BreathingState => {
  const radPerFrame = ((breathsPerMinute / 60) * Math.PI * 2) / Math.max(1, fps);
  const phase = Math.sin(frame * radPerFrame + phaseOffset);
  return {
    phase,
    chestLift: -phase * 2.4 * depth,
    chestScaleX: 1 + phase * 0.016 * depth,
    chestScaleY: 1 + phase * 0.012 * depth,
    headNodDeg: phase * 1.1 * depth,
  };
};
