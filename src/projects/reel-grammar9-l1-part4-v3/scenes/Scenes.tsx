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
import { G9P4V3_BEATS as B } from '../storyboard';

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
const GREEN = '#00A651';

const PartsRow: React.FC<{ parts: Part[]; size: number }> = ({ parts, size }) => (
  <div dir="ltr" style={{
    fontFamily: EN_FONT, fontSize: size, fontWeight: 700, lineHeight: 1.15,
    letterSpacing: '0.01em', whiteSpace: 'nowrap',
  }}>
    {parts.map((p, i) => (
      <span key={i} style={{ color: p.c }}>
        {p.t}{i < parts.length - 1 && !p.joinNext && parts[i + 1].t !== '?' ? ' ' : ''}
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


/* ===== قسمت ۴ نسخه ۳ نهایی: سؤالی‌کردن افعال to be =====
   موشن جابه‌جایی سه‌مرحله‌ای: فعل to be بلند می‌شود، ضمیر/اسم می‌لغزد، فعل می‌نشیند.
   ماسکات فقط در صحنه‌های خلوت (هوک، تمرین، کامنت، پایان)؛ صحنه شلوغ بدون ماسکات. */

const PRONOUNS = ['He', 'She', 'It', 'We', 'You', 'They'];

/** کارت جابه‌جایی: subject + verb + tail -> Verb subject tail?
    contracted: فرم مخفف اول دیده می‌شود و در expandAt باز می‌شود (آپاستروف حذف، حرف جاافتاده می‌نشیند). */
const CHAR_W: Record<string, number> = {
  a:.613,b:.593,c:.499,d:.618,e:.542,f:.391,g:.579,h:.603,i:.312,j:.327,k:.556,l:.312,m:.859,n:.608,o:.566,p:.603,q:.591,r:.486,s:.505,t:.432,u:.608,v:.539,w:.767,x:.579,y:.537,z:.518,
  A:.725,B:.676,C:.676,D:.725,E:.592,F:.586,G:.719,H:.74,I:.51,J:.503,K:.698,L:.552,M:.906,N:.754,O:.733,P:.623,Q:.754,R:.674,S:.607,T:.618,U:.728,V:.715,W:1.042,X:.667,Y:.666,Z:.61,
  "'":.305,'?':.532,'/':.527,' ':.269,
};
const textW = (t: string, size: number): number =>
  [...t].reduce((sum, ch) => sum + (CHAR_W[ch] ?? 0.55), 0) * size;

type CapMark = { token: 'verb' | 'subject'; at: number; until: number; side?: 'above' | 'below' };
const SwapCard: React.FC<{
  g: number; swapAt: number; subject: string; verb: string; tail: string;
  fa: string; faQ: string; y?: number; size?: number; w?: number;
  contracted?: string; expandAt?: number; lockAt?: number;
  duration?: number; startQuestion?: boolean; capMarks?: CapMark[];
}> = ({ g, swapAt, subject, verb, tail, fa, faQ, y = 900, size = 100, w = 920,
  contracted, expandAt, lockAt, duration = 36, startQuestion = false, capMarks }) => {
  const D = duration;
  const p = seg(g, swapAt, swapAt + D);
  const lift = seg(g, swapAt, swapAt + D * 0.34);
  const travel = seg(g, swapAt + D * 0.28, swapAt + D * 0.78);
  const land = seg(g, swapAt + D * 0.72, swapAt + D);
  const verbDy = -lift * 84 + land * 84;
  const space = size * 0.3;
  // بازشدن مخفف: آپاستروف جمع می‌شود، بعد حرف جاافتاده با عرض خودش می‌نشیند؛
  // قبل از بازشدن، مخفف بدون هیچ فاصله‌ای به ضمیر چسبیده است.
  let e1 = 1; let e2 = 1;
  if (contracted && expandAt !== undefined && g < swapAt) {
    e1 = seg(g, expandAt, expandAt + 8);
    e2 = seg(g, expandAt + 8, expandAt + 18);
  }
  const rest = contracted ? contracted.replace("'", '') : '';
  const missing = contracted ? verb.slice(0, verb.length - rest.length) : '';
  const subW = textW(subject, size);
  const verbFullW = Math.max(textW(verb, size), textW(verb[0].toUpperCase() + verb.slice(1), size));
  const verbW = contracted
    ? textW(contracted, size) * (1 - e2) + verbFullW * e2
    : verbFullW;
  const tailW = textW(tail, size);
  const gap = contracted ? space * e2 : space;
  const qW = textW('?', size);
  const total = subW + gap + verbW + space + tailW + qW + 4;
  const x0 = -total / 2;
  const subX = x0 + travel * (verbFullW + space);
  const verbX = x0 + (subW + gap) * (1 - travel);
  const tailX = x0 + subW + gap + verbW + space;
  const landed = g >= swapAt + D - 6;
  const subText = landed && PRONOUNS.includes(subject) ? subject.toLowerCase() : subject;
  const verbText = landed ? verb[0].toUpperCase() + verb.slice(1) : verb;
  const q = startQuestion ? 1 : seg(g, swapAt + D - 6, swapAt + D + 6);
  let verbNode: React.ReactNode = verbText;
  if (contracted && expandAt !== undefined && g < swapAt && e2 < 1) {
    verbNode = (
      <>
        <span style={{ display: 'inline-block', width: textW(missing, size),
          transform: `scaleX(${Math.max(0.01, e2)})`, transformOrigin: 'left center',
          opacity: e2, verticalAlign: 'top', height: size * 1.15, lineHeight: 1.15 }}>{missing}</span>
        <span style={{ display: 'inline-block', width: textW("'", size),
          transform: `translateX(${-textW(missing, size) * (1 - e2)}px) scaleX(${Math.max(0.01, 1 - e1)})`,
          transformOrigin: 'left center',
          opacity: 1 - e1, verticalAlign: 'top', height: size * 1.15, lineHeight: 1.15 }}>'</span>
        <span style={{ display: 'inline-block',
          transform: `translateX(${-(textW(missing, size) * (1 - e2) + textW("'", size) * e1)}px)` }}>{rest}</span>
      </>
    );
  }
  const tok = (x: number, wd: number, node: React.ReactNode, color: string, dy = 0, sc = 1): React.ReactNode => (
    <div style={{
      position: 'absolute', left: x, top: 0, width: wd + 6, textAlign: 'left',
      fontFamily: EN_FONT, fontSize: size, fontWeight: 700, lineHeight: 1.15, color,
      transform: `translateY(${dy}px) scale(${sc})`, transformOrigin: 'center',
      whiteSpace: 'nowrap',
    }}>{node}</div>
  );
  const lock = lockAt !== undefined && g >= lockAt;
  // فلش‌های دقیق جابه‌جایی، از روی هندسه واقعی همین کارت:
  // کمان زرد مسیر فعل to be از مرکز جای اولش تا مرکز جای نهایی‌اش است و
  // فلش آبی زیر ضمیر/اسم، مسیر لغزیدنش به راست را نشان می‌دهد.
  const verbStartCx = w / 2 + x0 + subW + gap + verbFullW / 2;
  const verbEndCx = w / 2 + x0 + verbFullW / 2;
  const subStartCx = w / 2 + x0 + subW / 2;
  const subEndCx = subStartCx + verbFullW + space;
  const tokenTop = 34;
  const arcY = tokenTop - 34;
  const arcTopY = tokenTop - 158;
  const arcPath = `M ${verbStartCx} ${arcY} C ${verbStartCx} ${arcTopY}, ${verbEndCx} ${arcTopY}, ${verbEndCx} ${arcY}`;
  const arcP = seg(g, swapAt, swapAt + D * 0.78);
  const arcLen = Math.abs(verbStartCx - verbEndCx) + 300;
  const arcFade = 1 - seg(g, swapAt + D + 10, swapAt + D + 30);
  const subP = seg(g, swapAt + D * 0.28, swapAt + D * 0.78);
  const subArrowY = tokenTop + size * 1.17;
  // نشان حرف بزرگ/کوچک: حلقه چشمک‌زن + فلش کوچک دقیقاً روی حرف اول همان کلمه،
  // هم‌زمان با گفته‌شدن در گویندگی؛ بعد از بازه‌اش محو می‌شود تا صفحه شلوغ نشود.
  const capMarkNode = (m: CapMark, i: number): React.ReactNode => {
    if (g < m.at || g >= m.until) return null;
    const fade = Math.min(seg(g, m.at, m.at + 8), 1 - seg(g, m.until - 12, m.until));
    if (fade <= 0) return null;
    const blink = 0.55 + 0.45 * Math.abs(Math.sin((g - m.at) * 0.42));
    const word = m.token === 'verb' ? verbText : subText;
    const ch = word[0];
    const isCap = ch === ch.toUpperCase() && ch !== ch.toLowerCase();
    const chW = textW(ch, size);
    const cx = (m.token === 'verb' ? verbX : subX) + chW / 2;
    const ringW = Math.max(chW + 34, 64);
    const ringH = size * (isCap ? 1.02 : 0.78);
    const ringTop = isCap ? size * 0.02 : size * 0.26;
    const below = m.side === 'below';
    const arrowY = below ? ringTop + ringH + 34 : ringTop - 34;
    return (
      <div key={`cap${i}`} style={{ position: 'absolute', left: cx, top: 0, zIndex: 40, opacity: fade * blink, pointerEvents: 'none' }}>
        <div style={{
          position: 'absolute', left: -ringW / 2, top: ringTop, width: ringW, height: ringH,
          border: `9px solid ${YELLOW}`, borderRadius: '50%',
          boxShadow: `0 0 0 5px ${INK}, inset 0 0 0 4px ${INK}`,
          transform: `scale(${1 + 0.07 * Math.sin((g - m.at) * 0.42)})`,
        }} />
        <svg width={56} height={48} viewBox="0 0 56 48" style={{
          position: 'absolute', left: -28, top: arrowY - 24,
          transform: below ? 'rotate(180deg)' : undefined, overflow: 'visible',
        }}>
          <polygon points="28,44 6,12 20,12 20,2 36,2 36,12 50,12"
            fill={YELLOW} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        </svg>
      </div>
    );
  };
  return (
    <div style={{ position: 'absolute', left: 540, top: y, transform: 'translate(-50%,-50%)', ...cardShell(w) }}>
      {arcP > 0 && arcFade > 0 ? (
        <svg width={w} height={560} viewBox={`0 0 ${w} 560`} style={{
          position: 'absolute', left: 0, top: -330, overflow: 'visible', pointerEvents: 'none', zIndex: 30,
        }}>
          <g transform="translate(0 330)" opacity={arcFade}>
            <path d={arcPath}
              fill="none" stroke={INK} strokeWidth={27} strokeLinecap="round"
              strokeDasharray={arcLen} strokeDashoffset={arcLen * (1 - arcP)} />
            <path d={arcPath}
              fill="none" stroke={YELLOW} strokeWidth={16} strokeLinecap="round"
              strokeDasharray={arcLen} strokeDashoffset={arcLen * (1 - arcP)} />
            {arcP > 0.66 ? (
              <g transform={`translate(${verbEndCx} ${arcY}) rotate(90) scale(${popAt(g, swapAt + D * 0.52) * 1.35})`}>
                <polygon points="36,0 -28,-32 -13,0 -28,32" fill={YELLOW}
                  stroke={INK} strokeWidth={7} strokeLinejoin="round" />
              </g>
            ) : null}
            {subP > 0 ? (<>
              <path d={`M ${subStartCx} ${subArrowY} Q ${(subStartCx + subEndCx) / 2} ${subArrowY + 26} ${subEndCx} ${subArrowY}`}
                fill="none" stroke={INK} strokeWidth={17} strokeLinecap="round"
                strokeDasharray={220} strokeDashoffset={220 * (1 - subP)} />
              <path d={`M ${subStartCx} ${subArrowY} Q ${(subStartCx + subEndCx) / 2} ${subArrowY + 26} ${subEndCx} ${subArrowY}`}
                fill="none" stroke={SKY} strokeWidth={10} strokeLinecap="round"
                strokeDasharray={220} strokeDashoffset={220 * (1 - subP)} />
              {subP > 0.85 ? (
                <polygon points={`${subEndCx + 34},${subArrowY - 6} ${subEndCx - 22},${subArrowY - 30} ${subEndCx - 14},${subArrowY + 22}`}
                  fill={SKY} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
              ) : null}
            </>) : null}
          </g>
        </svg>
      ) : null}
      <div dir="ltr" style={{ position: 'relative', height: size * 1.25, direction: 'ltr' }}>
        <div style={{ position: 'absolute', left: '50%', top: 0 }}>
          {tok(subX, subW, subText, SKY)}
          {tok(verbX, verbW, verbNode, CORAL, verbDy, 1 + Math.sin(p * Math.PI) * 0.12)}
          {tok(tailX, tailW, tail, AMBER)}
          {q > 0 ? tok(tailX + tailW + 4, qW, '?', INK, (1 - q) * -60, 0.4 + q * 0.6) : null}
          {capMarks?.map(capMarkNode)}
          {lock ? (
            <div style={{
              position: 'absolute', left: tailX + tailW / 2 - 26, top: -64,
              transform: `scale(${popAt(g, lockAt!)})`,
            }}>
              <svg width={52} height={64} viewBox="0 0 52 64">
                <path d="M12 28 V18 a14 14 0 0 1 28 0 v10" fill="none" stroke={INK} strokeWidth={7} />
                <rect x={4} y={26} width={44} height={34} rx={9} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
                <circle cx={26} cy={43} r={6} fill={INK} />
              </svg>
            </div>
          ) : null}
        </div>
      </div>
      <div style={{ fontFamily: FONT, fontSize: 58, fontWeight: 800, color: INK, direction: 'rtl', marginTop: 8 }}>
        {landed ? faQ : fa}
      </div>
    </div>
  );
};


/** ردیف نقشه فعل‌ها، فقط تصویری */
const MapRows: React.FC<{ g: number; at: number; y?: number; step?: number; compact?: boolean }> =
  ({ g, at, y = 1080, step = 26, compact = false }) => {
    const rows: Part[][] = [
      [be('Am'), pro('I?')],
      [be('Is'), pro('he'), ink('/'), pro('she'), ink('/'), pro('it?')],
      [be('Are'), pro('we'), ink('/'), pro('you'), ink('/'), pro('they?')],
    ];
    return (
      <>
        {rows.map((r, i) => (
          <div key={i} style={{
            position: 'absolute', left: 540, top: y + i * (compact ? 112 : 138), transform: 'translate(-50%,-50%)',
            ...cardShell(860), padding: compact ? '4px 16px 8px' : '10px 16px 14px', opacity: g >= at + i * step ? 1 : 0.16,
          }}>
            <PartsRow parts={r} size={compact ? 62 : 76} />
          </div>
        ))}
      </>
    );
  };

/* ۱. هوک + حل آهسته مثال اصلی */
export const SceneHook: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.hook + frame;
  const pop = Math.min(1, 0.9 + springPreset(frame, fps, 0, 'pop') * 0.1);
  return (
    <AbsoluteFill>
      <Bg id="g9p4v3-hook" top="#6C3CE9" bottom="#FF2E63" frame={frame} />
      <Svg><Burst x={500} y={850} r={560} fill={YELLOW} rotate={frame * 0.25} opacity={0.35} /></Svg>
      <div style={{ position: 'absolute', inset: 0, transform: 'translateY(40px)' }}>
        <StickerTitle text="سؤالی‌کردن افعال to be" pop={pop} fontSize={86} color={CORAL} />
      </div>
      <MeaningProp kind="girls" x={150} y={600} frame={frame} scale={0.85} />
      <MeaningProp kind="heart" x={935} y={600} frame={frame} scale={0.8} flip />
      {g < B.main1 ? (
        <FormCard x={540} y={880} w={800} size={116} rotate={-2} scale={popAt(g, 0)}
          parts={[proJ('She'), be("'s"), comp('kind')]} fa="او مهربانه" />
      ) : (
        <>
          <SwapCard g={g} swapAt={B.mainSwap - 36} subject="She" verb="is" tail="kind"
            contracted="'s" expandAt={B.mainExpand} lockAt={B.main4}
            capMarks={[
              { token: 'verb', at: B.main4, until: B.main4b },
              { token: 'subject', at: B.main4b, until: B.main5, side: 'below' },
            ]}
            fa="او مهربانه" faQ="آیا او مهربانه؟" y={880} size={110} />
        </>
      )}
      {g >= B.hookQ && g < B.main1 ? (
        <StickerChip x={540} y={1130} text="آیا او مهربانه؟" bg="#FFFFFF" rotate={-2}
          fontSize={70} scale={popAt(g, B.hookQ)} />
      ) : null}
      {g >= B.main1 && g < B.main2 ? (
        <StickerChip x={540} y={1130} text="she برای دختره" bg="#FFFFFF" rotate={-2}
          fontSize={62} scale={popAt(g, B.main1)} />
      ) : null}
      {g >= B.main3 && g < B.main4 ? (
        <StickerChip x={540} y={1150} text="کلمه تازه‌ای نیومد!" bg={YELLOW} rotate={2}
          fontSize={62} scale={popAt(g, B.main3)} />
      ) : null}
      {g >= B.main5 ? (
        <StickerChip x={600} y={1150} text="آخرش صدامو می‌برم بالا" bg={YELLOW} rotate={-2}
          fontSize={60} scale={popAt(g, B.main5)} />
      ) : null}
      <Mascot x={118} y={1410} scale={0.52} frame={frame}
        emotion={g >= B.main3 ? 'happy' : 'confused'} pose={g >= B.main3 ? 'celebrate' : 'shrug'} look="up" />
    </AbsoluteFill>
  );
};

/* ۲. فرمول شماره‌دار + نقشه تصویری */
export const SceneFormula: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.formula + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const boxes = [
    { n: '1', t: 'فعل to be', bg: CORAL, color: '#FFFFFF', at: B.f1 },
    { n: '2', t: 'ضمیر یا اسم', bg: SKY, color: '#FFFFFF', at: B.f2 },
    { n: '3', t: 'بقیه جمله', bg: '#F5A623', color: INK, at: B.f3 },
    { n: '4', t: '?', bg: '#FFFFFF', color: INK, at: B.f4 },
  ];
  return (
    <AbsoluteFill>
      <Bg id="g9p4v3-formula" top="#00A8FF" bottom="#6C3CE9" frame={frame} />
      <StickerTitle text="ترتیب سؤال" pop={pop} fontSize={110} color={CORAL} />
      <div style={{
        position: 'absolute', left: '50%', top: 690, transform: 'translate(-50%,-50%)',
        display: 'flex', gap: 8, direction: 'ltr', zIndex: 20,
      }}>
        {boxes.map((b, i) => (
          <div key={i} style={{ position: 'relative', transform: `scale(${g >= b.at ? popAt(g, b.at) : 0.92})`, opacity: g >= b.at ? 1 : 0.25 }}>
            <div style={{
              position: 'absolute', top: -34, left: '50%', transform: 'translateX(-50%)',
              width: 58, height: 58, borderRadius: '50%', backgroundColor: '#FFFFFF',
              border: `6px solid ${INK}`, fontFamily: EN_FONT, fontSize: 36, fontWeight: 700,
              color: INK, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2,
            }}>{b.n}</div>
            <div style={{
              backgroundColor: b.bg, color: b.color, border: `9px solid ${INK}`, borderRadius: 38,
              height: 150, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '18px', fontFamily: i === 3 ? EN_FONT : FONT,
              fontSize: i === 3 ? 84 : 54, fontWeight: 900, direction: 'rtl',
              whiteSpace: 'nowrap', boxShadow: '12px 12px 0 rgba(16,35,63,0.55)',
            }}>{b.t}</div>
          </div>
        ))}
      </div>
      <MapRows g={g} at={B.f4 + 6} y={1060} step={12} />
    </AbsoluteFill>
  );
};

/* مثال تکی: هر مثال تنها روی صفحه */
const Example: React.FC<{
  g: number; showAt: number; swapQ: number; subject: string; verb: string; tail: string;
  fa: string; faQ: string; size?: number; contracted?: string; expandAt?: number;
  chip?: { at: number; until?: number; text: string; bg?: string };
  word?: { at: number; en: string; fa: string };
  prop?: React.ReactNode; capMarks?: CapMark[];
}> = ({ g, showAt, swapQ, subject, verb, tail, fa, faQ, size = 100, contracted, expandAt, chip, word, prop, capMarks }) => (
  <div>
    {word ? (
      <WordCard x={540} y={760 - seg(g, showAt - 12, showAt + 12) * 160} w={620} en={word.en} fa={word.fa} bg={YELLOW}
        enSize={90} faSize={58} rotate={-2} scale={popAt(g, word.at)} />
    ) : null}
    {g >= showAt ? (
      <SwapCard g={g} swapAt={swapQ - 36} subject={subject} verb={verb} tail={tail}
        contracted={contracted} expandAt={expandAt} capMarks={capMarks}
        fa={fa} faQ={faQ} y={word ? 1020 : 900} size={size} />
    ) : null}
    {chip && g >= chip.at && (chip.until === undefined || g < chip.until) ? (
      <StickerChip x={540} y={word ? (g < word.at ? 880 : 1300) : 1180} text={chip.text} bg={chip.bg ?? '#FFFFFF'}
        rotate={-2} fontSize={58} scale={popAt(g, chip.at)} />
    ) : null}
    {g >= (word?.at ?? showAt) ? prop : null}
  </div>
);

/* ۳. گروه am/is: I'm happy، He is careful، It is red، Ali is clever */
export const SceneGroupIs: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.im1 + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  return (
    <AbsoluteFill>
      <Bg id="g9p4v3-is" top="#FF2E63" bottom="#FF7A00" frame={frame} />
      <StickerTitle text="مثال‌های am و is" sub="فعل to be میاد اول" pop={pop} fontSize={104} color={CORAL} />
      {g < B.he1 ? (
        <Example g={g} showAt={B.im1} swapQ={B.imQ} subject="I" verb="am" tail="happy"
          contracted="'m" expandAt={B.imExpand} fa="من خوشحالم" faQ="آیا من خوشحالم؟"
          chip={{ at: B.im2, text: 'I همیشه با حرف بزرگه', bg: YELLOW }}
          capMarks={[{ token: 'subject', at: B.im2, until: B.he1 }]}
          prop={<MeaningProp kind="heart" x={935} y={600} frame={frame} scale={0.8} flip />} />
      ) : g < B.it1 ? (
        <Example g={g} showAt={B.heStmt} swapQ={B.heQ} subject="He" verb="is" tail="careful"
          fa="او بااحتیاطه" faQ="آیا او بااحتیاطه؟" size={92}
          word={{ at: B.heWord, en: 'careful', fa: 'بااحتیاط' }}
          chip={{ at: B.he1, until: B.heWord, text: 'he برای پسره' }}
          prop={<ShieldProp x={150} y={600} frame={frame} scale={0.85} />} />
      ) : g < B.ali1 ? (
        <Example g={g} showAt={B.it1} swapQ={B.itQ} subject="It" verb="is" tail="red"
          fa="آن قرمزه" faQ="آیا آن قرمزه؟"
          prop={(
            <Svg>
              <circle cx={935} cy={600 + Math.sin(frame * 0.09) * 10} r={78}
                fill="#FF4D3D" stroke={INK} strokeWidth={9} />
              <ellipse cx={905} cy={565 + Math.sin(frame * 0.09) * 10} rx={22} ry={13}
                fill="#FFFFFF" opacity={0.75} transform="rotate(-24 905 565)" />
            </Svg>
          )} />
      ) : (
        <Example g={g} showAt={B.ali1} swapQ={B.aliQ} subject="Ali" verb="is" tail="clever"
          fa="علی باهوشه" faQ="آیا علی باهوشه؟" size={94}
          chip={{ at: B.ali2, text: 'علی اسم یه آدمه؛ A بزرگ می‌مونه', bg: YELLOW }}
          capMarks={[{ token: 'subject', at: B.ali2, until: B.we1 }]} />
      )}
    </AbsoluteFill>
  );
};

/* ۴. گروه are: We are students، You're clever، They're polite */
export const SceneGroupAre: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.we1 + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  return (
    <AbsoluteFill>
      <Bg id="g9p4v3-are" top="#00B8A9" bottom="#0077C8" frame={frame} />
      <StickerTitle text="مثال‌های are" sub="فعل to be میاد اول" pop={pop} fontSize={104} color={TEAL} />
      {g < B.you1 ? (
        <Example g={g} showAt={B.weStmt} swapQ={B.weQ} subject="We" verb="are" tail="students"
          fa="ما دانش‌آموزیم" faQ="آیا ما دانش‌آموزیم؟" size={92}
          word={{ at: B.we1, en: 'students', fa: 'دانش‌آموزها' }}
          prop={<MeaningProp kind="students" x={150} y={600} frame={frame} scale={0.85} />} />
      ) : g < B.they1 ? (
        <Example g={g} showAt={B.you1} swapQ={B.youQ} subject="You" verb="are" tail="clever"
          contracted="'re" expandAt={B.youExpand} fa="تو باهوشی" faQ="آیا تو باهوشی؟" size={94}
          chip={{ at: B.youPlural, text: 'با چند نفر هم همین میاد', bg: YELLOW }}
          prop={g >= B.youPlural
            ? <MeaningProp kind="students" x={935} y={600} frame={frame} scale={0.85} flip />
            : <MeaningProp kind="heart" x={935} y={600} frame={frame} scale={0.8} flip />} />
      ) : (
        <Example g={g} showAt={B.they1} swapQ={B.theyQ} subject="They" verb="are" tail="polite"
          contracted="'re" expandAt={B.theyExpand} fa="آن‌ها مؤدبن" faQ="آیا آن‌ها مؤدبن؟" size={94}
          prop={<MeaningProp kind="chat" x={150} y={600} frame={frame} scale={0.85} />} />
      )}
    </AbsoluteFill>
  );
};

