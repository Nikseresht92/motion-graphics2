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
import { ScenePart9 } from './scenes/Scenes';
import { G9P9_SCENES, G9P9_SUBTITLES, G9P9_VIDEO_CONFIG } from './storyboard';
// صدای یکپارچه نهایی؛ زیرنویس و موشن از onset صدای نهایی هم‌زمان شده‌اند.

const G9_THEME = createTheme('cosmicIndigo', {
  id: 'ReelGrammar9L2SeeAlsoPart9',
  name: 'ReelGrammar9L2SeeAlsoPart9',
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
const BGM_DUCK_WINDOWS = [{ from: 0, to: G9P9_VIDEO_CONFIG.durationInFrames, level: 0.62, rampFrames: 10 }];

const SCENE_NODES: Record<string, React.ReactNode> = { main: <ScenePart9 /> };


const renderSubtitle=(text:string)=>{
  const words=text.split(/\s+/).filter(Boolean);
  const groups:{en:boolean;text:string}[]=[];
  for(const w of words){const en=/[A-Za-z]/.test(w);const last=groups[groups.length-1];
    if(en&&last?.en)last.text+=' '+w;else groups.push({en,text:w});}
  return <span style={{display:'flex',flexDirection:'row',direction:'rtl',flexWrap:'wrap',justifyContent:'center',alignItems:'center',columnGap:'.26em',rowGap:2}}>
    {groups.map((g,i)=>g.en
      ?<span key={i} dir="ltr" style={{unicodeBidi:'isolate',fontFamily:"'Andika','Vazirmatn',sans-serif",fontWeight:700}}>{g.text.replace(/[؛،؟]$/,'')}{/[؛،؟]$/.test(g.text)&&<span dir="rtl" style={{fontFamily:"'Vazirmatn',sans-serif"}}>{({'؛':';','،':',','؟':'?'} as Record<string,string>)[g.text.slice(-1)]}</span>}</span>
      :<span key={i} dir="rtl">{g.text}</span>)}
  </span>;
};
/* زیرنویس داخل ناحیه امن اینستاگرام: لبه پایین ۲۹۲ پیکسل از پایین قاب (پایین‌تر از
   نسخه قبل، هنوز بالای کپشن/نام کاربری) و لبه راست ~۸۹۰، چپ ریل اکشن؛
   تکه‌بندی معنایی و زمان هر تکه از onset کلمه‌ای صدای واقعی در storyboard می‌آید. */
const Subtitles: React.FC = () => {
  const frame = useCurrentFrame();
  const sec = frame / G9P9_VIDEO_CONFIG.fps;
  const line = G9P9_SUBTITLES.find((l) => sec >= l.startSec && sec < l.endSec);
  if (!line) return null;
  const chunks=line.chunks.length?line.chunks:[line.text];
  let shown=chunks[0];
  chunks.forEach((c,i)=>{if(sec>=(line.chunkStarts[i]??line.startSec))shown=c;});
  return (
    <div style={{position:'absolute',left:40,right:152,bottom:292,display:'flex',justifyContent:'center',pointerEvents:'none',zIndex:80}}>
      <div dir="rtl" style={{width:760,maxWidth:760,boxSizing:'border-box',textAlign:'center',fontFamily:"'Vazirmatn',system-ui,sans-serif",fontSize:46,fontWeight:900,lineHeight:1.35,color:'#fff',background:'rgba(6,10,20,.88)',border:'2px solid rgba(255,255,255,.25)',borderRadius:22,padding:'8px 24px',minHeight:122,display:'flex',alignItems:'center',justifyContent:'center'}}>
        {renderSubtitle(shown)}
      </div>
    </div>
  );
};

const ReelGrammar9L2SeeAlsoPart9Inner: React.FC = () => {
  useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#00A651', overflow: 'hidden' }}>
      <Audio src={voiceoverAudio} volume={0.95} />
      <Audio src={sfxAudio} volume={0.72} />
      <AudioMixer
        bgm={{
          src: bgmAudio,
          maxVolume: 0.21,
          fadeInFrames: 16,
          fadeOutFrames: 45,
          loop: false,
          duckWindows: BGM_DUCK_WINDOWS,
        }}
      />
      {G9P9_SCENES.map((s) => (
        <Sequence key={s.id} from={s.from} durationInFrames={s.durationInFrames} name={s.label}>
          {SCENE_NODES[s.id]}
        </Sequence>
      ))}
      <Subtitles />
    </AbsoluteFill>
  );
};

export const ReelGrammar9L2SeeAlsoPart9: React.FC = () => (
  <CinemaEngine theme={G9_THEME} quality="auto" safeZonePreset="instagram-reels" direction="rtl">
    <ReelGrammar9L2SeeAlsoPart9Inner />
  </CinemaEngine>
);

export { G9P9_VIDEO_CONFIG };
