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
import { G9_BEATS as B } from '../storyboard';

const { ink: INK, coral: CORAL, teal: TEAL, yellow: YELLOW, violet: VIOLET, pink: PINK, sky: SKY } =
  BRIGHT_PALETTE;
const GREEN = '#00A344';
const FONT = "'Vazirmatn', system-ui, sans-serif";
/** فونت آموزشی انگلیسی: Andika، حروف واضح برای مبتدی (OFL) */
const EN_FONT = "'Andika', 'Vazirmatn', sans-serif";

/** رنگ ثابت نقش‌ها در کل ریل: ضمیر آبی، فعل to be قرمز، صفت زرد */
export const ROLE = { pronoun: SKY, be: CORAL, adjective: YELLOW } as const;

const seg = (g: number, a: number, b: number): number => rangeMap(g, a, b, 0, 1);
const popAt = (g: number, at: number): number =>
  g < at ? 0 : Math.min(1.12, seg(g, at, at + 12) * 1.12);

const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
    {children}
  </svg>
);

/** کارت کلمه انگلیسی بزرگ با معنی فارسی زیرش */
const WordCard: React.FC<{
  x: number; y: number; w?: number; en: string; fa: string; bg: string;
  color?: string; scale?: number; enSize?: number; faSize?: number; rotate?: number; dim?: boolean;
}> = ({ x, y, w = 400, en, fa, bg, color = '#FFFFFF', scale = 1, enSize = 92, faSize = 52, rotate = 0, dim = false }) => (
  <div
    style={{
      position: 'absolute', left: x, top: y, width: w,
      transform: `translate(-50%,-50%) rotate(${rotate}deg) scale(${scale})`,
      backgroundColor: bg, border: `10px solid ${INK}`, borderRadius: 44,
      boxShadow: '14px 14px 0 rgba(16,35,63,0.55)', padding: '18px 10px 22px',
      textAlign: 'center', opacity: dim ? 0.35 : 1, zIndex: 20, boxSizing: 'border-box',
    }}
  >
    <div dir="ltr" style={{ fontFamily: EN_FONT, fontSize: enSize, fontWeight: 700, color, lineHeight: 1.1, letterSpacing: '0.01em' }}>
      {en}
    </div>
    <div style={{ fontFamily: FONT, fontSize: faSize, fontWeight: 800, color, direction: 'rtl', lineHeight: 1.35 }}>
      {fa}
    </div>
  </div>
);

/** جمله انگلیسی رنگ‌کدشده: ضمیر آبی، فعل قرمز، صفت زرد */
const Sentence: React.FC<{
  x: number; y: number; parts: ReadonlyArray<{ t: string; c: string }>;
  fa: string; scale?: number; size?: number; strike?: boolean;
}> = ({ x, y, parts, fa, scale = 1, size = 104, strike = false }) => (
  <div
    style={{
      position: 'absolute', left: x, top: y, width: 900, boxSizing: 'border-box',
      transform: `translate(-50%,-50%) scale(${scale})`,
      backgroundColor: '#FFFFFF', border: `10px solid ${INK}`, borderRadius: 46,
      boxShadow: '14px 14px 0 rgba(16,35,63,0.55)', padding: '26px 16px 24px',
      textAlign: 'center', zIndex: 20,
    }}
  >
    <div dir="ltr" style={{ fontFamily: EN_FONT, fontSize: size, fontWeight: 700, lineHeight: 1.15, position: 'relative', letterSpacing: '0.01em', whiteSpace: 'nowrap' }}>
      {parts.map((p, i) => (
        <span key={i} style={{ color: p.c, WebkitTextStroke: p.c === YELLOW ? `2px ${INK}` : undefined }}>
          {p.t}{i < parts.length - 1 ? ' ' : ''}
        </span>
      ))}
      {strike ? (
        <div style={{ position: 'absolute', left: '6%', right: '6%', top: '52%', height: 14, backgroundColor: CORAL, borderRadius: 8, transform: 'rotate(-3deg)' }} />
      ) : null}
    </div>
    <div style={{ fontFamily: FONT, fontSize: 56, fontWeight: 800, color: INK, direction: 'rtl', marginTop: 8 }}>
      {fa}
    </div>
  </div>
);

