import { defineNarrationScript } from '../../engine';
export const G9P5V2_FPS=30;
// صدای Leda نهایی 156.13 ثانیه (سقف ۱۷۹)؛ بیت‌ها و تکه‌های زیرنویس از onset کلمه‌ای ASR روی صدای واقعی؛ مکث تمرین ۲٫۵ ثانیه ×۲.
export const G9P5V2_BEATS={"hook": 0, "one1": 134, "one2": 214, "vowel1": 340, "vowel2": 492, "vowel3": 626, "apple": 787, "sent1": 902, "rule": 993, "trapApple": 1124, "student1": 1191, "student2": 1248, "sent2": 1335, "trapStudents": 1409, "book": 1493, "noA": 1570, "esRule": 1633, "classEx": 1808, "boxEx": 1903, "dishEx": 1992, "watchEx": 2064, "city1": 2166, "city2": 2484, "day1": 2595, "day2": 2705, "irr0": 2820, "man": 2967, "woman": 3047, "child": 3134, "trapChild": 3208, "person": 3273, "ex1": 3363, "ex1a": 3551, "ex2": 3618, "ex2a": 3783, "sum1": 3866, "sum2": 3937, "sum3": 4007, "sum4": 4088, "sum5": 4169, "comment": 4266, "close1": 4466, "close2": 4530, "close3": 4645} as const;
export const G9P5V2_SCENES=[{id:'main',label:'part5-v2',from:0,durationInFrames:4684}] as const;
export const G9P5V2_VIDEO_CONFIG={id:'ReelGrammar9L1Part5V2',durationInFrames:4684,fps:G9P5V2_FPS,width:1080,height:1920} as const;
const G9P5V2_LINES=[
  { id:"hook", startSec:0.00, endSec:4.45, text:"a یا an؟ student یا students؟ هر سه کارت غلطن؛ چرا؟", chunks:["a یا an؟", "student یا students", "هر سه کارت غلطن؛ چرا؟"], chunkStarts:[0.0, 0.78, 2.89], speaker:'hero' as const },
  { id:"one1", startSec:4.45, endSec:7.14, text:"وقتی از یک دونه حرف می‌زنیم، اسم مفرده.", chunks:["وقتی از یک دونه حرف می‌زنیم", "اسم مفرده"], chunkStarts:[4.45, 6.39], speaker:'hero' as const },
  { id:"one2", startSec:7.14, endSec:11.35, text:"قبل اسمش a یا an میاد؛ یعنی «یک»: a computer، یک کامپیوتر.", chunks:["قبل اسمش a یا an میاد", "یعنی «یک»", "a computer، یک کامپیوتر"], chunkStarts:[7.14, 8.79, 9.66], speaker:'hero' as const },
  { id:"vowel1", startSec:11.35, endSec:16.41, text:"حالا گوش کن: an eraser یعنی یک پاک‌کن؛ اول eraser صدای «اِ» میاد.", chunks:["حالا گوش کن: an eraser یعنی یک پاک‌کن", "اول eraser صدای «اِ» میاد"], chunkStarts:[11.35, 14.42], speaker:'hero' as const },
  { id:"vowel2", startSec:16.41, endSec:20.86, text:"صدای واکه مثل اَ، آ، اِ، ای، اُ یا او.", chunks:["صدای واکه مثل", "اَ، آ، اِ، ای، اُ یا او"], chunkStarts:[16.41, 18.27], speaker:'hero' as const },
  { id:"vowel3", startSec:20.86, endSec:26.22, text:"پس an eraser. برای یک بازو هم می‌گیم an arm؛ اول arm صدای «آ»ست.", chunks:["پس an eraser", "برای یک بازو هم می‌گیم an arm", "اول arm صدای «آ»ست"], chunkStarts:[20.86, 21.54, 24.44], speaker:'hero' as const },
  { id:"apple", startSec:26.22, endSec:30.07, text:"برای یک سیب می‌گیم an apple؛ اول apple صدای اَ میاد.", chunks:["برای یک سیب می‌گیم an apple", "اول apple صدای اَ میاد"], chunkStarts:[26.22, 28.21], speaker:'hero' as const },
  { id:"sent1", startSec:30.07, endSec:33.11, text:"تو جمله: It is an apple؛ یعنی این یک سیبه.", chunks:["تو جمله", "It is an apple", "یعنی این یک سیبه"], chunkStarts:[30.07, 30.63, 31.82], speaker:'hero' as const },
  { id:"rule", startSec:33.11, endSec:37.46, text:"پس برای یک دونه، اگه اول اسم صدای واکه باشه an میاد؛ وگرنه a.", chunks:["پس برای یک دونه", "اگه اول اسم صدای واکه باشه an میاد", "وگرنه a"], chunkStarts:[33.11, 34.16, 36.65], speaker:'hero' as const },
  { id:"trapApple", startSec:37.46, endSec:39.71, text:"کارت سوم رو درست کنیم: an apple.", chunks:["کارت سوم رو درست کنیم", "an apple"], chunkStarts:[37.46, 39.03], speaker:'hero' as const },
  { id:"student1", startSec:39.71, endSec:41.59, text:"یک دانش‌آموز می‌شه a student.", chunks:["یک دانش‌آموز می‌شه", "a student"], chunkStarts:[39.71, 40.63], speaker:'hero' as const },
  { id:"student2", startSec:41.59, endSec:44.49, text:"بقیه هم اومدن؛ حالا اسم جمعه: students.", chunks:["بقیه هم اومدن", "حالا اسم جمعه: students"], chunkStarts:[41.59, 42.84], speaker:'hero' as const },
  { id:"sent2", startSec:44.49, endSec:46.97, text:"They are students؛ یعنی اون‌ها دانش‌آموزن.", chunks:["They are students", "یعنی اون‌ها دانش‌آموزن"], chunkStarts:[44.49, 45.51], speaker:'hero' as const },
  { id:"trapStudents", startSec:46.97, endSec:49.76, text:"کارت اول رو درست کنیم: students؛ بدون a.", chunks:["کارت اول رو درست کنیم: students", "بدون a"], chunkStarts:[46.97, 49.58], speaker:'hero' as const },
  { id:"book", startSec:49.76, endSec:52.32, text:"یک کتاب a book؛ چند کتاب books.", chunks:["یک کتاب a book", "چند کتاب books"], chunkStarts:[49.76, 50.96], speaker:'hero' as const },
  { id:"noA", startSec:52.32, endSec:54.45, text:"قبل از اسم جمع، a و an نمیاد.", chunks:["قبل از اسم جمع", "a و an نمیاد"], chunkStarts:[52.32, 53.37], speaker:'hero' as const },
  { id:"esRule", startSec:54.45, endSec:60.27, text:"اگه اسم به s، x، z، sh یا ch تموم بشه، برای جمعش es میاد.", chunks:["اگه اسم به s، x، z، sh یا ch تموم بشه", "برای جمعش es میاد"], chunkStarts:[54.45, 58.36], speaker:'hero' as const },
  { id:"classEx", startSec:60.27, endSec:63.43, text:"یک کلاس رو می‌گیم a class؛ چند کلاس می‌شن classes.", chunks:["یک کلاس رو می‌گیم a class", "چند کلاس می‌شن classes"], chunkStarts:[60.27, 61.81], speaker:'hero' as const },
  { id:"boxEx", startSec:63.43, endSec:66.40, text:"جعبه یکی باشه a box؛ چندتا بشن boxes.", chunks:["جعبه یکی باشه a box", "چندتا بشن boxes"], chunkStarts:[63.43, 65.05], speaker:'hero' as const },
  { id:"dishEx", startSec:66.40, endSec:68.79, text:"یک بشقاب a dish؛ بشقاب‌ها dishes.", chunks:["یک بشقاب a dish", "بشقاب‌ها dishes"], chunkStarts:[66.4, 67.67], speaker:'hero' as const },
  { id:"watchEx", startSec:68.79, endSec:72.19, text:"ساعت مچی یکی a watch؛ چندتا watches.", chunks:["ساعت مچی یکی a watch", "چندتا watches"], chunkStarts:[68.79, 71.0], speaker:'hero' as const },
  { id:"city1", startSec:72.19, endSec:82.81, text:"city یعنی شهر؛ این‌جا دیگه صدا نیست، خودِ حرف قبل از y مهمه. حرف‌های صدادار a، e، i، o، u هستن؛ تو city قبل از y حرف t اومده، که صدادار نیست.", chunks:["city یعنی شهر", "این‌جا دیگه صدا نیست، خودِ حرف قبل از y مهمه", "حرف‌های صدادار a، e، i، o، u هستن", "تو city قبل از y حرف t اومده، که صدادار نیست"], chunkStarts:[72.19, 73.11, 76.5, 79.43], speaker:'hero' as const },
  { id:"city2", startSec:82.81, endSec:86.49, text:"پس y می‌ره و ies میاد: cities، یعنی شهرها.", chunks:["پس y می‌ره و ies میاد", "cities، یعنی شهرها"], chunkStarts:[82.81, 84.97], speaker:'hero' as const },
  { id:"day1", startSec:86.49, endSec:90.16, text:"ولی تو day قبل از y حرف a هست؛ a حرف صداداره.", chunks:["ولی تو day قبل از y حرف a هست", "a حرف صداداره"], chunkStarts:[86.49, 89.13], speaker:'hero' as const },
  { id:"day2", startSec:90.16, endSec:93.99, text:"پس y می‌مونه و فقط s میاد: days، یعنی روزها.", chunks:["پس y می‌مونه و فقط s میاد", "days، یعنی روزها"], chunkStarts:[90.16, 92.52], speaker:'hero' as const },
  { id:"irr0", startSec:93.99, endSec:98.91, text:"بعضی جمع‌ها با این قانون‌ها ساخته نمی‌شن؛ بی‌قاعده‌ان و شکل خودشون رو دارن.", chunks:["بعضی جمع‌ها با این قانون‌ها ساخته نمی‌شن", "بی‌قاعده‌ان و شکل خودشون رو دارن"], chunkStarts:[93.99, 96.57], speaker:'hero' as const },
  { id:"man", startSec:98.91, endSec:101.56, text:"یک مرد a man؛ مردها men.", chunks:["یک مرد a man", "مردها men"], chunkStarts:[98.91, 100.35], speaker:'hero' as const },
  { id:"woman", startSec:101.56, endSec:104.48, text:"یک زن a woman؛ زن‌ها women.", chunks:["یک زن a woman", "زن‌ها women"], chunkStarts:[101.56, 103.0], speaker:'hero' as const },
  { id:"child", startSec:104.48, endSec:106.94, text:"یک بچه a child؛ بچه‌ها children.", chunks:["یک بچه a child", "بچه‌ها children"], chunkStarts:[104.48, 105.76], speaker:'hero' as const },
  { id:"trapChild", startSec:106.94, endSec:109.09, text:"کارت دوم رو درست کنیم: children.", chunks:["کارت دوم رو درست کنیم", "children"], chunkStarts:[106.94, 108.68], speaker:'hero' as const },
  { id:"person", startSec:109.09, endSec:112.09, text:"یک آدم a person؛ آدم‌ها people.", chunks:["یک آدم a person", "آدم‌ها people"], chunkStarts:[109.09, 110.81], speaker:'hero' as const },
  { id:"ex1", startSec:112.09, endSec:120.75, text:"حالا تو بگو: چند اتوبوس؟ یک اتوبوس a bus بود.", chunks:["حالا تو بگو: چند اتوبوس؟", "یک اتوبوس a bus بود"], chunkStarts:[112.09, 114.12], speaker:'hero' as const },
  { id:"ex1a", startSec:118.38, endSec:120.60, text:"آفرین! buses؛ یعنی چند اتوبوس.", chunks:["آفرین! buses", "یعنی چند اتوبوس"], chunkStarts:[118.38, 119.49], speaker:'hero' as const },
  { id:"ex2", startSec:120.60, endSec:128.47, text:"حالا یک پرتقال؛ قبل از orange چی میاد؟", chunks:["حالا یک پرتقال", "قبل از orange چی میاد؟"], chunkStarts:[120.6, 121.76], speaker:'hero' as const },
  { id:"ex2a", startSec:126.10, endSec:128.86, text:"آفرین! an orange؛ یعنی یک پرتقال.", chunks:["آفرین! an orange", "یعنی یک پرتقال"], chunkStarts:[126.1, 127.54], speaker:'hero' as const },
  { id:"sum1", startSec:128.86, endSec:131.24, text:"یک دونه: a computer یا an apple.", chunks:["یک دونه", "a computer یا an apple"], chunkStarts:[128.86, 129.47], speaker:'hero' as const },
  { id:"sum2", startSec:131.24, endSec:133.56, text:"جمع با s: students و books.", chunks:["جمع با s", "students و books"], chunkStarts:[131.24, 131.8], speaker:'hero' as const },
  { id:"sum3", startSec:133.56, endSec:136.28, text:"جمع با es: boxes و watches.", chunks:["جمع با es", "boxes و watches"], chunkStarts:[133.56, 134.37], speaker:'hero' as const },
  { id:"sum4", startSec:136.28, endSec:138.96, text:"city جمعش cities؛ day جمعش days.", chunks:["city جمعش cities", "day جمعش days"], chunkStarts:[136.28, 137.67], speaker:'hero' as const },
  { id:"sum5", startSec:138.96, endSec:142.19, text:"بی‌قاعده‌ها: men، women، children و people.", chunks:["بی‌قاعده‌ها", "men، women", "children و people"], chunkStarts:[138.96, 139.88, 140.29], speaker:'hero' as const },
  { id:"comment", startSec:142.19, endSec:148.86, text:"حالا نوبت توئه! جای خالی umbrella یعنی یک چتر؛ a یا an؟ جواب رو کامنت کن، ببینم کی درست می‌گه!", chunks:["حالا نوبت توئه!", "جای خالی umbrella یعنی یک چتر", "a یا an؟", "جواب رو کامنت کن، ببینم کی درست می‌گه!"], chunkStarts:[142.19, 142.9, 145.51, 146.24], speaker:'hero' as const },
  { id:"close1", startSec:148.86, endSec:150.99, text:"قسمت بعد: There is و There are.", chunks:["قسمت بعد", "There is و There are"], chunkStarts:[148.86, 149.52], speaker:'hero' as const },
  { id:"close2", startSec:150.99, endSec:154.84, text:"اگه یاد گرفتی لایک کن و برای قسمت بعد فالو کن تا از دستش ندی.", chunks:["اگه یاد گرفتی لایک کن", "برای قسمت بعد فالو کن تا از دستش ندی"], chunkStarts:[150.99, 152.02], speaker:'hero' as const },
  { id:"close3", startSec:154.84, endSec:155.78, text:"می‌بینمت!", chunks:["می‌بینمت!"], chunkStarts:[154.84], speaker:'hero' as const },
] as const;
export const G9P5V2_NARRATION=defineNarrationScript([...G9P5V2_LINES]);
// زیرنویس = همان متن گوینده؛ زمان هر تکه از onset کلمه‌ای صدای واقعی.
export const G9P5V2_SUBTITLES=G9P5V2_LINES.map(({startSec,endSec,text,chunks,chunkStarts})=>({startSec,endSec,text,chunks:[...chunks],chunkStarts:[...chunkStarts]}));
