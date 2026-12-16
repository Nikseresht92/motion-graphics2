import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  AdaptiveMotionBlur,
  ArtPresetBackdrop,
  BidiText,
  DEFAULT_FONT_FAMILY,
  HumanCharacter,
  LightShockwave,
  ProductCallout,
  ProductPackshot,
  ShapePolygon,
  VolumetricRays,
  createWavePose,
  rangeMap,
  springPreset,
  useSmartLipSync,
  withAlpha,
} from '../../../engine';
// اسلات مجاز عکس محصول واقعی:
// در AI Studio بدون عکس، ماکت استودیویی ایرباد نمایش داده می‌شود.
// روی لوکال کافیست عکس واقعی (png/webp/jpg) را در products/r50i-nc.png قرار دهید.
import r50iProductPhoto from '../products/r50i-nc.png';
import { MusicNotesStream } from '../props/StoryProps';
import {
  HERO_APPEARANCE,
  R50I_NARRATION,
  R50I_STORYBOARD,
} from '../storyboard';
import type { SceneAudioProps } from './Scene1HookFiveMin';

/**
 * صحنه ۵: معرفی محصول واقعی Anker Soundcore R50i NC
 * بخش اول (۰ تا ۶۶): ایجاد کنجکاوی «راستی، این رفیق روزهای شلوغ اسمش چیه؟»
 * بخش دوم (۶۶ تا ۱۹۲): رونمایی استودیویی با ProductPackshot، Calloutهای فنی و جمع‌بندی صمیمی.
 */