/** چهره ساده برای ضمیرها: پسر، دختر، گروه، گربه */
const Face: React.FC<{ x: number; y: number; kind: 'boy' | 'girl' | 'group' | 'cat'; scale?: number }> = ({ x, y, kind, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {kind === 'group' ? (
      <>
        <circle cx={-52} cy={6} r={44} fill="#FFD9B3" stroke={INK} strokeWidth={7} />
        <circle cx={52} cy={6} r={44} fill="#C68B59" stroke={INK} strokeWidth={7} />
        <circle cx={0} cy={-22} r={50} fill="#FFC79A" stroke={INK} strokeWidth={7} />
        <path d="M -50 -14 A 50 50 0 0 1 50 -14 Q 30 -36 0 -28 Q -32 -38 -50 -14 Z" fill="#3B2A20" />
        <circle cx={-17} cy={-18} r={6} fill={INK} /><circle cx={17} cy={-18} r={6} fill={INK} />
        <path d="M -16 4 Q 0 18 16 4" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      </>
    ) : kind === 'cat' ? (
      <>
        <polygon points="-46,-30 -58,-78 -14,-52" fill="#FF9F2E" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <polygon points="46,-30 58,-78 14,-52" fill="#FF9F2E" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <circle cx={0} cy={0} r={56} fill="#FFB84D" stroke={INK} strokeWidth={7} />
        <circle cx={-20} cy={-8} r={7} fill={INK} /><circle cx={20} cy={-8} r={7} fill={INK} />
        <polygon points="-9,8 9,8 0,20" fill={PINK} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M -58 6 h -30 M -56 22 l -28 10 M 58 6 h 30 M 56 22 l 28 10" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      </>
    ) : (
      <>
        {kind === 'girl' ? <path d="M -58 62 L -58 -18 A 58 58 0 0 1 58 -18 L 58 62 L 34 62 L 34 -6 L -34 -6 L -34 62 Z" fill="#5B3418" stroke={INK} strokeWidth={6} strokeLinejoin="round" /> : null}
        <circle cx={0} cy={0} r={54} fill="#FFD9B3" stroke={INK} strokeWidth={7} />
        {kind === 'boy' ? (
          <path d="M -54 2 A 54 54 0 0 1 54 2 Q 36 -22 12 -14 Q -8 -30 -30 -16 Q -46 -24 -54 2 Z" fill="#22252B" />
        ) : (
          <>
            <path d="M -54 -8 A 54 54 0 0 1 54 -8 L 54 -20 A 54 44 0 0 0 -54 -20 Z" fill="#5B3418" />
            <circle cx={44} cy={-52} r={17} fill={PINK} stroke={INK} strokeWidth={5} />
            <circle cx={44} cy={-52} r={6} fill={YELLOW} />
          </>
        )}
        <circle cx={-19} cy={2} r={6.5} fill={INK} /><circle cx={19} cy={2} r={6.5} fill={INK} />
        <path d="M -17 24 Q 0 40 17 24" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        <circle cx={-34} cy={20} r={9} fill={PINK} opacity={0.65} /><circle cx={34} cy={20} r={9} fill={PINK} opacity={0.65} />
      </>
    )}
  </g>
);

const Mascot: React.FC<{
  x: number; y: number; scale?: number; frame: number;
  emotion?: 'neutral' | 'happy' | 'surprised' | 'confused' | 'thinking' | 'confident' | 'disappointed';
  pose?: 'idle' | 'point' | 'stop' | 'hold' | 'shrug' | 'celebrate' | 'think' | 'push' | 'startle' | 'thumbsUp' | 'cough' | 'peek';
  look?: 'center' | 'left' | 'right' | 'up' | 'down';
}> = ({ x, y, scale = 0.85, frame, emotion = 'happy', pose = 'point', look = 'center' }) => (
  <Svg>
    <ellipse cx={x} cy={y + 8} rx={120 * scale} ry={20} fill="#3B1530" opacity={0.3} />
    <MascotCharacter x={x} y={y + Math.sin(frame * 0.16) * 7} scale={scale} frame={frame + 40} emotion={emotion} pose={pose} look={look} hoodieColor={TEAL} />
  </Svg>
);

/** تزئین نوجوان‌پسند: ستاره، برق و نقطه‌های شناور (پشت کارت‌ها، خوانایی را خراب نمی‌کند) */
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

/* ---------- صحنه ۱: هوک ---------- */
export const SceneHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const g = frame;
  const pop = Math.min(1, 0.9 + springPreset(frame, fps, 0, 'pop') * 0.1);
  const cards = [
    { en: 'am', x: 225, r: -5 }, { en: 'is', x: 540, r: 2 }, { en: 'are', x: 855, r: -3 },
  ];
  return (
    <AbsoluteFill>
      <BrightBackdrop id="g9-hook" top="#6C3CE9" bottom="#FF2E63" accent={YELLOW} frame={frame} seed={31} />
      <Deco frame={frame} seed={7} />
      <Svg><Burst x={500} y={880} r={560} fill={YELLOW} rotate={frame * 0.25} opacity={0.4} /></Svg>
      <div style={{ position: 'absolute', inset: 0, transform: 'translateY(120px)' }}>
        <StickerTitle text="am / is / are" sub="گرامر نهم، درس ۱ — قسمت ۱" pop={pop} fontSize={118} color={CORAL} />
      </div>
      {cards.map((c, i) => (
        <WordCard key={c.en} x={c.x} y={900 + Math.sin(frame * 0.09 + i * 2.1) * 22} w={245}
          en={c.en} fa="؟" bg={ROLE.be} enSize={120} faSize={64} rotate={c.r}
          scale={0.88 + popAt(g, i * 7) * 0.18} />
      ))}
      <StickerChip x={540} y={1150} text="مرحله ۱: از صفر!" bg={YELLOW} rotate={-2} fontSize={54} scale={popAt(g, 26)} />
      <Mascot x={540} y={1545} scale={0.88} frame={frame} emotion="confused" pose="shrug" look="up" />
    </AbsoluteFill>
  );
};

