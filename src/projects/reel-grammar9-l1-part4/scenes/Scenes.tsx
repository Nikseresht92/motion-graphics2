import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BRIGHT_PALETTE,
  BrightBackdrop,
  Burst,
  MascotCharacter,
  StickerChip,
  StickerTitle,
  rangeMap,
  springPreset,
} from '../../../engine';
import { G9P4_BEATS as B } from '../storyboard';

const { ink: INK, teal: TEAL, yellow: YELLOW, violet: VIOLET, pink: PINK } = BRIGHT_PALETTE;
const FONT = "'Vazirmatn', system-ui, sans-serif";
/** فونت آموزشی انگلیسی: Andika، حروف واضح برای مبتدی (OFL) */
const EN_FONT = "'Andika', 'Vazirmatn', sans-serif";

/** رنگ ثابت نقش‌ها در کل ریل و کاور: ضمیر آسمانی، فعل و آپاستروف مرجانی، not بنفش، متمم کهربایی */
export const ROLE = {
  pronoun: '#00A8FF',
  be: '#FF4D3D',
  not: '#7C3AED',
  complement: '#B8860B',
} as const;
const SKY = ROLE.pronoun;
const CORAL = ROLE.be;
const PURPLE = ROLE.not;
const AMBER = ROLE.complement;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const seg = (g: number, a: number, b: number): number => clamp01(rangeMap(g, a, b, 0, 1));
/** پاپ استیکری: در همان فریم بیت دیده می‌شود، کمی بزرگ و بعد سر جایش می‌نشیند */
const popAt = (g: number, at: number): number =>
  g < at ? 0 : 0.45 + seg(g, at, at + 10) * 0.65 - seg(g, at + 10, at + 20) * 0.1;

const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
    {children}
  </svg>
);

type Part = { t: string; c: string; joinNext?: boolean };
const pro = (t: string): Part => ({ t, c: SKY });
const proJ = (t: string): Part => ({ t, c: SKY, joinNext: true });
const be = (t: string): Part => ({ t, c: CORAL });
const beJ = (t: string): Part => ({ t, c: CORAL, joinNext: true });
const comp = (t: string): Part => ({ t, c: AMBER });
const ink = (t: string): Part => ({ t, c: INK });
const inkJ = (t: string): Part => ({ t, c: INK, joinNext: true });
const GREEN = '#00A651';
const yesP = (): Part => ({ t: 'Yes,', c: GREEN });
const noP = (): Part => ({ t: 'No,', c: PURPLE });

const PartsRow: React.FC<{ parts: Part[]; size: number }> = ({ parts, size }) => (
  <div dir="ltr" style={{
    fontFamily: EN_FONT, fontSize: size, fontWeight: 700, lineHeight: 1.15,
    letterSpacing: '0.01em', whiteSpace: 'nowrap',
  }}>
    {parts.map((p, i) => (
      <span key={i} style={{ color: p.c }}>
        {p.t}{i < parts.length - 1 && !p.joinNext ? ' ' : ''}
      </span>
    ))}
  </div>
);

/** کارت فرم/جمله انگلیسی سفید، همیشه چپ‌به‌راست، با معنی فارسی اختیاری زیرش */
const FormCard: React.FC<{
  x: number; y: number; w?: number; parts: Part[]; fa?: string; size?: number;
  scale?: number; rotate?: number; strike?: boolean; ring?: string; dim?: boolean;
}> = ({ x, y, w = 900, parts, fa, size = 96, scale = 1, rotate = 0, strike = false, ring, dim = false }) => (
  <div style={{
    position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box',
    transform: `translate(-50%,-50%) rotate(${rotate}deg) scale(${scale})`,
    backgroundColor: '#FFFFFF', border: `10px solid ${ring ?? INK}`, borderRadius: 46,
    boxShadow: ring ? `0 0 0 8px ${ring}, 14px 14px 0 rgba(16,35,63,0.55)` : '14px 14px 0 rgba(16,35,63,0.55)',
    padding: '24px 16px 22px', textAlign: 'center', zIndex: 20, opacity: dim ? 0.4 : 1,
  }}>
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <PartsRow parts={parts} size={size} />
      {strike ? (
        <div style={{
          position: 'absolute', left: '-4%', right: '-4%', top: '52%', height: 14,
          backgroundColor: CORAL, borderRadius: 8, transform: 'rotate(-3deg)',
        }} />
      ) : null}
    </div>
    {fa ? (
      <div style={{ fontFamily: FONT, fontSize: 54, fontWeight: 800, color: INK, direction: 'rtl', marginTop: 6 }}>
        {fa}
      </div>
    ) : null}
  </div>
);

/** کارت واژه: پس‌زمینه زرد کارت است، متن نقش نیست و جوهری می‌ماند */
const WordCard: React.FC<{
  x: number; y: number; w?: number; en: string; fa: string; bg: string;
  color?: string; scale?: number; enSize?: number; faSize?: number; rotate?: number;
}> = ({ x, y, w = 480, en, fa, bg, color = INK, scale = 1, enSize = 88, faSize = 54, rotate = 0 }) => (
  <div style={{
    position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box',
    transform: `translate(-50%,-50%) rotate(${rotate}deg) scale(${scale})`,
    backgroundColor: bg, border: `10px solid ${INK}`, borderRadius: 44,
    boxShadow: '14px 14px 0 rgba(16,35,63,0.55)', padding: '16px 10px 20px',
    textAlign: 'center', zIndex: 20,
  }}>
    <div dir="ltr" style={{ fontFamily: EN_FONT, fontSize: enSize, fontWeight: 700, color, lineHeight: 1.1 }}>
      {en}
    </div>
    <div style={{ fontFamily: FONT, fontSize: faSize, fontWeight: 800, color, direction: 'rtl', lineHeight: 1.35 }}>
      {fa}
    </div>
  </div>
);


const Mascot: React.FC<{
  x: number; y: number; scale?: number; frame: number;
  emotion?: 'neutral' | 'happy' | 'surprised' | 'confused' | 'thinking' | 'confident' | 'disappointed';
  pose?: 'idle' | 'point' | 'stop' | 'hold' | 'shrug' | 'celebrate' | 'think' | 'push' | 'startle' | 'thumbsUp' | 'cough' | 'peek';
  look?: 'center' | 'left' | 'right' | 'up' | 'down';
}> = ({ x, y, scale = 0.85, frame, emotion = 'happy', pose = 'point', look = 'center' }) => (
  <Svg>
    <ellipse cx={x} cy={y + 8} rx={120 * scale} ry={20} fill="#3B1530" opacity={0.3} />
    <MascotCharacter x={x} y={y + Math.sin(frame * 0.16) * 7} scale={scale} frame={frame + 40}
      emotion={emotion} pose={pose} look={look} hoodieColor={TEAL} />
  </Svg>
);

