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
import {
  ReelEarbudTipFit,
  TIP_FIT_VIDEO_CONFIG,
} from './projects/reel-earbud-tip-fit';
import {
  MASCOT_SHOWCASE_CONFIG,
  MascotShowcase,
} from './projects/mascot-showcase';
import {
  ReelVoiceMessage,
  VOICE_MSG_VIDEO_CONFIG,
} from './projects/reel-voice-message';
import {
  ReelChargerSpark,
  SPARK_VIDEO_CONFIG,
} from './projects/reel-charger-spark';
import {
  ReelChargerSparkV2,
  SPARK_VIDEO_CONFIG as SPARK_V2_VIDEO_CONFIG,
} from './projects/reel-charger-spark-v2';
import {
  ReelChargerSparkV3,
  SPARK_VIDEO_CONFIG as SPARK_V3_VIDEO_CONFIG,
} from './projects/reel-charger-spark-v3';
import {
  G9_VIDEO_CONFIG,
  ReelGrammar9L1Part1,
} from './projects/reel-grammar9-l1-part1';
import {
  G9P2_VIDEO_CONFIG,
  ReelGrammar9L1Part2,
} from './projects/reel-grammar9-l1-part2';
import {
  G9P3_VIDEO_CONFIG,
  ReelGrammar9L1Part3,
} from './projects/reel-grammar9-l1-part3';
import {
  G9P3_VIDEO_CONFIG as G9P3_V2_VIDEO_CONFIG,
  ReelGrammar9L1Part3V2,
} from './projects/reel-grammar9-l1-part3-v2';
import {
  G9P4_VIDEO_CONFIG,
  ReelGrammar9L1Part4,
} from './projects/reel-grammar9-l1-part4';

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

      {/* ریل آموزشی: سایز سری سیلیکونی ایرباد و بیس */}
      <Composition
        id={TIP_FIT_VIDEO_CONFIG.id}
        component={ReelEarbudTipFit}
        durationInFrames={TIP_FIT_VIDEO_CONFIG.durationInFrames}
        fps={TIP_FIT_VIDEO_CONFIG.fps}
        width={TIP_FIT_VIDEO_CONFIG.width}
        height={TIP_FIT_VIDEO_CONFIG.height}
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

      {/* نمایشگر مسکات ثابت کانال */}
      <Composition
        id={MASCOT_SHOWCASE_CONFIG.id}
        component={MascotShowcase}
        durationInFrames={MASCOT_SHOWCASE_CONFIG.durationInFrames}
        fps={MASCOT_SHOWCASE_CONFIG.fps}
        width={MASCOT_SHOWCASE_CONFIG.width}
        height={MASCOT_SHOWCASE_CONFIG.height}
      />

      {/* ریل آموزشی: چرا صدای خودمان در ویس غریبه است؟ */}
      <Composition
        id={VOICE_MSG_VIDEO_CONFIG.id}
        component={ReelVoiceMessage}
        durationInFrames={VOICE_MSG_VIDEO_CONFIG.durationInFrames}
        fps={VOICE_MSG_VIDEO_CONFIG.fps}
        width={VOICE_MSG_VIDEO_CONFIG.width}
        height={VOICE_MSG_VIDEO_CONFIG.height}
      />

      {/* ریل آموزشی: چرا شارژر جرقه می‌زند؟ */}
      <Composition
        id={SPARK_VIDEO_CONFIG.id}
        component={ReelChargerSpark}
        durationInFrames={SPARK_VIDEO_CONFIG.durationInFrames}
        fps={SPARK_VIDEO_CONFIG.fps}
        width={SPARK_VIDEO_CONFIG.width}
        height={SPARK_VIDEO_CONFIG.height}
      />

      {/* ریل آموزشی نسخه ۲: چرا شارژر جرقه می‌زند؟ — دایورامای ایزومتریک */}
      <Composition
        id={SPARK_V2_VIDEO_CONFIG.id}
        component={ReelChargerSparkV2}
        durationInFrames={SPARK_V2_VIDEO_CONFIG.durationInFrames}
        fps={SPARK_V2_VIDEO_CONFIG.fps}
        width={SPARK_V2_VIDEO_CONFIG.width}
        height={SPARK_V2_VIDEO_CONFIG.height}
      />

      {/* ریل آموزشی نسخه ۳: چرا شارژر جرقه می‌زند؟ — سبک تخت وکتوری */}
      <Composition
        id={SPARK_V3_VIDEO_CONFIG.id}
        component={ReelChargerSparkV3}
        durationInFrames={SPARK_V3_VIDEO_CONFIG.durationInFrames}
        fps={SPARK_V3_VIDEO_CONFIG.fps}
        width={SPARK_V3_VIDEO_CONFIG.width}
        height={SPARK_V3_VIDEO_CONFIG.height}
      />

      {/* ریل گرامر نهم درس ۱ قسمت ۱: ضمیرها و am/is/are */}
      <Composition
        id={G9_VIDEO_CONFIG.id}
        component={ReelGrammar9L1Part1}
        durationInFrames={G9_VIDEO_CONFIG.durationInFrames}
        fps={G9_VIDEO_CONFIG.fps}
        width={G9_VIDEO_CONFIG.width}
        height={G9_VIDEO_CONFIG.height}
      />

      {/* ریل گرامر نهم درس ۱ قسمت ۲: شکل کوتاه و منفی */}
      <Composition
        id={G9P2_VIDEO_CONFIG.id}
        component={ReelGrammar9L1Part2}
        durationInFrames={G9P2_VIDEO_CONFIG.durationInFrames}
        fps={G9P2_VIDEO_CONFIG.fps}
        width={G9P2_VIDEO_CONFIG.width}
        height={G9P2_VIDEO_CONFIG.height}
      />

      {/* ریل گرامر نهم درس ۱ قسمت ۳: منفی کردن */}
      <Composition
        id={G9P3_VIDEO_CONFIG.id}
        component={ReelGrammar9L1Part3}
        durationInFrames={G9P3_VIDEO_CONFIG.durationInFrames}
        fps={G9P3_VIDEO_CONFIG.fps}
        width={G9P3_VIDEO_CONFIG.width}
        height={G9P3_VIDEO_CONFIG.height}
      />

      {/* ریل گرامر قسمت ۳ نسخه ۲: زیر سه دقیقه */}
      <Composition
        id={G9P3_V2_VIDEO_CONFIG.id}
        component={ReelGrammar9L1Part3V2}
        durationInFrames={G9P3_V2_VIDEO_CONFIG.durationInFrames}
        fps={G9P3_V2_VIDEO_CONFIG.fps}
        width={G9P3_V2_VIDEO_CONFIG.width}
        height={G9P3_V2_VIDEO_CONFIG.height}
      />

      {/* ریل گرامر قسمت ۴: سؤالی کردن و جواب کوتاه */}
      <Composition
        id={G9P4_VIDEO_CONFIG.id}
        component={ReelGrammar9L1Part4}
        durationInFrames={G9P4_VIDEO_CONFIG.durationInFrames}
        fps={G9P4_VIDEO_CONFIG.fps}
        width={G9P4_VIDEO_CONFIG.width}
        height={G9P4_VIDEO_CONFIG.height}
      />

      {/* آرشیو ریلزهای قبلی */}
      <ArchivedLegacyReels />
    </>
  );
};