export const Scene5ProductReveal: React.FC<SceneAudioProps> = ({
  audioSrc,
  sceneStart,
  sceneDuration,
  script,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  const baseScene = R50I_STORYBOARD.byId.productReveal;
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
    seed: 505,
  });

  const teasePop = springPreset(frame, fps, sFrame(6), 'smooth');
  const teaseFade = 1 - rangeMap(tFrame, 58, 70, 0, 1);

  // لحظه رونمایی اسم برند و محصول
  const revealPop = springPreset(frame, fps, sFrame(66), 'pop');
  const heroWavePop = springPreset(frame, fps, sFrame(112), 'snappy');
  const wavePose = createWavePose(frame, { fps, seed: 505, speed: 0.34 });

  return (
    <AbsoluteFill>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: 'absolute', inset: 0 }}
      >
        <ArtPresetBackdrop
          preset="studioDark"
          width={width}
          height={height}
          showGrid
        />
        <MusicNotesStream
          cx={540}
          cy={1180}
          frame={frame}
          opacity={revealPop * 0.65}
          count={7}
        />
      </svg>

      {/* پرتوهای نور استودیویی پشت محصول */}
      <VolumetricRays
        originX={540}
        originY={460}
        color="#38BDF8"
        intensity={0.48 * revealPop + 0.16}
        rayCount={6}
      />

      {/* حالت پیش‌درآمد کنجکاوی (فریم ۰ تا ۶۶) */}
      {teaseFade > 0.02 ? (
        <div
          style={{
            position: 'absolute',
            top: 255,
            left: 72,
            right: 112,
            textAlign: 'center',
            direction: 'rtl',
            fontFamily: DEFAULT_FONT_FAMILY,
            opacity: teasePop * teaseFade,
            transform: `translate3d(0, ${((1 - teasePop) * 26).toFixed(1)}px, 0)`,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              fontSize: 56,
              fontWeight: 900,
              color: '#E2E8F0',
              textShadow: '0 6px 0 rgba(2, 6, 23, 0.9)',
            }}
          >
            این رفیق روزهای شلوغ...
          </div>
          <div
            style={{
              marginTop: 14,
              fontSize: 66,
              fontWeight: 900,
              color: '#FEF08A',
            }}
          >
            اسمش چیه؟
          </div>
        </div>
      ) : null}

      {/* هدر برند پس از رونمایی */}
      {tFrame >= 62 ? (
        <div
          style={{
            position: 'absolute',
            top: 225,
            left: 72,
            right: 112,
            textAlign: 'center',
            direction: 'rtl',
            fontFamily: DEFAULT_FONT_FAMILY,
            opacity: revealPop,
            transform: `scale(${(0.82 + revealPop * 0.18).toFixed(3)})`,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              display: 'inline-block',
              padding: '6px 22px',
              borderRadius: 14,
              backgroundColor: withAlpha('#38BDF8', 0.18),
              border: `2px solid ${withAlpha('#38BDF8', 0.65)}`,
              fontSize: 24,
              fontWeight: 800,
              color: '#7DD3FC',
              marginBottom: 14,
            }}
          >
            رفیق روزهای شلوغ
          </div>
          <div
            style={{
              fontSize: 62,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '-0.01em',
              textShadow: '0 8px 0 rgba(2, 6, 23, 0.92)',
              lineHeight: 1.15,
            }}
          >
            <BidiText text="Anker Soundcore" />
          </div>
          <div
            style={{
              marginTop: 8,
              fontSize: 74,
              fontWeight: 900,
              color: '#FBBF24',
              textShadow: '0 8px 0 rgba(2, 6, 23, 0.92)',
              lineHeight: 1.05,
            }}
          >
            <BidiText text="R50i NC" />
          </div>
        </div>
      ) : null}

      {/* حلقه چندضلعی چرخان و بک‌لایت استودیویی روشن پشت بدنه مشکی مات محصول */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: 140,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            position: 'absolute',
            width: 560,
            height: 560,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${withAlpha(
              '#E0F2FE',
              0.24 * revealPop + 0.08
            )} 0%, ${withAlpha(
              '#38BDF8',
              0.28 * revealPop + 0.1
            )} 38%, transparent 72%)`,
          }}
        />
        <div
          style={{
            opacity: revealPop * 0.34,
            transform: `rotate(${(frame * 0.45).toFixed(1)}deg)`,
          }}
        >
          <ShapePolygon
            points={6}
            radius={305}
            fill="none"
            stroke="#38BDF8"
            strokeWidth={3}
          />
        </div>
      </div>

      {/* استیج مرکزی عکس واقعی Anker Soundcore R50i NC + رونمایی از سایه‌روشن به نور کامل استودیویی */}
      <AdaptiveMotionBlur shutterAngle={135} samples={5}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            paddingTop: 140,
            filter:
              revealPop < 0.99
                ? `brightness(${(0.28 + revealPop * 0.78).toFixed(2)}) contrast(${(
                    1.18 -
                    revealPop * 0.12
                  ).toFixed(2)})`
                : 'brightness(1.06) contrast(1.06)',
          }}
        >
          <ProductPackshot
            src={r50iProductPhoto}
            label="Anker Soundcore R50i NC"
            slotHint="products/r50i-nc.png"
            mockupShape="earbuds"
            width={520}
            height={520}
            stageStyle="pedestal"
            accentColor="#38BDF8"
            secondaryAccent="#FBBF24"
            entryStyle="tilt-in"
            entryDelay={10}
            floatAmplitude={11}
            tilt3D
            specularSweep
            borderRadius={0}
            cutoutDropShadow
          >
            {tFrame >= 66 ? (
              <>
                <ProductCallout
                  anchorX={0.63}
                  anchorY={0.34}
                  labelX={0.82}
                  labelY={0.07}
                  title="حذف نویز ANC"
                  detail="آرامش وسط شلوغی"
                  accentColor="#38BDF8"
                  delay={sFrame(62)}
                  align="left"
                />
                <ProductCallout
                  anchorX={0.34}
                  anchorY={0.72}
                  labelX={0.18}
                  labelY={0.95}
                  title="کوچیک و خوش‌دست"
                  detail="رفیق روزهای شلوغ"
                  accentColor="#FBBF24"
                  delay={sFrame(74)}
                  align="right"
                />
              </>
            ) : null}
          </ProductPackshot>
        </div>
      </AdaptiveMotionBlur>

      {/* شخصیت اصلی خوشحال در گوشه پایین (بدون کارت متنی تکراری برای جلوگیری از تداخل با زیرنویس) */}
      {tFrame >= 110 ? (
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          <g
            opacity={heroWavePop}
            transform={`translate(${((1 - heroWavePop) * -110).toFixed(1)}, 0)`}
          >
            <HumanCharacter
              x={190}
              y={1530}
              scale={0.98}
              facing="right"
              frame={frame}
              fps={fps}
              seed={505}
              pose={wavePose}
              expression="excited"
              lipSync={lipSync}
              wearingEarbuds
              earbudColor="#38BDF8"
              rimLightColor="#FBBF24"
              rimLightIntensity={0.65}
              autoBlink
              appearance={HERO_APPEARANCE}
            />
          </g>
        </svg>
      ) : null}

      {/* موج نوری لحظه رونمایی محصول */}
      <LightShockwave
        triggerFrame={sFrame(66)}
        durationInFrames={26}
        color="#38BDF8"
        x={540}
        y={1040}
        maxRadius={820}
      />
    </AbsoluteFill>
  );
};