/* ---------- صحنه ۲: ضمیر یعنی چه ---------- */
export const ScenePronounDef: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const g = B.pronounDef + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const swap = seg(g, B.aliExample, B.aliExample + 26);
  return (
    <AbsoluteFill>
      <BrightBackdrop id="g9-def" top="#00A8FF" bottom="#6C3CE9" accent={YELLOW} frame={frame} seed={32} />
      <Deco frame={frame} seed={7} />
      <StickerTitle text="ضمیر یعنی چی؟" sub="کلمه‌ای که جای اسم میاد" pop={pop} fontSize={112} color={SKY} />
      <Svg>
        <Face x={285} y={745} kind="boy" scale={1.5} />
        <path d="M 492 1030 H 575" fill="none" stroke="#FFFFFF" strokeWidth={16} strokeLinecap="round" />
        <polygon points="612,1030 562,1000 562,1060" fill="#FFFFFF" />
      </Svg>
      <WordCard x={285} y={1030} w={380} en="Ali" fa="علی" bg="#FFFFFF" color={INK} enSize={104}
        scale={1 - swap * 0.25} dim={swap > 0.5} rotate={-3} />
      <WordCard x={795} y={1030} w={330} en="he" fa="او" bg={ROLE.pronoun} enSize={118}
        scale={0.6 + swap * 0.5} rotate={3} />
      <Mascot x={185} y={1410} scale={0.62} frame={frame} emotion="confident" pose="point" look="right" />
    </AbsoluteFill>
  );
};