/** تزئین نوجوان‌پسند پشت کارت‌ها */
const Deco: React.FC<{ frame: number; seed?: number }> = ({ frame, seed = 0 }) => {
  const items = [
    { x: 105, y: 560, s: 1.1, c: YELLOW, k: 'star' }, { x: 975, y: 640, s: 0.9, c: '#FFFFFF', k: 'bolt' },
    { x: 90, y: 1180, s: 0.8, c: '#FFFFFF', k: 'plus' }, { x: 985, y: 1250, s: 1.15, c: YELLOW, k: 'star' },
    { x: 140, y: 1450, s: 0.7, c: SKY, k: 'bolt' }, { x: 950, y: 420, s: 0.75, c: PINK, k: 'plus' },
  ] as const;
  return (
    <Svg>
      {items.map((it, i) => {
        const bob = Math.sin(frame * 0.07 + i * 1.7 + seed) * 16;
        const rot = Math.sin(frame * 0.05 + i * 2.3 + seed) * 18;
        return (
          <g key={i} transform={`translate(${it.x} ${it.y + bob}) rotate(${rot}) scale(${it.s})`} opacity={0.92}>
            {it.k === 'star' ? (
              <polygon points="0,-46 13,-16 45,-14 20,6 28,38 0,20 -28,38 -20,6 -45,-14 -13,-16"
                fill={it.c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            ) : it.k === 'bolt' ? (
              <polygon points="14,-52 -26,8 -4,8 -16,52 30,-14 6,-14"
                fill={it.c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            ) : (
              <path d="M -12 -40 h 24 v 28 h 28 v 24 h -28 v 28 h -24 v -28 h -28 v -24 h 28 Z"
                fill={it.c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            )}
          </g>
        );
      })}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={`d${i}`} cx={120 + i * 168} cy={1765 + Math.sin(frame * 0.09 + i) * 8} r={13}
          fill={i % 2 ? YELLOW : '#FFFFFF'} opacity={0.85} />
      ))}
    </Svg>
  );
};

const Bg: React.FC<{ id: string; top: string; bottom: string; frame: number; seed?: number }> =
  ({ id, top, bottom, frame, seed = 7 }) => (
    <>
      <BrightBackdrop id={id} top={top} bottom={bottom} accent={YELLOW} frame={frame} seed={seed + 40} />
      <Deco frame={frame} seed={seed} />
    </>
  );

const cardShell = (w: number): React.CSSProperties => ({
  width: w, boxSizing: 'border-box', backgroundColor: '#FFFFFF',
  border: `10px solid ${INK}`, borderRadius: 46,
  boxShadow: '14px 14px 0 rgba(16,35,63,0.55)', padding: '24px 16px 22px',
  textAlign: 'center', zIndex: 20,
});

