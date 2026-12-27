import React from 'react';
import { AbsoluteFill, continueRender, delayRender } from 'remotion';
import { MascotCharacter } from '../../engine';
import andikaBold from './assets/Andika-Bold.ttf';

const INK = '#0D1F38';
const YELLOW = '#FBBF24';
const SKY = '#0EA5E9';
const FONT = "'Vazirmatn', system-ui, sans-serif";
const EN = "'Andika', 'Vazirmatn', sans-serif";

const COLOR_YES = '#059669';
const COLOR_NO = '#7E22CE';
const COLOR_PRON = '#2563EB';
const COLOR_VERB = '#E11D48';
const COLOR_NT = '#7C3AED';

const handle = delayRender('Loading Andika for cover part 8 v3');
new FontFace('Andika', `url(${andikaBold})`, { weight: '700' })
  .load()
  .then((f) => {
    document.fonts.add(f);
    continueRender(handle);
  })
  .catch(() => continueRender(handle));

const GlassCard: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  size: number;
  rotate: number;
  accent: string;
  parts: { t: string; c: string; tighten?: number }[];
}> = ({ x, y, w, h, size, rotate, accent, parts }) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      height: h,
      transform: `translate(-50%,-50%) rotate(${rotate}deg)`,
      background: 'linear-gradient(170deg, rgba(255,255,255,0.98) 0%, rgba(241,247,255,0.95) 100%)',
      border: '3px solid rgba(255,255,255,0.9)',
      borderRadius: 46,
      boxShadow: `0 38px 70px -18px rgba(2,12,28,0.52), 0 14px 28px -8px ${accent}55, inset 0 3px 0 #FFFFFF`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: EN,
      fontWeight: 700,
      fontSize: size,
      direction: 'ltr',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
    }}
  >
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: 22,
        background: `linear-gradient(180deg, ${accent}, ${YELLOW})`,
      }}
    />
    <div
      style={{
        position: 'absolute',
        left: -60,
        top: -90,
        width: 380,
        height: 190,
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.68)',
        transform: 'rotate(-16deg)',
        pointerEvents: 'none',
      }}
    />
    <div style={{ paddingLeft: 16, display: 'flex', alignItems: 'baseline' }}>
      {parts.map((p, i) => (
        <span key={i} style={{ color: p.c, marginLeft: p.tighten ?? 0 }}>
          {p.t}
        </span>
      ))}
    </div>
  </div>
);

const StudioChip: React.FC<{
  x: number;
  y: number;
  text: React.ReactNode;
  bg: string;
  size: number;
  rotate?: number;
  color?: string;
  shadowColor?: string;
}> = ({ x, y, text, bg, size, rotate = 0, color = INK, shadowColor = 'rgba(2,12,28,0.38)' }) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: `translate(-50%,-50%) rotate(${rotate}deg)`,
      background: bg,
      color,
      border: '3px solid rgba(255,255,255,0.85)',
      borderRadius: 999,
      boxShadow: `0 24px 42px -12px ${shadowColor}, inset 0 2px 0 rgba(255,255,255,0.75)`,
      padding: '10px 48px 18px',
      fontFamily: FONT,
      fontWeight: 900,
      fontSize: size,
      direction: 'rtl',
      whiteSpace: 'nowrap',
      lineHeight: 1.3,
    }}
  >
    {text}
  </div>
);

