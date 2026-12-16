import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  CameraRig,
  DEFAULT_FONT_FAMILY,
  HumanCharacter,
  LightShockwave,
  ProceduralTree,
  blendHumanPose,
  createPointPose,
  createThinkPose,
  rangeMap,
  springPreset,
  useSmartLipSync,
  withAlpha,
} from '../../../engine';
import { IdeaLightbulb } from '../props/StoryProps';
import {
  HERO_APPEARANCE,
  R50I_NARRATION,
  R50I_STORYBOARD,
} from '../storyboard';
import type { SceneAudioProps } from './Scene1HookFiveMin';

/**
 * صحنه ۳: «آخه آدم کجا بره یه ذره آرامش داشته باشه؟! ولی صبر کن... شاید لازم نباشه از خونه فرار کنی!»
 * بخش اول: حباب خیال کوهستان آرام و چمدان فرار.
 * بخش دوم (فریم ۹۰): انفجار ایده با لامپ روشن، خط خوردن چمدان فرار و تغییر حس به لبخند مطمئن.
 */
export const Scene3PeaceTwist: React.FC<SceneAudioProps> = ({
  audioSrc,
  sceneStart,
  sceneDuration,
  script,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  const baseScene = R50I_STORYBOARD.byId.peaceTwist;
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
    seed: 303,
  });

  // نقطه چرخش داستان: («ولی صبر کن...»)
  const twistT = rangeMap(tFrame, 88, 108, 0, 1, 'cinematic');
  const bulbPop = springPreset(frame, fps, sFrame(90), 'pop');
  const cancelStampPop = springPreset(frame, fps, sFrame(128), 'snappy');
  const thoughtPop = springPreset(frame, fps, sFrame(10), 'smooth');
  const thoughtFade = 1 - rangeMap(tFrame, 86, 102, 0, 1);

  const thinkPose = createThinkPose(frame, { fps, seed: 303 });
  const pointPose = createPointPose(frame, { fps, seed: 303 });
  const heroPose = blendHumanPose(thinkPose, pointPose, twistT);

  const heroExpression = tFrame < 92 ? 'sad' : tFrame < 118 ? 'surprised' : 'happy';
  const suitcaseExitX = rangeMap(tFrame, 146, 178, 0, -280, 'cinematic');

  return (
    <AbsoluteFill>
      <CameraRig
        zoomFrom={1.04}
        zoomTo={1.0}
        panYFrom={-10}
        panYTo={0}
        durationInFrames={activeDuration}
        handheld={0.16}
        handheldSeed={33}
        impacts={[{ frame: sFrame(91), intensity: 0.55 }]}
      >
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          <defs>
            <linearGradient id="s3-bg-sad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#16102A" />
              <stop offset="100%" stopColor="#090D1A" />
            </linearGradient>
            <linearGradient id="s3-bg-idea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0C2444" />
              <stop offset="60%" stopColor="#122B4A" />
              <stop offset="100%" stopColor="#071122" />
            </linearGradient>
          </defs>

          <rect x={0} y={0} width={width} height={height} fill="url(#s3-bg-sad)" />
          <rect
            x={0}
            y={0}
            width={width}
            height={height}
            fill="url(#s3-bg-idea)"
            opacity={twistT}
          />

          {/* زمین اتاق */}
          <rect x={0} y={1420} width={width} height={height - 1420} fill="#080F1F" />
          <line x1={0} y1={1420} x2={width} y2={1420} stroke={withAlpha('#38BDF8', 0.28)} strokeWidth={3} />

          {/* حباب خیال «کوهستان آرام و ماه» در نیمه اول */}
          {thoughtFade > 0.02 ? (
            <g
              opacity={thoughtPop * thoughtFade}
              transform={`translate(540, ${(520 - (1 - thoughtPop) * 35).toFixed(1)}) scale(${(
                0.85 +
                thoughtPop * 0.15
              ).toFixed(3)})`}
            >
              {/* دایره‌های دنباله حباب فکر */}
              <circle cx={-35} cy={275} r={14} fill="#1E293B" stroke="#7DD3FC" strokeWidth={3} />
              <circle cx={-12} cy={230} r={22} fill="#1E293B" stroke="#7DD3FC" strokeWidth={3} />

              {/* ابر خیال */}
              <rect
                x={-330}
                y={-185}
                width={660}
                height={365}
                rx={110}
                fill="#0F172A"
                stroke="#7DD3FC"
                strokeWidth={5}
              />
              {/* آسمان شب و ماه آرام داخل حباب خیال */}
              <circle cx={-175} cy={-75} r={44} fill="#FEF08A" />
              <circle cx={-158} cy={-85} r={36} fill="#0F172A" />
              {[
                [-65, -110],
                [20, -90],
                [125, -115],
                [210, -70],
                [75, -45],
              ].map(([sx, sy], i) => (
                <circle
                  key={i}
                  cx={sx}
                  cy={sy}
                  r={3.5 + (i % 2) * 2}
                  fill="#E0F2FE"
                  opacity={0.6 + Math.sin(frame * 0.2 + i) * 0.35}
                />
              ))}
              {/* کوه‌های آرام */}
              <path
                d="M -275 110 L -115 -28 L 28 110 Z"
                fill="#1E3A5F"
              />
              <path
                d="M -55 110 L 118 -46 L 275 110 Z"
                fill="#1E293B"
              />
              <ProceduralTree x={-195} y={115} scale={0.55} foliageColor="#0F766E" frame={frame} seed={3} />
              <ProceduralTree x={195} y={115} scale={0.58} foliageColor="#115E59" frame={frame} seed={9} />
              <text
                x={0}
                y={152}
                textAnchor="middle"
                fill="#BAE6FD"
                fontFamily={DEFAULT_FONT_FAMILY}
                fontSize={28}
                fontWeight={900}
              >
                کوهستانِ بی‌صدا؟!
              </text>
            </g>
          ) : null}

          {/* لامپ ایده در لحظه «ولی صبر کن...» */}
          {tFrame >= 88 ? (
            <IdeaLightbulb
              x={540}
              y={545}
              scale={1.45 * bulbPop}
              glow={bulbPop}
              frame={frame}
            />
          ) : null}

          {/* چمدان سفر برای «فرار از خونه» + مهر قرمز ✕ در نیمه دوم */}
          <g transform={`translate(${(235 + suitcaseExitX).toFixed(1)}, 1355)`}>
            {/* دسته چمدان */}
            <path
              d="M -34 -90 L -34 -126 Q 0 -138 34 -126 L 34 -90"
              fill="none"
              stroke="#94A3B8"
              strokeWidth={10}
              strokeLinecap="round"
            />
            {/* بدنه چمدان */}
            <rect
              x={-84}
              y={-90}
              width={168}
              height={176}
              rx={24}
              fill="#B45309"
              stroke="#FBBF24"
              strokeWidth={5}
            />
            <line x1={-36} y1={-90} x2={-36} y2={86} stroke="#78350F" strokeWidth={10} />
            <line x1={36} y1={-90} x2={36} y2={86} stroke="#78350F" strokeWidth={10} />
            {/* برچسب سفر */}
            <rect x={-26} y={-24} width={52} height={36} rx={8} fill="#FEF08A" />
            <circle cx={-56} cy={92} r={12} fill="#1E293B" />
            <circle cx={56} cy={92} r={12} fill="#1E293B" />

            {/* مهر قرمز ✕: لازم نیست از خونه فرار کنی! */}
            {cancelStampPop > 0.02 ? (
              <g
                opacity={cancelStampPop}
                transform={`scale(${(1.35 - cancelStampPop * 0.35).toFixed(3)}) rotate(-12)`}
              >
                <circle
                  cx={0}
                  cy={-4}
                  r={72}
                  fill={withAlpha('#DC2626', 0.25)}
                  stroke="#EF4444"
                  strokeWidth={10}
                />
                <path
                  d="M -36 -40 L 36 32 M 36 -40 L -36 32"
                  stroke="#EF4444"
                  strokeWidth={14}
                  strokeLinecap="round"
                />
              </g>
            ) : null}
          </g>

          {/* سایه و شخصیت اصلی */}
          <ellipse cx={600} cy={1450} rx={155} ry={22} fill="rgba(2, 6, 23, 0.55)" />
          <HumanCharacter
            x={600}
            y={1435}
            scale={1.82}
            facing="left"
            frame={frame}
            fps={fps}
            seed={303}
            pose={heroPose}
            expression={heroExpression}
            lipSync={lipSync}
            faceOverrides={{
              pupilX: tFrame < 92 ? 0 : -0.35,
              pupilY: tFrame < 92 ? -0.45 : -0.1,
            }}
            rimLightColor="#FEF08A"
            rimLightIntensity={bulbPop * 0.85}
            autoBlink
            appearance={HERO_APPEARANCE}
          />
        </svg>
      </CameraRig>

      {/* موج نوری انفجار ایده */}
      <LightShockwave
        triggerFrame={sFrame(90)}
        durationInFrames={26}
        color="#FEF08A"
        x={540}
        y={545}
        maxRadius={760}
      />

      {/* نشانه گرافیکی کوتاه لحظه ایده (بدون تکرار جمله زیرنویس) */}
      {tFrame >= 92 ? (
        <div
          style={{
            position: 'absolute',
            top: 255,
            left: 72,
            right: 112,
            textAlign: 'center',
            direction: 'rtl',
            fontFamily: DEFAULT_FONT_FAMILY,
            opacity: bulbPop,
            transform: `scale(${(0.84 + bulbPop * 0.16).toFixed(3)})`,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              fontSize: 74,
              fontWeight: 900,
              color: '#FEF08A',
              textShadow: '0 6px 0 rgba(2, 6, 23, 0.9)',
            }}
          >
            صبر کن!
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
