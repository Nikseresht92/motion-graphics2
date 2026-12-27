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
import { G9P4V2_BEATS as B } from '../storyboard';

const { ink: INK, teal: TEAL, yellow: YELLOW, violet: VIOLET, pink: PINK } = BRIGHT_PALETTE;
const FONT = "'Vazirmatn', system-ui, sans-serif";
/** فونت آموزشی انگلیسی: Andika، حروف واضح برای مبتدی (OFL) */
const EN_FONT = "'Andika', 'Vazirmatn', sans-serif";

/** رنگ نقش: ضمیر/اسم آبی، فعل قرمز، متمم کهربایی، not بنفش (در این قسمت استفاده نمی‌شود) */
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
const comp = (t: string): Part => ({ t, c: AMBER });
const ink = (t: string): Part => ({ t, c: INK });
const inkJ = (t: string): Part => ({ t, c: INK, joinNext: true });
const GREEN = '#00A651';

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

/* =====  ===== */



/* ===== قسمت ۴ نسخه ۲: فقط سؤالی کردن مثبت، دوفازی ===== */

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
 * جابه‌جایی فعل و ضمیر/اسم داخل کارت: She is kind -> Is she kind?
 * فعل قرمز با قوس می‌پرد اول، ضمیر آبی سر می‌خورد جای دوم، ؟ با پاپ آخر می‌نشیند.
 * subject می‌تواند ضمیر یا اسم باشد (Zahra / Ali and Zahra)؛ tail اختیاری است.
 */
const SwapCard: React.FC<{
  g: number; at: number; qAt: number; subject: string; verb: string; tail?: string;
  fa: string; faQ: string; y?: number; size?: number; w?: number;
}> = ({ g, at, qAt, subject, verb, tail = '', fa, faQ, y = 880, size = 100, w = 940 }) => {
  const swap = seg(g, at, at + 30);
  const arc = Math.sin(swap * Math.PI);
  const cw = size * 0.60;
  const subW = subject.length * cw + 36;
  const verbW = verb.length * cw + 36;
  const tailW = tail ? tail.length * cw + 36 : 0;
  const total = subW + verbW + tailW;
  const x0 = -total / 2;
  const subX = x0 + swap * verbW;
  const verbX = x0 + subW - swap * subW;
  const tailX = x0 + subW + verbW;
  const q = seg(g, qAt, qAt + 12);
  const isQ = g >= qAt;
  const PRONOUNS = ['He', 'She', 'It', 'We', 'You', 'They'];
  const subText = isQ && PRONOUNS.includes(subject) ? subject.toLowerCase() : subject;
  const verbText = isQ ? verb[0].toUpperCase() + verb.slice(1) : verb;
  const tok = (x: number, wd: number, text: string, color: string, dy = 0, sc = 1): React.ReactNode => (
    <div style={{
      position: 'absolute', left: x, top: 0, width: wd, textAlign: 'center',
      fontFamily: EN_FONT, fontSize: size, fontWeight: 700, lineHeight: 1.15, color,
      transform: `translateY(${dy}px) scale(${sc})`, whiteSpace: 'nowrap',
    }}>{text}</div>
  );
  return (
    <div style={{
      position: 'absolute', left: 540, top: y, transform: 'translate(-50%,-50%)', ...cardShell(w),
    }}>
      <div dir="ltr" style={{ position: 'relative', height: size * 1.2, direction: 'ltr' }}>
        <div style={{ position: 'absolute', left: '50%', top: 0 }}>
          {tok(subX, subW, subText, SKY)}
          {tok(verbX, verbW, verbText, CORAL, -arc * 96, 1 + arc * 0.2)}
          {tail ? tok(tailX, tailW, tail, AMBER) : null}
          {q > 0 ? tok(tailX + tailW - 44, 60, '?', INK, (1 - q) * -56, 0.4 + q * 0.75) : null}
        </div>
      </div>
      <div style={{ fontFamily: FONT, fontSize: 58, fontWeight: 800, color: INK, direction: 'rtl', marginTop: 8 }}>
        {isQ ? faQ : fa}
      </div>
    </div>
  );
};

