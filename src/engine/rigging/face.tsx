import React, { useId } from 'react';
import { clamp, lerp } from '../utils';
import { computeBlink, computeLipSync, type LipSyncState } from './kinematics';

export type FaceExpression =
  | 'neutral'
  | 'happy'
  | 'excited'
  | 'curious'
  | 'surprised'
  | 'focused'
  | 'sad'
  | 'angry'
  | 'sleepy'
  | 'bliss';

export interface FaceRigState {
  /** میزان باز بودن پلک چپ و راست (0 = بسته، 1 = باز، >1 = گشاد/متعجب) */
  readonly eyeOpenLeft: number;
  readonly eyeOpenRight: number;
  /** زاویه ابروها به درجه */
  readonly browLeftAngle: number;
  readonly browRightAngle: number;
  /** ارتفاع ابروها به پیکسل (منفی = بالا، مثبت = پایین/اخم) */
  readonly browLift: number;
  /** لبخند (-1 = اخم/ناراحت، 0 = خنثی، +1 = لبخند پرانرژی) */
  readonly mouthSmile: number;
  /** میزان باز بودن دهان (0 تا 1) */
  readonly mouthOpen: number;
  /** عرض نسبی دهان (0.65 تا 1.35) */
  readonly mouthWidth: number;
  /** جهت نگاه مردمک (-1..1) */
  readonly pupilX: number;
  readonly pupilY: number;
  /** سرخی لطیف گونه‌ها (0 تا 1) */
  readonly cheekBlush: number;
}

export const FACE_EXPRESSION_PRESETS: Record<FaceExpression, FaceRigState> = {
  neutral: {
    eyeOpenLeft: 1,
    eyeOpenRight: 1,
    browLeftAngle: 0,
    browRightAngle: 0,
    browLift: 0,
    mouthSmile: 0.15,
    mouthOpen: 0,
    mouthWidth: 1,
    pupilX: 0,
    pupilY: 0,
    cheekBlush: 0.2,
  },
  happy: {
    eyeOpenLeft: 0.92,
    eyeOpenRight: 0.92,
    browLeftAngle: -5,
    browRightAngle: 5,
    browLift: -2.5,
    mouthSmile: 0.85,
    mouthOpen: 0.22,
    mouthWidth: 1.12,
    pupilX: 0,
    pupilY: -0.05,
    cheekBlush: 0.52,
  },
  excited: {
    eyeOpenLeft: 1.12,
    eyeOpenRight: 1.12,
    browLeftAngle: -9,
    browRightAngle: 9,
    browLift: -5.5,
    mouthSmile: 1,
    mouthOpen: 0.65,
    mouthWidth: 1.2,
    pupilX: 0,
    pupilY: -0.1,
    cheekBlush: 0.65,
  },
  curious: {
    eyeOpenLeft: 1.05,
    eyeOpenRight: 0.94,
    browLeftAngle: -10,
    browRightAngle: 3,
    browLift: -3.5,
    mouthSmile: 0.25,
    mouthOpen: 0.08,
    mouthWidth: 0.88,
    pupilX: 0.35,
    pupilY: -0.15,
    cheekBlush: 0.22,
  },
  surprised: {
    eyeOpenLeft: 1.22,
    eyeOpenRight: 1.22,
    browLeftAngle: -12,
    browRightAngle: 12,
    browLift: -7,
    mouthSmile: -0.05,
    mouthOpen: 0.82,
    mouthWidth: 0.72,
    pupilX: 0,
    pupilY: 0,
    cheekBlush: 0.28,
  },
  focused: {
    eyeOpenLeft: 0.8,
    eyeOpenRight: 0.8,
    browLeftAngle: 10,
    browRightAngle: -10,
    browLift: 2.5,
    mouthSmile: -0.05,
    mouthOpen: 0,
    mouthWidth: 0.92,
    pupilX: 0.1,
    pupilY: 0.05,
    cheekBlush: 0.12,
  },
  sad: {
    eyeOpenLeft: 0.78,
    eyeOpenRight: 0.78,
    browLeftAngle: -14,
    browRightAngle: 14,
    browLift: 1.5,
    mouthSmile: -0.75,
    mouthOpen: 0.08,
    mouthWidth: 0.86,
    pupilX: 0,
    pupilY: 0.35,
    cheekBlush: 0.18,
  },
  angry: {
    eyeOpenLeft: 0.76,
    eyeOpenRight: 0.76,
    browLeftAngle: 18,
    browRightAngle: -18,
    browLift: 4.5,
    mouthSmile: -0.82,
    mouthOpen: 0.26,
    mouthWidth: 1.04,
    pupilX: 0,
    pupilY: 0,
    cheekBlush: 0.45,
  },
  sleepy: {
    eyeOpenLeft: 0.36,
    eyeOpenRight: 0.36,
    browLeftAngle: -6,
    browRightAngle: 6,
    browLift: 2,
    mouthSmile: 0.05,
    mouthOpen: 0.15,
    mouthWidth: 0.82,
    pupilX: 0,
    pupilY: 0.25,
    cheekBlush: 0.3,
  },
  bliss: {
    eyeOpenLeft: 0.05,
    eyeOpenRight: 0.05,
    browLeftAngle: -6,
    browRightAngle: 6,
    browLift: -4,
    mouthSmile: 0.88,
    mouthOpen: 0.06,
    mouthWidth: 1.08,
    pupilX: 0,
    pupilY: 0,
    cheekBlush: 0.52,
  },
};

