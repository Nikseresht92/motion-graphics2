import { defineNarrationScript } from '../../engine';
export const G9P8_FPS=30;
// نسخه ۹ (ترتیب محمد): آموزش کامل اول، پیش‌بینی بعد؛ ضمیرهای آسان، بعد بخش جدا There با فرمول خودش.
// جمله خبری → جابه‌جایی فعل to be و ضمیر در سؤال →
// برگشتن ضمیر و همان فعل در جواب کوتاه (Yes فعل کامل/مخفف نمیاد، No معمولاً not می‌چسبد) →
// مثال راهنمای مثبت و منفی → هشت پیش‌بینی ۲٫۵ ثانیه‌ای فقط با he/she/it/we/they.
// صدای یکپارچه تازه Leda؛ بعد از هر جواب ۲ ثانیه سکوت تا حرکت توکن‌ها آرام و کامل دیده شود.
// زیرنویس جواب با نشستن توکن‌ها می‌آید، نه جلوتر. فرمول یکدست بدون there.
export const G9P8_BEATS={decl:0,declEn:26,declFa:80,swap:130,swapMove:147,question:207,questionFa:254,answerIntro:296,returnRule:340,guidedYes:430,guidedYesFa:466,yesRule:489,yesNoContr:536,negIntro:566,negQ:600,negQFa:640,noRule:685,noAttach:752,guidedNo:802,guidedNoFa:842,intro:865,posLabel:921,p1q:965,p1a:1072,p2q:1175,p2a:1254,p3q:1336,p3a:1440,p4q:1523,p4a:1633,negLabel:1716,n1q:1751,n1a:1857,n2q:1940,n2a:2046,n3q:2129,n3a:2231,n4q:2334,n4a:2440,thereIntro:2538,thereLike:2569,thereFormula:2644,thereVerb:2687,tg1q:2756,tg1Fa:2786,tg1a:2821,tg1aFa:2861,tg2q:2907,tg2Fa:2938,tg2a:2982,tg2aFa:3032,therePred:3074,tp1q:3124,tp1a:3230,tp2q:3330,tp2a:3434,summary:3530,sumPron:3597,sumVerb:3637,sumYes:3683,sumNo:3742,comment:3813,commentFa:3849,commentWrite:3895,next:3979,nextQ:4033,follow:4075,bye:4124,end:4162} as const;
export const G9P8_SCENES=[{id:'main',label:'ReelGrammar9L1Part8',from:0,durationInFrames:4162}] as const;
export const G9P8_VIDEO_CONFIG={id:'ReelGrammar9L1Part8',durationInFrames:4162,fps:G9P8_FPS,width:1080,height:1920} as const;
const L=(id:string,startSec:number,endSec:number,text:string,chunks:string[],chunkStarts:number[])=>({id,startSec,endSec,text,chunks,chunkStarts,speaker:'hero' as const});
const G9P8_LINES=[
L('decl',0,4.32,'جمله خبری: She is a student. او دانش‌آموزه.',['جمله خبری:','She is a student.','او دانش‌آموزه.'],[0,0.86,2.66]),
L('swap',4.32,9.86,'تو سؤال، فعل to be و ضمیر جابه‌جا می‌شن: Is she a student؟ او دانش‌آموزه؟',['تو سؤال، فعل to be و ضمیر','جابه‌جا می‌شن:','Is she a student؟','او دانش‌آموزه؟'],[4.32,5.60,6.90,8.46]),
L('answer',9.86,16.30,'حالا جواب کوتاه: ضمیر و همان فعل to be سر جاشون برمی‌گردن: Yes, she is؛ بله، هست.',['حالا جواب کوتاه:','ضمیر و همان فعل to be','سر جاشون برمی‌گردن:','Yes,','she is؛ بله، هست.'],[9.86,11.34,12.60,13.00,14.07]),
L('yes',16.30,18.86,'تو Yes فعل کامل میاد، مخفف نمیاد.',['تو Yes فعل کامل میاد،','مخفف نمیاد.'],[16.30,17.88]),
L('neg',18.86,28.84,'حالا جواب منفی: Is she a teacher؟ او معلمه؟ تو No معمولاً not به فعل می‌چسبه و مخفف منفی ساخته می‌شه: No, she isn\'t؛ نه، نیست.',['حالا جواب منفی:','Is she a teacher؟','او معلمه؟','تو No معمولاً not به فعل می‌چسبه','و مخفف منفی ساخته می‌شه:','No, she isn\'t؛ نه، نیست.'],[18.86,20.00,21.35,22.84,25.06,26.73]),
L('intro',28.84,32.16,'حالا قبل از من جواب رو پیش‌بینی کن. اول جواب‌های مثبت:',['حالا قبل از من','جواب رو پیش‌بینی کن.','اول جواب‌های مثبت:'],[28.84,29.90,30.70]),
L('p1',32.16,39.18,'Is he a student؟ Yes, he is.',['Is he a student؟','Yes,','he is.'],[32.16,36.26,37.73]),
L('p2',39.18,44.55,'Is it a book؟ Yes, it is.',['Is it a book؟','Yes,','it is.'],[39.18,42.34,43.81]),
L('p3',44.55,50.77,'Are we students؟ Yes, we are.',['Are we students؟','Yes,','we are.'],[44.55,48.54,50.01]),
L('p4',50.77,57.19,'Are they students؟ Yes, they are.',['Are they students؟','Yes,','they are.'],[50.77,54.95,56.42]),
L('negLabel',57.19,58.37,'حالا جواب‌های منفی:',['حالا جواب‌های منفی:'],[57.19]),
L('n1',58.37,64.66,'Is he a teacher؟ No, he isn\'t.',['Is he a teacher؟','No,','he isn\'t.'],[58.37,62.45,64.51]),
L('n2',64.66,70.96,'Is it a pen؟ No, it isn\'t.',['Is it a pen؟','No,','it isn\'t.'],[64.66,68.75,70.82]),
L('n3',70.96,77.11,'Are we teachers؟ No, we aren\'t.',['Are we teachers؟','No,','we aren\'t.'],[70.96,74.91,76.98]),
L('n4',77.81,84.60,'Are they teachers؟ No, they aren\'t.',['Are they teachers؟','No,','they aren\'t.'],[77.81,81.85,83.92]),
L('there',84.60,91.88,'حالا there. there هم مثل ضمیر انجام می‌شه: Yes یا No، there، همان فعل to be سؤال.',['حالا there.','there هم مثل ضمیر انجام می‌شه:','Yes یا No، there،','همان فعل to be سؤال.'],[84.60,85.62,88.14,89.58]),
L('tg1',91.88,96.90,'Is there a book؟ کتابی هست؟ Yes, there is؛ بله، هست.',['Is there a book؟','کتابی هست؟','Yes,','there is؛ بله، هست.'],[91.88,92.88,94.00,95.17]),
L('tg2',96.90,102.48,'Is there a pen؟ خودکاری هست؟ No, there isn\'t؛ نه، نیست.',['Is there a pen؟','خودکاری هست؟','No,','there isn\'t؛ نه، نیست.'],[96.90,97.92,99.30,100.73]),
L('therePred',102.48,104.12,'حالا پیش‌بینی کن:',['حالا پیش‌بینی کن:'],[102.48]),
L('tp1',104.12,111.01,'Are there books؟ Yes, there are.',['Are there books؟','Yes,','there are.'],[104.12,108.19,109.66]),
L('tp2',111.01,117.68,'Are there pens؟ No, there aren\'t.',['Are there pens؟','No,','there aren\'t.'],[111.01,114.99,117.06]),
L('summary',117.68,127.10,'جمع‌بندی: Yes یا No، همان ضمیر یا there، همان فعل to be سؤال. Yes فعل کامل؛ No معمولاً مخفف منفی.',['جمع‌بندی: Yes یا No،','همان ضمیر یا there،','همان فعل to be سؤال.','Yes فعل کامل؛','No معمولاً مخفف منفی.'],[117.68,119.90,121.22,122.76,124.72]),
L('comment',127.10,132.64,'Are there teachers؟ معلم‌هایی هستن؟ جواب منفی کوتاه رو تو کامنت بنویس.',['Are there teachers؟','معلم‌هایی هستن؟','جواب منفی کوتاه رو','تو کامنت بنویس.'],[127.10,128.30,129.84,130.90]),
L('next',132.64,135.84,'قسمت بعد: you و اسم‌ها تو جواب چی می‌شن؟',['قسمت بعد: you و اسم‌ها','تو جواب چی می‌شن؟'],[132.64,134.44]),
L('follow',135.84,137.48,'لایک و فالو یادت نره.',['لایک و فالو یادت نره.'],[135.84]),
L('bye',137.48,138.72,'می‌بینمت!',['می‌بینمت!'],[137.48]),
] as const;
export const G9P8_NARRATION=defineNarrationScript([...G9P8_LINES]);
export const G9P8_SUBTITLES=G9P8_LINES.map(({startSec,endSec,text,chunks,chunkStarts})=>({startSec,endSec,text,chunks:[...chunks],chunkStarts:[...chunkStarts]}));