/* ---------- صحنه ۳: هفت ضمیر ---------- */
const PRONOUNS = [
  { en: 'I', fa: 'من', at: () => B.pI, kind: null },
  { en: 'you', fa: 'تو / شما', at: () => B.pYou, kind: null },
  { en: 'he', fa: 'او (پسر)', at: () => B.pHe, kind: 'boy' as const },
  { en: 'she', fa: 'او (دختر)', at: () => B.pShe, kind: 'girl' as const },
  { en: 'it', fa: 'آن (چیز/حیوان)', at: () => B.pIt, kind: 'cat' as const },
  { en: 'we', fa: 'ما', at: () => B.pWe, kind: 'group' as const },
  { en: 'they', fa: 'آن‌ها', at: () => B.pThey, kind: 'group' as const },
];
export const ScenePronouns: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const g = B.pronouns + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const pos = [
    [280, 620], [760, 620], [280, 845], [760, 845], [280, 1070], [760, 1070], [520, 1295],
  ] as const;
  const active = PRONOUNS.reduce((acc, p, i) => (g >= p.at() ? i : acc), 0);
  return (
    <AbsoluteFill>
      <BrightBackdrop id="g9-pron" top="#00B8A9" bottom="#0077C8" accent={YELLOW} frame={frame} seed={33} />
      <Deco frame={frame} seed={7} />
      <StickerTitle text="ضمیرها اینان" sub="هفت‌تا، همین!" pop={pop} fontSize={108} color={TEAL} />
      {PRONOUNS.map((p, i) => (
        <WordCard key={p.en} x={pos[i][0]} y={pos[i][1]} w={i === 6 ? 430 : 380}
          en={p.en} fa={p.fa} bg={i === active ? ROLE.pronoun : '#FFFFFF'}
          color={i === active ? '#FFFFFF' : INK} enSize={88} faSize={46}
          scale={popAt(g, p.at()) * (i === active ? 1.06 : 0.94)}
          rotate={i % 2 === 0 ? -2 : 2} dim={g < p.at()} />
      ))}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, zIndex: 25, pointerEvents: 'none' }}>
        {PRONOUNS.map((p, i) =>
          p.kind && g >= p.at() ? (
            <Face key={p.en} x={pos[i][0] + 155} y={pos[i][1] - 98} kind={p.kind} scale={0.55} />
          ) : null
        )}
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- صحنه ۴: to be و سه شکل + نقشه ---------- */
const MapRow: React.FC<{ y: number; left: string; right: string; fa: string; scale: number; highlight?: boolean; faSize?: number; enSize?: number }> = ({ y, left, right, fa, scale, highlight = false, faSize = 44, enSize = 62 }) => (
  <div style={{
    position: 'absolute', left: 540, top: y, width: 920, boxSizing: 'border-box', direction: 'ltr',
    transform: `translate(-50%,-50%) scale(${scale})`,
    backgroundColor: highlight ? YELLOW : '#FFFFFF', border: `8px solid ${INK}`, borderRadius: 36,
    boxShadow: '12px 12px 0 rgba(16,35,63,0.45)', padding: '14px 30px 18px', zIndex: 20,
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
  }}>
    <div dir="ltr" style={{ fontFamily: EN_FONT, fontSize: enSize, fontWeight: 700, lineHeight: 1.1, whiteSpace: 'nowrap', letterSpacing: '0.01em' }}>
      <span style={{ color: ROLE.pronoun }}>{left}</span>
      <span style={{ color: INK }}> → </span>
      <span style={{ color: ROLE.be }}>{right}</span>
    </div>
    <div style={{ fontFamily: FONT, fontSize: faSize, fontWeight: 800, color: INK, direction: 'rtl', whiteSpace: 'nowrap' }}>{fa}</div>
  </div>
);

export const SceneToBe: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const g = B.toBe + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const trap = g >= B.youTrap;
  return (
    <AbsoluteFill>
      <BrightBackdrop id="g9-tobe" top="#FF7A2D" bottom="#FF2E63" accent={YELLOW} frame={frame} seed={34} />
      <Deco frame={frame} seed={7} />
      <StickerTitle text="فعل to be" sub="یعنی «بودن»" pop={pop} fontSize={112} color={CORAL} />
      <MapRow y={665} left="I" right="am" fa="من هستم" scale={popAt(g, B.mapAm)} />
      <MapRow y={895} left="he / she / it" right="is" fa="او / آن است" scale={popAt(g, B.mapIs)} />
      <MapRow y={1125} left="we / you / they" right="are" fa="هستیم، هستید، هستند" faSize={30} enSize={48} scale={popAt(g, B.mapAre)} highlight={trap} />
      <Mascot x={150} y={1395} scale={0.6} frame={frame} emotion={trap ? 'confident' : 'thinking'} pose="point" look="up" />
      {trap ? (
        <StickerChip x={610} y={1300} text="همیشه are با you میاد!" bg={CORAL} color="#FFFFFF" rotate={-2} fontSize={54} scale={popAt(g, B.youTrap)} />
      ) : null}
    </AbsoluteFill>
  );
};