/**
 * ترکیب نرم دو حالت چهره (Face Expression Morphing)
 */
export const blendFaceState = (
  a: FaceRigState,
  b: FaceRigState,
  t: number
): FaceRigState => {
  const k = clamp(t, 0, 1);
  return {
    eyeOpenLeft: lerp(a.eyeOpenLeft, b.eyeOpenLeft, k),
    eyeOpenRight: lerp(a.eyeOpenRight, b.eyeOpenRight, k),
    browLeftAngle: lerp(a.browLeftAngle, b.browLeftAngle, k),
    browRightAngle: lerp(a.browRightAngle, b.browRightAngle, k),
    browLift: lerp(a.browLift, b.browLift, k),
    mouthSmile: lerp(a.mouthSmile, b.mouthSmile, k),
    mouthOpen: lerp(a.mouthOpen, b.mouthOpen, k),
    mouthWidth: lerp(a.mouthWidth, b.mouthWidth, k),
    pupilX: lerp(a.pupilX, b.pupilX, k),
    pupilY: lerp(a.pupilY, b.pupilY, k),
    cheekBlush: lerp(a.cheekBlush, b.cheekBlush, k),
  };
};

export const blendExpressions = (
  from: FaceExpression,
  to: FaceExpression,
  t: number
): FaceRigState => {
  return blendFaceState(
    FACE_EXPRESSION_PRESETS[from],
    FACE_EXPRESSION_PRESETS[to],
    t
  );
};

/* ============================================================================
   کامپوننت چهره رویه‌ای با پلک‌زدن، جهت نگاه و دهان متحرک (ProceduralFace)
============================================================================ */

export interface ProceduralFaceProps {
  /** فریم فعلی برای پلک‌زدن و لیپ‌سینک خودکار */
  frame: number;
  fps?: number;
  /** نام حالت آماده یا آبجکت کامل FaceRigState */
  expression?: FaceExpression | FaceRigState;
  /** override جزئی برخی پارامترها (مثلاً جهت نگاه) */
  overrides?: Partial<FaceRigState>;
  /** فعال‌سازی پلک‌زدن خودکار طبیعی */
  autoBlink?: boolean;
  /** بذر قطعی برای الگوی پلک و صحبت */
  seed?: number;
  /** فعال‌سازی حرکت دهان همگام با صحبت */
  talking?: boolean;
  talkingIntensity?: number;
  /** خروجی مستقیم useSmartLipSync یا computeTextLipSync (اولویت بالاتر از talking) */
  lipSync?: LipSyncState;
  /** پالت رنگ چهره */
  skinColor?: string;
  skinShadowColor?: string;
  browColor?: string;
  irisColor?: string;
  mouthColor?: string;
  blushColor?: string;
  /** افست افقی چهره برای حس سه‌رخ بودن */
  offsetX?: number;
  offsetY?: number;
  scale?: number;
}

