import React from 'react';
import { blendHexColors } from '../themes';
import type { FaceExpression, FaceRigState } from './face';
import { ProceduralFace } from './face';
import { Bone, solveTwoBoneIK, type LipSyncState } from './kinematics';
import type { HumanPose } from './poses';
import { createIdlePose } from './poses';

export type HumanHeldProp = 'none' | 'phone' | 'coffee' | 'pointer';

export interface HumanAppearance {
  readonly skinColor?: string;
  readonly hairColor?: string;
  readonly hairStyle?: 'modern' | 'wavy' | 'bun' | 'short';
  readonly shirtColor?: string;
  readonly accentColor?: string;
  readonly pantsColor?: string;
  readonly shoeColor?: string;
  readonly glasses?: boolean;
  readonly scarfColor?: string;
}

export interface HumanCharacterProps {
  /** موقعیت پای کاراکتر روی زمین (مبدا در نقطه تماس پا با زمین قرار دارد!) */
  x: number;
  y: number;
  scale?: number;
  facing?: 'right' | 'left';
  frame: number;
  fps?: number;
  seed?: number;
  /** ژست کامل بدن (در صورت خالی بودن از createIdlePose استفاده می‌شود) */
  pose?: HumanPose;
  /** override سریع زاویه هر مفصل دلخواه بدون ساخت کل آبجکت ژست */
  poseOverrides?: Partial<HumanPose>;
  /** حالت چهره آماده یا آبجکت دقیق FaceRigState */
  expression?: FaceExpression | FaceRigState;
  faceOverrides?: Partial<FaceRigState>;
  autoBlink?: boolean;
  talking?: boolean;
  talkingIntensity?: number;
  /** خروجی مستقیم useSmartLipSync برای لب‌خوانی دقیق با صدا یا متن فارسی */
  lipSync?: LipSyncState;
  /** شیء رویه‌ای متصل به مفصل مچ دست جلو (به صورت خودکار با دست حرکت می‌کند) */
  heldProp?: HumanHeldProp;
  appearance?: HumanAppearance;
  /** نمایش ایرباد بی‌سیم متصل و قفل‌شده روی گوش داخل اسکلت سر */
  wearingEarbuds?: boolean;
  /** رنگ حلقه نورانی ایرباد (پیش‌فرض '#38BDF8') */
  earbudColor?: string;
  /** رنگ نور محیطی ریم‌لایت روی لبه بدن و چهره (مثلاً قرمز تلویزیون یا فیروزه‌ای ANC) */
  rimLightColor?: string;
  /** شدت ریم‌لایت محیطی (0 تا 1، پیش‌فرض 0.55) */
  rimLightIntensity?: number;
  /** نمایش مفاصل و استخوان‌بندی برای بررسی دقیق ریگ */
  showRigDebug?: boolean;
  /** نمایش سایه تماس زیر پا روی زمین */
  showGroundShadow?: boolean;
}

// ابعاد استخوان‌بندی استاندارد کاراکتر (مرکز لگن در y = -168 نسبت به زمین)
const UPPER_LEG_LEN = 76;
const LOWER_LEG_LEN = 76;
const UPPER_ARM_LEN = 58;
const LOWER_ARM_LEN = 54;
const PELVIS_GROUND_Y = -168;

/**
 * کاراکتر انسان تماماً کدنویسی‌شده با اسکلت سلسله‌مراتبی SVG (FK + 2-Bone IK).
 * تمام اعضا (لگن، بالاتنه، سر، مو، شانه‌ها، آرنج‌ها، مچ‌ها، ران‌ها، زانوها، مچ پا، چشم، ابرو و دهان)
 * به صورت کاملاً مستقل و پیوسته متحرک‌سازی می‌شوند.
 */
