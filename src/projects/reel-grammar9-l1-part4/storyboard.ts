import { defineNarrationScript } from '../../engine';
export const G9P4_FPS = 30;
// صدا: Leda، یک ترک یکپارچه (voiceover.wav)؛ سکوت‌های اضافه کوتاه شده و قبل از جواب تمرین مکث فکر کردن هست.
// مدت نهایی 176.38 ثانیه (زیر سقف ۲:۵۹). بیت‌ها از زمان‌بندی کلمه‌ای ASR روی صدای نهایی‌اند.
export const G9P4_BEATS = {
  hook: 0, // 0.00s
  hookQ: 104, // 3.48s
  hookTitle: 194, // 6.47s
  rule: 297, // 9.89s
  ruleFormula: 441, // 14.69s
  ruleQmark: 543, // 18.11s
  phase1: 660, // 22.01s
  amI: 754, // 25.13s
  isHe: 823, // 27.43s
  isShe: 876, // 29.20s
  isIt: 928, // 30.94s
  areWe: 983, // 32.77s
  areYou: 1034, // 34.48s
  areThey: 1109, // 36.97s
  sentIntro: 1169, // 38.96s
  sentStmt: 1199, // 39.97s
  swap: 1244, // 41.46s
  swapQ: 1288, // 42.95s
  carefulWord: 1377, // 45.91s
  carefulQ: 1427, // 47.56s
  zahraWord: 1510, // 50.32s
  zahraQ: 1560, // 52.00s
  zahraWhy: 1670, // 55.66s
  upsetWord: 1733, // 57.77s
  upsetQ: 1790, // 59.65s
  twoNames: 1883, // 62.76s
  twoNamesQ: 1945, // 64.82s
  itCold: 2064, // 68.80s
  youStudents: 2154, // 71.79s
  shortIntro: 2242, // 74.74s
  yesI: 2410, // 80.34s
  noI: 2467, // 82.24s
  yesHe: 2531, // 84.36s
  noHe: 2577, // 85.89s
  hesNot: 2628, // 87.59s
  sheIt: 2690, // 89.66s
  yesShe: 2748, // 91.61s
  noShe: 2774, // 92.47s
  yesIt: 2801, // 93.36s
  noIt: 2811, // 93.69s
  weShort: 2822, // 94.07s
  noWe: 2904, // 96.81s
  youShort: 2970, // 98.99s
  noYou: 3039, // 101.29s
  theyShort: 3114, // 103.80s
  noThey: 3172, // 105.74s
  theyreNot: 3232, // 107.75s
  yesNoContract: 3272, // 109.06s
  yesTrap: 3414, // 113.80s
  yesFix: 3455, // 115.16s
  noContract: 3485, // 116.16s
  noEx1: 3536, // 117.85s
  noEx2: 3567, // 118.89s
  noEx3: 3601, // 120.03s
  traps: 3634, // 121.12s
  trapIsYou: 3653, // 121.77s
  trapFix1: 3753, // 125.11s
  trapAreHe: 3773, // 125.77s
  trapFix2: 3843, // 128.10s
  trapAmnt: 3862, // 128.72s
  trapFix3: 3959, // 131.96s
  trapOrder: 4004, // 133.48s
  trapWrongQ: 4056, // 135.19s
  trapFix4: 4150, // 138.35s
  exercise: 4182, // 139.39s
  exerciseAns: 4314, // 143.80s
  summary: 4366, // 145.54s
  sumForms: 4499, // 149.97s
  sumShort: 4578, // 152.59s
  comment: 4717, // 157.23s
  commentQ: 4802, // 160.06s
  commentMean: 4852, // 161.73s
  commentAsk: 4931, // 164.36s
  closing: 4970, // 165.66s
  clLike: 5138, // 171.28s
  clFollow: 5190, // 172.99s
  goodbye: 5258, // 175.28s
} as const;
export const G9P4_SCENES = [
  { id: 'hook', label: '1 hook', from: 0, durationInFrames: 297 },
  { id: 'rule', label: '2 rule', from: 297, durationInFrames: 363 },
  { id: 'p1Is', label: '3 phase1 am/is', from: 660, durationInFrames: 323 },
  { id: 'p1Are', label: '4 phase1 are', from: 983, durationInFrames: 186 },
  { id: 'sentA', label: '5 swap+careful', from: 1169, durationInFrames: 341 },
  { id: 'sentB', label: '6 zahra+upset', from: 1510, durationInFrames: 373 },
  { id: 'sentC', label: '7 names+it+you', from: 1883, durationInFrames: 359 },
  { id: 'shortI', label: '8 short I', from: 2242, durationInFrames: 289 },
  { id: 'shortIs', label: '9 short is', from: 2531, durationInFrames: 291 },
  { id: 'shortAre', label: '10 short are', from: 2822, durationInFrames: 450 },
  { id: 'contract', label: '11 contraction rule', from: 3272, durationInFrames: 362 },
  { id: 'traps', label: '12 traps', from: 3634, durationInFrames: 548 },
  { id: 'exercise', label: '13 exercise', from: 4182, durationInFrames: 184 },
  { id: 'summary', label: '14 summary', from: 4366, durationInFrames: 351 },
  { id: 'comment', label: '15 comment', from: 4717, durationInFrames: 253 },
  { id: 'closing', label: '16 closing', from: 4970, durationInFrames: 322 },
] as const;
export const G9P4_VIDEO_CONFIG = { id: 'ReelGrammar9L1Part4', durationInFrames: 5292, fps: G9P4_FPS, width: 1080, height: 1920 } as const;
// زیرنویس فارسی؛ فرم‌های انگلیسی روی کارت‌ها هستند تا برعکس نشوند
export const G9P4_NARRATION = defineNarrationScript([
  { id: 'hook1', startSec: 0.00, endSec: 3.48, text: "یعنی او مهربان است.", highlight: "مهربان است", speaker: 'hero' as const },
  { id: 'hook2', startSec: 3.48, endSec: 6.47, text: "حالا چطور بپرسیم: آیا او مهربان است؟", highlight: "آیا", speaker: 'hero' as const },
  { id: 'hook3', startSec: 6.47, endSec: 9.89, text: "قسمت چهار: سؤالی کردن و جواب کوتاه!", highlight: "سؤالی کردن", speaker: 'hero' as const },
  { id: 'rule1', startSec: 9.89, endSec: 14.69, text: "فعل می‌پره و میاد اول جمله، قبل از ضمیر.", highlight: "قبل از ضمیر", speaker: 'hero' as const },
  { id: 'rule2', startSec: 14.69, endSec: 18.11, text: "یعنی اول فعل، بعد ضمیر، بعد بقیه‌ی جمله.", highlight: "اول فعل", speaker: 'hero' as const },
  { id: 'rule3', startSec: 18.11, endSec: 22.01, text: "آخرش علامت سؤال می‌ذاریم و صدامون می‌ره بالا.", highlight: "علامت سؤال", speaker: 'hero' as const },
  { id: 'phase1', startSec: 22.01, endSec: 25.13, text: "اول فقط فرم‌ها رو ببین، بدون جمله‌ی طولانی.", highlight: "فرم‌ها", speaker: 'hero' as const },
  { id: 'amI', startSec: 25.13, endSec: 27.43, text: "یعنی آیا من هستم؟", highlight: "آیا من هستم", speaker: 'hero' as const },
  { id: 'isHe', startSec: 27.43, endSec: 29.20, text: "آیا او هست؟", highlight: "آیا او هست", speaker: 'hero' as const },
  { id: 'isShe', startSec: 29.20, endSec: 30.94, text: "آیا او هست؟", highlight: "آیا او هست", speaker: 'hero' as const },
  { id: 'isIt', startSec: 30.94, endSec: 32.77, text: "آیا آن هست؟", highlight: "آیا آن هست", speaker: 'hero' as const },
  { id: 'areWe', startSec: 32.77, endSec: 34.48, text: "آیا ما هستیم؟", highlight: "آیا ما هستیم", speaker: 'hero' as const },
  { id: 'areYou', startSec: 34.48, endSec: 36.97, text: "آیا تو هستی، یا شما هستید؟", highlight: "تو هستی", speaker: 'hero' as const },
  { id: 'areThey', startSec: 36.97, endSec: 38.96, text: "آیا آن‌ها هستند؟", highlight: "آیا آن‌ها هستند", speaker: 'hero' as const },
  { id: 'sentIntro', startSec: 38.96, endSec: 41.46, text: "حالا توی جمله: او مهربان است.", highlight: "توی جمله", speaker: 'hero' as const },
  { id: 'swap', startSec: 41.46, endSec: 45.91, text: "فعل می‌پره قبل از ضمیر: آیا او مهربان است؟", highlight: "قبل از ضمیر", speaker: 'hero' as const },
  { id: 'careful', startSec: 45.91, endSec: 50.32, text: "یعنی مراقب؛ آیا او مراقب است؟", highlight: "مراقب", speaker: 'hero' as const },
  { id: 'zahra', startSec: 50.32, endSec: 55.66, text: "یعنی پرحرف؛ آیا زهرا پرحرف است؟", highlight: "پرحرف", speaker: 'hero' as const },
  { id: 'zahraWhy', startSec: 55.66, endSec: 57.77, text: "یک نفره، پس فعل یک‌نفره میاد.", highlight: "یک نفره", speaker: 'hero' as const },
  { id: 'upset', startSec: 57.77, endSec: 62.76, text: "یعنی ناراحت؛ آیا آن‌ها ناراحت‌اند؟", highlight: "ناراحت", speaker: 'hero' as const },
  { id: 'twoNames', startSec: 62.76, endSec: 68.80, text: "دو اسم یعنی آن‌ها؛ آیا علی و زهرا ناراحت‌اند؟", highlight: "دو اسم", speaker: 'hero' as const },
  { id: 'itCold', startSec: 68.80, endSec: 71.79, text: "یعنی آیا هوا سرد است؟", highlight: "هوا سرد", speaker: 'hero' as const },
  { id: 'youStudents', startSec: 71.79, endSec: 74.74, text: "یعنی آیا شما دانش‌آموزید؟", highlight: "دانش‌آموزید", speaker: 'hero' as const },
  { id: 'shortIntro', startSec: 74.74, endSec: 80.34, text: "جواب کوتاه: بله یا نه، ضمیر و فعل؛ بقیه رو تکرار نمی‌کنیم.", highlight: "جواب کوتاه", speaker: 'hero' as const },
  { id: 'yesI', startSec: 80.34, endSec: 82.24, text: "یعنی بله، هستم.", highlight: "بله، هستم", speaker: 'hero' as const },
  { id: 'noI', startSec: 82.24, endSec: 84.36, text: "یعنی نه، نیستم.", highlight: "نه، نیستم", speaker: 'hero' as const },
  { id: 'yesHe', startSec: 84.36, endSec: 85.89, text: "بله، هست.", highlight: "بله، هست", speaker: 'hero' as const },
  { id: 'noHe', startSec: 85.89, endSec: 89.66, text: "نه، نیست؛ فرم دیگه‌اش هم درسته و هم‌معنیه.", highlight: "هم‌معنیه", speaker: 'hero' as const },
  { id: 'sheItShort', startSec: 89.66, endSec: 94.07, text: "برای اوی دختر و آن هم همینه.", highlight: "هم همینه", speaker: 'hero' as const },
  { id: 'weShort', startSec: 94.07, endSec: 98.99, text: "بله، هستیم؛ نه، نیستیم.", highlight: "هستیم", speaker: 'hero' as const },
  { id: 'youShort', startSec: 98.99, endSec: 103.80, text: "بله، هستی یا هستید؛ نه، نیستی یا نیستید.", highlight: "هستی یا هستید", speaker: 'hero' as const },
  { id: 'theyShort', startSec: 103.80, endSec: 109.06, text: "بله، هستند؛ نه، نیستند؛ فرم دیگه‌اش هم درسته.", highlight: "هستند", speaker: 'hero' as const },
  { id: 'yesNoContract', startSec: 109.06, endSec: 113.80, text: "با بله هیچ‌وقت مخفف نمی‌کنیم.", highlight: "مخفف نمی‌کنیم", speaker: 'hero' as const },
  { id: 'yesTrap', startSec: 113.80, endSec: 116.16, text: "این فرم غلطه؛ فرم درستش اینه.", highlight: "غلطه", speaker: 'hero' as const },
  { id: 'noContract', startSec: 116.16, endSec: 121.12, text: "با نه می‌تونیم مخفف کنیم.", highlight: "مخفف کنیم", speaker: 'hero' as const },
  { id: 'trapsIntro', startSec: 121.12, endSec: 125.77, text: "این غلطه؛ این ضمیر با فعل چندنفره میاد.", highlight: "غلطه", speaker: 'hero' as const },
  { id: 'trapAreHe', startSec: 125.77, endSec: 128.72, text: "این هم غلطه، چون او یک نفره.", highlight: "یک نفره", speaker: 'hero' as const },
  { id: 'trapAmnt', startSec: 128.72, endSec: 133.48, text: "این فرم اصلاً وجود نداره؛ فقط فرم درست اینه.", highlight: "وجود نداره", speaker: 'hero' as const },
  { id: 'trapOrder', startSec: 133.48, endSec: 139.39, text: "ترتیب رو قاطی نکن؛ فعل باید بیاد اول.", highlight: "اول", speaker: 'hero' as const },
  { id: 'exercise', startSec: 139.39, endSec: 143.80, text: "تمرین: بگو آیا آن‌ها ناراحت‌اند؟", highlight: "تمرین", speaker: 'hero' as const },
  { id: 'exerciseAns', startSec: 143.80, endSec: 145.54, text: "آفرین!", highlight: "آفرین", speaker: 'hero' as const },
  { id: 'summary1', startSec: 145.54, endSec: 149.97, text: "فعل قبل از ضمیر، آخر جمله علامت سؤال.", highlight: "یادت بمونه", speaker: 'hero' as const },
  { id: 'summary2', startSec: 149.97, endSec: 152.59, text: "فرم‌های سؤالی رو یادت بمونه.", highlight: "فرم‌های سؤالی", speaker: 'hero' as const },
  { id: 'summary3', startSec: 152.59, endSec: 157.23, text: "جواب کوتاه؛ با بله مخفف نمی‌کنیم.", highlight: "مخفف نمی‌کنیم", speaker: 'hero' as const },
  { id: 'comment1', startSec: 157.23, endSec: 161.73, text: "نوبت توئه! جواب منفی کوتاه رو کامل کن.", highlight: "نوبت توئه", speaker: 'hero' as const },
  { id: 'comment2', startSec: 161.73, endSec: 165.66, text: "یعنی نه، آن‌ها ناراحت نیستند؛ کامنت کن!", highlight: "کامنت کن", speaker: 'hero' as const },
  { id: 'closing1', startSec: 165.66, endSec: 171.28, text: "قسمت پنج: هست و هستند برای چیزها.", highlight: "قسمت پنج", speaker: 'hero' as const },
  { id: 'closing2', startSec: 171.28, endSec: 175.28, text: "لایک کن و برای قسمت پنج فالو کن!", highlight: "فالو کن", speaker: 'hero' as const },
  { id: 'goodbye', startSec: 175.28, endSec: 176.08, text: "می‌بینمت!", highlight: "می‌بینمت", speaker: 'hero' as const },
]);
