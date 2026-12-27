import React from 'react';
import { AbsoluteFill, continueRender, delayRender } from 'remotion';
import { BRIGHT_PALETTE, MascotCharacter } from '../../engine';
import andikaBold from './assets/Andika-Bold.ttf';

const { ink: INK, yellow: YELLOW, sky: SKY } = BRIGHT_PALETTE;
const TEAL = '#007F73';
const AMBER = '#8A5A00';
const FONT = "'Vazirmatn', system-ui, sans-serif";
const EN = "'Andika', 'Vazirmatn', sans-serif";

const handle = delayRender('Loading Andika for cover');
new FontFace('Andika', `url(${andikaBold})`, { weight: '700' })
  .load()
  .then((f) => { document.fonts.add(f); continueRender(handle); })
  .catch(() => continueRender(handle));

const Card: React.FC<{ x: number; y: number; parts: { t: string; c: string }[]; rotate: number; size: number; w?: number }> =
  ({ x, y, parts, rotate, size, w = 300 }) => (
    <div style={{
      position: 'absolute', left: x, top: y, width: w, height: 200,
      transform: `translate(-50%,-50%) rotate(${rotate}deg)`,
      backgroundColor: '#FFFFFF', border: `12px solid ${INK}`, borderRadius: 48,
      boxShadow: `16px 16px 0 ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: EN, fontWeight: 700, fontSize: size, direction: 'ltr', whiteSpace: 'nowrap',
    }}>
      {parts.map((p, i) => <span key={i} style={{ color: p.c }}>{p.t}</span>)}
    </div>
  );

const Chip: React.FC<{ x: number; y: number; text: React.ReactNode; bg: string; color?: string; size: number; rotate?: number }> =
  ({ x, y, text, bg, color = INK, size, rotate = 0 }) => (
    <div style={{
      position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rotate}deg)`,
      backgroundColor: bg, color, border: `9px solid ${INK}`, borderRadius: 999,
      boxShadow: `10px 10px 0 rgba(16,35,63,0.5)`, padding: '8px 28px 16px',
      fontFamily: FONT, fontWeight: 900, fontSize: size, direction: 'rtl', whiteSpace: 'nowrap', lineHeight: 1.3,
    }}>{text}</div>
  );

export const CoverPart5V2: React.FC = () => (
  <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#00A651' }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
      <defs><linearGradient id="cover5-calm" x1="0" y1="0" x2="0.65" y2="1"><stop offset="0%" stopColor="#00B84F" /><stop offset="58%" stopColor="#00A896" /><stop offset="100%" stopColor="#0066D6" /></linearGradient></defs>
      <rect width={1080} height={1920} fill="url(#cover5-calm)" />
      <circle cx={540} cy={900} r={470} fill="#FFFFFF" opacity={0.16} />
    </svg>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
      {/* هاله نرم و حلقه نقطه‌چین به‌جای انفجار نور خورشیدی */}
      <ellipse cx={540} cy={900} rx={470} ry={420} fill={YELLOW} opacity={0.18} />
      <circle cx={540} cy={900} r={430} fill="none" stroke="#FFFFFF" strokeWidth={12} strokeDasharray="4 34" strokeLinecap="round" opacity={0.5} />
      <circle cx={150} cy={430} r={170} fill="#FFFFFF" opacity={0.1} />
      <circle cx={950} cy={1420} r={210} fill={YELLOW} opacity={0.12} />
      {[
        { x: 120, y: 560, c: YELLOW }, { x: 925, y: 600, c: '#FFFFFF' },
        { x: 120, y: 1160, c: SKY }, { x: 925, y: 1120, c: YELLOW },
      ].map((s, i) => (
        <polygon key={i} transform={`translate(${s.x} ${s.y}) rotate(${i * 18 - 10})`}
          points="0,-52 15,-18 51,-16 22,7 31,44 0,23 -31,44 -22,7 -51,-16 -15,-18"
          fill={s.c} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      ))}
      <ellipse cx={208} cy={1492} rx={96} ry={20} fill="#063B24" opacity={0.35} />
      <MascotCharacter x={208} y={1512} scale={0.82} frame={70} emotion="confused" pose="shrug" look="up" hoodieColor={TEAL} />
    </svg>
    <Chip x={540} y={500} text="قسمت ۵" bg="#FFFFFF" size={66} rotate={-1.5} />
    <Chip x={540} y={650} text={<><span>مفرد و جمع اسم و</span><span dir="ltr" style={{ display: 'inline-block', unicodeBidi: 'isolate', backgroundColor: '#FFFFFF', borderRadius: 999, padding: '0 16px', marginInlineStart: 10, fontFamily: EN }} >a/an</span></>} bg={YELLOW} size={88} rotate={-1.5} />
    <Card x={288} y={1080} parts={[{ t: 'students', c: AMBER }]} rotate={-5} size={86} w={440} />
    <Card x={792} y={1080} parts={[{ t: 'children', c: AMBER }]} rotate={-3} size={86} w={440} />
    <Card x={540} y={875} parts={[{ t: "an\u00A0", c: TEAL }, { t: 'apple', c: AMBER }]} rotate={2} size={102} w={600} />
    <Chip x={640} y={1295} text="گرامر نهم — درس ۱" bg="#FFFFFF" size={58} rotate={-1.5} />
    <Chip x={640} y={1420} text="به زبان ساده" bg="#FFFFFF" size={58} rotate={1} />
    <div dir="ltr" style={{ position: 'absolute', left: 540, top: 1548, transform: 'translateX(-50%)', display: 'flex', gap: 22, fontFamily: EN, fontWeight: 700, fontSize: 48, color: INK }}>
      {['@Prospect.pro', '@Pixlod'].map(n => (
        <span key={n} style={{ backgroundColor: '#FFFFFF', border: `8px solid ${INK}`, borderRadius: 999, padding: '10px 30px', boxShadow: '8px 8px 0 rgba(16,35,63,0.5)', whiteSpace: 'nowrap' }}>{n}</span>))}
    </div>
  </AbsoluteFill>
);
