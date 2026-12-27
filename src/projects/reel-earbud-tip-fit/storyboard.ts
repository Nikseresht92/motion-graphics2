import {
  defineNarrationScript,
  defineStoryboard,
  type HumanAppearance,
} from '../../engine';

export const TIP_FIT_FPS = 30;

/**
 * زمان‌بندی بر اساس فایل واقعی voiceover.wav ساخته شده است:
 * مدت صدا ۳۵٫۱۶ ثانیه است (برداشت گرم‌تر v3) و مکث‌های جمله‌ها با تحلیل سکوت فایل استخراج شده‌اند.
 * مدت نهایی ویدیو ۱۰۷۱ فریم (حدود ۳۵٫۷ ثانیه) است تا پایان جمله آخر جا داشته باشد.
 */
export const TIP_FIT_STORYBOARD = defineStoryboard(
  [
    { id: 'hook', label: '۱. بیس نداره؟', durationInFrames: 182 },
    { id: 'bottle', label: '۲. مثل درِ شل بطری', durationInFrames: 176 },
    { id: 'sizes', label: '۳. کوچک، متوسط، بزرگ', durationInFrames: 228 },
    { id: 'fit', label: '۴. سایز درست', durationInFrames: 293 },
    { id: 'checklist', label: '۵. قبل از خرید امتحان کن', durationInFrames: 192 },
  ] as const,
  { fps: TIP_FIT_FPS }
);

export const TIP_FIT_NARRATION = defineNarrationScript(
  [
    {
      id: 'b1',
      startSec: 0.05,
      endSec: 1.36,
      text: 'ایربادت بیس نداره؟',
      highlight: 'بیس',
      speaker: 'hero',
    },
    {
      id: 'b2',
      startSec: 1.67,
      endSec: 3.35,
      text: 'صبر کن، شاید خراب نیست!',
      highlight: 'خراب نیست',
      speaker: 'hero',
    },
    {
      id: 'b3',
      startSec: 3.85,
      endSec: 6.08,
      text: 'اگه سری سیلیکونی درست توی گوشت چفت نشه،',
      highlight: 'چفت نشه',
      speaker: 'hero',
    },
    {
      id: 'b4',
      startSec: 6.08,
      endSec: 9.02,
      text: 'صدا از کنارش نشت می‌کنه؛',
      highlight: 'نشت می‌کنه',
      speaker: 'hero',
    },
    {
      id: 'b5',
      startSec: 9.54,
      endSec: 11.33,
      text: 'مثل بطری نوشابه‌ای که درش شله.',
      highlight: 'درش شله',
      speaker: 'hero',
    },
    {
      id: 'b6',
      startSec: 11.95,
      endSec: 13.6,
      text: 'سری خیلی کوچیک لق می‌زنه',
      highlight: 'لق می‌زنه',
      speaker: 'hero',
    },
    {
      id: 'b6b',
      startSec: 13.6,
      endSec: 15.15,
      text: 'و بیس رو خالی می‌کنه.',
      highlight: 'بیس',
      speaker: 'hero',
    },
    {
      id: 'b7',
      startSec: 15.53,
      endSec: 19.09,
      text: 'سری خیلی بزرگ هم گوش رو اذیت می‌کنه و ممکنه بیرون بزنه.',
      highlight: 'بیرون بزنه',
      speaker: 'hero',
    },
    {
      id: 'b8',
      startSec: 19.54,
      endSec: 22.24,
      text: 'سایز درست یعنی ایرباد راحت می‌شینه،',
      highlight: 'راحت می‌شینه',
      speaker: 'hero',
    },
    {
      id: 'b9',
      startSec: 22.24,
      endSec: 24.94,
      text: 'لق نمی‌زنه و صدای بیرون کمتر میاد.',
      highlight: 'کمتر میاد',
      speaker: 'hero',
    },
    {
      id: 'b10',
      startSec: 25.36,
      endSec: 28.73,
      text: 'تازه ممکنه گوش چپ و راستت دو سایز متفاوت بخوان!',
      highlight: 'دو سایز متفاوت',
      speaker: 'hero',
    },
    {
      id: 'b11',
      startSec: 29.29,
      endSec: 32.25,
      text: 'پس قبل از اینکه ولوم رو تا ته زیاد کنی',
      highlight: 'ولوم',
      speaker: 'hero',
    },
    {
      id: 'b12',
      startSec: 32.25,
      endSec: 34.88,
      text: 'یا ایرباد جدید بخری، هر سه سایز سری رو امتحان کن.',
      highlight: 'هر سه سایز',
      speaker: 'hero',
    },
  ],
  { fps: TIP_FIT_FPS }
);

export const TIP_FIT_VIDEO_CONFIG = {
  id: 'ReelEarbudTipFit',
  width: 1080,
  height: 1920,
  fps: TIP_FIT_FPS,
  durationInFrames: TIP_FIT_STORYBOARD.totalDurationInFrames,
} as const;

export const TIP_FIT_PALETTE = {
  ink: '#17324F',
  coral: '#FF6B5E',
  teal: '#00A99D',
  yellow: '#FFC93C',
  violet: '#7C5CFF',
  pink: '#FF8FAB',
  sky: '#38BDF8',
  cream: '#FFF8EC',
} as const;

export const TIP_FIT_HERO: HumanAppearance = {
  skinColor: '#F6BE95',
  hairColor: '#263238',
  hairStyle: 'bun',
  shirtColor: '#FF6B5E',
  accentColor: '#FFC93C',
  pantsColor: '#2563EB',
  shoeColor: '#FFFFFF',
  scarfColor: '#00A99D',
};