/** شکل پشتیبان معنی به سبک استیکری قسمت ۱: کنار کارت می‌نشیند، جای آموزش را نمی‌گیرد */
const MeaningProp: React.FC<{
  kind: 'heart' | 'chat' | 'shy' | 'rude' | 'cloud' | 'flag' | 'students' | 'girls';
  x: number; y: number; frame: number; scale?: number; flip?: boolean;
}> = ({ kind, x, y, frame, scale = 1, flip = false }) => {
  const bob = Math.sin(frame * 0.09 + x) * 10;
  const face = (cx: number, cy: number, r: number, skin: string, hair: string, mood: 'shy' | 'rude' | 'happy') => (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={skin} stroke={INK} strokeWidth={7} />
      <path d={`M ${cx - r} ${cy - r * 0.15} A ${r} ${r} 0 0 1 ${cx + r} ${cy - r * 0.15} Q ${cx + r * 0.5} ${cy - r * 0.75} ${cx} ${cy - r * 0.55} Q ${cx - r * 0.55} ${cy - r * 0.8} ${cx - r} ${cy - r * 0.15} Z`} fill={hair} />
      {mood === 'shy' ? (<>
        <path d={`M ${cx - r * 0.45} ${cy + r * 0.05} q ${r * 0.18} ${r * 0.16} ${r * 0.36} 0 M ${cx + r * 0.1} ${cy + r * 0.05} q ${r * 0.18} ${r * 0.16} ${r * 0.36} 0`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        <circle cx={cx - r * 0.55} cy={cy + r * 0.38} r={r * 0.2} fill={PINK} opacity={0.8} />
        <circle cx={cx + r * 0.55} cy={cy + r * 0.38} r={r * 0.2} fill={PINK} opacity={0.8} />
        <path d={`M ${cx - r * 0.18} ${cy + r * 0.55} q ${r * 0.18} ${r * 0.14} ${r * 0.36} 0`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      </>) : mood === 'rude' ? (<>
        <path d={`M ${cx - r * 0.55} ${cy - r * 0.28} l ${r * 0.42} ${r * 0.24} M ${cx + r * 0.55} ${cy - r * 0.28} l ${-r * 0.42} ${r * 0.24}`} stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <circle cx={cx - r * 0.32} cy={cy + r * 0.12} r={6.5} fill={INK} /><circle cx={cx + r * 0.32} cy={cy + r * 0.12} r={6.5} fill={INK} />
        <path d={`M ${cx - r * 0.3} ${cy + r * 0.62} q ${r * 0.3} ${-r * 0.3} ${r * 0.6} 0`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      </>) : (<>
        <circle cx={cx - r * 0.32} cy={cy + r * 0.05} r={6.5} fill={INK} /><circle cx={cx + r * 0.32} cy={cy + r * 0.05} r={6.5} fill={INK} />
        <path d={`M ${cx - r * 0.3} ${cy + r * 0.38} q ${r * 0.3} ${r * 0.3} ${r * 0.6} 0`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        <circle cx={cx - r * 0.58} cy={cy + r * 0.32} r={r * 0.17} fill={PINK} opacity={0.65} />
        <circle cx={cx + r * 0.58} cy={cy + r * 0.32} r={r * 0.17} fill={PINK} opacity={0.65} />
      </>)}
    </g>
  );
  return (
    <Svg>
      <g transform={`translate(${x} ${y + bob}) scale(${(flip ? -1 : 1) * scale} ${scale})`}>
        {kind === 'heart' ? (<>
          <path d="M 0 62 C -95 -8 -78 -78 -34 -78 C -12 -78 0 -62 0 -46 C 0 -62 12 -78 34 -78 C 78 -78 95 -8 0 62 Z"
            fill={PINK} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          <ellipse cx={-34} cy={-38} rx={16} ry={10} fill="#FFFFFF" opacity={0.75} transform="rotate(-24 -34 -38)" />
        </>) : kind === 'chat' ? (<>
          <path d="M -78 -52 h 118 a 26 26 0 0 1 26 26 v 52 a 26 26 0 0 1 -26 26 h -72 l -34 34 v -34 h -12 a 26 26 0 0 1 -26 -26 v -52 a 26 26 0 0 1 26 -26 Z"
            fill="#FFFFFF" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          {[-38, -4, 30].map((dx, i) => (
            <circle key={i} cx={dx} cy={0} r={11 + Math.sin(frame * 0.25 + i * 1.4) * 3} fill={i === 1 ? PURPLE : SKY} />
          ))}
          <path d="M 38 -78 h 52 a 18 18 0 0 1 18 18 v 30 a 18 18 0 0 1 -18 18 h -30 l -22 22 v -22 h 0 a 18 18 0 0 1 -18 -18 v -30 a 18 18 0 0 1 18 -18 Z"
            fill={YELLOW} stroke={INK} strokeWidth={7} strokeLinejoin="round" opacity={0.95} />
        </>) : kind === 'shy' ? face(0, 0, 72, '#FFD9B3', '#22252B', 'shy')
        : kind === 'rude' ? (<>
          {face(-8, 6, 66, '#FFC79A', '#3B2A20', 'rude')}
          <path d="M 42 -72 l 14 26 l 28 -8 l -18 24 l 26 10 l -30 10 l 8 28 l -24 -18 l -16 24 l -4 -30 l -30 4 l 20 -22 l -26 -14 l 30 -4 l -6 -30 l 22 20 Z"
            fill={YELLOW} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <text x={42} y={-28} textAnchor="middle" fontFamily={EN_FONT} fontSize={44} fontWeight={700} fill={INK}>!</text>
        </>) : kind === 'cloud' ? (<>
          <ellipse cx={0} cy={-8} rx={88} ry={52} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
          <ellipse cx={-48} cy={12} rx={58} ry={40} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
          <ellipse cx={50} cy={12} rx={60} ry={40} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
          <rect x={-86} y={-6} width={172} height={46} fill="#FFFFFF" />
          {[-52, -18, 18, 52].map((dx, i) => (
            <g key={i} stroke={SKY} strokeWidth={7} strokeLinecap="round">
              <line x1={dx} y1={62} x2={dx} y2={92} /><line x1={dx - 13} y1={69} x2={dx + 13} y2={85} /><line x1={dx + 13} y1={69} x2={dx - 13} y2={85} />
            </g>
          ))}
        </>) : kind === 'flag' ? (<>
          <line x1={-62} y1={-88} x2={-62} y2={92} stroke={INK} strokeWidth={10} strokeLinecap="round" />
          <circle cx={-62} cy={-94} r={13} fill={YELLOW} stroke={INK} strokeWidth={6} />
          <path d="M -62 -84 q 62 -20 128 0 v 34 q -66 -20 -128 0 Z" fill="#239F40" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <path d="M -62 -50 q 62 -20 128 0 v 34 q -66 -20 -128 0 Z" fill="#FFFFFF" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <path d="M -62 -16 q 62 -20 128 0 v 34 q -66 -20 -128 0 Z" fill="#DA0000" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        </>) : kind === 'students' ? (<>
          {face(-46, -6, 50, '#FFD9B3', '#22252B', 'happy')}
          {face(48, -6, 50, '#C68B59', '#14100C', 'happy')}
          <path d="M -72 58 q 36 -18 72 0 q 36 -18 72 0 v 42 q -36 -18 -72 0 q -36 -18 -72 0 Z"
            fill="#FFFFFF" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <line x1={0} y1={58} x2={0} y2={100} stroke={INK} strokeWidth={6} />
          <path d="M -56 66 q 20 -8 40 0 M 16 66 q 20 -8 40 0" fill="none" stroke={SKY} strokeWidth={6} strokeLinecap="round" />
        </>) : (<>
          {face(-44, 0, 52, '#FFD9B3', '#5B3418', 'happy')}
          {face(46, 0, 52, '#FFC79A', '#22252B', 'happy')}
          <circle cx={-8} cy={-58} r={15} fill={PINK} stroke={INK} strokeWidth={5} />
          <circle cx={82} cy={-58} r={15} fill={YELLOW} stroke={INK} strokeWidth={5} />
        </>)}
      </g>
    </Svg>
  );
};

/* ===== قسمت ۳: منفی کردن، دوفازی مثل قسمت ۲ ===== */

/* ۱. هوک */

/* ===== قسمت ۴: سؤالی کردن و جواب کوتاه، دوفازی مثل قسمت ۲ و ۳ ===== */

/** حباب سؤال بزرگ کنار کارت */
const QProp: React.FC<{ x: number; y: number; frame: number; scale?: number; flip?: boolean }> =
  ({ x, y, frame, scale = 1, flip = false }) => {
    const bob = Math.sin(frame * 0.09 + x) * 10;
    return (
      <Svg>
        <g transform={`translate(${x} ${y + bob}) scale(${(flip ? -1 : 1) * scale} ${scale})`}>
          <path d="M -78 -52 h 118 a 26 26 0 0 1 26 26 v 52 a 26 26 0 0 1 -26 26 h -72 l -34 34 v -34 h -12 a 26 26 0 0 1 -26 -26 v -52 a 26 26 0 0 1 26 -26 Z"
            fill="#FFFFFF" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          <text x={-6} y={34} textAnchor="middle" fontFamily={EN_FONT} fontSize={96} fontWeight={700} fill={CORAL}>?</text>
        </g>
      </Svg>
    );
  };

/** سپر مراقب */
const ShieldProp: React.FC<{ x: number; y: number; frame: number; scale?: number }> =
  ({ x, y, frame, scale = 1 }) => {
    const bob = Math.sin(frame * 0.09 + x) * 8;
    return (
      <Svg>
        <g transform={`translate(${x} ${y + bob}) scale(${scale})`}>
          <path d="M 0 -84 L 70 -58 V 10 C 70 58 40 88 0 104 C -40 88 -70 58 -70 10 V -58 Z"
            fill={YELLOW} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          <path d="M -34 2 L -10 28 L 38 -30" fill="none" stroke={INK} strokeWidth={14}
            strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </Svg>
    );
  };

/**
 * جابه‌جایی فعل و ضمیر داخل کارت: She is kind -> Is she kind?
 * فعل قرمز از جای دوم می‌پرد به جای اول، ضمیر آبی سر می‌خورد جای دوم، ؟ آخر می‌نشیند.
 */
const SwapCard: React.FC<{
  g: number; at: number; qAt: number; pronoun: string; verb: string; tail: string; fa: string; faQ: string;
  y?: number; size?: number;
}> = ({ g, at, qAt, pronoun, verb, tail, fa, faQ, y = 830, size = 100 }) => {
  const swap = seg(g, at + 6, at + 34);
  const arc = Math.sin(swap * Math.PI);
  const proW = pronoun.length * size * 0.52 + 26;
  const verbW = verb.length * size * 0.52 + 26;
  const tailW = tail.length * size * 0.52 + 26;
  const total = proW + verbW + tailW;
  const x0 = -total / 2;
  const proX = x0 + swap * verbW;
  const verbX = x0 + proW - swap * proW;
  const tailX = x0 + proW + verbW;
  const q = seg(g, qAt, qAt + 12);
  const isQ = g >= qAt;
  const tok = (x: number, w: number, text: string, color: string, dy = 0, sc = 1): React.ReactNode => (
    <div style={{
      position: 'absolute', left: x, top: 0, width: w, textAlign: 'center',
      fontFamily: EN_FONT, fontSize: size, fontWeight: 700, lineHeight: 1.15, color,
      transform: `translateY(${dy}px) scale(${sc})`, whiteSpace: 'nowrap',
    }}>{text}</div>
  );
  return (
    <div style={{
      position: 'absolute', left: 540, top: y, transform: 'translate(-50%,-50%)', ...cardShell(940),
    }}>
      <div dir="ltr" style={{ position: 'relative', height: size * 1.2, direction: 'ltr' }}>
        <div style={{ position: 'absolute', left: '50%', top: 0 }}>
          {tok(proX, proW, isQ && pronoun !== 'I' ? pronoun.toLowerCase() : pronoun, SKY)}
          {tok(verbX, verbW, isQ ? verb[0].toUpperCase() + verb.slice(1) : verb, CORAL, -arc * 90, 1 + arc * 0.18)}
          {tok(tailX, tailW, tail, AMBER)}
          {q > 0 ? tok(tailX + tailW - 18, 70, '?', INK, (1 - q) * -50, 0.5 + q * 0.5) : null}
        </div>
      </div>
      <div style={{ fontFamily: FONT, fontSize: 58, fontWeight: 800, color: INK, direction: 'rtl', marginTop: 8 }}>
        {isQ ? faQ : fa}
      </div>
    </div>
  );
};

/** ردیف فرم سؤالی فاز ۱: فعل + ضمیر + ؟ با معنی */
const QFormRow: React.FC<{ g: number; at: number; y: number; verb: string; pronoun: string; fa: string; size?: number }> =
  ({ g, at, y, verb, pronoun, fa, size = 92 }) => (
    <FormCard x={540} y={y} w={920} size={size} fa={fa} scale={popAt(g, at)}
      parts={[be(verb), proJ(pronoun), ink('?')]} />
  );

/** کارت جواب کوتاه */
const AnswerCard: React.FC<{
  g: number; at: number; x?: number; y: number; w?: number; size?: number;
  yes: boolean; pronoun: string; verbParts: Part[]; fa?: string; ring?: string; strike?: boolean;
}> = ({ g, at, x = 540, y, w = 900, size = 92, yes, pronoun, verbParts, fa, ring, strike }) => (
  <FormCard x={x} y={y} w={w} size={size} fa={fa} scale={popAt(g, at)} ring={ring} strike={strike}
    parts={[yes ? yesP() : noP(), verbParts[0]?.t.startsWith("'") ? proJ(pronoun) : pro(pronoun), ...verbParts.map((vp, i) => i === verbParts.length - 1 ? { ...vp, joinNext: true } : vp), ink('.')]} />
);
const negVerb = (verb: string): Part[] => [
  beJ(verb), { t: 'n', c: PURPLE, joinNext: true }, beJ("'"), { t: 't', c: PURPLE },
];
const famVerb = (short: string): Part[] => [be(short), { t: 'not', c: PURPLE, joinNext: true }, ink('.')];

/* ۱. هوک */
export const SceneHook: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.hook + frame;
  const pop = Math.min(1, 0.9 + springPreset(frame, fps, 0, 'pop') * 0.1);
  return (
    <AbsoluteFill>
      <Bg id="g9p4-hook" top="#6C3CE9" bottom="#FF2E63" frame={frame} />
      <Svg><Burst x={500} y={850} r={560} fill={YELLOW} rotate={frame * 0.25} opacity={0.4} /></Svg>
      <div style={{ position: 'absolute', inset: 0, transform: 'translateY(60px)' }}>
        <StickerTitle text="چطور سؤال بپرسیم؟" pop={pop} fontSize={94} color={CORAL} />
      </div>
      <FormCard x={540} y={800} w={760} size={118} rotate={-2} scale={popAt(g, 0)}
        parts={[proJ('She'), be("'s"), comp('kind')]} fa="او مهربان است" />
      {g >= B.hookQ ? (
        <StickerChip x={540} y={1090} text="آیا او مهربان است؟" bg="#FFFFFF" rotate={-2}
          fontSize={72} scale={popAt(g, B.hookQ)} />
      ) : null}
      {g >= B.hookTitle ? (
        <StickerChip x={540} y={1270} text="قسمت ۴: سؤالی و جواب کوتاه!" bg={YELLOW} rotate={2}
          fontSize={64} scale={popAt(g, B.hookTitle)} />
      ) : null}
      <QProp x={140} y={580} frame={frame} scale={popAt(g, 0)} />
      <MeaningProp kind="heart" x={942} y={585} frame={frame} scale={popAt(g, 6) * 0.8} flip />
      <Mascot x={540} y={1540} scale={0.78} frame={frame}
        emotion={g >= B.hookTitle ? 'happy' : 'confused'} pose={g >= B.hookTitle ? 'celebrate' : 'shrug'} look="up" />
    </AbsoluteFill>
  );
};

/* ۲. قانون: فعل می‌پرد اول */
export const SceneRule: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.rule + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const blocks = [
    { t: 'فعل', bg: CORAL, color: '#FFFFFF' },
    { t: 'ضمیر', bg: SKY, color: '#FFFFFF' },
    { t: 'بقیه‌ی جمله', bg: '#F5A623', color: INK },
  ];
  return (
    <AbsoluteFill>
      <Bg id="g9p4-rule" top="#00A8FF" bottom="#6C3CE9" frame={frame} />
      <StickerTitle text="قانون ساده!" sub="فعل می‌پرد اول جمله" pop={pop} fontSize={112} color={CORAL} />
      {g < B.ruleFormula ? (
        <SwapCard g={g} at={B.rule + 40} qAt={B.ruleFormula} pronoun="She" verb="is" tail="kind"
          fa="او مهربان است" faQ="آیا او مهربان است؟" y={860} />
      ) : (
        <>
          <div style={{
            position: 'absolute', left: '50%', top: 800, transform: 'translate(-50%,-50%)',
            display: 'flex', gap: 22, direction: 'ltr', zIndex: 20,
          }}>
            {blocks.map((b, i) => (
              <div key={i} style={{
                backgroundColor: b.bg, color: b.color, border: `9px solid ${INK}`, borderRadius: 40,
                padding: '18px 34px 26px', fontFamily: FONT, fontSize: 62, fontWeight: 900,
                direction: 'rtl', whiteSpace: 'nowrap', boxShadow: '12px 12px 0 rgba(16,35,63,0.55)',
                transform: `scale(${popAt(g, B.ruleFormula + i * 26)})`,
              }}>{b.t}</div>
            ))}
            <div style={{
              fontFamily: EN_FONT, fontSize: 110, fontWeight: 700, color: '#FFFFFF', alignSelf: 'center',
              transform: `scale(${popAt(g, B.ruleQmark)})`,
            }}>?</div>
          </div>
          {g >= B.ruleQmark ? (
            <>
              <StickerChip x={540} y={1060} text="آخر جمله علامت سؤال ؟" bg="#FFFFFF" rotate={-2}
                fontSize={62} scale={popAt(g, B.ruleQmark)} />
              <Svg>
                <path d="M 330 1280 Q 540 1230 760 1120" fill="none" stroke={YELLOW} strokeWidth={16}
                  strokeLinecap="round" opacity={seg(g, B.ruleQmark + 30, B.ruleQmark + 55)} />
                <polygon points="760,1092 724,1148 788,1152" fill={YELLOW} stroke={INK} strokeWidth={6}
                  strokeLinejoin="round" opacity={seg(g, B.ruleQmark + 50, B.ruleQmark + 62)} />
              </Svg>
              <StickerChip x={540} y={1360} text="صدا آخر جمله می‌ره بالا" bg={YELLOW} rotate={2}
                fontSize={58} scale={popAt(g, B.ruleQmark + 40)} />
            </>
          ) : null}
        </>
      )}
      <Mascot x={150} y={1520} scale={0.58} frame={frame} emotion="confident" pose="point" look="right" />
    </AbsoluteFill>
  );
};

/* ۳. فاز ۱: Am I? / Is he/she/it? */
export const SceneP1Is: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.phase1 + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  return (
    <AbsoluteFill>
      <Bg id="g9p4-p1is" top="#7C3AED" bottom="#FF2E63" frame={frame} />
      <StickerTitle text="اول فقط فرم‌ها" sub="بدون جمله‌ی طولانی" pop={pop} fontSize={104} color={VIOLET} />
      {g < B.amI ? (
        <StickerChip x={540} y={900} text="فعل + ضمیر + ؟" bg={YELLOW} rotate={-2}
          fontSize={76} scale={popAt(g, B.phase1 + 20)} />
      ) : (
        <>
          <QFormRow g={g} at={B.amI} y={660} verb="Am" pronoun="I" fa="آیا من هستم؟" />
          <QFormRow g={g} at={B.isHe} y={900} verb="Is" pronoun="he" fa="آیا او هست؟ (پسر)" size={84} />
          <QFormRow g={g} at={B.isShe} y={1120} verb="Is" pronoun="she" fa="آیا او هست؟ (دختر)" size={84} />
          <QFormRow g={g} at={B.isIt} y={1340} verb="Is" pronoun="it" fa="آیا آن هست؟" size={84} />
        </>
      )}
      <QProp x={945} y={470} frame={frame} scale={0.72} flip />
      {g >= B.amI && g < B.isHe ? <QProp x={540} y={1120} frame={frame} scale={1.5} /> : null}
      <Mascot x={140} y={1540} scale={0.56} frame={frame} emotion="happy" pose="point" look="right" />
    </AbsoluteFill>
  );
};

/* ۴. فاز ۱: Are we/you/they? */
export const SceneP1Are: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.areWe + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  return (
    <AbsoluteFill>
      <Bg id="g9p4-p1are" top="#00B8A9" bottom="#0077C8" frame={frame} />
      <StickerTitle text="گروه چندنفره" sub="فعل چندنفره اول میاد" pop={pop} fontSize={104} color={TEAL} />
      <QFormRow g={g} at={B.areWe} y={660} verb="Are" pronoun="we" fa="آیا ما هستیم؟" />
      <QFormRow g={g} at={B.areYou} y={940} verb="Are" pronoun="you" fa="آیا تو هستی؟ یا شما هستید؟" size={84} />
      <QFormRow g={g} at={B.areThey} y={1220} verb="Are" pronoun="they" fa="آیا آن‌ها هستند؟" size={84} />
      <MeaningProp kind="students" x={150} y={1420} frame={frame} scale={popAt(g, B.areThey) * 0.85} />
      <MeaningProp kind="girls" x={930} y={1420} frame={frame} scale={popAt(g, B.areThey + 8) * 0.85} flip />
      <Mascot x={540} y={1560} scale={0.6} frame={frame} emotion="happy" pose="celebrate" look="up" />
    </AbsoluteFill>
  );
};

