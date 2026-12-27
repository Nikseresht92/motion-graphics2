import { defineNarrationScript } from '../../engine';

export const G9_FPS = 30;

/**
 * منبع واحد حقیقت زمان‌بندی — همه اعداد روی تایم‌لاین نهایی ویدیو هستند.
 * صدا voiceover.mp3 است (۹۵٫۲۳ ثانیه؛ تولید Gemini Leda، مکث‌های طولانی
 * به حداکثر ۰٫۲۲ ثانیه کوتاه شده، مکث ۲٫۲ ثانیه‌ای تمرین قبل از جواب
 * اضافه شده و کل صدا با atempo فقط ۱٫۰۵ برابر شده؛ زیرنویس و صحنه هیچ
 * ضریب سرعتی ندارند).
 *
 * زمان‌ها از ASR کلمه‌به‌کلمه (faster-whisper small، فارسی) روی صدای
 * اصلی آمده و با نگاشت دقیق برش سکوت + مکث تمرین + atempo به تایم‌لاین
 * نهایی منتقل شده‌اند. شروع جمله‌ها روی شروع واقعی کلمه است، نه نفس.
 */

export const G9_BEATS = {
  pronounDef: 212,
  aliExample: 345,
  pronouns: 394,
  pI: 426,
  pYou: 459,
  pHe: 513,
  pShe: 579,
  pIt: 639,
  pWe: 705,
  pThey: 744,
  toBe: 790,
  mapAm: 992,
  mapIs: 1098,
  mapAre: 1226,
  youTrap: 1373,
  pattern: 1521,
  patPronoun: 1569,
  patBe: 1598,
  patAdj: 1649,
  patAdjDef: 1664,
  exHappy: 1724,
  exKind: 1790,
  exClever: 1863,
  names: 1943,
  oneName: 1993,
  twoNames: 2076,
  itRed: 2170,
  mistake: 2224,
  mistakeWrong: 2254,
  mistakeFix: 2355,
  exercise: 2384,
  exercisePause: 2488,
  exerciseAnswer: 2551,
  summary: 2625,
  sumAm: 2657,
  sumIs: 2685,
  sumAre: 2732,
  commentQ: 2770,
  cqSentence: 2814,
  cqOptions: 2841,
  cqComment: 2887,
  closing: 2966,
  clLike: 3064,
  clFollow: 3113,
  goodbye: 3192,
} as const;

export const G9_SCENES = [
  { id: 'hook', label: '۱. هوک: am یا is یا are؟', from: 0, durationInFrames: 212 },
  { id: 'pronounDef', label: '۲. ضمیر یعنی چه', from: 212, durationInFrames: 182 },
  { id: 'pronouns', label: '۳. هفت ضمیر', from: 394, durationInFrames: 396 },
  { id: 'toBe', label: '۴. فعل to be و سه شکلش', from: 790, durationInFrames: 731 },
  { id: 'pattern', label: '۵. الگوی جمله و مثال‌ها', from: 1521, durationInFrames: 422 },
  { id: 'names', label: '۶. اسم‌ها و it', from: 1943, durationInFrames: 281 },
  { id: 'mistake', label: '۷. اشتباه رایج', from: 2224, durationInFrames: 160 },
  { id: 'exercise', label: '۸. تمرین', from: 2384, durationInFrames: 241 },
  { id: 'summary', label: '۹. جمع‌بندی', from: 2625, durationInFrames: 145 },
  { id: 'comment', label: '۱۰. سؤال کامنتی', from: 2770, durationInFrames: 196 },
  { id: 'closing', label: '۱۱. معرفی قسمت ۲ و لایک و فالو و خداحافظی', from: 2966, durationInFrames: 257 },
] as const;

export const G9_VIDEO_CONFIG = {
  id: 'ReelGrammar9L1Part1',
  durationInFrames: 3223,
  fps: G9_FPS,
  width: 1080,
  height: 1920,
} as const;

