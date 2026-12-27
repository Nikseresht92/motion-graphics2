import React from 'react';
import { AbsoluteFill, Sequence, continueRender, delayRender, useCurrentFrame } from 'remotion';
import { AudioMixer, CinemaEngine, SceneTransition, createTheme } from '../../engine';
import andikaBold from './assets/Andika-Bold.ttf';
import andikaRegular from './assets/Andika-Regular.ttf';
import { ScenePart8V3 } from './scenes/Scenes';
import { G9P8V3_BEATS, G9P8V3_SCENES, G9P8V3_SUBTITLES, G9P8V3_VIDEO_CONFIG } from './storyboard';

const fontHandle = delayRender('Loading Andika educational font for v3');
Promise.all([
  new FontFace('Andika', `url(${andikaRegular})`, { weight: '400' }).load(),
  new FontFace('Andika', `url(${andikaBold})`, { weight: '700' }).load(),
])
  .then((faces) => {
    faces.forEach((f) => document.fonts.add(f));
    continueRender(fontHandle);
  })
  .catch(() => continueRender(fontHandle));

const G9_THEME = createTheme('cosmicIndigo', {
  id: 'ReelGrammar9L1Part8V3',
  name: 'ReelGrammar9L1Part8V3',
  bgTop: '#0B3B49',
  bgMid: '#0E6B68',
  bgBottom: '#06263A',
  bgDeepest: '#06263A',
  primary: '#F43F5E',
  primarySoft: '#FFE4E6',
  secondary: '#F59E0B',
  secondarySoft: '#FEF3C7',
  accent: '#38BDF8',
  alert: '#F43F5E',
  success: '#10B981',
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#64748B',
  mistPrimary: 'rgba(245, 158, 11, 0.16)',
  mistSecondary: 'rgba(56, 189, 248, 0.14)',
  glowCore: '#FFFFFF',
  silhouette: '#FFFFFF',
  silhouetteEdge: '#CBD5E1',
  vignetteColor: 'rgba(2, 6, 23, 0)',
  grainOpacity: 0,
});

const SCENE_NODES: Record<string, React.ReactNode> = { main: <ScenePart8V3 /> };

