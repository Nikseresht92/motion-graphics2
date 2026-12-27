import { defineNarrationScript } from '../../engine';
export const G9P4V3_FPS = 30;
// صدای Leda نهایی 176.93 ثانیه (سقف ۱۷۹)؛ بیت‌ها از ASR کلمه‌ای روی صدای واقعی؛ مکث تمرین ۲٫۵ ثانیه ×۲.
export const G9P4V3_BEATS = {
  hook: 0, // 0.00s
  hookQ: 86, // 2.87s
  main1: 169, // 5.63s
  mainExpand: 254, // 8.47s
  main2: 355, // 11.83s
  mainSwap: 421, // 14.03s
  main3: 506, // 16.87s
  main4: 640, // 21.33s
  main4b: 722, // 24.07s
  main5: 855, // 28.50s
  main5Q: 910, // 30.33s
  formula: 944, // 31.47s
  f1: 973, // 32.43s
  f2: 1014, // 33.80s
  f3: 1049, // 34.97s
  f4: 1083, // 36.10s
  im1: 1124, // 37.47s
  imExpand: 1190, // 39.67s
  imMove: 1294, // 43.13s
  imQ: 1324, // 44.13s
  im2: 1407, // 46.90s
  he1: 1494, // 49.80s
  heWord: 1534, // 51.13s
  heStmt: 1585, // 52.83s
  he2: 1664, // 55.47s
  heQ: 1690, // 56.33s
  it1: 1780, // 59.33s
  itMove: 1850, // 61.67s
  itQ: 1876, // 62.53s
  ali1: 1958, // 65.27s
  aliMove: 2036, // 67.87s
  aliQ: 2096, // 69.87s
  ali2: 2180, // 72.67s
  we1: 2265, // 75.50s
  weStmt: 2319, // 77.30s
  we2: 2392, // 79.73s
  weQ: 2421, // 80.70s
  you1: 2511, // 83.70s
  youExpand: 2578, // 85.93s
  you2: 2641, // 88.03s
  youQ: 2672, // 89.07s
  youPlural: 2744, // 91.47s
  they1: 2813, // 93.77s
  theyExpand: 2880, // 96.00s
  they2: 2947, // 98.23s
  theyQ: 2987, // 99.57s
  names1: 3093, // 103.10s
  namesStmt: 3146, // 104.87s
  names2: 3284, // 109.47s
  namesQ: 3455, // 115.17s
  trap1: 3584, // 119.47s
  trap1Wrong: 3687, // 122.90s
  trap1Fix: 3758, // 125.27s
  trap2: 3830, // 127.67s
  trap2Morph: 3932, // 131.07s
  trap2Fix: 3975, // 132.50s
  choose1: 4016, // 133.87s
  choose2: 4212, // 140.40s
  chAm: 4212, // 140.40s
  chIs: 4251, // 141.70s
  chAre: 4341, // 144.70s
  ex1: 4432, // 147.73s
  ex1ans: 4570, // 152.33s
  ex2: 4617, // 153.90s
  ex2ans: 4730, // 157.67s
  summary: 4768, // 158.93s
  sumQ: 4908, // 163.60s
  comment: 4936, // 164.53s
  closing1: 5129, // 170.97s
  closing2: 5208, // 173.60s
  goodbye: 5271, // 175.70s
} as const;
export const G9P4V3_SCENES = [
  { id: 'hook', label: '1 hook+main', from: 0, durationInFrames: 944 },
  { id: 'formula', label: '2 formula', from: 944, durationInFrames: 180 },
  { id: 'groupIs', label: '3 am/is examples', from: 1124, durationInFrames: 1141 },
  { id: 'groupAre', label: '4 are examples', from: 2265, durationInFrames: 828 },
  { id: 'names', label: '5 names', from: 3093, durationInFrames: 491 },
  { id: 'traps', label: '6 traps', from: 3584, durationInFrames: 432 },
  { id: 'choose', label: '7 choose verb', from: 4016, durationInFrames: 416 },
  { id: 'exercise', label: '8 exercise', from: 4432, durationInFrames: 336 },
  { id: 'summary', label: '9 summary', from: 4768, durationInFrames: 168 },
  { id: 'comment', label: '10 comment', from: 4936, durationInFrames: 193 },
  { id: 'closing', label: '11 closing', from: 5129, durationInFrames: 179 },
] as const;
export const G9P4V3_VIDEO_CONFIG = { id: 'ReelGrammar9L1Part4V3', durationInFrames: 5308, fps: G9P4V3_FPS, width: 1080, height: 1920 } as const;
// زیرنویس فارسی کامل؛ فرم‌های آپاستروف‌دار روی کارت‌ها هستند تا برعکس نشوند
export const G9P4V3_NARRATION = defineNarrationScript([
  { id: 'hook', startSec: 0.00, endSec: 5.63, text: "یعنی او مهربانه. چطور بپرسیم: آیا او مهربانه؟", highlight: "آیا او مهربانه", speaker: 'hero' as const },
  { id: 'main1', startSec: 5.63, endSec: 11.83, text: "she برای دختره. یادته مخففش یعنی she is هست؟ پس is فعل to-be این جمله‌ست.", highlight: "فعل to be", speaker: 'hero' as const },
  { id: 'main2', startSec: 11.83, endSec: 16.87, text: "می‌آریمش اول: یعنی آیا او مهربانه؟", highlight: "می‌آریمش اول", speaker: 'hero' as const },
  { id: 'main3', startSec: 16.87, endSec: 21.33, text: "کلمه تازه‌ای نیومد؛ فقط is اومد اول و جمله سؤالی شد.", highlight: "کلمه تازه‌ای نیومد", speaker: 'hero' as const },
  { id: 'main4', startSec: 21.33, endSec: 28.50, text: "Is اول جمله‌ست، برای همین I بزرگه؛ she دیگه اول نیست، s کوچیک می‌شه. بقیه کلمه‌ها همون‌جا می‌مونن.", highlight: "بقیه کلمه‌ها همون‌جا می‌مونن", speaker: 'hero' as const },
  { id: 'main5', startSec: 28.50, endSec: 31.47, text: "آخرش صدامو می‌برم بالا.", highlight: "صدامو می‌برم بالا", speaker: 'hero' as const },
  { id: 'formula', startSec: 31.47, endSec: 37.47, text: "اول فعل to-be، بعد ضمیر یا اسم، بعد بقیه جمله، آخرش علامت سؤال.", highlight: "ضمیر یا اسم", speaker: 'hero' as const },
  { id: 'im1', startSec: 37.47, endSec: 46.90, text: "یادته مخففش یعنی I am هست؟ با I فعل to-be am هست؛ می‌آریمش اول: یعنی آیا من خوشحالم؟", highlight: "آیا من خوشحالم", speaker: 'hero' as const },
  { id: 'im2', startSec: 46.90, endSec: 49.80, text: "I هرجای جمله باشه با حرف بزرگ نوشته می‌شه.", highlight: "حرف بزرگ", speaker: 'hero' as const },
  { id: 'he1', startSec: 49.80, endSec: 55.47, text: "he برای پسره. careful یعنی بااحتیاط؛ او بااحتیاطه.", highlight: "بااحتیاط", speaker: 'hero' as const },
  { id: 'he2', startSec: 55.47, endSec: 59.33, text: "فعل to-be رو می‌آریم اول: یعنی آیا او بااحتیاطه؟", highlight: "آیا او بااحتیاطه", speaker: 'hero' as const },
  { id: 'it1', startSec: 59.33, endSec: 65.27, text: "یعنی آن قرمزه. میاد اول: یعنی آیا آن قرمزه؟", highlight: "آیا آن قرمزه", speaker: 'hero' as const },
  { id: 'ali1', startSec: 65.27, endSec: 72.67, text: "یعنی علی باهوشه. میاد اول، قبل از علی: آیا علی باهوشه؟", highlight: "قبل از علی", speaker: 'hero' as const },
  { id: 'ali2', startSec: 72.67, endSec: 75.50, text: "علی اسم یه آدمه، برای همین بزرگ می‌مونه.", highlight: "اسم یه آدمه", speaker: 'hero' as const },
  { id: 'we1', startSec: 75.50, endSec: 79.73, text: "یعنی دانش‌آموزها؛ ما دانش‌آموزیم.", highlight: "دانش‌آموزها", speaker: 'hero' as const },
  { id: 'we2', startSec: 79.73, endSec: 83.70, text: "میاد اول: یعنی آیا ما دانش‌آموزیم؟", highlight: "آیا ما دانش‌آموزیم", speaker: 'hero' as const },
  { id: 'you1', startSec: 83.70, endSec: 88.03, text: "یادته مخففش هست؟ یعنی تو باهوشی.", highlight: "تو باهوشی", speaker: 'hero' as const },
  { id: 'you2', startSec: 88.03, endSec: 93.77, text: "فعل to-be رو می‌آریم اول: آیا تو باهوشی؟ با چند نفر هم یعنی شما، با are.", highlight: "با چند نفر", speaker: 'hero' as const },
  { id: 'they1', startSec: 93.77, endSec: 98.23, text: "یادته مخففش هست؟ یعنی آن‌ها مؤدبن.", highlight: "آن‌ها مؤدبن", speaker: 'hero' as const },
  { id: 'they2', startSec: 98.23, endSec: 103.10, text: "فعل to-be رو می‌آریم اول: یعنی آیا آن‌ها مؤدبن؟", highlight: "آیا آن‌ها مؤدبن", speaker: 'hero' as const },
  { id: 'names1', startSec: 103.10, endSec: 109.47, text: "یعنی بخشنده؛ زهرا و نادیا بخشنده‌ان.", highlight: "بخشنده", speaker: 'hero' as const },
  { id: 'names2', startSec: 109.47, endSec: 119.47, text: "وقتی دو اسم با هم میان، فعل to-be آن are هست؛ می‌آریمش اول، قبل از اسم‌ها: یعنی آیا زهرا و نادیا بخشنده‌ان؟", highlight: "قبل از اسم‌ها", speaker: 'hero' as const },
  { id: 'trap1', startSec: 119.47, endSec: 127.67, text: "فقط علامت سؤال کافی نیست؛ تو امتحان قبول نیست، is باید بیاد اول، قبل از she.", highlight: "قبول نیست", speaker: 'hero' as const },
  { id: 'trap2', startSec: 127.67, endSec: 133.87, text: "نه؛ با you فعل to-be are هست، همون are باید بیاد اول.", highlight: "همون باید بیاد اول", speaker: 'hero' as const },
  { id: 'choose1', startSec: 133.87, endSec: 140.40, text: "تو جمله‌های آماده، فعل to-be هر جمله رو می‌آوردیمش اول. حالا جای خالی داریم؛ خودمون انتخابش می‌کنیم.", highlight: "خودمون انتخابش می‌کنیم", speaker: 'hero' as const },
  { id: 'choose2', startSec: 140.40, endSec: 147.73, text: "با I می‌گیم am، با he و she و it و یک اسم تنها می‌گیم is، با we و you و they و چند اسم با هم می‌گیم are.", highlight: "یک اسم تنها", speaker: 'hero' as const },
  { id: 'ex1', startSec: 147.73, endSec: 152.33, text: "حالا تو بگو: آیا علی بخشنده‌ست؟", highlight: "تو بگو", speaker: 'hero' as const },
  { id: 'ex1ans', startSec: 152.33, endSec: 153.90, text: "آیا علی بخشنده‌ست؟", highlight: "بخشنده‌ست", speaker: 'hero' as const },
  { id: 'ex2', startSec: 153.90, endSec: 157.67, text: "آیا شما دانش‌آموزید؟", highlight: "شما دانش‌آموزید", speaker: 'hero' as const },
  { id: 'ex2ans', startSec: 157.67, endSec: 158.93, text: "آیا شما دانش‌آموزید؟", highlight: "دانش‌آموزید", speaker: 'hero' as const },
  { id: 'summary', startSec: 158.93, endSec: 164.53, text: "فعل to-be میاد اول، قبل از ضمیر یا اسم؛ بقیه همون‌جا می‌مونن.", highlight: "قبل از ضمیر یا اسم", speaker: 'hero' as const },
  { id: 'comment', startSec: 164.53, endSec: 170.97, text: "جای خالی they generous؛ یعنی آیا آن‌ها بخشنده‌ان؟ با they کدوم فعل to-be میاد؟ جواب رو کامنت کن.", highlight: "کامنت کن", speaker: 'hero' as const },
  { id: 'closing1', startSec: 170.97, endSec: 173.60, text: "قسمت بعد با There is و There are جمله می‌سازیم.", highlight: "قسمت بعد", speaker: 'hero' as const },
  { id: 'closing2', startSec: 173.60, endSec: 175.70, text: "برای دیدنش لایک کن و فالو کن.", highlight: "لایک کن و فالو کن", speaker: 'hero' as const },
  { id: 'goodbye', startSec: 175.70, endSec: 176.53, text: "می‌بینمت!", highlight: "می‌بینمت", speaker: 'hero' as const },
]);
