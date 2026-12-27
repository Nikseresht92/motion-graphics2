# -*- coding: utf-8 -*-
"""تولید storyboard.ts قسمت ۴ نسخه ۲ از زمان واقعی کلمه‌ها.
منبع: aligned-raw.json (تراز ASR کلمه‌ای faster-whisper روی voiceover-raw.wav
با اسکریپت) + timemap.json (نگاشت صدای خام به voiceover.wav نهایی بعد از
کوتاه‌کردن سکوت‌ها و درج مکث تمرین). شروع هر بیت روی شروع کلمه‌ی مربوط
snap می‌شود تا چیزی قبل از گفته‌شدن ظاهر نشود."""
import json, wave
import numpy as np
from segments import SEGMENTS

FPS = 30
al = json.load(open('aligned-raw.json'))
tm = json.load(open('timemap.json'))
keep = np.array(tm['keep'], dtype=bool); m = len(keep)
cum = np.concatenate([[0], np.cumsum(keep) * 0.01])
PAUSE_AT = tm['pause_at_raw']; PAUSE_INS = tm['pause_insert']; DUR = tm['dur']

def map_sec(t):
    k = min(int(t * 100), m); frac = t - k / 100
    v = float(cum[k] + (frac if k < m and keep[k] else 0))
    if t >= PAUSE_AT: v += PAUSE_INS
    return v

# انرژی صدای خام برای snap شروع کلمه به اولین فریم فعال
w = wave.open('voiceover-raw.wav'); sr = w.getframerate()
x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
win = int(sr * 0.01); mm = len(x) // win
rms = np.sqrt((x[:mm*win].reshape(mm, win)**2).mean(1))
active = rms > 0.02
def snap(t):
    k = int(t * 100)
    if k < mm and active[k]: return t
    for j in range(k, min(k + 100, mm)):
        if active[j]: return j / 100
    return t

by = {(a['seg'], a['idx']): a for a in al}
def tok_start(seg, idx):
    return snap(by[(seg, idx)]['start'])

# اصلاح دستی از ASR تکه‌ای ۱۴۱ تا ۱۶۱ ثانیه (تراز کلی آنجا به‌هم ریخته بود)
OVERRIDE_RAW = {
    ('sentThey', 0): 142.62,   # upset
    ('sentThey', 8): 147.38,   # Are they upset?
    ('sentNames', 0): 150.62,  # Ali
    ('sentNames', 13): 156.76, # Are Ali and Zahra upset?
}
def start_of(seg, idx):
    if (seg, idx) in OVERRIDE_RAW: return snap(OVERRIDE_RAW[(seg, idx)])
    return tok_start(seg, idx)

SEG_START = {sid: map_sec(start_of(sid, 0)) for sid, *_ in SEGMENTS}

# بیت‌ها: نام -> (قطعه، شماره کلمه در اسکریپت قطعه)
BEAT_SPEC = {
    'hook': ('hook1', 0), 'hookQ': ('hook2', 0), 'hookTitle': ('hook3', 0),
    'rule': ('rule1', 0), 'ruleSwap': ('rule2', 1), 'ruleFormula': ('rule3', 0),
    'tailStays': ('tailStays', 0), 'ruleQmark': ('rule4', 0), 'ruleRise': ('rule4', 7),
    'phase1': ('phase1', 0),
    'amI': ('amI', 0), 'amIQ': ('amI', 5),
    'isHe': ('isHe', 0), 'isHeQ': ('isHe', 6),
    'isShe': ('isShe', 0), 'isSheQ': ('isShe', 6),
    'isIt': ('isIt', 0), 'isItQ': ('isIt', 5),
    'areWe': ('areWe', 0), 'areWeQ': ('areWe', 5),
    'areYou': ('areYou', 0), 'areYouQ': ('areYou', 8),
    'areThey': ('areThey', 0), 'areTheyQ': ('areThey', 5),
    'verbStays': ('verbStays', 0),
    'capital': ('capital', 0), 'sentIntro': ('sentIntro', 0),
    'sentI': ('sentI', 0), 'sentIQ': ('sentI', 5),
    'sentShe': ('sentShe', 0), 'sentSheQ': ('sentShe', 6),
    'sentHe': ('sentHe', 0), 'sentHeStmt': ('sentHe', 3), 'sentHeQ': ('sentHe', 9),
    'sentZahra': ('sentZahra', 0), 'sentZahraStmt': ('sentZahra', 3), 'sentZahraQ': ('sentZahra', 9),
    'zahraWhy': ('zahraWhy', 0),
    'sentIt': ('sentIt', 0), 'sentItStmt': ('sentIt', 3), 'sentItQ': ('sentIt', 9),
    'itWeather': ('itWeather', 0),
    'sentWe': ('sentWe', 0), 'sentWeStmt': ('sentWe', 3), 'sentWeQ': ('sentWe', 8),
    'sentYou': ('sentYou', 0), 'sentYouQ': ('sentYou', 5),
    'sentThey': ('sentThey', 0), 'sentTheyStmt': ('sentThey', 3), 'sentTheyQ': ('sentThey', 8),
    'sentNames': ('sentNames', 0), 'sentNamesQ': ('sentNames', 13),
    'contractIntro': ('contractIntro', 0), 'contractWrong': ('contractWrong', 0),
    'contractWhy': ('contractWhy', 0), 'contractFix': ('contractFix', 0),
    'contractFixQ': ('contractFix', 6),
    'trapsStart': ('trapDo', 0), 'trapDo': ('trapDo', 3),
    'trapVerb': ('trapVerb', 0), 'trapVerbFix': ('trapVerb', 4),
    'trapVerb2': ('trapVerb2', 0), 'trapVerb2Fix': ('trapVerb2', 7),
    'trapOrder': ('trapOrder', 0),
    'exercise': ('exercise', 0), 'exerciseAns': ('exerciseAns', 0),
    'summary': ('summary1', 0), 'sumForms': ('summary2', 0), 'sumContract': ('summary3', 0),
    'comment': ('comment1', 0), 'commentQ': ('comment1', 7), 'commentMean': ('comment2', 0),
    'closing': ('closing1', 0), 'clLike': ('closing2', 0), 'clFollow': ('closing2', 2),
    'goodbye': ('goodbye', 0),
}
BEAT_SEC = {k: map_sec(start_of(s, i)) for k, (s, i) in BEAT_SPEC.items()}

