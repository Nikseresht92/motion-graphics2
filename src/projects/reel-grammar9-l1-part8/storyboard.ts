import { defineNarrationScript } from '../../engine';
export const G9P8_FPS=30;
// نسخه ۳: فقط ضمیرهای آسان و پیش‌بینی فعال. صدای یکپارچه Leda؛ هشت مکث پیش‌بینی
// در پردازش صدا دقیقاً به ۲٫۵ ثانیه رسانده شدند. زمان‌ها از ASR صدای خام + جابه‌جایی مکث‌ها.
export const G9P8_BEATS={guided:0,pattern:119,patternAnswer:315,yesRule:412,yesAnswer:506,noRule:553,noAnswer:686,intro:784,posLabel:868,p1q:941,p1a:1037,p2q:1093,p2a:1180,p3q:1235,p3a:1328,p4q:1377,p4a:1472,negLabel:1501,n1q:1581,n1a:1682,n2q:1736,n2a:1831,n3q:1882,n3a:1977,n4q:2010,n4a:2125,summary:2156,comment:2426,next:2583,follow:2705,bye:2759,end:2793} as const;
export const G9P8_SCENES=[{id:'main',label:'ReelGrammar9L1Part8',from:0,durationInFrames:2793}] as const;
export const G9P8_VIDEO_CONFIG={id:'ReelGrammar9L1Part8',durationInFrames:2793,fps:G9P8_FPS,width:1080,height:1920} as const;
const L=(id:string,startSec:number,endSec:number,text:string,chunks:string[],chunkStarts:number[])=>({id,startSec,endSec,text,chunks,chunkStarts,speaker:'hero' as const});
const G9P8_LINES=[
L('guided',0,3.98,'سؤال: Is she a student؟ او دانش‌آموزه؟',['سؤال: Is she a student؟','او دانش‌آموزه؟'],[0,2.5]),
L('pattern',3.98,13.72,'الگو اینه: Yes یا No، بعد همان ضمیر، بعد همان فعل to be سؤال. Yes, she is؛ بله، هست.',['الگو اینه: Yes یا No،','بعد همان ضمیر،','بعد همان فعل to be سؤال.','Yes, she is؛ بله، هست.'],[3.98,6.58,8.26,10.5]),
L('yes',13.72,18.44,'تو Yes فعل کامل میاد، مخفف نمیاد: Yes, she is.',['تو Yes فعل کامل میاد،','مخفف نمیاد:','Yes, she is.'],[13.72,15.54,16.86]),
L('no',18.44,26.12,'تو No معمولاً شکل کوتاه منفی، یا همان مخفف منفی، میاد: No, she isn\'t؛ نه، نیست.',['تو No معمولاً','شکل کوتاه منفی،','یا همان مخفف منفی، میاد:','No, she isn\'t؛ نه، نیست.'],[18.44,19.34,20.76,22.86]),
L('intro',26.12,31.36,'حالا قبل از من جواب رو پیش‌بینی کن. اول جواب‌های مثبت:',['حالا قبل از من','جواب رو پیش‌بینی کن.','اول جواب‌های مثبت:'],[26.12,27.32,28.92]),
L('p1',31.36,36.44,'Is he a student؟ Yes, he is.',['Is he a student؟','Yes, he is.'],[31.36,34.6]),
L('p2',36.44,41.16,'Is it a book؟ Yes, it is.',['Is it a book؟','Yes, it is.'],[36.44,39.38]),
L('p3',41.16,45.90,'Are we students؟ Yes, we are.',['Are we students؟','Yes, we are.'],[41.16,44.3]),
L('p4',45.90,50.02,'Are they students؟ Yes, they are.',['Are they students؟','Yes, they are.'],[45.9,49.1]),
L('negLabel',50.02,52.70,'حالا جواب‌های منفی:',['حالا جواب‌های منفی:'],[50.02]),
L('n1',52.70,57.88,'Is he a teacher؟ No, he isn\'t.',['Is he a teacher؟','No, he isn\'t.'],[52.7,56.12]),
L('n2',57.88,62.74,'Is it a pen؟ No, it isn\'t.',['Is it a pen؟','No, it isn\'t.'],[57.88,61.08]),
L('n3',62.74,67.00,'Are we teachers؟ No, we aren\'t.',['Are we teachers؟','No, we aren\'t.'],[62.74,65.96]),
L('n4',67.00,71.88,'Are they teachers؟ No, they aren\'t.',['Are they teachers؟','No, they aren\'t.'],[67,70.88]),
L('summary',71.88,80.86,'جمع‌بندی: Yes یا No، همان ضمیر، همان فعل سؤال. Yes فعل کامل؛ No معمولاً مخفف منفی.',['جمع‌بندی: Yes یا No،','همان ضمیر، همان فعل سؤال.','Yes فعل کامل؛','No معمولاً مخفف منفی.'],[71.88,74.68,77,78.48]),
L('comment',80.86,86.10,'Is she a teacher؟ او معلمه؟ جواب مثبت کوتاه رو تو کامنت بنویس.',['Is she a teacher؟ او معلمه؟','جواب مثبت کوتاه رو','تو کامنت بنویس.'],[80.86,83.46,85.02]),
L('next',86.10,90.16,'قسمت بعد: you، اسم‌ها و There تو جواب چی می‌شن؟',['قسمت بعد: you، اسم‌ها و There','تو جواب چی می‌شن؟'],[86.1,88.4]),
L('follow',90.16,91.98,'لایک و فالو یادت نره.',['لایک و فالو یادت نره.'],[90.16]),
L('bye',91.98,93.10,'می‌بینمت!',['می‌بینمت!'],[91.98]),
] as const;
export const G9P8_NARRATION=defineNarrationScript([...G9P8_LINES]);
export const G9P8_SUBTITLES=G9P8_LINES.map(({startSec,endSec,text,chunks,chunkStarts})=>({startSec,endSec,text,chunks:[...chunks],chunkStarts:[...chunkStarts]}));