export const HumanCharacter: React.FC<HumanCharacterProps> = ({
  x,
  y,
  scale = 1,
  facing = 'right',
  frame,
  fps = 30,
  seed = 1,
  pose,
  poseOverrides,
  expression = 'neutral',
  faceOverrides,
  autoBlink = true,
  talking = false,
  talkingIntensity = 1,
  lipSync,
  heldProp = 'none',
  appearance,
  wearingEarbuds = false,
  earbudColor = '#38BDF8',
  rimLightColor,
  rimLightIntensity = 0.55,
  showRigDebug = false,
  showGroundShadow = true,
}) => {
  const basePose = pose ?? createIdlePose(frame, { fps, seed });
  const p: HumanPose = poseOverrides ? { ...basePose, ...poseOverrides } : basePose;

  const skin = appearance?.skinColor ?? '#FBC296';
  const skinShade = blendHexColors(skin, '#9A3412', 0.24);
  const hair = appearance?.hairColor ?? '#1E1B4B';
  const hairHighlight = blendHexColors(hair, '#818CF8', 0.28);
  const hairStyle = appearance?.hairStyle ?? 'modern';
  const shirt = appearance?.shirtColor ?? '#2563EB';
  const shirtShade = blendHexColors(shirt, '#0F172A', 0.28);
  const accent = appearance?.accentColor ?? '#F59E0B';
  const pants = appearance?.pantsColor ?? '#1E293B';
  const pantsShade = blendHexColors(pants, '#020617', 0.32);
  const shoe = appearance?.shoeColor ?? '#F8FAFC';
  const glasses = appearance?.glasses ?? false;
  const scarf = appearance?.scarfColor;

  // حل IK اختیاری برای دست جلو/عقب با مختصات دقیق شانه و جهت طبیعی خم‌شدن آرنج به بیرون
  let frontShoulder = p.frontShoulder;
  let frontElbow = p.frontElbow;
  if (p.frontHandIK) {
    const ik = solveTwoBoneIK(
      { x: -18, y: -94 },
      p.frontHandIK,
      UPPER_ARM_LEN,
      LOWER_ARM_LEN,
      -1
    );
    frontShoulder = ik.upperDeg;
    frontElbow = ik.lowerDeg;
  }

  let backShoulder = p.backShoulder;
  let backElbow = p.backElbow;
  if (p.backHandIK) {
    const backBend = p.backHandIK.x > 0 ? 1 : -1;
    const ik = solveTwoBoneIK(
      { x: 18, y: -94 },
      p.backHandIK,
      UPPER_ARM_LEN,
      LOWER_ARM_LEN,
      backBend
    );
    backShoulder = ik.upperDeg;
    backElbow = ik.lowerDeg;
  }

  const dir = facing === 'left' ? -1 : 1;
  const shadowScale = Math.max(0.45, 1 + p.pelvisY * 0.004);

  const renderLeg = (
    hipX: number,
    hipDeg: number,
    kneeDeg: number,
    ankleDeg: number,
    legColor: string,
    shoeUpper: string,
    isBack: boolean
  ) => (
    <Bone
      x={hipX}
      y={0}
      rotation={hipDeg}
      debug={showRigDebug}
      debugColor={isBack ? '#F472B6' : '#22D3EE'}
      debugLength={UPPER_LEG_LEN}
    >
      {/* ران */}
      <rect x={-16} y={-8} width={32} height={UPPER_LEG_LEN + 12} rx={16} fill={legColor} />
      {/* مفصل زانو برای جلوگیری از شکستگی هنگام خم شدن */}
      <circle cx={0} cy={UPPER_LEG_LEN} r={14.5} fill={legColor} />

      <Bone
        x={0}
        y={UPPER_LEG_LEN}
        rotation={kneeDeg}
        debug={showRigDebug}
        debugColor={isBack ? '#F472B6' : '#22D3EE'}
        debugLength={LOWER_LEG_LEN}
      >
        {/* ساق پا */}
        <path
          d={`M -14.5 0 L 14.5 0 L 11.5 ${LOWER_LEG_LEN} L -11.5 ${LOWER_LEG_LEN} Z`}
          fill={legColor}
        />
        {/* لبه دمپای شلوار */}
        <rect
          x={-13}
          y={LOWER_LEG_LEN - 9}
          width={26}
          height={9}
          rx={4.5}
          fill={blendHexColors(legColor, '#FFFFFF', 0.14)}
        />

        {/* مفصل مچ پا و کفش */}
        <Bone
          x={0}
          y={LOWER_LEG_LEN}
          rotation={ankleDeg}
          debug={showRigDebug}
          debugColor="#FBBF24"
        >
          <path
            d="M -13 0 L 12 0 L 34 8 C 40 10 40 18 32 19 L -12 19 C -16 19 -17 14 -13 0 Z"
            fill={shoeUpper}
          />
          <rect x={-14} y={14} width={49} height={5.5} rx={2.8} fill="#CBD5E1" />
          <path
            d="M 10 2 L 24 6"
            stroke={accent}
            strokeWidth={3.2}
            strokeLinecap="round"
          />
        </Bone>
      </Bone>
    </Bone>
  );

  const renderArm = (
    shoulderX: number,
    shoulderY: number,
    shoulderDeg: number,
    elbowDeg: number,
    wristDeg: number,
    sleeveColor: string,
    handSkin: string,
    isBack: boolean
  ) => (
    <Bone
      x={shoulderX}
      y={shoulderY}
      rotation={shoulderDeg}
      debug={showRigDebug}
      debugColor={isBack ? '#A78BFA' : '#34D399'}
      debugLength={UPPER_ARM_LEN}
    >
      {/* بازو */}
      <rect x={-12} y={-8} width={24} height={UPPER_ARM_LEN + 10} rx={12} fill={sleeveColor} />
      <circle cx={0} cy={UPPER_ARM_LEN} r={11} fill={sleeveColor} />

      {/* مفصل آرنج و ساعد */}
      <Bone
        x={0}
        y={UPPER_ARM_LEN}
        rotation={elbowDeg}
        debug={showRigDebug}
        debugColor={isBack ? '#A78BFA' : '#34D399'}
        debugLength={LOWER_ARM_LEN}
      >
        <path
          d={`M -10.5 0 L 10.5 0 L 8.5 ${LOWER_ARM_LEN - 6} L -8.5 ${LOWER_ARM_LEN - 6} Z`}
          fill={sleeveColor}
        />
        {/* سرآستین */}
        <rect
          x={-9.5}
          y={LOWER_ARM_LEN - 11}
          width={19}
          height={8}
          rx={4}
          fill={blendHexColors(sleeveColor, '#FFFFFF', 0.22)}
        />

        {/* مچ و دست */}
        <Bone
          x={0}
          y={LOWER_ARM_LEN}
          rotation={wristDeg}
          debug={showRigDebug}
          debugColor="#FBBF24"
        >
          <ellipse cx={0} cy={8} rx={10.5} ry={12.5} fill={handSkin} />
          {/* شست برای خوانایی جهت دست */}
          <ellipse
            cx={9.5}
            cy={4}
            rx={4.2}
            ry={7}
            fill={handSkin}
            transform="rotate(-26 9.5 4)"
          />
          {/* شیء متصل به دست جلو (فقط روی دست جلو رندر می‌شود) */}
          {!isBack && heldProp === 'phone' ? (
            <g transform="translate(10, 4) rotate(14)">
              <rect x={-11} y={-24} width={22} height={40} rx={5} fill="#0F172A" stroke="#38BDF8" strokeWidth={1.8} />
              <rect x={-8} y={-20} width={16} height={32} rx={2.5} fill="#1E3A8A" />
              <rect x={-5} y={-14} width={10} height={3} rx={1.5} fill="#7DD3FC" />
              <rect x={-5} y={-8} width={7} height={3} rx={1.5} fill="#FEF08A" />
            </g>
          ) : !isBack && heldProp === 'coffee' ? (
            <g transform="translate(8, 10)">
              <path d="M -9 -10 L 9 -10 L 7 14 L -7 14 Z" fill="#F8FAFC" />
              <rect x={-10} y={-14} width={20} height={5} rx={2.5} fill="#334155" />
              <rect x={-8} y={-2} width={16} height={9} rx={2} fill="#F97316" />
            </g>
          ) : !isBack && heldProp === 'pointer' ? (
            <g transform="translate(4, 10) rotate(-18)">
              <rect x={-2} y={0} width={4} height={62} rx={2} fill="#94A3B8" />
              <circle cx={0} cy={62} r={5} fill="#38BDF8" />
            </g>
          ) : null}
        </Bone>
      </Bone>
    </Bone>
  );

  return (
    <g transform={`translate(${x.toFixed(2)}, ${y.toFixed(2)}) scale(${dir * scale}, ${scale})`}>
      {/* سایه تماس نرم روی زمین */}
      {showGroundShadow ? (
        <ellipse
          cx={0}
          cy={6}
          rx={56 * shadowScale}
          ry={12 * shadowScale}
          fill="#020617"
          opacity={0.32 * shadowScale}
        />
      ) : null}

      {/* ریشه اسکلت در لگن (Pelvis Root) */}
      <Bone
        x={0}
        y={PELVIS_GROUND_Y + p.pelvisY}
        debug={showRigDebug}
        debugColor="#F43F5E"
      >
        {/* ۱. پای عقب */}
        {renderLeg(-12, p.backHip, p.backKnee, p.backAnkle, pantsShade, blendHexColors(shoe, '#64748B', 0.28), true)}

        {/* ۲. بالاتنه (Torso Bone) */}
        <Bone
          x={0}
          y={-6}
          rotation={p.torsoLean}
          scaleX={p.chestScaleX}
          scaleY={p.chestScaleY}
          debug={showRigDebug}
          debugColor="#38BDF8"
          debugLength={-104}
        >
          {/* بازوی عقب (پشت تنه) */}
          {renderArm(18, -94, backShoulder, backElbow, backElbow * 0.15 + p.backWrist, shirtShade, skinShade, true)}

          {/* پای جلو (در لایه وسطی روی لگن) */}
          <g transform={`rotate(${-p.torsoLean})`}>
            {renderLeg(12, p.frontHip, p.frontKnee, p.frontAnkle, pants, shoe, false)}
          </g>

          {/* تنه و کت/هودی با سایه‌زنی Hue-Shifted */}
          <path
            d="M -36 -10 C -40 -48 -42 -96 -28 -110 C -14 -120 14 -120 28 -110 C 42 -96 40 -48 36 -10 C 34 8 -34 8 -36 -10 Z"
            fill={shirt}
          />
          {/* صفحه سایه سمت عقب تنه */}
          <path
            d="M -36 -10 C -40 -48 -42 -96 -28 -110 C -14 -118 -4 -118 -4 -110 L -8 4 C -24 4 -34 0 -36 -10 Z"
            fill={shirtShade}
            opacity={0.65}
          />
          {/* یقه و جزئیات لباس */}
          <path
            d="M -18 -114 Q 2 -98 20 -114"
            fill="none"
            stroke={blendHexColors(shirt, '#FFFFFF', 0.28)}
            strokeWidth={5}
            strokeLinecap="round"
          />
          <line x1={6} y1={-106} x2={6} y2={-6} stroke={shirtShade} strokeWidth={3} opacity={0.45} />
          <circle cx={14} cy={-78} r={3.2} fill={accent} />
          <circle cx={14} cy={-56} r={3.2} fill={accent} />
          {/* ریم‌لایت محیطی روی شانه و لبه لباس (Cel-Shading Rim) */}
          {rimLightColor && rimLightIntensity > 0.01 ? (
            <path
              d="M 24 -111 C 38 -96 38 -52 34 -12"
              fill="none"
              stroke={rimLightColor}
              strokeWidth={4.5}
              strokeLinecap="round"
              opacity={rimLightIntensity * 0.85}
            />
          ) : null}

          {/* شال‌گردن اختیاری با حرکت ثانویه */}
          {scarf ? (
            <g>
              <rect x={-26} y={-120} width={52} height={18} rx={9} fill={scarf} />
              <g transform={`translate(-18, -108) rotate(${p.secondarySway * 1.15})`}>
                <path
                  d="M -8 0 L 10 0 L 6 44 Q -2 48 -10 42 Z"
                  fill={blendHexColors(scarf, '#0F172A', 0.16)}
                />
              </g>
            </g>
          ) : null}

          {/* ۳. گردن و سر (Head Bone) */}
          <Bone
            x={0}
            y={-122 + p.headBobY}
            rotation={p.headTilt}
            debug={showRigDebug}
            debugColor="#FACC15"
            debugLength={-52}
          >
            {/* گردن */}
            <rect x={-11} y={-20} width={22} height={28} rx={9} fill={skinShade} />

            {/* موی پشت سر */}
            <g transform="translate(0, -52)">
              {hairStyle === 'bun' ? (
                <g transform={`translate(-38, -26) rotate(${p.secondarySway * 0.6})`}>
                  <circle cx={0} cy={0} r={19} fill={hair} />
                  <path d="M -8 -10 Q 2 -16 10 -6" fill="none" stroke={hairHighlight} strokeWidth={3} strokeLinecap="round" opacity={0.6} />
                </g>
              ) : null}

              {hairStyle === 'wavy' ? (
                <g transform={`rotate(${p.secondarySway * 0.35})`}>
                  <path
                    d="M -48 -14 C -54 -56 -20 -66 12 -64 C 46 -62 56 -32 48 18 C 40 34 -44 36 -50 18 Z"
                    fill={hair}
                  />
                </g>
              ) : (
                <path
                  d="M -46 -12 C -50 -52 -18 -64 12 -62 C 42 -60 52 -34 46 -4 C 40 16 -40 16 -46 -12 Z"
                  fill={hair}
                />
              )}

              {/* گوش عقب/کنار */}
              <circle cx={-40} cy={4} r={11} fill={skin} />
              <path
                d="M -40 -1 C -44 2 -44 8 -40 10"
                fill="none"
                stroke={skinShade}
                strokeWidth={2.8}
                strokeLinecap="round"
              />
              {/* ایرباد بی‌سیم قفل‌شده روی گوش داخل اسکلت سر (با هر حرکت سر دقیقاً همراه می‌شود) */}
              {wearingEarbuds ? (
                <g transform="translate(-39, 5)">
                  <circle cx={0} cy={0} r={10.5} fill={earbudColor} opacity={0.28} />
                  <ellipse
                    cx={0}
                    cy={0}
                    rx={4.8}
                    ry={6.2}
                    fill="#0F172A"
                    stroke={earbudColor}
                    strokeWidth={1.8}
                  />
                  <rect
                    x={-2.2}
                    y={4}
                    width={4.4}
                    height={10.5}
                    rx={2.2}
                    fill="#0F172A"
                    stroke={earbudColor}
                    strokeWidth={1.4}
                  />
                  <circle cx={0} cy={0} r={1.8} fill="#FEF08A" />
                </g>
              ) : null}

              {/* جمجمه و فرم صورت */}
              <circle cx={2} cy={0} r={43} fill={skin} />
              {/* سایه حجم‌دهنده کناره صورت */}
              <path
                d="M -18 -38 A 43 43 0 0 0 -18 38 A 32 43 0 0 1 -18 -38 Z"
                fill={skinShade}
                opacity={0.35}
              />
              {/* ریم‌لایت محیطی روی لبه چهره */}
              {rimLightColor && rimLightIntensity > 0.01 ? (
                <path
                  d="M 22 -36 A 42 42 0 0 1 22 36"
                  fill="none"
                  stroke={rimLightColor}
                  strokeWidth={4.2}
                  strokeLinecap="round"
                  opacity={rimLightIntensity * 0.9}
                />
              ) : null}

              {/* سیستم چهره زنده (پلک‌زدن، نگاه، حالت چهره، لیپ‌سینک هوشمند) */}
              <ProceduralFace
                frame={frame}
                fps={fps}
                expression={expression}
                overrides={faceOverrides}
                autoBlink={autoBlink}
                seed={seed}
                talking={talking}
                talkingIntensity={talkingIntensity}
                lipSync={lipSync}
                skinColor={skin}
                skinShadowColor={skinShade}
                browColor={hair}
                offsetX={8}
                offsetY={2}
                scale={0.94}
              />

              {/* عینک اختیاری */}
              {glasses ? (
                <g transform="translate(8, 2)" fill="none" stroke="#0F172A" strokeWidth={2.8}>
                  <circle cx={-13} cy={-4} r={12.5} fill="#FFFFFF" fillOpacity={0.14} />
                  <circle cx={15} cy={-4} r={12.5} fill="#FFFFFF" fillOpacity={0.14} />
                  <line x1={-0.5} y1={-4} x2={2.5} y2={-4} />
                  <line x1={-25.5} y1={-4} x2={-44} y2={0} />
                </g>
              ) : null}

              {/* موی جلوی سر با حرکت ثانویه طبیعی */}
              <g transform={`translate(0, -34) rotate(${p.secondarySway * 0.25})`}>
                {hairStyle === 'short' ? (
                  <path
                    d="M -40 18 C -36 -20 12 -30 42 -4 C 24 -4 -8 4 -40 18 Z"
                    fill={hair}
                  />
                ) : (
                  <g>
                    <path
                      d="M -42 18 C -38 -22 14 -32 46 -2 C 26 4 6 -4 -14 10 C -26 18 -34 16 -42 18 Z"
                      fill={hair}
                    />
                    <path
                      d="M -18 -14 Q 10 -22 30 -6"
                      fill="none"
                      stroke={hairHighlight}
                      strokeWidth={3.5}
                      strokeLinecap="round"
                      opacity={0.5}
                    />
                  </g>
                )}
              </g>
            </g>
          </Bone>

          {/* ۴. بازوی جلو (روی تنه) */}
          {renderArm(-18, -94, frontShoulder, frontElbow, p.frontWrist, shirt, skin, false)}
        </Bone>
      </Bone>
    </g>
  );
};