/* ---------- صحنه ۵: الگوی جمله + سه مثال ---------- */
export const ScenePattern: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const g = B.pattern + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const examples = [
    { at: B.exHappy, parts: [{ t: 'I', c: ROLE.pronoun }, { t: 'am', c: ROLE.be }, { t: 'happy.', c: '#B8860B' }], fa: 'من خوشحالم.  happy = خوشحال' },
    { at: B.exKind, parts: [{ t: 'She', c: ROLE.pronoun }, { t: 'is', c: ROLE.be }, { t: 'kind.', c: '#B8860B' }], fa: 'او مهربان است.  kind = مهربان' },
    { at: B.exClever, parts: [{ t: 'They', c: ROLE.pronoun }, { t: 'are', c: ROLE.be }, { t: 'clever.', c: '#B8860B' }], fa: 'آن‌ها باهوش‌اند.  clever = باهوش' },
  ];
  const current = examples.reduce((acc, e, i) => (g >= e.at ? i : acc), -1);
  return (
    <AbsoluteFill>
      <BrightBackdrop id="g9-pat" top="#6C3CE9" bottom="#00A8FF" accent={YELLOW} frame={frame} seed={35} />
      <Deco frame={frame} seed={7} />
      <StickerTitle text="جمله چطور ساخته می‌شه؟" pop={pop} fontSize={76} color={VIOLET} />
      <div style={{ position: 'absolute', left: 540, top: 640, transform: 'translate(-50%,-50%)', display: 'flex', gap: 12, direction: 'ltr', zIndex: 20 }}>
        {[
          { t: 'ضمیر', bg: ROLE.pronoun, c: '#FFFFFF', at: B.patPronoun },
          { t: 'am / is / are', bg: ROLE.be, c: '#FFFFFF', at: B.patBe },
          { t: 'صفت', bg: YELLOW, c: INK, at: B.patAdj },
        ].map((c, ci) => (
          <React.Fragment key={c.t}>
          {ci > 0 ? (
            <div style={{ alignSelf: 'center', fontFamily: EN_FONT, fontSize: 64, fontWeight: 700, color: '#FFFFFF', textShadow: `4px 4px 0 ${INK}` }}>+</div>
          ) : null}
          <div style={{
            backgroundColor: c.bg, color: c.c, border: `7px solid ${INK}`, borderRadius: 999,
            padding: '12px 28px 18px', fontSize: 54, fontWeight: 900,
            boxShadow: '10px 10px 0 rgba(16,35,63,0.4)', whiteSpace: 'nowrap',
            transform: `scale(${popAt(g, c.at)})`, opacity: g >= c.at ? 1 : 0.25,
            fontFamily: c.t === 'am / is / are' ? EN_FONT : FONT,
          }}>{c.t}</div>
          </React.Fragment>
        ))}
      </div>
      <StickerChip x={540} y={790} text="صفت = کلمه‌ای که ویژگی رو می‌گه" bg="#FFFFFF" fontSize={48} scale={popAt(g, B.patAdjDef)} />
      {current >= 0 ? (
        <Sentence x={540} y={1120} parts={examples[current].parts} fa={examples[current].fa}
          scale={popAt(g, examples[current].at)} size={98} />
      ) : null}
      <Mascot x={185} y={1545} scale={0.58} frame={frame} emotion="happy" pose="point" look="right" />
    </AbsoluteFill>
  );
};

/* ---------- صحنه ۶: اسم‌ها و it ---------- */
export const SceneNames: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const g = B.names + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const stage = g >= B.itRed ? 2 : g >= B.twoNames ? 1 : 0;
  return (
    <AbsoluteFill>
      <BrightBackdrop id="g9-names" top="#00B8A9" bottom="#6C3CE9" accent={YELLOW} frame={frame} seed={36} />
      <Deco frame={frame} seed={7} />
      <StickerTitle text={stage === 2 ? 'برای چیز: it is' : stage === 1 ? 'دو اسم با هم: are' : 'اسم یه نفر: is'}
        pop={pop} fontSize={96} color={TEAL} />
      <Svg>
        {stage === 0 ? <Face x={540} y={700} kind="boy" scale={1.6} /> : null}
        {stage === 1 ? (<><Face x={400} y={700} kind="boy" scale={1.45} /><Face x={680} y={700} kind="boy" scale={1.45} /></>) : null}
        {stage === 2 ? (
          <g transform="translate(540 700)">
            <rect x={-130} y={-110} width={260} height={220} rx={28} fill="#FF2E2E" stroke={INK} strokeWidth={9} />
            <path d="M -130 -40 h 260 M 0 -110 v 220" stroke={INK} strokeWidth={8} />
            <circle cx={-42} cy={28} r={10} fill="#FFFFFF" /><circle cx={42} cy={28} r={10} fill="#FFFFFF" />
            <path d="M -34 62 Q 0 86 34 62" fill="none" stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" />
          </g>
        ) : null}
      </Svg>
      {stage === 0 ? (
        <Sentence x={540} y={1080} parts={[{ t: 'Ali', c: ROLE.pronoun }, { t: 'is', c: ROLE.be }, { t: 'clever.', c: '#B8860B' }]}
          fa="علی باهوش است." scale={popAt(g, B.oneName)} size={100} />
      ) : null}
      {stage === 1 ? (
        <Sentence x={540} y={1080} parts={[{ t: 'Ali and Reza', c: ROLE.pronoun }, { t: 'are', c: ROLE.be }, { t: 'clever.', c: '#B8860B' }]}
          fa="علی و رضا باهوش‌اند." scale={popAt(g, B.twoNames)} size={72} />
      ) : null}
      {stage === 2 ? (
        <Sentence x={540} y={1080} parts={[{ t: 'It', c: ROLE.pronoun }, { t: 'is', c: ROLE.be }, { t: 'red.', c: '#B8860B' }]}
          fa="آن قرمز است.  red = قرمز" scale={popAt(g, B.itRed)} size={100} />
      ) : null}
      <Mascot x={185} y={1510} scale={0.62} frame={frame} emotion="confident" pose="point" look="right" />
    </AbsoluteFill>
  );
};

