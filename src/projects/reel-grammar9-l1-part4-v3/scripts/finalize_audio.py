# -*- coding: utf-8 -*-
"""voiceover.wav یکپارچه: سکوت‌ها به ۰٫۱۳ ثانیه، مکث تمرین ۲٫۵ ثانیه ×۲، پد پایانی ۰٫۶.
سرعت صدا دست نمی‌خورد و آموزشی حذف نمی‌شود."""
import wave, json
import numpy as np
SR=24000; KEEP=13; THR=0.012; PAUSE_TOTAL=2.5; TAIL=0.6
ANS_RAW=[176.98,180.58]; LAST_END=202.55
w=wave.open('voiceover-raw.wav'); sr=w.getframerate()
x=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
assert sr==SR
win=int(sr*0.01); m=len(x)//win
rms=np.sqrt((x[:m*win].reshape(m,win)**2).mean(1)); silent=rms<THR
keep=np.ones(m,bool); i=0
while i<m:
    if silent[i]:
        j=i
        while j<m and silent[j]: j+=1
        if j-i>KEEP: keep[i+KEEP:j]=False
        i=j
    else: i+=1
cum=np.concatenate([[0],np.cumsum(keep)*0.01])
def map_sec(t):
    k=min(int(t*100),m); frac=t-k/100
    return float(cum[k]+(frac if k<m and keep[k] else 0))
idx=(np.where(keep)[0][:,None]*win+np.arange(win)[None,:]).ravel()
y=x[idx]
insert=PAUSE_TOTAL-KEEP*0.01; added=0.0; points=[]
for raw in ANS_RAW:
    p=int((map_sec(raw)+added)*sr); points.append(round(p/sr+insert,2))
    y=np.concatenate([y[:p],np.zeros(int(insert*sr),dtype=np.float32),y[p:]]); added+=insert
end=map_sec(LAST_END)+added; target=end+TAIL
y=y[:int(target*sr)] if len(y)/sr>=target else np.concatenate([y,np.zeros(int((target-len(y)/sr)*sr),dtype=np.float32)])
y=y*(0.89/max(0.89,float(abs(y).max())))
out=(np.clip(y,-1,1)*32767).astype(np.int16)
o=wave.open('../project/voiceover.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr)
o.writeframes(out.tobytes()); o.close()
print('final dur',round(len(y)/sr,2),'answers at',points,'rms',round(float(np.sqrt((y**2).mean())),4),'peak',round(float(abs(y).max()),3))
json.dump({'keep':keep.tolist(),'keep_sec':KEEP*0.01,'pause_raw':ANS_RAW,'pause_insert':insert,'pause_total':PAUSE_TOTAL,'tail':TAIL,'dur':len(y)/sr},open('timemap.json','w'))
