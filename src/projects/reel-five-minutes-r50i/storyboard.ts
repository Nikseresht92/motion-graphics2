import {
  defineNarrationScript,
  defineStoryboard,
  type HumanAppearance,
} from '../../engine';

export const R50I_FPS = 30;

export const R50I_STORYBOARD = defineStoryboard(
  [
    {
      id: 'fiveMinutesHook',
      label: '۱. فقط پنج دقیقه...!',
      durationInFrames: 144, // 0.0s - 4.8s
    },
    {
      id: 'sensoryChaos',
      label: '۲. تلویزیون، تلفن و مسابقه بوق!',
      durationInFrames: 234, // 4.8s - 12.6s
    },
    {
      id: 'peaceTwist',
      label: '۳. کجا برم آرامش داشته باشم؟ ولی صبر کن...',
      durationInFrames: 180, // 12.6s - 18.6s
    },
    {
      id: 'ancSilence',
      label: '۴. حباب سکوت و حذف نویز ANC',
      durationInFrames: 174, // 18.6s - 24.4s
    },
    {
      id: 'productReveal',
      label: '۵. معرفی Anker Soundcore R50i NC',
      durationInFrames: 192, // 24.4s - 30.8s
    },
  ] as const,
  { fps: R50I_FPS }
);

/**
 * اسکریپت کامل نریشن فارسی:
 * - در AI Studio بدون فایل صوتی، زیرنویس کلمه‌به‌کلمه و لب‌خوانی دقیق از روی همین متن اجرا می‌شود.
 * - روی کامپیوتر شخصی کافیست فایل voiceover.wav (یا mp3) را کنار این پروژه بگذارید تا صدا و لب‌خوانی خودکار روی صدای اصلی قفل شود.
 */
export const R50I_NARRATION = defineNarrationScript(
  [
    {
      id: 'b1',
      startSec: 0.15,
      endSec: 1.85,
      text: 'فقط پنج دقیقه...!',
      highlight: 'پنج دقیقه',
      speaker: 'hero',
    },
    {
      id: 'b2',
      startSec: 2.0,
      endSec: 4.55,
      text: 'پنج دقیقه می‌خوام هیچ‌کس باهام کار نداشته باشه!',
      highlight: 'هیچ‌کس',
      speaker: 'hero',
    },
    {
      id: 'b3',
      startSec: 5.0,
      endSec: 6.6,
      text: 'تلویزیون رو کم کن!',
      highlight: 'تلویزیون',
      speaker: 'hero',
    },
    {
      id: 'b4',
      startSec: 6.8,
      endSec: 9.75,
      text: 'اون یکی با تلفن چیکار داره این‌قدر بلند حرف می‌زنه؟!',
      highlight: 'تلفن',
      speaker: 'hero',
    },
    {
      id: 'b5',
      startSec: 9.95,
      endSec: 12.35,
      text: 'ماشین‌ها هم انگار مسابقه بوق گذاشتن!',
      highlight: 'مسابقه بوق',
      speaker: 'hero',
    },
    {
      id: 'b6',
      startSec: 12.8,
      endSec: 15.35,
      text: 'آخه آدم کجا بره یه ذره آرامش داشته باشه؟!',
      highlight: 'آرامش',
      speaker: 'hero',
    },
    {
      id: 'b7',
      startSec: 15.65,
      endSec: 16.9,
      text: 'ولی صبر کن...',
      highlight: 'صبر کن',
      speaker: 'hero',
    },
    {
      id: 'b8',
      startSec: 17.05,
      endSec: 18.45,
      text: 'شاید لازم نباشه از خونه فرار کنی!',
      highlight: 'فرار کنی',
      speaker: 'hero',
    },
    {
      id: 'b9',
      startSec: 18.8,
      endSec: 21.3,
      text: 'یه هدفون بذار، موزیک موردعلاقه‌تو پخش کن',
      highlight: 'موزیک',
      speaker: 'hero',
    },
    {
      id: 'b10',
      startSec: 21.4,
      endSec: 24.25,
      text: 'و از قابلیت حذف نویزش کمک بگیر تا صدای مزاحم اطراف کمتر بشه.',
      highlight: 'حذف نویز',
      speaker: 'hero',
    },
    {
      id: 'b11',
      startSec: 24.6,
      endSec: 26.55,
      text: 'راستی، این رفیق روزهای شلوغ اسمش چیه؟',
      highlight: 'رفیق روزهای شلوغ',
      speaker: 'narrator',
    },
    {
      id: 'b12',
      startSec: 26.75,
      endSec: 28.2,
      text: 'Anker Soundcore R50i NC',
      highlight: 'R50i NC',
      speaker: 'narrator',
    },
    {
      id: 'b13',
      startSec: 28.35,
      endSec: 30.6,
      text: 'کوچیکه، ولی برای روزهای شلوغ حرف برای گفتن داره!',
      highlight: 'حرف برای گفتن',
      speaker: 'hero',
    },
  ],
  { fps: R50I_FPS }
);