/* ۵. اسم جمع کتاب */
export const SceneNames: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.names1 + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  return (
    <AbsoluteFill>
      <Bg id="g9p4v3-names" top="#6C3CE9" bottom="#00A8FF" frame={frame} />
      <StickerTitle text="دو اسم با هم" sub="فعل to be میاد اول" pop={pop} fontSize={104} color={VIOLET} />
      <Example g={g} showAt={B.namesStmt} swapQ={B.namesQ} subject="Zahra and Nadia" verb="are" tail="generous"
        fa="زهرا و نادیا بخشنده‌ان" faQ="آیا زهرا و نادیا بخشنده‌ان؟" size={56}
        word={{ at: B.names1, en: 'generous', fa: 'بخشنده' }}
        prop={<MeaningProp kind="girls" x={150} y={600} frame={frame} scale={0.85} />} />
    </AbsoluteFill>
  );
};

/* ۶. دو دام امتحانی */
export const SceneTraps: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.trap1 + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const CrossBadge: React.FC<{ x: number; y: number; at: number; until?: number }> =
    ({ x, y, at, until }) => {
      const out = until !== undefined ? seg(g, until, until + 12) : 0;
      if (g < at || out >= 1) return null;
      return (
        <div style={{
          position: 'absolute', left: x, top: y, zIndex: 30,
          transform: `translate(-50%,-50%) scale(${Math.min(1, popAt(g, at)) * (1 - out)})`,
          width: 150, height: 150, borderRadius: '50%', backgroundColor: '#FFFFFF',
          border: `10px solid ${CORAL}`, boxShadow: '12px 12px 0 rgba(16,35,63,0.55)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: EN_FONT, fontSize: 104, fontWeight: 700, color: CORAL, lineHeight: 1,
        }}>✕</div>
      );
    };
  const morph = g >= B.trap2Morph;
  return (
    <AbsoluteFill>
      <Bg id="g9p4v3-traps" top="#FF7A00" bottom="#FF2E63" frame={frame} />
      <StickerTitle text="دو تا دام امتحانی" pop={pop} fontSize={100} color={CORAL} />
      {g < B.trap2 ? (
        <>
          {g >= B.trap1Wrong ? (
            <>
              <SwapCard g={g} swapAt={B.trap1Fix} duration={30} startQuestion
                subject="She" verb="is" tail="kind"
                fa="فقط علامت سؤال کافی نیست" faQ="آیا او مهربانه؟" y={800} size={104} />
              <CrossBadge x={905} y={585} at={B.trap1Wrong + 6} until={B.trap1Fix} />
            </>
          ) : (
            <StickerChip x={540} y={900} text="فقط علامت سؤال گذاشتن کافی نیست" bg="#FFFFFF"
              rotate={-2} fontSize={66} scale={popAt(g, B.trap1)} />
          )}
          {g >= B.trap1Fix ? (
            <StickerChip x={540} y={1100} text="is باید بیاد اول، قبل از she" bg={YELLOW}
              rotate={2} fontSize={58} scale={popAt(g, B.trap1Fix)} />
          ) : null}
        </>
      ) : (
        <>
          <FormCard x={540} y={850} w={880} size={104} rotate={-2}
            scale={Math.min(1, popAt(g, morph ? B.trap2Morph : B.trap2))}
            ring={g >= B.trap2Fix ? GREEN : undefined}
            parts={[be(morph ? 'Are' : 'Is'), pro('you'), comp('clever'), ink('?')]}
            fa={morph ? 'همون are باید بیاد اول' : 'فعل اشتباهه'} />
          <CrossBadge x={905} y={635} at={B.trap2 + 6} until={B.trap2Morph} />
        </>
      )}
    </AbsoluteFill>
  );
};

