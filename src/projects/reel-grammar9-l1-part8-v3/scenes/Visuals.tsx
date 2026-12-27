import React from 'react';
import { withAlpha } from '../../../engine';
import { G9P8V3_BEATS as B } from '../storyboard';

// سیستم رنگ و نور استودیویی واحد برای نسخه v3 (الهام‌گرفته از Kurzgesagt / Keynote / Duolingo Studio)
const INK = '#0D1F38';
const SUBJECT = '#2563EB';
const TOBE = '#E11D48';
const YELLOW = '#FBBF24';
const SKY = '#0EA5E9';
const FONT = "'Vazirmatn',system-ui,sans-serif";
const EN = "'Andika','Vazirmatn',sans-serif";
const CX = 430;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const seg = (f: number, a: number, b: number) => clamp01((f - a) / Math.max(1, b - a));
const easeIO = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export const Svg: React.FC<{ children: React.ReactNode; zIndex?: number }> = ({ children, zIndex }) => (
  <svg
    width={1080}
    height={1920}
    viewBox="0 0 1080 1920"
    style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex }}
  >
    {children}
  </svg>
);

// استودیوی سیکلورامای چندلایه با نورپردازی سه‌نقطه‌ای، گلیف‌های عمق‌دار پارالاکس،
// بوکه سه‌عمقه، افق صحنه و بافت گرین سینمایی ظریف (حذف کامل حس تخت وکتوری)
export const V3Bg: React.FC<{ frame: number }> = ({ frame }) => {
  const stops: [number, string, string, string, string][] = [
    // [frame, top, mid, bottom, rimGlow]
    [0, '#0B3B49', '#0E6B68', '#06263A', '#34D399'],
    [B.yesBuild, '#064E3B', '#0F766E', '#0A2540', '#10B981'],
    [B.noBuild, '#3B0764', '#581C87', '#0F172A', '#E879F9'],
    [B.formula, '#0C4A6E', '#0369A1', '#0B3B49', '#38BDF8'],
    [B.practiceIntro, '#0F3460', '#0D6E6E', '#082032', '#22D3EE'],
    [B.thereIntro, '#064E3B', '#0369A1', '#091E36', '#2DD4BF'],
    [B.summary, '#1E3A8A', '#0D6E6E', '#0A192F', '#60A5FA'],
    [B.next, '#065F46', '#1D4ED8', '#0A192F', '#FBBF24'],
    [B.end, '#065F46', '#1D4ED8', '#0A192F', '#FBBF24'],
  ];
  let i = 0;
  while (i < stops.length - 1 && frame >= stops[i + 1][0]) i++;
  const prev = stops[Math.max(0, i - 1)];
  const curr = stops[i];
  const t = i === 0 ? 1 : easeIO(seg(frame, curr[0], curr[0] + 18));
  const mix = (a: string, b: string) => {
    const pa = [1, 3, 5].map((j) => parseInt(a.slice(j, j + 2), 16));
    const pb = [1, 3, 5].map((j) => parseInt(b.slice(j, j + 2), 16));
    return `rgb(${pa.map((v, j) => Math.round(v + (pb[j] - v) * t)).join(',')})`;
  };
  const topC = mix(prev[1], curr[1]);
  const midC = mix(prev[2], curr[2]);
  const botC = mix(prev[3], curr[3]);
  const rimC = mix(prev[4], curr[4]);
  const breath = Math.sin(frame * 0.036);
  const glyphs = ['is', 'are', '?', '⇄', 'he', 'she', "n't", 'Yes', 'No', 'there'];

  return (
    <Svg>
      <defs>
        <linearGradient id="pro-bg" x1="0.1" y1="0" x2="0.88" y2="1">
          <stop offset="0%" stopColor={topC} />
          <stop offset="52%" stopColor={midC} />
          <stop offset="100%" stopColor={botC} />
        </linearGradient>
        <radialGradient id="pro-key" cx="39%" cy="38%" r="54%">
          <stop offset="0%" stopColor={rimC} stopOpacity="0.34" />
          <stop offset="46%" stopColor="#FFFFFF" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="pro-warm" cx="12%" cy="14%" r="42%">
          <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="pro-rim-right" cx="92%" cy="62%" r="44%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="pro-vig" cx="44%" cy="46%" r="72%">
          <stop offset="52%" stopColor="#020617" stopOpacity="0" />
          <stop offset="100%" stopColor="#020617" stopOpacity="0.46" />
        </radialGradient>
        <radialGradient id="pro-floor" cx="40%" cy="76%" r="56%">
          <stop offset="0%" stopColor={rimC} stopOpacity="0.18" />
          <stop offset="100%" stopColor={rimC} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pro-ray" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.16" />
          <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.03" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <pattern id="pro-grid" width="84" height="84" patternUnits="userSpaceOnUse">
          <path d="M84 0 H0 V84" fill="none" stroke="#FFFFFF" strokeWidth="0.9" opacity="0.07" />
        </pattern>
        <pattern id="pro-dots" width="42" height="42" patternUnits="userSpaceOnUse">
          <circle cx="21" cy="21" r="1.4" fill="#FFFFFF" opacity="0.14" />
        </pattern>
        <filter id="pro-soft-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="24" />
        </filter>
        <filter id="pro-micro-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <pattern id="pro-grain-pat" width="36" height="36" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="7" r="0.8" fill="#FFFFFF" opacity="0.22" />
          <circle cx="19" cy="4" r="0.7" fill="#000000" opacity="0.18" />
          <circle cx="31" cy="12" r="0.9" fill="#FFFFFF" opacity="0.14" />
          <circle cx="11" cy="19" r="0.75" fill="#000000" opacity="0.16" />
          <circle cx="26" cy="24" r="0.85" fill="#FFFFFF" opacity="0.18" />
          <circle cx="7" cy="31" r="0.7" fill="#000000" opacity="0.14" />
          <circle cx="21" cy="33" r="0.8" fill="#FFFFFF" opacity="0.16" />
        </pattern>
      </defs>

      <rect x={-90} y={-90} width={1260} height={2100} fill="url(#pro-bg)" />
      <rect x={-90} y={-90} width={1260} height={2100} fill="url(#pro-grid)" />
      <rect x={-90} y={-90} width={1260} height={2100} fill="url(#pro-dots)" />
      <rect x={-90} y={-90} width={1260} height={2100} fill="url(#pro-key)" />
      <rect x={-90} y={-90} width={1260} height={2100} fill="url(#pro-warm)" />
      <rect x={-90} y={-90} width={1260} height={2100} fill="url(#pro-rim-right)" />

      {/* گوی‌های نوری محو پشت صحنه (عمق میدان واقعی) */}
      <circle cx={140 + Math.sin(frame * 0.012) * 30} cy={380 + Math.cos(frame * 0.015) * 24} r={190} fill={rimC} opacity={0.14} filter="url(#pro-soft-glow)" />
      <circle cx={780 + Math.cos(frame * 0.014) * 28} cy={1260 + Math.sin(frame * 0.011) * 30} r={220} fill={SKY} opacity={0.12} filter="url(#pro-soft-glow)" />

      {/* پرتوهای نور حجمی سقف استودیو */}
      <g transform={`translate(${Math.sin(frame * 0.012) * 34} 0)`}>
        <polygon points="-110,-60 210,-60 -180,1980 -520,1980" fill="url(#pro-ray)" />
        <polygon points="330,-60 600,-60 260,1980 -40,1980" fill="url(#pro-ray)" />
        <polygon points="780,-60 1000,-60 660,1980 410,1980" fill="url(#pro-ray)" />
      </g>

      {/* کف بازتابنده ملایم استودیو */}
      <ellipse cx={CX} cy={1420} rx={620} ry={240} fill="url(#pro-floor)" />
      <path d="M-90 1320 Q430 1255 1170 1335" fill="none" stroke="#FFFFFF" strokeWidth={1.6} opacity={0.14} />

      {/* سیستم مداری مهندسی ظریف حول محور اصلی */}
      <circle cx={CX} cy={800} r={495 + breath * 10} fill="none" stroke="#FFFFFF" strokeWidth={1.2} opacity={0.16} />
      <circle cx={CX} cy={800} r={396} fill="none" stroke={rimC} strokeWidth={1.8} opacity={0.22} />
      <circle
        cx={CX}
        cy={800}
        r={320}
        fill="none"
        stroke={YELLOW}
        strokeWidth={2.5}
        strokeDasharray="14 28"
        strokeLinecap="round"
        opacity={0.28}
        transform={`rotate(${frame * 0.16} ${CX} 800)`}
      />
      <circle
        cx={CX}
        cy={800}
        r={448}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={1.8}
        strokeDasharray="3 24"
        strokeLinecap="round"
        opacity={0.24}
        transform={`rotate(${-frame * 0.11} ${CX} 800)`}
      />

      {/* گلیف‌های آموزشی معلق با حس شیشه‌ای مات */}
      {glyphs.map((g, j) => {
        const seed = j * 2.13 + 0.5;
        const gx = 74 + ((j * 199) % 880) + Math.sin(frame * 0.009 + seed) * 20;
        const gy = 175 + ((j * 243) % 1420) + Math.cos(frame * 0.011 + seed * 1.1) * 22;
        const rot = Math.sin(frame * 0.009 + seed) * 12 + (j % 2 === 0 ? -10 : 10);
        return (
          <text
            key={g}
            x={gx}
            y={gy}
            transform={`rotate(${rot} ${gx} ${gy})`}
            fontFamily={EN}
            fontWeight={700}
            fontSize={40 + (j % 3) * 16}
            fill="#FFFFFF"
            opacity={0.06}
            textAnchor="middle"
          >
            {g}
          </text>
        );
      })}

      {/* ذرات بوکه سه‌عمقه + جرقه‌های میکرو */}
      {Array.from({ length: 24 }).map((_, j) => {
        const seed = j * 1.73 + 0.4;
        const layer = j % 3;
        const speed = layer === 0 ? 0.011 : layer === 1 ? 0.016 : 0.022;
        const bx = 42 + ((j * 167) % 950) + Math.sin(frame * speed + seed) * (16 + layer * 8);
        const by = 120 + ((j * 213) % 1560) + Math.cos(frame * speed * 1.1 + seed * 1.3) * (18 + layer * 8);
        const r = layer === 0 ? 18 : layer === 1 ? 8 : 3.5;
        const op = (layer === 0 ? 0.055 : layer === 1 ? 0.14 : 0.24) + 0.04 * Math.sin(frame * 0.036 + seed);
        if (j % 8 === 0) {
          return (
            <g key={j} transform={`translate(${bx} ${by}) rotate(${-frame * 0.28 + j * 22})`} opacity={op * 1.8}>
              <polygon points="0,-10 2.5,-2.5 10,0 2.5,2.5 0,10 -2.5,2.5 -10,0 -2.5,-2.5" fill={YELLOW} />
            </g>
          );
        }
        return (
          <circle
            key={j}
            cx={bx}
            cy={by}
            r={r}
            fill={j % 4 === 0 ? YELLOW : '#FFFFFF'}
            opacity={op}
            filter={layer === 0 ? 'url(#pro-micro-glow)' : undefined}
          />
        );
      })}

      {/* بافت گرین سینمایی سبک (بدون هزینه محاسباتی سنگین per-frame) و وینیت تمرکز */}
      <rect x={0} y={0} width={1080} height={1920} fill="url(#pro-grain-pat)" opacity={0.28} />
      <rect x={-90} y={-90} width={1260} height={2100} fill="url(#pro-vig)" />
    </Svg>
  );
};

