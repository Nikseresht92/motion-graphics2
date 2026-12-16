import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  CameraRig,
  DEFAULT_FONT_FAMILY,
  HumanCharacter,
  blendHumanPose,
  createIdlePose,
  createSurprisedPose,
  createThinkPose,
  rangeMap,
  springPreset,
  useSmartLipSync,
  withAlpha,
  type NarrationScript,
} from '../../../engine';
import { WallCountdownClock } from '../props/StoryProps';
import {
  HERO_APPEARANCE,
  R50I_NARRATION,
  R50I_STORYBOARD,
} from '../storyboard';

export interface SceneAudioProps {
  audioSrc?: string;
  /** فریم شروع واقعی این صحنه بعد از مقیاس‌دهی خودکار با طول voiceover */
  sceneStart?: number;
  /** طول واقعی این صحنه بعد از مقیاس‌دهی خودکار با طول voiceover */
  sceneDuration?: number;
  /** اسکریپت مقیاس‌یافته نریشن */
  script?: NarrationScript;
}

/**
 * صحنه ۱: «فقط پنج دقیقه...! پنج دقیقه می‌خوام هیچ‌کس باهام کار نداشته باشه!»
 * فضای گرم خانه، ساعت ۵ دقیقه‌ای تپنده، شخصیت اصلی با لیوان قهوه که از خستگی به کلافگی می‌رسد.
 */
