import React, { useCallback } from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  CameraRig,
  DEFAULT_FONT_FAMILY,
  DeterministicCanvas2D,
  HumanCharacter,
  ProceduralAnimal,
  ProceduralBird,
  ProceduralCitySkyline,
  ProceduralHills,
  ProceduralLampPost,
  ProceduralSky,
  ProceduralTree,
  blendExpressions,
  blendHumanPose,
  blendQuadrupedPose,
  createAnimalIdlePose,
  createAnimalWalkPose,
  createIdlePose,
  createWalkPose,
  createWavePose,
  organicDrift2D,
  rangeMap,
  seededRange,
  springPreset,
  useResponsiveStage,
  useSmartLipSync,
  type Canvas2DFrameContext,
} from '../../../engine';
import { SHOWCASE_NARRATION } from '../storyboard';

const FIREFLY_COUNT = 26;

/**
 * صحنه ۱: محیط ۱۰۰٪ کدنویسی‌شده (آسمان، خط آسمان شهر، تپه پارالاکس، درختان با باد،
 * چراغ خیابان، پرنده در حال پرواز، کرم‌شب‌تاب Canvas 2D) همراه با کاراکتر انسان با لب‌خوانی هوشمند و روباه همراه.
 */
export const Scene1WorldWalk: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const stage = useResponsiveStage();

  // لب‌خوانی هوشمند دوحالته: در AI Studio از متن فارسی، روی لوکال با فایل صوتی از موج صدا
  const lipSync = useSmartLipSync({
    script: SHOWCASE_NARRATION,
    speaker: 'host',
    seed: 3,
  });

  const groundY = stage.isLandscape ? height * 0.78 : 1455;
  const charScale = stage.isLandscape ? 1.12 : 1.36;
  const parallaxX = rangeMap(frame, 0, 145, 70, -70, 'cinematic');

  // حرکت کاراکتر انسان از چپ به مرکز صحنه (فریم 0 تا 74)
  const walkProgress = rangeMap(frame, 0, 74, 0, 1, 'easeOut');
  const humanX = rangeMap(
    walkProgress,
    0,
    1,
    width * 0.14,
    stage.isLandscape ? width * 0.44 : 490
  );

  // انتقال نرم بین ژست راه‌رفتن -> ایستادن -> دست تکان دادن
  const walkToIdleT = rangeMap(frame, 64, 78, 0, 1, 'easeInOut');
  const idleToWaveT = rangeMap(frame, 82, 96, 0, 1, 'easeInOut');
  const waveToIdleT = rangeMap(frame, 128, 140, 0, 1, 'easeInOut');

  const walkPose = createWalkPose(frame, { fps, stepsPerSecond: 1.9, stride: 1 });
  const idlePose = createIdlePose(frame, { fps, seed: 3 });
  const wavePose = createWavePose(frame, { fps, seed: 3, speed: 0.36 });

  const afterWalk = blendHumanPose(walkPose, idlePose, walkToIdleT);
  const wavingMix = blendHumanPose(afterWalk, wavePose, idleToWaveT);
  const humanPose = blendHumanPose(wavingMix, idlePose, waveToIdleT);

  // تغییر نرم حالت چهره
  const faceState =
    frame < 78
      ? blendExpressions('curious', 'happy', rangeMap(frame, 55, 78, 0, 1))
      : blendExpressions('happy', 'excited', rangeMap(frame, 84, 102, 0, 1));

  // جهت نگاه چشم
  const pupilX =
    frame < 74
      ? 0.45
      : frame < 118
        ? rangeMap(frame, 74, 86, 0.45, 0.05)
        : rangeMap(frame, 118, 130, 0.05, 0.55);
  const pupilY = frame > 118 ? rangeMap(frame, 118, 130, 0, 0.45) : -0.05;

  // حرکت روباه همراه
  const foxWalkT = rangeMap(frame, 8, 86, 0, 1, 'easeOut');
  const foxX = rangeMap(
    foxWalkT,
    0,
    1,
    width * 0.25,
    stage.isLandscape ? width * 0.62 : 740
  );
  const foxStopMix = rangeMap(frame, 74, 88, 0, 1, 'easeInOut');
  const foxPose = blendQuadrupedPose(
    createAnimalWalkPose(frame, { fps, speed: 2.5, stride: 1, seed: 9 }),
    createAnimalIdlePose(frame, { fps, seed: 9 }),
    foxStopMix
  );
  const foxFacing = frame >= 92 ? 'left' : 'right';

  // پرواز پرنده رویه‌ای از راست به چپ در آسمان
  const birdX = rangeMap(frame, 0, 145, width + 110, -120);
  const birdY = (stage.isLandscape ? 235 : 535) + Math.sin(frame * 0.06) * 34;

  // کرم‌های شب‌تاب Canvas 2D
  const drawFireflies = useCallback(
    (ctx: CanvasRenderingContext2D, info: Canvas2DFrameContext) => {
      const count = info.quality === 'preview' ? 16 : FIREFLY_COUNT;
      const minY = stage.isLandscape ? info.height * 0.35 : 720;
      for (let i = 0; i < count; i++) {
        const bx = seededRange(i * 19.7 + 1, 60, info.width - 60);
        const by = seededRange(i * 31.3 + 2, minY, groundY + 90);
        const drift = organicDrift2D(info.frame, `ff-${i}`, 46, 32, 0.015);
        const x = bx + drift.x + parallaxX * 0.65;
        const y = by + drift.y;
        const pulse = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(info.frame * 0.09 + i * 1.7));
        const r = seededRange(i * 43.1 + 5, 2.2, 5.2);

        const grad = ctx.createRadialGradient(x, y, 0, x, y, r * 4.5);
        grad.addColorStop(0, `rgba(254, 240, 138, ${(0.85 * pulse).toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(251, 146, 60, ${(0.32 * pulse).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(251, 146, 60, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, r * 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    },
    [parallaxX, groundY, stage.isLandscape]
  );

  const titlePop = springPreset(frame, fps, 10, 'cinematic');

  return (
    <AbsoluteFill>
      <CameraRig
        keyframes={[
          { frame: 0, zoom: 1.04, panX: -18, panY: 8 },
          { frame: 75, zoom: 1.0, panX: 0, panY: 0, easing: 'cinematic' },
          { frame: 145, zoom: 1.07, panX: 14, panY: -18, easing: 'easeInOut' },
        ]}
        handheld={0.18}
        handheldSeed={2}
      >
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          <ProceduralSky
            width={width}
            height={height}
            frame={frame}
            mood="sunset"
            orbX={width * 0.56}
            orbY={stage.isLandscape ? height * 0.34 : 620}
            orbRadius={stage.isLandscape ? 78 : 92}
            parallaxX={parallaxX}
          />

          {/* خط آسمان شهر رویه‌ای در پس‌زمینه دور */}
          <ProceduralCitySkyline
            width={width}
            groundY={groundY - 40}
            frame={frame}
            parallaxX={parallaxX}
            buildingColor="#2E1D5B"
            windowColor="#FEF08A"
            buildingCount={stage.isLandscape ? 20 : 12}
          />

          <ProceduralHills
            width={width}
            height={height}
            groundY={groundY}
            parallaxX={parallaxX}
            farColor="#3B2563"
            midColor="#24194A"
            groundColor="#111827"
            pathColor="#1E293B"
          />

          {/* پرنده ریگ‌شده در حال پرواز با بال‌های دومفصلی */}
          <ProceduralBird
            x={birdX}
            y={birdY}
            scale={stage.isLandscape ? 0.95 : 1.08}
            facing="left"
            species="songbird"
            mode="flying"
            frame={frame}
            fps={fps}
            seed={13}
          />

          {/* درختان پارالاکس پس‌زمینه */}
          <g transform={`translate(${(parallaxX * 0.65).toFixed(1)}, 0)`}>
            <ProceduralTree
              x={width * 0.15}
              y={groundY - 12}
              scale={stage.isLandscape ? 1.0 : 1.15}
              frame={frame}
              seed={1}
              foliageColor="#0F766E"
            />
            <ProceduralTree
              x={width * 0.85}
              y={groundY - 16}
              scale={stage.isLandscape ? 1.08 : 1.28}
              frame={frame}
              seed={2}
              foliageColor="#115E59"
            />
          </g>

          {/* چراغ خیابان وکتور */}
          <ProceduralLampPost
            x={width * 0.75}
            y={groundY - 6}
            scale={stage.isLandscape ? 0.92 : 1.08}
            frame={frame}
          />

          {/* کاراکتر انسان با لب‌خوانی هوشمند متصل به اسکریپت/صدا */}
          <HumanCharacter
            x={humanX}
            y={groundY + 24}
            scale={charScale}
            facing="right"
            frame={frame}
            fps={fps}
            seed={3}
            pose={humanPose}
            expression={faceState}
            faceOverrides={{ pupilX, pupilY }}
            lipSync={lipSync}
            appearance={{
              skinColor: '#FBC296',
              hairColor: '#1E1B4B',
              hairStyle: 'modern',
              shirtColor: '#2563EB',
              accentColor: '#FBBF24',
              pantsColor: '#1E293B',
              shoeColor: '#F8FAFC',
              scarfColor: '#F97316',
            }}
          />

          {/* روباه همراه */}
          <ProceduralAnimal
            x={foxX}
            y={groundY + 34}
            scale={stage.isLandscape ? 1.0 : 1.18}
            facing={foxFacing}
            species="fox"
            frame={frame}
            fps={fps}
            seed={9}
            pose={foxPose}
            mood={frame > 92 ? 'happy' : 'curious'}
            lookX={foxFacing === 'left' ? 0.35 : 0.25}
            lookY={foxFacing === 'left' ? -0.35 : -0.1}
          />
        </svg>

        <DeterministicCanvas2D onDraw={drawFireflies} />
      </CameraRig>

      {/* تیتر فارسی واکنش‌گرا در ناحیه امن */}
      <div
        style={{
          position: 'absolute',
          top: stage.isLandscape ? 64 : 255,
          left: stage.safeRect.left,
          right: stage.safeRect.right,
          textAlign: 'center',
          direction: 'rtl',
          fontFamily: DEFAULT_FONT_FAMILY,
          opacity: titlePop,
          transform: `translate3d(0, ${((1 - titlePop) * 30).toFixed(1)}px, 0)`,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            fontSize: stage.isLandscape ? 58 : 64,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1.25,
            textShadow: '0 6px 0 rgba(15, 23, 42, 0.85)',
          }}
        >
          انیمیشن ۱۰۰٪ با کد
        </div>
        <div
          style={{
            marginTop: 12,
            fontSize: stage.isLandscape ? 28 : 32,
            fontWeight: 700,
            color: '#FEF08A',
            textShadow: '0 4px 0 rgba(15, 23, 42, 0.8)',
          }}
        >
          انسان، حیوان، پرنده و شهر رویه‌ای — بدون حتی یک تصویر
        </div>
      </div>
    </AbsoluteFill>
  );
};
