import { defineNarrationScript } from '../../engine';

export const G9P8V3_FPS = 30;

// v3: روایت ساده‌شده برای دانش‌آموز ضعیف پایه نهم (درس ۱ کتاب Prospect 3)
// محور واحد: «ترفند برعکس‌کن دو کلمه اول!»
// محدوده قسمت ۸: فقط ضمیرهای بجز you (he, she, it, we, they) + there is / there are.
// you و اسم‌ها (Ali, Zahra, ...) در قسمت ۹ آموزش داده می‌شوند.
// آماده ساخت صدای نهایی؛ صدا عمداً هنوز متصل نشده است.
export const G9P8V3_BEATS = {
  // قلاب: فقط ۲ کلمه اول را ببین (0 - 8s)
  hook: 0,
  hookSpot: 75,
  hookPromise: 165,

  // آموزش Yes روی Is he clever? (8 - 22s)
  yesBuild: 240,
  yesWord: 276,
  commaYes: 312,
  pronYes: 330,
  yesRule: 510,
  noContr: 555,

  // آموزش No روی Is she shy? + نکته کتاب (22 - 36s)
  noBuild: 660,
  noWord: 696,
  commaNo: 732,
  pronNo: 750,
  notRule: 870,
  bookNote: 930,

  // کارت فرمول برعکس‌کن (36 - 43s)
  formula: 1080,
  formulaFlip: 1125,
  formulaNo: 1195,

  // تمرین‌های سریع ۴گانه با واژگان درس ۱ (43 - 77s)
  practiceIntro: 1290,
  ex0: 1350, // Is it red? -> Yes, it is.
  ex1: 1590, // Is he rude? -> No, he isn't.
  ex2: 1830, // Are they neat? -> Yes, they are.
  ex3: 2070, // Are we nervous? -> No, we aren't.

  // there is / there are با همان ترفند + تله امتحانی (77 - 97.5s)
  thereIntro: 2310,
  thereYes: 2460,
  thereTrap: 2635,
  thereNo: 2725,

  // ۲ تمرین there (97.5 - 115.5s)
  therePractice: 2925,
  thereEx0: 2985, // Are there two books? -> Yes, there are.
  thereEx1: 3225, // Are there pens? -> No, there aren't.

  // برگه تقلب + کامنت + معرفی قسمت ۹ + پایان (115.5 - 135.5s)
  summary: 3465,
  sum1: 3480,
  sum2: 3520,
  sum3: 3560,
  sumBadges: 3600,
  comment: 3675,
  commentFa: 3720,
  commentWrite: 3765,
  next: 3840,
  youChip: 3860,
  namesChip: 3882,
  follow: 3925,
  bye: 4005,
  end: 4065,
} as const;

export const G9P8V3_SCENES = [
  { id: 'main', label: 'ReelGrammar9L1Part8V3', from: 0, durationInFrames: 4065 },
] as const;

export const G9P8V3_VIDEO_CONFIG = {
  id: 'ReelGrammar9L1Part8V3',
  durationInFrames: 4065,
  fps: G9P8V3_FPS,
  width: 1080,
  height: 1920,
} as const;

const L = (
  id: string,
  startSec: number,
  endSec: number,
  text: string,
  chunks: string[],
  chunkStarts: number[]
) => ({ id, startSec, endSec, text, chunks, chunkStarts, speaker: 'hero' as const });

