import numpy as np, wave
sr=44100; dur=213.6; x=np.zeros(int(sr*dur),dtype=np.float32)
def tone(t,f0,f1,d,amp=0.25,kind='sine'):
    n=int(sr*d); tt=np.arange(n)/sr; f=np.linspace(f0,f1,n)
    ph=2*np.pi*np.cumsum(f)/sr
    y=np.sin(ph) if kind=='sine' else np.sign(np.sin(ph))*0.6
    env=np.exp(-tt*8)*(1-np.exp(-tt*120))
    i=int(sr*t); x[i:i+n]+= (y*env*amp).astype(np.float32)
def pop(t): tone(t,700,180,0.14,0.30)
def ding(t): tone(t,1320,1320,0.35,0.22); tone(t,1980,1980,0.3,0.10)
def buzz(t): tone(t,160,110,0.32,0.22,'square')
# پاپ روی نشستن فرم‌ها و کارت‌های کلیدی (بیت‌های ASR صدای نهایی)
for t in [0.15,4.54,17.84,30.9,43.66,48.25,56.5,65.0,72.5,75.52,77.12,84.3,88.7,
          91.92,93.38,101.2,112.2,118.9,121.08,122.54,128.02,132.44,135.8,137.92,
          146.62,149.12,150.74,189.46,192.7,194.76,204.34]:
    pop(t)
# بازر فقط روی شکل‌های غلط دام‌ها
for t in [156.4,159.47,167.28]: buzz(t)  # فقط لحظه دیده‌شدن شکل غلط؛ دام جابه‌جایی هر دو فرم درست‌اند
ding(157.24); ding(161.68); ding(179.86); ding(206.54)
pop(208.74); pop(210.14); ding(212.2)
# تیک شمارش مکث تمرین 177.50 تا 179.86
for i,t in enumerate([177.9,178.6,179.3]): tone(t,900+i*150,900+i*150,0.09,0.16)
x=np.clip(x,-0.9,0.9)
o=wave.open('/tmp/sfx3.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr)
o.writeframes((x*32767).astype(np.int16).tobytes()); o.close()
print('sfx peak',float(abs(x).max()))
