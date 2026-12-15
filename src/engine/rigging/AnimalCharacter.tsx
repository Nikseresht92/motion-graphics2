import React from 'react';
import { blendHexColors } from '../themes';
import { clamp } from '../utils';
import { Bone, computeBlink } from './kinematics';
import type { QuadrupedPose } from './poses';
import { createAnimalIdlePose } from './poses';

export type AnimalSpecies = 'fox' | 'cat';

export interface ProceduralAnimalProps {
  /** موقعیت پای حیوان روی زمین */
  x: number;
  y: number;
  scale?: number;
  facing?: 'right' | 'left';
  species?: AnimalSpecies;
  frame: number;
  fps?: number;
  seed?: number;
  pose?: QuadrupedPose;
  furColor?: string;
  bellyColor?: string;
  accentColor?: string;
  /** جهت نگاه مردمک (-1 تا 1) */
  lookX?: number;
  lookY?: number;
  /** حالت چهره ساده حیوان */
  mood?: 'happy' | 'curious' | 'alert';
  autoBlink?: boolean;
  showRigDebug?: boolean;
  showGroundShadow?: boolean;
}

/**
 * حیوان چهارپای تماماً کدنویسی‌شده (روباه / گربه) با ۴ پای دومفصلی،
 * دم سه‌بخشی با تاخیر فاز، گوش‌های متحرک، پلک‌زدن خودکار و تنفس زنده.
 */