/* ---------- صحنه ۷: اشتباه رایج ---------- */
export const SceneMistake: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const g = B.mistake + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const fixed = g >= B.mistakeFix;
  return (
    <AbsoluteFill>
      <BrightBackdrop id="g9-mist" top="#FF2E63" bottom="#6C3CE9" accent={YELLOW} frame={frame} seed={37} />
      <Deco frame={frame} seed={7} />
      <StickerTitle text="اشتباه رایج!" sub="مواظب باش" pop={pop} fontSize={112} color={CORAL} />
      <Sentence x={540} y={800} parts={[{ t: 'I', c: ROLE.pronoun }, { t: 'is', c: ROLE.be }, { t: 'happy.', c: '#B8860B' }]}
        fa="غلطه!" scale={popAt(g, B.mistakeWrong)} size={100} strike={g >= B.mistakeWrong + 14} />
      <Svg>
        {g >= B.mistakeWrong + 14 ? <StatusStamp x={905} y={600} status="bad" scale={popAt(g, B.mistakeWrong + 14)} /> : null}
        {fixed ? <StatusStamp x={905} y={1020} status="good" scale={popAt(g, B.mistakeFix)} /> : null}
      </Svg>
      {fixed ? (
        <Sentence x={540} y={1220} parts={[{ t: 'I', c: ROLE.pronoun }, { t: 'am', c: ROLE.be }, { t: 'happy.', c: '#B8860B' }]}
          fa="با I فقط am میاد." scale={popAt(g, B.mistakeFix)} size={100} />
      ) : null}
      <Mascot x={540} y={1520} scale={0.8} frame={frame}
        emotion={fixed ? 'happy' : 'surprised'} pose={fixed ? 'thumbsUp' : 'stop'} look="up" />
    </AbsoluteFill>
  );
};

/* ---------- صحنه ۸: تمرین ---------- */
export const SceneExercise: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const g = B.exercise + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const revealed = g >= B.exerciseAnswer;
  const dots = Math.min(3, Math.max(0, Math.floor((g - B.exercisePause) / 22) + 1));
  return (
    <AbsoluteFill>
      <BrightBackdrop id="g9-ex" top="#FF7A2D" bottom="#FFC400" accent={CORAL} frame={frame} seed={38} />
      <Deco frame={frame} seed={7} />
      <StickerTitle text={revealed ? 'آفرین!' : 'حالا تو بگو!'} sub={revealed ? 'is درسته' : 'am / is / are'}
        pop={pop} fontSize={112} color={CORAL} />
      <Svg><Face x={540} y={680} kind="girl" scale={1.5} /></Svg>
      <Sentence x={540} y={1020}
        parts={[{ t: 'She', c: ROLE.pronoun }, { t: revealed ? 'is' : '___', c: ROLE.be }, { t: 'kind.', c: '#B8860B' }]}
        fa={revealed ? 'او مهربان است.' : 'کدوم رو می‌ذاری؟'} scale={1} size={110} />
      <div style={{ position: 'absolute', left: 540, top: 1300, transform: 'translate(-50%,-50%)', display: 'flex', gap: 22, zIndex: 20, direction: 'ltr' }}>
        {['am', 'is', 'are'].map((w) => {
          const isAnswer = revealed && w === 'is';
          return (
            <div key={w} dir="ltr" style={{
              backgroundColor: isAnswer ? GREEN : '#FFFFFF', color: isAnswer ? '#FFFFFF' : INK,
              border: `8px solid ${INK}`, borderRadius: 999, padding: '10px 52px 16px',
              fontFamily: EN_FONT, fontSize: 84, fontWeight: 700,
              boxShadow: '10px 10px 0 rgba(16,35,63,0.4)',
              opacity: revealed && !isAnswer ? 0.35 : 1,
              transform: `scale(${isAnswer ? 1.18 : revealed ? 1 : 1 + Math.sin(frame * 0.22 + w.length) * 0.045})`,
            }}>{w}</div>
          );
        })}
      </div>
      {revealed ? (
        <Svg>
          <Burst x={540} y={1020} r={350} fill={YELLOW} rotate={frame * 0.6} opacity={0.35} />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const a = (i / 8) * Math.PI * 2;
            const d = 240 + ((frame * 7 + i * 60) % 260);
            return <circle key={i} cx={540 + Math.cos(a) * d} cy={1020 + Math.sin(a) * d * 0.72} r={15}
              fill={[CORAL, TEAL, YELLOW, VIOLET][i % 4]} stroke={INK} strokeWidth={4} />;
          })}
        </Svg>
      ) : null}
      {!revealed && g >= B.exercisePause ? (
        <div style={{ position: 'absolute', left: 540, top: 1470, transform: 'translate(-50%,-50%)', display: 'flex', gap: 26, zIndex: 20, direction: 'ltr' }}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{
              width: 44, height: 44, borderRadius: 999, border: `6px solid ${INK}`,
              backgroundColor: i < dots ? CORAL : '#FFFFFF',
            }} />
          ))}
        </div>
      ) : null}
      <Mascot x={175} y={760} scale={0.62} frame={frame}
        emotion={revealed ? 'happy' : 'thinking'} pose={revealed ? 'celebrate' : 'think'} look="right" />
    </AbsoluteFill>
  );
};

