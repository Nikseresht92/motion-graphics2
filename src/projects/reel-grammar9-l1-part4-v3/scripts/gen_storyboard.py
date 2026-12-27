# -*- coding: utf-8 -*-
import json
from segments import SEGMENTS
d=json.load(open('asr-raw.json')); W=[w for s in d for w in s['words']]
tm=json.load(open('timemap.json')); keep=tm['keep']
import numpy as np
cum=np.concatenate([[0],np.cumsum(keep)*0.01]); m=len(keep)
def final_sec(raw):
    k=min(int(raw*100),m); frac=raw-k/100
    t=float(cum[k]+(frac if k<m and keep[k] else 0))
    for p in tm['pause_raw']:
        if raw>=p: t+=tm['pause_insert']
    return t
def fr(raw): return max(0,round(final_sec(raw)*30))
# بیت‌ها با شماره کلمه ASR (زمان خام) یا ثانیه خام با پیشوند t
RAW={
 'hook':0,'hookQ':5,'main1':11,'mainExpand':17,'main2':26,'mainSwap':31,'main3':38,
 'main4':50,'main4b':57,'main5':69,'main5Q':74,'formula':77,'f1':82,'f2':85,'f3':89,'f4':92,
 'im1':96,'imExpand':101,'imMove':109,'imQ':111,'im2':119,
 'he1':128,'heWord':131,'heStmt':'t63.72','he2':141,'heQ':145,
 'it1':153,'itMove':158,'itQ':161,'ali1':167,'aliMove':174,'aliQ':180,'ali2':188,
 'we1':197,'weStmt':201,'we2':207,'weQ':210,
 'you1':217,'youExpand':223,'you2':230,'youQ':234,'youPlural':242,
 'they1':248,'theyExpand':254,'they2':'t119.10','theyQ':'t120.75',
 'names1':267,'namesStmt':'t127.25','names2':279,'namesQ':290,
 'trap1':299,'trap1Wrong':309,'trap1Fix':316,'trap2':320,'trap2Fix':334,
 'choose1':337,'choose2':355,'chAm':355,'chIs':359,'chAre':370,
 'ex1':381,'ex1ans':388,'ex2':391,'ex2ans':395,
 'summary':398,'sumQ':411,'comment':414,'closing1':428,'closing2':438,'goodbye':446,
}
BEATS={k:fr(float(v[1:]) if isinstance(v,str) else W[v]['start']) for k,v in RAW.items()}
BEATS['hook']=0
DUR=round(tm['dur']*30)
SCENES=[('hook','1 hook+main','hook','formula'),('formula','2 formula','formula','im1'),
 ('groupIs','3 am/is examples','im1','we1'),('groupAre','4 are examples','we1','names1'),
 ('names','5 names','names1','trap1'),('traps','6 traps','trap1','choose1'),
 ('choose','7 choose verb','choose1','ex1'),('exercise','8 exercise','ex1','summary'),
 ('summary','9 summary','summary','comment'),('comment','10 comment','comment','closing1'),
 ('closing','11 closing','closing1',None)]
# زیرنویس: شروع هر سگمنت از بیت هم‌نام یا نزدیک‌ترین بیت
SEG_BEAT={'hook':'hook','main1':'main1','main2':'main2','main3':'main3','main4':'main4','main5':'main5',
 'formula':'formula','im1':'im1','im2':'im2','he1':'he1','he2':'he2','it1':'it1','ali1':'ali1','ali2':'ali2',
 'we1':'we1','we2':'we2','you1':'you1','you2':'you2','they1':'they1','they2':'they2','names1':'names1',
 'names2':'names2','trap1':'trap1','trap2':'trap2','choose1':'choose1','choose2':'choose2','ex1':'ex1',
 'ex1ans':'ex1ans','ex2':'ex2','ex2ans':'ex2ans','summary':'summary','comment':'comment',
 'closing1':'closing1','closing2':'closing2','goodbye':'goodbye'}
starts=[BEATS[SEG_BEAT[s[0]]]/30 for s in SEGMENTS]
out=[]
out.append("import { defineNarrationScript } from '../../engine';")
out.append("export const G9P4V3_FPS = 30;")
out.append(f"// صدای Leda نهایی {tm['dur']:.2f} ثانیه (سقف ۱۷۹)؛ بیت‌ها از ASR کلمه‌ای روی صدای واقعی؛ مکث تمرین ۲٫۵ ثانیه ×۲.")
out.append("export const G9P4V3_BEATS = {")
for k,v in BEATS.items(): out.append(f"  {k}: {v}, // {v/30:.2f}s")
out.append("} as const;")
out.append("export const G9P4V3_SCENES = [")
for sid,label,a,b in SCENES:
    frm=BEATS[a]; end=BEATS[b] if b else DUR
    out.append(f"  {{ id: '{sid}', label: '{label}', from: {frm}, durationInFrames: {end-frm} }},")
out.append("] as const;")
out.append(f"export const G9P4V3_VIDEO_CONFIG = {{ id: 'ReelGrammar9L1Part4V3', durationInFrames: {DUR}, fps: G9P4V3_FPS, width: 1080, height: 1920 }} as const;")
out.append("// زیرنویس فارسی کامل؛ فرم‌های آپاستروف‌دار روی کارت‌ها هستند تا برعکس نشوند")
out.append("export const G9P4V3_NARRATION = defineNarrationScript([")
for i,(sid,tts,cap,hl) in enumerate(SEGMENTS):
    st=starts[i]; en=starts[i+1] if i+1<len(starts) else tm['dur']-0.4
    out.append(f"  {{ id: '{sid}', startSec: {st:.2f}, endSec: {en:.2f}, text: {json.dumps(cap,ensure_ascii=False)}, highlight: {json.dumps(hl,ensure_ascii=False)}, speaker: 'hero' as const }},")
out.append("]);")
open('../project/storyboard.ts','w',encoding='utf-8').write("\n".join(out)+"\n")
print('dur frames',DUR,'sec',tm['dur'])
for k,v in BEATS.items(): print(k,v,round(v/30,2))
