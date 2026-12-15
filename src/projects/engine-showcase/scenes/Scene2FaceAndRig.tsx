import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  CameraRig,
  DEFAULT_FONT_FAMILY,
  HumanCharacter,
  ProceduralChartCard,
  ProceduralSvgPatterns,
  blendExpressions,
  blendHumanPose,
  clamp,
  createIdlePose,
  createPointPose,
  createThinkPose,
  rangeMap,
  sampleSvgPath,
  springPreset,
  useResponsiveStage,
  useSmartLipSync,
  type FaceExpression,
} from '../../../engine';
import { SHOWCASE_NARRATION, SHOWCASE_STORYBOARD } from '../storyboard';

const EXPRESSION_LABELS: Record<FaceExpression, string> = {
  neutral: 'حالت خنثی',
  curious: 'کنجکاو + تعقیب نگاه',
  surprised: 'متعجب',
  happy: 'شاد + لب‌خوانی هوشمند',
  excited: 'پرانرژی',
  focused: 'متمرکز',
  sad: 'ناراحت',
  angry: 'عصبانی',
  sleepy: 'خواب‌آلود',
  bliss: 'آرامش و لذت',
};

/**
 * صحنه ۲: کلوزآپ نمایش سیستم چهره (FaceRig)، پلک‌زدن خودکار، تعقیب نگاه (Eye Gaze)،
 * لب‌خوانی هوشمند (دوحالته: متن در AI Studio / صدا روی لوکال) و نمایش زنده مفاصل FK/IK.
 */
