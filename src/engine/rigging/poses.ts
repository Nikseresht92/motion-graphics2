import { organicWave } from '../core/motion';
import { clamp, lerp } from '../utils';
import type { Vec2 } from './kinematics';
import { computeBreathing } from './kinematics';

/* ============================================================================
   ۱. ساختار ژست کامل بدن انسان (Full Articulated Human Pose)
============================================================================ */

export interface HumanPose {
  /** جابه‌جایی عمودی لگن/مرکز بدن (پیکسل) */
  readonly pelvisY: number;
  /** خمیدگی بالاتنه (درجه) */
  readonly torsoLean: number;
  /** انبساط تنفس قفسه سینه */
  readonly chestScaleX: number;
  readonly chestScaleY: number;
  /** زاویه گردن و سر (درجه) */
  readonly headTilt: number;
  readonly headBobY: number;
  /** بازوی عقب/چپ (درجه: 0 = آویزان پایین، منفی = جلو/بالا، مثبت = عقب) */
  readonly backShoulder: number;
  readonly backElbow: number;
  readonly backWrist: number;
  /** بازوی جلو/راست */
  readonly frontShoulder: number;
  readonly frontElbow: number;
  readonly frontWrist: number;
  /** پای عقب/چپ */
  readonly backHip: number;
  readonly backKnee: number;
  readonly backAnkle: number;
  /** پای جلو/راست */
  readonly frontHip: number;
  readonly frontKnee: number;
  readonly frontAnkle: number;
  /** حرکت ثانویه (تاخیر فاز مو/شال) */
  readonly secondarySway: number;
  /** هدف اختیاری 2-Bone IK برای دست جلو (مختصات محلی نسبت به لگن) */
  readonly frontHandIK?: Vec2;
  /** هدف اختیاری 2-Bone IK برای دست عقب */
  readonly backHandIK?: Vec2;
}

export const NEUTRAL_HUMAN_POSE: HumanPose = {
  pelvisY: 0,
  torsoLean: 0,
  chestScaleX: 1,
  chestScaleY: 1,
  headTilt: 0,
  headBobY: 0,
  backShoulder: 10,
  backElbow: -14,
  backWrist: 0,
  frontShoulder: -8,
  frontElbow: -16,
  frontWrist: 0,
  backHip: 4,
  backKnee: 4,
  backAnkle: -4,
  frontHip: -4,
  frontKnee: 4,
  frontAnkle: 0,
  secondarySway: 0,
};

/**
 * ترکیب نرم بین دو ژست کامل بدن (مثلاً انتقال طبیعی از راه رفتن به ایستادن یا دست تکان دادن)
 */
export const blendHumanPose = (
  a: HumanPose,
  b: HumanPose,
  t: number
): HumanPose => {
  const k = clamp(t, 0, 1);
  return {
    pelvisY: lerp(a.pelvisY, b.pelvisY, k),
    torsoLean: lerp(a.torsoLean, b.torsoLean, k),
    chestScaleX: lerp(a.chestScaleX, b.chestScaleX, k),
    chestScaleY: lerp(a.chestScaleY, b.chestScaleY, k),
    headTilt: lerp(a.headTilt, b.headTilt, k),
    headBobY: lerp(a.headBobY, b.headBobY, k),
    backShoulder: lerp(a.backShoulder, b.backShoulder, k),
    backElbow: lerp(a.backElbow, b.backElbow, k),
    backWrist: lerp(a.backWrist, b.backWrist, k),
    frontShoulder: lerp(a.frontShoulder, b.frontShoulder, k),
    frontElbow: lerp(a.frontElbow, b.frontElbow, k),
    frontWrist: lerp(a.frontWrist, b.frontWrist, k),
    backHip: lerp(a.backHip, b.backHip, k),
    backKnee: lerp(a.backKnee, b.backKnee, k),
    backAnkle: lerp(a.backAnkle, b.backAnkle, k),
    frontHip: lerp(a.frontHip, b.frontHip, k),
    frontKnee: lerp(a.frontKnee, b.frontKnee, k),
    frontAnkle: lerp(a.frontAnkle, b.frontAnkle, k),
    secondarySway: lerp(a.secondarySway, b.secondarySway, k),
    frontHandIK: k >= 0.5 ? b.frontHandIK : a.frontHandIK,
    backHandIK: k >= 0.5 ? b.backHandIK : a.backHandIK,
  };
};