// سایه تماسی فدرشده سه‌بعدی برای قرار گرفتن واقعی کاراکتر و اشیا روی کف صحنه
const SoftShadow: React.FC<{ cx: number; cy: number; rx: number; ry: number; id: string }> = ({ cx, cy, rx, ry, id }) => (
  <>
    <defs>
      <radialGradient id={id} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#081C38" stopOpacity="0.34" />
        <stop offset="65%" stopColor="#081C38" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#081C38" stopOpacity="0" />
      </radialGradient>
    </defs>
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${id})`} />
  </>
);

type Mood = 'happy' | 'shy' | 'rude' | 'nervous';

// کاراکترهای مدرن استودیویی با خطوط تونال ظریف، نور لبه (rim light) و سایه‌روشن سه‌بعدی
const Person: React.FC<{
  x: number;
  y: number;
  girl?: boolean;
  mood?: Mood;
  shirtColor?: string;
  shirtShade?: string;
  hairColor?: string;
  skinColor?: string;
  skinShade?: string;
  holdingBook?: boolean;
  waving?: boolean;
  scale?: number;
  bob?: number;
  frame?: number;
  seed?: number;
}> = ({
  x,
  y,
  girl = false,
  mood = 'happy',
  shirtColor,
  shirtShade,
  hairColor = '#252B42',
  skinColor = '#FFE1C2',
  skinShade = '#EEB07E',
  holdingBook = false,
  waving = false,
  scale = 1,
  bob = 0,
  frame = 0,
  seed = 0,
}) => {
  const mainShirt = shirtColor ?? (girl ? '#F472B6' : '#38BDF8');
  const darkShirt = shirtShade ?? (girl ? '#BE185D' : '#0369A1');
  const blinkPhase = (frame + seed * 37) % 108;
  const blinking = blinkPhase >= 100 && blinkPhase <= 105;
  const breath = 1 + Math.sin(frame * 0.085 + seed * 1.3) * 0.015;
  const blushOpacity = mood === 'shy' ? 0.72 : 0.34;
  const gid = `pp-${seed}-${girl ? 'g' : 'b'}`;
  const jitter = mood === 'nervous' ? Math.sin(frame * 0.8 + seed) * 1.1 : 0;
  const stroke = '#162840';

  return (
    <g transform={`translate(${x + jitter} ${y + bob}) scale(${scale})`}>
      <defs>
        <linearGradient id={`${gid}-shirt`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={mainShirt} />
          <stop offset="100%" stopColor={darkShirt} />
        </linearGradient>
        <radialGradient id={`${gid}-skin`} cx="32%" cy="26%" r="74%">
          <stop offset="0%" stopColor="#FFF4E6" />
          <stop offset="50%" stopColor={skinColor} />
          <stop offset="100%" stopColor={skinShade} />
        </radialGradient>
        <linearGradient id={`${gid}-hair`} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor="#4F5A7E" stopOpacity={hairColor === '#252B42' ? 1 : 0.45} />
          <stop offset="38%" stopColor={hairColor} />
          <stop offset="100%" stopColor="#0F1424" />
        </linearGradient>
      </defs>

      <SoftShadow cx={0} cy={101} rx={52} ry={12} id={`${gid}-sh`} />

      {/* موی پشت برای دختر */}
      {girl && (
        <>
          <path
            d="M-45 5 Q-58 78 -30 96 L30 96 Q58 78 45 5 Q35 -46 0 -48 Q-35 -46 -45 5Z"
            fill={`url(#${gid}-hair)`}
            stroke={stroke}
            strokeWidth={3.2}
            strokeLinejoin="round"
          />
          <path d="M-33 52 Q-39 72 -25 88" fill="none" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" opacity={0.22} />
        </>
      )}

      {/* بازوها (هنگام در دست داشتن کتاب دقیقاً کنار کتاب جمع می‌شوند تا کتاب معلق نباشد) */}
      {[-1, 1].map((side) => {
        const waveOff = waving && side === 1 ? Math.sin(frame * 0.24 + seed) * 6 : 0;
        const dPath = holdingBook
          ? `M${side * 28} 45 Q${side * 36} 64 ${side * 19} 76`
          : waving && side === 1
            ? `M28 45 Q50 38 ${48 + waveOff} 18`
            : mood === 'shy'
              ? `M${side * 28} 45 Q${side * 32} 62 ${side * 15} 74`
              : mood === 'rude'
                ? `M${side * 28} 46 Q${side * 44} 60 ${side * 20} 72`
                : `M${side * 28} 45 Q${side * 40} 62 ${side * 35} 80`;
        const hx = holdingBook
          ? side * 19
          : waving && side === 1
            ? 48 + waveOff
            : side * (mood === 'shy' ? 13 : mood === 'rude' ? 18 : 35);
        const hy = holdingBook
          ? 76
          : waving && side === 1
            ? 15
            : mood === 'shy'
              ? 75
              : mood === 'rude'
                ? 72
                : 83;
        return (
          <g key={side}>
            <path d={dPath} fill="none" stroke={stroke} strokeWidth={16.5} strokeLinecap="round" />
            <path d={dPath} fill="none" stroke={`url(#${gid}-shirt)`} strokeWidth={10.5} strokeLinecap="round" />
            <circle cx={hx} cy={hy} r={7.6} fill={`url(#${gid}-skin)`} stroke={stroke} strokeWidth={2.6} />
          </g>
        );
      })}

      {/* تنه با سایه‌روشن نرم و نور لبه سفید */}
      <g transform={`translate(0 92) scale(1 ${breath}) translate(0 -92)`}>
        <path
          d="M-37 95 L-29 38 Q0 23 29 38 L37 95 Q0 107 -37 95Z"
          fill={`url(#${gid}-shirt)`}
          stroke={stroke}
          strokeWidth={3.4}
          strokeLinejoin="round"
        />
        <path d="M-24 46 L-28 84" fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.34} />
        <path d="M25 48 L29 85" fill="none" stroke="#BAE6FD" strokeWidth={2.6} strokeLinecap="round" opacity={0.35} />
        <path d="M-15 33 Q0 47 15 33" fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.96} />
        {girl ? (
          <>
            <path d="M-14 36 L0 51 L14 36" fill="none" stroke={stroke} strokeWidth={1.8} opacity={0.28} />
            <circle cx={0} cy={60} r={3.6} fill="#FFFFFF" stroke={stroke} strokeWidth={1.4} />
            <circle cx={0} cy={76} r={3.6} fill="#FFFFFF" stroke={stroke} strokeWidth={1.4} />
          </>
        ) : (
          <>
            <path d="M-25 63 Q0 72 25 63" fill="none" stroke="#FFFFFF" strokeWidth={4.2} opacity={0.5} />
            <rect x={-16} y={73} width={32} height={15} rx={6} fill="#FFFFFF" opacity={0.22} />
            <line x1={-8} y1={42} x2={-8} y2={58} stroke="#FFFFFF" strokeWidth={2.8} strokeLinecap="round" opacity={0.78} />
            <line x1={8} y1={42} x2={8} y2={58} stroke="#FFFFFF" strokeWidth={2.8} strokeLinecap="round" opacity={0.78} />
          </>
        )}
      </g>

      {holdingBook && (
        <g transform="translate(0 75)">
          <rect x={-19} y={-13} width={38} height={26} rx={5} fill="#FBBF24" stroke={stroke} strokeWidth={2.8} />
          <rect x={-13} y={-8} width={26} height={16} rx={2.5} fill="#FFFDF5" />
          <line x1={-8} y1={-3} x2={8} y2={-3} stroke="#0EA5E9" strokeWidth={2.4} strokeLinecap="round" />
          <line x1={-8} y1={3} x2={5} y2={3} stroke="#F59E0B" strokeWidth={2.4} strokeLinecap="round" opacity={0.75} />
          {/* انگشتان روی لبه کتاب برای حس گرفتن واقعی */}
          <circle cx={-19} cy={1} r={6.4} fill={`url(#${gid}-skin)`} stroke={stroke} strokeWidth={2.2} />
          <circle cx={19} cy={1} r={6.4} fill={`url(#${gid}-skin)`} stroke={stroke} strokeWidth={2.2} />
        </g>
      )}

      {/* گردن و سایه تماس زیر چانه */}
      <rect x={-10} y={22} width={20} height={20} rx={7} fill={skinShade} stroke={stroke} strokeWidth={2.8} />
      <ellipse cx={0} cy={31} rx={10} ry={4.6} fill={INK} opacity={0.16} />

      {/* گوش‌ها */}
      <circle cx={-35} cy={8} r={9} fill={skinColor} stroke={stroke} strokeWidth={2.8} />
      <circle cx={-34} cy={8} r={3.8} fill={skinShade} />
      <circle cx={35} cy={8} r={9} fill={skinColor} stroke={stroke} strokeWidth={2.8} />
      <circle cx={34} cy={8} r={3.8} fill={skinShade} />

      {/* سر با نورپردازی سه‌بعدی */}
      <circle r={37} fill={`url(#${gid}-skin)`} stroke={stroke} strokeWidth={3.4} />
      {/* نور لبه سفید سمت چپ بالا */}
      <path d="M-28 -18 A34 34 0 0 1 -6 -33" fill="none" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" opacity={0.48} />

      {/* گونه‌ها */}
      <ellipse cx={-20} cy={14} rx={mood === 'shy' ? 11 : 7.8} ry={mood === 'shy' ? 6 : 4.4} fill="#FB7185" opacity={blushOpacity} />
      <ellipse cx={20} cy={14} rx={mood === 'shy' ? 11 : 7.8} ry={mood === 'shy' ? 6 : 4.4} fill="#FB7185" opacity={blushOpacity} />
      {mood === 'shy' && (
        <g stroke="#E11D48" strokeWidth={1.7} strokeLinecap="round" opacity={0.62}>
          <line x1={-24} y1={12} x2={-22} y2={16} />
          <line x1={-19} y1={12} x2={-17} y2={16} />
          <line x1={17} y1={12} x2={19} y2={16} />
          <line x1={22} y1={12} x2={24} y2={16} />
        </g>
      )}

      {/* موهای جلو با برق ابریشمی */}
      <path
        d={
          girl
            ? 'M-37 2 A37 37 0 0 1 37 2 Q18 -18 0 -14 Q-18 -18 -37 2Z'
            : 'M-37 -5 A37 37 0 0 1 37 -5 Q20 -26 4 -20 Q-14 -32 -37 -5Z'
        }
        fill={`url(#${gid}-hair)`}
      />
      <path d="M-21 -21 Q-2 -31 18 -21" fill="none" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" opacity={0.46} />
      <circle cx={-12} cy={-23} r={2.2} fill="#FFFFFF" opacity={0.62} />
      {girl && (
        <g transform="translate(22 -14) rotate(22)">
          <rect x={-10} y={-5} width={20} height={10} rx={5} fill={YELLOW} stroke={stroke} strokeWidth={2.2} />
          <circle cx={0} cy={0} r={2.4} fill={TOBE} />
        </g>
      )}

      {/* ابروها */}
      {mood === 'rude' ? (
        <>
          <path d="M-22 -10 L-5 -1" fill="none" stroke={hairColor} strokeWidth={4.4} strokeLinecap="round" />
          <path d="M22 -10 L5 -1" fill="none" stroke={hairColor} strokeWidth={4.4} strokeLinecap="round" />
        </>
      ) : mood === 'nervous' ? (
        <>
          <path d="M-22 -3 Q-14 -13 -5 -9" fill="none" stroke={hairColor} strokeWidth={3.5} strokeLinecap="round" />
          <path d="M5 -9 Q14 -13 22 -3" fill="none" stroke={hairColor} strokeWidth={3.5} strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M-21 -5 Q-13 -11 -6 -6" fill="none" stroke={hairColor} strokeWidth={3.4} strokeLinecap="round" />
          <path d="M6 -6 Q13 -11 21 -5" fill="none" stroke={hairColor} strokeWidth={3.4} strokeLinecap="round" />
        </>
      )}

      {/* چشم‌ها با درخشش استودیویی دوبل */}
      {blinking ? (
        <>
          <path d="M-19 7 Q-13 11 -7 7" fill="none" stroke={stroke} strokeWidth={3.6} strokeLinecap="round" />
          <path d="M7 7 Q13 11 19 7" fill="none" stroke={stroke} strokeWidth={3.6} strokeLinecap="round" />
        </>
      ) : (
        <>
          <ellipse cx={-13} cy={6.5} rx={5.3} ry={5.9} fill="#0F172A" />
          <ellipse cx={13} cy={6.5} rx={5.3} ry={5.9} fill="#0F172A" />
          <circle cx={-11} cy={4.1} r={2.3} fill="#FFFFFF" />
          <circle cx={15} cy={4.1} r={2.3} fill="#FFFFFF" />
          <circle cx={-14.6} cy={9.1} r={1.05} fill="#FFFFFF" opacity={0.78} />
          <circle cx={11.4} cy={9.1} r={1.05} fill="#FFFFFF" opacity={0.78} />
        </>
      )}

      <path d="M-1.5 13 Q0 15.6 2 13" fill="none" stroke={skinShade} strokeWidth={2.4} strokeLinecap="round" />

      {/* دهان */}
      {mood === 'rude' ? (
        <path d="M-11 26 Q0 16 11 26" fill="none" stroke={stroke} strokeWidth={4} strokeLinecap="round" />
      ) : mood === 'nervous' ? (
        <path d="M-13 23 Q-6.5 17.5 0 23 T13 23" fill="none" stroke={stroke} strokeWidth={3.8} strokeLinecap="round" />
      ) : mood === 'shy' ? (
        <path d="M-7 22 Q0 27 7 22" fill="none" stroke={stroke} strokeWidth={3.6} strokeLinecap="round" />
      ) : (
        <path d="M-11 20 Q0 30.5 11 20" fill="none" stroke={stroke} strokeWidth={4} strokeLinecap="round" />
      )}

      {mood === 'nervous' && (
        <g transform={`translate(0 ${Math.sin(frame * 0.25 + seed) * 2.5})`}>
          <path d="M29 -4 Q37 7 29 15 Q21 7 29 -4Z" fill="#38BDF8" stroke={stroke} strokeWidth={2} strokeLinejoin="round" />
          <circle cx={27.5} cy={7} r={1.8} fill="#FFFFFF" opacity={0.92} />
        </g>
      )}
    </g>
  );
};