/** ردیف فاز ۱: فرم خبری -> موشن جابه‌جایی -> فرم سؤالی، با معنی فارسی */
const QFormSwap: React.FC<{
  g: number; at: number; qAt: number; y: number; pronoun: string; verb: string;
  fa: string; faQ: string; size?: number;
}> = ({ g, at, qAt, y, pronoun, verb, fa, faQ, size = 88 }) => (
  <div style={{ opacity: g >= at ? 1 : 0, transform: `scale(${popAt(g, at)})`, transformOrigin: `540px ${y}px` }}>
    <SwapCard g={g} at={qAt - 26} qAt={qAt + 8} subject={pronoun} verb={verb}
      fa={fa} faQ={faQ} y={y} size={size} w={920} />
  </div>
);

/** فلش قوس‌دار بالای کارت: مسیر پرش فعل */
const SwapArc: React.FC<{ g: number; at: number; y?: number }> = ({ g, at, y = 640 }) => {
  const p = seg(g, at, at + 26);
  if (p <= 0) return null;
  return (
    <Svg>
      <path d={`M 700 ${y} Q 540 ${y - 170} 380 ${y}`} fill="none" stroke={YELLOW}
        strokeWidth={18} strokeLinecap="round" strokeDasharray={520} strokeDashoffset={520 * (1 - p)} />
      {p > 0.85 ? (
        <polygon points={`380,${y - 6} 424,${y - 44} 436,${y + 22}`} fill={YELLOW}
          stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      ) : null}
    </Svg>
  );
};

/* ۱. هوک */
export const SceneHook: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.hook + frame;
  const pop = Math.min(1, 0.9 + springPreset(frame, fps, 0, 'pop') * 0.1);
  return (
    <AbsoluteFill>
      <Bg id="g9p4v2-hook" top="#6C3CE9" bottom="#FF2E63" frame={frame} />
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
        <StickerChip x={540} y={1270} text="قسمت ۴: فقط سؤالی کردن!" bg={YELLOW} rotate={2}
          fontSize={64} scale={popAt(g, B.hookTitle)} />
      ) : null}
      <QProp x={140} y={580} frame={frame} scale={popAt(g, 0)} />
      <MeaningProp kind="heart" x={942} y={585} frame={frame} scale={popAt(g, 6) * 0.8} flip />
      <Mascot x={540} y={1590} scale={0.72} frame={frame}
        emotion={g >= B.hookTitle ? 'happy' : 'confused'} pose={g >= B.hookTitle ? 'celebrate' : 'shrug'} look="up" />
    </AbsoluteFill>
  );
};

/* ۲. قانون: فعل می‌پرد اول + ترتیب + علامت سؤال + آهنگ بالا */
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
      <Bg id="g9p4v2-rule" top="#00A8FF" bottom="#6C3CE9" frame={frame} />
      <StickerTitle text="قانون ساده!" sub="کلمه‌ی جدیدی اضافه نمی‌کنیم" pop={pop} fontSize={112} color={CORAL} />
      {g < B.ruleFormula ? (
        <>
          <SwapArc g={g} at={B.ruleSwap} y={660} />
          <SwapCard g={g} at={B.ruleSwap} qAt={B.ruleSwap + 34} subject="She" verb="is" tail="kind"
            fa="او مهربان است" faQ="آیا او مهربان است؟" y={900} />
        </>
      ) : (
        <>
          <div style={{
            position: 'absolute', left: '50%', top: 780, transform: 'translate(-50%,-50%)',
            display: 'flex', gap: 22, direction: 'ltr', zIndex: 20,
          }}>
            {blocks.map((b, i) => (
              <div key={i} style={{
                backgroundColor: b.bg, color: b.color, border: `9px solid ${INK}`, borderRadius: 40,
                padding: '18px 34px 26px', fontFamily: FONT, fontSize: 62, fontWeight: 900,
                direction: 'rtl', whiteSpace: 'nowrap', boxShadow: '12px 12px 0 rgba(16,35,63,0.55)',
                transform: `scale(${popAt(g, B.ruleFormula + i * 24)})`,
              }}>{b.t}</div>
            ))}
            <div style={{
              fontFamily: EN_FONT, fontSize: 120, fontWeight: 700, color: '#FFFFFF', alignSelf: 'center',
              transform: `scale(${popAt(g, B.ruleQmark)}) rotate(${Math.sin(frame * 0.3) * 6}deg)`,
            }}>?</div>
          </div>
          {g >= B.tailStays && g < B.ruleQmark ? (
            <StickerChip x={540} y={1040} text="بقیه سر جاش می‌مونه" bg="#FFFFFF" rotate={-2}
              fontSize={62} scale={popAt(g, B.tailStays)} />
          ) : null}
          {g >= B.ruleQmark ? (
            <StickerChip x={540} y={1040} text="آخر جمله علامت سؤال ؟" bg="#FFFFFF" rotate={-2}
              fontSize={62} scale={popAt(g, B.ruleQmark)} />
          ) : null}
          {g >= B.ruleRise ? (
            <>
              <Svg>
                <path d="M 300 1300 Q 540 1240 770 1110" fill="none" stroke={YELLOW} strokeWidth={18}
                  strokeLinecap="round" opacity={seg(g, B.ruleRise, B.ruleRise + 26)} />
                <polygon points="770,1080 730,1144 800,1146" fill={YELLOW} stroke={INK} strokeWidth={6}
                  strokeLinejoin="round" opacity={seg(g, B.ruleRise + 20, B.ruleRise + 32)} />
              </Svg>
              <StickerChip x={540} y={1400} text="صدا آخر سؤال می‌ره بالا" bg={YELLOW} rotate={2}
                fontSize={58} scale={popAt(g, B.ruleRise)} />
            </>
          ) : null}
        </>
      )}
      <Mascot x={150} y={1540} scale={0.58} frame={frame} emotion="confident" pose="point" look="right" />
    </AbsoluteFill>
  );
};