/* ============================================================================
   ۲. مولدهای حرکت طبیعی بدن انسان (Idle, Walk, Wave, Point, Jump)
============================================================================ */

export const createIdlePose = (
  frame: number,
  options?: { fps?: number; seed?: number; energy?: number }
): HumanPose => {
  const fps = options?.fps ?? 30;
  const seed = options?.seed ?? 1;
  const energy = options?.energy ?? 1;
  const breath = computeBreathing(frame, fps, 16, energy, seed);
  const microHead = organicWave(frame, `idle-head-${seed}`, 0.016) * 4.5 * energy;
  const microArm = organicWave(frame, `idle-arm-${seed}`, 0.02) * 5 * energy;

  return {
    ...NEUTRAL_HUMAN_POSE,
    pelvisY: breath.chestLift * 0.45,
    torsoLean: organicWave(frame, `idle-lean-${seed}`, 0.012) * 2.2 * energy,
    chestScaleX: breath.chestScaleX,
    chestScaleY: breath.chestScaleY,
    headTilt: breath.headNodDeg + microHead,
    headBobY: breath.chestLift * 0.35,
    backShoulder: 10 - microArm * 0.7,
    backElbow: -16 - breath.phase * 3 * energy,
    frontShoulder: -9 + microArm,
    frontElbow: -18 + breath.phase * 3.5 * energy,
    secondarySway: organicWave(frame, `idle-sway-${seed}`, 0.022) * 7 * energy,
  };
};

export const createWalkPose = (
  frame: number,
  options?: { fps?: number; stepsPerSecond?: number; stride?: number; phaseOffset?: number }
): HumanPose => {
  const fps = options?.fps ?? 30;
  const stepsPerSec = options?.stepsPerSecond ?? 1.85;
  const stride = options?.stride ?? 1;
  const phase = (frame / Math.max(1, fps)) * stepsPerSec * Math.PI + (options?.phaseOffset ?? 0);

  const sinP = Math.sin(phase);
  const cosP = Math.cos(phase);
  const bob = -Math.abs(cosP) * 9 * stride;

  // لگن و زانو با الگوی واقعی گام برداشتن (خم شدن زانو در فاز تاب‌خوردن پا)
  const frontHip = sinP * 28 * stride;
  const backHip = -sinP * 28 * stride;

  const frontKnee = Math.max(3, -cosP * 34 * stride + 10);
  const backKnee = Math.max(3, cosP * 34 * stride + 10);

  const frontAnkle = clamp(-frontHip * 0.35 - frontKnee * 0.25, -20, 22);
  const backAnkle = clamp(-backHip * 0.35 - backKnee * 0.25, -20, 22);

  // حرکت خلاف‌جهت دست‌ها نسبت به پاها
  const frontShoulder = -sinP * 26 * stride;
  const backShoulder = sinP * 26 * stride;
  const frontElbow = -18 - Math.max(0, -sinP) * 24 * stride;
  const backElbow = -18 - Math.max(0, sinP) * 24 * stride;

  return {
    pelvisY: bob,
    torsoLean: 5.5 * stride + Math.sin(phase * 2) * 1.5,
    chestScaleX: 1,
    chestScaleY: 1 + Math.abs(cosP) * 0.015,
    headTilt: -3.5 * stride + Math.sin(phase * 2 - 0.5) * 2.2,
    headBobY: bob * 0.35,
    backShoulder,
    backElbow,
    backWrist: -sinP * 8,
    frontShoulder,
    frontElbow,
    frontWrist: sinP * 8,
    backHip,
    backKnee,
    backAnkle,
    frontHip,
    frontKnee,
    frontAnkle,
    secondarySway: -12 * stride + Math.sin(phase * 2 - 1.1) * 7,
  };
};