/** ظاهر یکپارچه شخصیت اصلی در تمام ۵ صحنه */
export const HERO_APPEARANCE: HumanAppearance = {
  skinColor: '#F6BE95',
  hairColor: '#1E1B4B',
  hairStyle: 'modern',
  shirtColor: '#2563EB',
  accentColor: '#38BDF8',
  pantsColor: '#1E293B',
  shoeColor: '#F8FAFC',
  scarfColor: '#F59E0B',
};

/** ظاهر هم‌خانه پرسرصدا در صحنه تلفن */
export const ROOMMATE_APPEARANCE: HumanAppearance = {
  skinColor: '#EBB088',
  hairColor: '#3B1E14',
  hairStyle: 'wavy',
  shirtColor: '#DC2626',
  accentColor: '#FBBF24',
  pantsColor: '#1F2937',
  shoeColor: '#E2E8F0',
};

/**
 * تنظیمات دوگانه موسیقی پس‌زمینه و آهنگ موردعلاقه:
 * - فایل موسیقی پس‌زمینه را با نام `bgm.mp3` (یا wav/m4a) در پوشه همین پروژه بگذارید.
 * - فایل آهنگ موردعلاقه برای صحنه هدفون را با نام `favorite-music.mp3` (یا wav/m4a) در پوشه همین پروژه بگذارید.
 * - اگر می‌خواهید آهنگ موردعلاقه مثلاً از ثانیه ۴۵ (قسمت اوج/کورس) پخش شود، فقط `favoriteStartFromSec` را روی `45` بگذارید.
 */
export const R50I_MUSIC_CONFIG = {
  /** نقطه شروع آهنگ موردعلاقه (به ثانیه) — برای انتخاب دقیق کورس یا بخش جذاب آهنگ */
  favoriteStartFromSec: 149,
  /** نقطه شروع موسیقی پس‌زمینه اصلی (به ثانیه) */
  bgmStartFromSec: 0,
  /** ولوم موسیقی پس‌زمینه در مکث‌ها و هنگام صحبت گوینده */
  bgmVolume: 0.16,
  bgmDuckedVolume: 0.055,
  /** ولوم آهنگ موردعلاقه در مکث‌ها و هنگام صحبت گوینده (برای حفظ کامل وضوح voiceover) */
  favoriteVolume: 0.75,
  favoriteDuckedVolume: 0.2,
  /** مدت کراس‌فید نرم بین موسیقی پس‌زمینه و آهنگ موردعلاقه (فریم) */
  crossfadeFrames: 14,
} as const;

export const R50I_VIDEO_CONFIG = {
  id: 'ReelFiveMinutesR50iNC',
  width: 1080,
  height: 1920,
  fps: R50I_FPS,
  durationInFrames: R50I_STORYBOARD.totalDurationInFrames,
} as const;
