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
import {
  G9P4V2_VIDEO_CONFIG,
  ReelGrammar9L1Part4V2,
} from './projects/reel-grammar9-l1-part4-v2';
import { CoverPart4V2 } from './projects/reel-grammar9-l1-part4-v2/Cover';
import {
  G9P4V3_VIDEO_CONFIG,
  ReelGrammar9L1Part4V3,
} from './projects/reel-grammar9-l1-part4-v3';
import { CoverPart4V3 } from './projects/reel-grammar9-l1-part4-v3/Cover';
import {
  G9P5_VIDEO_CONFIG,
  ReelGrammar9L1Part5,
} from './projects/reel-grammar9-l1-part5';
import { CoverPart5 } from './projects/reel-grammar9-l1-part5/Cover';
import {
  G9P5V2_VIDEO_CONFIG,
  ReelGrammar9L1Part5V2,
} from './projects/reel-grammar9-l1-part5-v2';
import { CoverPart5V2 } from './projects/reel-grammar9-l1-part5-v2/Cover';
import {
  G9P5V3_VIDEO_CONFIG,
  ReelGrammar9L1Part5V3,
} from './projects/reel-grammar9-l1-part5-v3';
import { CoverPart5V3 } from './projects/reel-grammar9-l1-part5-v3/Cover';
import {
  G9P6_VIDEO_CONFIG,
  ReelGrammar9L1Part6,
} from './projects/reel-grammar9-l1-part6';
import { CoverPart6 } from './projects/reel-grammar9-l1-part6/Cover';
import {
  G9P7_VIDEO_CONFIG,
  ReelGrammar9L1Part7,
} from './projects/reel-grammar9-l1-part7';
import { CoverPart7 } from './projects/reel-grammar9-l1-part7/Cover';
import {
  G9P9_VIDEO_CONFIG,
  ReelGrammar9L2SeeAlsoPart9,
} from './projects/reel-grammar9-l2-seealso-part9';
import { CoverPart9 } from './projects/reel-grammar9-l2-seealso-part9/Cover';
import {
  G9P8_VIDEO_CONFIG,
  ReelGrammar9L1Part8,
} from './projects/reel-grammar9-l1-part8';
import { CoverPart8 } from './projects/reel-grammar9-l1-part8/Cover';
import {
  G9P8V2_VIDEO_CONFIG,
  ReelGrammar9L1Part8V2,
} from './projects/reel-grammar9-l1-part8-v2';
import { CoverPart8V2 } from './projects/reel-grammar9-l1-part8-v2/Cover';
import {
  G9P8V3_VIDEO_CONFIG,
  ReelGrammar9L1Part8V3,
} from './projects/reel-grammar9-l1-part8-v3';
import { CoverPart8V3 } from './projects/reel-grammar9-l1-part8-v3/Cover';
import {
  G9P9_VIDEO_CONFIG as G9P9L1_VIDEO_CONFIG,
  ReelGrammar9L1Part9,
} from './projects/reel-grammar9-l1-part9';
import { CoverPart9 as CoverGrammar9L1Part9 } from './projects/reel-grammar9-l1-part9/Cover';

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

      {/* ریل گرامر قسمت ۴ نسخه ۲: فقط سؤالی کردن (صدا در انتظار سهمیه TTS) */}
      <Composition
        id={G9P4V2_VIDEO_CONFIG.id}
        component={ReelGrammar9L1Part4V2}
        durationInFrames={G9P4V2_VIDEO_CONFIG.durationInFrames}
        fps={G9P4V2_VIDEO_CONFIG.fps}
        width={G9P4V2_VIDEO_CONFIG.width}
        height={G9P4V2_VIDEO_CONFIG.height}
      />
      <Composition
        id="CoverPart4V2"
        component={CoverPart4V2}
        durationInFrames={1}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* ریل گرامر قسمت ۴ نسخه ۳ نهایی: سؤالی‌کردن قدم‌به‌قدم */}
      <Composition
        id={G9P4V3_VIDEO_CONFIG.id}
        component={ReelGrammar9L1Part4V3}
        durationInFrames={G9P4V3_VIDEO_CONFIG.durationInFrames}
        fps={G9P4V3_VIDEO_CONFIG.fps}
        width={G9P4V3_VIDEO_CONFIG.width}
        height={G9P4V3_VIDEO_CONFIG.height}
      />
      <Composition
        id="CoverPart4V3"
        component={CoverPart4V3}
        durationInFrames={1}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* ریل گرامر قسمت ۵: مفرد و جمع اسم و a/an */}
      <Composition
        id={G9P5_VIDEO_CONFIG.id}
        component={ReelGrammar9L1Part5}
        durationInFrames={G9P5_VIDEO_CONFIG.durationInFrames}
        fps={G9P5_VIDEO_CONFIG.fps}
        width={G9P5_VIDEO_CONFIG.width}
        height={G9P5_VIDEO_CONFIG.height}
      />
      <Composition
        id="CoverPart5"
        component={CoverPart5}
        durationInFrames={1}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* ریل گرامر قسمت ۵ نسخه ۲: بازبینی قبل از ساخت صدا، سکوت موقت */}
      <Composition
        id={G9P5V2_VIDEO_CONFIG.id}
        component={ReelGrammar9L1Part5V2}
        durationInFrames={G9P5V2_VIDEO_CONFIG.durationInFrames}
        fps={G9P5V2_VIDEO_CONFIG.fps}
        width={G9P5V2_VIDEO_CONFIG.width}
        height={G9P5V2_VIDEO_CONFIG.height}
      />
      <Composition
        id="CoverPart5V2"
        component={CoverPart5V2}
        durationInFrames={1}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* ریل گرامر قسمت ۵ نسخه ۳: یکی یا چندتا؟ a/an و جمع با s — پیش‌صدا */}
      <Composition
        id={G9P5V3_VIDEO_CONFIG.id}
        component={ReelGrammar9L1Part5V3}
        durationInFrames={G9P5V3_VIDEO_CONFIG.durationInFrames}
        fps={G9P5V3_VIDEO_CONFIG.fps}
        width={G9P5V3_VIDEO_CONFIG.width}
        height={G9P5V3_VIDEO_CONFIG.height}
      />
      <Composition id="CoverPart5V3" component={CoverPart5V3} durationInFrames={1} fps={30} width={1080} height={1920} />

      {/* ریل گرامر قسمت ۶: جمع‌های خاص — پیش‌صدا */}
      <Composition
        id={G9P6_VIDEO_CONFIG.id}
        component={ReelGrammar9L1Part6}
        durationInFrames={G9P6_VIDEO_CONFIG.durationInFrames}
        fps={G9P6_VIDEO_CONFIG.fps}
        width={G9P6_VIDEO_CONFIG.width}
        height={G9P6_VIDEO_CONFIG.height}
      />
      <Composition id="CoverPart6" component={CoverPart6} durationInFrames={1} fps={30} width={1080} height={1920} />

      {/* ریل گرامر قسمت ۷: There is و There are — پیش‌صدا، متن در انتظار بازبینی */}
      <Composition
        id={G9P7_VIDEO_CONFIG.id}
        component={ReelGrammar9L1Part7}
        durationInFrames={G9P7_VIDEO_CONFIG.durationInFrames}
        fps={G9P7_VIDEO_CONFIG.fps}
        width={G9P7_VIDEO_CONFIG.width}
        height={G9P7_VIDEO_CONFIG.height}
      />
      <Composition id="CoverPart7" component={CoverPart7} durationInFrames={1} fps={30} width={1080} height={1920} />

      {/* ریل گرامر قسمت ۹: مالکیت 's آدم‌ها و حیوان‌ها (درس ۲ See also) */}
      <Composition
        id={G9P9_VIDEO_CONFIG.id}
        component={ReelGrammar9L2SeeAlsoPart9}
        durationInFrames={G9P9_VIDEO_CONFIG.durationInFrames}
        fps={G9P9_VIDEO_CONFIG.fps}
        width={G9P9_VIDEO_CONFIG.width}
        height={G9P9_VIDEO_CONFIG.height}
      />
      <Composition id="CoverPart9" component={CoverPart9} durationInFrames={1} fps={30} width={1080} height={1920} />

      {/* ریل گرامر قسمت ۸: جواب کوتاه to be و there (پایان درس ۱) */}
      <Composition
        id={G9P8_VIDEO_CONFIG.id}
        component={ReelGrammar9L1Part8}
        durationInFrames={G9P8_VIDEO_CONFIG.durationInFrames}
        fps={G9P8_VIDEO_CONFIG.fps}
        width={G9P8_VIDEO_CONFIG.width}
        height={G9P8_VIDEO_CONFIG.height}
      />
      <Composition id="CoverPart8" component={CoverPart8} durationInFrames={1} fps={30} width={1080} height={1920} />

      {/* ریل گرامر قسمت ۸ v2: روایت تک‌تمرکزه، آماده ساخت صدا؛ نسخه فعلی دست نخورده است */}
      <Composition
        id={G9P8V2_VIDEO_CONFIG.id}
        component={ReelGrammar9L1Part8V2}
        durationInFrames={G9P8V2_VIDEO_CONFIG.durationInFrames}
        fps={G9P8V2_VIDEO_CONFIG.fps}
        width={G9P8V2_VIDEO_CONFIG.width}
        height={G9P8V2_VIDEO_CONFIG.height}
      />
      <Composition id="CoverPart8V2" component={CoverPart8V2} durationInFrames={1} fps={30} width={1080} height={1920} />

      {/* ریل گرامر قسمت ۸ v3: ترفند برعکس‌کن ۲ کلمه اول ویژه دانش‌آموز ضعیف پایه نهم (درس ۱ Prospect 3) */}
      <Composition
        id={G9P8V3_VIDEO_CONFIG.id}
        component={ReelGrammar9L1Part8V3}
        durationInFrames={G9P8V3_VIDEO_CONFIG.durationInFrames}
        fps={G9P8V3_VIDEO_CONFIG.fps}
        width={G9P8V3_VIDEO_CONFIG.width}
        height={G9P8V3_VIDEO_CONFIG.height}
      />
      <Composition id="CoverPart8V3" component={CoverPart8V3} durationInFrames={1} fps={30} width={1080} height={1920} />

      {/* ریل گرامر قسمت ۹ درس ۱: جواب کوتاه با you و اسم‌ها */}
      <Composition
        id={G9P9L1_VIDEO_CONFIG.id}
        component={ReelGrammar9L1Part9}
        durationInFrames={G9P9L1_VIDEO_CONFIG.durationInFrames}
        fps={G9P9L1_VIDEO_CONFIG.fps}
        width={G9P9L1_VIDEO_CONFIG.width}
        height={G9P9L1_VIDEO_CONFIG.height}
      />
      <Composition id="CoverGrammar9L1Part9" component={CoverGrammar9L1Part9} durationInFrames={1} fps={30} width={1080} height={1920} />

      {/* آرشیو ریلزهای قبلی */}
      <ArchivedLegacyReels />
    </>
  );
};