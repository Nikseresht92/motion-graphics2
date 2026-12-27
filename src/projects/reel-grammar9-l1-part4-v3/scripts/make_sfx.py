import re, wave
import numpy as np
SR=24000
sb=open('../project/storyboard.ts',encoding='utf-8').read()
beats={k:int(v)/30 for k,v in re.findall(r'  (\w+): (\d+), //',sb)}
dur=5349/30
wrong=['trap1Wrong','trap2']
x=np.zeros(int(dur*SR),dtype=np.float32)
for name in wrong:
    start=int((beats[name]+0.1)*SR); n=int(0.32*SR); t=np.arange(n)/SR
    buzz=0.22*np.sign(np.sin(2*np.pi*165*t))*np.exp(-t*4)+0.10*np.sin(2*np.pi*330*t)*np.exp(-t*4)
    x[start:start+n]+=buzz.astype(np.float32)
out=(np.clip(x,-1,1)*32767).astype(np.int16)
w=wave.open('../project/sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes(out.tobytes()); w.close()
print('sfx',round(dur,2),'buzzers',[round(beats[n]+0.1,2) for n in wrong])