// لامپ ایده با نورپردازی رندرمانند (clever)
const IdeaBulb: React.FC<{ x: number; y: number; frame: number; scale?: number }> = ({ x, y, frame, scale = 1 }) => {
  const glow = 0.84 + 0.16 * Math.sin(frame * 0.18);
  return (
    <g transform={`translate(${x} ${y + Math.sin(frame * 0.11) * 4}) scale(${scale})`}>
      <defs>
        <radialGradient id="pro-bulb-halo" cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
          <stop offset="48%" stopColor="#F59E0B" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="pro-bulb-glass" cx="35%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="44%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#F59E0B" />
        </radialGradient>
      </defs>
      <circle cx={0} cy={-6} r={54 * glow} fill="url(#pro-bulb-halo)" />
      {[0, 45, 90, 135, 180, -45, -90, -135].map((ang, i) => (
        <line
          key={i}
          x1={Math.cos((ang * Math.PI) / 180) * 26}
          y1={-6 + Math.sin((ang * Math.PI) / 180) * 26}
          x2={Math.cos((ang * Math.PI) / 180) * (35 + (i % 2) * 5)}
          y2={-6 + Math.sin((ang * Math.PI) / 180) * (35 + (i % 2) * 5)}
          stroke="#FBBF24"
          strokeWidth={4}
          strokeLinecap="round"
        />
      ))}
      <path d="M-18 -8 A19 19 0 1 1 18 -8 Q15 5 9 11 H-9 Q-15 5 -18 -8Z" fill="url(#pro-bulb-glass)" stroke="#B45309" strokeWidth={2.8} strokeLinejoin="round" />
      <path d="M-5 10 V-4 L-2 -8 L1 -4 L4 -8 L5 10" fill="none" stroke="#92400E" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" opacity={0.8} />
      <rect x={-9} y={11} width={18} height={12} rx={3} fill="#CBD5E1" stroke="#475569" strokeWidth={2.4} />
      <line x1={-7} y1={15} x2={7} y2={15} stroke="#64748B" strokeWidth={1.8} />
      <line x1={-7} y1={19} x2={7} y2={19} stroke="#64748B" strokeWidth={1.8} />
      <path d="M-8 -11 Q-3 -20 5 -18" fill="none" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" opacity={0.94} />
    </g>
  );
};