/* ۳. فاز ۱: Am I? با موشن جابه‌جایی */
export const SceneP1Am: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.phase1 + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  return (
    <AbsoluteFill>
      <Bg id="g9p4v2-p1am" top="#7C3AED" bottom="#FF2E63" frame={frame} />
      <StickerTitle text="اول فقط فرم‌ها" sub="بدون جمله‌ی طولانی" pop={pop} fontSize={104} color={VIOLET} />
      {g < B.amI ? (
        <StickerChip x={540} y={900} text="فعل + ضمیر + ؟" bg={YELLOW} rotate={-2}
          fontSize={80} scale={popAt(g, B.phase1 + 16)} />
      ) : (
        <>
          <SwapArc g={g} at={B.amIQ - 26} y={700} />
          <QFormSwap g={g} at={B.amI} qAt={B.amIQ} y={920} pronoun="I" verb="am"
            fa="من هستم" faQ="آیا من هستم؟" size={120} />
        </>
      )}
      <QProp x={945} y={470} frame={frame} scale={0.72} flip />
      <Mascot x={540} y={1520} scale={0.66} frame={frame} emotion="happy" pose="point" look="up" />
    </AbsoluteFill>
  );
};

/* ۴. فاز ۱: Is he/she/it? هر سه با موشن جابه‌جایی */
export const SceneP1Is: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.isHe + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  return (
    <AbsoluteFill>
      <Bg id="g9p4v2-p1is" top="#FF2E63" bottom="#FF7A00" frame={frame} />
      <StickerTitle text="گروه یک‌نفره" sub="فعل یک‌نفره اول میاد" pop={pop} fontSize={104} color={CORAL} />
      <QFormSwap g={g} at={B.isHe} qAt={B.isHeQ} y={650} pronoun="He" verb="is"
        fa="او هست (پسر)" faQ="آیا او هست؟ (پسر)" size={84} />
      <QFormSwap g={g} at={B.isShe} qAt={B.isSheQ} y={920} pronoun="She" verb="is"
        fa="او هست (دختر)" faQ="آیا او هست؟ (دختر)" size={84} />
      <QFormSwap g={g} at={B.isIt} qAt={B.isItQ} y={1190} pronoun="It" verb="is"
        fa="آن هست" faQ="آیا آن هست؟" size={84} />
      <Mascot x={140} y={1540} scale={0.56} frame={frame} emotion="happy" pose="point" look="right" />
    </AbsoluteFill>
  );
};

