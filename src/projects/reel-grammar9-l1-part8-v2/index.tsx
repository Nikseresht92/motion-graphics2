import React from 'react';
import { AbsoluteFill, Sequence, continueRender, delayRender, useCurrentFrame } from 'remotion';
import { AudioMixer, CinemaEngine, SceneTransition, createTheme } from '../../engine';
import bgmAudio from './bgm-extended.mp3';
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
import { ScenePart8V2 } from './scenes/Scenes';
import { G9P8V2_BEATS, G9P8V2_SCENES, G9P8V2_SUBTITLES, G9P8V2_VIDEO_CONFIG } from './storyboard';
// آماده ساخت صدای نهایی: متن تازه با صدای قبلی هماهنگ نیست، پس صدای قدیمی پخش نمی‌شود.
// صدای آینده باید یکپارچه، هماهنگ با حرکت کند توکن‌ها و بدون بریدگی ساخته شود؛ مکث فقط در مرز طبیعی جمله.

const G9_THEME = createTheme('cosmicIndigo', {
  id: 'ReelGrammar9L1Part8V2',
  name: 'ReelGrammar9L1Part8V2',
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
const BGM_DUCK_WINDOWS = [{ from: 0, to: G9P8V2_VIDEO_CONFIG.durationInFrames, level: 0.62, rampFrames: 10 }];

const SCENE_NODES: Record<string, React.ReactNode> = { main: <ScenePart8V2 /> };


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
/* زیرنویس داخل ناحیه امن اینستاگرام و دقیقاً هم‌محور با کارت‌ها (CX = 430):
   لبه پایین ۳۴۰ پیکسل از پایین قاب؛ هر تکه با حرکت نرم بالا-آمدن وارد می‌شود. */
const Subtitles: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = G9P8V2_VIDEO_CONFIG.fps;
  const sec = frame / fps;
  const line = G9P8V2_SUBTITLES.find((l) => sec >= l.startSec && sec < l.endSec);
  if (!line) return null;
  const chunks = line.chunks.length ? line.chunks : [line.text];
  let shown = chunks[0];
  let chunkStartSec = line.chunkStarts[0] ?? line.startSec;
  chunks.forEach((c, i) => {
    const start = line.chunkStarts[i] ?? line.startSec;
    if (sec >= start) {
      shown = c;
      chunkStartSec = start;
    }
  });
  const age = Math.max(0, (sec - chunkStartSec) * fps);
  const t = Math.min(1, age / 7);
  const easeOut = 1 - Math.pow(1 - t, 3);
  return (
    <div
      style={{
        position: 'absolute',
        left: 430,
        bottom: 340,
        width: 720,
        transform: 'translateX(-50%)',
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 80,
      }}
    >
      <div
        dir="rtl"
        style={{
          width: 720,
          maxWidth: 720,
          boxSizing: 'border-box',
          textAlign: 'center',
          fontFamily: "'Vazirmatn',system-ui,sans-serif",
          fontSize: 45,
          fontWeight: 900,
          lineHeight: 1.35,
          color: '#FFFFFF',
          background: 'rgba(10, 20, 38, 0.9)',
          border: '3px solid rgba(255,255,255,0.28)',
          borderRadius: 24,
          boxShadow: '0 8px 0 rgba(16,35,63,0.42)',
          padding: '10px 24px',
          minHeight: 118,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            transform: `translateY(${(1 - easeOut) * 10}px) scale(${0.96 + 0.04 * easeOut})`,
            opacity: 0.4 + 0.6 * easeOut,
          }}
        >
          {renderSubtitle(shown)}
        </div>
      </div>
    </div>
  );
};

const PHASE_TRANSITIONS = [
  {
    key: 'v2-to-positive',
    cutFrame: G9P8V2_BEATS.positive,
    style: 'wipe-right' as const,
    durationInFrames: 16,
    color: '#007F73',
    accentColor: '#FFC400',
  },
  {
    key: 'v2-to-negative',
    cutFrame: G9P8V2_BEATS.negative,
    style: 'curtain' as const,
    durationInFrames: 18,
    color: '#8E24AA',
    accentColor: '#FF4D7D',
  },
  {
    key: 'v2-to-checklist',
    cutFrame: G9P8V2_BEATS.checklist,
    style: 'wipe-right' as const,
    durationInFrames: 16,
    color: '#00A651',
    accentColor: '#FFC400',
  },
  {
    key: 'v2-to-practice',
    cutFrame: G9P8V2_BEATS.practiceIntro,
    style: 'iris' as const,
    durationInFrames: 18,
    color: '#0096C7',
    accentColor: '#FFC400',
    irisCenterX: 430,
    irisCenterY: 900,
  },
  {
    key: 'v2-to-there',
    cutFrame: G9P8V2_BEATS.thereIntro,
    style: 'iris' as const,
    durationInFrames: 20,
    color: '#00897B',
    accentColor: '#FFC400',
    irisCenterX: 430,
    irisCenterY: 900,
  },
  {
    key: 'v2-to-summary',
    cutFrame: G9P8V2_BEATS.summary,
    style: 'iris' as const,
    durationInFrames: 18,
    color: '#0066D6',
    accentColor: '#FFC400',
    irisCenterX: 430,
    irisCenterY: 900,
  },
  {
    key: 'v2-to-ending',
    cutFrame: G9P8V2_BEATS.next,
    style: 'flash' as const,
    durationInFrames: 14,
    color: '#FFF3C4',
    accentColor: '#FFC400',
  },
];

const PhaseTransitions: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      {PHASE_TRANSITIONS.map((t) => (
        <SceneTransition
          key={t.key}
          frame={frame}
          cutFrame={t.cutFrame}
          durationInFrames={t.durationInFrames}
          style={t.style}
          color={t.color}
          accentColor={t.accentColor}
          irisCenterX={t.irisCenterX}
          irisCenterY={t.irisCenterY}
        />
      ))}
    </>
  );
};

const ReelGrammar9L1Part8V2Inner: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#00A651', overflow: 'hidden' }}>
      {/* صدای نهایی هنوز ساخته نشده است؛ voiceover.wav قبلی عمداً پخش نمی‌شود. */}
      <AudioMixer
        bgm={{
          src: bgmAudio,
          maxVolume: 0.16,
          fadeInFrames: 16,
          fadeOutFrames: 45,
          loop: false,
          duckWindows: BGM_DUCK_WINDOWS,
        }}
      />
      {G9P8V2_SCENES.map((s) => (
        <Sequence key={s.id} from={s.from} durationInFrames={s.durationInFrames} name={s.label}>
          {SCENE_NODES[s.id]}
        </Sequence>
      ))}
      <PhaseTransitions />
      <Subtitles />
    </AbsoluteFill>
  );
};

export const ReelGrammar9L1Part8V2: React.FC = () => (
  <CinemaEngine theme={G9_THEME} quality="auto" safeZonePreset="instagram-reels" direction="rtl">
    <ReelGrammar9L1Part8V2Inner />
  </CinemaEngine>
);

export { G9P8V2_VIDEO_CONFIG };