/* ۷. انتخاب فعل برای جای خالی: اول خود فعل‌های to be دیده می‌شوند،
   بعد ضمیر/اسم هرکدام کنارشان می‌نشیند؛ ترتیب نمایش مثل ترتیب سؤال است: فعل + ضمیر/اسم.
   دلیل انتخاب همچنان ضمیر/اسم است و با آمدن هر ردیف، همان فعل روشن می‌شود. */
export const SceneChoose: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.choose1 + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const rows: { at: number; verb: string; subjects: Part[]; fa: string }[] = [
    { at: B.chAm, verb: 'Am', subjects: [pro('I')], fa: 'با من' },
    { at: B.chIs, verb: 'Is', subjects: [pro('he'), ink('/'), pro('she'), ink('/'), pro('it'), ink('/'), pro('Ali')], fa: 'با او، آن، یک اسم تنها' },
    { at: B.chAre, verb: 'Are', subjects: [pro('we'), ink('/'), pro('you'), ink('/'), pro('they')], fa: 'با ما، شما، آن‌ها، چند اسم با هم' },
  ];
  const pillAt = B.choose1 + 95;
  return (
    <AbsoluteFill>
      <Bg id="g9p4v3-choose" top="#00A8FF" bottom="#00B8A9" frame={frame} />
      <StickerTitle text="حالا جای خالی" sub="خودمون فعل to be رو انتخاب می‌کنیم" pop={pop} fontSize={100} color={SKY} />
      {g < B.chAm ? (
        <>
          <StickerChip x={540} y={g < pillAt ? 900 : 730} text="جمله آماده: فعل to be خودش رو داره" bg="#FFFFFF"
            rotate={-2} fontSize={62} scale={popAt(g, B.choose1)} />
          <StickerChip x={540} y={960} text="جای خالی: خودمون انتخاب می‌کنیم" bg={YELLOW}
            rotate={2} fontSize={56} scale={popAt(g, pillAt)} />
          {/* سه انتخاب فعل، قبل از هر ضمیری، چپ‌به‌راست */}
          <div dir="ltr" style={{
            position: 'absolute', left: '50%', top: 1210, transform: 'translate(-50%,-50%)',
            display: 'flex', gap: 34, direction: 'ltr', zIndex: 30,
          }}>
            {['am', 'is', 'are'].map((v, i) => (
              <div key={v} style={{
                fontFamily: EN_FONT, fontSize: 96, fontWeight: 700, color: '#FFFFFF', lineHeight: 1.15,
                backgroundColor: CORAL, border: `10px solid ${INK}`, borderRadius: 999,
                padding: '10px 52px 16px', boxShadow: '12px 12px 0 rgba(16,35,63,0.55)',
                transform: `rotate(${i === 1 ? 2 : -2}deg) scale(${Math.min(1, popAt(g, pillAt + 14 + i * 14))})`,
                opacity: g >= pillAt + 14 + i * 14 ? 1 : 0,
              }}>{v}</div>
            ))}
          </div>
        </>
      ) : null}
      {rows.map((r, i) => {
        const active = g >= r.at;
        const justPicked = active && g < r.at + 55;
        return (
          <div key={i} style={{
            position: 'absolute', left: 540, top: 740 + i * 255, transform: 'translate(-50%,-50%)',
            ...cardShell(920), opacity: active ? 1 : 0,
            border: `10px solid ${justPicked ? CORAL : INK}`,
            boxShadow: justPicked
              ? `0 0 0 8px ${YELLOW}, 14px 14px 0 rgba(16,35,63,0.55)`
              : '14px 14px 0 rgba(16,35,63,0.55)',
          }}>
            <div dir="ltr" style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26, direction: 'ltr',
            }}>
              <span style={{
                fontFamily: EN_FONT, fontSize: 84, fontWeight: 700, color: '#FFFFFF', lineHeight: 1.15,
                backgroundColor: CORAL, border: `8px solid ${INK}`, borderRadius: 999,
                padding: '4px 40px 10px', flexShrink: 0,
                transform: `scale(${justPicked ? 1 + 0.08 * Math.abs(Math.sin((g - r.at) * 0.35)) : 1})`,
              }}>{r.verb}</span>
              <span style={{
                opacity: seg(g, r.at + 6, r.at + 22),
                transform: `translateX(${(1 - seg(g, r.at + 6, r.at + 22)) * 60}px)`,
              }}>
                <PartsRow parts={r.subjects} size={76} />
              </span>
            </div>
            <div style={{ fontFamily: FONT, fontSize: 52, fontWeight: 800, color: INK, direction: 'rtl' }}>{r.fa}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ۸. دو تمرین ترکیبی با مکث واقعی */
export const SceneExercise: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.ex1 + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const second = g >= B.ex2;
  const ansAt = second ? B.ex2ans : B.ex1ans;
  const promptAt = second ? B.ex2 : B.ex1;
  const dots = [0, 1, 2].map((i) => {
    const on = g >= promptAt + 55 + i * 22 && g < ansAt;
    return (
      <div key={i} style={{
        width: 56, height: 56, borderRadius: '50%', backgroundColor: on ? YELLOW : '#FFFFFF',
        border: `7px solid ${INK}`, opacity: on ? 1 : 0.35,
      }} />
    );
  });
  return (
    <AbsoluteFill>
      <Bg id="g9p4v3-ex" top="#7C3AED" bottom="#FF2E63" frame={frame} />
      <StickerTitle text="حالا تو بگو" pop={pop} fontSize={110} color={VIOLET} />
      <StickerChip x={540} y={830} text={second ? 'آیا شما دانش‌آموزید؟' : 'آیا علی بخشنده‌ست؟'}
        bg="#FFFFFF" rotate={-2} fontSize={76} scale={popAt(g, promptAt)} />
      {g < ansAt ? (
        <div style={{
          position: 'absolute', left: '50%', top: 1090, transform: 'translateX(-50%)',
          display: 'flex', gap: 26, direction: 'ltr',
        }}>{dots}</div>
      ) : (
        <FormCard x={560} y={1080} w={880} size={second ? 88 : 100} rotate={-2} scale={Math.min(1, popAt(g, ansAt))} ring={GREEN}
          parts={second
            ? [be('Are'), pro('you'), comp('students'), ink('?')]
            : [be('Is'), pro('Ali'), comp('generous'), ink('?')]}
          fa={second ? 'آیا شما دانش‌آموزید؟' : 'آیا علی بخشنده‌ست؟'} />
      )}
      <Mascot x={140} y={1420} scale={0.55} frame={frame}
        emotion={g >= ansAt ? 'happy' : 'thinking'} pose={g >= ansAt ? 'celebrate' : 'think'} look="right" />
    </AbsoluteFill>
  );
};

/* ۹. جمع‌بندی: قانون + مثال هوک + نقشه تصویری */
export const SceneSummary: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.summary + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  return (
    <AbsoluteFill>
      <Bg id="g9p4v3-sum" top="#6C3CE9" bottom="#00A8FF" frame={frame} />
      <StickerTitle text="یادت بمونه" pop={pop} fontSize={110} color={CORAL} />
      <StickerChip x={540} y={600} text="فعل to be میاد اول، قبل از ضمیر یا اسم" bg={YELLOW}
        rotate={-2} fontSize={52} scale={popAt(g, B.summary)} />
      {g >= B.summary ? (
        <>
          <SwapCard g={g} swapAt={B.sumQ - 36} subject="She" verb="is" tail="kind"
            fa="او مهربانه" faQ="آیا او مهربانه؟" y={915} size={96} />
        </>
      ) : null}
      <MapRows g={g} at={B.summary + 90} y={1080} step={12} compact />
    </AbsoluteFill>
  );
};

/* ۱۰. سؤال کامنت، جواب گفته نمی‌شود */
export const SceneComment: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.comment + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  return (
    <AbsoluteFill>
      <Bg id="g9p4v3-comment" top="#FF2E63" bottom="#FF7A00" frame={frame} />
      <StickerTitle text="نوبت توئه" pop={pop} fontSize={110} color={CORAL} />
      <div style={{
        position: 'absolute', left: 540, top: 850, transform: 'translate(-50%,-50%)', ...cardShell(920),
      }}>
        <div dir="ltr" style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, direction: 'ltr',
          fontFamily: EN_FONT, fontSize: 86, fontWeight: 700,
        }}>
          <span style={{
            display: 'inline-block', width: 190, height: 96, flexShrink: 0, border: `9px dashed ${INK}`,
            borderRadius: 28, backgroundColor: '#FFF3C4',
          }} />
          <span style={{ color: SKY }}>they</span>
          <span style={{ color: AMBER }}>generous</span>
          <span style={{ color: INK }}>?</span>
        </div>
        <div style={{ fontFamily: FONT, fontSize: 58, fontWeight: 800, color: INK, direction: 'rtl', marginTop: 10 }}>
          آیا آن‌ها بخشنده‌ان؟
        </div>
      </div>
      <StickerChip x={540} y={1120} text="کدوم فعل to be میاد؟ جواب رو کامنت کن" bg={YELLOW}
        rotate={-2} fontSize={50} scale={popAt(g, B.comment + 40)} />
          </AbsoluteFill>
  );
};

