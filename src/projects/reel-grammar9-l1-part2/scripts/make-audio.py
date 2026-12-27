import numpy as np, wave
sr=44100; dur=120.2; x=np.zeros(int(sr*dur),dtype=np.float32)
def tone(t,f0,f1,d,amp=0.25,kind='sine'):
    n=int(sr*d); tt=np.arange(n)/sr; f=np.linspace(f0,f1,n)
    ph=2*np.pi*np.cumsum(f)/sr
    y=np.sin(ph) if kind=='sine' else np.sign(np.sin(ph))*0.6
    env=np.exp(-tt*8)*(1-np.exp(-tt*120))
    i=int(sr*t); x[i:i+n]+= (y*env*amp).astype(np.float32)
def pop(t): tone(t,700,180,0.14,0.30)
def ding(t): tone(t,1320,1320,0.35,0.22); tone(t,1980,1980,0.3,0.10)
def buzz(t): tone(t,160,110,0.32,0.22,'square')
# short forms phase1, recap, sentence shorts, patterns, options
for t in [0.15,18.5,22.78,24.94,26.92,30.98,33.26,36.06,39.46,42.44,48.06,52.84,57.44,61.54,67.74,72.96,78.82,100.87,102.09,103.51,108.39,109.45]:
    pop(t)
buzz(88.2); ding(89.26); ding(96.87); ding(110.47); pop(115.85); pop(116.6); ding(118.71)
for i,t in enumerate([95.2,95.87,96.54]): tone(t,900+i*150,900+i*150,0.09,0.16)
x=np.clip(x,-0.9,0.9)
o=wave.open('/tmp/sfx.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr)
o.writeframes((x*32767).astype(np.int16).tobytes()); o.close()
print('sfx peak',float(abs(x).max()))