/* ---------- صحنه ۹: جمع‌بندی ---------- */
export const SceneSummary: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const g = B.summary + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  return (
    <AbsoluteFill>
      <BrightBackdrop id="g9-sum" top="#6C3CE9" bottom="#FF2E63" accent={YELLOW} frame={frame} seed={39} />
      <Deco frame={frame} seed={7} />
      <StickerTitle text="جمع‌بندی قسمت ۱" pop={pop} fontSize={104} color={VIOLET} />
      <MapRow y={620} left="I" right="am" fa="من هستم" scale={popAt(g, B.sumAm)} />
      <MapRow y={850} left="he / she / it" right="is" fa="او / آن است" scale={popAt(g, B.sumIs)} />
      <MapRow y={1080} left="we / you / they" right="are" fa="هستیم، هستید، هستند" faSize={30} enSize={48} scale={popAt(g, B.sumAre)} />
      <Mascot x={140} y={1510} scale={0.62} frame={frame} emotion="happy" pose="celebrate" look="right" />
    </AbsoluteFill>
  );
};

/* ---------- صحنه ۱۰: سؤال کامنتی (جواب عمداً گفته نمی‌شود) ---------- */
export const SceneComment: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const g = B.commentQ + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  return (
    <AbsoluteFill>
      <BrightBackdrop id="g9-comment" top="#FF7A2D" bottom="#FF2E63" accent={YELLOW} frame={frame} seed={40} />
      <Deco frame={frame} seed={7} />
      <StickerTitle text="نوبت توئه!" sub="جواب رو کامنت کن" pop={pop} fontSize={118} color={CORAL} />
      <Sentence x={540} y={770}
        parts={[{ t: 'You', c: ROLE.pronoun }, { t: '___', c: ROLE.be }, { t: 'clever.', c: '#B8860B' }]}
        fa="جای خالی رو پر کن!  clever = باهوش" scale={popAt(g, B.cqSentence)} size={112} />
      <div style={{ position: 'absolute', left: 540, top: 1045, transform: 'translate(-50%,-50%)', display: 'flex', gap: 22, zIndex: 20, direction: 'ltr' }}>
        {['am', 'is', 'are'].map((w, i) => (
          <div key={w} dir="ltr" style={{
            backgroundColor: '#FFFFFF', color: INK,
            border: `8px solid ${INK}`, borderRadius: 999, padding: '10px 52px 16px',
            fontFamily: EN_FONT, fontSize: 84, fontWeight: 700,
            boxShadow: '10px 10px 0 rgba(16,35,63,0.4)',
            transform: `scale(${popAt(g, B.cqOptions + i * 6) * (1 + Math.sin(frame * 0.22 + i * 2.1) * 0.045)})`,
          }}>{w}</div>
        ))}
      </div>
      {g >= B.cqComment ? (
        <Svg>
          <g transform={`translate(570 ${1245 + Math.sin(frame * 0.18) * 10}) scale(${popAt(g, B.cqComment)})`}>
            <rect x={-250} y={-78} width={500} height={140} rx={52} fill="#FFFFFF" stroke={INK} strokeWidth={9} />
            <polygon points="-40,58 30,58 -18,128" fill="#FFFFFF" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
            <rect x={-38} y={44} width={78} height={26} fill="#FFFFFF" />
            {[-120, 0, 120].map((cx, i) => (
              <circle key={cx} cx={cx} cy={-8} r={27} fill={[CORAL, TEAL, YELLOW][i]} stroke={INK} strokeWidth={6} />
            ))}
          </g>
        </Svg>
      ) : null}
      <Mascot x={150} y={1330} scale={0.55} frame={frame} emotion="confident" pose="point" look="right" />
    </AbsoluteFill>
  );
};