const G9P8V3_LINES = [
  L(
    'hook',
    0.0,
    8.0,
    'یه ترفند خیلی ساده برای جواب کوتاه! اصلاً لازم نیست کل سؤال رو بخونی؛ فقط دو کلمه اول رو ببین!',
    ['یه ترفند خیلی ساده برای جواب کوتاه!', 'اصلاً لازم نیست کل سؤال رو بخونی؛', 'فقط دو کلمه اول رو ببین!'],
    [0.0, 2.5, 5.5]
  ),
  L(
    'yesBuild',
    8.0,
    17.0,
    'مثلاً Is he clever؟ اگه جواب بله هست: اول Yes و کاما. بعد همین دو کلمه اول رو برعکس کن: he is.',
    ['مثلاً Is he clever؟', 'اگه جواب بله هست: اول Yes و کاما.', 'بعد دو کلمه اول رو برعکس کن:', 'Yes, he is.'],
    [8.0, 9.2, 11.0, 14.4]
  ),
  L(
    'yesRule',
    17.0,
    22.0,
    'حواست باشه! تو Yes هیچ‌وقت مخفف نکن؛ Yes, he\'s غلطه!',
    ['حواست باشه! تو Yes مخفف نکن؛', 'Yes, he\'s غلطه!'],
    [17.0, 18.5]
  ),
  L(
    'noBuild',
    22.0,
    31.0,
    'حالا Is she shy؟ اگه جواب نه هست: اول No و کاما. باز هم برعکس کن: she is. بعد فقط n\'t رو بچسبون: No, she isn\'t.',
    ['حالا Is she shy؟', 'اگه جواب نه هست: اول No و کاما.', 'باز هم برعکس کن: she is.', 'بعد فقط n\'t بچسبون: No, she isn\'t.'],
    [22.0, 23.2, 25.0, 29.0]
  ),
  L(
    'bookNote',
    31.0,
    36.0,
    'راستی تو کتاب شکل she\'s not یا he\'s not هم اومده؛ هر دو درسته، اما همین isn\'t آسون‌تره!',
    ['تو کتاب she\'s not / he\'s not هم هست؛', 'هر دو درسته، همین isn\'t آسون‌تره!'],
    [31.0, 33.4]
  ),
  L(
    'formula',
    36.0,
    43.0,
    'پس فرمول همیشه همینه: Yes یا No و کاما، بعد کلمه دوم، بعد کلمه اول؛ و برای No یه n\'t آخرش!',
    ['پس فرمول همیشه همینه:', 'اول کلمه دوم، بعد کلمه اول!', 'و برای No یه n\'t آخرش!'],
    [36.0, 37.5, 39.8]
  ),
  L(
    'practiceIntro',
    43.0,
    45.0,
    'حالا نوبت توئه؛ سریع جواب بده!',
    ['حالا نوبت توئه؛ سریع جواب بده!'],
    [43.0]
  ),
  L(
    'ex1',
    45.0,
    53.0,
    'با Yes: Is it red؟ Yes, it is.',
    ['با Yes: Is it red؟', 'آیا قرمزه؟', 'Yes, it is.'],
    [45.0, 46.6, 49.6]
  ),
  L(
    'ex2',
    53.0,
    61.0,
    'با No: Is he rude؟ No, he isn\'t.',
    ['با No: Is he rude؟', 'آیا بی‌ادبه؟', 'No, he isn\'t.'],
    [53.0, 54.6, 57.6]
  ),
  L(
    'ex3',
    61.0,
    69.0,
    'با Yes: Are they neat؟ Yes, they are.',
    ['با Yes: Are they neat؟', 'آیا مرتبن؟', 'Yes, they are.'],
    [61.0, 62.6, 65.6]
  ),
  L(
    'ex4',
    69.0,
    77.0,
    'با No: Are we nervous؟ No, we aren\'t.',
    ['با No: Are we nervous؟', 'آیا مضطربیم؟', 'No, we aren\'t.'],
    [69.0, 70.6, 73.6]
  ),
  L(
    'thereIntro',
    77.0,
    82.0,
    'حالا Is there a computer؟ هیچ قانون جدیدی نداره! باز هم فقط دو کلمه اول: Is و there!',
    ['حالا Is there a computer؟', 'باز هم فقط دو کلمه اول: Is و there!'],
    [77.0, 79.4]
  ),
  L(
    'thereYes',
    82.0,
    87.8,
    'برای Yes دو تاش رو برعکس کن: Yes, there is.',
    ['برای Yes برعکس کن:', 'Yes, there is.'],
    [82.0, 84.5]
  ),
  L(
    'thereTrap',
    87.8,
    90.8,
    'تله امتحانی! ننویس Yes, it is؛ همون there می‌مونه!',
    ['تله امتحانی: ننویس Yes, it is!'],
    [87.8]
  ),
  L(
    'thereNo',
    90.8,
    97.5,
    'و برای No فقط n\'t بچسبون: No, there isn\'t.',
    ['و برای No فقط n\'t بچسبون:', 'No, there isn\'t.'],
    [90.8, 94.0]
  ),
  L(
    'therePractice',
    97.5,
    99.5,
    'حالا ۲ تا تمرین there!',
    ['حالا ۲ تا تمرین there!'],
    [97.5]
  ),
  L(
    'thereEx1',
    99.5,
    107.5,
    'با Yes: Are there two books؟ Yes, there are.',
    ['با Yes: Are there two books؟', 'آیا دو تا کتاب هست؟', 'Yes, there are.'],
    [99.5, 101.1, 104.1]
  ),
  L(
    'thereEx2',
    107.5,
    115.5,
    'با No: Are there any pens؟ No, there aren\'t.',
    ['با No: Are there any pens؟', 'آیا هیچ خودکاری هست؟', 'No, there aren\'t.'],
    [107.5, 109.1, 112.1]
  ),
  L(
    'summary',
    115.5,
    122.5,
    'خلاصه کل درس: دو کلمه اول رو برعکس کن! Yes کامل می‌مونه، No آخرش n\'t می‌گیره، there هم همون there می‌مونه.',
    ['خلاصه: دو کلمه اول رو برعکس کن!', 'Yes کامل، No با n\'t،', 'و there همون there می‌مونه!'],
    [115.5, 117.8, 120.0]
  ),
  L(
    'comment',
    122.5,
    128.0,
    'Is there an eraser؟ جواب منفی کوتاه رو تو کامنت بنویس!',
    ['Is there an eraser؟', 'آیا یک پاک‌کن هست؟', 'جواب منفی کوتاه رو تو کامنت بنویس!'],
    [122.5, 124.0, 125.5]
  ),
  L(
    'next',
    128.0,
    133.5,
    'قسمت بعد: you و اسم‌ها مثل Ali و Zahra تو جواب چی می‌شن؟ لایک و فالو یادت نره.',
    ['قسمت بعد: you و اسم‌ها', 'مثل Ali و Zahra چی می‌شن؟', 'لایک و فالو یادت نره!'],
    [128.0, 129.4, 130.8]
  ),
  L(
    'bye',
    133.5,
    135.5,
    'می‌بینمت!',
    ['می‌بینمت!'],
    [133.5]
  ),
] as const;

export const G9P8V3_NARRATION = defineNarrationScript([...G9P8V3_LINES]);
export const G9P8V3_SUBTITLES = G9P8V3_LINES.map(
  ({ startSec, endSec, text, chunks, chunkStarts }) => ({
    startSec,
    endSec,
    text,
    chunks: [...chunks],
    chunkStarts: [...chunkStarts],
  })
);
