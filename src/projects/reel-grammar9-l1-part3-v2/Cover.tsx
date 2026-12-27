import React from 'react';
import { AbsoluteFill, continueRender, delayRender } from 'remotion';
import { BRIGHT_PALETTE, BrightBackdrop, Burst, MascotCharacter } from '../../engine';
import andikaBold from './assets/Andika-Bold.ttf';

const { ink: INK, coral: CORAL, teal: TEAL, yellow: YELLOW, sky: SKY } = BRIGHT_PALETTE;
const BLUE = '#00A8FF'; // ضمیر آسمانی، هم‌رنگ ریل
const PURPLE = '#7C3AED';
const FONT = "'Vazirmatn', system-ui, sans-serif";
const EN = "'Andika', 'Vazirmatn', sans-serif";

const handle = delayRender('Loading Andika for cover');
new FontFace('Andika', `url(${andikaBold})`, { weight: '700' })
  .load()
  .then((f) => { document.fonts.add(f); continueRender(handle); })
  .catch(() => continueRender(handle));

const Card: React.FC<{ x: number; y: number; parts: { t: string; c: string }[]; rotate: number; size: number }> =
  ({ x, y, parts, rotate, size }) => (
    <div style={{
      position: 'absolute', left: x, top: y, width: 360, height: 300,
      transform: `translate(-50%,-50%) rotate(${rotate}deg)`,
      backgroundColor: '#F3EEE6', border: `12px solid ${INK}`, borderRadius: 48,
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
      boxShadow: `10px 10px 0 rgba(16,35,63,0.5)`, padding: '10px 52px 20px',
      fontFamily: FONT, fontWeight: 900, fontSize: size, direction: 'rtl', whiteSpace: 'nowrap', lineHeight: 1.3,
    }}>{text}</div>
  );

export const CoverPart3: React.FC = () => (
  <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#0B8A4B' }}>
    <BrightBackdrop id="g9-cover3" top="#12B76A" bottom="#046C4E" accent={YELLOW} frame={30} seed={41} />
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
      <ellipse cx={880} cy={1530} rx={120} ry={24} fill="#063B24" opacity={0.35} />
      <MascotCharacter x={880} y={1522} scale={0.74} frame={70} emotion="confident" pose="point" look="up" hoodieColor={TEAL} />
    </svg>
    <Chip x={540} y={408} text="قسمت ۳" bg="#FFFFFF" size={78} rotate={-1.5} />
    <Chip x={540} y={582} text={<><span>منفی کردن افعال</span><span dir="ltr" style={{ display: 'inline-block', unicodeBidi: 'isolate', backgroundColor: '#FFFFFF', borderRadius: 999, padding: '0 26px', marginInlineStart: 18, fontFamily: EN }} >to be</span></>} bg={YELLOW} size={88} rotate={-1.5} />
    <Card x={195} y={968} parts={[{ t: 'I', c: BLUE }, { t: "'m\u00A0", c: CORAL }, { t: 'not', c: PURPLE }]} rotate={-5} size={82} />
    <Card x={885} y={968} parts={[{ t: 'are', c: CORAL }, { t: 'n', c: PURPLE }, { t: "'", c: CORAL }, { t: 't', c: PURPLE }]} rotate={-3} size={104} />
    <Card x={540} y={922} parts={[{ t: 'is', c: CORAL }, { t: 'n', c: PURPLE }, { t: "'", c: CORAL }, { t: 't', c: PURPLE }]} rotate={2} size={118} />
    <Chip x={425} y={1240} text="به زبان ساده" bg="#FFFFFF" size={62} rotate={-1.5} />
    <Chip x={425} y={1372} text="گرامر نهم — درس ۱" bg="#FFFFFF" size={62} rotate={1} />
  </AbsoluteFill>
);