const SparkleStar: React.FC<{ x: number; y: number; size: number; color: string; frame: number; phase?: number }> = ({
  x,
  y,
  size,
  color,
  frame,
  phase = 0,
}) => {
  const s = 0.78 + 0.28 * Math.sin(frame * 0.16 + phase);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        d={`M0 ${-size} Q0 0 ${size} 0 Q0 0 0 ${size} Q0 0 ${-size} 0 Q0 0 0 ${-size}Z`}
        fill={color}
      />
    </g>
  );
};

// سیب قرمز سه‌بعدی با رندر براق استودیویی (It is red.)
const RedApple: React.FC<{ x: number; y: number; scale?: number; frame: number }> = ({ x, y, scale = 1, frame }) => (
  <g transform={`translate(${x} ${y + Math.sin(frame * 0.1) * 3}) scale(${scale})`}>
    <defs>
      <radialGradient id="pro-apple" cx="32%" cy="26%" r="70%">
        <stop offset="0%" stopColor="#FF9494" />
        <stop offset="36%" stopColor="#EF4444" />
        <stop offset="82%" stopColor="#B91C1C" />
        <stop offset="100%" stopColor="#7F1D1D" />
      </radialGradient>
      <linearGradient id="pro-leaf" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#6EE7B7" />
        <stop offset="48%" stopColor="#10B981" />
        <stop offset="100%" stopColor="#047857" />
      </linearGradient>
    </defs>
    <SoftShadow cx={0} cy={58} rx={58} ry={12} id="pro-apple-sh" />
    <path d="M-2 -42 Q3 -68 14 -70" fill="none" stroke="#5C341E" strokeWidth={8} strokeLinecap="round" />
    <path d="M4 -48 Q28 -74 47 -53 Q27 -36 4 -48Z" fill="url(#pro-leaf)" stroke="#065F46" strokeWidth={2.6} strokeLinejoin="round" />
    <path d="M8 -48 Q24 -52 38 -52" fill="none" stroke="#D1FAE5" strokeWidth={2.2} strokeLinecap="round" opacity={0.85} />
    <path
      d="M0 -34 C-27 -56 -60 -24 -53 15 C-47 48 -23 62 -6 53 C-2 51 2 51 6 53 C23 62 47 48 53 15 C60 -24 27 -56 0 -34Z"
      fill="url(#pro-apple)"
      stroke="#7F1D1D"
      strokeWidth={2.8}
      strokeLinejoin="round"
    />
    <path d="M-12 -32 Q0 -23 12 -32" fill="none" stroke="#7F1D1D" strokeWidth={3.2} strokeLinecap="round" opacity={0.45} />
    <ellipse cx={-26} cy={-8} rx={10} ry={20} transform="rotate(-18 -26 -8)" fill="#FFFFFF" opacity={0.6} />
    <circle cx={-15} cy={17} r={5.5} fill="#FFFFFF" opacity={0.5} />
    {/* بازتاب ملایم پایین از سطح میز */}
    <path d="M-22 44 Q0 54 22 44" fill="none" stroke="#FCA5A5" strokeWidth={3.5} strokeLinecap="round" opacity={0.42} />
  </g>
);