/* ---------- صحنه ۱۱: لایک و فالو ---------- */
export const SceneClosing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const g = B.closing + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const heartScale = popAt(g, B.clLike + 4) * (1 + Math.sin(frame * 0.28) * 0.07);
  return (
    <AbsoluteFill>
      <BrightBackdrop id="g9-closing" top="#6C3CE9" bottom="#00A8FF" accent={YELLOW} frame={frame} seed={41} />
      <Deco frame={frame} seed={7} />
      <StickerTitle text="قسمت ۲: شکل کوتاه" sub="یا همان مخفف" pop={pop} fontSize={86} color={VIOLET} />
      <div style={{ position: 'absolute', left: '50%', top: 955, transform: `translate(-50%,-50%) scale(${popAt(g, B.closing + 18)})`, display: 'flex', gap: 22, direction: 'ltr', zIndex: 20 }}>
        {["I'm", "she's", "they're"].map((w) => (
          <div key={w} dir="ltr" style={{ backgroundColor: '#FFFFFF', color: INK, border: `8px solid ${INK}`, borderRadius: 999, padding: '8px 44px 14px', fontFamily: EN_FONT, fontSize: 72, fontWeight: 700, boxShadow: '10px 10px 0 rgba(16,35,63,0.4)', whiteSpace: 'nowrap' }}>{w}</div>
        ))}
      </div>
      <Svg>
        <g transform={`translate(340 760) scale(${heartScale})`}>
          <path d="M 0 95 C -150 -10 -105 -135 -38 -135 C -12 -135 0 -118 0 -100 C 0 -118 12 -135 38 -135 C 105 -135 150 -10 0 95 Z"
            fill="#FF2E63" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <ellipse cx={-52} cy={-78} rx={26} ry={15} fill="#FFFFFF" opacity={0.75} transform="rotate(-28 -52 -78)" />
        </g>
      </Svg>
      <StickerChip x={700} y={760} text="لایک کن" bg="#FF2E63" color="#FFFFFF" rotate={-2} fontSize={72} scale={popAt(g, B.clLike + 10)} />
      {g >= B.clFollow ? (
        <>
          <div style={{
            position: 'absolute', left: 540, top: 1175, transform: `translate(-50%,-50%) scale(${popAt(g, B.clFollow)})`,
            display: 'flex', alignItems: 'center', gap: 20, direction: 'rtl', zIndex: 20,
            backgroundColor: SKY, border: `9px solid ${INK}`, borderRadius: 999,
            boxShadow: '12px 12px 0 rgba(16,35,63,0.45)', padding: '16px 64px 24px',
          }}>
            <span style={{ fontFamily: FONT, fontSize: 80, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.1 }}>فالو کن</span>
            <span style={{
              width: 64, height: 64, borderRadius: 999, backgroundColor: '#FFFFFF', border: `6px solid ${INK}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: EN_FONT, fontSize: 56, fontWeight: 700, color: INK, lineHeight: 1,
            }}>+</span>
          </div>
          <div style={{
            position: 'absolute', left: '50%', top: 1300, transform: `translate(-50%,-50%) scale(${popAt(g, B.clFollow + 16)})`,
            display: 'flex', gap: 26, direction: 'ltr', zIndex: 20,
          }}>
            {['Prospect.pro', 'Pixlod'].map((name) => (
              <div key={name} style={{
                backgroundColor: '#FFFFFF', border: `8px solid ${INK}`, borderRadius: 999,
                padding: '4px 34px 12px', fontFamily: EN_FONT, fontSize: 54, fontWeight: 700,
                color: INK, direction: 'ltr', whiteSpace: 'nowrap',
                boxShadow: '10px 10px 0 rgba(16,35,63,0.45)',
              }}>{name}</div>
            ))}
          </div>
        </>
      ) : null}
      {g >= B.goodbye ? (
        <StickerChip x={770} y={1448} text="می‌بینمت!" bg="#FF2E63" color="#FFFFFF" rotate={2} fontSize={64} scale={popAt(g, B.goodbye)} />
      ) : null}
      <Mascot x={130} y={1560} scale={0.52} frame={frame} emotion="happy" pose="celebrate" look="right" />
    </AbsoluteFill>
  );
};