/* ۵. جمله: جابه‌جایی + careful */
export const SceneSentA: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.sentIntro + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  return (
    <AbsoluteFill>
      <Bg id="g9p4-sentA" top="#FF7A00" bottom="#FF2E63" frame={frame} />
      <StickerTitle text="حالا توی جمله!" sub="فعل می‌پرد قبل از ضمیر" pop={pop} fontSize={104} color="#FF7A00" />
      {g < B.carefulWord ? (
        <SwapCard g={g} at={B.swap} qAt={B.swapQ} pronoun="She" verb="is" tail="kind"
          fa="او مهربان است" faQ="آیا او مهربان است؟" y={880} />
      ) : (
        <>
          <WordCard x={540} y={660} w={560} en="careful" fa="مراقب" bg={YELLOW}
            enSize={96} faSize={60} rotate={-2} scale={popAt(g, B.carefulWord)} />
          {g >= B.carefulQ ? (
            <FormCard x={540} y={1010} w={920} size={96} scale={popAt(g, B.carefulQ)}
              parts={[be('Is'), pro('he'), comp('careful'), inkJ('?')].map((p, i, a) =>
                i === a.length - 2 ? { ...p, joinNext: true } : p)}
              fa="آیا او مراقب است؟" />
          ) : null}
          <ShieldProp x={150} y={1240} frame={frame} scale={popAt(g, B.carefulWord) * 0.9} />
          <ShieldProp x={930} y={1240} frame={frame} scale={popAt(g, B.carefulWord + 8) * 0.9} />
        </>
      )}
      <MeaningProp kind="heart" x={138} y={600} frame={frame} scale={popAt(g, B.sentIntro) * 0.85} />
      <Mascot x={540} y={1520} scale={0.66} frame={frame} emotion="confident" pose="point" look="up" />
    </AbsoluteFill>
  );
};

