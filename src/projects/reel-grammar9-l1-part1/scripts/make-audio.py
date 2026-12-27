#!/usr/bin/env python3
"""
Original synthesized BGM + SFX for ReelGrammar9L1Part1.
No samples, no copyrighted material: every sound is generated here from
sine/noise math. Run: python3 make-audio.py  (needs numpy; ffmpeg for mp3)
Outputs bgm-loop.mp3 and sfx.mp3 next to the reel (../).
"""
import subprocess, os
import numpy as np

SR = 48000
rng = np.random.default_rng(42)
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.dirname(HERE)

def note_freq(midi): return 440.0 * 2 ** ((midi - 69) / 12)

def add(buf, sig, start, wrap=False):
    """Add sig into stereo buf at sample start; wrap tail for seamless loop."""
    n = len(buf)
    if wrap:
        idx = (start + np.arange(len(sig))) % n
        np.add.at(buf, idx, sig)
    else:
        end = min(n, start + len(sig))
        if end > start:
            buf[start:end] += sig[:end - start]

def pluck(midi, dur=0.45, amp=0.20, bright=0.5):
    t = np.arange(int(dur * SR)) / SR
    f = note_freq(midi)
    sig = (np.sin(2*np.pi*f*t) + bright*0.6*np.sin(4*np.pi*f*t)
           + bright*0.25*np.sin(6*np.pi*f*t))
    env = np.exp(-t * 9) * (1 - np.exp(-t * 300))
    return (sig * env * amp).astype(np.float64)

def bass(midi, dur=0.28, amp=0.16):
    t = np.arange(int(dur * SR)) / SR
    f = note_freq(midi)
    sig = np.sin(2*np.pi*f*t) + 0.3*np.sin(4*np.pi*f*t)
    env = np.exp(-t * 7) * (1 - np.exp(-t * 200))
    return sig * env * amp

def kick(amp=0.30):
    t = np.arange(int(0.16 * SR)) / SR
    f = 120 * np.exp(-t * 30) + 45
    phase = 2*np.pi*np.cumsum(f)/SR
    return np.sin(phase) * np.exp(-t * 22) * amp

def hat(amp=0.05, dur=0.05):
    n = int(dur * SR)
    noise = rng.standard_normal(n)
    hp = np.diff(np.concatenate([[0], noise]))  # crude high-pass
    return hp * np.exp(-np.arange(n)/SR * 90) * amp

def clap(amp=0.07):
    n = int(0.14 * SR)
    noise = rng.standard_normal(n)
    bp = np.convolve(noise, np.ones(24)/24, mode='same')
    env = np.exp(-np.arange(n)/SR * 35)
    return bp * env * amp * 3

def stereo(mono, pan=0.0):
    l = np.sqrt((1 - pan) / 2); r = np.sqrt((1 + pan) / 2)
    return np.stack([mono * l, mono * r], axis=1)

# ---------------------------------------------------------------- BGM loop
BPM = 112
BEAT = 60 / BPM
BAR = 4 * BEAT
CHORDS = [  # C  G  Am  F  (I V vi IV), midi roots + chord tones
    (48, [60, 64, 67, 72]),
    (43, [59, 62, 67, 71]),
    (45, [57, 60, 64, 69]),
    (41, [57, 60, 65, 69]),
]
MELODY = [  # sparse pentatonic-ish top line, (bar, beat, midi)
    (0, 0.0, 76), (0, 1.5, 74), (0, 2.5, 72),
    (1, 0.0, 74), (1, 2.0, 71),
    (2, 0.0, 72), (2, 1.5, 76), (2, 3.0, 74),
    (3, 0.0, 72), (3, 2.0, 69), (3, 3.5, 71),
]
loop_len = int(4 * BAR * SR)
bgm = np.zeros((loop_len, 2))
for bar, (root, tones) in enumerate(CHORDS):
    b0 = bar * BAR
    for e in range(8):  # eighth-note arpeggio
        tone = tones[e % 4] + (12 if e >= 4 else 0)
        pan = -0.35 + 0.7 * (e % 4) / 3
        add(bgm, stereo(pluck(tone, amp=0.13), pan), int((b0 + e * BEAT/2) * SR), wrap=True)
    for beat in range(4):
        add(bgm, stereo(bass(root + 12), 0), int((b0 + beat * BEAT) * SR), wrap=True)
        if beat in (0, 2):
            add(bgm, stereo(kick()), int((b0 + beat * BEAT) * SR), wrap=True)
        else:
            add(bgm, stereo(clap()), int((b0 + beat * BEAT) * SR), wrap=True)
        add(bgm, stereo(hat(), 0.3 if beat % 2 else -0.3),
            int((b0 + (beat + 0.5) * BEAT) * SR), wrap=True)
