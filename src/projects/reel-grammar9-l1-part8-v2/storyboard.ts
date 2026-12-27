import { defineNarrationScript } from '../../engine';
export const G9P8V2_FPS=30;
// v2 بدون مفهوم واقعیت: همان سؤال با Yes و No؛ قطبیت تمرین‌ها صریح گفته می‌شود. آماده ساخت صدا؛ صدا ساخته نشده.
// حرکت کند توکن‌ها عمدی است؛ صدای آینده هماهنگ با تصویر، بدون بریدگی و مکث فقط در مرز طبیعی جمله.
export const G9P8V2_BEATS={"question": 0, "questionFa": 90, "how": 120, "positive": 180, "yesWord": 240, "commaYes": 300, "pronYes": 345, "verbYes": 390, "answerYes": 450, "yesRule": 510, "noContr": 570, "negative": 630, "noWord": 690, "commaNo": 750, "pronNo": 795, "verbNo": 840, "notRule": 900, "answerNo": 960, "checklist": 1020, "check1": 1050, "check2": 1110, "check3": 1170, "practiceIntro": 1230, "ex0": 1290, "thereIntro": 3180, "thereSlot": 3300, "thereYesQ": 3420, "thereYes": 3540, "thereNo": 3750, "therePractice": 3990, "thereEx0": 4050, "summary": 4590, "sum1": 4620, "sum2": 4680, "sum3": 4740, "comment": 4860, "commentFa": 4920, "commentWrite": 4980, "next": 5070, "youChip": 5100, "namesChip": 5130, "follow": 5190, "bye": 5280, "end": 5340} as const;
export const G9P8V2_SCENES=[{id:'main',label:'ReelGrammar9L1Part8V2',from:0,durationInFrames:5340}] as const;
export const G9P8V2_VIDEO_CONFIG={id:'ReelGrammar9L1Part8V2',durationInFrames:5340,fps:G9P8V2_FPS,width:1080,height:1920} as const;
const L=(id:string,startSec:number,endSec:number,text:string,chunks:string[],chunkStarts:number[])=>({id,startSec,endSec,text,chunks,chunkStarts,speaker:'hero' as const});
const G9P8V2_LINES=[
L("question",0.00,6.00,"سؤال: Is she a student؟ آیا او یک دانش‌آموز است؟ جواب کوتاه چطور ساخته می‌شه؟",["سؤال:", "Is she a student؟", "آیا او یک دانش‌آموز است؟", "جواب کوتاه چطور ساخته می‌شه؟"],[0.0, 1.0, 3.0, 4.0]),
L("buildYes",6.00,17.00,"اگه جوابمون مثبته و بله هست، اول Yes میاد. بعد یک کاما. بعد she و همان فعل سؤال، is: Yes, she is؛ بله، هست.",["اگه جوابمون مثبته و بله هست،", "اول Yes میاد.", "بعد یک کاما.", "بعد she", "و همان فعل سؤال، is:", "Yes, she is؛ بله، هست."],[6.0, 8.0, 10.0, 11.5, 13.0, 15.0]),
L("yesRule",17.00,21.00,"تو Yes فعل کامل میاد؛ مخفف، یعنی شکل کوتاه، نمیاد.",["تو Yes فعل کامل میاد؛", "مخفف، یعنی شکل کوتاه، نمیاد."],[17.0, 19.0]),
L("buildNo",21.00,34.00,"اگه جوابمون منفیه و خیر هست، اول No میاد. بعد یک کاما. بعد she و is. تو No معمولاً not به فعل می‌چسبه و شکل کوتاه منفی ساخته می‌شه: No, she isn't؛ نه، نیست.",["اگه جوابمون منفیه و خیر هست،", "اول No میاد.", "بعد یک کاما.", "بعد she و is.", "تو No معمولاً not به فعل می‌چسبه", "و شکل کوتاه منفی ساخته می‌شه:", "No, she isn't؛ نه، نیست."],[21.0, 23.0, 25.0, 26.5, 30.0, 31.0, 32.0]),
L("checklist",34.00,41.00,"پس هر بار: اول مشخص کن جوابت مثبته یا منفی. اگه مثبته Yes، اگه منفیه No؛ بعد یک کاما. بعد اول ضمیر، بعد همان فعل to be سؤال.",["پس هر بار:", "اول مشخص کن جوابت مثبته یا منفی.", "اگه مثبته Yes، اگه منفیه No؛ بعد یک کاما.", "بعد اول ضمیر، بعد همان فعل to be سؤال."],[34.0, 35.0, 37.0, 39.0]),
L("practiceIntro",41.00,43.00,"حالا نوبت توئه؛ قبل از من جواب بده.",["حالا نوبت توئه؛", "قبل از من جواب بده."],[41.0, 42.0]),
L("ex1",43.00,52.00,"با Yes جواب بده: Is he a student؟ Yes, he is.",["با Yes جواب بده:", "Is he a student؟", "Yes,", "Yes, he", "Yes, he is."],[43.0, 44.0, 48.5, 50.2, 51.2]),
L("ex2",52.00,61.00,"با No جواب بده: Is it a pen؟ No, it isn't.",["با No جواب بده:", "Is it a pen؟", "No,", "No, it", "No, it isn't."],[52.0, 53.0, 57.5, 59.2, 60.2]),
L("ex3",61.00,70.00,"با Yes جواب بده: Are we students؟ Yes, we are.",["با Yes جواب بده:", "Are we students؟", "Yes,", "Yes, we", "Yes, we are."],[61.0, 62.0, 66.5, 68.2, 69.2]),
L("ex4",70.00,79.00,"با No جواب بده: Are they teachers؟ No, they aren't.",["با No جواب بده:", "Are they teachers؟", "No,", "No, they", "No, they aren't."],[70.0, 71.0, 75.5, 77.2, 78.2]),
L("ex5",79.00,88.00,"با Yes جواب بده: Is it a book؟ Yes, it is.",["با Yes جواب بده:", "Is it a book؟", "Yes,", "Yes, it", "Yes, it is."],[79.0, 80.0, 84.5, 86.2, 87.2]),
L("ex6",88.00,97.00,"با No جواب بده: Are we teachers؟ No, we aren't.",["با No جواب بده:", "Are we teachers؟", "No,", "No, we", "No, we aren't."],[88.0, 89.0, 93.5, 95.2, 96.2]),
L("ex7",97.00,106.00,"با Yes جواب بده: Are they students؟ Yes, they are.",["با Yes جواب بده:", "Are they students؟", "Yes,", "Yes, they", "Yes, they are."],[97.0, 98.0, 102.5, 104.2, 105.2]),
L("thereIntro",106.00,114.00,"حالا سؤال‌هایی که there دارن. روش عوض نمی‌شه؛ there ضمیر نیست، فقط همان جای ضمیر می‌نشیند.",["حالا سؤال‌هایی که there دارن.", "روش عوض نمی‌شه؛", "there ضمیر نیست،", "فقط همان جای ضمیر می‌نشیند."],[106.0, 108.0, 109.0, 110.0]),
L("thereYes",114.00,125.00,"Is there a book؟ آیا یک کتاب وجود دارد؟ اگه جوابمون مثبته، Yes، یک کاما، there و is: Yes, there is؛ بله، وجود دارد.",["Is there a book؟", "آیا یک کتاب وجود دارد؟", "اگه جوابمون مثبته،", "Yes، یک کاما، there و is:", "Yes, there is؛ بله، وجود دارد."],[114.0, 116.0, 117.0, 118.0, 122.0]),
L("thereNo",125.00,133.00,"اگه جوابمون منفیه، No، یک کاما، there و is و not: No, there isn't؛ نه، وجود ندارد.",["اگه جوابمون منفیه،", "No، یک کاما، there و is و not:", "No, there isn't؛ نه، وجود ندارد."],[125.0, 126.0, 130.0]),
L("therePractice",133.00,135.00,"حالا نوبت توئه.",["حالا نوبت توئه."],[133.0]),
L("thereEx1",135.00,144.00,"با No جواب بده: Are there pens؟ No, there aren't.",["با No جواب بده:", "Are there pens؟", "No,", "No, there", "No, there aren't."],[135.0, 136.0, 140.5, 142.2, 143.2]),
L("thereEx2",144.00,153.00,"با Yes جواب بده: Are there books؟ Yes, there are.",["با Yes جواب بده:", "Are there books؟", "Yes,", "Yes, there", "Yes, there are."],[144.0, 145.0, 149.5, 151.2, 152.2]),
L("summary",153.00,162.00,"جمع‌بندی: اول مشخص کن جوابت مثبته یا منفی. اگه مثبته Yes، اگه منفیه No؛ بعد یک کاما. بعد اول ضمیر، یا در سؤال‌های there خود there، بعد همان فعل to be سؤال. تو Yes فعل کامل میاد؛ تو No معمولاً شکل کوتاه منفی میاد و شکل کامل هم درسته.",["جمع‌بندی: اول مشخص کن جوابت مثبته یا منفی.", "اگه مثبته Yes، اگه منفیه No؛ بعد یک کاما.", "بعد اول ضمیر، یا در سؤال‌های there خود there، بعد همان فعل to be سؤال.", "تو Yes فعل کامل میاد؛", "تو No معمولاً شکل کوتاه منفی میاد و شکل کامل هم درسته."],[153.0, 156.0, 158.0, 160.0, 161.0]),
L("comment",162.00,169.00,"Are there teachers؟ آیا معلم‌هایی وجود دارند؟ جواب منفی کوتاه رو تو کامنت بنویس.",["Are there teachers؟", "آیا معلم‌هایی وجود دارند؟", "جواب منفی کوتاه رو تو کامنت بنویس."],[162.0, 164.0, 166.0]),
L("next",169.00,173.00,"قسمت بعد: you و اسم‌ها تو جواب چی می‌شن؟",["قسمت بعد:", "you و اسم‌ها", "تو جواب چی می‌شن؟"],[169.0, 170.0, 171.0]),
L("follow",173.00,176.00,"لایک و فالو یادت نره.",["لایک و فالو یادت نره."],[173.0]),
L("bye",176.00,178.00,"می‌بینمت!",["می‌بینمت!"],[176.0]),
] as const;
export const G9P8V2_NARRATION=defineNarrationScript([...G9P8V2_LINES]);
export const G9P8V2_SUBTITLES=G9P8V2_LINES.map(({startSec,endSec,text,chunks,chunkStarts})=>({startSec,endSec,text,chunks:[...chunks],chunkStarts:[...chunkStarts]}));