export const createWavePose = (
  frame: number,
  options?: { fps?: number; seed?: number; speed?: number }
): HumanPose => {
  const idle = createIdlePose(frame, options);
  const speed = options?.speed ?? 0.32;
  const wave = Math.sin(frame * speed);
  const wristLag = Math.sin(frame * speed - 0.65);

  return {
    ...idle,
    torsoLean: -4,
    headTilt: 7 + wave * 3,
    frontShoulder: -126 + wave * 8,
    frontElbow: -42 + wave * 26,
    frontWrist: wristLag * 18,
    backShoulder: 16,
    backElbow: -22,
    secondarySway: idle.secondarySway + wave * 6,
  };
};

export const createPointPose = (
  frame: number,
  options?: { fps?: number; seed?: number; elevationDeg?: number }
): HumanPose => {
  const idle = createIdlePose(frame, options);
  const elev = options?.elevationDeg ?? -82;
  const pulse = Math.sin(frame * 0.14) * 3.5;

  return {
    ...idle,
    torsoLean: 4,
    headTilt: -4,
    frontShoulder: elev + pulse,
    frontElbow: -14 + pulse * 0.5,
    frontWrist: -6,
    backShoulder: 18,
    backElbow: -36,
  };
};

export const createJumpPose = (progress: number): HumanPose => {
  const p = clamp(progress, 0, 1);
  if (p < 0.22) {
    // پیش‌حرکت (Anticipation Crouch)
    const k = p / 0.22;
    return {
      ...NEUTRAL_HUMAN_POSE,
      pelvisY: 22 * k,
      torsoLean: 12 * k,
      chestScaleX: 1 + 0.08 * k,
      chestScaleY: 1 - 0.07 * k,
      headTilt: -6 * k,
      frontShoulder: 36 * k,
      frontElbow: -48 * k,
      backShoulder: 42 * k,
      backElbow: -44 * k,
      frontHip: -34 * k,
      frontKnee: 58 * k,
      frontAnkle: -22 * k,
      backHip: -28 * k,
      backKnee: 52 * k,
      backAnkle: -20 * k,
      secondarySway: 12 * k,
    };
  }
  if (p < 0.78) {
    // اوج پرش (Airborne Arc)
    const airT = (p - 0.22) / 0.56;
    const arc = Math.sin(airT * Math.PI);
    return {
      ...NEUTRAL_HUMAN_POSE,
      pelvisY: -88 * arc,
      torsoLean: -6 * arc,
      chestScaleX: 1 - 0.06 * arc,
      chestScaleY: 1 + 0.08 * arc,
      headTilt: -8 * arc,
      frontShoulder: -138 * arc,
      frontElbow: -28 * arc,
      backShoulder: -118 * arc,
      backElbow: -24 * arc,
      frontHip: -26 * arc,
      frontKnee: 46 * arc,
      frontAnkle: 24 * arc,
      backHip: 22 * arc,
      backKnee: 38 * arc,
      backAnkle: 26 * arc,
      secondarySway: -24 * arc,
    };
  }
  // فرود و جذب ضربه (Landing Squash)
  const landT = (p - 0.78) / 0.22;
  const bounce = Math.sin(landT * Math.PI);
  return {
    ...NEUTRAL_HUMAN_POSE,
    pelvisY: 16 * bounce,
    torsoLean: 8 * bounce,
    chestScaleX: 1 + 0.07 * bounce,
    chestScaleY: 1 - 0.06 * bounce,
    frontHip: -22 * bounce,
    frontKnee: 40 * bounce,
    backHip: -18 * bounce,
    backKnee: 36 * bounce,
    secondarySway: 18 * bounce,
  };
};

/**
 * ژست نشستن طبیعی (پشت میز، صندلی یا در حال کار با سیستم)
 */
