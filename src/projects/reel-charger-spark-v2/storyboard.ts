import { defineNarrationScript, defineStoryboard } from '../../engine';

export const SPARK_FPS = 30;

/**
 * منبع واحد حقیقت زمان‌بندی — همه اعداد روی تایم‌لاین نهایی ویدیو هستند.
 * صدا voiceover-fast.mp3 است (نسخه ۱٫۱۲ برابری با atempo، ۴۳٫۲۹ ثانیه)
 * و با سرعت ۱ پخش می‌شود؛ هیچ ضریب سرعتی روی زیرنویس/صحنه اعمال نمی‌شود.
 *
 * زمان‌ها از ASR کلمه‌به‌کلمه (faster-whisper small، فارسی) + تحلیل انرژی
 * RMS هر ۱۰ms روی همان فایل آمده‌اند. شروع جمله‌ها از پایان مکث انرژی
 * گرفته شده، نه از نفس کم‌حجم گوینده (درس ریل صدای ویس).
 *
 * شروع واقعی جمله‌ها (ثانیه): v1 0.00، v2 2.40، v3 3.68، v4 4.54،
 * v5 8.09، v6 13.03، v7 20.83، v8 26.55، v9 29.79، v10 36.86،
 * v11 39.67، v12 41.87 — پایان گفتار 43.26.
 * کلمه‌های کلیدی: جرقه(v1) ~1.45، خازن ~5.46، لیوان ~9.97،
 * میلی‌ثانیه‌ای ~14.05، قوس ~19.00، گاهی ~21.63، موجش ~25.81،
 * طبیعیه ~29.23، خطر ~41.23.
 */

/** فریم‌های سراسری بیت‌های بصری؛ هر بیت وقتی کلمه‌اش گفته می‌شود فعال می‌شود. */
export const SPARK_BEATS = {
  sparkWord: 44,
  burntQuestion: 72,
  notNecessarily: 110,
  capacitorWord: 164,
  emptyGlass: 299,
  surge: 330,
  millisecond: 422,
  arcWord: 570,
  sometimes: 649,
  noSpark: 672,
  waveCompare: 762,
  waveWord: 774,
  normalWord: 877,
  dangerStart: 894,
  smoke: 949,
  heat: 980,
  scorch: 1008,
  dontUse: 1034,
  electrician: 1068,
  punchline: 1106,
  dangerWord: 1237,
  finalQuestion: 1256,
} as const;

export const SPARK_SCENE_STARTS = {
  hook: 0,
  capacitor: 135,
  arc: 390,
  sine: 625,
  cards: 795,
  ending: 1105,
} as const;

export const SPARK_STORYBOARD = defineStoryboard(
  [
    { id: 'hook', label: '۱. جرقه زد؟ نکنه سوخت؟', durationInFrames: 135 },
    { id: 'capacitor', label: '۲. خازن خالی مثل لیوان', durationInFrames: 255 },
    { id: 'arc', label: '۳. قوس در فاصله ریز', durationInFrames: 235 },
    { id: 'sine', label: '۴. گاهی جرقه، گاهی نه', durationInFrames: 170 },
    { id: 'cards', label: '۵. طبیعی یا خطر؟', durationInFrames: 310 },
    { id: 'ending', label: '۶. جرقه بدبو یعنی خطر', durationInFrames: 215 },
  ] as const,
  { fps: SPARK_FPS }
);