/* ۶. جمله کتاب: Zahra talkative + they upset */
export const SceneSentB: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.zahraWord + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  return (
    <AbsoluteFill>
      <Bg id="g9p4-sentB" top="#6C3CE9" bottom="#00A8FF" frame={frame} />
      <StickerTitle text="مثال کتاب!" sub="اسم یک نفر، فعل یک‌نفره" pop={pop} fontSize={104} color={VIOLET} />
      {g < B.upsetWord ? (
        <>
          <WordCard x={540} y={640} w={620} en="talkative" fa="پرحرف" bg={YELLOW}
            enSize={92} faSize={60} rotate={-2} scale={popAt(g, B.zahraWord)} />
          {g >= B.zahraQ ? (
            <FormCard x={540} y={990} w={940} size={88} scale={popAt(g, B.zahraQ)}
              parts={[be('Is'), pro('Zahra'), { t: 'talkative', c: AMBER, joinNext: true }, ink('?')]}
              fa="آیا زهرا پرحرف است؟" />
          ) : null}
          {g >= B.zahraWhy ? (
            <StickerChip x={540} y={1240} text="یک نفره، پس فعل یک‌نفره" bg="#FFFFFF" rotate={-2}
              fontSize={58} scale={popAt(g, B.zahraWhy)} />
          ) : null}
          <MeaningProp kind="chat" x={150} y={1230} frame={frame} scale={popAt(g, B.zahraWord) * 0.85} />
        </>
      ) : (
        <>
          <WordCard x={540} y={640} w={560} en="upset" fa="ناراحت" bg={YELLOW}
            enSize={96} faSize={60} rotate={2} scale={popAt(g, B.upsetWord)} />
          {g >= B.upsetQ ? (
            <FormCard x={540} y={990} w={920} size={96} scale={popAt(g, B.upsetQ)}
              parts={[be('Are'), pro('they'), { t: 'upset', c: AMBER, joinNext: true }, ink('?')]}
              fa="آیا آن‌ها ناراحت‌اند؟" />
          ) : null}
          <MeaningProp kind="rude" x={150} y={1240} frame={frame} scale={popAt(g, B.upsetWord) * 0.85} />
          <MeaningProp kind="rude" x={930} y={1240} frame={frame} scale={popAt(g, B.upsetWord + 8) * 0.85} flip />
        </>
      )}
      <Mascot x={540} y={1540} scale={0.62} frame={frame} emotion="happy" pose="point" look="up" />
    </AbsoluteFill>
  );
};