export const G9_NARRATION = defineNarrationScript(
  [
    { id: 'v1', startSec: 0, endSec: 2.45, text: 'am/is/are کدوم درسته؟', highlight: 'am/is/are', speaker: 'hero' },
    { id: 'v2', startSec: 2.59, endSec: 7.0, text: 'امروز گرامر درس یک نهم رو از صفر، قدم‌به‌قدم یاد می‌گیریم.', highlight: 'از صفر', speaker: 'hero' },
    { id: 'v3', startSec: 7.08, endSec: 10.9, text: 'اول ضمیر: کلمه‌ای که جای اسم آدم یا چیز میاد.', highlight: 'ضمیر', speaker: 'hero' },
    { id: 'v4', startSec: 10.95, endSec: 13.05, text: 'مثلاً به جای علی، می‌گیم او.', highlight: 'او', speaker: 'hero' },
    { id: 'v5', startSec: 13.13, endSec: 14.25, text: 'ضمیرها اینان:', highlight: 'ضمیرها', speaker: 'hero' },
    { id: 'v6a', startSec: 14.2, endSec: 15.25, text: 'I یعنی من.', highlight: 'I', speaker: 'hero' },
    { id: 'v6b', startSec: 15.3, endSec: 17.05, text: 'you یعنی تو یا شما.', highlight: 'you', speaker: 'hero' },
    { id: 'v7a', startSec: 17.1, endSec: 19.25, text: 'he یعنی او، برای پسر.', highlight: 'he', speaker: 'hero' },
    { id: 'v7b', startSec: 19.3, endSec: 21.25, text: 'she یعنی او، برای دختر.', highlight: 'she', speaker: 'hero' },
    { id: 'v8a', startSec: 21.3, endSec: 23.45, text: 'it یعنی آن، برای چیز یا حیوان.', highlight: 'it', speaker: 'hero' },
    { id: 'v8b', startSec: 23.5, endSec: 24.75, text: 'we یعنی ما.', highlight: 'we', speaker: 'hero' },
    { id: 'v8c', startSec: 24.8, endSec: 26.2, text: 'they یعنی آن‌ها.', highlight: 'they', speaker: 'hero' },
    { id: 'v9', startSec: 26.32, endSec: 28.2, text: 'حالا فعل to-be، یعنی «بودن».', highlight: 'to-be', speaker: 'hero' },
    { id: 'v10', startSec: 28.25, endSec: 33.0, text: 'سه شکل داره: am/is/are. هر ضمیر شکل خودش رو می‌خواد.', highlight: 'am/is/are', speaker: 'hero' },
    { id: 'v11', startSec: 33.05, endSec: 36.5, text: 'فقط am با I میاد. من هستم.', highlight: 'am', speaker: 'hero' },
    { id: 'v12', startSec: 36.6, endSec: 40.8, text: 'is با he/she/it میاد. یعنی او است.', highlight: 'is', speaker: 'hero' },
    { id: 'v13', startSec: 40.87, endSec: 45.6, text: 'are با we/you/they میاد. ما هستیم، آن‌ها هستند.', highlight: 'are', speaker: 'hero' },
    { id: 'v14', startSec: 45.5, endSec: 50.6, text: 'نکته مهم! همیشه are با you میاد، چه یه نفر چه چند نفر.', highlight: 'are', speaker: 'hero' },
    { id: 'v15', startSec: 50.69, endSec: 55.4, text: 'جمله این‌طوری ساخته می‌شه:', highlight: 'جمله', speaker: 'hero' },
    { id: 'v16', startSec: 55.46, endSec: 57.3, text: 'یعنی کلمه‌ای که ویژگی رو می‌گه.', highlight: 'ویژگی', speaker: 'hero' },
    { id: 'v17', startSec: 57.47, endSec: 59.6, text: 'من خوشحالم.', highlight: 'خوشحالم', speaker: 'hero' },
    { id: 'v18', startSec: 59.65, endSec: 62.05, text: 'او مهربان است.', highlight: 'مهربان', speaker: 'hero' },
    { id: 'v19', startSec: 62.1, endSec: 64.6, text: 'آن‌ها باهوش‌اند.', highlight: 'باهوش‌اند', speaker: 'hero' },
    { id: 'v20', startSec: 64.5, endSec: 67.5, text: 'اسم یه نفر is می‌گیره.', highlight: 'is', speaker: 'hero' },
    { id: 'v21', startSec: 67.55, endSec: 70.85, text: 'دو اسم با هم are می‌گیرن.', highlight: 'are', speaker: 'hero' },
    { id: 'v22', startSec: 70.92, endSec: 74.05, text: 'برای چیز هم همین‌طوره. آن قرمز است.', highlight: 'قرمز', speaker: 'hero' },
    { id: 'v23', startSec: 74.12, endSec: 77.25, text: 'اشتباه رایج! این جمله غلطه!', highlight: 'غلطه', speaker: 'hero' },
    { id: 'v24', startSec: 77.32, endSec: 79.4, text: 'فقط am با I میاد.', highlight: 'am', speaker: 'hero' },
    { id: 'v25', startSec: 79.46, endSec: 82.95, text: 'حالا تو بگو! کدوم رو می‌ذاری؟', highlight: 'تو بگو', speaker: 'hero' },
    { id: 'v26', startSec: 85.03, endSec: 87.45, text: 'آفرین، is درسته! او مهربان است.', highlight: 'is درسته', speaker: 'hero' },
    { id: 'v27', startSec: 87.5, endSec: 92.3, text: 'جمع‌بندی: هر ضمیر، شکل خودش رو داره.', highlight: 'جمع‌بندی', speaker: 'hero' },
    { id: 'v28', startSec: 92.35, endSec: 93.79, text: 'حالا نوبت توئه!', highlight: 'نوبت توئه', speaker: 'hero' },
    { id: 'v29', startSec: 93.79, endSec: 96.23, text: 'am/is/are کدوم؟', highlight: 'am/is/are', speaker: 'hero' },
    { id: 'v30', startSec: 96.23, endSec: 98.87, text: 'جواب رو کامنت کن، ببینم کی درست می‌گه!', highlight: 'کامنت کن', speaker: 'hero' },
    { id: 'v31', startSec: 98.87, endSec: 102.13, text: 'قسمت بعد: شکل کوتاه، یا همان مخفف.', highlight: 'شکل کوتاه', speaker: 'hero' },
    { id: 'v32', startSec: 102.13, endSec: 103.75, text: 'اگه یاد گرفتی لایک کن،', highlight: 'لایک کن', speaker: 'hero' },
    { id: 'v33', startSec: 103.75, endSec: 106.41, text: 'و برای قسمت دو فالو کن تا از دستش ندی!', highlight: 'فالو کن', speaker: 'hero' },
    { id: 'v34', startSec: 106.41, endSec: 107.05, text: 'می‌بینمت!', highlight: 'می‌بینمت', speaker: 'hero' },
  ],
  { fps: G9_FPS }
);
