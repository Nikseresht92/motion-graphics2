import React from 'react';
import { AbsoluteFill, continueRender, delayRender } from 'remotion';
import { BRIGHT_PALETTE, BrightBackdrop, Burst, MascotCharacter } from '../../engine';
import andikaBold from './assets/Andika-Bold.ttf';

const { ink: INK, yellow: YELLOW, sky: SKY } = BRIGHT_PALETTE;
const FONT = "'Vazirmatn', system-ui, sans-serif";
const EN = "'Andika', 'Vazirmatn', sans-serif";

// رنگ‌بندی ثابت نقش‌های دستوری مطابق داخل ریل قسمت ۸
const COLOR_YES = '#007F73';
const COLOR_NO = '#8E24AA';
const COLOR_PRON = '#1565C0';
const COLOR_VERB = '#E53935';
const COLOR_NT = '#7B1FA2';

const handle = delayRender('Loading Andika for cover part 8 v2');
new FontFace('Andika', `url(${andikaBold})`, { weight: '700' })
  .load()
  .then((f) => {
    document.fonts.add(f);
    continueRender(handle);
  })
  .catch(() => continueRender(handle));

const Card: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  size: number;
  rotate: number;
  accentBar?: string;
  parts: { t: string; c: string; tighten?: number }[];
}> = ({ x, y, w, h, size, rotate, accentBar, parts }) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      height: h,
      transform: `translate(-50%,-50%) rotate(${rotate}deg)`,
      backgroundColor: '#FFF6DE',
      border: `12px solid ${INK}`,
      borderRadius: 48,
      boxShadow: `16px 16px 0 ${INK}`,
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
    {accentBar && (
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: 24,
          backgroundColor: accentBar,
          borderRight: `7px solid ${INK}`,
        }}
      />
    )}
    <div style={{ paddingLeft: accentBar ? 18 : 0, display: 'flex', alignItems: 'baseline' }}>
      {parts.map((p, i) => (
        <span key={i} style={{ color: p.c, marginLeft: p.tighten ?? 0 }}>
          {p.t}
        </span>
      ))}
    </div>
  </div>
);

const Chip: React.FC<{
  x: number;
  y: number;
  text: React.ReactNode;
  bg: string;
  size: number;
  rotate?: number;
  color?: string;
}> = ({ x, y, text, bg, size, rotate = 0, color = INK }) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: `translate(-50%,-50%) rotate(${rotate}deg)`,
      backgroundColor: bg,
      color,
      border: `9px solid ${INK}`,
      borderRadius: 999,
      boxShadow: '10px 10px 0 rgba(16,35,63,0.5)',
      padding: '10px 52px 20px',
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

export const CoverPart8V2: React.FC = () => (
  <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#0B8A4B' }}>
    {/* هویت سبز و یکدست کاورهای سری گرامر نهم */}
    <BrightBackdrop id="g9-p8-v2-cover" top="#12B76A" bottom="#046C4E" accent={YELLOW} frame={30} seed={48} />

    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
      <Burst x={540} y={960} r={590} fill="#FFE082" rotate={6} opacity={0.25} />

      {/* ستاره‌های حاشیه‌دار سری نهم */}
      {[
        { x: 112, y: 465, c: YELLOW, s: 0.96 },
        { x: 970, y: 520, c: '#FFFFFF', s: 0.92 },
        { x: 92, y: 1295, c: SKY, s: 0.88 },
        { x: 978, y: 1245, c: YELLOW, s: 0.9 },
      ].map((st, i) => (
        <polygon
          key={i}
          transform={`translate(${st.x} ${st.y}) rotate(${i * 19 - 12}) scale(${st.s})`}
          points="0,-52 15,-18 51,-16 22,7 31,44 0,23 -31,44 -22,7 -51,-16 -15,-18"
          fill={st.c}
          stroke={INK}
          strokeWidth={7}
          strokeLinejoin="round"
        />
      ))}

      {/* نشان تزئینی علامت سؤال کوتاه سمت چپ بالا */}
      <g transform="translate(132 690) rotate(-14)">
        <circle r={68} fill="#FFFFFF" stroke={INK} strokeWidth={9} />
        <path d="M-28 52 L-54 88 L-2 68 Z" fill="#FFFFFF" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        <path d="M-22 46 L4 62 L-22 68 Z" fill="#FFFFFF" />
        <text
          x={0}
          y={28}
          textAnchor="middle"
          fontFamily={EN}
          fontWeight={700}
          fontSize={88}
          fill={COLOR_VERB}
        >
          ?
        </text>
      </g>

      {/* نشان جابه‌جایی کوچک سمت راست بالا */}
      <g transform="translate(950 708) rotate(12)">
        <rect x={-58} y={-40} width={116} height={80} rx={22} fill={SKY} stroke={INK} strokeWidth={8} />
        <path
          d="M-30 -10 H24 M12 -22 L26 -10 L12 2 M30 14 H-24 M-12 2 L-26 14 L-12 26"
          fill="none"
          stroke={INK}
          strokeWidth={8}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* سایه و مسکات ثابت کانال */}
      <ellipse cx={905} cy={1685} rx={110} ry={22} fill="#063B24" opacity={0.35} />
      <MascotCharacter
        x={905}
        y={1677}
        scale={0.6}
        frame={70}
        emotion="happy"
        pose="thumbsUp"
        look="left"
        hoodieColor="#243B6B"
      />
    </svg>

    <Chip x={540} y={392} text="قسمت ۸" bg="#FFFFFF" size={78} rotate={-1.5} />
    <Chip x={540} y={566} text="جواب کوتاه" bg={YELLOW} size={102} rotate={-1.5} />

    {/* دو کارت اصلی قسمت ۸ با رنگ‌بندی دقیق و نشانه‌گذاری درست انگلیسی */}
    <Card
      x={540}
      y={858}
      w={840}
      h={232}
      size={108}
      rotate={-2.2}
      accentBar={COLOR_YES}
      parts={[
        { t: 'Yes,', c: COLOR_YES },
        { t: '\u00a0she\u00a0', c: COLOR_PRON },
        { t: 'is', c: COLOR_VERB },
        { t: '.', c: INK },
      ]}
    />

    <Card
      x={540}
      y={1142}
      w={868}
      h={232}
      size={100}
      rotate={1.8}
      accentBar={COLOR_NO}
      parts={[
        { t: 'No,', c: COLOR_NO },
        { t: '\u00a0she\u00a0', c: COLOR_PRON },
        { t: 'is', c: COLOR_VERB },
        { t: 'n', c: COLOR_NT },
        { t: "'", c: COLOR_VERB, tighten: -6 },
        { t: 't', c: COLOR_NT, tighten: -6 },
        { t: '.', c: INK },
      ]}
    />

    <Chip x={425} y={1420} text="گرامر نهم — درس ۱" bg="#FFFFFF" size={62} rotate={-1.5} />
    <Chip x={425} y={1558} text="به زبان ساده" bg="#FFFFFF" size={62} rotate={1} />
  </AbsoluteFill>
);