export const createSitPose = (
  frame: number,
  options?: { fps?: number; seed?: number; typing?: boolean }
): HumanPose => {
  const idle = createIdlePose(frame, options);
  const typing = options?.typing ?? false;
  const typeL = typing ? Math.sin(frame * 0.55) * 8 : 0;
  const typeR = typing ? Math.cos(frame * 0.62) * 8 : 0;

  return {
    ...idle,
    pelvisY: 54 + idle.pelvisY * 0.5,
    torsoLean: typing ? 9 : 4,
    headTilt: typing ? 8 + idle.headTilt * 0.4 : idle.headTilt,
    frontHip: -84,
    frontKnee: 86,
    frontAnkle: -4,
    backHip: -78,
    backKnee: 82,
    backAnkle: -4,
    frontShoulder: typing ? -36 : -14,
    frontElbow: typing ? -58 + typeR : -62,
    frontWrist: typing ? -10 - typeR * 0.6 : 0,
    backShoulder: typing ? -32 : -10,
    backElbow: typing ? -62 + typeL : -56,
    backWrist: typing ? -8 - typeL * 0.6 : 0,
  };
};

/**
 * ژست دویدن پرانرژی با خمیدگی بالاتنه، زانوی بالا و تاب سریع دست‌ها
 */
export const createRunPose = (
  frame: number,
  options?: { fps?: number; stepsPerSecond?: number; intensity?: number }
): HumanPose => {
  const fps = options?.fps ?? 30;
  const steps = options?.stepsPerSecond ?? 3.1;
  const k = options?.intensity ?? 1;
  const phase = (frame / Math.max(1, fps)) * steps * Math.PI;
  const s = Math.sin(phase);
  const c = Math.cos(phase);

  return {
    pelvisY: -Math.abs(c) * 18 * k - 6,
    torsoLean: 16 * k + Math.sin(phase * 2) * 2.5,
    chestScaleX: 1,
    chestScaleY: 1 + Math.abs(c) * 0.03,
    headTilt: -8 * k + Math.sin(phase * 2 - 0.4) * 3,
    headBobY: -Math.abs(c) * 4,
    frontHip: s * 46 * k,
    frontKnee: Math.max(8, -c * 68 * k + 26),
    frontAnkle: clamp(-s * 22, -26, 26),
    backHip: -s * 46 * k,
    backKnee: Math.max(8, c * 68 * k + 26),
    backAnkle: clamp(s * 22, -26, 26),
    frontShoulder: -s * 48 * k,
    frontElbow: -78 - Math.max(0, -s) * 24 * k,
    frontWrist: 6,
    backShoulder: s * 48 * k,
    backElbow: -78 - Math.max(0, s) * 24 * k,
    backWrist: -6,
    secondarySway: -26 * k + Math.sin(phase * 2 - 0.8) * 11,
  };
};

/**
 * ژست تفکر (دست زیر چانه، سر کمی کج و تنفس آرام)
 */
export const createThinkPose = (
  frame: number,
  options?: { fps?: number; seed?: number }
): HumanPose => {
  const idle = createIdlePose(frame, options);
  const nod = Math.sin(frame * 0.06) * 2.5;
  return {
    ...idle,
    torsoLean: -2,
    headTilt: 8 + nod,
    frontShoulder: -48,
    frontElbow: -112,
    frontWrist: -18,
    backShoulder: 14,
    backElbow: -42,
  };
};

/**
 * ژست کار کردن با گوشی موبایل (مناسب همراه با heldProp="phone")
 */
export const createHoldPhonePose = (
  frame: number,
  options?: { fps?: number; seed?: number }
): HumanPose => {
  const idle = createIdlePose(frame, options);
  const thumbTap = Math.sin(frame * 0.25) * 3;
  return {
    ...idle,
    torsoLean: 4,
    headTilt: 14 + idle.headTilt * 0.35,
    frontShoulder: -36,
    frontElbow: -76 + thumbTap * 0.4,
    frontWrist: -28 + thumbTap,
    backShoulder: 10,
    backElbow: -28,
  };
};

