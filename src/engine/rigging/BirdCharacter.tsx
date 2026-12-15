import React from 'react';
import { blendHexColors } from '../themes';
import { clamp } from '../utils';
import { Bone, computeBlink, computeBreathing, type LipSyncState } from './kinematics';

export type BirdSpecies = 'songbird' | 'owl' | 'parrot';

export interface ProceduralBirdProps {
  x: number;
  y: number;
  scale?: number;
  facing?: 'right' | 'left';
  species?: BirdSpecies;
  frame: number;
  fps?: number;
  seed?: number;
  /** حالت پرواز (بال‌زدن دومفصلی) یا نشسته */
  mode?: 'flying' | 'perched';
  /** سرعت بال‌زدن در حالت پرواز */
  flapSpeed?: number;
  bodyColor?: string;
  wingColor?: string;
  bellyColor?: string;
  beakColor?: string;
  lookX?: number;
  lookY?: number;
  /** باز و بسته شدن منقار هماهنگ با صحبت یا لیپ‌سینک */
  lipSync?: LipSyncState;
  autoBlink?: boolean;
  showRigDebug?: boolean;
}

const BIRD_DEFAULTS: Record<
  BirdSpecies,
  { body: string; wing: string; belly: string; beak: string }
> = {
  songbird: {
    body: '#0EA5E9',
    wing: '#0369A1',
    belly: '#E0F2FE',
    beak: '#F59E0B',
  },
  owl: {
    body: '#92400E',
    wing: '#78350F',
    belly: '#FEF3C7',
    beak: '#FBBF24',
  },
  parrot: {
    body: '#10B981',
    wing: '#EF4444',
    belly: '#FEF08A',
    beak: '#F97316',
  },
};

/**
 * پرنده تماماً کدنویسی‌شده با بال‌های دومفصلی (شانه بال + نوک بال با تاخیر فاز)،
 * سر متحرک، منقار گویا (متصل به LipSync)، پلک‌زدن خودکار و دم متحرک.
 */
