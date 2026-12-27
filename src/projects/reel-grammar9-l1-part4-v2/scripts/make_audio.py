# -*- coding: utf-8 -*-
"""ساخت sfx.wav (فقط بازر روی فرم‌های غلط) و placeholder ساکت voiceover.wav.
بعد از ساخت صدای واقعی Leda: بیت‌های غلط از storyboard نهایی خوانده و این
اسکریپت با --sfx-only دوباره اجرا می‌شود تا بازرها روی زمان واقعی بیفتند.
"""
import re, sys, wave
import numpy as np

SR = 24000
sb = open('project/storyboard.ts', encoding='utf-8').read()
beats = {k: int(v) / 30 for k, v in re.findall(r'  (\w+): (\d+), //', sb)}
dur = int(re.search(r"VIDEO_CONFIG = { id: 'ReelGrammar9L1Part4V2', durationInFrames: (\d+)", sb).group(1)) / 30

# بازر فقط روی غلط واقعی: She's kind? / Do she is kind? / Is you / Are he / She is kind?
wrong = ['contractWrong', 'trapDo', 'trapVerb', 'trapVerb2', 'trapOrder']
x = np.zeros(int(dur * SR), dtype=np.float32)
for name in wrong:
    start = int((beats[name] + 0.15) * SR)
    n = int(0.32 * SR)
    t = np.arange(n) / SR
    buzz = 0.22 * np.sign(np.sin(2 * np.pi * 165 * t)) * np.exp(-t * 4)
    buzz += 0.10 * np.sin(2 * np.pi * 330 * t) * np.exp(-t * 4)
    x[start:start + n] += buzz.astype(np.float32)

def write_wav(path, data):
    out = (np.clip(data, -1, 1) * 32767).astype(np.int16)
    w = wave.open(path, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes(out.tobytes()); w.close()
    print(path, round(len(data) / SR, 2), 's')

write_wav('project/sfx.wav', x)
print('buzzers at', [round(beats[n] + 0.15, 2) for n in wrong])
if '--sfx-only' not in sys.argv:
    write_wav('project/voiceover.wav', np.zeros(int(dur * SR), dtype=np.float32))
    print('WARNING: voiceover.wav is a silent placeholder (TTS quota 429)')