/* ۱۱. پایان کامل */
export const SceneClosing: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.closing1 + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  return (
    <AbsoluteFill>
      <Bg id="g9p4v3-close" top="#00B8A9" bottom="#6C3CE9" frame={frame} />
      <StickerTitle text="قسمت بعد" pop={pop} fontSize={110} color={TEAL} />
      <FormCard x={540} y={790} w={960} size={70} rotate={-2} scale={popAt(g, B.closing1)}
        parts={[ink('There'), be('is'), ink('/'), ink('There'), be('are')]} fa="با اینا جمله می‌سازیم" />
      {g >= B.closing2 ? (
        <>
          <StickerChip x={380} y={1100} text="لایک کن" bg={YELLOW} rotate={-3}
            fontSize={68} scale={popAt(g, B.closing2)} />
          <StickerChip x={700} y={1100} text="فالو کن" bg="#FFFFFF" rotate={3}
            fontSize={68} scale={popAt(g, B.closing2 + 14)} />
          <div dir="ltr" style={{
            position: 'absolute', left: '50%', top: 1285, transform: 'translate(-50%,-50%)',
            display: 'flex', gap: 28, direction: 'ltr', zIndex: 30,
          }}>
            {['Prospect.pro', 'Pixlod'].map((name, i) => (
              <div key={name} style={{
                fontFamily: EN_FONT, fontSize: 74, fontWeight: 700, color: INK, lineHeight: 1.15,
                backgroundColor: '#FFFFFF', border: `10px solid ${INK}`, borderRadius: 999,
                padding: '14px 42px 18px', whiteSpace: 'nowrap',
                boxShadow: '12px 12px 0 rgba(16,35,63,0.55)',
                transform: `rotate(${i === 0 ? -2 : 2}deg) scale(${Math.min(1, popAt(g, B.closing2 + i * 10))})`,
              }}>{name}</div>
            ))}
          </div>
        </>
      ) : null}
      {g >= B.goodbye ? (
        <StickerChip x={540} y={1475} text="می‌بینمت!" bg={YELLOW} rotate={-2}
          fontSize={84} scale={popAt(g, B.goodbye)} />
      ) : null}
    </AbsoluteFill>
  );
};