/* ۵. فاز ۱: Are we/you/they? هر سه با موشن + فعل عوض نمی‌شود */
export const SceneP1Are: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.areWe + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  return (
    <AbsoluteFill>
      <Bg id="g9p4v2-p1are" top="#00B8A9" bottom="#0077C8" frame={frame} />
      <StickerTitle text="گروه چندنفره" sub="فعل چندنفره اول میاد" pop={pop} fontSize={104} color={TEAL} />
      <QFormSwap g={g} at={B.areWe} qAt={B.areWeQ} y={640} pronoun="We" verb="are"
        fa="ما هستیم" faQ="آیا ما هستیم؟" size={84} />
      <QFormSwap g={g} at={B.areYou} qAt={B.areYouQ} y={900} pronoun="You" verb="are"
        fa="تو هستی یا شما هستید" faQ="آیا تو هستی یا شما هستید؟" size={80} />
      <QFormSwap g={g} at={B.areThey} qAt={B.areTheyQ} y={1160} pronoun="They" verb="are"
        fa="آن‌ها هستند" faQ="آیا آن‌ها هستند؟" size={84} />
      {g >= B.verbStays && g < B.capital ? (
        <StickerChip x={540} y={1400} text="فعل عوض نشد؛ فقط رفت اول!" bg={YELLOW} rotate={-2}
          fontSize={58} scale={popAt(g, B.verbStays)} />
      ) : null}
      {g >= B.capital ? (
        <StickerChip x={540} y={1298} text="فعل بزرگ، ضمیر کوچیک؛ I و اسم بزرگ" bg="#FFFFFF" rotate={-2}
          fontSize={46} scale={popAt(g, B.capital)} />
      ) : null}
      <Mascot x={930} y={1540} scale={0.56} frame={frame} emotion="happy" pose="celebrate" look="left" />
    </AbsoluteFill>
  );
};

/** مرحله جمله فاز ۲: کارت واژه (اگر واژه جدید است) + کارت جابه‌جایی */
const SentenceStage: React.FC<{
  g: number; wordAt?: number; word?: string; wordFa?: string;
  swapAt: number; qAt: number; subject: string; verb: string; tail: string;
  fa: string; faQ: string; size?: number; prop?: React.ReactNode;
}> = ({ g, wordAt, word, wordFa, swapAt, qAt, subject, verb, tail, fa, faQ, size = 96, prop }) => (
  <>
    {word && wordAt !== undefined ? (
      <WordCard x={540} y={620} w={600} en={word} fa={wordFa ?? ''} bg={YELLOW}
        enSize={92} faSize={58} rotate={-2} scale={popAt(g, wordAt)} />
    ) : null}
    <SwapArc g={g} at={swapAt} y={word ? 800 : 660} />
    <SwapCard g={g} at={swapAt} qAt={qAt} subject={subject} verb={verb} tail={tail}
      fa={fa} faQ={faQ} y={word ? 1020 : 900} size={size} />
    {prop}
  </>
);

/* ۶. جمله: Am I kind? + Is she kind? */
export const SceneSentA: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.sentIntro + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  return (
    <AbsoluteFill>
      <Bg id="g9p4v2-sentA" top="#FF7A00" bottom="#FF2E63" frame={frame} />
      <StickerTitle text="حالا توی جمله!" sub="اول خبری، بعد سؤال" pop={pop} fontSize={104} color="#FF7A00" />
      {g < B.sentShe ? (
        <SentenceStage g={g} swapAt={B.sentIQ - 26} qAt={B.sentIQ + 8} subject="I" verb="am" tail="kind"
          fa="من مهربانم" faQ="آیا من مهربانم؟"
          prop={<MeaningProp kind="heart" x={140} y={620} frame={frame} scale={0.85} />} />
      ) : (
        <SentenceStage g={g} swapAt={B.sentSheQ - 26} qAt={B.sentSheQ + 8} subject="She" verb="is" tail="kind"
          fa="او مهربان است" faQ="آیا او مهربان است؟"
          prop={<MeaningProp kind="heart" x={940} y={620} frame={frame} scale={0.85} flip />} />
      )}
      <Mascot x={540} y={1520} scale={0.66} frame={frame} emotion="confident" pose="point" look="up" />
    </AbsoluteFill>
  );
};