export const ProceduralFace: React.FC<ProceduralFaceProps> = ({
  frame,
  fps = 30,
  expression = 'neutral',
  overrides,
  autoBlink = true,
  seed = 1,
  talking = false,
  talkingIntensity = 1,
  lipSync,
  skinColor = '#FBC296',
  skinShadowColor = '#E2986B',
  browColor = '#1E1B4B',
  irisColor = '#1E293B',
  mouthColor = '#881337',
  blushColor = '#FB7185',
  offsetX = 4,
  offsetY = 0,
  scale = 1,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const baseState: FaceRigState =
    typeof expression === 'string'
      ? FACE_EXPRESSION_PRESETS[expression]
      : expression;

  const merged: FaceRigState = overrides
    ? { ...baseState, ...overrides }
    : baseState;

  const blink = autoBlink ? computeBlink(frame, seed, { fps }) : 0;
  const activeLip = lipSync ?? computeLipSync(frame, seed + 17, talking, talkingIntensity);
  const isLipActive = lipSync ? lipSync.open > 0.02 : talking;

  const eyeLeftOpen = clamp(merged.eyeOpenLeft * (1 - blink), 0, 1.3);
  const eyeRightOpen = clamp(merged.eyeOpenRight * (1 - blink), 0, 1.3);
  const mouthOpen = clamp(Math.max(merged.mouthOpen, activeLip.open * 0.94), 0, 1);
  const mouthWidth = clamp(
    isLipActive ? lerp(merged.mouthWidth, activeLip.width, 0.65) : merged.mouthWidth,
    0.6,
    1.4
  );

  const pupilShiftX = clamp(merged.pupilX, -1, 1) * 3.8;
  const pupilShiftY = clamp(merged.pupilY, -1, 1) * 3.0;

  const renderEye = (
    cx: number,
    cy: number,
    openAmt: number,
    clipId: string
  ) => {
    const rx = 9.5;
    const ry = 10.5 * clamp(openAmt, 0.04, 1.25);

    if (openAmt <= 0.12) {
      // وقتی لبخند قوی است (مثلاً حالت bliss لذت بردن از موزیک)، چشم بسته به سمت بالا قوس می‌گیرد (^ ^)
      const isHappyClosed = merged.mouthSmile > 0.55;
      const curveY = isHappyClosed ? cy - 6.5 : cy + 5.5;
      return (
        <g>
          <path
            d={`M ${cx - rx} ${cy + 1} Q ${cx} ${curveY} ${cx + rx} ${cy + 1}`}
            fill="none"
            stroke={browColor}
            strokeWidth={3.6}
            strokeLinecap="round"
          />
          <path
            d={`M ${cx + rx - 1} ${cy + 1} L ${cx + rx + 2.5} ${cy - 1.5}`}
            fill="none"
            stroke={browColor}
            strokeWidth={2.4}
            strokeLinecap="round"
          />
        </g>
      );
    }

    const lidCloseY = cy - ry - 2 + (1 - clamp(openAmt, 0, 1)) * 10;

    return (
      <g>
        <defs>
          <clipPath id={clipId}>
            <ellipse cx={cx} cy={cy} rx={rx} ry={ry} />
          </clipPath>
        </defs>
        {/* صلبیه (سفیدی چشم) */}
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#FFFFFF" />
        {/* عنبیه، مردمک و نقطه نور داخل کلیپ چشم */}
        <g clipPath={`url(#${clipId})`}>
          <circle
            cx={cx + pupilShiftX}
            cy={cy + pupilShiftY}
            r={6.4}
            fill={irisColor}
          />
          <circle
            cx={cx + pupilShiftX}
            cy={cy + pupilShiftY}
            r={3.5}
            fill="#090D16"
          />
          {/* نقاط نور زنده (Catchlights) */}
          <circle
            cx={cx + pupilShiftX + 2.1}
            cy={cy + pupilShiftY - 2.3}
            r={2.1}
            fill="#FFFFFF"
          />
          <circle
            cx={cx + pupilShiftX - 1.8}
            cy={cy + pupilShiftY + 2.2}
            r={1.0}
            fill="#FFFFFF"
            opacity={0.75}
          />
          {/* پلک بالایی متحرک */}
          <rect
            x={cx - rx - 3}
            y={lidCloseY - 14}
            width={rx * 2 + 6}
            height={14}
            fill={skinColor}
          />
        </g>
        {/* خط مژه بالایی */}
        <path
          d={`M ${cx - rx - 0.5} ${cy - ry * 0.15} Q ${cx} ${cy - ry - 1.8} ${cx + rx + 0.5} ${cy - ry * 0.15}`}
          fill="none"
          stroke={browColor}
          strokeWidth={2.8}
          strokeLinecap="round"
        />
      </g>
    );
  };

  // محاسبه هندسه پارامتریک دهان
  const mouthY = 20;
  const halfW = 13.5 * mouthWidth;
  const smileCurve = merged.mouthSmile * 11;
  const openDepth = mouthOpen * 16;

  return (
    <g transform={`translate(${offsetX}, ${offsetY}) scale(${scale})`}>
      {/* گونه‌ها */}
      {merged.cheekBlush > 0.02 ? (
        <>
          <ellipse
            cx={-22}
            cy={11}
            rx={8.5}
            ry={4.8}
            fill={blushColor}
            opacity={merged.cheekBlush * 0.45}
          />
          <ellipse
            cx={24}
            cy={11}
            rx={8.5}
            ry={4.8}
            fill={blushColor}
            opacity={merged.cheekBlush * 0.45}
          />
        </>
      ) : null}

      {/* چشم‌ها */}
      {renderEye(-14, -4, eyeLeftOpen, `eye-l-${uid}`)}
      {renderEye(16, -4, eyeRightOpen, `eye-r-${uid}`)}

      {/* ابروهای مستقل */}
      <g
        transform={`translate(-14, ${-19 + merged.browLift}) rotate(${merged.browLeftAngle})`}
      >
        <path
          d="M -9 1 Q 0 -3.5 9 1"
          fill="none"
          stroke={browColor}
          strokeWidth={3.6}
          strokeLinecap="round"
        />
      </g>
      <g
        transform={`translate(16, ${-19 + merged.browLift}) rotate(${merged.browRightAngle})`}
      >
        <path
          d="M -9 1 Q 0 -3.5 9 1"
          fill="none"
          stroke={browColor}
          strokeWidth={3.6}
          strokeLinecap="round"
        />
      </g>

      {/* بینی ساده و خوش‌فرم */}
      <path
        d="M 1 1 Q 4 6 0.5 9.5"
        fill="none"
        stroke={skinShadowColor}
        strokeWidth={2.8}
        strokeLinecap="round"
      />

      {/* دهان پارامتریک */}
      {mouthOpen < 0.08 ? (
        <path
          d={`M ${1 - halfW} ${mouthY - smileCurve * 0.25} Q 1 ${mouthY + smileCurve} ${1 + halfW} ${mouthY - smileCurve * 0.25}`}
          fill="none"
          stroke={mouthColor}
          strokeWidth={3.6}
          strokeLinecap="round"
        />
      ) : (
        <g>
          <defs>
            <clipPath id={`mouth-${uid}`}>
              <path
                d={`M ${1 - halfW} ${mouthY - smileCurve * 0.15} Q 1 ${mouthY + smileCurve * 0.2} ${1 + halfW} ${mouthY - smileCurve * 0.15} Q 1 ${mouthY + openDepth + Math.max(0, smileCurve * 0.55)} ${1 - halfW} ${mouthY - smileCurve * 0.15} Z`}
              />
            </clipPath>
          </defs>
          <path
            d={`M ${1 - halfW} ${mouthY - smileCurve * 0.15} Q 1 ${mouthY + smileCurve * 0.2} ${1 + halfW} ${mouthY - smileCurve * 0.15} Q 1 ${mouthY + openDepth + Math.max(0, smileCurve * 0.55)} ${1 - halfW} ${mouthY - smileCurve * 0.15} Z`}
            fill={mouthColor}
          />
          <g clipPath={`url(#mouth-${uid})`}>
            {/* ردیف دندان بالا در لبخند/صحبت باز */}
            {mouthOpen > 0.18 && merged.mouthSmile > -0.2 ? (
              <rect
                x={1 - halfW * 0.78}
                y={mouthY - 3}
                width={halfW * 1.56}
                height={5.2}
                rx={2.2}
                fill="#FFFFFF"
              />
            ) : null}
            {/* زبان لطیف */}
            <ellipse
              cx={1}
              cy={mouthY + openDepth * 0.82 + 2}
              rx={halfW * 0.58}
              ry={Math.max(3, openDepth * 0.42)}
              fill="#FB7185"
            />
          </g>
        </g>
      )}
    </g>
  );
};