/* ۷. دو اسم + it cold + you students */
export const SceneSentC: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.twoNames + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  return (
    <AbsoluteFill>
      <Bg id="g9p4-sentC" top="#00A8FF" bottom="#00B8A9" frame={frame} />
      <StickerTitle text="دو اسم یعنی آن‌ها" sub="فعل چندنفره میاد" pop={pop} fontSize={100} color={SKY} />
      <FormCard x={540} y={700} w={950} size={66} scale={popAt(g, B.twoNamesQ)}
        parts={[be('Are'), pro('Ali'), ink('and'), pro('Zahra'), { t: 'upset', c: AMBER, joinNext: true }, ink('?')]}
        fa="آیا علی و زهرا ناراحت‌اند؟" />
      {g >= B.itCold ? (
        <FormCard x={540} y={1010} w={920} size={92} scale={popAt(g, B.itCold)}
          parts={[be('Is'), pro('it'), { t: 'cold', c: AMBER, joinNext: true }, ink('?')]}
          fa="آیا هوا سرد است؟" />
      ) : null}
      {g >= B.youStudents ? (
        <FormCard x={540} y={1290} w={920} size={88} scale={popAt(g, B.youStudents)}
          parts={[be('Are'), pro('you'), { t: 'students', c: AMBER, joinNext: true }, ink('?')]}
          fa="آیا شما دانش‌آموزید؟" />
      ) : null}
      <MeaningProp kind="girls" x={140} y={500} frame={frame} scale={popAt(g, B.twoNames) * 0.8} />
      <MeaningProp kind="cloud" x={940} y={1010} frame={frame} scale={popAt(g, B.itCold) * 0.8} flip />
      <Mascot x={150} y={1540} scale={0.56} frame={frame} emotion="happy" pose="point" look="right" />
    </AbsoluteFill>
  );
};

/* ۸. جواب کوتاه: معرفی + I */
export const SceneShortI: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.shortIntro + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  return (
    <AbsoluteFill>
      <Bg id="g9p4-shortI" top="#FF2E63" bottom="#7C3AED" frame={frame} />
      <StickerTitle text="جواب کوتاه!" sub="بله یا نه + ضمیر + فعل" pop={pop} fontSize={108} color={CORAL} />
      {g < B.yesI ? (
        <>
          <div style={{
            position: 'absolute', left: '50%', top: 820, transform: 'translate(-50%,-50%)',
            display: 'flex', gap: 22, direction: 'ltr', zIndex: 20,
          }}>
            {[
              { t: 'Yes / No', bg: '#FFFFFF', color: INK },
              { t: 'ضمیر', bg: SKY, color: '#FFFFFF' },
              { t: 'فعل', bg: CORAL, color: '#FFFFFF' },
            ].map((b, i) => (
              <div key={i} style={{
                backgroundColor: b.bg, color: b.color, border: `9px solid ${INK}`, borderRadius: 40,
                padding: '18px 36px 26px', fontFamily: i === 0 ? EN_FONT : FONT, fontSize: 64, fontWeight: 900,
                direction: i === 0 ? 'ltr' : 'rtl', whiteSpace: 'nowrap',
                boxShadow: '12px 12px 0 rgba(16,35,63,0.55)',
                transform: `scale(${popAt(g, B.shortIntro + 30 + i * 30)})`,
              }}>{b.t}</div>
            ))}
          </div>
          <StickerChip x={540} y={1090} text="بقیه‌ی جمله رو تکرار نمی‌کنیم" bg={YELLOW} rotate={-2}
            fontSize={58} scale={popAt(g, B.shortIntro + 110)} />
        </>
      ) : (
        <>
          <AnswerCard g={g} at={B.yesI} y={720} yes pronoun="I" verbParts={[be('am')]} fa="بله، هستم" size={104} />
          {g >= B.noI ? (
            <AnswerCard g={g} at={B.noI} y={1040} yes={false} pronoun="I"
              verbParts={[{ t: "'", c: CORAL, joinNext: true }, { t: 'm', c: CORAL }, { t: 'not', c: PURPLE }]}
              fa="نه، نیستم" size={104} />
          ) : null}
        </>
      )}
      <QProp x={945} y={480} frame={frame} scale={0.72} flip />
      <Mascot x={540} y={1520} scale={0.66} frame={frame} emotion="confident" pose="point" look="up" />
    </AbsoluteFill>
  );
};

/* ۹. جواب کوتاه: he / she / it */
export const SceneShortIs: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.yesHe + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  return (
    <AbsoluteFill>
      <Bg id="g9p4-shortIs" top="#7C3AED" bottom="#FF7A00" frame={frame} />
      <StickerTitle text="جواب یک‌نفره" sub="او و آن" pop={pop} fontSize={108} color={VIOLET} />
      {g < B.sheIt ? (
        <>
          <AnswerCard g={g} at={B.yesHe} y={660} yes pronoun="he" verbParts={[be('is')]} fa="بله، هست" />
          {g >= B.noHe ? (
            <AnswerCard g={g} at={B.noHe} y={940} yes={false} pronoun="he" verbParts={negVerb('is')} fa="نه، نیست" />
          ) : null}
          {g >= B.hesNot ? (
            <FormCard x={540} y={1220} w={920} size={84} scale={popAt(g, B.hesNot)} ring={YELLOW}
              parts={[noP(), proJ('He'), ...famVerb("'s")]} fa="این هم درسته و هم‌معنیه" />
          ) : null}
        </>
      ) : (
        <>
          <AnswerCard g={g} at={B.yesShe} y={620} yes pronoun="she" verbParts={[be('is')]} size={84} w={920} />
          <AnswerCard g={g} at={B.noShe} y={840} yes={false} pronoun="she" verbParts={negVerb('is')} size={84} w={920} />
          <AnswerCard g={g} at={B.yesIt} y={1060} yes pronoun="it" verbParts={[be('is')]} size={84} w={920} />
          <AnswerCard g={g} at={B.noIt} y={1280} yes={false} pronoun="it" verbParts={negVerb('is')} size={84} w={920} />
        </>
      )}
      <Mascot x={140} y={1540} scale={0.56} frame={frame} emotion="happy" pose="point" look="right" />
    </AbsoluteFill>
  );
};

/* ۱۰. جواب کوتاه: we / you / they */
export const SceneShortAre: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.weShort + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const stage = g >= B.theyShort ? 2 : g >= B.youShort ? 1 : 0;
  const data = [
    { pro: 'we', faY: 'بله، هستیم', faN: 'نه، نیستیم', atY: B.weShort, atN: B.noWe },
    { pro: 'you', faY: 'بله، هستی یا هستید', faN: 'نه، نیستی یا نیستید', atY: B.youShort, atN: B.noYou },
    { pro: 'they', faY: 'بله، هستند', faN: 'نه، نیستند', atY: B.theyShort, atN: B.noThey },
  ][stage];
  return (
    <AbsoluteFill>
      <Bg id="g9p4-shortAre" top="#00B8A9" bottom="#6C3CE9" frame={frame} />
      <StickerTitle text="جواب چندنفره" sub="ما، شما، آن‌ها" pop={pop} fontSize={108} color={TEAL} />
      <AnswerCard g={g} at={data.atY} y={700} yes pronoun={data.pro} verbParts={[be('are')]} fa={data.faY} size={96} />
      {g >= data.atN ? (
        <AnswerCard g={g} at={data.atN} y={1000} yes={false} pronoun={data.pro}
          verbParts={negVerb('are')} fa={data.faN} size={96} />
      ) : null}
      {stage === 2 && g >= B.theyreNot ? (
        <FormCard x={540} y={1290} w={920} size={84} scale={popAt(g, B.theyreNot)} ring={YELLOW}
          parts={[noP(), proJ('They'), ...famVerb("'re")]} fa="این هم درسته و هم‌معنیه" />
      ) : null}
      <MeaningProp kind="students" x={150} y={1400} frame={frame} scale={0.8} />
      <Mascot x={900} y={1500} scale={0.58} frame={frame} emotion="happy" pose="point" look="left" />
    </AbsoluteFill>
  );
};

