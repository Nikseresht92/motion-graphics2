import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BRIGHT_PALETTE,
  BrightBackdrop,
  Burst,
  MascotCharacter,
  StatusStamp,
  StickerChip,
  StickerTitle,
  rangeMap,
  springPreset,
} from '../../../engine';
import { G9P3_BEATS as B } from '../storyboard';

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
const nt = (): Part => ({ t: 'not', c: PURPLE });
const comp = (t: string): Part => ({ t, c: AMBER });
const ink = (t: string): Part => ({ t, c: INK });
/** فرم کامل: He is not */
const fullParts = (p: string, v: string): Part[] => [pro(p), be(v), nt()];
/** راه آشنا: He's not (ضمیر آسمانی، 's مرجانی، not بنفش) */
const famParts = (p: string, short: string): Part[] => [proJ(p), be(short), nt()];
/** راه تازه: He isn't (is و آپاستروف مرجانی، nt بنفش) */
const negParts = (p: string, v: string): Part[] => [pro(p), beJ(v), { t: 'n', c: PURPLE, joinNext: true }, beJ("'"), { t: 't', c: PURPLE }];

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

/** چیپ معنی فارسی تیره زیر کارت */
const MeaningChip: React.FC<{ x?: number; y: number; text: string; scale?: number }> =
  ({ x = 540, y, text, scale = 1 }) => (
    <div style={{
      position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${scale})`,
      fontFamily: FONT, fontSize: 56, fontWeight: 800, color: '#FFFFFF', direction: 'rtl',
      backgroundColor: 'rgba(16,35,63,0.78)', borderRadius: 999, padding: '4px 42px 12px',
      whiteSpace: 'nowrap', zIndex: 25,
    }}>{text}</div>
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

/**
 * راه آشنا داخل کارت: ضمیر و فعل می‌چسبند (حرف اول فعل کامل می‌رود، بعد آپاستروف)،
 * not بنفش سر جایش می‌ماند. قبل از at فرم کامل دیده می‌شود.
 */
const FamJoin: React.FC<{
  g: number; at: number; pronoun: string; verb: string; tail?: string;
  x?: number; y: number; size?: number; w?: number; scale?: number;
}> = ({ g, at, pronoun, verb, tail, x = 540, y, size = 96, w = 900, scale = 1 }) => {
  const del = seg(g, at + 6, at + 20);
  const apo = seg(g, at + 23, at + 32);
  const join = seg(g, at + 24, at + 38);
  const gap = (1 - join) * size * 0.32;
  return (
    <div style={{
      position: 'absolute', left: x, top: y,
      transform: `translate(-50%,-50%) scale(${scale})`, ...cardShell(w),
    }}>
      <div dir="ltr" style={{
        fontFamily: EN_FONT, fontSize: size, fontWeight: 700, lineHeight: 1.15, whiteSpace: 'nowrap',
      }}>
        <span style={{ color: SKY }}>{pronoun}</span>
        <span style={{ display: 'inline-block', width: gap }} />
        <span style={{
          display: 'inline-block', color: CORAL, opacity: 1 - del, textAlign: 'center', overflow: 'visible',
          transform: `translateY(${-del * 100}px) rotate(${-del * 24}deg)`,
          width: `${(1 - del) * size * 0.6}px`,
        }}>{verb[0]}</span>
        <span style={{
          display: 'inline-block', color: CORAL, opacity: apo, textAlign: 'center', overflow: 'visible',
          transform: `translateY(${(1 - apo) * -60}px)`,
          width: apo > 0 ? `${size * 0.28}px` : 0,
        }}>'</span>
        <span style={{ color: CORAL }}>{verb.slice(1)}</span>
        <span style={{ color: PURPLE }}> not</span>
        {tail ? <span style={{ color: AMBER }}> {tail}</span> : null}
      </div>
    </div>
  );
};

/**
 * راه تازه داخل کارت: فعل و not نزدیک می‌شوند ولی جدا می‌مانند؛
 * حرف o کامل می‌رود و فقط بعد از رفتنش آپاستروف می‌نشیند (هرگز is'nt یا isnot دیده نمی‌شود).
 */
const NegJoin: React.FC<{
  g: number; joinAt: number; oAt: number; pronoun: string; verb: string; tail?: string;
  x?: number; y: number; size?: number; w?: number; scale?: number; ring?: string;
}> = ({ g, joinAt, oAt, pronoun, verb, tail, x = 540, y, size = 96, w = 900, scale = 1, ring }) => {
  const approach = seg(g, joinAt, oAt);
  const oDel = seg(g, oAt, oAt + 16);
  const apo = seg(g, oAt + 14, oAt + 23);
  const close = seg(g, oAt + 18, oAt + 30);
  const gap = size * (0.32 - approach * 0.18 - close * 0.14);
  return (
    <div style={{
      position: 'absolute', left: x, top: y,
      transform: `translate(-50%,-50%) scale(${scale})`, ...cardShell(w),
      border: `10px solid ${ring ?? INK}`,
      boxShadow: ring ? `0 0 0 8px ${ring}, 14px 14px 0 rgba(16,35,63,0.55)` : '14px 14px 0 rgba(16,35,63,0.55)',
    }}>
      <div dir="ltr" style={{
        fontFamily: EN_FONT, fontSize: size, fontWeight: 700, lineHeight: 1.15, whiteSpace: 'nowrap',
      }}>
        <span style={{ color: SKY }}>{pronoun}</span>
        <span> </span>
        <span style={{ color: CORAL }}>{verb}</span>
        <span style={{ display: 'inline-block', width: Math.max(0, gap) }} />
        <span style={{ color: PURPLE }}>n</span>
        <span style={{
          display: 'inline-block', color: PURPLE, opacity: 1 - oDel, textAlign: 'center', overflow: 'visible',
          transform: `translateY(${-oDel * 110}px) rotate(${oDel * 26}deg) scale(${1 - oDel * 0.4})`,
          width: `${(1 - oDel) * size * 0.58}px`,
        }}>o</span>
        <span style={{
          display: 'inline-block', color: CORAL, opacity: apo, textAlign: 'center', overflow: 'visible',
          transform: `translateY(${(1 - apo) * -70}px) scale(${0.6 + apo * 0.55})`,
          width: apo > 0 ? `${size * 0.28}px` : 0,
        }}>'</span>
        <span style={{ color: PURPLE }}>t</span>
        {tail ? <span style={{ color: AMBER }}> {tail}</span> : null}
      </div>
    </div>
  );
};

/** فلش شاخه‌ای از فرم کامل به دو کارت راه */
const BranchArrows: React.FC<{ g: number; leftAt: number; rightAt: number; y1?: number; y2?: number }> =
  ({ g, leftAt, rightAt, y1 = 730, y2 = 880 }) => (
    <Svg>
      <path d={`M 470 ${y1} C 400 ${y1 + 70}, 340 ${y2 - 60}, 315 ${y2}`} fill="none"
        stroke="#FFFFFF" strokeWidth={13} strokeLinecap="round" opacity={seg(g, leftAt, leftAt + 12)} />
      <path d={`M 610 ${y1} C 680 ${y1 + 70}, 740 ${y2 - 60}, 765 ${y2}`} fill="none"
        stroke="#FFFFFF" strokeWidth={13} strokeLinecap="round" opacity={seg(g, rightAt, rightAt + 12)} />
    </Svg>
  );

/** ردیف دو فرم هم‌معنی: She's not = She isn't */
const PairRow: React.FC<{
  g: number; at: number; y: number; pronoun: string; short: string; verb: string;
}> = ({ g, at, y, pronoun, short, verb }) => (
  <FormCard x={540} y={y} w={940} size={pronoun.length > 3 ? 62 : pronoun.length > 2 ? 72 : 80} scale={popAt(g, at)}
    parts={[...famParts(pronoun, short), ink('='), ...negParts(pronoun, verb)]} />
);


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
export const SceneHook: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.hook + frame;
  const pop = Math.min(1, 0.9 + springPreset(frame, fps, 0, 'pop') * 0.1);
  return (
    <AbsoluteFill>
      <Bg id="g9p3-hook" top="#6C3CE9" bottom="#FF2E63" frame={frame} />
      <Svg><Burst x={500} y={850} r={560} fill={YELLOW} rotate={frame * 0.25} opacity={0.4} /></Svg>
      <div style={{ position: 'absolute', inset: 0, transform: 'translateY(60px)' }}>
        <StickerTitle text="چطور بگیم نیست؟" pop={pop} fontSize={118} color={PURPLE} />
      </div>
      <FormCard x={540} y={800} w={760} size={118} rotate={-2} scale={popAt(g, 0)}
        parts={[proJ('She'), be("'s"), comp('kind')]} fa="او مهربان است" />
      {g >= B.question ? (
        <StickerChip x={540} y={1090} text="او مهربان نیست؟" bg="#FFFFFF" rotate={-2}
          fontSize={72} scale={popAt(g, B.question)} />
      ) : null}
      {g >= B.title ? (
        <StickerChip x={540} y={1270} text="قسمت ۳: منفی کردن!" bg={YELLOW} rotate={2}
          fontSize={72} scale={popAt(g, B.title)} />
      ) : null}
      <MeaningProp kind="heart" x={138} y={585} frame={frame} scale={popAt(g, 0)} />
      <MeaningProp kind="heart" x={942} y={585} frame={frame} scale={popAt(g, 6) * 0.8} flip />
      <Mascot x={540} y={1540} scale={0.78} frame={frame}
        emotion={g >= B.title ? 'happy' : 'confused'} pose={g >= B.title ? 'celebrate' : 'shrug'} look="up" />
    </AbsoluteFill>
  );
};

/* ۲. نقشه سریع + برنامه */
export const SceneRecap: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.recap + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const rows: { parts: Part[]; fa: string; at: number }[] = [
    { parts: [pro('I'), ink('→'), be('am')], fa: 'من', at: B.recap },
    { parts: [pro('he'), ink('·'), pro('she'), ink('·'), pro('it'), ink('→'), be('is')], fa: 'او، او، آن', at: B.recap + 66 },
    { parts: [pro('we'), ink('·'), pro('you'), ink('·'), pro('they'), ink('→'), be('are')], fa: 'ما، شما، آن‌ها', at: B.recap + 132 },
  ];
  return (
    <AbsoluteFill>
      <Bg id="g9p3-recap" top="#00A8FF" bottom="#6C3CE9" frame={frame} />
      <StickerTitle text="یادته؟" sub="هر ضمیر، فعل خودش" pop={pop} fontSize={112} color={SKY} />
      {g < B.plan ? rows.map((r, i) => (
        <FormCard key={i} x={540} y={680 + i * 225} w={920} size={84} fa={r.fa}
          parts={r.parts} scale={popAt(g, r.at)} rotate={i % 2 === 0 ? -1.5 : 1.5} />
      )) : (
        <>
          <StickerChip x={540} y={660} text="امروز دو مرحله داریم" bg="#FFFFFF" rotate={-2}
            fontSize={60} scale={popAt(g, B.plan)} />
          <WordCard x={770} y={940} w={420} en="1" fa="اول فرم‌ها" bg={YELLOW} enSize={110} faSize={62}
            rotate={-3} scale={popAt(g, B.plan + 15)} />
          <WordCard x={310} y={940} w={420} en="2" fa="بعد جمله‌ها" bg="#FFFFFF" enSize={110} faSize={62}
            rotate={3} scale={popAt(g, B.plan + 86)} />
          <MeaningChip y={1240} text="بدون جمله‌ی طولانی شروع می‌کنیم" scale={popAt(g, B.plan + 46)} />
        </>
      )}
      <Mascot x={150} y={1500} scale={0.58} frame={frame} emotion="happy" pose="point" look="right" />
    </AbsoluteFill>
  );
};

/* ۳. کلمه کلیدی not و جایش */
export const SceneNotKey: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.notKey + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  return (
    <AbsoluteFill>
      <Bg id="g9p3-not" top="#7C3AED" bottom="#FF2E63" frame={frame} />
      <Svg><Burst x={540} y={760} r={500} fill={YELLOW} rotate={frame * 0.2} opacity={0.35} /></Svg>
      <StickerTitle text="کلمه‌ی کلیدی!" sub="جمله رو منفی می‌کند" pop={pop} fontSize={112} color={PURPLE} />
      <WordCard x={540} y={740} w={500} en="not" fa="منفی می‌کند" bg="#FFFFFF" color={PURPLE}
        enSize={150} faSize={60} rotate={-2} scale={popAt(g, B.notKey)} />
      {g >= B.notKey + 123 ? (
        <>
          <StickerChip x={770} y={1030} text="است" bg="#FFFFFF" rotate={-3} fontSize={66}
            scale={popAt(g, B.notKey + 123)} />
          <div style={{
            position: 'absolute', left: 540, top: 1030, transform: 'translate(-50%,-50%)',
            fontFamily: EN_FONT, fontSize: 90, fontWeight: 700, color: '#FFFFFF', zIndex: 25,
          }}>←</div>
          <StickerChip x={310} y={1030} text="نیست" bg={PURPLE} color="#FFFFFF" rotate={3} fontSize={66}
            scale={popAt(g, B.notKey + 145)} />
        </>
      ) : null}
      {g >= B.notPlace ? (
        <>
          <FormCard x={540} y={1190} w={920} size={84} scale={popAt(g, B.notPlace)}
            parts={[be('am'), ink('/'), be('is'), ink('/'), be('are'), ink('+'), nt()]} />
          <StickerChip x={540} y={1345} text="جاش همیشه بعد از فعله!" bg={YELLOW} rotate={-2}
            fontSize={54} scale={popAt(g, B.notPlace + 30)} />
        </>
      ) : null}
      <Mascot x={160} y={1520} scale={0.58} frame={frame} emotion="confident" pose="point" look="right" />
    </AbsoluteFill>
  );
};

/* ۴. نمایش: She is kind → She is not kind */
export const SceneDemo: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.demo + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const drop = seg(g, B.demoNot + 8, B.demoNot + 26);
  const neg = g >= B.demoNeg;
  return (
    <AbsoluteFill>
      <Bg id="g9p3-demo" top="#00B8A9" bottom="#0077C8" frame={frame} />
      <StickerTitle text="ببین!" sub="اول فعل، بعد کلمه‌ی منفی" pop={pop} fontSize={112} color={TEAL} />
      <div style={{
        position: 'absolute', left: 540, top: 860,
        transform: `translate(-50%,-50%) scale(${popAt(g, B.demo + 18)})`, ...cardShell(920),
      }}>
        <div dir="ltr" style={{
          fontFamily: EN_FONT, fontSize: 104, fontWeight: 700, lineHeight: 1.15, whiteSpace: 'nowrap',
        }}>
          <span style={{ color: SKY }}>She</span>
          <span style={{ color: CORAL }}> is</span>
          <span style={{
            display: 'inline-block', color: PURPLE, opacity: drop, overflow: 'visible',
            transform: `translateY(${(1 - drop) * -120}px) scale(${0.6 + drop * 0.5})`,
            width: drop > 0 ? `${drop * 4.2}ch` : 0,
          }}> not</span>
          <span style={{ color: AMBER }}> kind</span>
        </div>
        <div style={{ fontFamily: FONT, fontSize: 58, fontWeight: 800, color: INK, direction: 'rtl', marginTop: 8 }}>
          {neg ? 'او مهربان نیست' : 'او مهربان است'}
        </div>
      </div>
      {g >= B.demoRule ? (
        <StickerChip x={540} y={1170} text="همین! اول فعل، بعد کلمه‌ی منفی" bg={YELLOW} rotate={-2}
          fontSize={58} scale={popAt(g, B.demoRule)} />
      ) : null}
      <MeaningProp kind="heart" x={138} y={600} frame={frame} scale={popAt(g, B.demo)} />
      <MeaningProp kind="heart" x={942} y={600} frame={frame} scale={popAt(g, B.demo + 6) * 0.8} flip />
      <Mascot x={540} y={1500} scale={0.72} frame={frame}
        emotion={neg ? 'happy' : 'thinking'} pose={neg ? 'celebrate' : 'point'} look="up" />
    </AbsoluteFill>
  );
};

/** کارت شماتیک راه: بلوک‌های رنگی نقش‌ها + توضیح فارسی */
const WayCard: React.FC<{
  x: number; label: string; scale: number; blocks: { t: string; bg: string; color: string }[];
  caption: string; showBlocks: boolean; rotate: number;
}> = ({ x, label, scale, blocks, caption, showBlocks, rotate }) => (
  <div style={{
    position: 'absolute', left: x, top: 920, width: 450, minHeight: 400, boxSizing: 'border-box',
    transform: `translate(-50%,-50%) rotate(${rotate}deg) scale(${scale})`,
    backgroundColor: '#FFFFFF', border: `10px solid ${INK}`, borderRadius: 46,
    boxShadow: '14px 14px 0 rgba(16,35,63,0.55)', padding: '26px 18px', textAlign: 'center', zIndex: 20,
  }}>
    <div style={{ fontFamily: FONT, fontSize: 64, fontWeight: 900, color: INK, direction: 'rtl' }}>{label}</div>
    {showBlocks ? (
      <>
        {/* فرمول همیشه چپ‌به‌راست: هر توکن بلوک جدا، تا برچسب فارسی هم ترتیب انگلیسی را نگه دارد */}
        <div dir="ltr" style={{
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          gap: blocks.length > 3 ? 7 : 12, marginTop: 26, direction: 'ltr',
        }}>
          {blocks.map((b, i) => (
            <div key={i} dir={/[\u0600-\u06FF]/.test(b.t) ? 'rtl' : 'ltr'} style={{
              backgroundColor: b.bg, color: b.color, border: `7px solid ${INK}`, borderRadius: 30,
              padding: blocks.length > 3 ? '6px 13px 11px' : '8px 22px 14px',
              fontSize: blocks.length > 3 ? 42 : 54, fontWeight: 700, whiteSpace: 'nowrap',
              fontFamily: /[\u0600-\u06FF]/.test(b.t) ? FONT : EN_FONT,
            }}>{b.t}</div>
          ))}
        </div>
        <div style={{
          fontFamily: FONT, fontSize: 48, fontWeight: 800, color: INK, direction: 'rtl',
          marginTop: 24, lineHeight: 1.45,
        }}>{caption}</div>
      </>
    ) : (
      <div style={{ fontFamily: EN_FONT, fontSize: 130, fontWeight: 700, color: INK, marginTop: 30 }}>?</div>
    )}
  </div>
);

/* ۵. دو راه درست */
export const SceneTwoWays: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.twoWays + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  return (
    <AbsoluteFill>
      <Bg id="g9p3-ways" top="#FF7A00" bottom="#FF2E63" frame={frame} />
      <StickerTitle text="دو راه درست!" sub="هر دو توی کتاب و امتحان" pop={pop} fontSize={112} color="#FF7A00" />
      <WayCard x={770} label="راه آشنا" rotate={-2} scale={popAt(g, B.twoWays)}
        showBlocks={g >= B.way1 + 72} caption="ضمیر و فعل مخفف می‌شن، کلمه‌ی منفی سر جاش می‌مونه"
        blocks={[
          { t: 'ضمیر', bg: SKY, color: '#FFFFFF' },
          { t: '+', bg: '#FFFFFF', color: INK },
          { t: 'فعل', bg: CORAL, color: '#FFFFFF' },
          { t: 'not', bg: '#FFFFFF', color: PURPLE },
        ]} />
      <WayCard x={310} label="راه تازه" rotate={2} scale={popAt(g, B.twoWays + 12)}
        showBlocks={g >= B.way2 + 34} caption="خود فعل و کلمه‌ی منفی به هم می‌چسبن"
        blocks={[
          { t: 'فعل', bg: CORAL, color: '#FFFFFF' },
          { t: '+', bg: '#FFFFFF', color: INK },
          { t: 'not', bg: PURPLE, color: '#FFFFFF' },
        ]} />
      {g >= B.bothLearn ? (
        <StickerChip x={540} y={1290} text="هر دو رو کامل یاد می‌گیریم!" bg={YELLOW} rotate={-2}
          fontSize={60} scale={popAt(g, B.bothLearn)} />
      ) : null}
      <Mascot x={540} y={1540} scale={0.66} frame={frame} emotion="happy" pose="point" look="up" />
    </AbsoluteFill>
  );
};

/* ۶. مرحله ۱: I */
export const SceneP1I: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.p1I + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const apart = seg(g, B.iOnly + 20, B.iOnly + 55);
  return (
    <AbsoluteFill>
      <Bg id="g9p3-p1i" top="#FF2E63" bottom="#6C3CE9" frame={frame} />
      <StickerTitle text="گروه I" sub="مرحله ۱: فقط فرم" pop={pop} fontSize={112} color={CORAL} />
      <FormCard x={540} y={640} w={720} size={104} parts={fullParts('I', 'am')}
        scale={popAt(g, B.iFull)} rotate={-1.5} />
      {g >= B.iFull ? <MeaningChip y={800} text="من نیستم" scale={popAt(g, B.iFull)} /> : null}
      <BranchArrows g={g} leftAt={B.iOnly} rightAt={B.iFam} y1={790} y2={920} />
      {g >= B.iFam ? (
        <>
          <StickerChip x={770} y={905} text="راه آشنا" bg={YELLOW} rotate={-2} fontSize={52}
            scale={popAt(g, B.iFam)} />
          <FamJoin g={g} at={B.iFam + 24} pronoun="I" verb="am" x={770} y={1060} size={92} w={450}
            scale={popAt(g, B.iFam)} />
        </>
      ) : null}
      {g >= B.iOnly ? (
        <>
          <StickerChip x={310} y={905} text="راه تازه؟" bg="#FFFFFF" rotate={2} fontSize={52}
            scale={popAt(g, B.iOnly)} />
          <div style={{
            position: 'absolute', left: 310, top: 1060,
            transform: `translate(-50%,-50%) scale(${popAt(g, B.iOnly)})`, ...cardShell(450),
          }}>
            <div dir="ltr" style={{
              display: 'flex', justifyContent: 'center', alignItems: 'center',
              gap: 18 + apart * 70, direction: 'ltr',
            }}>
              <span style={{ fontFamily: EN_FONT, fontSize: 92, fontWeight: 700, color: CORAL }}>am</span>
              <span style={{ fontFamily: EN_FONT, fontSize: 92, fontWeight: 700, color: PURPLE }}>not</span>
            </div>
            <div style={{ fontFamily: FONT, fontSize: 50, fontWeight: 800, color: INK, direction: 'rtl', marginTop: 6 }}>
              به هم نمی‌چسبن!
            </div>
          </div>
          <StickerChip x={540} y={1330} text="برای من فقط همین یک فرم!" bg={YELLOW} rotate={-2}
            fontSize={58} scale={popAt(g, B.iOnly + 40)} />
        </>
      ) : null}
      <Mascot x={150} y={1520} scale={0.56} frame={frame} emotion="happy" pose="point" look="right" />
    </AbsoluteFill>
  );
};

/* ۷. مرحله ۱: گروه is، شاخه‌ای */
export const SceneP1Is: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.p1Is + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const rowsPhase = g >= B.sheIt;
  return (
    <AbsoluteFill>
      <Bg id="g9p3-p1is" top="#00B8A9" bottom="#0077C8" frame={frame} />
      <StickerTitle text="گروه is" sub="مرحله ۱: فقط فرم" pop={pop} fontSize={112} color={TEAL} />
      {!rowsPhase ? (
        <>
          <FormCard x={540} y={640} w={720} size={104} parts={fullParts('He', 'is')}
            scale={popAt(g, B.heFull)} rotate={-1.5} />
          {g >= B.heFull ? <MeaningChip y={800} text="او نیست" scale={popAt(g, B.heFull)} /> : null}
          <BranchArrows g={g} leftAt={B.heNew} rightAt={B.heFam} y1={790} y2={920} />
          {g >= B.heFam ? (
            <>
              <StickerChip x={770} y={905} text="راه آشنا" bg={YELLOW} rotate={-2} fontSize={52}
                scale={popAt(g, B.heFam)} />
              <FamJoin g={g} at={B.heFam + 27} pronoun="He" verb="is" x={770} y={1060} size={88} w={450}
                scale={popAt(g, B.heFam)} />
            </>
          ) : null}
          {g >= B.heNew ? (
            <>
              <StickerChip x={310} y={905} text="راه تازه" bg={PURPLE} color="#FFFFFF" rotate={2} fontSize={52}
                scale={popAt(g, B.heNew)} />
              <NegJoin g={g} joinAt={B.isntBuild} oAt={B.oGone} pronoun="He" verb="is"
                x={310} y={1060} size={88} w={450} scale={popAt(g, B.heNew)}
                ring={g >= B.isntDone ? PURPLE : undefined} />
            </>
          ) : null}
          {g >= B.isntDone ? (
            <StickerChip x={540} y={1300} text="فرم تازه ساخته شد!" bg={YELLOW} rotate={-2}
              fontSize={58} scale={popAt(g, B.isntDone)} />
          ) : null}
        </>
      ) : (
        <>
          <PairRow g={g} at={B.sheIt} y={680} pronoun="He" short="'s" verb="is" />
          <PairRow g={g} at={B.sheForms} y={905} pronoun="She" short="'s" verb="is" />
          <PairRow g={g} at={B.itForms} y={1130} pronoun="It" short="'s" verb="is" />
          {g >= B.itForms + 48 ? (
            <StickerChip x={540} y={1330} text="هر دو درستن!" bg={YELLOW} rotate={-2}
              fontSize={58} scale={popAt(g, B.itForms + 48)} />
          ) : null}
        </>
      )}
      <Mascot x={150} y={1520} scale={0.56} frame={frame} emotion="happy" pose="point" look="right" />
    </AbsoluteFill>
  );
};

/* ۸. مرحله ۱: گروه are، شاخه‌ای */
export const SceneP1Are: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.p1Are + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const rowsPhase = g >= B.weYou;
  return (
    <AbsoluteFill>
      <Bg id="g9p3-p1are" top="#0077C8" bottom="#6C3CE9" frame={frame} />
      <StickerTitle text="گروه are" sub="مرحله ۱: فقط فرم" pop={pop} fontSize={112} color={SKY} />
      {!rowsPhase ? (
        <>
          <FormCard x={540} y={640} w={780} size={104} parts={fullParts('They', 'are')}
            scale={popAt(g, B.theyFull)} rotate={-1.5} />
          {g >= B.theyFull ? <MeaningChip y={800} text="آن‌ها نیستند" scale={popAt(g, B.theyFull)} /> : null}
          <BranchArrows g={g} leftAt={B.theyNew} rightAt={B.theyFam} y1={790} y2={920} />
          {g >= B.theyFam ? (
            <>
              <StickerChip x={770} y={905} text="راه آشنا" bg={YELLOW} rotate={-2} fontSize={52}
                scale={popAt(g, B.theyFam)} />
              <FamJoin g={g} at={B.theyFam + 32} pronoun="They" verb="are" x={770} y={1060} size={62} w={450}
                scale={popAt(g, B.theyFam)} />
            </>
          ) : null}
          {g >= B.theyNew ? (
            <>
              <StickerChip x={310} y={905} text="راه تازه" bg={PURPLE} color="#FFFFFF" rotate={2} fontSize={52}
                scale={popAt(g, B.theyNew)} />
              <NegJoin g={g} joinAt={B.arentBuild} oAt={B.arentBuild + 26} pronoun="They" verb="are"
                x={310} y={1060} size={62} w={450} scale={popAt(g, B.theyNew)}
                ring={g >= B.arentBuild + 62 ? PURPLE : undefined} />
            </>
          ) : null}
        </>
      ) : (
        <>
          <PairRow g={g} at={B.weYou} y={660} pronoun="They" short="'re" verb="are" />
          <PairRow g={g} at={B.weForms} y={875} pronoun="We" short="'re" verb="are" />
          <PairRow g={g} at={B.youForms} y={1090} pronoun="You" short="'re" verb="are" />
          {g >= B.youNote ? (
            <div style={{
              position: 'absolute', left: 540, top: 1310,
              transform: `translate(-50%,-50%) scale(${popAt(g, B.youNote)})`,
              backgroundColor: YELLOW, border: `8px solid ${INK}`, borderRadius: 999,
              padding: '10px 44px 16px', zIndex: 25, whiteSpace: 'nowrap', direction: 'ltr', display: 'flex', alignItems: 'center', gap: 14,
              boxShadow: '10px 10px 0 rgba(16,35,63,0.45)',
            }}>
              <span dir="ltr" style={{ fontFamily: EN_FONT, fontSize: 60, fontWeight: 700, color: SKY }}>you</span>
              <span style={{ fontFamily: FONT, fontSize: 54, fontWeight: 900, color: INK, direction: 'rtl' }}>
                {' = تو / شما، هر دو با '}
              </span>
              <span dir="ltr" style={{ fontFamily: EN_FONT, fontSize: 60, fontWeight: 700, color: CORAL }}>are</span>
            </div>
          ) : null}
        </>
      )}
      <Mascot x={150} y={1520} scale={0.56} frame={frame} emotion="happy" pose="point" look="right" />
    </AbsoluteFill>
  );
};

/* ۹. سلسله‌مراتب دو راه */
export const SceneHierarchy: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.hierarchy + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const mainOn = g >= B.mainWay;
  const famOn = g >= B.famAlso;
  return (
    <AbsoluteFill>
      <Bg id="g9p3-hier" top="#6C3CE9" bottom="#00A8FF" frame={frame} />
      <StickerTitle text="هر دو راه درسته!" sub="هر دو رو باید بلد باشی" pop={pop} fontSize={104} color={VIOLET} />
      <FormCard x={310} y={760} w={440} size={104} scale={popAt(g, B.mainWay + 32)} rotate={-2}
        ring={mainOn ? PURPLE : undefined}
        parts={[beJ('is'), { t: 'n', c: PURPLE, joinNext: true }, beJ("'"), { t: 't', c: PURPLE }]} />
      <FormCard x={770} y={760} w={440} size={96} scale={popAt(g, B.mainWay + 52)} rotate={2}
        ring={mainOn ? PURPLE : undefined}
        parts={[beJ('are'), { t: 'n', c: PURPLE, joinNext: true }, beJ("'"), { t: 't', c: PURPLE }]} />
      {mainOn ? (
        <StickerChip x={540} y={960} text="راه اصلی ساختن جمله" bg={PURPLE} color="#FFFFFF" rotate={-2}
          fontSize={58} scale={popAt(g, B.mainWay)} />
      ) : null}
      <FormCard x={310} y={1170} w={440} size={80} scale={popAt(g, B.famAlso + 7)} rotate={2}
        dim={!famOn} ring={famOn ? YELLOW : undefined} parts={famParts('He', "'s")} />
      <FormCard x={770} y={1170} w={440} size={66} scale={popAt(g, B.famAlso + 31)} rotate={-2}
        dim={!famOn} ring={famOn ? YELLOW : undefined} parts={famParts('They', "'re")} />
      {famOn ? (
        <StickerChip x={540} y={1360} text="راه آشنا هم درسته و هم‌معنیه" bg={YELLOW} rotate={-2}
          fontSize={54} scale={popAt(g, B.famAlso)} />
      ) : null}
      <Mascot x={540} y={1560} scale={0.6} frame={frame} emotion="confident" pose="point" look="up" />
    </AbsoluteFill>
  );
};

/** جمله‌ای که هر دو راه داخل خودش ساخته می‌شود (He/They): آشنا بالا، تازه پایین، مساوی وسط */
const BothWaysSentence: React.FC<{
  g: number; fullAt: number; famAt: number; newAt: number; pronoun: string; verb: string;
  tail: string; meaning: string; meaningAt: number;
}> = ({ g, fullAt, famAt, newAt, pronoun, verb, tail, meaning, meaningAt }) => {
  const split = seg(g, newAt, newAt + 16);
  const famY = 900 - split * 170;
  return (
    <>
      <FamJoin g={g} at={famAt + 28} pronoun={pronoun} verb={verb} tail={tail}
        y={famY} size={88} w={920} scale={popAt(g, fullAt)} />
      {g >= famAt ? (
        <StickerChip x={880} y={famY - 130} text="آشنا" bg={YELLOW} rotate={-3} fontSize={48}
          scale={popAt(g, famAt)} />
      ) : null}
      {g >= newAt ? (
        <>
          <div style={{
            position: 'absolute', left: 540, top: 915, transform: 'translate(-50%,-50%)',
            fontFamily: EN_FONT, fontSize: 84, fontWeight: 700, color: '#FFFFFF', zIndex: 25,
            textShadow: '0 6px 0 rgba(16,35,63,0.6)', opacity: split,
          }}>=</div>
          <StickerChip x={880} y={980} text="تازه" bg={PURPLE} color="#FFFFFF" rotate={3} fontSize={48}
            scale={popAt(g, newAt)} />
          <NegJoin g={g} joinAt={newAt + 22} oAt={newAt + 34} pronoun={pronoun} verb={verb} tail={tail}
            y={1110} size={88} w={920} scale={popAt(g, newAt)} />
        </>
      ) : null}
      {g >= meaningAt ? <MeaningChip y={1330} text={meaning} scale={popAt(g, meaningAt)} /> : null}
    </>
  );
};

/* ۱۰. جمله‌ها: talkative و shy */
export const SceneSentA: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.sent + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const shyPhase = g >= B.shyVocab;
  return (
    <AbsoluteFill>
      <Bg id="g9p3-sentA" top="#00B8A9" bottom="#0077C8" frame={frame} />
      <StickerTitle text="حالا توی جمله!" sub="مرحله ۲: جمله‌ها" pop={pop} fontSize={104} color={TEAL} />
      {!shyPhase ? (
        <>
          {g >= B.talkVocab ? (
            <WordCard x={540} y={660} w={560} en="talkative" fa="پرحرف" bg={YELLOW}
              enSize={84} faSize={58} rotate={-2} scale={popAt(g, B.talkVocab)} />
          ) : (
            <StickerChip x={540} y={660} text="منفی‌ها توی جمله!" bg="#FFFFFF" rotate={-2}
              fontSize={64} scale={popAt(g, B.sent)} />
          )}
          {g >= B.talkSent ? (
            <>
              <FamJoin g={g} at={B.talkSent + 47} pronoun="I" verb="am" tail="talkative"
                y={990} size={84} w={920} scale={popAt(g, B.talkSent)} />
              <MeaningChip y={1210} text="من پرحرف نیستم" scale={popAt(g, B.talkSent + 72)} />
            </>
          ) : null}
        </>
      ) : (
        <>
          {g < B.shyNew ? (
            <WordCard x={540} y={640} w={440} en="shy" fa="خجالتی" bg={YELLOW}
              enSize={88} faSize={56} rotate={-2} scale={popAt(g, B.shyVocab)} />
          ) : null}
          {g >= B.shyFull ? (
            <BothWaysSentence g={g} fullAt={B.shyFull} famAt={B.shyFam} newAt={B.shyNew}
              pronoun="He" verb="is" tail="shy" meaning="هر دو یعنی او خجالتی نیست" meaningAt={B.shyBoth} />
          ) : null}
        </>
      )}
      {!shyPhase && g >= B.talkVocab ? (<>
        <MeaningProp kind="chat" x={128} y={640} frame={frame} scale={popAt(g, B.talkVocab)} />
        <MeaningProp kind="chat" x={952} y={640} frame={frame} scale={popAt(g, B.talkVocab + 6) * 0.85} flip />
      </>) : null}
      {shyPhase ? (<>
        <MeaningProp kind="shy" x={145} y={535} frame={frame} scale={popAt(g, B.shyVocab)} />
        <MeaningProp kind="shy" x={935} y={535} frame={frame} scale={popAt(g, B.shyVocab + 6) * 0.85} flip />
      </>) : null}
      <Mascot x={150} y={1520} scale={0.56} frame={frame} emotion="happy" pose="point" look="right" />
    </AbsoluteFill>
  );
};

/* ۱۱. جمله‌ها: Ali تا students */
type SentItem = {
  at: number; parts: Part[]; fa: string; note?: string; noteAt?: number; size?: number; weather?: boolean;
  prop: 'shy' | 'heart' | 'cloud' | 'flag' | 'students';
};
const SENT_B: SentItem[] = [
  {
    at: B.ali + 37, prop: 'shy', fa: 'علی خجالتی نیست', note: 'یک نفره!', noteAt: B.aliWhy,
    parts: [pro('Ali'), beJ('is'), { t: 'n', c: PURPLE, joinNext: true }, beJ("'"), { t: 't', c: PURPLE }, comp('shy')],
  },
  {
    at: B.sheKind, prop: 'heart', fa: 'او مهربان نیست', note: 'همون جمله‌ی اول ریل!', noteAt: B.sheKindNote,
    parts: [...negParts('She', 'is'), comp('kind')],
  },
  {
    at: B.itCold, prop: 'cloud', fa: 'هوا سرد نیست', note: 'اینجا یعنی هوا', noteAt: B.itWeather, weather: true,
    parts: [...negParts('It', 'is'), comp('cold')],
  },
  {
    at: B.weIran, prop: 'flag', fa: 'ما ایرانی نیستیم',
    parts: [...negParts('We', 'are'), comp('Iranian')],
  },
  {
    at: B.youStud, prop: 'students', fa: 'شما دانش‌آموز نیستید', note: 'جمعه، پس یعنی شما', noteAt: B.youStudWhy, size: 84,
    parts: [...negParts('You', 'are'), comp('students')],
  },
];
export const SceneSentB: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.ali + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  let idx = 0;
  SENT_B.forEach((it, i) => { if (g >= it.at) idx = i; });
  const item = SENT_B[idx];
  return (
    <AbsoluteFill>
      <Bg id="g9p3-sentB" top="#0077C8" bottom="#6C3CE9" frame={frame} />
      <StickerTitle text="حالا توی جمله!" sub="مرحله ۲: جمله‌ها" pop={pop} fontSize={104} color={SKY} />
      {g < item.at ? (
        <StickerChip x={540} y={880} text="با اسم هم همین‌طوره" bg="#FFFFFF" rotate={-2} fontSize={64}
          scale={popAt(g, B.ali)} />
      ) : null}
      <FormCard key={item.fa} x={540} y={880} w={920} size={item.size ?? 96} fa={item.fa}
        parts={item.parts} scale={popAt(g, item.at)} rotate={idx % 2 === 0 ? -1.5 : 1.5} />
      {g >= item.at ? (<>
        <MeaningProp kind={item.prop} x={148} y={600} frame={frame} scale={popAt(g, item.at)} />
        <MeaningProp kind={item.prop} x={932} y={600} frame={frame} scale={popAt(g, item.at + 6) * 0.85} flip />
      </>) : null}
      {item.note && item.noteAt !== undefined && g >= item.noteAt ? (
        <StickerChip x={540} y={1160} text={item.note} bg={YELLOW} rotate={-2} fontSize={58}
          scale={popAt(g, item.noteAt)} />
      ) : null}
      <Mascot x={540} y={1500} scale={0.7} frame={frame} emotion="happy"
        pose={idx === 1 ? 'celebrate' : 'point'} look="up" />
    </AbsoluteFill>
  );
};

/* ۱۲. جمله‌ها: rude و دو اسم */
export const SceneSentC: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.rudeVocab + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const namesPhase = g >= B.twoNames;
  return (
    <AbsoluteFill>
      <Bg id="g9p3-sentC" top="#FF7A00" bottom="#FF2E63" frame={frame} />
      <StickerTitle text="حالا توی جمله!" sub="مرحله ۲: جمله‌ها" pop={pop} fontSize={104} color="#FF7A00" />
      {!namesPhase ? (
        <>
          {g < B.rudeNew ? (
            <WordCard x={540} y={640} w={440} en="rude" fa="بی‌ادب" bg={YELLOW}
              enSize={88} faSize={56} rotate={-2} scale={popAt(g, B.rudeVocab)} />
          ) : null}
          {g >= B.rudeFull ? (
            <BothWaysSentence g={g} fullAt={B.rudeFull} famAt={B.rudeFam} newAt={B.rudeNew}
              pronoun="They" verb="are" tail="rude" meaning="آن‌ها بی‌ادب نیستند"
              meaningAt={B.rudeNew + 40} />
          ) : null}
        </>
      ) : (
        <>
          <StickerChip x={540} y={660} text="دو اسم کنار هم یعنی آن‌ها" bg="#FFFFFF" rotate={-2}
            fontSize={60} scale={popAt(g, B.twoNames)} />
          {g >= B.zahra ? (
            <FormCard x={540} y={950} w={950} size={60} fa="زهرا و نادیا بی‌ادب نیستند"
              scale={popAt(g, B.zahra)} rotate={-1.5}
              parts={[
                pro('Zahra'), ink('and'), pro('Nadia'),
                beJ('are'), { t: 'n', c: PURPLE, joinNext: true }, beJ("'"), { t: 't', c: PURPLE }, comp('rude'),
              ]} />
          ) : null}
        </>
      )}
      {!namesPhase ? (<>
        <MeaningProp kind="rude" x={150} y={640} frame={frame} scale={popAt(g, B.rudeVocab)} />
        <MeaningProp kind="rude" x={930} y={640} frame={frame} scale={popAt(g, B.rudeVocab + 6) * 0.85} flip />
      </>) : (<>
        <MeaningProp kind="girls" x={155} y={535} frame={frame} scale={popAt(g, B.twoNames)} />
        <MeaningProp kind="girls" x={925} y={535} frame={frame} scale={popAt(g, B.twoNames + 6) * 0.85} flip />
      </>)}
      <Mascot x={150} y={1520} scale={0.56} frame={frame} emotion="happy" pose="point" look="right" />
    </AbsoluteFill>
  );
};

/* ۱۳. دام‌ها: ضربدر فقط روی شکل غلط */
export const SceneTraps: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.traps + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const stage = g >= B.trapApo ? 3 : g >= B.trapMix ? 2 : g >= B.trapDel ? 1 : 0;
  return (
    <AbsoluteFill>
      <Bg id="g9p3-traps" top="#FF7A00" bottom="#FF2E63" frame={frame} />
      <StickerTitle text="حالا دام‌ها!" sub="اینا رو نکن" pop={pop} fontSize={112} color="#FF7A00" />
      {stage === 0 ? (
        <>
          {g >= B.trapI + 48 ? (
            <>
              <FormCard x={540} y={720} w={720} size={104} strike scale={popAt(g, B.trapI + 48)}
                parts={negParts('I', 'is')} />
              <Svg><StatusStamp x={850} y={600} status="bad" scale={1.4} rotate={10} /></Svg>
            </>
          ) : (
            <StickerChip x={540} y={720} text="چهار دام مهم!" bg="#FFFFFF" rotate={-2} fontSize={68}
              scale={popAt(g, B.traps)} />
          )}
          {g >= B.trapIFix ? (
            <>
              <FormCard x={540} y={1080} w={720} size={104} scale={popAt(g, B.trapIFix)}
                ring="#00C853" parts={famParts('I', "'m")} />
              <Svg><StatusStamp x={850} y={960} status="good" scale={1.4} rotate={-8} /></Svg>
            </>
          ) : null}
        </>
      ) : stage === 1 ? (
        <>
          <FormCard x={540} y={720} w={820} size={100} strike scale={popAt(g, B.trapDel + 32)}
            parts={[pro('He'), nt(), comp('shy')]} />
          {g >= B.trapDel + 32 ? (
          <Svg>
            <StatusStamp x={880} y={600} status="bad" scale={1.4} rotate={10} />
            <g transform={`translate(455 ${560 + Math.sin(frame * 0.2) * 8})`}>
              <circle r={44} fill={YELLOW} stroke={INK} strokeWidth={8} />
              <text textAnchor="middle" dy={22} fontFamily={EN_FONT} fontSize={64} fontWeight={700} fill={INK}>?</text>
            </g>
          </Svg>
          ) : null}
          <MeaningChip y={920} text="فعل جا افتاده!" scale={popAt(g, B.trapDel + 30)} />
          {g >= B.trapDelFix ? (
            <>
              <FormCard x={540} y={1140} w={820} size={96} scale={popAt(g, B.trapDelFix)}
                ring="#00C853" parts={[...negParts('He', 'is'), comp('shy')]} />
              <Svg><StatusStamp x={880} y={1020} status="good" scale={1.4} rotate={-8} /></Svg>
            </>
          ) : null}
        </>
      ) : stage === 2 ? (
        <>
          <FormCard x={310} y={760} w={440} size={104} fa="یک نفر" scale={popAt(g, B.trapMix)} rotate={-2}
            parts={[beJ('is'), { t: 'n', c: PURPLE, joinNext: true }, beJ("'"), { t: 't', c: PURPLE }]} />
          <FormCard x={770} y={760} w={440} size={96} fa="چند نفر" scale={popAt(g, B.trapMix + 34)} rotate={2}
            parts={[beJ('are'), { t: 'n', c: PURPLE, joinNext: true }, beJ("'"), { t: 't', c: PURPLE }]} />
          <Svg>
            <path d="M 430 1010 C 520 950, 560 950, 650 1010" fill="none" stroke="#FFFFFF"
              strokeWidth={12} strokeLinecap="round" strokeDasharray="4 26" opacity={0.9} />
            <path d="M 650 1080 C 560 1140, 520 1140, 430 1080" fill="none" stroke="#FFFFFF"
              strokeWidth={12} strokeLinecap="round" strokeDasharray="4 26" opacity={0.9} />
          </Svg>
          <StickerChip x={540} y={1260} text="جابه‌جا نکن!" bg={YELLOW} rotate={-2} fontSize={64}
            scale={popAt(g, B.trapMix + 70)} />
        </>
      ) : (
        <>
          <FormCard x={310} y={720} w={440} size={104} strike scale={popAt(g, B.trapApo + 40)} rotate={-2}
            parts={[{ t: 'isnt', c: INK }]} />
          <FormCard x={770} y={720} w={440} size={96} strike scale={popAt(g, B.trapApo + 52)} rotate={2}
            parts={[{ t: 'arent', c: INK }]} />
          {g >= B.trapApo + 40 ? <Svg><StatusStamp x={540} y={560} status="bad" scale={1.4} rotate={10} /></Svg> : null}
          <FormCard x={310} y={1100} w={440} size={104} scale={popAt(g, B.trapApo + 83)} rotate={2}
            ring="#00C853" parts={[beJ('is'), { t: 'n', c: PURPLE, joinNext: true }, beJ("'"), { t: 't', c: PURPLE }]} />
          <FormCard x={770} y={1100} w={440} size={96} scale={popAt(g, B.trapApo + 95)} rotate={-2}
            ring="#00C853" parts={[beJ('are'), { t: 'n', c: PURPLE, joinNext: true }, beJ("'"), { t: 't', c: PURPLE }]} />
          <StickerChip x={540} y={1330} text="آپاستروف رو جا ننداز!" bg={YELLOW} rotate={-2} fontSize={58}
            scale={popAt(g, B.trapApo)} />
        </>
      )}
      <Mascot x={540} y={1540} scale={0.64} frame={frame} emotion="confident" pose="stop" look="up" />
    </AbsoluteFill>
  );
};

/* ۱۴. تمرین تولیدی */
export const SceneExercise: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.exercise + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const answered = g >= B.exAnswer;
  return (
    <AbsoluteFill>
      <Bg id="g9p3-ex" top="#00A8FF" bottom="#00B8A9" frame={frame} />
      <StickerTitle text="حالا تمرین!" sub="این دو جمله رو منفی کن" pop={pop} fontSize={112} color={SKY} />
      {!answered ? (
        <>
          {g >= B.exPrompt ? (
            <>
              <div style={{
                position: 'absolute', left: 540, top: 615,
                transform: `translate(-50%,-50%) rotate(-2deg) scale(${popAt(g, B.exPrompt)})`,
                backgroundColor: '#FFFFFF', border: `10px solid ${INK}`, borderRadius: 46,
                boxShadow: '14px 14px 0 rgba(16,35,63,0.55)', padding: '20px 60px 28px',
                fontFamily: FONT, fontSize: 76, fontWeight: 900, color: INK, direction: 'rtl', zIndex: 20,
              }}>او خجالتی نیست</div>
              <div style={{
                position: 'absolute', left: 540, top: 885,
                transform: `translate(-50%,-50%) rotate(2deg) scale(${popAt(g, B.exPrompt + 40)})`,
                backgroundColor: '#FFFFFF', border: `10px solid ${INK}`, borderRadius: 46,
                boxShadow: '14px 14px 0 rgba(16,35,63,0.55)', padding: '20px 60px 28px',
                fontFamily: FONT, fontSize: 76, fontWeight: 900, color: INK, direction: 'rtl', zIndex: 20,
              }}>آن‌ها بی‌ادب نیستند</div>
            </>
          ) : (
            <StickerChip x={540} y={780} text="دو جمله، بلند بگو!" bg="#FFFFFF" rotate={-2} fontSize={68}
              scale={popAt(g, B.exercise)} />
          )}
          {g >= B.exPrompt + 93 ? (
            <div dir="ltr" style={{
              position: 'absolute', left: '50%', top: 1140, transform: 'translateX(-50%)',
              display: 'flex', gap: 40, direction: 'ltr', zIndex: 20,
            }}>
              {[
                { v: 'is', at: B.exPrompt + 93 },
                { v: 'are', at: B.exPrompt + 117 },
              ].map((o) => (
                <div key={o.v} dir="ltr" style={{
                  backgroundColor: '#FFFFFF', border: `9px solid ${INK}`, borderRadius: 44,
                  padding: '12px 52px 20px', fontFamily: EN_FONT, fontSize: 96, fontWeight: 700,
                  transform: `scale(${popAt(g, o.at)})`, boxShadow: '12px 12px 0 rgba(16,35,63,0.55)',
                }}>
                  <span style={{ color: CORAL }}>{o.v}</span>
                  <span style={{ color: PURPLE }}>n</span>
                  <span style={{ color: CORAL }}>'</span>
                  <span style={{ color: PURPLE }}>t</span>
                </div>
              ))}
            </div>
          ) : null}
          {g >= B.exPause ? (
            <div dir="ltr" style={{
              position: 'absolute', left: '50%', top: 1350, transform: 'translateX(-50%)',
              display: 'flex', gap: 22, direction: 'ltr', zIndex: 20,
            }}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{
                  width: 34, height: 34, borderRadius: 999, border: `6px solid ${INK}`,
                  backgroundColor: g >= B.exPause + 10 + i * 20 ? YELLOW : '#FFFFFF',
                }} />
              ))}
            </div>
          ) : null}
        </>
      ) : (
        <>
          <FormCard x={540} y={720} w={860} size={96} fa="او خجالتی نیست" ring="#00C853"
            scale={popAt(g, B.exAnswer + 20)} parts={[...negParts('He', 'is'), comp('shy')]} />
          <FormCard x={540} y={1030} w={860} size={96} fa="آن‌ها بی‌ادب نیستند" ring="#00C853"
            scale={popAt(g, B.exAnswer + 75)} parts={[...negParts('They', 'are'), comp('rude')]} />
          <Svg><StatusStamp x={890} y={590} status="good" scale={1.5} rotate={-8} /></Svg>
          {g >= B.exRule ? (
            <div dir="ltr" style={{
              position: 'absolute', left: '50%', top: 1260, transform: 'translateX(-50%)',
              display: 'flex', gap: 30, direction: 'ltr', zIndex: 20,
            }}>
              {[
                { v: 'is', fa: 'یک نفر', at: B.exRule + 27 },
                { v: 'are', fa: 'چند نفر', at: B.exRule + 69 },
              ].map((o) => (
                <div key={o.v} style={{
                  backgroundColor: YELLOW, border: `8px solid ${INK}`, borderRadius: 999,
                  padding: '6px 40px 14px', whiteSpace: 'nowrap',
                  transform: `scale(${popAt(g, o.at)})`,
                  boxShadow: '10px 10px 0 rgba(16,35,63,0.45)',
                }}>
                  <span dir="ltr" style={{ fontFamily: EN_FONT, fontSize: 58, fontWeight: 700 }}>
                    <span style={{ color: CORAL }}>{o.v}</span>
                    <span style={{ color: PURPLE }}>n</span>
                    <span style={{ color: CORAL }}>'</span>
                    <span style={{ color: PURPLE }}>t</span>
                  </span>
                  <span style={{ fontFamily: FONT, fontSize: 52, fontWeight: 900, color: INK, direction: 'rtl' }}>
                    {' = '}{o.fa}
                  </span>
                </div>
              ))}
            </div>
          ) : null}
        </>
      )}
      <Mascot x={165} y={1520} scale={0.6} frame={frame}
        emotion={answered ? 'happy' : 'thinking'} pose={answered ? 'celebrate' : 'think'} look="right" />
    </AbsoluteFill>
  );
};

/* ۱۵. جمع‌بندی دولایه */
export const SceneSummary: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.summary + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const rows: { parts: Part[]; at: number }[] = [
    { parts: [pro('I'), ink('→'), ...famParts('I', "'m")], at: B.sumI },
    {
      parts: [pro('he'), ink('·'), pro('she'), ink('·'), pro('it'), ink('→'),
        beJ('is'), { t: 'n', c: PURPLE, joinNext: true }, beJ("'"), { t: 't', c: PURPLE }],
      at: B.sumI + 40,
    },
    {
      parts: [pro('we'), ink('·'), pro('you'), ink('·'), pro('they'), ink('→'),
        beJ('are'), { t: 'n', c: PURPLE, joinNext: true }, beJ("'"), { t: 't', c: PURPLE }],
      at: B.sumAre,
    },
  ];
  return (
    <AbsoluteFill>
      <Bg id="g9p3-sum" top="#6C3CE9" bottom="#FF2E63" frame={frame} />
      <StickerTitle text="یادت بمونه!" sub="جمع‌بندی" pop={pop} fontSize={112} color={VIOLET} />
      <FormCard x={540} y={620} w={920} size={76} fa="کلمه‌ی منفی بعد از فعل میاد"
        scale={popAt(g, B.summary + 32)} parts={[be('am'), ink('/'), be('is'), ink('/'), be('are'), ink('+'), nt()]} />
      {rows.map((r, i) => (
        <FormCard key={i} x={540} y={840 + i * 165} w={940} size={72}
          parts={r.parts} scale={popAt(g, r.at)} rotate={i % 2 === 0 ? -1 : 1} />
      ))}
      {g >= B.sumFam ? (
        <FormCard x={540} y={1345} w={940} size={68} fa="راه آشنا: درست و هم‌معنی"
          scale={popAt(g, B.sumFam + 36)} ring={YELLOW}
          parts={[...famParts('He', "'s"), ink('·'), ...famParts('They', "'re")]} />
      ) : null}
      <Mascot x={150} y={1560} scale={0.52} frame={frame} emotion="happy" pose="celebrate" look="right" />
    </AbsoluteFill>
  );
};

/* ۱۶. سؤال کامنتی جای خالی، بدون گزینه */
export const SceneComment: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.comment + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const pulse = 1 + Math.sin(frame * 0.22) * 0.06;
  return (
    <AbsoluteFill>
      <Bg id="g9p3-cq" top="#FF7A00" bottom="#FF2E63" frame={frame} />
      <StickerTitle text="نوبت توئه!" sub="جای خالی رو پر کن" pop={pop} fontSize={112} color="#FF7A00" />
      <div style={{
        position: 'absolute', left: 540, top: 860,
        transform: `translate(-50%,-50%) scale(${popAt(g, B.cqSent)})`, ...cardShell(920),
      }}>
        <div dir="ltr" style={{
          fontFamily: EN_FONT, fontSize: 104, fontWeight: 700, lineHeight: 1.15, whiteSpace: 'nowrap',
          display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 28, direction: 'ltr',
        }}>
          <span style={{ color: SKY }}>They</span>
          <span style={{
            display: 'inline-block', width: 230, height: 96, borderRadius: 28,
            border: `9px dashed ${PURPLE}`, backgroundColor: '#F1E9FF',
            transform: `scale(${pulse})`,
          }} />
          <span style={{ color: AMBER }}>rude</span>
        </div>
        <div style={{
          fontFamily: FONT, fontSize: 58, fontWeight: 800, color: INK, direction: 'rtl', marginTop: 10,
          opacity: g >= B.cqMean ? 1 : 0,
        }}>آن‌ها بی‌ادب نیستند</div>
      </div>
      {g < B.cqSent ? (
        <StickerChip x={540} y={1180} text="جای خالی رو پر کن!" bg="#FFFFFF" rotate={-2} fontSize={64}
          scale={popAt(g, B.comment)} />
      ) : null}
      {g >= B.cqAsk ? (
        <StickerChip x={540} y={1180} text="جواب رو کامنت کن!" bg={YELLOW} rotate={-2} fontSize={64}
          scale={popAt(g, B.cqAsk)} />
      ) : null}
      <Mascot x={540} y={1500} scale={0.72} frame={frame} emotion="happy" pose="point" look="up" />
    </AbsoluteFill>
  );
};

/* ۱۷. پایان: قسمت ۴ + لایک/فالو + می‌بینمت */
export const SceneClosing: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.closing + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const heart = 1 + Math.sin(frame * 0.35) * 0.12;
  return (
    <AbsoluteFill>
      <Bg id="g9p3-close" top="#6C3CE9" bottom="#00A8FF" frame={frame} />
      <StickerTitle text="قسمت ۴: سؤالی کردن" sub="جواب کوتاه هم هست" pop={pop} fontSize={90} color={VIOLET} />
      <WordCard x={540} y={720} w={420} en="?" fa="سؤالی و جواب کوتاه" bg={YELLOW}
        enSize={130} faSize={54} rotate={-2} scale={popAt(g, B.closing)} />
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
          <StickerChip x={760} y={1180} text="قسمت ۴ رو از دست نده" bg={YELLOW} rotate={2} fontSize={46}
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
        <StickerChip x={620} y={1470} text="می‌بینمت!" bg={YELLOW} rotate={-2} fontSize={66}
          scale={popAt(g, B.goodbye)} />
      ) : null}
    </AbsoluteFill>
  );
};