/* ۷. جمله: Is he careful? + Is Zahra talkative? (کتاب) */
export const SceneSentB: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.sentHe + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  return (
    <AbsoluteFill>
      <Bg id="g9p4v2-sentB" top="#6C3CE9" bottom="#00A8FF" frame={frame} />
      <StickerTitle text="مثال کتاب!" sub="اسم یک نفر، فعل یک‌نفره" pop={pop} fontSize={104} color={VIOLET} />
      {g < B.sentZahra ? (
        <SentenceStage g={g} wordAt={B.sentHe} word="careful" wordFa="مراقب"
          swapAt={B.sentHeQ - 26} qAt={B.sentHeQ + 8} subject="He" verb="is" tail="careful"
          fa="او مراقب است" faQ="آیا او مراقب است؟"
          prop={<><ShieldProp x={150} y={1280} frame={frame} scale={0.9} />
            <ShieldProp x={930} y={1280} frame={frame} scale={0.9} /></>} />
      ) : (
        <>
          <SentenceStage g={g} wordAt={B.sentZahra} word="talkative" wordFa="پرحرف"
            swapAt={B.sentZahraQ - 26} qAt={B.sentZahraQ + 8} subject="Zahra" verb="is" tail="talkative"
            fa="زهرا پرحرف است" faQ="آیا زهرا پرحرف است؟" size={84}
            prop={<MeaningProp kind="chat" x={150} y={1280} frame={frame} scale={0.85} />} />
          {g >= B.zahraWhy ? (
            <StickerChip x={600} y={1330} text="یک نفره؛ فعل قبل از اسمش" bg="#FFFFFF" rotate={-2}
              fontSize={54} scale={popAt(g, B.zahraWhy)} />
          ) : null}
        </>
      )}
      <Mascot x={540} y={1560} scale={0.6} frame={frame} emotion="happy" pose="point" look="up" />
    </AbsoluteFill>
  );
};

/* ۸. جمله: Is it cold? (هوا) + Are we students? (متمم اسمی) */
export const SceneSentC: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.sentIt + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  return (
    <AbsoluteFill>
      <Bg id="g9p4v2-sentC" top="#00A8FF" bottom="#00B8A9" frame={frame} />
      <StickerTitle text="هوا و ما!" sub="فعل اول، بقیه سر جاش" pop={pop} fontSize={104} color={SKY} />
      {g < B.sentWe ? (
        <>
          <SentenceStage g={g} wordAt={B.sentIt} word="cold" wordFa="سرد"
            swapAt={B.sentItQ - 26} qAt={B.sentItQ + 8} subject="It" verb="is" tail="cold"
            fa="هوا سرد است" faQ="آیا هوا سرد است؟"
            prop={<MeaningProp kind="cloud" x={930} y={620} frame={frame} scale={0.85} flip />} />
          {g >= B.itWeather ? (
            <StickerChip x={540} y={1330} text="برای هوا از it استفاده می‌کنیم" bg="#FFFFFF" rotate={-2}
              fontSize={54} scale={popAt(g, B.itWeather)} />
          ) : null}
        </>
      ) : (
        <SentenceStage g={g} wordAt={B.sentWe} word="students" wordFa="دانش‌آموزها"
          swapAt={B.sentWeQ - 26} qAt={B.sentWeQ + 8} subject="We" verb="are" tail="students"
          fa="ما دانش‌آموزیم" faQ="آیا ما دانش‌آموزیم؟" size={88}
          prop={<MeaningProp kind="students" x={150} y={1280} frame={frame} scale={0.85} />} />
      )}
      <Mascot x={900} y={1540} scale={0.56} frame={frame} emotion="happy" pose="point" look="left" />
    </AbsoluteFill>
  );
};