/* ۱۱. قانون مخفف در جواب کوتاه */
export const SceneContract: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.yesNoContract + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  return (
    <AbsoluteFill>
      <Bg id="g9p4-contract" top="#FF7A00" bottom="#FF2E63" frame={frame} />
      <StickerTitle text="قانون مخفف!" sub="در جواب کوتاه" pop={pop} fontSize={108} color="#FF7A00" />
      {g < B.noContract ? (
        <>
          <StickerChip x={540} y={620} text="با بله مخفف نمی‌کنیم" bg="#FFFFFF" rotate={-2}
            fontSize={64} scale={popAt(g, B.yesNoContract + 30)} />
          {g >= B.yesTrap ? (
            <FormCard x={540} y={880} w={820} size={104} scale={popAt(g, B.yesTrap)} strike
              parts={[yesP(), proJ('I'), be("'m")]} fa="غلطه!" />
          ) : null}
          {g >= B.yesFix ? (
            <AnswerCard g={g} at={B.yesFix} y={1180} yes pronoun="I" verbParts={[be('am')]}
              fa="بله، هستم" size={104} ring={GREEN} />
          ) : null}
        </>
      ) : (
        <>
          <StickerChip x={540} y={600} text="با نه می‌تونیم مخفف کنیم" bg={YELLOW} rotate={-2}
            fontSize={62} scale={popAt(g, B.noContract)} />
          <FormCard x={540} y={830} w={920} size={92} scale={popAt(g, B.noEx1)}
            parts={[noP(), proJ('I'), be("'m"), { t: 'not', c: PURPLE }]} />
          <AnswerCard g={g} at={B.noEx2} y={1060} yes={false} pronoun="she" verbParts={negVerb('is')} size={92} />
          <AnswerCard g={g} at={B.noEx3} y={1290} yes={false} pronoun="they" verbParts={negVerb('are')} size={92} />
        </>
      )}
      <Mascot x={140} y={1540} scale={0.56} frame={frame} emotion="confident" pose="stop" look="right" />
    </AbsoluteFill>
  );
};

/* ۱۲. دام‌ها */
export const SceneTraps: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.traps + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const stage = g >= B.trapOrder ? 3 : g >= B.trapAmnt ? 2 : g >= B.trapAreHe ? 1 : 0;
  return (
    <AbsoluteFill>
      <Bg id="g9p4-traps" top="#FF2E63" bottom="#6C3CE9" frame={frame} />
      <StickerTitle text="دام‌ها!" sub="این‌ها غلطن" pop={pop} fontSize={112} color={CORAL} />
      {stage === 0 ? (
        <>
          <FormCard x={540} y={760} w={820} size={110} scale={popAt(g, B.trapIsYou)} strike
            parts={[be('Is'), proJ('you'), ink('?')]} fa="غلطه!" />
          {g >= B.trapFix1 ? (
            <QFormRow g={g} at={B.trapFix1} y={1080} verb="Are" pronoun="you" fa="آیا تو هستی؟ یا شما هستید؟" size={92} />
          ) : null}
        </>
      ) : stage === 1 ? (
        <>
          <FormCard x={540} y={760} w={820} size={110} scale={popAt(g, B.trapAreHe)} strike
            parts={[be('Are'), proJ('he'), ink('?')]} fa="غلطه! او یک نفره" />
          {g >= B.trapFix2 ? (
            <QFormRow g={g} at={B.trapFix2} y={1080} verb="Is" pronoun="he" fa="آیا او هست؟" size={92} />
          ) : null}
        </>
      ) : stage === 2 ? (
        <>
          <FormCard x={540} y={760} w={920} size={96} scale={popAt(g, B.trapAmnt)} strike
            parts={[noP(), pro('I'), { t: "amn't", c: CORAL }]} fa="اصلاً وجود نداره!" />
          {g >= B.trapFix3 ? (
            <FormCard x={540} y={1080} w={920} size={92} scale={popAt(g, B.trapFix3)} ring={GREEN}
              parts={[noP(), proJ('I'), be("'m"), { t: 'not', c: PURPLE }]} fa="نه، نیستم" />
          ) : null}
        </>
      ) : (
        <>
          <FormCard x={540} y={760} w={920} size={96} scale={popAt(g, B.trapWrongQ)} strike
            parts={[pro('She'), be('is'), { t: 'kind', c: AMBER, joinNext: true }, ink('?')]}
            fa="این سؤال نیست! ترتیب غلطه" />
          {g >= B.trapFix4 ? (
            <FormCard x={540} y={1080} w={920} size={96} scale={popAt(g, B.trapFix4)} ring={GREEN}
              parts={[be('Is'), pro('she'), { t: 'kind', c: AMBER, joinNext: true }, ink('?')]}
              fa="آیا او مهربان است؟" />
          ) : null}
        </>
      )}
      <Mascot x={540} y={1500} scale={0.66} frame={frame} emotion="surprised" pose="stop" look="up" />
    </AbsoluteFill>
  );
};

/* ۱۳. تمرین */
export const SceneExercise: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.exercise + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const answered = g >= B.exerciseAns;
  const dots = answered ? 3 : Math.min(3, Math.floor((g - B.exercise - 60) / 26) + 1);
  return (
    <AbsoluteFill>
      <Bg id="g9p4-ex" top="#00A8FF" bottom="#FF7A00" frame={frame} />
      <StickerTitle text="تمرین سریع!" sub="بلند بگو" pop={pop} fontSize={108} color={SKY} />
      <StickerChip x={540} y={720} text="آیا آن‌ها ناراحت‌اند؟" bg="#FFFFFF" rotate={-2}
        fontSize={76} scale={popAt(g, B.exercise + 20)} />
      {!answered ? (
        <div style={{
          position: 'absolute', left: '50%', top: 980, transform: 'translate(-50%,-50%)',
          display: 'flex', gap: 34, direction: 'ltr', zIndex: 20,
        }}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{
              width: 54, height: 54, borderRadius: 999, border: `8px solid ${INK}`,
              backgroundColor: i < dots ? YELLOW : '#FFFFFF',
              transform: `scale(${i < dots ? 1.15 : 1})`,
            }} />
          ))}
        </div>
      ) : (
        <FormCard x={540} y={1010} w={920} size={104} scale={popAt(g, B.exerciseAns)} ring={GREEN}
          parts={[be('Are'), pro('they'), { t: 'upset', c: AMBER, joinNext: true }, ink('?')]}
          fa="آفرین! آیا آن‌ها ناراحت‌اند؟" />
      )}
      <MeaningProp kind="rude" x={150} y={1240} frame={frame} scale={0.85} />
      <Mascot x={540} y={1520} scale={0.68} frame={frame}
        emotion={answered ? 'happy' : 'thinking'} pose={answered ? 'celebrate' : 'think'} look="up" />
    </AbsoluteFill>
  );
};

