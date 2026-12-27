import React from 'react';
import { AbsoluteFill, continueRender, delayRender } from 'remotion';
import { BRIGHT_PALETTE, BrightBackdrop, Burst, MascotCharacter } from '../../engine';
import andikaBold from './assets/Andika-Bold.ttf';

const { ink: INK, teal: TEAL, yellow: YELLOW, sky: SKY } = BRIGHT_PALETTE;
const AMBER = '#8A5A00';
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
    backgroundColor: '#FFE9A8', border: `12px solid ${INK}`, borderRadius: 48,
    boxShadow: `16px 16px 0 ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: EN, fontWeight: 700, fontSize: size, direction: 'ltr', whiteSpace: 'nowrap',
  }}>
    {parts.map((p, i) => <span key={i} style={{ color: p.c }}>{p.t}</span>)}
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

export const CoverPart5V3: React.FC = () => (
  <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#0B8A4B' }}>
    {/* Exactly the previous grade-9 covers' green identity/background. */}
    <BrightBackdrop id="g9-cover" top="#12B76A" bottom="#046C4E" accent={YELLOW} frame={30} seed={41} />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
      <Burst x={540} y={830} r={540} fill={YELLOW} rotate={8} opacity={0.45} />
      {[
        { x: 110, y: 520, c: YELLOW }, { x: 970, y: 560, c: '#FFFFFF' },
        { x: 95, y: 1120, c: SKY }, { x: 985, y: 1080, c: YELLOW },
      ].map((s, i) => (
        <polygon key={i} transform={`translate(${s.x} ${s.y}) rotate(${i * 18 - 10})`}
          points="0,-52 15,-18 51,-16 22,7 31,44 0,23 -31,44 -22,7 -51,-16 -15,-18"
          fill={s.c} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      ))}
      <g transform="translate(142 790) scale(.82)">
        <path d="M0-45 C-70-95-125-20-95 55 C-70 115-20 105 0 82 C20 105 70 115 95 55 C125-20 70-95 0-45Z" fill="#FF4D3D" stroke={INK} strokeWidth={8} />
        <path d="M0-48 Q8-92 42-105" fill="none" stroke="#6B3410" strokeWidth={11} strokeLinecap="round" />
        <ellipse cx={52} cy={-82} rx={42} ry={20} fill="#00A651" stroke={INK} strokeWidth={6} transform="rotate(-24 52 -82)" />
      </g>
      <ellipse cx={880} cy={1575} rx={120} ry={24} fill="#063B24" opacity={0.35} />
      <MascotCharacter x={880} y={1567} scale={0.68} frame={70} emotion="confused" pose="shrug" look="up" hoodieColor={TEAL} />
    </svg>

    <Chip x={540} y={408} text="قسمت ۵" bg="#FFFFFF" size={78} rotate={-1.5} />
    <Chip x={540} y={582} bg={YELLOW} size={88} rotate={-1.5} text={<>
      <span>یکی یا چندتا؟</span>
      <span dir="ltr" style={{ display: 'inline-block', unicodeBidi: 'isolate', backgroundColor: '#FFFFFF', borderRadius: 999, padding: '0 26px', marginInlineStart: 18, fontFamily: EN }}>a/an</span>
    </>} />

    <Card x={285} y={1105} w={500} h={245} size={78} rotate={-4}
      parts={[{ t: 'students', c: AMBER }]} />
    <Card x={795} y={1105} w={500} h={245} size={84} rotate={-3}
      parts={[{ t: 'a\u00A0', c: TEAL }, { t: 'book', c: AMBER }]} />
    <Card x={540} y={875} w={690} h={300} size={122} rotate={2}
      parts={[{ t: 'an\u00A0', c: TEAL }, { t: 'apple', c: AMBER }]} />

    <Chip x={425} y={1372} text="گرامر نهم — درس ۱" bg="#FFFFFF" size={62} rotate={-1.5} />
    <Chip x={425} y={1504} text="به زبان ساده" bg="#FFFFFF" size={62} rotate={1} />
  </AbsoluteFill>
);
