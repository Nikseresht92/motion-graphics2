import { defineNarrationScript } from '../../engine';
export const G9P4V2_FPS = 30;
// صدای Leda ساخته شد؛ بیت‌ها از ASR کلمه‌ای روی صدای نهایی (gen_storyboard.py). مدت 177.5 ثانیه (سقف ۱۷۹). مکث تمرین ۲٫۵ ثانیه قبل از جواب.
export const G9P4V2_BEATS = {
  hook: 1, // 0.02s
  hookQ: 104, // 3.48s
  hookTitle: 187, // 6.24s
  rule: 310, // 10.34s
  ruleSwap: 420, // 14.01s
  ruleFormula: 535, // 17.82s
  tailStays: 616, // 20.53s
  ruleQmark: 717, // 23.89s
  ruleRise: 797, // 26.57s
  phase1: 832, // 27.72s
  amI: 883, // 29.42s
  amIQ: 946, // 31.54s
  isHe: 1014, // 33.79s
  isHeQ: 1089, // 36.31s
  isShe: 1147, // 38.24s
  isSheQ: 1219, // 40.63s
  isIt: 1278, // 42.59s
  isItQ: 1342, // 44.72s
  areWe: 1405, // 46.83s
  areWeQ: 1468, // 48.92s
  areYou: 1531, // 51.02s
  areYouQ: 1618, // 53.93s
  areThey: 1713, // 57.10s
  areTheyQ: 1784, // 59.45s
  verbStays: 1857, // 61.90s
  capital: 1922, // 64.08s
  sentIntro: 2062, // 68.72s
  sentI: 2097, // 69.89s
  sentIQ: 2167, // 72.22s
  sentShe: 2231, // 74.37s
  sentSheQ: 2307, // 76.89s
  sentHe: 2375, // 79.18s
  sentHeStmt: 2426, // 80.87s
  sentHeQ: 2487, // 82.90s
  sentZahra: 2552, // 85.08s
  sentZahraStmt: 2608, // 86.94s
  sentZahraQ: 2691, // 89.71s
  zahraWhy: 2769, // 92.29s
  sentIt: 2857, // 95.22s
  sentItStmt: 2900, // 96.68s
  sentItQ: 2957, // 98.58s
  itWeather: 3023, // 100.78s
  sentWe: 3088, // 102.93s
  sentWeStmt: 3161, // 105.38s
  sentWeQ: 3245, // 108.17s
  sentYou: 3316, // 110.53s
  sentYouQ: 3392, // 113.06s
  sentThey: 3468, // 115.61s
  sentTheyStmt: 3516, // 117.21s
  sentTheyQ: 3586, // 119.53s
  sentNames: 3655, // 121.82s
  sentNamesQ: 3811, // 127.02s
  contractIntro: 3866, // 128.85s
  contractWrong: 3958, // 131.92s
  contractWhy: 4048, // 134.94s
  contractFix: 4114, // 137.13s
  contractFixQ: 4179, // 139.31s
  trapsStart: 4236, // 141.20s
  trapDo: 4264, // 142.12s
  trapVerb: 4307, // 143.57s
  trapVerbFix: 4355, // 145.18s
  trapVerb2: 4376, // 145.86s
  trapVerb2Fix: 4435, // 147.84s
  trapOrder: 4454, // 148.46s
  exercise: 4547, // 151.56s
  exerciseAns: 4692, // 156.41s
  summary: 4740, // 158.01s
  sumForms: 4832, // 161.07s
  sumContract: 4912, // 163.73s
  comment: 4971, // 165.70s
  commentQ: 5038, // 167.92s
  commentMean: 5082, // 169.40s
  closing: 5150, // 171.68s
  clLike: 5218, // 173.95s
  clFollow: 5226, // 174.20s
  goodbye: 5294, // 176.45s
} as const;
export const G9P4V2_SCENES = [
  { id: 'hook', label: '1 hook', from: 0, durationInFrames: 310 },
  { id: 'rule', label: '2 rule', from: 310, durationInFrames: 522 },
  { id: 'p1Am', label: '3 phase1 am', from: 832, durationInFrames: 182 },
  { id: 'p1Is', label: '4 phase1 is', from: 1014, durationInFrames: 391 },
  { id: 'p1Are', label: '5 phase1 are', from: 1405, durationInFrames: 657 },
  { id: 'sentA', label: '6 sent I+she', from: 2062, durationInFrames: 313 },
  { id: 'sentB', label: '7 sent he+zahra', from: 2375, durationInFrames: 482 },
  { id: 'sentC', label: '8 sent it+we', from: 2857, durationInFrames: 459 },
  { id: 'sentD', label: '9 sent you+they', from: 3316, durationInFrames: 339 },
  { id: 'sentNames', label: '10 sent names', from: 3655, durationInFrames: 211 },
  { id: 'contract', label: '11 contraction trap', from: 3866, durationInFrames: 370 },
  { id: 'traps', label: '12 traps', from: 4236, durationInFrames: 311 },
  { id: 'exercise', label: '13 exercise', from: 4547, durationInFrames: 193 },
  { id: 'summary', label: '14 summary', from: 4740, durationInFrames: 231 },
  { id: 'comment', label: '15 comment', from: 4971, durationInFrames: 179 },
  { id: 'closing', label: '16 closing', from: 5150, durationInFrames: 175 },
] as const;
export const G9P4V2_VIDEO_CONFIG = { id: 'ReelGrammar9L1Part4V2', durationInFrames: 5325, fps: G9P4V2_FPS, width: 1080, height: 1920 } as const;
// زیرنویس فارسی؛ فرم‌های انگلیسی روی کارت‌ها هستند تا برعکس نشوند
export const G9P4V2_NARRATION = defineNarrationScript([
  { id: 'hook1', startSec: 0.02, endSec: 3.48, text: "یعنی او مهربان است.", highlight: "مهربان است", speaker: 'hero' as const },
  { id: 'hook2', startSec: 3.48, endSec: 6.24, text: "حالا بپرسیم: آیا او مهربان است؟", highlight: "آیا", speaker: 'hero' as const },
  { id: 'hook3', startSec: 6.24, endSec: 10.34, text: "قسمت چهار: فقط سؤالی کردن، آروم و کامل.", highlight: "فقط سؤالی کردن", speaker: 'hero' as const },
  { id: 'rule1', startSec: 10.34, endSec: 13.83, text: "کلمه‌ی جدیدی اضافه نمی‌کنیم.", highlight: "جای فعل و ضمیر", speaker: 'hero' as const },
  { id: 'rule2', startSec: 13.83, endSec: 17.82, text: "فعل می‌پره اول جمله، قبل از ضمیر.", highlight: "قبل از ضمیر", speaker: 'hero' as const },
  { id: 'rule3', startSec: 17.82, endSec: 20.53, text: "اول فعل، بعد ضمیر، بعد بقیه‌ی جمله.", highlight: "اول فعل", speaker: 'hero' as const },
  { id: 'tailStays', startSec: 20.53, endSec: 23.89, text: "بقیه‌ی جمله سر جاش می‌مونه.", highlight: "سر جاش می‌مونه", speaker: 'hero' as const },
  { id: 'rule4', startSec: 23.89, endSec: 27.72, text: "علامت سؤال؛ صدا آخر سؤال می‌ره بالا.", highlight: "علامت سؤال", speaker: 'hero' as const },
  { id: 'phase1', startSec: 27.72, endSec: 29.42, text: "اول فقط فرم‌های کوتاه.", highlight: "فرم‌های کوتاه", speaker: 'hero' as const },
  { id: 'amI', startSec: 29.42, endSec: 33.79, text: "یعنی آیا من هستم؟", highlight: "آیا من هستم", speaker: 'hero' as const },
  { id: 'isHe', startSec: 33.79, endSec: 38.24, text: "یعنی آیا او هست؟", highlight: "آیا او هست", speaker: 'hero' as const },
  { id: 'isShe', startSec: 38.24, endSec: 42.59, text: "یعنی آیا او هست؟", highlight: "آیا او هست", speaker: 'hero' as const },
  { id: 'isIt', startSec: 42.59, endSec: 46.83, text: "یعنی آیا آن هست؟", highlight: "آیا آن هست", speaker: 'hero' as const },
  { id: 'areWe', startSec: 46.83, endSec: 51.02, text: "یعنی آیا ما هستیم؟", highlight: "آیا ما هستیم", speaker: 'hero' as const },
  { id: 'areYou', startSec: 51.02, endSec: 57.10, text: "یعنی آیا تو هستی یا شما هستید؟", highlight: "تو هستی", speaker: 'hero' as const },
  { id: 'areThey', startSec: 57.10, endSec: 61.90, text: "یعنی آیا آن‌ها هستند؟", highlight: "آیا آن‌ها هستند", speaker: 'hero' as const },
  { id: 'verbStays', startSec: 61.90, endSec: 64.08, text: "فعل عوض نشد؛ فقط رفت اول جمله.", highlight: "عوض نشد", speaker: 'hero' as const },
  { id: 'capital', startSec: 64.08, endSec: 68.72, text: "فعل بزرگ، ضمیر کوچیک؛ I و اسم بزرگ.", highlight: "حرف بزرگ", speaker: 'hero' as const },
  { id: 'sentIntro', startSec: 68.72, endSec: 69.89, text: "حالا توی جمله‌ی کامل.", highlight: "جمله‌ی کامل", speaker: 'hero' as const },
  { id: 'sentI', startSec: 69.89, endSec: 74.37, text: "یعنی آیا من مهربانم؟", highlight: "آیا من مهربانم", speaker: 'hero' as const },
  { id: 'sentShe', startSec: 74.37, endSec: 79.18, text: "یعنی آیا او مهربان است؟", highlight: "آیا او مهربان است", speaker: 'hero' as const },
  { id: 'sentHe', startSec: 79.18, endSec: 85.08, text: "یعنی آیا او مراقب است؟", highlight: "آیا او مراقب است", speaker: 'hero' as const },
  { id: 'sentZahra', startSec: 85.08, endSec: 92.29, text: "یعنی آیا زهرا پرحرف است؟", highlight: "آیا زهرا پرحرف است", speaker: 'hero' as const },
  { id: 'zahraWhy', startSec: 92.29, endSec: 95.22, text: "یک نفره؛ فعل میاد قبل از اسمش.", highlight: "قبل از اسمش", speaker: 'hero' as const },
  { id: 'sentIt', startSec: 95.22, endSec: 100.78, text: "یعنی آیا هوا سرد است؟", highlight: "آیا هوا سرد است", speaker: 'hero' as const },
  { id: 'itWeather', startSec: 100.78, endSec: 102.93, text: "برای هوا از it استفاده می‌کنیم.", highlight: "هوا", speaker: 'hero' as const },
  { id: 'sentWe', startSec: 102.93, endSec: 110.53, text: "یعنی آیا ما دانش‌آموزیم؟", highlight: "آیا ما دانش‌آموزیم", speaker: 'hero' as const },
  { id: 'sentYou', startSec: 110.53, endSec: 115.61, text: "یعنی آیا شما دانش‌آموزید؟", highlight: "آیا شما دانش‌آموزید", speaker: 'hero' as const },
  { id: 'sentThey', startSec: 115.61, endSec: 121.82, text: "یعنی آیا آن‌ها ناراحت‌اند؟", highlight: "آیا آن‌ها ناراحت‌اند", speaker: 'hero' as const },
  { id: 'sentNames', startSec: 121.82, endSec: 128.85, text: "یعنی آیا علی و زهرا ناراحت‌اند؟", highlight: "آیا علی و زهرا", speaker: 'hero' as const },
  { id: 'contractIntro', startSec: 128.85, endSec: 131.92, text: "دام مخفف: این جمله‌ی خبریه.", highlight: "دام مخفف", speaker: 'hero' as const },
  { id: 'contractWrong', startSec: 131.92, endSec: 134.94, text: "فقط علامت سؤال گذاشتن غلطه.", highlight: "غلطه", speaker: 'hero' as const },
  { id: 'contractWhy', startSec: 134.94, endSec: 137.13, text: "فعل چسبیده؛ نمی‌تونه بپره اول.", highlight: "چسبیده به ضمیر", speaker: 'hero' as const },
  { id: 'contractFix', startSec: 137.13, endSec: 141.20, text: "اول باز کن، بعد فعل رو بیار اول.", highlight: "اول باز کن", speaker: 'hero' as const },
  { id: 'trapDo', startSec: 141.20, endSec: 143.57, text: "اضافه نکن؛ فعل خودش میاد اول.", highlight: "خودش میاد اول", speaker: 'hero' as const },
  { id: 'trapVerb', startSec: 143.57, endSec: 145.86, text: "این ضمیر فعل چندنفره می‌خواد.", highlight: "فعل چندنفره", speaker: 'hero' as const },
  { id: 'trapVerb2', startSec: 145.86, endSec: 148.46, text: "او یک نفره.", highlight: "یک نفره", speaker: 'hero' as const },
  { id: 'trapOrder', startSec: 148.46, endSec: 151.56, text: "ترتیب خبری سؤال نمی‌سازه.", highlight: "سؤال نمی‌سازه", speaker: 'hero' as const },
  { id: 'exercise', startSec: 151.56, endSec: 156.41, text: "تمرین! بلند بگو: آیا آن‌ها ناراحت‌اند؟", highlight: "تمرین", speaker: 'hero' as const },
  { id: 'exerciseAns', startSec: 156.41, endSec: 158.01, text: "آفرین! آیا آن‌ها ناراحت‌اند؟", highlight: "آفرین", speaker: 'hero' as const },
  { id: 'summary1', startSec: 158.01, endSec: 161.07, text: "فعل اول، بعد ضمیر یا اسم، آخرش علامت سؤال.", highlight: "یادت بمونه", speaker: 'hero' as const },
  { id: 'summary2', startSec: 161.07, endSec: 163.73, text: "فرم‌های سؤالی رو یادت بمونه.", highlight: "فرم‌های سؤالی", speaker: 'hero' as const },
  { id: 'summary3', startSec: 163.73, endSec: 165.70, text: "مخفف رو اول باز کن.", highlight: "اول بازش کن", speaker: 'hero' as const },
  { id: 'comment1', startSec: 165.70, endSec: 169.40, text: "نوبت توئه! جای خالی رو کامل کن.", highlight: "جای خالی", speaker: 'hero' as const },
  { id: 'comment2', startSec: 169.40, endSec: 171.68, text: "یعنی آیا آن‌ها ناراحت‌اند؟ کامنت کن!", highlight: "کامنت کن", speaker: 'hero' as const },
  { id: 'closing1', startSec: 171.68, endSec: 173.95, text: "قسمت پنج: هست و هستند برای چیزها.", highlight: "قسمت پنج", speaker: 'hero' as const },
  { id: 'closing2', startSec: 173.95, endSec: 176.45, text: "لایک و فالو کن تا قسمت پنج رو از دست ندی!", highlight: "فالو کن", speaker: 'hero' as const },
  { id: 'goodbye', startSec: 176.45, endSec: 177.19, text: "می‌بینمت!", highlight: "می‌بینمت", speaker: 'hero' as const },
]);