for bar, beat, midi in MELODY:
    add(bgm, stereo(pluck(midi, dur=0.6, amp=0.10, bright=0.35), 0.1),
        int((bar * BAR + beat * BEAT) * SR), wrap=True)
# gentle low-pass to stay out of speech harshness, then normalize RMS
k = np.ones(6) / 6
bgm = np.stack([np.convolve(bgm[:, c], k, mode='same') for c in range(2)], axis=1)
rms = np.sqrt(np.mean(bgm ** 2))
bgm *= (10 ** (-19 / 20)) / rms          # loop RMS ~= -19 dBFS before mixer gain
bgm = np.clip(bgm, -0.89, 0.89)

# ---------------------------------------------------------------- SFX stem
FPS = 30
DUR = 3223 / FPS                          # 107.6 s, matches composition
sfx = np.zeros((int(DUR * SR), 2))

def pop(amp=0.22, f0=520):
    t = np.arange(int(0.14 * SR)) / SR
    f = f0 * np.exp(-t * 18) + 180
    return np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-t * 30) * amp

def ding(amp=0.20, f=1320):
    t = np.arange(int(0.5 * SR)) / SR
    sig = np.sin(2*np.pi*f*t) + 0.4*np.sin(2*np.pi*f*2*t)
    return sig * np.exp(-t * 10) * amp

def buzz(amp=0.16):
    t = np.arange(int(0.32 * SR)) / SR
    sig = np.sign(np.sin(2*np.pi*160*t)) * 0.6 + np.sin(2*np.pi*160*t)
    return sig * np.exp(-t * 8) * (1 - np.exp(-t*150)) * amp

def tick(amp=0.14):
    t = np.arange(int(0.07 * SR)) / SR
    return np.sin(2*np.pi*1800*t) * np.exp(-t * 70) * amp

def confetti(amp=0.16):
    n = int(0.7 * SR)
    noise = rng.standard_normal(n)
    hp = np.diff(np.concatenate([[0], noise]))
    env = np.exp(-np.arange(n)/SR * 6) * (1 - np.exp(-np.arange(n)/SR * 60))
    base = hp * env * amp
    for i in range(6):  # sparkle pops inside the burst
        st = int(rng.uniform(0, 0.45) * SR)
        p = pop(amp=0.10, f0=int(rng.uniform(700, 1300)))
        base[st:st+len(p)] += p[:max(0, n-st)]
    return base

def heart(amp=0.24):
    a = pop(amp, 380); b = pop(amp*0.8, 320)
    out = np.zeros(int(0.42 * SR))
    out[:len(a)] += a
    st = int(0.17 * SR); out[st:st+len(b)] += b
    return out

# (frame, sound, label) — frames from storyboard.ts G9_BEATS
EVENTS = [
    (4,    pop(),          'hook pop'),
    (426,  pop(),          'pronoun I card'),
    (459,  pop(),          'pronoun you card'),
    (513,  pop(),          'pronoun he card'),
    (579,  pop(),          'pronoun she card'),
    (639,  pop(),          'pronoun it card'),
    (705,  pop(),          'pronoun we card'),
    (744,  pop(),          'pronoun they card'),
    (1373, pop(0.26, 640), 'you-trap pop'),
    (2268, buzz(),         'I-is mistake buzz'),
    (2355, ding(),         'mistake fix ding'),
    (2496, tick(),         'countdown tick 1'),
    (2517, tick(),         'countdown tick 2'),
    (2538, tick(0.18),     'countdown tick 3'),
    (2551, ding(0.26),     'exercise answer ding'),
    (2770, confetti(),     'comment question confetti'),
    (2887, ding(0.20),     'comment prompt ding'),
    (3068, heart(),        'like heart pop'),
    (3113, pop(0.24, 760), 'follow pop'),
    (3192, ding(0.18, 1568), 'goodbye ding'),
]
for frame, sig, label in EVENTS:
    add(sfx, stereo(sig), int(frame / FPS * SR))
    print(f'SFX {frame/FPS:7.2f}s  frame {frame:5d}  {label}')
sfx = np.clip(sfx, -0.89, 0.89)

def save_mp3(buf, name):
    raw = os.path.join(OUT, name + '.raw')
    buf.astype('<f4').tofile(raw)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR),
                    '-ac', '2', '-i', raw, '-codec:a', 'libmp3lame', '-b:a', '192k',
                    os.path.join(OUT, name + '.mp3')], check=True)
    os.remove(raw)
    print('wrote', name + '.mp3')

# bgm-loop.mp3 is the user's own file; never overwrite it.
save_mp3(sfx, 'sfx')
print(f'BGM loop {4*BAR:.2f}s @ {BPM} BPM, C major C-G-Am-F')