const renderSubtitle = (text: string) => {
  const words = text.split(/\s+/).filter(Boolean);
  const groups: { en: boolean; text: string }[] = [];
  for (const w of words) {
    const en = /[A-Za-z]/.test(w);
    const last = groups[groups.length - 1];
    if (en && last?.en) last.text += ' ' + w;
    else groups.push({ en, text: w });
  }
  return (
    <span style={{ display: 'flex', flexDirection: 'row', direction: 'rtl', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', columnGap: '.26em', rowGap: 2 }}>
      {groups.map((g, i) =>
        g.en ? (
          <span key={i} dir="ltr" style={{ unicodeBidi: 'isolate', fontFamily: "'Andika','Vazirmatn',sans-serif", fontWeight: 700 }}>
            {g.text.replace(/[؛،؟]$/, '')}
            {/[؛،؟]$/.test(g.text) && (
              <span dir="rtl" style={{ fontFamily: "'Vazirmatn',sans-serif" }}>
                {({ '؛': ';', '،': ',', '؟': '?' } as Record<string, string>)[g.text.slice(-1)]}
              </span>
            )}
          </span>
        ) : (
          <span key={i} dir="rtl">
            {g.text}
          </span>
        )
      )}
    </span>
  );
};

const Subtitles: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = G9P8V3_VIDEO_CONFIG.fps;
  const sec = frame / fps;
  const line = G9P8V3_SUBTITLES.find((l) => sec >= l.startSec && sec < l.endSec);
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
  const phaseAccent =
    frame >= G9P8V3_BEATS.noBuild && frame < G9P8V3_BEATS.formula
      ? '#C084FC'
      : frame >= G9P8V3_BEATS.yesRule && frame < G9P8V3_BEATS.noBuild
        ? '#FF4D4D'
        : frame >= G9P8V3_BEATS.thereTrap && frame < G9P8V3_BEATS.thereNo
          ? '#FF4D4D'
          : frame >= G9P8V3_BEATS.thereIntro && frame < G9P8V3_BEATS.summary
            ? '#38BDF8'
            : '#FFC400';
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
          position: 'relative',
          width: 720,
          maxWidth: 720,
          boxSizing: 'border-box',
          textAlign: 'center',
          fontFamily: "'Vazirmatn',system-ui,sans-serif",
          fontSize: 45,
          fontWeight: 900,
          lineHeight: 1.35,
          color: '#FFFFFF',
          background: 'linear-gradient(180deg, rgba(15,23,42,0.88), rgba(2,6,23,0.94))',
          backdropFilter: 'blur(20px)',
          border: '1.5px solid rgba(255,255,255,0.22)',
          borderRadius: 28,
          boxShadow: '0 24px 48px rgba(2,6,23,0.48), 0 6px 14px rgba(2,6,23,0.28), inset 0 1px 0 rgba(255,255,255,0.22)',
          padding: '16px 26px 12px',
          minHeight: 120,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            background: `linear-gradient(90deg, transparent, ${phaseAccent}, transparent)`,
            boxShadow: `0 0 16px ${phaseAccent}`,
          }}
        />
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
  { key: 'v3-to-yes', cutFrame: G9P8V3_BEATS.yesBuild, style: 'wipe-right' as const, durationInFrames: 14, color: '#064E3B', accentColor: '#F59E0B' },
  { key: 'v3-to-no', cutFrame: G9P8V3_BEATS.noBuild, style: 'curtain' as const, durationInFrames: 16, color: '#3B0764', accentColor: '#FB7185' },
  { key: 'v3-to-formula', cutFrame: G9P8V3_BEATS.formula, style: 'wipe-right' as const, durationInFrames: 14, color: '#0F766E', accentColor: '#F59E0B' },
  { key: 'v3-to-practice', cutFrame: G9P8V3_BEATS.practiceIntro, style: 'iris' as const, durationInFrames: 16, color: '#0C4A6E', accentColor: '#38BDF8', irisCenterX: 430, irisCenterY: 900 },
  { key: 'v3-to-there', cutFrame: G9P8V3_BEATS.thereIntro, style: 'iris' as const, durationInFrames: 18, color: '#0F3460', accentColor: '#F59E0B', irisCenterX: 430, irisCenterY: 900 },
  { key: 'v3-to-summary', cutFrame: G9P8V3_BEATS.summary, style: 'iris' as const, durationInFrames: 16, color: '#065F46', accentColor: '#F59E0B', irisCenterX: 430, irisCenterY: 900 },
  { key: 'v3-to-ending', cutFrame: G9P8V3_BEATS.next, style: 'flash' as const, durationInFrames: 14, color: '#FEF3C7', accentColor: '#F59E0B' },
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

const ReelGrammar9L1Part8V3Inner: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#06263A', overflow: 'hidden' }}>
    {/* آماده اتصال bgm-extended.mp3 و voiceover.wav پس از ساخت صدای نهایی v3 */}
    <AudioMixer muted />
    {G9P8V3_SCENES.map((s) => (
      <Sequence key={s.id} from={s.from} durationInFrames={s.durationInFrames} name={s.label}>
        {SCENE_NODES[s.id]}
      </Sequence>
    ))}
    <PhaseTransitions />
    <Subtitles />
  </AbsoluteFill>
);

export const ReelGrammar9L1Part8V3: React.FC = () => (
  <CinemaEngine theme={G9_THEME} quality="auto" safeZonePreset="instagram-reels" direction="rtl">
    <ReelGrammar9L1Part8V3Inner />
  </CinemaEngine>
);

export { G9P8V3_VIDEO_CONFIG };