export const Scene1HookFiveMin: React.FC<SceneAudioProps> = ({
  audioSrc,
  sceneStart,
  sceneDuration,
  script,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  const baseScene = R50I_STORYBOARD.byId.fiveMinutesHook;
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
    seed: 101,
  });

  // تنش از جمله دوم («هیچ‌کس باهام کار نداشته باشه!») بالا می‌رود
  const stress = rangeMap(tFrame, 52, 92, 0, 1, 'cinematic');
  const titlePop = springPreset(frame, fps, sFrame(6), 'pop');
  const lampSwing = Math.sin(frame * 0.05) * 4.5;

  const baseIdle = createIdlePose(frame, { fps, seed: 101 });
  const tiredThink = createThinkPose(frame, { fps, seed: 101 });
  const stressedPose = createSurprisedPose(frame, { fps, seed: 101 });

  const pose =
    tFrame < 56
      ? blendHumanPose(baseIdle, tiredThink, rangeMap(tFrame, 18, 48, 0.25, 0.7))
      : blendHumanPose(tiredThink, stressedPose, rangeMap(tFrame, 56, 82, 0, 0.85, 'dramatic'));

  const heroExpression = tFrame < 58 ? 'sad' : 'angry';
  const stressShake = stress > 0.4 ? Math.sin(frame * 1.8) * stress * 3.5 : 0;

  return (
    <AbsoluteFill>
      <CameraRig
        zoomFrom={1.0}
        zoomTo={1.1}
        panYFrom={0}
        panYTo={-26}
        durationInFrames={activeDuration}
        handheld={0.18 + stress * 0.25}
        handheldSeed={7}
        impacts={[{ frame: sFrame(66), intensity: 0.48 }]}
      >
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          <defs>
            <linearGradient id="s1-wall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#141B34" />
              <stop offset="68%" stopColor="#1E2949" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
            <radialGradient id="s1-lamp-cone" cx="50%" cy="0%" r="100%">
              <stop offset="0%" stopColor={withAlpha('#FEF08A', 0.34)} />
              <stop offset="60%" stopColor={withAlpha('#F59E0B', 0.09)} />
              <stop offset="100%" stopColor={withAlpha('#F59E0B', 0)} />
            </radialGradient>
          </defs>

          {/* دیوار اتاق نشیمن */}
          <rect x={0} y={0} width={width} height={height} fill="url(#s1-wall)" />

          {/* خط دیوارکوب پایین و کف چوبی */}
          <rect x={0} y={1340} width={width} height={18} fill="#334155" />
          <rect x={0} y={1358} width={width} height={height - 1358} fill="#0F172A" />

          {/* چراغ آویز گرم سقف با تاب ملایم */}
          <g transform={`translate(250, 0) rotate(${lampSwing.toFixed(2)})`}>
            <line x1={0} y1={0} x2={0} y2={420} stroke="#64748B" strokeWidth={5} />
            <polygon points="-24,420 24,420 110,820 -110,820" fill="url(#s1-lamp-cone)" />
            <path d="M -56 420 Q 0 364 56 420 Z" fill="#F59E0B" stroke="#FEF08A" strokeWidth={3} />
            <circle cx={0} cy={422} r={14} fill="#FEF08A" />
          </g>

          {/* قاب عکس دیواری مینیمال */}
          <g transform="translate(150, 620)">
            <rect x={0} y={0} width={150} height={190} rx={12} fill="#0F172A" stroke="#475569" strokeWidth={6} />
            <circle cx={75} cy={72} r={28} fill="#F59E0B" opacity={0.8} />
            <path d="M 14 172 L 62 104 L 104 148 L 122 128 L 136 172 Z" fill="#38BDF8" opacity={0.6} />
          </g>

          {/* ساعت دیواری ۵ دقیقه‌ای */}
          <WallCountdownClock cx={805} cy={650} radius={96} frame={frame} stress={stress} />

          {/* مبل راحتی پس‌زمینه */}
          <g transform="translate(540, 1295)">
            <rect x={-360} y={-110} width={720} height={150} rx={42} fill="#1E293B" stroke="#334155" strokeWidth={4} />
            <rect x={-385} y={-40} width={68} height={120} rx={26} fill="#334155" />
            <rect x={317} y={-40} width={68} height={120} rx={26} fill="#334155" />
            <rect x={-330} y={24} width={660} height={68} rx={22} fill="#27354F" />
          </g>

          {/* سایه زیر پای کاراکتر */}
          <ellipse cx={540} cy={1465} rx={155} ry={24} fill="rgba(2, 6, 23, 0.55)" />

          {/* شخصیت اصلی با لب‌خوانی هوشمند و تغییر حالت از خستگی به کلافگی */}
          <HumanCharacter
            x={540 + stressShake}
            y={1450}
            scale={1.82}
            facing="right"
            frame={frame}
            fps={fps}
            seed={101}
            pose={pose}
            expression={heroExpression}
            lipSync={lipSync}
            faceOverrides={{
              pupilX: tFrame < 58 ? -0.2 : 0.25,
              pupilY: tFrame < 58 ? 0.15 : -0.15,
            }}
            heldProp={tFrame < 62 ? 'coffee' : 'none'}
            autoBlink
            appearance={HERO_APPEARANCE}
          />

          {/* خطوط تنش و کلافگی اطراف سر کاراکتر در جمله دوم */}
          {stress > 0.25 ? (
            <g opacity={stress} transform={`translate(${(540 + stressShake).toFixed(1)}, 965)`}>
              {[
                { x: -125, y: -25, rot: -28 },
                { x: 122, y: -32, rot: 25 },
                { x: 0, y: -96, rot: 0 },
              ].map((m, idx) => (
                <g
                  key={idx}
                  transform={`translate(${m.x}, ${m.y}) rotate(${m.rot}) scale(${(
                    0.9 +
                    Math.sin(frame * 0.45 + idx) * 0.15
                  ).toFixed(2)})`}
                >
                  <path
                    d="M -18 -6 L 0 -24 L 18 -6 M -10 12 L 0 0 L 10 12"
                    fill="none"
                    stroke="#F43F5E"
                    strokeWidth={6}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              ))}
            </g>
          ) : null}
        </svg>
      </CameraRig>

      {/* تیتر گرافیکی کوتاه و غیرتکراری بالای صحنه */}
      <div
        style={{
          position: 'absolute',
          top: 245,
          left: 72,
          right: 112,
          textAlign: 'center',
          direction: 'rtl',
          fontFamily: DEFAULT_FONT_FAMILY,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            fontSize: 82,
            fontWeight: 900,
            color: '#FFFFFF',
            textShadow: '0 8px 0 rgba(2, 6, 23, 0.9)',
            opacity: titlePop,
            transform: `scale(${(0.8 + titlePop * 0.2).toFixed(3)})`,
          }}
        >
          فقط <span style={{ color: '#FBBF24' }}>۵ دقیقه</span>!
        </div>
      </div>
    </AbsoluteFill>
  );
};