export const ProceduralAnimal: React.FC<ProceduralAnimalProps> = ({
  x,
  y,
  scale = 1,
  facing = 'right',
  species = 'fox',
  frame,
  fps = 30,
  seed = 7,
  pose,
  furColor,
  bellyColor,
  accentColor,
  lookX = 0.2,
  lookY = -0.1,
  mood = 'happy',
  autoBlink = true,
  showRigDebug = false,
  showGroundShadow = true,
}) => {
  const p = pose ?? createAnimalIdlePose(frame, { fps, seed });

  const mainFur = furColor ?? (species === 'fox' ? '#F97316' : '#64748B');
  const furShade = blendHexColors(mainFur, '#1E1B4B', 0.28);
  const cream = bellyColor ?? '#FFF7ED';
  const pawColor = accentColor ?? (species === 'fox' ? '#1E1B4B' : '#F8FAFC');

  const blink = autoBlink
    ? computeBlink(frame, seed + 41, { fps, avgIntervalSec: 3.1 })
    : 0;
  const eyeOpen = clamp(1 - blink, 0, 1);

  const dir = facing === 'left' ? -1 : 1;

  const renderLeg = (
    lx: number,
    ly: number,
    upperDeg: number,
    lowerDeg: number,
    color: string
  ) => (
    <Bone
      x={lx}
      y={ly}
      rotation={upperDeg}
      debug={showRigDebug}
      debugColor="#34D399"
      debugLength={30}
    >
      <rect x={-8} y={-4} width={16} height={34} rx={8} fill={color} />
      <Bone
        x={0}
        y={28}
        rotation={lowerDeg}
        debug={showRigDebug}
        debugColor="#FBBF24"
        debugLength={26}
      >
        <rect x={-6.5} y={-2} width={13} height={28} rx={6.5} fill={pawColor} />
        <ellipse cx={3.5} cy={26} rx={9} ry={5} fill={pawColor} />
      </Bone>
    </Bone>
  );

  return (
    <g transform={`translate(${x.toFixed(2)}, ${y.toFixed(2)}) scale(${dir * scale}, ${scale})`}>
      {showGroundShadow ? (
        <ellipse cx={0} cy={4} rx={62} ry={10} fill="#020617" opacity={0.3} />
      ) : null}

      {/* ریشه بدن حیوان (مرکز بدن در y = -62 بالای زمین) */}
      <Bone
        x={0}
        y={-62 + p.bodyY}
        rotation={p.bodyPitch}
        scaleY={p.breathScale}
        debug={showRigDebug}
        debugColor="#F43F5E"
      >
        {/* پاهای سمت عقب */}
        {renderLeg(-28, 12, p.backLegB, p.backKneeB, furShade)}
        {renderLeg(26, 12, p.frontLegB, p.frontKneeB, furShade)}

        {/* دم سه‌مفصلی با حرکت موج‌دار طبیعی */}
        <Bone
          x={-44}
          y={2}
          rotation={p.tailSeg1}
          debug={showRigDebug}
          debugColor="#A78BFA"
          debugLength={-32}
        >
          <path d="M -9 0 C -14 -16 -12 -32 0 -36 C 12 -32 14 -16 9 0 Z" fill={mainFur} />
          <Bone
            x={0}
            y={-30}
            rotation={p.tailSeg2}
            debug={showRigDebug}
            debugColor="#A78BFA"
            debugLength={-28}
          >
            <path d="M -11 2 C -15 -14 -12 -28 0 -32 C 12 -28 15 -14 11 2 Z" fill={mainFur} />
            <Bone
              x={0}
              y={-26}
              rotation={p.tailSeg3}
              debug={showRigDebug}
              debugColor="#FBBF24"
              debugLength={-24}
            >
              <path d="M -10 2 C -12 -12 -6 -24 0 -28 C 6 -24 12 -12 10 2 Z" fill={cream} />
            </Bone>
          </Bone>
        </Bone>

        {/* تنه حیوان */}
        <rect x={-48} y={-22} width={96} height={46} rx={23} fill={mainFur} />
        {/* شکم روشن */}
        <path
          d="M -28 24 C -10 12 22 12 36 22 C 26 26 -16 26 -28 24 Z"
          fill={cream}
        />
        {/* سینه پرمو */}
        <ellipse cx={38} cy={0} rx={16} ry={18} fill={cream} />

        {/* پاهای سمت جلو */}
        {renderLeg(-20, 12, p.backLegA, p.backKneeA, mainFur)}
        {renderLeg(32, 12, p.frontLegA, p.frontKneeA, mainFur)}

        {/* سر و گوش‌های مستقل */}
        <Bone
          x={44}
          y={-24}
          rotation={p.headTilt}
          debug={showRigDebug}
          debugColor="#38BDF8"
        >
          {/* گوش عقب */}
          <Bone x={-10} y={-22} rotation={p.earLeftAngle} debug={showRigDebug}>
            <path d="M -9 4 L -2 -26 L 10 2 Z" fill={furShade} />
            <path d="M -5 0 L -1 -17 L 5 0 Z" fill="#FDA4AF" opacity={0.7} />
          </Bone>

          {/* فرم سر */}
          <ellipse cx={0} cy={0} rx={28} ry={24} fill={mainFur} />
          {/* گونه‌های روشن (به‌خصوص برای روباه) */}
          <path
            d="M -20 6 Q 4 -4 28 4 C 24 20 -10 26 -20 6 Z"
            fill={cream}
          />
          {/* پوزه */}
          {species === 'fox' ? (
            <path d="M 14 -2 L 36 5 C 32 14 18 16 10 10 Z" fill={cream} />
          ) : null}

          {/* گوش جلو */}
          <Bone x={-18} y={-18} rotation={p.earRightAngle} debug={showRigDebug}>
            <path d="M -9 4 L -3 -28 L 11 2 Z" fill={mainFur} />
            <path d="M -5 0 L -2 -18 L 5 0 Z" fill="#FDA4AF" opacity={0.8} />
          </Bone>

          {/* چشم و پلک‌زدن */}
          {eyeOpen < 0.14 ? (
            <path
              d="M 4 -4 Q 10 1 16 -4"
              fill="none"
              stroke="#0F172A"
              strokeWidth={2.8}
              strokeLinecap="round"
            />
          ) : (
            <g>
              <ellipse cx={10} cy={-5} rx={6.2} ry={6.5 * eyeOpen} fill="#FFFFFF" />
              <circle
                cx={10 + clamp(lookX, -1, 1) * 2.4}
                cy={-5 + clamp(lookY, -1, 1) * 2}
                r={3.8}
                fill="#0F172A"
              />
              <circle
                cx={11.5 + clamp(lookX, -1, 1) * 1.5}
                cy={-6.6 + clamp(lookY, -1, 1) * 1.2}
                r={1.4}
                fill="#FFFFFF"
              />
            </g>
          )}

          {/* ابروی ظریف برای حالت کنجکاو/هوشیار */}
          <path
            d={mood === 'alert' ? 'M 3 -15 L 16 -12' : 'M 3 -14 Q 10 -17 16 -14'}
            fill="none"
            stroke={furShade}
            strokeWidth={2.4}
            strokeLinecap="round"
          />

          {/* بینی و لبخند */}
          <ellipse cx={species === 'fox' ? 35 : 26} cy={4} rx={4.2} ry={3.2} fill="#0F172A" />
          <path
            d={
              mood === 'happy'
                ? 'M 18 11 Q 24 16 30 10'
                : 'M 19 12 Q 24 12 29 11'
            }
            fill="none"
            stroke="#0F172A"
            strokeWidth={2.2}
            strokeLinecap="round"
          />

          {/* سبیل‌ها */}
          <g stroke="#0F172A" strokeWidth={1.3} opacity={0.45} strokeLinecap="round">
            <line x1={16} y1={9} x2={4} y2={7} />
            <line x1={16} y1={12} x2={3} y2={13} />
          </g>
        </Bone>
      </Bone>
    </g>
  );
};