/* ۹. جمله: Are you students? + Are they upset? (کتاب) */
export const SceneSentD: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.sentYou + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  return (
    <AbsoluteFill>
      <Bg id="g9p4v2-sentD" top="#FF2E63" bottom="#7C3AED" frame={frame} />
      <StickerTitle text="شما و آن‌ها!" sub="فعل چندنفره اول" pop={pop} fontSize={104} color={CORAL} />
      {g < B.sentThey ? (
        <SentenceStage g={g} swapAt={B.sentYouQ - 26} qAt={B.sentYouQ + 8} subject="You" verb="are" tail="students"
          fa="شما دانش‌آموزید" faQ="آیا شما دانش‌آموزید؟" size={88}
          prop={<MeaningProp kind="students" x={930} y={620} frame={frame} scale={0.85} flip />} />
      ) : (
        <SentenceStage g={g} wordAt={B.sentThey} word="upset" wordFa="ناراحت"
          swapAt={B.sentTheyQ - 26} qAt={B.sentTheyQ + 8} subject="They" verb="are" tail="upset"
          fa="آن‌ها ناراحت‌اند" faQ="آیا آن‌ها ناراحت‌اند؟"
          prop={<><MeaningProp kind="rude" x={150} y={1280} frame={frame} scale={0.85} />
            <MeaningProp kind="rude" x={930} y={1280} frame={frame} scale={0.85} flip /></>} />
      )}
      <Mascot x={540} y={1540} scale={0.62} frame={frame} emotion="happy" pose="point" look="up" />
    </AbsoluteFill>
  );
};

/* ۱۰. دو اسم: Are Ali and Zahra upset? */
export const SceneSentNames: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.sentNames + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  return (
    <AbsoluteFill>
      <Bg id="g9p4v2-names" top="#00B8A9" bottom="#6C3CE9" frame={frame} />
      <StickerTitle text="دو اسم یعنی آن‌ها" sub="فعل چندنفره میاد اول" pop={pop} fontSize={100} color={TEAL} />
      <SwapArc g={g} at={B.sentNamesQ - 26} y={680} />
      <SwapCard g={g} at={B.sentNamesQ - 26} qAt={B.sentNamesQ + 8}
        subject="Ali and Zahra" verb="are" tail="upset"
        fa="علی و زهرا ناراحت‌اند" faQ="آیا علی و زهرا ناراحت‌اند؟" y={920} size={62} w={960} />
      <MeaningProp kind="girls" x={150} y={600} frame={frame} scale={0.85} />
      <MeaningProp kind="students" x={930} y={600} frame={frame} scale={0.85} flip />
      {g >= B.sentNamesQ ? (
        <StickerChip x={540} y={1220} text="دو اسم = آن‌ها" bg={YELLOW} rotate={-2}
          fontSize={60} scale={popAt(g, B.sentNamesQ + 20)} />
      ) : null}
      <Mascot x={540} y={1520} scale={0.64} frame={frame} emotion="confident" pose="celebrate" look="up" />
    </AbsoluteFill>
  );
};

/* ۱۱. دام مخفف ضمیری: She's kind -> باز کن -> Is she kind? */
export const SceneContract: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.contractIntro + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const stage = g >= B.contractFix ? 2 : g >= B.contractWrong ? 1 : 0;
  return (
    <AbsoluteFill>
      <Bg id="g9p4v2-contract" top="#FF7A00" bottom="#FF2E63" frame={frame} />
      <StickerTitle text="دام مخفف!" sub="مخفف اول سؤال نمیاد" pop={pop} fontSize={108} color="#FF7A00" />
      {stage === 0 ? (
        <FormCard x={540} y={860} w={820} size={112} rotate={-2} scale={popAt(g, B.contractIntro)}
          parts={[proJ('She'), be("'s"), comp('kind')]} fa="او مهربان است (خبری)" />
      ) : stage === 1 ? (
        <>
          <FormCard x={540} y={760} w={860} size={108} scale={popAt(g, B.contractWrong)} strike
            parts={[proJ('She'), be("'s"), comp('kind'), inkJ('?')].map((p, i, a) =>
              i === a.length - 2 ? { ...p, joinNext: true } : p)}
            fa="غلطه!" />
          {g >= B.contractWhy ? (
            <StickerChip x={540} y={1080} text="فعل چسبیده به ضمیر؛ نمی‌پره اول" bg="#FFFFFF" rotate={-2}
              fontSize={56} scale={popAt(g, B.contractWhy)} />
          ) : null}
        </>
      ) : (
        <>
          <StickerChip x={540} y={600} text="اول مخفف رو باز کن" bg={YELLOW} rotate={-2}
            fontSize={62} scale={popAt(g, B.contractFix)} />
          <SwapArc g={g} at={B.contractFixQ - 26} y={760} />
          <SwapCard g={g} at={B.contractFixQ - 26} qAt={B.contractFixQ + 8} subject="She" verb="is" tail="kind"
            fa="او مهربان است" faQ="آیا او مهربان است؟" y={1020} />
        </>
      )}
      <MeaningProp kind="heart" x={140} y={600} frame={frame} scale={0.8} />
      <Mascot x={540} y={1520} scale={0.64} frame={frame}
        emotion={stage === 1 ? 'surprised' : 'confident'} pose={stage === 1 ? 'stop' : 'point'} look="up" />
    </AbsoluteFill>
  );
};