/* ۱۴. جمع‌بندی */
export const SceneSummary: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.summary + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  return (
    <AbsoluteFill>
      <Bg id="g9p4-sum" top="#6C3CE9" bottom="#FF2E63" frame={frame} />
      <StickerTitle text="یادت بمونه!" sub="جمع‌بندی" pop={pop} fontSize={112} color={VIOLET} />
      <StickerChip x={540} y={600} text="فعل + ضمیر + ؟" bg={YELLOW} rotate={-2}
        fontSize={68} scale={popAt(g, B.summary)} />
      <FormCard x={540} y={820} w={940} size={80} scale={popAt(g, B.sumForms)}
        parts={[be('Am'), proJ('I'), ink('?'), ink('·'), be('Is'), pro('he'), ink('·'), pro('she'), ink('·'), proJ('it'), ink('?')]} />
      <FormCard x={540} y={1010} w={940} size={80} scale={popAt(g, B.sumForms + 36)}
        parts={[be('Are'), pro('we'), ink('·'), pro('you'), ink('·'), proJ('they'), ink('?')]} />
      <FormCard x={540} y={1210} w={940} size={76} scale={popAt(g, B.sumShort)}
        parts={[yesP(), pro('I'), be('am.'), ink('·'), noP(), proJ('I'), be("'m"), { t: 'not', c: PURPLE }]} />
      {g >= B.sumShort + 40 ? (
        <StickerChip x={540} y={1400} text="با بله مخفف نمی‌کنیم" bg={YELLOW} rotate={-2}
          fontSize={58} scale={popAt(g, B.sumShort + 40)} />
      ) : null}
    </AbsoluteFill>
  );
};

/* ۱۵. سؤال کامنتی جای خالی، بدون گزینه */
export const SceneComment: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.comment + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const pulse = 1 + Math.sin(frame * 0.22) * 0.06;
  return (
    <AbsoluteFill>
      <Bg id="g9p4-cq" top="#FF7A00" bottom="#FF2E63" frame={frame} />
      <StickerTitle text="نوبت توئه!" sub="جواب منفی کوتاه رو کامل کن" pop={pop} fontSize={108} color="#FF7A00" />
      <FormCard x={540} y={700} w={920} size={104} scale={popAt(g, B.commentQ)}
        parts={[be('Are'), pro('they'), { t: 'upset', c: AMBER, joinNext: true }, ink('?')]}
        fa="آیا آن‌ها ناراحت‌اند؟" />
      <div style={{
        position: 'absolute', left: 540, top: 1030,
        transform: `translate(-50%,-50%) scale(${popAt(g, B.commentQ + 30)})`, ...cardShell(920),
      }}>
        <div dir="ltr" style={{
          fontFamily: EN_FONT, fontSize: 104, fontWeight: 700, lineHeight: 1.15, whiteSpace: 'nowrap',
          display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 28, direction: 'ltr',
        }}>
          <span style={{ color: PURPLE }}>No,</span>
          <span style={{
            display: 'inline-block', width: 380, height: 96, borderRadius: 28,
            border: `9px dashed ${PURPLE}`, backgroundColor: '#F1E9FF',
            transform: `scale(${pulse})`,
          }} />
        </div>
        <div style={{
          fontFamily: FONT, fontSize: 58, fontWeight: 800, color: INK, direction: 'rtl', marginTop: 10,
          opacity: g >= B.commentMean ? 1 : 0,
        }}>یعنی نه، آن‌ها ناراحت نیستند</div>
      </div>
      {g >= B.commentAsk ? (
        <StickerChip x={540} y={1320} text="جواب رو کامنت کن!" bg={YELLOW} rotate={-2} fontSize={64}
          scale={popAt(g, B.commentAsk)} />
      ) : null}
      <Mascot x={540} y={1560} scale={0.66} frame={frame} emotion="happy" pose="point" look="up" />
    </AbsoluteFill>
  );
};

/* ۱۶. پایان: قسمت ۵ + لایک/فالو + می‌بینمت */
export const SceneClosing: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.closing + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const heart = 1 + Math.sin(frame * 0.35) * 0.12;
  return (
    <AbsoluteFill>
      <Bg id="g9p4-close" top="#6C3CE9" bottom="#00A8FF" frame={frame} />
      <StickerTitle text="قسمت ۵: هست و هستند" sub="برای چیزها" pop={pop} fontSize={74} color={VIOLET} />
      <div style={{
        position: 'absolute', left: '50%', top: 700, transform: 'translate(-50%,-50%)',
        display: 'flex', gap: 24, direction: 'ltr', zIndex: 20,
      }}>
        {[
          { parts: [ink('There'), be('is')], at: B.closing },
          { parts: [ink('There'), be('are')], at: B.closing + 26 },
          { parts: [comp('a'), ink('·'), comp('an')], at: B.closing + 52 },
        ].map((c, i) => (
          <div key={i} style={{
            backgroundColor: '#FFFFFF', border: `9px solid ${INK}`, borderRadius: 40,
            padding: '14px 26px 20px', boxShadow: '12px 12px 0 rgba(16,35,63,0.55)',
            transform: `scale(${popAt(g, c.at)}) rotate(${i % 2 === 0 ? -2 : 2}deg)`,
          }}>
            <PartsRow parts={c.parts} size={58} />
          </div>
        ))}
      </div>
      <Svg>
        <g transform={`translate(300 1020) scale(${heart * popAt(g, B.clLike)})`}>
          <path d="M 0 70 C -110 -10 -70 -110 0 -55 C 70 -110 110 -10 0 70 Z"
            fill="#FF2E63" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        </g>
      </Svg>
      {g >= B.clLike ? (
        <StickerChip x={300} y={1180} text="لایک کن" bg="#FFFFFF" rotate={-3} fontSize={56}
          scale={popAt(g, B.clLike + 8)} />
      ) : null}
      {g >= B.clFollow ? (
        <>
          <div style={{
            position: 'absolute', left: 760, top: 1020,
            transform: `translate(-50%,-50%) scale(${popAt(g, B.clFollow)})`,
            backgroundColor: SKY, border: `9px solid ${INK}`, borderRadius: 44, padding: '16px 50px 24px',
            fontFamily: FONT, fontSize: 70, fontWeight: 800, color: '#FFFFFF', zIndex: 20, whiteSpace: 'nowrap',
            boxShadow: '12px 12px 0 rgba(16,35,63,0.55)',
          }}>فالو کن +</div>
          <StickerChip x={760} y={1180} text="قسمت ۵ رو از دست نده" bg={YELLOW} rotate={2} fontSize={46}
            scale={popAt(g, B.clFollow + 8)} />
          <div style={{
            position: 'absolute', left: '50%', top: 1310,
            transform: `translate(-50%,-50%) scale(${popAt(g, B.clFollow + 14)})`,
            display: 'flex', gap: 26, direction: 'ltr', zIndex: 20,
          }}>
            {['Prospect.pro', 'Pixlod'].map((name) => (
              <div key={name} dir="ltr" style={{
                backgroundColor: '#FFFFFF', border: `8px solid ${INK}`, borderRadius: 999,
                padding: '6px 40px 14px', fontFamily: EN_FONT, fontSize: 58, fontWeight: 700,
                color: INK, direction: 'ltr', whiteSpace: 'nowrap',
                boxShadow: '10px 10px 0 rgba(16,35,63,0.55)',
              }}>{name}</div>
            ))}
          </div>
        </>
      ) : null}
      <Mascot x={175} y={1600} scale={0.6} frame={frame} emotion="happy" pose="celebrate" look="center" />
      {g >= B.goodbye ? (
        <StickerChip x={620} y={1436} text="می‌بینمت!" bg={YELLOW} rotate={-2} fontSize={66}
          scale={popAt(g, B.goodbye)} />
      ) : null}
    </AbsoluteFill>
  );
};
