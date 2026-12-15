import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import {
  CaptionOverlay,
  CinemaEngine,
  PaperGrainOverlay,
  SceneTransition,
  useResponsiveStage,
} from '../../engine';
import { Scene1WorldWalk } from './scenes/Scene1WorldWalk';
import { Scene2FaceAndRig } from './scenes/Scene2FaceAndRig';
import { Scene3Procedural3D } from './scenes/Scene3Procedural3D';
import { Scene4Finale } from './scenes/Scene4Finale';
import { Scene4ProductSlot } from './scenes/Scene4ProductSlot';
import {
  SHOWCASE_16X9_CONFIG,
  SHOWCASE_NARRATION,
  SHOWCASE_STORYBOARD,
  SHOWCASE_VIDEO_CONFIG,
} from './storyboard';

const ShowcaseInner: React.FC = () => {
  const frame = useCurrentFrame();
  const stage = useResponsiveStage();
  const { byId } = SHOWCASE_STORYBOARD;

  return (
    <AbsoluteFill style={{ backgroundColor: '#060A14', overflow: 'hidden' }}>
      <Sequence
        from={byId.worldWalk.from}
        durationInFrames={byId.worldWalk.durationInFrames}
        name={byId.worldWalk.label}
      >
        <Scene1WorldWalk />
      </Sequence>

      <Sequence
        from={byId.faceAndRig.from}
        durationInFrames={byId.faceAndRig.durationInFrames}
        name={byId.faceAndRig.label}
      >
        <Scene2FaceAndRig />
      </Sequence>

      <Sequence
        from={byId.procedural3D.from}
        durationInFrames={byId.procedural3D.durationInFrames}
        name={byId.procedural3D.label}
      >
        <Scene3Procedural3D />
      </Sequence>

      <Sequence
        from={byId.productSlot.from}
        durationInFrames={byId.productSlot.durationInFrames}
        name={byId.productSlot.label}
      >
        <Scene4ProductSlot />
      </Sequence>

      <Sequence
        from={byId.finale.from}
        durationInFrames={byId.finale.durationInFrames}
        name={byId.finale.label}
      >
        <Scene4Finale />
      </Sequence>

      {/* ترنزیشن‌های ۱۰۰٪ کدنویسی‌شده بین صحنه‌ها */}
      <SceneTransition
        frame={frame}
        cutFrame={byId.faceAndRig.from}
        durationInFrames={16}
        style="wipe-left"
        color="#0B1126"
        accentColor="#38BDF8"
      />
      <SceneTransition
        frame={frame}
        cutFrame={byId.procedural3D.from}
        durationInFrames={18}
        style="iris"
        color="#060A14"
        accentColor="#FBBF24"
        irisCenterX={stage.centerX}
        irisCenterY={stage.centerY}
      />
      <SceneTransition
        frame={frame}
        cutFrame={byId.productSlot.from}
        durationInFrames={16}
        style="wipe-up"
        color="#080D1A"
        accentColor="#38BDF8"
      />
      <SceneTransition
        frame={frame}
        cutFrame={byId.finale.from}
        durationInFrames={16}
        style="curtain"
        color="#0B1126"
        accentColor="#38BDF8"
      />

      {/* زیرنویس هوشمند فارسی با جداسازی خودکار کلمات انگلیسی و انیمیشن کلمه‌به‌کلمه */}
      <CaptionOverlay
        script={SHOWCASE_NARRATION}
        style="kurzgesagt"
        highlightColor="#FEF08A"
        wordByWord
      />

      {/* بافت ظریف کاغذ رویه‌ای (در حالت auto فقط هنگام رندر نهایی فعال می‌شود) */}
      <PaperGrainOverlay opacity={0.055} />
    </AbsoluteFill>
  );
};

/**
 * PureCodeEngineShowcase — کامپوزیشن نمایشی موتور موشن‌گرافیک ۱۰۰٪ کدمحور (v2.5)
 * قابل اجرا در هر دو فرمت عمودی 9:16 و افقی 16:9 بدون هیچ فایل تصویر.
 */
export const PureCodeEngineShowcase: React.FC = () => {
  return (
    <CinemaEngine
      theme="cosmicIndigo"
      quality="auto"
      safeZonePreset="instagram-reels"
      direction="rtl"
    >
      <ShowcaseInner />
    </CinemaEngine>
  );
};

export { SHOWCASE_16X9_CONFIG, SHOWCASE_VIDEO_CONFIG };
