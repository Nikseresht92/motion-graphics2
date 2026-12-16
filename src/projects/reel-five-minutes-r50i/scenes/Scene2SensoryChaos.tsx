import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  AdaptiveMotionBlur,
  CameraRig,
  DEFAULT_FONT_FAMILY,
  HumanCharacter,
  ProceduralCitySkyline,
  ShapeStar,
  blendHumanPose,
  createCoverEarsPose,
  createHoldPhonePose,
  createSurprisedPose,
  rangeMap,
  springPreset,
  useSmartLipSync,
  withAlpha,
} from '../../../engine';
import {
  DecibelMeterHud,
  HonkingCar,
  NoisyTelevision,
} from '../props/StoryProps';
import {
  HERO_APPEARANCE,
  R50I_NARRATION,
  R50I_STORYBOARD,
  ROOMMATE_APPEARANCE,
} from '../storyboard';
import type { SceneAudioProps } from './Scene1HookFiveMin';

/**
 * صحنه ۲: بمباران صوتی ۳ مرحله‌ای:
 * ۱) تلویزیون پرسرصدا از چپ
 * ۲) مکالمه بلند با تلفن از راست (کاراکتر دوم با گوشی در دست)
 * ۳) پنجره خیابان و مسابقه بوق ماشین‌ها از بالا
 */
