import React from 'react';
import { AbsoluteFill, Audio, Sequence, continueRender, delayRender, useCurrentFrame } from 'remotion';
import { AudioMixer, CinemaEngine, createTheme } from '../../engine';
import voiceoverAudio from './voiceover.wav';
import bgmAudio from './bgm-extended.mp3';
import sfxAudio from './sfx.wav';
import andikaBold from './assets/Andika-Bold.ttf';
import andikaRegular from './assets/Andika-Regular.ttf';

// فونت آموزشی Andika (SIL OFL 1.1) برای متن انگلیسی؛ حروف واضح برای زبان‌آموز مبتدی
const fontHandle = delayRender('Loading Andika educational font');
Promise.all([
  new FontFace('Andika', `url(${andikaRegular})`, { weight: '400' }).load(),
  new FontFace('Andika', `url(${andikaBold})`, { weight: '700' }).load(),
])
  .then((faces) => {
    faces.forEach((f) => document.fonts.add(f));
    continueRender(fontHandle);
  })
  .catch(() => continueRender(fontHandle));
import { ScenePart6 } from './scenes/Scenes';
import { G9P6_SCENES, G9P6_SUBTITLES, G9P6_VIDEO_CONFIG } from './storyboard';
// صدای یکپارچه Leda؛ زیرنویس و موشن با onset صدای نهایی.

const G9_THEME = createTheme('cosmicIndigo', {
  id: 'ReelGrammar9L1Part6',
  name: 'ReelGrammar9L1Part6',
  bgTop: '#00A651',
  bgMid: '#00A651',
  bgBottom: '#00A8FF',
  bgDeepest: '#00A651',
  primary: '#FF4D3D',
  primarySoft: '#FFD9E2',
  secondary: '#FFC400',
  secondarySoft: '#FFF3C4',
  accent: '#00A8FF',
  alert: '#FF4D3D',
  success: '#00C853',
  textPrimary: '#10233F',
  textSecondary: '#42617F',
  textMuted: '#6B8299',
  mistPrimary: 'rgba(255, 196, 0, 0.18)',
  mistSecondary: 'rgba(0, 168, 255, 0.14)',
  glowCore: '#FFFFFF',
  silhouette: '#FFFFFF',
  silhouetteEdge: '#D8E6F2',
  vignetteColor: 'rgba(255, 248, 236, 0)',
  grainOpacity: 0,
});

// آهنگ: فایل خود کاربر (bgm-loop.mp3)؛ bgm-extended نسخه کشیده‌شده همان فایل است (۲۱۳٫۶ ثانیه، بلندتر از ریل، بدون قطع وسط کار) و در پایان با fade-out قطع می‌شود؛ زیر گویندگی ducking دارد.
const BGM_DUCK_WINDOWS = [{ from: 0, to: G9P6_VIDEO_CONFIG.durationInFrames, level: 0.62, rampFrames: 10 }];

const SCENE_NODES: Record<string, React.ReactNode> = { main: <ScenePart6 /> };


const englishSpans=(text:string)=>[...text.matchAll(/[A-Za-z]+(?:(?: |، | و | یا | \/ )[A-Za-z]+)*/g)].map(m=>({start:m.index??0,end:(m.index??0)+m[0].length,text:m[0]}));
const renderSubtitle=(text:string)=>{
  const spans=englishSpans(text);
  if(!spans.length)return <span>{text}</span>;
  const segments:{text:string;en?:boolean}[]=[];let pos=0;
  for(const sp of spans){
    const before=text.slice(pos,sp.start).trim();if(before)segments.push({text:before});
    segments.push({text:sp.text,en:true});pos=sp.end;
  }
  const after=text.slice(pos).trim();if(after)segments.push({text:after});
  /* نشانهٔ پایانی تنها (؟/؛/.) به بخش قبلی می‌چسبد تا شناور و وارونه دیده نشود */
  for(let i=segments.length-1;i>0;i--){const m=segments[i].text.match(/^[؟؛.:!،]+\s*/);if(m){segments[i-1].text+=m[0].trim();segments[i].text=segments[i].text.slice(m[0].length).trim();if(!segments[i].text)segments.splice(i,1);}}
  return <span style={{display:'flex',flexDirection:'row',direction:'rtl',flexWrap:'wrap',justifyContent:'center',alignItems:'center',columnGap:'.28em',rowGap:2}}>
    {segments.map((seg,i)=>seg.en
      ?<span key={i} dir="ltr" style={{unicodeBidi:'isolate',fontFamily:"'Andika','Vazirmatn',sans-serif",fontWeight:700}}>{seg.text}</span>
      :<span key={i} dir="rtl">{seg.text}</span>)}
  </span>;
};
/* زیرنویس داخل ناحیه امن اینستاگرام: لبه پایین ۳۳۰ پیکسل از پایین قاب و چپ ریل اکشن؛
   تکه‌بندی معنایی و زمان هر تکه از onset کلمه‌ای صدای واقعی در storyboard می‌آید. */
const Subtitles: React.FC = () => {
  const frame = useCurrentFrame();
  const sec = frame / G9P6_VIDEO_CONFIG.fps;
  const line = G9P6_SUBTITLES.find((l) => sec >= l.startSec && sec < l.endSec);
  if (!line) return null;
  const chunks=line.chunks.length?line.chunks:[line.text];
  let shown=chunks[0];
  chunks.forEach((c,i)=>{if(sec>=(line.chunkStarts[i]??line.startSec))shown=c;});
  return (
    <div style={{position:'absolute',left:40,right:184,bottom:336,display:'flex',justifyContent:'center',pointerEvents:'none',zIndex:80}}>
      <div dir="rtl" style={{width:720,maxWidth:720,boxSizing:'border-box',textAlign:'center',fontFamily:"'Vazirmatn',system-ui,sans-serif",fontSize:50,fontWeight:900,lineHeight:1.35,color:'#fff',background:'rgba(6,10,20,.88)',border:'2px solid rgba(255,255,255,.25)',borderRadius:22,padding:'10px 26px',minHeight:138,display:'flex',alignItems:'center',justifyContent:'center'}}>
        {renderSubtitle(shown)}
      </div>
    </div>
  );
};

const ReelGrammar9L1Part6Inner: React.FC = () => {
  useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#00A651', overflow: 'hidden' }}>
      <Audio src={voiceoverAudio} volume={0.7} />
      <Audio src={sfxAudio} volume={0.6} />
      <AudioMixer
        bgm={{
          src: bgmAudio,
          maxVolume: 0.19,
          fadeInFrames: 16,
          fadeOutFrames: 45,
          loop: false,
          duckWindows: BGM_DUCK_WINDOWS,
        }}
      />
      {G9P6_SCENES.map((s) => (
        <Sequence key={s.id} from={s.from} durationInFrames={s.durationInFrames} name={s.label}>
          {SCENE_NODES[s.id]}
        </Sequence>
      ))}
      <Subtitles />
    </AbsoluteFill>
  );
};

export const ReelGrammar9L1Part6: React.FC = () => (
  <CinemaEngine theme={G9_THEME} quality="auto" safeZonePreset="instagram-reels" direction="rtl">
    <ReelGrammar9L1Part6Inner />
  </CinemaEngine>
);

export { G9P6_VIDEO_CONFIG };