/**
 * ژست تعجب یا واکنش ناگهانی (عقب‌کشیدن تنه و بالا آمدن دست‌ها)
 */
export const createSurprisedPose = (
  frame: number,
  options?: { fps?: number; seed?: number }
): HumanPose => {
  const idle = createIdlePose(frame, options);
  const tremor = Math.sin(frame * 0.6) * 2.5;
  return {
    ...idle,
    pelvisY: -8,
    torsoLean: -11,
    headTilt: -6,
    frontShoulder: -82 + tremor,
    frontElbow: -68,
    frontWrist: -12,
    backShoulder: -68 - tremor,
    backElbow: -62,
    backWrist: 10,
    secondarySway: 16,
  };
};

/**
 * ژست گذاشتن هر دو دست روی گوش‌ها در برابر سر و صدا (با 2-Bone IK دقیق روی طرفین سر)
 */
export const createCoverEarsPose = (
  frame: number,
  options?: { fps?: number; seed?: number; intensity?: number }
): HumanPose => {
  const fps = options?.fps ?? 30;
  const seed = options?.seed ?? 1;
  const intensity = options?.intensity ?? 1;
  const base = createIdlePose(frame, { fps, seed });
  const tremble = Math.sin(frame * 1.15 + seed) * 2.8 * intensity;

  return {
    ...base,
    pelvisY: base.pelvisY + 4 * intensity,
    torsoLean: -4 * intensity + tremble * 0.35,
    headTilt: -8 * intensity + tremble * 0.85,
    frontHandIK: { x: -34, y: -174 },
    backHandIK: { x: 34, y: -174 },
    frontWrist: 20,
    backWrist: -20,
    frontKnee: 8 * intensity,
    backKnee: 8 * intensity,
    secondarySway: base.secondarySway + tremble * 1.4,
  };
};

/**
 * ژست بالا آوردن دست به سمت گوش برای گذاشتن یا لمس ایرباد بی‌سیم
 */
export const createPutOnEarbudPose = (
  frame: number,
  options?: { fps?: number; seed?: number }
): HumanPose => {
  const fps = options?.fps ?? 30;
  const seed = options?.seed ?? 1;
  const base = createIdlePose(frame, { fps, seed });
  const micro = Math.sin(frame * 0.2 + seed) * 3;

  return {
    ...base,
    torsoLean: 2,
    headTilt: 7 + micro * 0.5,
    frontHandIK: { x: -28, y: -172 + micro * 0.4 },
    frontWrist: 14,
    backShoulder: 16,
    backElbow: -28,
  };
};

/* ============================================================================
   ۳. ساختار ژست حیوان چهارپا (Quadruped Animal Rig Pose)
============================================================================ */

export interface QuadrupedPose {
  readonly bodyY: number;
  readonly bodyPitch: number;
  readonly breathScale: number;
  readonly headTilt: number;
  readonly earLeftAngle: number;
  readonly earRightAngle: number;
  readonly frontLegA: number;
  readonly frontKneeA: number;
  readonly frontLegB: number;
  readonly frontKneeB: number;
  readonly backLegA: number;
  readonly backKneeA: number;
  readonly backLegB: number;
  readonly backKneeB: number;
  readonly tailSeg1: number;
  readonly tailSeg2: number;
  readonly tailSeg3: number;
}

