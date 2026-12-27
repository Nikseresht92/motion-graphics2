import { defineNarrationScript } from '../../engine';
export const G9P8_FPS=30;
// نسخه آماده ساخت صدای نهایی (صدای فعلی قدیمی و ناهماهنگ با متن تازه است؛ در index پخش نمی‌شود).
// حرکت توکن‌ها عمداً کند است؛ صدای آینده باید با تصویر هماهنگ، بدون بریدگی و با مکث فقط در مرز طبیعی جمله ساخته شود.
// مکث تمرین دقیق ۲٫۵ ثانیه سکوت؛ کلمه جواب هنگام نشستن توکن گفته می‌شود؛ زیرنویس کامل بعد از کامل‌شدن جواب.
export const G9P8_BEATS={decl:0,declPron:70,declVerb:118,declComp:159,declEn:205,declFa:255,swap:294,swapMove:327,question:423,questionFa:465,answerIntro:523,decision:626,decisionSame:665,decisionDiff:705,yesNoIntro:746,comma:867,returnRule:917,guidedYes:1045,guidedYesFa:1071,yesRule:1113,yesNoContr:1166,negIntro:1202,negQ:1242,negQFa:1278,noRule:1320,noAttach:1346,guidedNo:1447,guidedNoFa:1484,intro:1522,posLabel:1598,p1q:1651,p1a:1781,p2q:1823,p2a:1947,p3q:1989,p3a:2117,p4q:2159,p4a:2290,negLabel:2332,n1q:2372,n1a:2500,n2q:2560,n2a:2684,n3q:2744,n3a:2870,n4q:2930,n4a:3063,thereIntro:3123,thereLike:3190,thereYesNo:3237,thereComma:3282,thereFormula:3327,therePron:3327,thereVerbSay:3359,thereVerb:3363,thereDecision:3435,thereExists:3460,thereAbsent:3485,tg1q:3510,tg1Fa:3542,tg1a:3592,tg1aFa:3717,tg2q:3762,tg2Fa:3795,tg2a:3846,tg2aFa:3951,therePred:3999,tp1q:4038,tp1a:4169,tp2q:4271,tp2a:4397,summary:4517,sumComma:4583,sumPron:4628,sumVerb:4673,sumYes:4748,sumNo:4810,comment:4902,commentFa:4944,commentWrite:4998,next:5073,youChip:5107,namesChip:5116,nextQ:5128,follow:5173,bye:5217,end:5263} as const;
export const G9P8_SCENES=[{id:'main',label:'ReelGrammar9L1Part8',from:0,durationInFrames:5263}] as const;
export const G9P8_VIDEO_CONFIG={id:'ReelGrammar9L1Part8',durationInFrames:5263,fps:G9P8_FPS,width:1080,height:1920} as const;
const L=(id:string,startSec:number,endSec:number,text:string,chunks:string[],chunkStarts:number[])=>({id,startSec,endSec,text,chunks,chunkStarts,speaker:'hero' as const});
const G9P8_LINES=[
L('decl',0.00,9.79,'جمله خبری اینجوری ساخته می\u200cشه: ضمیر یا فاعل، بعد فعل to be، بعد ادامه جمله: She is a student. او یک دانش\u200cآموزه.',['جمله خبری اینجوری ساخته می\u200cشه:', 'ضمیر یا فاعل،', 'بعد فعل to be،', 'بعد ادامه جمله:', 'She is a student.', 'او یک دانش\u200cآموزه.'],[0, 2.35, 3.95, 5.29, 6.82, 8.5]),
L('swap',9.79,17.44,'برای سوالی کردنش، جای فعل to be و ضمیر یا فاعل عوض می\u200cشه: Is she a student؟ آیا او یک دانش\u200cآموز است؟',['برای سوالی کردنش،', 'جای فعل to be و ضمیر یا فاعل', 'عوض می\u200cشه:', 'Is she a student؟', 'آیا او یک دانش\u200cآموز است؟'],[9.79, 10.9, 12.99, 14.1, 15.5]),
L('answerIntro',17.44,20.87,'حالا چطور به این سؤال جواب کوتاه Yes/No بدهیم؟',['حالا چطور به این سؤال','جواب کوتاه Yes/No بدهیم؟'],[17.44,18.57]),
L('decision',20.87,24.87,'اول واقعیت و سؤال را مقایسه کن. یکی‌ان؟ Yes. یکی نیستن؟ No.',['اول واقعیت و سؤال را مقایسه کن.', 'یکی‌ان؟ Yes.', 'یکی نیستن؟ No.'],[20.87, 22.17, 23.5]),
L('answerMethod',24.87,37.1,'اول Yes یا No میاد؛ Yes یعنی بله و No یعنی خیر. بعد یک کاما می\u200cذاریم. بعد جای ضمیر و همان فعل to be موجود در سؤال را جابه\u200cجا می\u200cکنیم: Yes, she is؛ بله، هست.',['اول Yes یا No میاد؛','Yes یعنی بله و No یعنی خیر.','بعد یک کاما می\u200cذاریم.','بعد جای ضمیر و همان فعل to be','موجود در سؤال را جابه\u200cجا می\u200cکنیم:','Yes,','she is؛ بله، هست.'],[24.87,26.54,28.89,30.56,32.45,34.83,34.9]),
L('yes',37.10,40.05,'تو Yes فعل کامل میاد؛ مخفف نمیاد.',['تو Yes فعل کامل میاد؛', 'مخفف نمیاد.'],[37.1, 38.87]),
L('neg',40.05,50.72,'حالا جواب منفی: Is she a teacher؟ آیا او یک معلمه؟ تو No معمولاً not به فعل می\u200cچسبه و شکل کوتاه منفی ساخته می\u200cشه: No, she isn\'t؛ نه، نیست.',['حالا جواب منفی:', 'Is she a teacher؟', 'آیا او یک معلمه؟', 'تو No معمولاً not به فعل می\u200cچسبه', 'و شکل کوتاه منفی ساخته می\u200cشه:', 'No,', 'she isn\'t؛ نه، نیست.'],[40.05, 41.41, 42.59, 43.98, 46.19, 48.25, 49.23]),
L('intro',50.72,55.03,'حالا نوبت توئه؛ قبل از من جواب بده. اول جواب\u200cهای مثبت:',['حالا نوبت توئه؛', 'قبل از من جواب بده.', 'اول جواب\u200cهای مثبت:'],[50.72, 51.55, 53.27]),
L('p1',55.03,60.76,'Is he a student؟ Yes, he is.',['Is he a student؟', 'Yes,', 'he is.'],[55.03, 59.36, 59.77]),
L('p2',60.76,66.30,'Is it a book؟ Yes, it is.',['Is it a book؟', 'Yes,', 'it is.'],[60.76, 64.9, 65.3]),
L('p3',66.30,71.96,'Are we students؟ Yes, we are.',['Are we students؟', 'Yes,', 'we are.'],[66.3, 70.56, 70.97]),
L('p4',71.96,77.74,'Are they students؟ Yes, they are.',['Are they students؟', 'Yes,', 'they are.'],[71.96, 76.34, 76.73]),
L('negLabel',77.74,79.08,'حالا جواب\u200cهای منفی:',['حالا جواب\u200cهای منفی:'],[77.74]),
L('n1',79.08,85.34,'Is he a teacher؟ No, he isn\'t.',['Is he a teacher؟', 'No,', 'he isn\'t.'],[79.08, 83.34, 84.33]),
L('n2',85.34,91.47,'Is it a pen؟ No, it isn\'t.',['Is it a pen؟', 'No,', 'it isn\'t.'],[85.34, 89.47, 90.47]),
L('n3',91.47,97.66,'Are we teachers؟ No, we aren\'t.',['Are we teachers؟', 'No,', 'we aren\'t.'],[91.47, 95.66, 96.67]),
L('n4',97.66,104.11,'Are they teachers؟ No, they aren\'t.',['Are they teachers؟', 'No,', 'they aren\'t.'],[97.66, 102.11, 103.1]),
L('there',104.11,114.48,'حالا سؤال\u200cهایی که با there ساخته می\u200cشن. با there هم همین کارو می\u200cکنیم: Yes یا No، یک کاما، جابه\u200cجا کردن there و همان فعل to be موجود در سؤال.',['حالا سؤال\u200cهایی که با there ساخته می\u200cشن.', 'با there هم همین کارو می\u200cکنیم:', 'Yes یا No،', 'یک کاما،', 'جابه\u200cجا کردن there', 'و همان فعل to be موجود در سؤال.'],[104.11, 106.34, 107.89, 109.38, 110.88, 111.97]),
L('thereDecision',114.48,116.98,'اگر هست، Yes؛ اگر نیست، No.',['اگر هست، Yes؛', 'اگر نیست، No.'],[114.48, 115.73]),
L('tg1',116.98,125.40,'Is there a book؟ آیا یک کتاب وجود دارد؟ Yes, there is؛ بله، وجود دارد.',['Is there a book؟', 'آیا یک کتاب وجود دارد؟', 'Yes,', 'there is؛ بله، وجود دارد.'],[116.98, 118.06, 119.73, 123.90]),
L('tg2',125.40,133.30,'Is there a pen؟ آیا یک خودکار وجود دارد؟ No, there isn\'t؛ نه، وجود ندارد.',['Is there a pen؟', 'آیا یک خودکار وجود دارد؟', 'No,', 'there isn\'t؛ نه، وجود ندارد.'],[125.40, 126.51, 128.21, 131.70]),
L('therePred',133.31,134.59,'حالا نوبت توئه.',['حالا نوبت توئه.'],[133.31]),
L('tp1',134.59,142.37,'Are there books؟ Yes, there are.',['Are there books؟', 'Yes,', 'there are.'],[134.59, 138.97, 141.23]),
L('tp2',142.38,150.57,'Are there pens؟ No, there aren\'t.',['Are there pens؟', 'No,', 'there aren\'t.'],[142.37, 146.57, 149.85]),
L('summary',150.58,163.39,'جمع\u200cبندی: Yes یا No، یک کاما، همان ضمیر یا there، همان فعل to be سؤال. تو Yes فعل کامل میاد؛ تو No معمولاً شکل کوتاه منفی.',['جمع\u200cبندی: Yes یا No،', 'یک کاما،', 'همان ضمیر یا there،', 'همان فعل to be سؤال.', 'تو Yes فعل کامل میاد؛', 'تو No معمولاً شکل کوتاه منفی.'],[150.58, 152.77, 154.27, 155.75, 158.26, 160.33]),
L('comment',163.39,169.10,'Are there teachers؟ معلم\u200cهایی هستن؟ جواب منفی کوتاه رو تو کامنت بنویس.',['Are there teachers؟', 'معلم\u200cهایی هستن؟', 'جواب منفی کوتاه رو', 'تو کامنت بنویس.'],[163.39, 164.80, 166.61, 167.65]),
L('next',169.10,172.42,'قسمت بعد: you و اسم\u200cها تو جواب چی می\u200cشن؟',['قسمت بعد:', 'you و اسم\u200cها', 'تو جواب چی می\u200cشن؟'],[169.10, 170.24, 170.94]),
L('follow',172.42,173.91,'لایک و فالو یادت نره.',['لایک و فالو یادت نره.'],[172.42]),
L('bye',173.91,175.42,'می\u200cبینمت!',['می\u200cبینمت!'],[173.91]),
] as const;
export const G9P8_NARRATION=defineNarrationScript([...G9P8_LINES]);
export const G9P8_SUBTITLES=G9P8_LINES.map(({startSec,endSec,text,chunks,chunkStarts})=>({startSec,endSec,text,chunks:[...chunks],chunkStarts:[...chunkStarts]}));