// مانیتور استودیویی مدرن با پایه آلومینیوم برس‌خورده و رابط زنده (computer)
const ComputerIcon: React.FC<{ x: number; y: number; scale?: number; frame: number }> = ({ x, y, scale = 1, frame }) => {
  const pulseW = 36 + Math.sin(frame * 0.14) * 14;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <defs>
        <linearGradient id="pro-metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="50%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#64748B" />
        </linearGradient>
        <linearGradient id="pro-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="55%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
      </defs>
      <SoftShadow cx={0} cy={62} rx={92} ry={12} id="pro-pc-sh" />
      <rect x={-16} y={28} width={32} height={24} rx={4} fill="url(#pro-metal)" stroke="#475569" strokeWidth={2.6} />
      <rect x={-46} y={47} width={92} height={12} rx={6} fill="url(#pro-metal)" stroke="#475569" strokeWidth={2.6} />
      <rect x={-76} y={-52} width={152} height={90} rx={15} fill="#0F172A" stroke="#334155" strokeWidth={3.5} />
      <rect x={-64} y={-40} width={128} height={62} rx={8} fill="url(#pro-screen)" />
      <circle cx={-50} cy={-29} r={3.2} fill="#FF5F56" />
      <circle cx={-40} cy={-29} r={3.2} fill="#FFBD2E" />
      <circle cx={-30} cy={-29} r={3.2} fill="#27C93F" />
      <rect x={-52} y={-16} width={pulseW} height={9} rx={4} fill="#FFFFFF" opacity={0.94} />
      <rect x={-52} y={-2} width={82} height={8} rx={4} fill="#E0F2FE" opacity={0.86} />
      <rect x={-52} y={11} width={62} height={8} rx={4} fill={YELLOW} opacity={0.96} />
      <circle cx={38} cy={-12} r={11 + Math.sin(frame * 0.16) * 1.4} fill="#FFFFFF" opacity={0.92} />
      <path d="M-64 -40 L-12 -40 L-64 12Z" fill="#FFFFFF" opacity={0.22} />
      <circle cx={0} cy={29.5} r={3} fill="#94A3B8" />
    </g>
  );
};