/* ۱۲. دام‌ها: do / فعل اشتباه / ترتیب خبری */
export const SceneTraps: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.trapsStart + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const stage = g >= B.trapOrder ? 3 : g >= B.trapVerb2 ? 2 : g >= B.trapVerb ? 1 : 0;
  const wrong = (parts: Part[], fa: string, at: number) => (
    <FormCard x={540} y={740} w={900} size={100} scale={popAt(g, at)} strike parts={parts} fa={fa} />
  );
  const right = (parts: Part[], fa: string, at: number) => (
    <FormCard x={540} y={1070} w={900} size={96} scale={popAt(g, at)} ring={GREEN} parts={parts} fa={fa} />
  );
  return (
    <AbsoluteFill>
      <Bg id="g9p4v2-traps" top="#FF2E63" bottom="#6C3CE9" frame={frame} />
      <StickerTitle text="دام‌ها!" sub="این‌ها غلطن" pop={pop} fontSize={112} color={CORAL} />
      {stage === 0 ? (
        <>
          {wrong([ink('Do'), pro('she'), be('is'), { t: 'kind', c: AMBER, joinNext: true }, ink('?')],
            'غلطه! do اضافه نکن', B.trapDo)}
          <StickerChip x={540} y={1070} text="فعل خودش میاد اول" bg={YELLOW} rotate={-2}
            fontSize={60} scale={popAt(g, B.trapDo + 40)} />
        </>
      ) : stage === 1 ? (
        <>
          {wrong([be('Is'), proJ('you'), ink('?')], 'غلطه! فعل چندنفره می‌خواد', B.trapVerb)}
          {g >= B.trapVerbFix ? right([be('Are'), proJ('you'), ink('?')],
            'آیا تو هستی یا شما هستید؟', B.trapVerbFix) : null}
        </>
      ) : stage === 2 ? (
        <>
          {wrong([be('Are'), proJ('he'), ink('?')], 'غلطه! او یک نفره', B.trapVerb2)}
          {g >= B.trapVerb2Fix ? right([be('Is'), proJ('he'), ink('?')],
            'آیا او هست؟', B.trapVerb2Fix) : null}
        </>
      ) : (
        <>
          {wrong([pro('She'), be('is'), { t: 'kind', c: AMBER, joinNext: true }, ink('?')],
            'غلطه! ترتیب خبری سؤال نیست', B.trapOrder)}
          <StickerChip x={540} y={1070} text="فعل باید بیاد اول" bg={YELLOW} rotate={-2}
            fontSize={60} scale={popAt(g, B.trapOrder + 40)} />
        </>
      )}
      <Mascot x={540} y={1500} scale={0.64} frame={frame} emotion="surprised" pose="stop" look="up" />
    </AbsoluteFill>
  );
};