export const ProceduralBird: React.FC<ProceduralBirdProps> = ({
  x,
  y,
  scale = 1,
  facing = 'right',
  species = 'songbird',
  frame,
  fps = 30,
  seed = 13,
  mode = 'flying',
  flapSpeed = 0.42,
  bodyColor,
  wingColor,
  bellyColor,
  beakColor,
  lookX = 0.25,
  lookY = 0,
  lipSync,
  autoBlink = true,
  showRigDebug = false,
}) => {
  const pal = BIRD_DEFAULTS[species];
  const body = bodyColor ?? pal.body;
  const wing = wingColor ?? pal.wing;
  const wingShade = blendHexColors(wing, '#020617', 0.28);
  const belly = bellyColor ?? pal.belly;
  const beak = beakColor ?? pal.beak;

  const breath = computeBreathing(frame, fps, 26, 1, seed);
  const blink = autoBlink ? computeBlink(frame, seed + 29, { fps, avgIntervalSec: 2.9 }) : 0;
  const eyeOpen = clamp(1 - blink, 0, 1);

  const isFlying = mode === 'flying';
  const flapPhase = frame * flapSpeed + seed;
  const wingRootDeg = isFlying ? Math.sin(flapPhase) * 48 - 10 : 12 + breath.phase * 2;
  const wingTipDeg = isFlying ? Math.sin(flapPhase - 0.85) * 34 : -6;
  const bobY = isFlying ? -Math.cos(flapPhase) * 8 : breath.chestLift * 0.5;
  const pitchDeg = isFlying ? Math.sin(flapPhase) * 7 - 6 : breath.phase * 1.5;
  const tailWag = isFlying ? -Math.sin(flapPhase - 0.4) * 14 : Math.sin(frame * 0.1 + seed) * 6;
  const headNod = isFlying ? -pitchDeg * 0.5 : Math.sin(frame * 0.08 + seed) * 5;
  const beakOpenDeg = clamp((lipSync?.open ?? 0) * 28, 0, 32);

  const dir = facing === 'left' ? -1 : 1;

  return (
    <g transform={`translate(${x.toFixed(2)}, ${(y + bobY).toFixed(2)}) scale(${dir * scale}, ${scale})`}>
      <Bone rotation={pitchDeg} debug={showRigDebug} debugColor="#F43F5E">
        {/* بال عقب (در حالت پرواز) */}
        {isFlying ? (
          <Bone
            x={4}
            y={-12}
            rotation={wingRootDeg * 0.92 - 14}
            debug={showRigDebug}
            debugColor="#A78BFA"
            debugLength={-32}
          >
            <path d="M -12 4 C -16 -18 4 -34 22 -24 C 14 -6 2 6 -12 4 Z" fill={wingShade} />
            <Bone x={12} y={-24} rotation={wingTipDeg * 0.9}>
              <path d="M -8 4 C 2 -18 22 -24 34 -12 C 18 2 4 8 -8 4 Z" fill={wingShade} />
            </Bone>
          </Bone>
        ) : null}

        {/* دم پرنده */}
        <Bone
          x={-34}
          y={4}
          rotation={tailWag}
          debug={showRigDebug}
          debugColor="#38BDF8"
        >
          <path d="M 4 -6 L -34 -16 L -28 0 L -36 10 L 4 8 Z" fill={wing} />
        </Bone>

        {/* پاها (در حالت نشسته صاف، در پرواز جمع‌شده) */}
        <g transform={isFlying ? 'translate(-6, 18) rotate(36)' : 'translate(0, 22)'}>
          <path d="M -8 0 L -10 18 M -16 18 L -2 18" stroke={beak} strokeWidth={3.5} strokeLinecap="round" />
          <path d="M 6 0 L 4 18 M -2 18 L 12 18" stroke={beak} strokeWidth={3.5} strokeLinecap="round" />
        </g>

        {/* تنه آیرودینامیک */}
        <ellipse cx={0} cy={0} rx={36} ry={24} fill={body} />
        <path
          d="M -22 14 C -4 26 24 22 32 4 C 18 12 -4 14 -22 14 Z"
          fill={belly}
        />

        {/* سر، چشم و منقار دومفصلی */}
        <Bone
          x={28}
          y={-16}
          rotation={headNod}
          debug={showRigDebug}
          debugColor="#FACC15"
        >
          {/* تاج ظریف برای طوطی یا پرنده آوازخوان */}
          {species !== 'owl' ? (
            <path
              d="M -4 -18 Q 4 -34 14 -22 Q 2 -20 -4 -18 Z"
              fill={wing}
            />
          ) : (
            <>
              <path d="M -12 -14 L -18 -28 L -4 -20 Z" fill={wing} />
              <path d="M 6 -16 L 14 -28 L 14 -14 Z" fill={wing} />
            </>
          )}

          <circle cx={0} cy={0} r={20} fill={body} />

          {/* فک بالایی و پایینی منقار (متحرک برای صحبت/آواز) */}
          <Bone x={16} y={-2} rotation={-beakOpenDeg * 0.45}>
            <path d="M -2 -5 L 18 0 L -2 4 Z" fill={beak} />
          </Bone>
          <Bone x={15} y={3} rotation={beakOpenDeg * 0.75}>
            <path d="M -2 -2 L 13 1 L -2 5 Z" fill={blendHexColors(beak, '#7C2D12', 0.25)} />
          </Bone>

          {/* چشم و پلک‌زدن */}
          {eyeOpen < 0.14 ? (
            <path
              d="M 1 -5 Q 6 -1 11 -5"
              fill="none"
              stroke="#0F172A"
              strokeWidth={2.6}
              strokeLinecap="round"
            />
          ) : (
            <g>
              <ellipse cx={6} cy={-5} rx={6.4} ry={6.4 * eyeOpen} fill="#FFFFFF" />
              <circle
                cx={6 + clamp(lookX, -1, 1) * 2.2}
                cy={-5 + clamp(lookY, -1, 1) * 1.8}
                r={3.7}
                fill="#0F172A"
              />
              <circle
                cx={7.4 + clamp(lookX, -1, 1) * 1.2}
                cy={-6.4 + clamp(lookY, -1, 1) * 1}
                r={1.4}
                fill="#FFFFFF"
              />
            </g>
          )}
        </Bone>

        {/* بال جلو (دومفصلی با انعطاف پرها) */}
        <Bone
          x={-4}
          y={-4}
          rotation={wingRootDeg}
          debug={showRigDebug}
          debugColor="#34D399"
          debugLength={-36}
        >
          <path
            d="M -16 8 C -20 -16 2 -36 22 -24 C 16 -4 4 12 -16 8 Z"
            fill={wing}
          />
          <Bone
            x={10}
            y={-26}
            rotation={wingTipDeg}
            debug={showRigDebug}
            debugColor="#FBBF24"
            debugLength={-26}
          >
            <path
              d="M -10 6 C 0 -18 24 -28 38 -12 C 20 4 4 10 -10 6 Z"
              fill={blendHexColors(wing, '#FFFFFF', 0.14)}
            />
          </Bone>
        </Bone>
      </Bone>
    </g>
  );
};