// پاک‌کن سه‌بعدی مدرن (eraser)
const EraserIcon: React.FC<{ x: number; y: number; scale?: number; frame: number }> = ({ x, y, scale = 1, frame }) => (
  <g transform={`translate(${x} ${y + Math.sin(frame * 0.11) * 3}) rotate(-15) scale(${scale})`}>
    <defs>
      <linearGradient id="pro-er-pink" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FDA4AF" />
        <stop offset="52%" stopColor="#FB7185" />
        <stop offset="100%" stopColor="#E11D48" />
      </linearGradient>
      <linearGradient id="pro-er-blue" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#7DD3FC" />
        <stop offset="52%" stopColor="#0EA5E9" />
        <stop offset="100%" stopColor="#0369A1" />
      </linearGradient>
    </defs>
    <SoftShadow cx={0} cy={48} rx={72} ry={12} id="pro-er-sh" />
    <rect x={-64} y={-19} width={128} height={58} rx={15} fill="#0F172A" opacity={0.24} />
    <rect x={-64} y={-30} width={88} height={58} rx={14} fill="url(#pro-er-pink)" stroke="#9F1239" strokeWidth={2.8} />
    <rect x={2} y={-30} width={62} height={58} rx={14} fill="url(#pro-er-blue)" stroke="#075985" strokeWidth={2.8} />
    <rect x={-17} y={-32} width={38} height={62} rx={5} fill="#FEF3C7" stroke="#92400E" strokeWidth={2.4} />
    <path d="M-50 -17 H-26" stroke="#FFFFFF" strokeWidth={5.5} strokeLinecap="round" opacity={0.78} />
    <path d="M28 -17 H48" stroke="#FFFFFF" strokeWidth={5.5} strokeLinecap="round" opacity={0.68} />
    <line x1={-7} y1={-12} x2={11} y2={-12} stroke="#F59E0B" strokeWidth={4.5} strokeLinecap="round" />
    <line x1={-7} y1={2} x2={11} y2={2} stroke={SUBJECT} strokeWidth={4.5} strokeLinecap="round" />
  </g>
);

const BookIcon: React.FC<{ x: number; y: number; scale?: number; frame?: number; coverColor?: string }> = ({
  x,
  y,
  scale = 1,
  frame = 0,
  coverColor = SKY,
}) => {
  const ribbonSway = Math.sin(frame * 0.13) * 3.2;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <SoftShadow cx={0} cy={60} rx={68} ry={12} id={`pro-bk-${coverColor.slice(1)}`} />
      <path d="M-66 -44 Q-33 -60 0 -43 Q33 -60 66 -44 V53 Q33 37 0 54 Q-33 37 -66 53Z" fill={coverColor} stroke="#0F2544" strokeWidth={3.4} strokeLinejoin="round" />
      <path d="M-59 -41 Q-30 -55 0 -39 Q30 -55 59 -41 V46 Q30 32 0 47 Q-30 32 -59 46Z" fill="#FDE8C8" stroke="#92400E" strokeWidth={1.6} strokeLinejoin="round" />
      <path d="M-56 -44 Q-28 -58 0 -41 Q28 -58 56 -44 V41 Q28 26 0 43 Q-28 26 -56 41Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.8} strokeLinejoin="round" />
      <path d="M-9 -41 Q0 -36 9 -41 V42 Q0 47 -9 42Z" fill={INK} opacity={0.07} />
      <line x1={0} y1={-41} x2={0} y2={43} stroke="#64748B" strokeWidth={2.2} />
      <rect x={-44} y={-28} width={31} height={18} rx={4} fill={withAlpha(coverColor, 0.28)} stroke={coverColor} strokeWidth={2} />
      <circle cx={-34} cy={-19} r={4.2} fill={YELLOW} />
      <path d="M-43 2 q14 -6 29 0 M-43 16 q14 -6 29 0" stroke={coverColor} strokeWidth={4.5} strokeLinecap="round" fill="none" opacity={0.85} />
      <path d="M14 -24 q14 -6 29 0 M14 -8 q14 -6 29 0 M14 8 q14 -6 29 0" stroke="#475569" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.28} />
      <path d={`M18 -46 V10 L${24 + ribbonSway * 0.5} 2 L${30 + ribbonSway * 0.4} 10 V-49Z`} fill={TOBE} />
    </g>
  );
};

const PenIcon: React.FC<{
  x: number;
  y: number;
  scale?: number;
  angle?: number;
  bodyColor?: string;
  frame?: number;
}> = ({ x, y, scale = 1, angle = 34, bodyColor = '#2563EB', frame = 0 }) => {
  const glintY = -44 + ((Math.sin(frame * 0.09) + 1) / 2) * 38;
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
      <rect x={-9} y={-62} width={26} height={116} rx={12} fill="#0F172A" opacity={0.14} />
      <rect x={-8.5} y={-76} width={17} height={18} rx={6} fill="#CBD5E1" stroke="#475569" strokeWidth={2.4} />
      <rect x={-14} y={-60} width={28} height={74} rx={10} fill={bodyColor} stroke="#0F2544" strokeWidth={2.8} />
      <rect x={-8.5} y={-52} width={6.5} height={54} rx={3.2} fill="#FFFFFF" opacity={0.48} />
      <circle cx={-5.2} cy={glintY} r={3.5} fill="#FFFFFF" opacity={0.9} />
      <rect x={-14.5} y={-10} width={29} height={9} rx={2.5} fill="#E2E8F0" stroke="#475569" strokeWidth={2} />
      <rect x={-13} y={-1} width={26} height={26} rx={5} fill="#1E293B" stroke="#0F172A" strokeWidth={2.2} />
      <line x1={-10} y1={6} x2={10} y2={6} stroke="#94A3B8" strokeWidth={2.2} strokeLinecap="round" />
      <line x1={-10} y1={13} x2={10} y2={13} stroke="#94A3B8" strokeWidth={2.2} strokeLinecap="round" />
      <line x1={-10} y1={20} x2={10} y2={20} stroke="#94A3B8" strokeWidth={2.2} strokeLinecap="round" />
      <path d="M12 -52 H21 Q25 -52 25 -46 V-12 Q25 -8 21 -8 H17" fill="none" stroke="#475569" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 -52 H21 Q25 -52 25 -46 V-12 Q25 -8 21 -8 H17" fill="none" stroke="#E2E8F0" strokeWidth={4.2} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M-12.5 25 L0 60 L12.5 25Z" fill="#E2E8F0" stroke="#475569" strokeWidth={2.4} strokeLinejoin="round" />
      <path d="M-4.5 47 L0 62 L4.5 47Z" fill={bodyColor} />
      <circle cx={0} cy={62.5} r={2.6} fill="#0F172A" />
    </g>
  );
};

