import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  CameraRig,
  DEFAULT_FONT_FAMILY,
  HumanCharacter,
  ProceduralAnimal,
  ProceduralBird,
  ProceduralDeskSetup,
  ProceduralHills,
  ProceduralSky,
  blendHumanPose,
  createAnimalIdlePose,
  createJumpPose,
  createWavePose,
  drawSvgPath,
  rangeMap,
  springPreset,
  useResponsiveStage,
  useSmartLipSync,
} from '../../../engine';
import { SHOWCASE_NARRATION, SHOWCASE_STORYBOARD } from '../storyboard';

/**
 * صحنه ۴: جمع‌بندی با آسمان شب، میز استودیویی رویه‌ای، پرش شاد کاراکتر،
 * پرنده نشسته، رسم زنده مسیر SVG با @remotion/paths و پشتیبانی از 9:16 و 16:9.
 */
export const Scene4Finale: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const stage = useResponsiveStage();

  const sceneStart = SHOWCASE_STORYBOARD.byId.finale.from;
  const lipSync = useSmartLipSync({
    script: SHOWCASE_NARRATION,
    speaker: 'host',
    syncOffsetFrames: -sceneStart,
    seed: 21,
  });

  const groundY = stage.isLandscape ? height * 0.8 : 1480;
  const cx = width / 2;
  const emblemY = stage.isLandscape ? 225 : 560;

  const emblemPath = `M ${cx} ${emblemY - 76} L ${cx + 76} ${emblemY} L ${cx} ${emblemY + 76} L ${cx - 76} ${emblemY} Z M ${cx} ${emblemY - 48} L ${cx + 48} ${emblemY} L ${cx} ${emblemY + 48} L ${cx - 48} ${emblemY} Z`;

  const jumpP = rangeMap(frame, 4, 44, 0, 1);
  const jumpToWaveT = rangeMap(frame, 42, 54, 0, 1, 'easeInOut');
  const humanPose = blendHumanPose(
    createJumpPose(jumpP),
    createWavePose(frame, { fps, seed: 21, speed: 0.34 }),
    jumpToWaveT
  );

  const foxPose = createAnimalIdlePose(frame, { fps, seed: 18 });

  const drawP = rangeMap(frame, 6, 42, 0, 1, 'cinematic');
  const strokeDash = drawSvgPath(emblemPath, drawP);

  const titlePop = springPreset(frame, fps, 16, 'cinematic');
  const subPop = springPreset(frame, fps, 28, 'smooth');

  return (
    <AbsoluteFill>
      <CameraRig
        zoomFrom={1.05}
        zoomTo={1.0}
        panYFrom={14}
        panYTo={0}
        durationInFrames={85}
        handheld={0.14}
        handheldSeed={11}
      >
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          <ProceduralSky
            width={width}
            height={height}
            frame={frame}
            mood="twilight"
            orbX={cx}
            orbY={emblemY}
            orbRadius={stage.isLandscape ? 62 : 74}
            starCount={46}
            cloudCount={4}
          />

          <ProceduralHills
            width={width}
            height={height}
            groundY={groundY}
            farColor="#1E1B4B"
            midColor="#15173B"
            groundColor="#090D1A"
            pathColor="#172036"
          />

          {/* میز استودیویی کدنویسی‌شده در پس‌زمینه سمت چپ (در 16:9 کنار کاراکتر) */}
          {stage.isLandscape ? (
            <ProceduralDeskSetup
              x={360}
              y={groundY + 12}
              scale={0.9}
              frame={frame}
            />
          ) : null}

          {/* نماد هندسی رسم‌شونده با @remotion/paths */}
          <path
            d={emblemPath}
            fill="none"
            stroke="#38BDF8"
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={strokeDash.strokeDasharray}
            strokeDashoffset={strokeDash.strokeDashoffset}
          />
          <circle cx={cx} cy={emblemY} r={12 * drawP} fill="#FEF08A" opacity={drawP} />

          {/* کاراکتر انسان با پرش فیزیکی و لب‌خوانی هوشمند */}
          <HumanCharacter
            x={stage.isLandscape ? width * 0.44 : 420}
            y={groundY + 24}
            scale={stage.isLandscape ? 1.08 : 1.32}
            facing="right"
            frame={frame}
            fps={fps}
            seed={21}
            pose={humanPose}
            expression="excited"
            lipSync={lipSync}
            autoBlink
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
            x={stage.isLandscape ? width * 0.62 : 690}
            y={groundY + 32}
            scale={stage.isLandscape ? 0.98 : 1.16}
            facing="left"
            species="fox"
            frame={frame}
            fps={fps}
            seed={18}
            pose={foxPose}
            mood="happy"
            lookX={0.35}
            lookY={-0.25}
          />

          {/* پرنده نشسته روی تپه کناری */}
          <ProceduralBird
            x={stage.isLandscape ? width * 0.74 : 835}
            y={groundY - 26}
            scale={0.86}
            facing="left"
            species="parrot"
            mode="perched"
            frame={frame}
            fps={fps}
            seed={31}
          />
        </svg>
      </CameraRig>

      {/* عنوان پایانی فارسی */}
      <div
        style={{
          position: 'absolute',
          top: stage.isLandscape ? 320 : 685,
          left: stage.safeRect.left,
          right: stage.safeRect.right,
          textAlign: 'center',
          direction: 'rtl',
          fontFamily: DEFAULT_FONT_FAMILY,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            fontSize: stage.isLandscape ? 56 : 64,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1.28,
            textShadow: '0 6px 0 rgba(2, 6, 23, 0.92)',
            opacity: titlePop,
            transform: `translate3d(0, ${((1 - titlePop) * 30).toFixed(1)}px, 0)`,
          }}
        >
          موتور موشن‌گرافیک{' '}
          <span style={{ color: '#38BDF8' }}>۱۰۰٪ کدمحور</span>
        </div>
        <div
          style={{
            marginTop: 18,
            fontSize: stage.isLandscape ? 26 : 30,
            fontWeight: 700,
            color: '#E2E8F0',
            opacity: subPop,
            transform: `translate3d(0, ${((1 - subPop) * 18).toFixed(1)}px, 0)`,
          }}
        >
          متن نریشن در AI Studio + رندر نهایی با صوت روی سیستم شما
        </div>
      </div>
    </AbsoluteFill>
  );
};
