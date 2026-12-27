import React from 'react';
import { AbsoluteFill, continueRender, delayRender } from 'remotion';
import { BRIGHT_PALETTE, BrightBackdrop, Burst, MascotCharacter } from '../../engine';
import andikaBold from './assets/Andika-Bold.ttf';

const { ink: INK, yellow: YELLOW, sky: SKY } = BRIGHT_PALETTE;
const FONT = "'Vazirmatn', system-ui, sans-serif";
const EN = "'Andika', 'Vazirmatn', sans-serif";

const handle = delayRender('Loading Andika for cover');
new FontFace('Andika', `url(${andikaBold})`, { weight: '700' })
  .load()
  .then((f) => { document.fonts.add(f); continueRender(handle); })
  .catch(() => continueRender(handle));

const Card: React.FC<{
  x: number; y: number; w: number; h: number; size: number; rotate: number;
  parts: { t: string; c: string }[];
}> = ({ x, y, w, h, size, rotate, parts }) => (
  <div style={{
    position: 'absolute', left: x, top: y, width: w, height: h,
    transform: `translate(-50%,-50%) rotate(${rotate}deg)`,
    backgroundColor: '#FFF6DE', border: `12px solid ${INK}`, borderRadius: 48,
    boxShadow: `16px 16px 0 ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: EN, fontWeight: 700, fontSize: size, direction: 'ltr', whiteSpace: 'nowrap',
  }}>
    {parts.map((p, i) => <span key={i} style={{ color: p.c, marginLeft: p.t.startsWith("'") ? -24 : 0 }}>{p.t}</span>)}
  </div>
);

const Chip: React.FC<{ x: number; y: number; text: React.ReactNode; bg: string; size: number; rotate?: number }> =
  ({ x, y, text, bg, size, rotate = 0 }) => (
    <div style={{
      position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rotate}deg)`,
      backgroundColor: bg, color: INK, border: `9px solid ${INK}`, borderRadius: 999,
      boxShadow: '10px 10px 0 rgba(16,35,63,0.5)', padding: '10px 52px 20px',
      fontFamily: FONT, fontWeight: 900, fontSize: size, direction: 'rtl', whiteSpace: 'nowrap', lineHeight: 1.3,
    }}>{text}</div>
  );

export const CoverPart9: React.FC = () => (
  <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#0B8A4B' }}>
    {/* Exactly the previous grade-9 covers' green identity/background. */}
    <BrightBackdrop id="g9-cover" top="#12B76A" bottom="#046C4E" accent={YELLOW} frame={30} seed={41} />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
      <Burst x={540} y={830} r={540} fill={'#FFE082'} rotate={8} opacity={0.26} />
      {[
        { x: 110, y: 520, c: YELLOW }, { x: 970, y: 560, c: '#FFFFFF' },
        { x: 95, y: 1120, c: SKY }, { x: 985, y: 1080, c: YELLOW },
      ].map((s, i) => (
        <polygon key={i} transform={`translate(${s.x} ${s.y}) rotate(${i * 18 - 10})`}
          points="0,-52 15,-18 51,-16 22,7 31,44 0,23 -31,44 -22,7 -51,-16 -15,-18"
          fill={s.c} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      ))}
      <g transform="translate(118 745) scale(.68)"><circle r={86} fill="#FF4D3D" stroke={INK} strokeWidth={8}/><path d="M0-80 Q10-120 46-132" fill="none" stroke="#6B3410" strokeWidth={11} strokeLinecap="round"/><ellipse cx={56} cy={-104} rx={42} ry={20} fill="#00A651" stroke={INK} strokeWidth={6} transform="rotate(-24 56 -104)"/></g><g transform="translate(118 745) scale(.001)">
        <path d="M-95-38 L0-90 L95-38 V74 L0 120 L-95 74Z" fill="#E8A33D" stroke={INK} strokeWidth={8} />
        <path d="M-95-38 L0 12 L95-38M0 12v108" fill="none" stroke={INK} strokeWidth={7} />
        <rect x={-58} y={42} width={52} height={34} fill="#FFF3C4" stroke={INK} strokeWidth={5} />
      </g>
      <ellipse cx={905} cy={1685} rx={110} ry={22} fill="#063B24" opacity={0.35} />
      <MascotCharacter x={905} y={1677} scale={0.6} frame={70} emotion="confused" pose="shrug" look="up" hoodieColor={'#243B6B'} />
    </svg>

    <Chip x={540} y={408} text="قسمت ۹" bg="#FFFFFF" size={78} rotate={-1.5} />
<Chip x={540} y={582} bg={YELLOW} size={72} rotate={-1.5} text="مالکیت آدم‌ها و حیوان‌ها" />

    <Card x={285} y={1115} w={500} h={215} size={56} rotate={-4}
      parts={[{ t: 'teachers', c: '#1565C0' }, { t: "'", c: '#E53935' }, { t: '\u00a0office', c: '#B26A00' }]} />
    <Card x={795} y={1115} w={500} h={215} size={50} rotate={-3}
      parts={[{ t: 'children', c: '#1565C0' }, { t: "'s", c: '#E53935' }, { t: '\u00a0books', c: '#B26A00' }]} />
    <Card x={540} y={855} w={690} h={265} size={104} rotate={2}
      parts={[{ t: 'Kate', c: '#1565C0' }, { t: "'s", c: '#E53935' }, { t: '\u00a0scarf', c: '#B26A00' }]} />

    <Chip x={425} y={1405} text="گرامر نهم — درس ۲" bg="#FFFFFF" size={62} rotate={-1.5} />
    <Chip x={425} y={1545} text="به زبان ساده" bg="#FFFFFF" size={62} rotate={1} />
  </AbsoluteFill>
);
