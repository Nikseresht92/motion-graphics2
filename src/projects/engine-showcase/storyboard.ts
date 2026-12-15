import { defineNarrationScript, defineStoryboard } from '../../engine';

export const SHOWCASE_FPS = 30;

export const SHOWCASE_STORYBOARD = defineStoryboard(
  [
    {
      id: 'worldWalk',
      label: '۱. محیط رویه‌ای + کاراکتر انسان، روباه و پرنده',
      durationInFrames: 145,
    },
    {
      id: 'faceAndRig',
      label: '۲. چهره زنده، لیپ‌سینک فارسی و ریگ FK/IK',
      durationInFrames: 120,
    },
    {
      id: 'procedural3D',
      label: '۳. صحنه سه‌بعدی رویه‌ای (Three.js)',
      durationInFrames: 100,
    },
    {
      id: 'productSlot',
      label: '۴. استیج معرفی محصول واقعی + Callout',
      durationInFrames: 105,
    },
    {
      id: 'finale',
      label: '۵. جمع‌بندی و رسم مسیر وکتور',
      durationInFrames: 85,
    },
  ] as const,
  { fps: SHOWCASE_FPS }
);

/**
 * اسکریپت نریشن فارسی دمو (حالت متن-محور در AI Studio):
 * - در پیش‌نمایش AI Studio بدون نیاز به فایل صوتی، زیرنویس و لب‌خوانی کاراکتر را دقیقاً می‌سازد.
 * - اگر روی کامپیوتر شخصی فایل صوتی voiceover.wav اضافه شود، useSmartLipSync خودکار به موج واقعی صدا سوییچ می‌کند.
 */
export const SHOWCASE_NARRATION = defineNarrationScript(
  [
    {
      id: 'n1',
      startSec: 0.4,
      endSec: 2.6,
      text: 'اینجا همه‌چیز، از آدم و حیوان تا شهر و آسمان،',
      highlight: 'همه‌چیز',
      speaker: 'host',
    },
    {
      id: 'n2',
      startSec: 2.7,
      endSec: 4.7,
      text: '۱۰۰ درصد با کد SVG و Canvas ساخته شده است!',
      highlight: 'SVG',
      speaker: 'host',
    },
    {
      id: 'n3',
      startSec: 5.0,
      endSec: 7.0,
      text: 'چهره کاراکتر پلک می‌زند، نگاهش را می‌چرخاند،',
      highlight: 'پلک می‌زند',
      speaker: 'host',
    },
    {
      id: 'n4',
      startSec: 7.1,
      endSec: 8.7,
      text: 'و لب‌خوانی دقیق با متن یا صدای لوکال دارد.',
      highlight: 'لب‌خوانی دقیق',
      speaker: 'host',
    },
    {
      id: 'n5',
      startSec: 9.0,
      endSec: 11.9,
      text: 'در صورت نیاز، صحنه‌های سه‌بعدی هم با Three.js بدون عکس رندر می‌شوند.',
      highlight: 'Three.js',
      speaker: 'host',
    },
    {
      id: 'n6',
      startSec: 12.3,
      endSec: 15.4,
      text: 'و برای معرفی محصول واقعی، فقط عکسش را روی لوکال داخل اسلات می‌گذارید!',
      highlight: 'محصول واقعی',
      speaker: 'host',
    },
    {
      id: 'n7',
      startSec: 15.8,
      endSec: 18.1,
      text: 'پیش‌نمایش روان در استودیو و رندر نهایی روی سیستم شما!',
      highlight: 'رندر نهایی',
      speaker: 'host',
    },
  ],
  { fps: SHOWCASE_FPS }
);

export const SHOWCASE_VIDEO_CONFIG = {
  id: 'PureCodeEngineShowcase',
  width: 1080,
  height: 1920,
  fps: SHOWCASE_FPS,
  durationInFrames: SHOWCASE_STORYBOARD.totalDurationInFrames,
} as const;

export const SHOWCASE_16X9_CONFIG = {
  id: 'PureCodeEngineShowcase16x9',
  width: 1920,
  height: 1080,
  fps: SHOWCASE_FPS,
  durationInFrames: SHOWCASE_STORYBOARD.totalDurationInFrames,
} as const;