/* ۱۳. تمرین با مکث فکر کردن */
export const SceneExercise: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.exercise + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const answered = g >= B.exerciseAns;
  const dots = answered ? 3 : Math.max(0, Math.min(3, Math.floor((g - B.exercise - 70) / 30) + 1));
  return (
    <AbsoluteFill>
      <Bg id="g9p4v2-ex" top="#00A8FF" bottom="#FF7A00" frame={frame} />
      <StickerTitle text="تمرین سریع!" sub="بلند بگو" pop={pop} fontSize={108} color={SKY} />
      <StickerChip x={540} y={720} text="آیا آن‌ها ناراحت‌اند؟" bg="#FFFFFF" rotate={-2}
        fontSize={76} scale={popAt(g, B.exercise + 16)} />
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
      <Bg id="g9p4v2-sum" top="#6C3CE9" bottom="#FF2E63" frame={frame} />
      <StickerTitle text="یادت بمونه!" sub="جمع‌بندی" pop={pop} fontSize={112} color={VIOLET} />
      <StickerChip x={540} y={590} text="فعل + ضمیر یا اسم + بقیه + ؟" bg={YELLOW} rotate={-2}
        fontSize={60} scale={popAt(g, B.summary)} />
      {g >= B.sumForms ? (
        <>
          <FormCard x={540} y={782} w={940} size={72} scale={popAt(g, B.sumForms)}
            parts={[be('Am'), proJ('I'), ink('?')]} fa="آیا من هستم؟" />
          <FormCard x={540} y={1006} w={940} size={68} scale={popAt(g, B.sumForms + 30)}
            parts={[be('Is'), pro('he'), ink('·'), pro('she'), ink('·'), proJ('it'), ink('?')]}
            fa="آیا او / آن هست؟" />
          <FormCard x={540} y={1268} w={940} size={68} scale={popAt(g, B.sumForms + 60)}
            parts={[be('Are'), pro('we'), ink('·'), pro('you'), ink('·'), proJ('they'), ink('?')]}
            fa="آیا ما / شما / آن‌ها هستیم، هستید، هستند؟" />
        </>
      ) : null}
      {g >= B.sumContract ? (
        <StickerChip x={540} y={1506} text="مخفف رو اول باز کن، بعد فعل اول" bg="#FFFFFF" rotate={-2}
          fontSize={54} scale={popAt(g, B.sumContract)} />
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
      <Bg id="g9p4v2-cq" top="#FF7A00" bottom="#FF2E63" frame={frame} />
      <StickerTitle text="نوبت توئه!" sub="جای خالی رو کامل کن" pop={pop} fontSize={108} color="#FF7A00" />
      <div style={{
        position: 'absolute', left: 540, top: 860,
        transform: `translate(-50%,-50%) scale(${popAt(g, B.commentQ)})`, ...cardShell(940),
      }}>
        <div dir="ltr" style={{
          fontFamily: EN_FONT, fontSize: 100, fontWeight: 700, lineHeight: 1.15, whiteSpace: 'nowrap',
          display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26, direction: 'ltr',
        }}>
          <span style={{
            display: 'inline-block', width: 300, height: 96, borderRadius: 28,
            border: `9px dashed ${CORAL}`, backgroundColor: '#FFE9E6',
            transform: `scale(${pulse})`,
          }} />
          <span style={{ color: SKY }}>they</span>
          <span style={{ color: AMBER }}>upset?</span>
        </div>
        <div style={{
          fontFamily: FONT, fontSize: 58, fontWeight: 800, color: INK, direction: 'rtl', marginTop: 10,
          opacity: g >= B.commentMean ? 1 : 0,
        }}>یعنی آیا آن‌ها ناراحت‌اند؟</div>
      </div>
      {g >= B.commentMean ? (
        <StickerChip x={540} y={1180} text="جواب رو کامنت کن!" bg={YELLOW} rotate={-2} fontSize={64}
          scale={popAt(g, B.commentMean + 24)} />
      ) : null}
      <Mascot x={170} y={1540} scale={0.6} frame={frame} emotion="happy" pose="point" look="right" />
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
      <Bg id="g9p4v2-close" top="#6C3CE9" bottom="#00A8FF" frame={frame} />
      <StickerTitle text="قسمت ۵: هست و هستند" sub="برای چیزها، با a و an" pop={pop} fontSize={74} color={VIOLET} />
      <div style={{
        position: 'absolute', left: '50%', top: 700, transform: 'translate(-50%,-50%)',
        display: 'flex', gap: 24, direction: 'ltr', zIndex: 20,
      }}>
        {[
          { parts: [ink('There'), be('is')], at: B.closing + 28 },
          { parts: [ink('There'), be('are')], at: B.closing + 52 },
          { parts: [comp('a'), ink('·'), comp('an')], at: B.closing + 68 },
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
        <StickerChip x={650} y={1440} text="می‌بینمت!" bg={YELLOW} rotate={-2} fontSize={66}
          scale={popAt(g, B.goodbye)} />
      ) : null}
    </AbsoluteFill>
  );
};