export const Scene2FaceAndRig: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const stage = useResponsiveStage();

  // فریم سراسری صحنه برای همگام‌سازی دقیق با SHOWCASE_NARRATION
  const sceneStart = SHOWCASE_STORYBOARD.byId.faceAndRig.from;
  const lipSync = useSmartLipSync({
    script: SHOWCASE_NARRATION,
    speaker: 'host',
    syncOffsetFrames: -sceneStart,
    seed: 14,
  });

  // مسیر منحنی حرکت گوی نورانی متناسب با حالت عمودی یا افقی
  const orbMotionPath = stage.isLandscape
    ? 'M 640 380 C 780 220, 1140 220, 1260 390 C 1320 510, 1100 620, 960 560 C 800 500, 580 510, 640 380'
    : 'M 240 820 C 340 620, 740 620, 840 810 C 900 940, 720 1090, 540 1020 C 360 950, 200 960, 240 820';

  const orbT = rangeMap(frame, 0, 120, 0, 1);
  const orb = sampleSvgPath(orbMotionPath, orbT);

  const charX = stage.isLandscape ? 880 : 520;
  const charY = stage.isLandscape ? 1140 : 1720;
  const charScale = stage.isLandscape ? 1.82 : 2.35;

  const headWorldX = charX;
  const headWorldY = charY - 340 * charScale;
  const lookX = clamp((orb.x - headWorldX) / 280, -1, 1);
  const lookY = clamp((orb.y - headWorldY) / 240, -1, 1);

  // چرخه تغییر نرم حالت‌های چهره
  let expressionState = blendExpressions('neutral', 'curious', rangeMap(frame, 0, 22, 0, 1));
  let activeLabel: FaceExpression = 'curious';

  if (frame >= 30 && frame < 62) {
    expressionState = blendExpressions('curious', 'surprised', rangeMap(frame, 30, 46, 0, 1));
    activeLabel = 'surprised';
  } else if (frame >= 62 && frame < 94) {
    expressionState = blendExpressions('surprised', 'happy', rangeMap(frame, 62, 76, 0, 1));
    activeLabel = 'happy';
  } else if (frame >= 94) {
    expressionState = blendExpressions('happy', 'excited', rangeMap(frame, 94, 108, 0, 1));
    activeLabel = 'excited';
  }

  const showRig = frame >= 52 && frame <= 102;

  // ترکیب ژست تفکر -> اشاره با IK -> ایستاده
  const idle = createIdlePose(frame, { fps, seed: 5 });
  const think = createThinkPose(frame, { fps, seed: 5 });
  const point = createPointPose(frame, { fps, seed: 5, elevationDeg: -72 });

  const thinkMix = rangeMap(frame, 4, 18, 0, 1, 'easeInOut') * (1 - rangeMap(frame, 30, 44, 0, 1, 'easeInOut'));
  const pointMix = rangeMap(frame, 42, 54, 0, 1, 'easeInOut') * (1 - rangeMap(frame, 96, 110, 0, 1, 'easeInOut'));
  const basePose = blendHumanPose(blendHumanPose(idle, think, thinkMix), point, pointMix);

  const ikLocalTarget =
    frame >= 48 && frame <= 96
      ? {
          x: clamp((orb.x - charX) / charScale, -110, 110),
          y: clamp((orb.y - (charY - 168 * charScale)) / charScale, -165, -20),
        }
      : undefined;

  const badgePop = springPreset(frame, fps, 6, 'snappy');

  return (
    <AbsoluteFill style={{ backgroundColor: '#0B1126' }}>
      <CameraRig
        keyframes={[
          { frame: 0, zoom: 1.0, panX: 0, panY: 0 },
          { frame: 60, zoom: 1.06, panX: 0, panY: -18, easing: 'cinematic' },
          { frame: 120, zoom: 1.01, panX: 0, panY: 0, easing: 'easeInOut' },
        ]}
        handheld={0.14}
        handheldSeed={7}
      >
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          <ProceduralSvgPatterns
            prefix="sc2"
            dotColor="#38BDF8"
            gridColor="rgba(56, 189, 248, 0.08)"
          />

          <rect x={0} y={0} width={width} height={height} fill="#0B1126" />
          <rect x={0} y={0} width={width} height={height} fill="url(#sc2-grid)" />

          <circle cx={charX} cy={height * 0.52} r={420} fill="#1E3A8A" opacity={0.28} />
          <circle cx={charX} cy={height * 0.52} r={280} fill="#38BDF8" opacity={0.14} />

          <path
            d={orbMotionPath}
            fill="none"
            stroke="#38BDF8"
            strokeWidth={3}
            strokeDasharray="10 12"
            opacity={0.32}
          />

          {/* کارت نمودار رویه‌ای در حالت افقی (یا گوشه بالا) */}
          {stage.isLandscape ? (
            <ProceduralChartCard
              x={1420}
              y={330}
              width={380}
              height={240}
              frame={frame}
              fps={fps}
              startFrame={18}
              title="دقت همگام‌سازی"
            />
          ) : null}

          <HumanCharacter
            x={charX}
            y={charY}
            scale={charScale}
            facing="right"
            frame={frame}
            fps={fps}
            seed={14}
            pose={{
              ...basePose,
              headTilt: basePose.headTilt + lookX * 9,
              frontHandIK: ikLocalTarget,
            }}
            expression={expressionState}
            faceOverrides={{ pupilX: lookX, pupilY: lookY }}
            lipSync={lipSync}
            autoBlink
            showRigDebug={showRig}
            showGroundShadow={false}
            appearance={{
              skinColor: '#FBC296',
              hairColor: '#1E1B4B',
              hairStyle: 'modern',
              shirtColor: '#2563EB',
              accentColor: '#FBBF24',
              pantsColor: '#1E293B',
              scarfColor: '#F97316',
              glasses: false,
            }}
          />

          {/* گوی نورانی رویه‌ای */}
          <g transform={`translate(${orb.x.toFixed(1)}, ${orb.y.toFixed(1)})`}>
            <circle cx={0} cy={0} r={42} fill="#38BDF8" opacity={0.18} />
            <circle cx={0} cy={0} r={24} fill="#38BDF8" opacity={0.42} />
            <circle cx={0} cy={0} r={13} fill="#FEF08A" />
          </g>
        </svg>
      </CameraRig>

      {/* تیتر و برچسب حالت زنده */}
      <div
        style={{
          position: 'absolute',
          top: stage.isLandscape ? 64 : 255,
          left: stage.safeRect.left,
          right: stage.safeRect.right,
          textAlign: 'center',
          direction: 'rtl',
          fontFamily: DEFAULT_FONT_FAMILY,
          opacity: badgePop,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            fontSize: stage.isLandscape ? 52 : 58,
            fontWeight: 900,
            color: '#FFFFFF',
            textShadow: '0 6px 0 rgba(2, 6, 23, 0.9)',
          }}
        >
          ریگ اسکلت + لب‌خوانی هوشمند
        </div>
        <div
          style={{
            marginTop: 16,
            display: 'inline-block',
            padding: '10px 28px',
            borderRadius: 14,
            backgroundColor: showRig ? 'rgba(34, 211, 238, 0.22)' : 'rgba(30, 41, 59, 0.85)',
            border: `2px solid ${showRig ? '#22D3EE' : '#38BDF8'}`,
            color: '#F8FAFC',
            fontSize: stage.isLandscape ? 26 : 30,
            fontWeight: 800,
          }}
        >
          {showRig
            ? `نمایش مفاصل FK/IK — ${EXPRESSION_LABELS[activeLabel]}`
            : EXPRESSION_LABELS[activeLabel]}
        </div>
      </div>
    </AbsoluteFill>
  );
};