export const SPARK_NARRATION = defineNarrationScript(
  [
    { id: 'v1', startSec: 0, endSec: 2.0, text: 'شارژر رو زدی به برق و جرقه زد؟', highlight: 'جرقه زد؟', speaker: 'hero' },
    { id: 'v2', startSec: 2.35, endSec: 3.32, text: 'نکنه سوخت؟', highlight: 'سوخت؟', speaker: 'hero' },
    { id: 'v3', startSec: 3.63, endSec: 4.37, text: 'نه لزوماً.', highlight: 'نه لزوماً', speaker: 'hero' },
    { id: 'v4', startSec: 4.49, endSec: 7.96, text: 'داخل شارژر یه خازن هست که وقتی از برق کشیدیش، خالیه.', highlight: 'خازن', speaker: 'hero' },
    { id: 'v5a', startSec: 8.04, endSec: 9.9, text: 'لحظه اول، مثل یه لیوان خالی،', highlight: 'لیوان خالی', speaker: 'hero' },
    { id: 'v5b', startSec: 9.97, endSec: 12.68, text: 'یهو جریان زیادی می‌کشه تا پر بشه.', highlight: 'جریان زیادی', speaker: 'hero' },
    { id: 'v6a', startSec: 12.98, endSec: 14.95, text: 'همین هجوم چند میلی‌ثانیه‌ای،', highlight: 'میلی‌ثانیه‌ای', speaker: 'hero' },
    { id: 'v6b', startSec: 15.0, endSec: 16.43, text: 'وقتی دوشاخه داره جا می‌افته،', highlight: 'جا می‌افته', speaker: 'hero' },
    { id: 'v6c', startSec: 16.55, endSec: 18.82, text: 'توی فاصله ریز بین شاخک و پریز', highlight: 'فاصله ریز', speaker: 'hero' },
    { id: 'v6d', startSec: 19.0, endSec: 20.38, text: 'قوس می‌زنه و جرقه می‌بینی.', highlight: 'قوس می‌زنه', speaker: 'hero' },
    { id: 'v7a', startSec: 20.78, endSec: 23.02, text: 'برای همینه گاهی جرقه داری، گاهی نداری؛', highlight: 'گاهی نداری', speaker: 'hero' },
    { id: 'v7b', startSec: 23.33, endSec: 26.19, text: 'بستگی داره برق شهر اون لحظه کجای موجش باشه.', highlight: 'کجای موجش', speaker: 'hero' },
    { id: 'v8', startSec: 26.5, endSec: 29.47, text: 'جرقه کوچیک آبی و لحظه‌ای معمولاً طبیعیه.', highlight: 'طبیعیه', speaker: 'hero' },
    { id: 'v9a', startSec: 29.74, endSec: 31.49, text: 'ولی جرقه بزرگ نارنجی،', highlight: 'نارنجی', speaker: 'hero' },
    { id: 'v9b', startSec: 31.63, endSec: 32.64, text: 'بوی سوختگی', highlight: 'بوی سوختگی', speaker: 'hero' },
    { id: 'v9c', startSec: 32.65, endSec: 33.55, text: 'یا داغ شدن پریز', highlight: 'داغ شدن', speaker: 'hero' },
    { id: 'v9d', startSec: 33.6, endSec: 34.23, text: 'طبیعی نیست؛', highlight: 'طبیعی نیست', speaker: 'hero' },
    { id: 'v9e', startSec: 34.47, endSec: 35.55, text: 'از اون پریز استفاده نکن', highlight: 'استفاده نکن', speaker: 'hero' },
    { id: 'v9f', startSec: 35.6, endSec: 36.48, text: 'و برقکار خبر کن.', highlight: 'برقکار', speaker: 'hero' },
    { id: 'v10', startSec: 36.81, endSec: 39.3, text: 'پس جرقه کوچیک یعنی خازن داره پر می‌شه؛', highlight: 'خازن داره پر می‌شه', speaker: 'hero' },
    { id: 'v11', startSec: 39.62, endSec: 41.44, text: 'جرقه بدبو یعنی خطر.', highlight: 'خطر', speaker: 'hero' },
    { id: 'v12', startSec: 41.82, endSec: 43.26, text: 'تو هم از این جرقه می‌ترسی؟', highlight: 'می‌ترسی؟', speaker: 'hero' },
  ],
  { fps: SPARK_FPS }
);

export const SPARK_VIDEO_CONFIG = {
  id: 'ReelChargerSparkV2',
  width: 1080,
  height: 1920,
  fps: SPARK_FPS,
  durationInFrames: SPARK_STORYBOARD.totalDurationInFrames,
} as const;
