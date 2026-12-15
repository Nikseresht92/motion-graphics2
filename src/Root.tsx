import React from 'react';
import { Composition } from 'remotion';
import { ArchivedLegacyReels } from './archive/LegacyReels';
import {
  PureCodeEngineShowcase,
  SHOWCASE_16X9_CONFIG,
  SHOWCASE_VIDEO_CONFIG,
} from './projects/engine-showcase';
import {
  R50I_VIDEO_CONFIG,
  ReelFiveMinutesR50iNC,
  calculateR50iMetadata,
} from './projects/reel-five-minutes-r50i';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* ریلز جدید: فقط پنج دقیقه...! — Anker Soundcore R50i NC */}
      <Composition
        id={R50I_VIDEO_CONFIG.id}
        component={ReelFiveMinutesR50iNC}
        durationInFrames={R50I_VIDEO_CONFIG.durationInFrames}
        fps={R50I_VIDEO_CONFIG.fps}
        width={R50I_VIDEO_CONFIG.width}
        height={R50I_VIDEO_CONFIG.height}
        calculateMetadata={calculateR50iMetadata}
      />

      {/* نمایشگر قابلیت‌های موتور ۱۰۰٪ کدمحور */}
      <Composition
        id={SHOWCASE_VIDEO_CONFIG.id}
        component={PureCodeEngineShowcase}
        durationInFrames={SHOWCASE_VIDEO_CONFIG.durationInFrames}
        fps={SHOWCASE_VIDEO_CONFIG.fps}
        width={SHOWCASE_VIDEO_CONFIG.width}
        height={SHOWCASE_VIDEO_CONFIG.height}
      />
      <Composition
        id={SHOWCASE_16X9_CONFIG.id}
        component={PureCodeEngineShowcase}
        durationInFrames={SHOWCASE_16X9_CONFIG.durationInFrames}
        fps={SHOWCASE_16X9_CONFIG.fps}
        width={SHOWCASE_16X9_CONFIG.width}
        height={SHOWCASE_16X9_CONFIG.height}
      />

      {/* آرشیو ریلزهای قبلی */}
      <ArchivedLegacyReels />
    </>
  );
};