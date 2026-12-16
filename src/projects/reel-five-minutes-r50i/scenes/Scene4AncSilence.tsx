import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  CameraRig,
  DEFAULT_FONT_FAMILY,
  HumanCharacter,
  LightShockwave,
  ShapeStar,
  blendHumanPose,
  createIdlePose,
  createPutOnEarbudPose,
  rangeMap,
  springPreset,
  useSmartLipSync,
  withAlpha,
} from '../../../engine';
import {
  AcousticWaveCancel,
  DecibelMeterHud,
  MusicNotesStream,
} from '../props/StoryProps';
import {
  HERO_APPEARANCE,
  R50I_NARRATION,
  R50I_STORYBOARD,
} from '../storyboard';
import type { SceneAudioProps } from './Scene1HookFiveMin';

/**
 * صحنه ۴: «یه هدفون بذار، موزیک موردعلاقه‌تو پخش کن و از قابلیت حذف نویزش کمک بگیر تا صدای مزاحم اطراف کمتر بشه.»
 * گسترش حباب سکوت ANC دور شخصیت اصلی، خنثی‌شدن امواج مزاحم (Anti-Phase)، نت‌های موسیقی و افت دسی‌بل به ۲۴!
 */
export const Scene4AncSilence: React.FC<SceneAudioProps> = ({
  audioSrc,
  sceneStart,
  sceneDuration,
  script,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  const baseScene = R50I_STORYBOARD.byId.ancSilence;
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
    seed: 404,
  });

  // فعال شدن حباب ANC همگام با گذاشتن هدفون
  const ancPop = springPreset(frame, fps, sFrame(42), 'cinematic');
  const cancelProgress = rangeMap(tFrame, 44, 112, 0, 1, 'cinematic');
  const musicOpacity = rangeMap(tFrame, 30, 62, 0, 1);

  // دسی‌بل از ۹۶ شلوغی به ۲۴ آرامش واقعی سقوط می‌کند
  const dbValue = 96 - cancelProgress * 72 + Math.sin(frame * 0.22) * (1 - cancelProgress * 0.8) * 2;

  // اول دست را دقیق با IK به سمت گوش می‌برد (گذاشتن ایرباد) سپس با ریتم موزیک آرام تاب می‌خورد
  const putOnPose = createPutOnEarbudPose(frame, { fps, seed: 404 });
  const chillIdle = createIdlePose(frame, { fps, seed: 404 });
  const rhythmSway = Math.sin(frame * 0.16) * 5 * ancPop;
  const pose = {
    ...blendHumanPose(putOnPose, chillIdle, rangeMap(tFrame, 28, 56, 0, 1, 'easeInOut')),
    headTilt: chillIdle.headTilt + rhythmSway,
    torsoLean: chillIdle.torsoLean + rhythmSway * 0.4,
  };

  const bubbleCenterX = 540;
  const bubbleCenterY = 1135;
  const bubbleRadius = 385 * ancPop;

  return (
    <AbsoluteFill>
      <CameraRig
        zoomFrom={1.0}
        zoomTo={1.06}
        panYFrom={0}
        panYTo={-18}
        durationInFrames={activeDuration}
        handheld={0.12}
        handheldSeed={44}
      >
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          <defs>
            <linearGradient id="s4-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#071326" />
              <stop offset="55%" stopColor="#0B1E3B" />
              <stop offset="100%" stopColor="#050A18" />
            </linearGradient>
            <radialGradient id="s4-bubble-fill" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor={withAlpha('#38BDF8', 0.24)} />
              <stop offset="72%" stopColor={withAlpha('#0EA5E9', 0.1)} />
              <stop offset="100%" stopColor={withAlpha('#38BDF8', 0.34)} />
            </radialGradient>
          </defs>

          <rect x={0} y={0} width={width} height={height} fill="url(#s4-bg)" />

          {/* نمایشگر زنده حذف نویز Anti-Phase در بخش بالایی */}
          <AcousticWaveCancel
            x={110}
            y={375}
            width={860}
            height={145}
            frame={frame}
            cancelProgress={cancelProgress}
          />
          <text
            x={540}
            y={558}
            textAnchor="middle"
            fill={cancelProgress > 0.5 ? '#7DD3FC' : '#FDA4AF'}
            fontFamily={DEFAULT_FONT_FAMILY}
            fontSize={26}
            fontWeight={800}
          >
            {cancelProgress > 0.55
              ? 'موج معکوس ANC صدای مزاحم را خنثی کرد'
              : 'در حال تحلیل و حذف صدای مزاحم اطراف...'}
          </text>

          {/* برچسب‌های نویز بیرونی که به دیواره حباب ANC برخورد می‌کنند و عقب رانده می‌شوند */}
          {[
            { label: 'تلویزیون', angle: -150, color: '#F43F5E' },
            { label: 'صدای تلفن', angle: -30, color: '#F59E0B' },
            { label: 'بوق ماشین', angle: 155, color: '#FB7185' },
          ].map((srcItem, idx) => {
            const rad = (srcItem.angle * Math.PI) / 180;
            const pushBack = 320 + ancPop * 135 + Math.sin(frame * 0.22 + idx) * 14;
            const nx = bubbleCenterX + Math.cos(rad) * pushBack;
            const ny = bubbleCenterY + Math.sin(rad) * pushBack * 0.85;
            const fade = 1 - cancelProgress * 0.65;
            return (
              <g key={srcItem.label} transform={`translate(${nx.toFixed(1)}, ${ny.toFixed(1)})`} opacity={fade}>
                <rect
                  x={-72}
                  y={-24}
                  width={144}
                  height={48}
                  rx={16}
                  fill="rgba(30, 12, 24, 0.88)"
                  stroke={srcItem.color}
                  strokeWidth={2.5}
                />
                <text
                  x={0}
                  y={8}
                  textAnchor="middle"
                  fill="#FECDD3"
                  fontFamily={DEFAULT_FONT_FAMILY}
                  fontSize={22}
                  fontWeight={800}
                >
                  {srcItem.label}
                </text>
              </g>
            );
          })}

          {/* حباب سکوت ANC اطراف شخصیت اصلی */}
          {bubbleRadius > 10 ? (
            <g>
              <circle
                cx={bubbleCenterX}
                cy={bubbleCenterY}
                r={bubbleRadius}
                fill="url(#s4-bubble-fill)"
                stroke="#38BDF8"
                strokeWidth={4.5}
              />
              <circle
                cx={bubbleCenterX}
                cy={bubbleCenterY}
                r={bubbleRadius + 18}
                fill="none"
                stroke={withAlpha('#7DD3FC', 0.35)}
                strokeWidth={2.5}
                strokeDasharray="16 14"
                transform={`rotate(${(frame * 0.7).toFixed(1)}, ${bubbleCenterX}, ${bubbleCenterY})`}
              />
            </g>
          ) : null}

          {/* اکولایزر موسیقی آرام پشت شخصیت اصلی */}
          <g opacity={musicOpacity * 0.75} transform="translate(540, 1175)">
            {Array.from({ length: 15 }).map((_, i) => {
              const offset = (i - 7) * 32;
              const h = 24 + Math.abs(Math.sin(frame * 0.14 + i * 0.65)) * 110;
              return (
                <rect
                  key={i}
                  x={offset - 8}
                  y={-h / 2}
                  width={16}
                  height={h}
                  rx={8}
                  fill={i % 2 === 0 ? '#38BDF8' : '#FEF08A'}
                  opacity={0.38}
                />
              );
            })}
          </g>

          {/* نت‌های موسیقی شناور داخل حباب آرامش */}
          <MusicNotesStream
            cx={bubbleCenterX}
            cy={1180}
            frame={frame}
            opacity={musicOpacity}
            count={10}
          />

          {/* سایه و شخصیت اصلی در آرامش کامل */}
          <ellipse cx={540} cy={1485} rx={150} ry={22} fill="rgba(2, 6, 23, 0.55)" />
          <HumanCharacter
            x={540}
            y={1470}
            scale={1.85}
            facing="right"
            frame={frame}
            fps={fps}
            seed={404}
            pose={pose}
            expression={tFrame > 54 ? 'bliss' : 'happy'}
            lipSync={lipSync}
            faceOverrides={{ pupilX: 0, pupilY: -0.1 }}
            wearingEarbuds={tFrame >= 18}
            earbudColor="#38BDF8"
            rimLightColor="#38BDF8"
            rimLightIntensity={ancPop * 0.85}
            autoBlink
            appearance={HERO_APPEARANCE}
          />
        </svg>

        {/* ستاره‌های درخشان آرامش داخل حباب سکوت با @remotion/shapes */}
        {ancPop > 0.15 ? (
          <>
            <div
              style={{
                position: 'absolute',
                top: 865,
                left: 295,
                opacity: ancPop * (0.65 + Math.sin(frame * 0.18) * 0.3),
                transform: `rotate(${(frame * 1.4).toFixed(1)}deg)`,
                pointerEvents: 'none',
              }}
            >
              <ShapeStar points={4} innerRadius={8} outerRadius={20} fill="#FEF08A" />
            </div>
            <div
              style={{
                position: 'absolute',
                top: 905,
                left: 745,
                opacity: ancPop * (0.6 + Math.cos(frame * 0.16) * 0.3),
                transform: `rotate(${(-frame * 1.6).toFixed(1)}deg)`,
                pointerEvents: 'none',
              }}
            >
              <ShapeStar points={4} innerRadius={7} outerRadius={18} fill="#7DD3FC" />
            </div>
          </>
        ) : null}
      </CameraRig>

      {/* موج باز شدن سپر حذف نویز */}
      <LightShockwave
        triggerFrame={sFrame(42)}
        durationInFrames={28}
        color="#38BDF8"
        x={bubbleCenterX}
        y={bubbleCenterY}
        maxRadius={780}
      />

      {/* دسی‌بل‌متر زنده: از ۹۶ به ۲۴ با ANC ON */}
      <DecibelMeterHud
        db={dbValue}
        ancActive={cancelProgress > 0.45}
        top={160}
        right={72}
      />

      {/* برچسب وضعیت بالا سمت چپ */}
      <div
        style={{
          position: 'absolute',
          top: 170,
          left: 72,
          padding: '12px 24px',
          borderRadius: 18,
          backgroundColor: 'rgba(14, 165, 233, 0.22)',
          border: '2.5px solid #38BDF8',
          fontFamily: DEFAULT_FONT_FAMILY,
          fontSize: 28,
          fontWeight: 900,
          color: '#E0F2FE',
          direction: 'rtl',
        }}
      >
        حباب سکوت و موزیک
      </div>
    </AbsoluteFill>
  );
};