SCENES = [
    ('hook', '1 hook', 'hook1'), ('rule', '2 rule', 'rule1'),
    ('p1Am', '3 phase1 am', 'phase1'), ('p1Is', '4 phase1 is', 'isHe'),
    ('p1Are', '5 phase1 are', 'areWe'), ('sentA', '6 sent I+she', 'sentIntro'),
    ('sentB', '7 sent he+zahra', 'sentHe'), ('sentC', '8 sent it+we', 'sentIt'),
    ('sentD', '9 sent you+they', 'sentYou'), ('sentNames', '10 sent names', 'sentNames'),
    ('contract', '11 contraction trap', 'contractIntro'), ('traps', '12 traps', 'trapDo'),
    ('exercise', '13 exercise', 'exercise'), ('summary', '14 summary', 'summary1'),
    ('comment', '15 comment', 'comment1'), ('closing', '16 closing', 'closing1'),
]
DUR_FRAMES = int(round(DUR * FPS))
lines = []
lines.append("import { defineNarrationScript } from '../../engine';")
lines.append("export const G9P4V2_FPS = 30;")
lines.append(f"// صدای Leda ساخته شد؛ بیت‌ها از ASR کلمه‌ای روی صدای نهایی (gen_storyboard.py). مدت {DUR:.1f} ثانیه (سقف ۱۷۹). مکث تمرین ۲٫۵ ثانیه قبل از جواب.")
lines.append("export const G9P4V2_BEATS = {")
for k in BEAT_SPEC:
    lines.append(f"  {k}: {int(round(BEAT_SEC[k] * FPS))}, // {BEAT_SEC[k]:.2f}s")
lines.append("} as const;")
lines.append("export const G9P4V2_SCENES = [")
for i, (sid, label, seg) in enumerate(SCENES):
    start = int(round(SEG_START[seg] * FPS)) if i else 0
    end = int(round(SEG_START[SCENES[i + 1][2]] * FPS)) if i + 1 < len(SCENES) else DUR_FRAMES
    lines.append(f"  {{ id: '{sid}', label: '{label}', from: {start}, durationInFrames: {end - start} }},")
lines.append("] as const;")
lines.append(f"export const G9P4V2_VIDEO_CONFIG = {{ id: 'ReelGrammar9L1Part4V2', durationInFrames: {DUR_FRAMES}, fps: G9P4V2_FPS, width: 1080, height: 1920 }} as const;")
lines.append("// زیرنویس فارسی؛ فرم‌های انگلیسی روی کارت‌ها هستند تا برعکس نشوند")
lines.append("export const G9P4V2_NARRATION = defineNarrationScript([")
ids = [s[0] for s in SEGMENTS]
for i, (sid, tts, cap, hl) in enumerate(SEGMENTS):
    start = SEG_START[sid]
    end = SEG_START[ids[i + 1]] if i + 1 < len(ids) else DUR - 0.3
    if sid == 'exercise':
        end = SEG_START['exerciseAns']
    lines.append(f"  {{ id: '{sid}', startSec: {start:.2f}, endSec: {end:.2f}, text: {json.dumps(cap, ensure_ascii=False)}, highlight: {json.dumps(hl, ensure_ascii=False)}, speaker: 'hero' as const }},")
lines.append("]);")
open('../storyboard.ts', 'w', encoding='utf-8').write("\n".join(lines) + "\n")
print('dur', round(DUR, 2), 'frames', DUR_FRAMES)
for sid, label, seg in SCENES:
    print(sid, round(SEG_START[seg], 2))
print('beats monotonic-ish check:')
prev = -1
for k in BEAT_SPEC:
    if BEAT_SEC[k] < prev - 0.01: print('  OUT OF ORDER', k, round(BEAT_SEC[k],2), 'prev', round(prev,2))
    prev = max(prev, BEAT_SEC[k])