export const Scene2SensoryChaos: React.FC<SceneAudioProps> = ({
  audioSrc,
  sceneStart,
  sceneDuration,
  script,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  const baseScene = R50I_STORYBOARD.byId.sensoryChaos;
  const activeStart = sceneStart ?? baseScene.from;
  const activeDuration = sceneDuration ?? baseScene.durationInFrames;
  const timeScale = activeDuration / baseScene.durationInFrames;
  const tFrame = frame / timeScale;
  const sFrame = (f: number) => Math.round(f * timeScale);

  const lipSync = useSmartLipSync({
    script: script ?? R50I_NARRATION,
    audioSrc,
    speaker: 'hero',
    syncOffsetFrames: -activeStart,
    seed: 202,
  });

  // ورود پلکانی ۳ منبع سر و صدا هم‌زمان با جملات نریشن
  const tvEnter = springPreset(frame, fps, sFrame(6), 'pop');
  const phoneEnter = springPreset(frame, fps, sFrame(60), 'snappy');
  const trafficEnter = springPreset(frame, fps, sFrame(152), 'pop');

  // دسی‌بل زنده با هر منبع نویز جدید بالاتر می‌رود
  const dbValue =
    66 +
    tvEnter * 12 +
    phoneEnter * 11 +
    trafficEnter * 10 +
    Math.sin(frame * 0.9) * 2.5;

  const chaosLevel = clamp01((tvEnter + phoneEnter + trafficEnter) / 3);
  const heroShakeX = Math.sin(frame * 1.9) * (3 + chaosLevel * 5.5);
  const heroShakeY = Math.cos(frame * 1.5) * (1.5 + chaosLevel * 2.5);

  const coverEarsMix = rangeMap(tFrame, 44, 74, 0, 1, 'cinematic');
  const heroPose = blendHumanPose(
    createSurprisedPose(frame, { fps, seed: 202 }),
    createCoverEarsPose(frame, { fps, seed: 202, intensity: 0.7 + chaosLevel * 0.45 }),
    coverEarsMix
  );
  const roommatePhonePose = blendHumanPose(
    createHoldPhonePose(frame, { fps, seed: 88 }),
    createSurprisedPose(frame, { fps, seed: 88 }),
    0.22
  );

  // حرکت ماشین‌های مسابقه‌دهنده در قاب پنجره خیابان
  const trafficFrames = Math.max(0, frame - sFrame(152));
  const car1X = 160 + ((trafficFrames * 8.5) % 920);
  const car2X = 940 - ((trafficFrames * 7.2) % 920);

  return (
    <AbsoluteFill>
      <AdaptiveMotionBlur shutterAngle={150} samples={5}>
        <CameraRig
          keyframes={[
            { frame: 0, zoom: 1.08, panX: 40, panY: 0, easing: 'cinematic' },
            { frame: sFrame(16), zoom: 1.24, panX: 165, panY: -10, rotate: -1.2, easing: 'dramatic' },
            { frame: sFrame(54), zoom: 1.22, panX: 150, panY: -10, rotate: -0.8, easing: 'easeInOut' },
            { frame: sFrame(72), zoom: 1.24, panX: -155, panY: -20, rotate: 1.3, easing: 'dramatic' },
            { frame: sFrame(142), zoom: 1.2, panX: -135, panY: -18, rotate: 0.8, easing: 'easeInOut' },
            { frame: sFrame(162), zoom: 1.24, panX: 0, panY: 235, rotate: -0.9, easing: 'dramatic' },
            { frame: sFrame(196), zoom: 1.2, panX: 0, panY: 215, rotate: 0, easing: 'easeInOut' },
            { frame: sFrame(216), zoom: 0.98, panX: 0, panY: 0, rotate: 0, easing: 'cinematic' },
            { frame: activeDuration, zoom: 1.02, panX: 0, panY: -8, rotate: 0, easing: 'linear' },
          ]}
          durationInFrames={activeDuration}
          handheld={0.32 + chaosLevel * 0.45}
          handheldSeed={22}
          impacts={[
            { frame: sFrame(8), intensity: 0.65 },
            { frame: sFrame(64), intensity: 0.72 },
            { frame: sFrame(156), intensity: 0.85 },
          ]}
        >
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          <defs>
            <radialGradient id="s2-chaos-bg" cx="50%" cy="55%" r="75%">
              <stop offset="0%" stopColor="#3B0D1D" />
              <stop offset="55%" stopColor="#1B0E26" />
              <stop offset="100%" stopColor="#090B16" />
            </radialGradient>
            <clipPath id="s2-window-clip">
              <rect x={92} y={325} width={896} height={315} rx={26} />
            </clipPath>
          </defs>

          <rect x={0} y={0} width={width} height={height} fill="url(#s2-chaos-bg)" />

          {/* حلقه‌های شوک صوتی متمرکز روی شخصیت اصلی */}
          {[0, 1, 2, 3].map((ring) => {
            const p = (frame * 0.032 + ring * 0.25) % 1;
            const r = 90 + p * 540;
            return (
              <circle
                key={ring}
                cx={520}
                cy={1150}
                r={r}
                fill="none"
                stroke={ring % 2 === 0 ? '#F43F5E' : '#F59E0B'}
                strokeWidth={4}
                opacity={(1 - p) * (0.28 + chaosLevel * 0.25)}
              />
            );
          })}

          {/* پنجره خیابان بالا: باز می‌شود برای «ماشین‌ها هم انگار مسابقه بوق گذاشتن!» */}
          <g
            opacity={trafficEnter}
            transform={`translate(0, ${((1 - trafficEnter) * -90).toFixed(1)})`}
          >
            <rect
              x={84}
              y={317}
              width={912}
              height={331}
              rx={32}
              fill="#0F172A"
              stroke="#F59E0B"
              strokeWidth={6}
            />
            <g clipPath="url(#s2-window-clip)">
              <rect x={92} y={325} width={896} height={315} fill="#1E1B4B" />
              <ProceduralCitySkyline
                width={900}
                groundY={575}
                frame={frame}
                seed={42}
                buildingColor="#0F172A"
                windowColor="#FDE047"
              />
              {/* آسفالت خیابان */}
              <rect x={92} y={565} width={896} height={80} fill="#1E293B" />
              <line
                x1={92}
                y1={604}
                x2={988}
                y2={604}
                stroke="#FBBF24"
                strokeWidth={5}
                strokeDasharray="32 24"
              />
              {/* دو ماشین مسابقه‌دهنده با بوق */}
              <HonkingCar
                x={car1X}
                y={558}
                scale={0.76}
                color="#F59E0B"
                facing="right"
                frame={frame}
                honkPhase={0}
              />
              <HonkingCar
                x={car2X}
                y={590}
                scale={0.72}
                color="#EF4444"
                facing="left"
                frame={frame}
                honkPhase={1.8}
              />
            </g>
            {/* برچسب پنجره */}
            <rect x={114} y={338} width={220} height={42} rx={12} fill="#DC2626" />
            <text
              x={224}
              y={366}
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={DEFAULT_FONT_FAMILY}
              fontSize={22}
              fontWeight={900}
            >
              مسابقه بوق خیابان!
            </text>
          </g>

          {/* منبع ۱: تلویزیون پرسرصدا در سمت چپ */}
          <g
            opacity={tvEnter}
            transform={`translate(${((1 - tvEnter) * -320).toFixed(1)}, 0)`}
          >
            <NoisyTelevision x={225} y={960} scale={0.94} frame={frame} intensity={1} />
          </g>

          {/* منبع ۲: هم‌خانه پرسرصدا با تلفن در سمت راست */}
          <g
            opacity={phoneEnter}
            transform={`translate(${((1 - phoneEnter) * 340).toFixed(1)}, 0)`}
          >
            {/* حباب فریاد تلفن */}
            <g transform={`translate(785, 815) scale(${(0.95 + Math.sin(frame * 0.5) * 0.06).toFixed(3)})`}>
              <rect
                x={-165}
                y={-52}
                width={330}
                height={94}
                rx={24}
                fill="#F59E0B"
                stroke="#FEF08A"
                strokeWidth={4}
              />
              <polygon points="40,42 75,42 62,74" fill="#F59E0B" />
              <text
                x={0}
                y={-10}
                textAnchor="middle"
                fill="#0F172A"
                fontFamily={DEFAULT_FONT_FAMILY}
                fontSize={27}
                fontWeight={900}
              >
                آلووو؟! بله؟!
              </text>
              <text
                x={0}
                y={24}
                textAnchor="middle"
                fill="#7C2D12"
                fontFamily={DEFAULT_FONT_FAMILY}
                fontSize={22}
                fontWeight={800}
              >
                صدات نمیاد بلندتر بگو!!
              </text>
            </g>

            {/* امواج بلندگو از دهان هم‌خانه به چپ */}
            {[0, 1].map((w) => {
              const p = (frame * 0.09 + w * 0.5) % 1;
              return (
                <path
                  key={w}
                  d={`M ${755 - p * 120} ${990 - p * 35} Q ${722 - p * 120} 1025 ${755 - p * 120} ${1060 + p * 35}`}
                  fill="none"
                  stroke="#FEF08A"
                  strokeWidth={5.5}
                  strokeLinecap="round"
                  opacity={(1 - p) * 0.9}
                />
              );
            })}

            <HumanCharacter
              x={875}
              y={1425}
              scale={1.45}
              facing="left"
              frame={frame}
              fps={fps}
              seed={88}
              pose={roommatePhonePose}
              expression="excited"
              talking
              talkingIntensity={0.95}
              heldProp="phone"
              autoBlink
              appearance={ROOMMATE_APPEARANCE}
            />
          </g>

          {/* کف اتاق */}
          <rect x={0} y={1450} width={width} height={height - 1450} fill="#090D1A" opacity={0.75} />

          {/* شخصیت اصلی در میانه بمباران صداها */}
          <ellipse cx={505} cy={1488} rx={150} ry={22} fill="rgba(2, 6, 23, 0.65)" />
          <HumanCharacter
            x={505 + heroShakeX}
            y={1475 + heroShakeY}
            scale={1.65}
            facing="right"
            frame={frame}
            fps={fps}
            seed={202}
            pose={heroPose}
            expression={tFrame > 152 ? 'angry' : 'surprised'}
            lipSync={lipSync}
            faceOverrides={{
              pupilX: tFrame < 60 ? -0.55 : tFrame < 152 ? 0.55 : 0,
              pupilY: tFrame > 152 ? -0.55 : 0,
            }}
            rimLightColor="#F43F5E"
            rimLightIntensity={0.45 + chaosLevel * 0.45}
            autoBlink
            appearance={HERO_APPEARANCE}
          />
        </svg>
        {/* ستاره انفجار صوتی کمیک با @remotion/shapes هنگام اوج شلوغی */}
        {trafficEnter > 0.2 ? (
          <div
            style={{
              position: 'absolute',
              top: 670,
              left: 470,
              opacity: trafficEnter * 0.9,
              transform: `rotate(${(frame * 3).toFixed(1)}deg) scale(${(
                0.8 +
                Math.sin(frame * 0.45) * 0.14
              ).toFixed(3)})`,
              pointerEvents: 'none',
            }}
          >
            <ShapeStar
              points={8}
              innerRadius={24}
              outerRadius={44}
              fill="#FEF08A"
              stroke="#EF4444"
              strokeWidth={4}
            />
          </div>
        ) : null}
      </CameraRig>
      </AdaptiveMotionBlur>

      {/* دسی‌بل‌متر زنده بالا سمت راست */}
      <DecibelMeterHud db={dbValue} top={160} right={72} />

      {/* برچسب مرحله فعال در بالا سمت چپ */}
      <div
        style={{
          position: 'absolute',
          top: 170,
          left: 72,
          padding: '12px 24px',
          borderRadius: 18,
          backgroundColor: withAlpha('#DC2626', 0.88),
          border: '2.5px solid #FEF08A',
          fontFamily: DEFAULT_FONT_FAMILY,
          fontSize: 28,
          fontWeight: 900,
          color: '#FFFFFF',
          direction: 'rtl',
          boxShadow: '0 10px 24px rgba(2, 6, 23, 0.5)',
        }}
      >
        {tFrame < 60
          ? '۱. صدای تلویزیون!'
          : tFrame < 152
            ? '۲. فریاد پشت تلفن!'
            : '۳. مسابقه بوق خیابان!'}
      </div>
    </AbsoluteFill>
  );
};

function clamp01(v: number): number {
  return rangeMap(v, 0, 1, 0, 1);
}