export const CoverPart8V3: React.FC = () => (
  <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#06263A' }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <linearGradient id="cov-pro-bg" x1="0.1" y1="0" x2="0.88" y2="1">
          <stop offset="0%" stopColor="#064E3B" />
          <stop offset="52%" stopColor="#0D6E6E" />
          <stop offset="100%" stopColor="#071E35" />
        </linearGradient>
        <radialGradient id="cov-pro-key" cx="50%" cy="46%" r="55%">
          <stop offset="0%" stopColor="#34D399" stopOpacity="0.34" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cov-pro-warm" cx="15%" cy="16%" r="44%">
          <stop offset="0%" stopColor="#FDE047" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#FDE047" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cov-pro-ray" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <pattern id="cov-pro-grid" width="84" height="84" patternUnits="userSpaceOnUse">
          <path d="M84 0 H0 V84" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.07" />
        </pattern>
        <filter id="cov-pro-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>

      <rect width={1080} height={1920} fill="url(#cov-pro-bg)" />
      <rect width={1080} height={1920} fill="url(#cov-pro-grid)" />
      <rect width={1080} height={1920} fill="url(#cov-pro-key)" />
      <rect width={1080} height={1920} fill="url(#cov-pro-warm)" />

      {/* پرتوهای نوری استودیویی */}
      <polygon points="80,0 380,0 120,1920 -180,1920" fill="url(#cov-pro-ray)" />
      <polygon points="620,0 920,0 660,1920 360,1920" fill="url(#cov-pro-ray)" />

      {/* حلقه‌های مداری پشت کارت‌ها */}
      <circle cx={540} cy={980} r={460} fill="none" stroke="#FFFFFF" strokeWidth={1.6} opacity={0.18} />
      <circle cx={540} cy={980} r={370} fill="none" stroke="#FBBF24" strokeWidth={3} strokeDasharray="16 26" opacity={0.34} />

      {/* ستاره‌های میکرو درخشان */}
      {[
        { x: 112, y: 455, c: YELLOW, s: 0.72 },
        { x: 968, y: 505, c: '#FFFFFF', s: 0.68 },
        { x: 92, y: 1295, c: SKY, s: 0.62 },
        { x: 978, y: 1240, c: YELLOW, s: 0.64 },
      ].map((st, i) => (
        <path
          key={i}
          transform={`translate(${st.x} ${st.y}) scale(${st.s})`}
          d="M0 -42 Q0 0 42 0 Q0 0 0 42 Q0 0 -42 0 Q0 0 0 -42Z"
          fill={st.c}
          opacity={0.9}
        />
      ))}

      {/* هاله نوری و مسکات استودیویی با کنتراست بالا */}
      <circle cx={918} cy={1548} r={195} fill="#38BDF8" opacity={0.22} />
      <circle cx={918} cy={1548} r={148} fill="none" stroke={YELLOW} strokeWidth={3.5} strokeDasharray="14 18" opacity={0.48} />
      <ellipse cx={918} cy={1666} rx={108} ry={20} fill="#020617" opacity={0.46} />
      <MascotCharacter
        x={918}
        y={1657}
        scale={0.56}
        frame={70}
        emotion="happy"
        pose="thumbsUp"
        look="left"
        hoodieColor="#2563EB"
      />

      <rect width={1080} height={1920} filter="url(#cov-pro-grain)" opacity={0.032} />
    </svg>

    <StudioChip x={540} y={388} text="قسمت ۸" bg="rgba(255,255,255,0.96)" size={70} />
    <StudioChip
      x={540}
      y={562}
      text="۲ کلمه اول رو برعکس کن!"
      bg="linear-gradient(135deg, #FDE047 0%, #F59E0B 100%)"
      size={72}
      shadowColor="rgba(245,158,11,0.52)"
    />

    <GlassCard
      x={540}
      y={858}
      w={848}
      h={232}
      size={108}
      rotate={-1.8}
      accent={COLOR_YES}
      parts={[
        { t: 'Yes,', c: COLOR_YES },
        { t: '\u00a0he\u00a0', c: COLOR_PRON },
        { t: 'is', c: COLOR_VERB },
        { t: '.', c: INK },
      ]}
    />

    <GlassCard
      x={540}
      y={1144}
      w={874}
      h={232}
      size={100}
      rotate={1.6}
      accent={COLOR_NO}
      parts={[
        { t: 'No,', c: COLOR_NO },
        { t: '\u00a0she\u00a0', c: COLOR_PRON },
        { t: 'is', c: COLOR_VERB },
        { t: 'n', c: COLOR_NT },
        { t: "'", c: COLOR_VERB, tighten: -1 },
        { t: 't', c: COLOR_NT, tighten: -1 },
        { t: '.', c: INK },
      ]}
    />

    {/* مدالیون تعویض طلایی بین دو کارت */}
    <div
      style={{
        position: 'absolute',
        left: 932,
        top: 998,
        width: 108,
        height: 108,
        transform: 'translate(-50%,-50%) rotate(10deg)',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #FDE047, #F59E0B)',
        border: '5px solid #FFFFFF',
        boxShadow: '0 22px 40px -10px rgba(245,158,11,0.6)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: EN,
        fontWeight: 700,
        fontSize: 54,
        color: INK,
      }}
    >
      ⇄
    </div>

    <StudioChip x={540} y={1422} text="گرامر نهم — درس ۱" bg="rgba(255,255,255,0.96)" size={54} />
    <StudioChip x={540} y={1554} text="ترفند ساده جواب کوتاه" bg="rgba(15,23,42,0.78)" color="#FFFFFF" size={46} />
  </AbsoluteFill>
);