// آیکون‌های استودیویی کاملاً منطبق با درس ۱ کتاب Prospect 3
export const V3SignIcon: React.FC<{
  kind: string;
  x: number;
  y: number;
  frame: number;
  thereTag?: 'مفرد' | 'جمع';
}> = ({ kind, x, y, frame, thereTag }) => {
  const bob = Math.sin(frame * 0.1) * 2.4;
  const renderThereTag = () =>
    thereTag ? (
      <g transform={`translate(${x + 128} ${y - 48})`}>
        <rect x={-38} y={-16} width={76} height={30} rx={15} fill={thereTag === 'جمع' ? YELLOW : '#FFFFFF'} stroke="#0F2544" strokeWidth={2.4} />
        <text x={0} y={6} textAnchor="middle" fontFamily={FONT} fontSize={19} fontWeight={900} fill={INK}>
          {thereTag}
        </text>
      </g>
    ) : null;

  const renderNegCue = (txt: string, ox = -168, oy = 52) => (
    <g transform={`translate(${x + ox} ${y + oy})`}>
      <rect x={-72} y={-18} width={144} height={36} rx={18} fill="#FFF1F2" stroke={TOBE} strokeWidth={2.6} />
      <text x={0} y={7} textAnchor="middle" fontFamily={FONT} fontSize={19} fontWeight={900} fill={TOBE}>
        {txt}
      </text>
    </g>
  );

  const renderAbsentBadge = (ox = 66, oy = -42) => (
    <g transform={`translate(${x + ox} ${y + oy})`}>
      <circle r={26} fill={TOBE} stroke="#FFFFFF" strokeWidth={4} />
      <path d="M-9 -9 L9 9 M9 -9 L-9 9" stroke="#FFFFFF" strokeWidth={5.2} strokeLinecap="round" />
    </g>
  );

  switch (kind) {
    case 'boyClever':
      return (
        <>
          <Person x={x - 18} y={y - 14} shirtColor="#38BDF8" shirtShade="#0369A1" hairColor="#252B42" holdingBook scale={0.82} bob={bob} frame={frame} seed={1} />
          <IdeaBulb x={x + 68} y={y - 34} frame={frame} scale={0.98} />
        </>
      );
    case 'girlShy':
      return (
        <>
          <Person x={x} y={y - 14} girl mood="shy" shirtColor="#F472B6" shirtShade="#BE185D" hairColor="#2B1E1A" scale={0.82} bob={bob} frame={frame} seed={2} />
          <g transform={`translate(${x + 76} ${y - 38})`}>
            <rect x={-26} y={-14} width={52} height={26} rx={13} fill="#FFFFFF" stroke="#A855F7" strokeWidth={2.4} />
            <circle cx={-10} cy={-1} r={3.5} fill="#A855F7" opacity={0.45 + 0.55 * Math.sin(frame * 0.15)} />
            <circle cx={0} cy={-1} r={3.5} fill="#A855F7" opacity={0.45 + 0.55 * Math.sin(frame * 0.15 + 1.2)} />
            <circle cx={10} cy={-1} r={3.5} fill="#A855F7" opacity={0.45 + 0.55 * Math.sin(frame * 0.15 + 2.4)} />
          </g>
          <SparkleStar x={x - 86} y={y - 24} size={15} color="#FFFFFF" frame={frame} phase={0.5} />
        </>
      );
    case 'girlNotShy':
      return (
        <>
          <Person x={x + 16} y={y - 14} girl waving shirtColor="#EC4899" shirtShade="#9D174D" hairColor="#2B1E1A" scale={0.82} bob={bob} frame={frame} seed={2} />
          <SparkleStar x={x + 98} y={y - 42} size={18} color={YELLOW} frame={frame} phase={0.2} />
          <SparkleStar x={x - 52} y={y - 38} size={14} color="#FFFFFF" frame={frame} phase={1.3} />
          {renderNegCue('خجالتی نیست', -144, 48)}
        </>
      );
    case 'redApple':
      return (
        <>
          <RedApple x={x} y={y + 8} scale={1.1} frame={frame} />
          <SparkleStar x={x + 92} y={y - 28} size={16} color={YELLOW} frame={frame} phase={0.2} />
          <SparkleStar x={x - 86} y={y + 12} size={12} color="#FFFFFF" frame={frame} phase={1.4} />
        </>
      );
    case 'boyRude':
      return (
        <>
          <Person x={x - 10} y={y - 14} mood="rude" shirtColor="#FB923C" shirtShade="#C2410C" hairColor="#1E293B" scale={0.82} bob={bob} frame={frame} seed={3} />
          <g transform={`translate(${x + 74} ${y - 38}) rotate(${10 + Math.sin(frame * 0.35) * 4})`}>
            <circle r={26} fill="#FFF1F2" stroke={TOBE} strokeWidth={3.5} />
            <text x={0} y={13} textAnchor="middle" fontFamily={EN} fontWeight={700} fontSize={38} fill={TOBE}>
              !
            </text>
          </g>
        </>
      );
    case 'boyPolite':
      return (
        <>
          <Person x={x + 14} y={y - 14} waving shirtColor="#10B981" shirtShade="#047857" hairColor="#1E293B" scale={0.82} bob={bob} frame={frame} seed={3} />
          <g transform={`translate(${x + 96} ${y - 36})`}>
            <path d="M0 10 C-14 -2 -18 -16 -6 -18 C-1 -19 0 -13 0 -13 C0 -13 1 -19 6 -18 C18 -16 14 -2 0 10Z" fill="#FB7185" stroke="#9F1239" strokeWidth={2.2} />
          </g>
          <SparkleStar x={x - 56} y={y - 32} size={14} color={YELLOW} frame={frame} phase={0.7} />
          {renderNegCue('بی‌ادب نیست', -144, 48)}
        </>
      );
    case 'groupNeat':
      return (
        <>
          <Person x={x - 58} y={y - 6} shirtColor="#38BDF8" shirtShade="#0369A1" hairColor="#252B42" holdingBook scale={0.74} bob={bob} frame={frame} seed={4} />
          <Person x={x + 58} y={y - 6} girl shirtColor="#34D399" shirtShade="#047857" hairColor="#2B1E1A" holdingBook scale={0.74} bob={bob} frame={frame} seed={5} />
          <g transform={`translate(${x} ${y - 54})`}>
            <circle r={20} fill="#10B981" stroke="#FFFFFF" strokeWidth={3.2} />
            <path d="M-8 1 L-2 7 L9 -6" fill="none" stroke="#FFFFFF" strokeWidth={4.2} strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <SparkleStar x={x - 118} y={y - 32} size={16} color={YELLOW} frame={frame} phase={0} />
          <SparkleStar x={x + 118} y={y - 28} size={16} color={YELLOW} frame={frame} phase={1.1} />
        </>
      );
    case 'groupNervous':
      return (
        <>
          <ellipse cx={x + 4} cy={y + 4} rx={128} ry={68} fill={YELLOW} opacity={0.18} stroke="#F59E0B" strokeWidth={3} strokeDasharray="10 7" />
          <Person x={x - 62} y={y - 4} mood="nervous" shirtColor="#818CF8" shirtShade="#4338CA" hairColor="#252B42" scale={0.7} bob={bob} frame={frame} seed={6} />
          <Person x={x + 62} y={y - 4} girl mood="nervous" shirtColor="#F472B6" shirtShade="#BE185D" hairColor="#1F2937" scale={0.7} bob={-bob} frame={frame} seed={7} />
          <g transform={`translate(${x - 124} ${y - 48})`}>
            <rect x={-34} y={-16} width={68} height={32} rx={16} fill={YELLOW} stroke="#0F2544" strokeWidth={2.5} />
            <text x={0} y={8} textAnchor="middle" fontFamily={FONT} fontSize={22} fontWeight={900} fill={INK}>
              ما
            </text>
          </g>
        </>
      );
    case 'groupCalm':
      return (
        <>
          <ellipse cx={x + 18} cy={y + 4} rx={128} ry={68} fill="#10B981" opacity={0.14} stroke="#10B981" strokeWidth={2.8} strokeDasharray="10 7" />
          <Person x={x - 42} y={y - 4} shirtColor="#38BDF8" shirtShade="#0369A1" hairColor="#252B42" scale={0.7} bob={bob} frame={frame} seed={6} />
          <Person x={x + 76} y={y - 4} girl waving shirtColor="#34D399" shirtShade="#047857" hairColor="#1F2937" scale={0.7} bob={-bob} frame={frame} seed={7} />
          <g transform={`translate(${x - 126} ${y - 48})`}>
            <rect x={-34} y={-16} width={68} height={32} rx={16} fill={YELLOW} stroke="#0F2544" strokeWidth={2.5} />
            <text x={0} y={8} textAnchor="middle" fontFamily={FONT} fontSize={22} fontWeight={900} fill={INK}>
              ما
            </text>
          </g>
          {renderNegCue('مضطرب نیست', -144, 52)}
        </>
      );
    case 'computer':
      return (
        <>
          <ComputerIcon x={x - 10} y={y + 6} scale={0.98} frame={frame} />
          <SparkleStar x={x - 110} y={y - 26} size={13} color={YELLOW} frame={frame} phase={0.8} />
          {renderThereTag()}
        </>
      );
    case 'computerAbsent':
      return (
        <>
          <g opacity={0.38}>
            <ComputerIcon x={x - 10} y={y + 6} scale={0.96} frame={frame} />
          </g>
          <rect x={x - 94} y={y - 54} width={168} height={122} rx={24} fill="none" stroke={TOBE} strokeWidth={4} strokeDasharray="11 9" opacity={0.75} />
          {renderAbsentBadge(72, -46)}
          {renderNegCue('کامپیوتر نیست', -144, 52)}
          {renderThereTag()}
        </>
      );
    case 'twoBooks':
      return (
        <>
          <BookIcon x={x - 62} y={y + 8} scale={0.78} frame={frame} coverColor="#FB7185" />
          <BookIcon x={x + 62} y={y + 8} scale={0.78} frame={frame + 16} coverColor="#10B981" />
          <g transform={`translate(${x - 128} ${y - 48})`}>
            <circle r={22} fill={YELLOW} stroke="#0F2544" strokeWidth={2.6} />
            <text x={0} y={9} textAnchor="middle" fontFamily={FONT} fontSize={26} fontWeight={900} fill={INK}>
              ۲
            </text>
          </g>
          {renderThereTag()}
        </>
      );
    case 'pens':
      return (
        <>
          <PenIcon x={x - 64} y={y + 10} scale={0.8} angle={22} bodyColor="#EC4899" frame={frame} />
          <PenIcon x={x} y={y} scale={0.88} angle={34} bodyColor={SUBJECT} frame={frame + 15} />
          <PenIcon x={x + 64} y={y + 16} scale={0.76} angle={38} bodyColor="#0D9488" frame={frame + 30} />
          {renderThereTag()}
        </>
      );
    case 'pensAbsent':
      return (
        <>
          <g opacity={0.34}>
            <PenIcon x={x - 54} y={y + 10} scale={0.78} angle={22} bodyColor="#EC4899" frame={frame} />
            <PenIcon x={x + 10} y={y} scale={0.84} angle={34} bodyColor={SUBJECT} frame={frame + 15} />
          </g>
          <rect x={x - 102} y={y - 56} width={174} height={122} rx={24} fill="none" stroke={TOBE} strokeWidth={4} strokeDasharray="11 9" opacity={0.75} />
          {renderAbsentBadge(72, -46)}
          {renderNegCue('خودکاری نیست', -144, 52)}
          {renderThereTag()}
        </>
      );
    case 'eraser':
      return (
        <>
          <EraserIcon x={x - 6} y={y + 6} scale={1.1} frame={frame} />
          <SparkleStar x={x + 88} y={y + 18} size={14} color={YELLOW} frame={frame} phase={1.3} />
          {renderThereTag()}
        </>
      );
    case 'eraserAbsent':
      return (
        <>
          <g opacity={0.42}>
            <EraserIcon x={x - 6} y={y + 6} scale={1.06} frame={frame} />
          </g>
          <rect x={x - 94} y={y - 52} width={176} height={116} rx={24} fill="none" stroke={TOBE} strokeWidth={4} strokeDasharray="11 9" opacity={0.78} />
          {renderAbsentBadge(76, -44)}
          {renderNegCue('جواب منفی؟', -144, 52)}
          {renderThereTag()}
        </>
      );
    default:
      return null;
  }
};