export const createAnimalIdlePose = (
  frame: number,
  options?: { fps?: number; seed?: number }
): QuadrupedPose => {
  const fps = options?.fps ?? 30;
  const seed = options?.seed ?? 7;
  const breath = computeBreathing(frame, fps, 22, 1, seed);
  const earTwitch =
    Math.pow(Math.max(0, Math.sin(frame * 0.07 + seed * 3)), 18) * 18;
  const tailBase = Math.sin(frame * 0.11 + seed) * 16;

  return {
    bodyY: breath.chestLift * 0.5,
    bodyPitch: breath.phase * 1.2,
    breathScale: breath.chestScaleY,
    headTilt: organicWave(frame, `ani-head-${seed}`, 0.018) * 6,
    earLeftAngle: -6 - earTwitch,
    earRightAngle: 6 + earTwitch * 0.4,
    frontLegA: 2,
    frontKneeA: -2,
    frontLegB: -3,
    frontKneeB: 2,
    backLegA: 4,
    backKneeA: -6,
    backLegB: -4,
    backKneeB: 4,
    tailSeg1: -32 + tailBase,
    tailSeg2: -18 + Math.sin(frame * 0.11 - 0.7 + seed) * 20,
    tailSeg3: -12 + Math.sin(frame * 0.11 - 1.4 + seed) * 24,
  };
};

export const createAnimalWalkPose = (
  frame: number,
  options?: { fps?: number; speed?: number; stride?: number; seed?: number }
): QuadrupedPose => {
  const fps = options?.fps ?? 30;
  const speed = options?.speed ?? 2.3;
  const stride = options?.stride ?? 1;
  const seed = options?.seed ?? 7;
  const p = (frame / Math.max(1, fps)) * speed * Math.PI;

  const s1 = Math.sin(p);
  const c1 = Math.cos(p);
  const s2 = Math.sin(p + Math.PI * 0.75);
  const c2 = Math.cos(p + Math.PI * 0.75);

  return {
    bodyY: -Math.abs(c1) * 5.5 * stride,
    bodyPitch: Math.sin(p * 2) * 3.5 * stride,
    breathScale: 1,
    headTilt: -4 + Math.cos(p * 2) * 3,
    earLeftAngle: -10 + Math.sin(p * 2 - 0.6) * 5,
    earRightAngle: 8 + Math.sin(p * 2 - 0.9) * 5,
    frontLegA: s1 * 28 * stride,
    frontKneeA: -Math.max(0, -c1) * 36 * stride,
    frontLegB: -s1 * 28 * stride,
    frontKneeB: -Math.max(0, c1) * 36 * stride,
    backLegA: s2 * 26 * stride,
    backKneeA: Math.max(0, -c2) * 30 * stride,
    backLegB: -s2 * 26 * stride,
    backKneeB: Math.max(0, c2) * 30 * stride,
    tailSeg1: -24 + Math.sin(p + seed) * 18,
    tailSeg2: -14 + Math.sin(p - 0.8 + seed) * 22,
    tailSeg3: -10 + Math.sin(p - 1.5 + seed) * 26,
  };
};

export const blendQuadrupedPose = (
  a: QuadrupedPose,
  b: QuadrupedPose,
  t: number
): QuadrupedPose => {
  const k = clamp(t, 0, 1);
  return {
    bodyY: lerp(a.bodyY, b.bodyY, k),
    bodyPitch: lerp(a.bodyPitch, b.bodyPitch, k),
    breathScale: lerp(a.breathScale, b.breathScale, k),
    headTilt: lerp(a.headTilt, b.headTilt, k),
    earLeftAngle: lerp(a.earLeftAngle, b.earLeftAngle, k),
    earRightAngle: lerp(a.earRightAngle, b.earRightAngle, k),
    frontLegA: lerp(a.frontLegA, b.frontLegA, k),
    frontKneeA: lerp(a.frontKneeA, b.frontKneeA, k),
    frontLegB: lerp(a.frontLegB, b.frontLegB, k),
    frontKneeB: lerp(a.frontKneeB, b.frontKneeB, k),
    backLegA: lerp(a.backLegA, b.backLegA, k),
    backKneeA: lerp(a.backKneeA, b.backKneeA, k),
    backLegB: lerp(a.backLegB, b.backLegB, k),
    backKneeB: lerp(a.backKneeB, b.backKneeB, k),
    tailSeg1: lerp(a.tailSeg1, b.tailSeg1, k),
    tailSeg2: lerp(a.tailSeg2, b.tailSeg2, k),
    tailSeg3: lerp(a.tailSeg3, b.tailSeg3, k),
  };
};
