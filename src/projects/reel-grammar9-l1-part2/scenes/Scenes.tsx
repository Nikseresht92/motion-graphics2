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
import { G9P2_BEATS as B } from '../storyboard';

const { ink: INK, coral: CORAL, teal: TEAL, yellow: YELLOW, violet: VIOLET, pink: PINK, sky: SKY } =
  BRIGHT_PALETTE;
const GREEN = '#00A344'; void GREEN;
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
  x: number; y: number; parts: ReadonlyArray<{ t: string; c: string; joinNext?: boolean }>;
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
          {p.t}{i < parts.length - 1 && !p.joinNext ? ' ' : ''}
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

void Face;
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


/* ===== قسمت ۲: شکل کوتاه (کامل ولی حساب‌شده) ===== */
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/** موشن تبدیل: حرف حذف‌شونده کامل می‌رود، بعد آپاستروف می‌نشیند و دو کلمه می‌چسبند. */
const Transform: React.FC<{
  g: number; at: number; pronoun: string; verb: string; meaning: string;
  x?: number; y?: number; size?: number; showMeaningFrom?: number;
}> = ({ g, at, pronoun, verb, meaning, x = 540, y = 760, size = 150, showMeaningFrom }) => {
  const del = clamp01(seg(g, at + 8, at + 22)); // حرف می‌رود
  const apo = clamp01(seg(g, at + 25, at + 34)); // بعد آپاستروف می‌آید
  const join = clamp01(seg(g, at + 26, at + 40)); // چسبیدن
  const rest = verb.slice(1);
  const gap = (1 - join) * size * 0.34;
  const meaningAt = showMeaningFrom ?? at + 40;
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: 'translate(-50%,-50%)', textAlign: 'center', zIndex: 20 }}>
      <div dir="ltr" style={{
        fontFamily: EN_FONT, fontSize: size, fontWeight: 700, lineHeight: 1.1, whiteSpace: 'nowrap',
        backgroundColor: '#FFFFFF', border: `10px solid ${INK}`, borderRadius: 48,
        boxShadow: '14px 14px 0 rgba(16,35,63,0.55)', padding: '18px 44px 22px', boxSizing: 'border-box',
      }}>
        <span style={{ color: ROLE.pronoun }}>{pronoun}</span>
        <span style={{ display: 'inline-block', width: gap }} />
        <span style={{
          display: 'inline-block', color: CORAL, opacity: 1 - del,
          transform: `translateY(${-del * 120}px) rotate(${-del * 24}deg) scale(${1 - del * 0.4})`,
          width: `${(1 - del) * size * 0.62}px`, overflow: 'visible', textAlign: 'center',
        }}>{verb[0]}</span>
        <span style={{
          display: 'inline-block', color: CORAL, opacity: apo,
          transform: `translateY(${(1 - apo) * -70}px) scale(${0.6 + apo * 0.55})`,
          width: apo > 0 ? `${size * 0.3}px` : 0, overflow: 'visible', textAlign: 'center',
        }}>'</span>
        <span style={{ color: ROLE.be }}>{rest}</span>
      </div>
      <div style={{
        fontFamily: FONT, fontSize: 56, fontWeight: 800, color: '#FFFFFF', direction: 'rtl', marginTop: 18,
        opacity: clamp01(seg(g, meaningAt, meaningAt + 10)),
        backgroundColor: 'rgba(16,35,63,0.72)', borderRadius: 999, padding: '2px 36px 10px', display: 'inline-block',
      }}>{meaning}</div>
    </div>
  );
};

const PatternChip: React.FC<{ g: number; at: number; text: string; y?: number }> = ({ g, at, text, y = 1180 }) => (
  <div dir="ltr" style={{
    position: 'absolute', left: 540, top: y, transform: `translate(-50%,-50%) rotate(-2deg) scale(${popAt(g, at)})`,
    backgroundColor: YELLOW, border: `8px solid ${INK}`, borderRadius: 999, padding: '8px 42px 14px',
    fontFamily: EN_FONT, fontSize: 72, fontWeight: 700, color: CORAL, zIndex: 25, whiteSpace: 'nowrap',
    boxShadow: '10px 10px 0 rgba(16,35,63,0.55)',
  }}>{text}</div>
);


const Bg: React.FC<{ id: string; top: string; bottom: string; frame: number; seed?: number }> = ({ id, top, bottom, frame, seed = 7 }) => (
  <>
    <BrightBackdrop id={id} top={top} bottom={bottom} accent={YELLOW} frame={frame} seed={seed + 40} />
    <Deco frame={frame} seed={seed} />
  </>
);

/* ۱. هوک */
/* ===== قسمت ۲ نسخه دوفازی: اول فرم، بعد جمله ===== */
const P1_IS = [
  { pronoun: 'he', meaning: 'او است (پسر)', full: B.heFull },
  { pronoun: 'she', meaning: 'او است (دختر)', full: B.sheFull },
  { pronoun: 'it', meaning: 'آن است', full: B.itFull },
] as const;
const P1_ARE = [
  { pronoun: 'we', meaning: 'ما هستیم', full: B.weFull },
  { pronoun: 'you', meaning: 'تو هستی / شما هستید', full: B.youFull },
  { pronoun: 'they', meaning: 'آن‌ها هستند', full: B.theyFull },
] as const;

export const SceneHook: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = frame;
  const pop = Math.min(1, 0.9 + springPreset(frame, fps, 0, 'pop') * 0.1);
  return (
    <AbsoluteFill>
      <Bg id="g9p2-hook" top="#6C3CE9" bottom="#FF2E63" frame={frame} />
      <Svg><Burst x={500} y={850} r={560} fill={YELLOW} rotate={frame * 0.25} opacity={0.4} /></Svg>
      <div style={{ position: 'absolute', inset: 0, transform: 'translateY(110px)' }}>
        <StickerTitle text="I'm یعنی چی؟" sub="شکل کوتاه، یا همان مخفف" pop={pop} fontSize={124} color={CORAL} />
      </div>
      <WordCard x={540} y={880} w={430} en="I'm" fa="مخفف" bg={ROLE.be} enSize={150} faSize={60} rotate={-3} scale={0.9 + popAt(g, 6) * 0.16} />
      {g >= B.plan ? (
        <>
          <StickerChip x={320} y={1200} text="۱. فرم‌ها" bg={YELLOW} rotate={-3} fontSize={62} scale={popAt(g, B.plan)} />
          <StickerChip x={760} y={1200} text="۲. جمله‌ها" bg="#FFFFFF" rotate={3} fontSize={62} scale={popAt(g, B.plan + 26)} />
        </>
      ) : g >= B.recap ? (
        <Sentence x={540} y={1200} size={92} scale={popAt(g, B.recap)}
          parts={[{ t: 'I', c: ROLE.pronoun }, { t: 'am', c: ROLE.be }]} fa="من هستم" />
      ) : null}
      {g < B.recap ? <Mascot x={540} y={1560} scale={0.8} frame={frame} emotion="confused" pose="shrug" look="up" /> : null}
    </AbsoluteFill>
  );
};

export const SceneApostrophe: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.apostrophe + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  return (
    <AbsoluteFill>
      <Bg id="g9p2-apo" top="#00A8FF" bottom="#6C3CE9" frame={frame} />
      <StickerTitle text="آپاستروف یعنی چی؟" sub="نشانه‌ی حرف حذف‌شده" pop={pop} fontSize={104} color={SKY} />
      <Transform g={g} at={B.letterGone - 20} pronoun="I" verb="am" meaning="من هستم" y={820} size={170} />
      <StickerChip x={540} y={1210} text="حرف می‌رود، آپاستروف می‌نشیند" bg={YELLOW} rotate={-2} fontSize={50} scale={popAt(g, B.letterGone + 36)} />
      <Mascot x={200} y={1480} scale={0.68} frame={frame} emotion="confident" pose="point" look="right" />
    </AbsoluteFill>
  );
};

const Phase1Group: React.FC<{
  g: number; frame: number; title: string; sub: string; verb: string; pattern: string; patternAt: number;
  items: readonly { pronoun: string; meaning: string; full: number }[]; bgTop: string; bgBottom: string; color: string; id: string;
}> = ({ g, frame, title, sub, verb, pattern, patternAt, items, bgTop, bgBottom, color, id }) => {
  const { fps } = useVideoConfig();
  const pop = springPreset(frame, fps, 0, 'pop');
  let idx = 0;
  items.forEach((it, i) => { if (g >= it.full) idx = i; });
  const item = items[idx];
  return (
    <AbsoluteFill>
      <Bg id={id} top={bgTop} bottom={bgBottom} frame={frame} />
      <StickerTitle text={title} sub={sub} pop={pop} fontSize={112} color={color} />
      <Transform key={item.pronoun} g={g} at={item.full} pronoun={item.pronoun} verb={verb} meaning={item.meaning} y={800} size={160} />
      <PatternChip g={g} at={patternAt} text={pattern} y={1170} />
      <Mascot x={150} y={1470} scale={0.55} frame={frame} emotion="happy" pose="point" look="right" />
    </AbsoluteFill>
  );
};

export const SceneP1Am: React.FC = () => {
  const frame = useCurrentFrame(); const g = B.p1Am + frame;
  return <Phase1Group g={g} frame={frame} id="g9p2-p1am" title="گروه am" sub="مرحله ۱: فقط فرم" verb="am"
    pattern="am → 'm" patternAt={B.amPattern} bgTop="#FF2E63" bgBottom="#6C3CE9" color={CORAL}
    items={[{ pronoun: 'I', meaning: 'من هستم', full: B.amFull }]} />;
};
export const SceneP1Is: React.FC = () => {
  const frame = useCurrentFrame(); const g = B.p1Is + frame;
  return <Phase1Group g={g} frame={frame} id="g9p2-p1is" title="گروه is" sub="مرحله ۱: فقط فرم" verb="is"
    pattern="is → 's" patternAt={B.isPattern} bgTop="#00B8A9" bgBottom="#0077C8" color={TEAL} items={P1_IS} />;
};
export const SceneP1Are: React.FC = () => {
  const frame = useCurrentFrame(); const g = B.p1Are + frame;
  return <Phase1Group g={g} frame={frame} id="g9p2-p1are" title="گروه are" sub="مرحله ۱: فقط فرم" verb="are"
    pattern="are → 're" patternAt={B.arePattern} bgTop="#0077C8" bgBottom="#6C3CE9" color={SKY} items={P1_ARE} />;
};

const RECAP7 = [
  { t: "I'm", at: B.r0 }, { t: "he's", at: B.r1 }, { t: "she's", at: B.r2 }, { t: "it's", at: B.r3 },
  { t: "we're", at: B.r4 }, { t: "you're", at: B.r5 }, { t: "they're", at: B.r6 },
] as const;
export const SceneRecap7: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.recap7 + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  return (
    <AbsoluteFill>
      <Bg id="g9p2-recap" top="#6C3CE9" bottom="#FF2E63" frame={frame} />
      <StickerTitle text="هر هفت مخفف!" sub="مرحله ۱ تموم شد" pop={pop} fontSize={112} color={VIOLET} />
      <div dir="ltr" style={{
        position: 'absolute', left: '50%', top: 900, transform: 'translate(-50%,-50%)',
        display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 26, width: 960, zIndex: 20,
      }}>
        {RECAP7.map((r) => {
          const [pro, rest] = r.t.split("'");
          return (
            <div key={r.t} dir="ltr" style={{
              backgroundColor: '#FFFFFF', border: `8px solid ${INK}`, borderRadius: 40,
              padding: '10px 38px 16px', fontFamily: EN_FONT, fontSize: 92, fontWeight: 700,
              transform: `scale(${popAt(g, r.at)})`, boxShadow: '10px 10px 0 rgba(16,35,63,0.55)',
            }}>
              <span style={{ color: ROLE.pronoun }}>{pro}</span>
              <span style={{ color: ROLE.be }}>'{rest}</span>
            </div>
          );
        })}
      </div>
      <Mascot x={540} y={1500} scale={0.72} frame={frame} emotion="happy" pose="celebrate" look="center" />
    </AbsoluteFill>
  );
};

/** جمله‌ی کامل که داخل خودش مخفف می‌شود؛ عرض کارت ثابت، حرف نرم حذف می‌شود. */
const SentenceTransform: React.FC<{
  g: number; at: number; pronoun: string; verb: string; tail: string; fa: string; size?: number; noun?: boolean;
}> = ({ g, at, pronoun, verb, tail, fa, size = 92, noun = false }) => {
  const del = clamp01(seg(g, at + 6, at + 20));
  const apo = clamp01(seg(g, at + 23, at + 32));
  const join = clamp01(seg(g, at + 24, at + 38));
  const gap = (1 - join) * size * 0.32;
  return (
    <div style={{ position: 'absolute', left: 540, top: 920, transform: 'translate(-50%,-50%)', textAlign: 'center', zIndex: 20 }}>
      <div dir="ltr" style={{
        fontFamily: EN_FONT, fontSize: size, fontWeight: 700, lineHeight: 1.15, whiteSpace: 'nowrap',
        backgroundColor: '#FFFFFF', border: `10px solid ${INK}`, borderRadius: 48, width: 950,
        boxShadow: '14px 14px 0 rgba(16,35,63,0.55)', padding: '26px 20px 30px', boxSizing: 'border-box',
      }}>
        <span style={{ color: ROLE.pronoun }}>{pronoun}</span>
        <span style={{ display: 'inline-block', width: gap }} />
        <span style={{
          display: 'inline-block', color: CORAL, opacity: 1 - del, textAlign: 'center', overflow: 'visible',
          transform: `translateY(${-del * 90}px) rotate(${-del * 22}deg)`,
          width: `${(1 - del) * size * 0.6}px`,
        }}>{verb[0]}</span>
        <span style={{
          display: 'inline-block', color: CORAL, opacity: apo, textAlign: 'center', overflow: 'visible',
          transform: `translateY(${(1 - apo) * -50}px)`,
          width: apo > 0 ? `${size * 0.28}px` : 0,
        }}>'</span>
        <span style={{ color: ROLE.be }}>{verb.slice(1)}</span>
        <span style={{ color: '#B8860B' }}> {tail}</span>
      </div>
      <div style={{
        fontFamily: FONT, fontSize: 58, fontWeight: 800, color: '#FFFFFF', direction: 'rtl', marginTop: 22,
        opacity: clamp01(seg(g, at + 38, at + 48)),
        backgroundColor: 'rgba(16,35,63,0.72)', borderRadius: 999, padding: '2px 40px 10px', display: 'inline-block',
      }}>{fa}</div>
    </div>
  );
};

type SentItem = {
  vocabAt: number; vocab: { en: string; fa: string }[]; fullAt: number; shortAt: number;
  pronoun: string; verb: string; tail: string; fa: string; size?: number; weather?: boolean; noun?: boolean;
};
const SENT_A: SentItem[] = [
  { vocabAt: B.sTeacherVocab, vocab: [{ en: 'a', fa: 'یک' }, { en: 'teacher', fa: 'معلم' }], fullAt: B.sTeacherFull, shortAt: B.sTeacherShort, pronoun: 'I', verb: 'am', tail: 'a teacher', fa: 'من یک معلم هستم', size: 88, noun: true },
  { vocabAt: B.sPoliteVocab, vocab: [{ en: 'polite', fa: 'مؤدب' }], fullAt: B.sPoliteFull, shortAt: B.sPoliteShort, pronoun: 'He', verb: 'is', tail: 'polite', fa: 'او مؤدب است' },
  { vocabAt: B.sKindVocab, vocab: [{ en: 'kind', fa: 'مهربان' }], fullAt: B.sKindFull, shortAt: B.sKindShort, pronoun: 'She', verb: 'is', tail: 'kind', fa: 'او مهربان است' },
];
const SENT_B: SentItem[] = [
  { vocabAt: B.sColdVocab, vocab: [{ en: 'cold', fa: 'سرد' }], fullAt: B.sColdFull, shortAt: B.sColdShort, pronoun: 'It', verb: 'is', tail: 'cold', fa: 'هوا سرد است', weather: true },
  { vocabAt: B.sIranVocab, vocab: [{ en: 'Iranian', fa: 'ایرانی' }], fullAt: B.sIranFull, shortAt: B.sIranShort, pronoun: 'We', verb: 'are', tail: 'Iranian', fa: 'ما ایرانی هستیم' },
  { vocabAt: B.sStudVocab, vocab: [{ en: 'students', fa: 'دانش‌آموزها' }], fullAt: B.sStudFull, shortAt: B.sStudShort, pronoun: 'You', verb: 'are', tail: 'students', fa: 'شما دانش‌آموز هستید', size: 86, noun: true },
  { vocabAt: B.sHardVocab, vocab: [{ en: 'hard-working', fa: 'سخت‌کوش' }], fullAt: B.sHardFull, shortAt: B.sHardShort, pronoun: 'They', verb: 'are', tail: 'hard-working', fa: 'آن‌ها سخت‌کوش‌اند', size: 80 },
];

const Phase2: React.FC<{ g: number; frame: number; items: SentItem[]; id: string; top: string; bottom: string }> =
({ g, frame, items, id, top, bottom }) => {
  const { fps } = useVideoConfig();
  const pop = springPreset(frame, fps, 0, 'pop');
  let idx = 0;
  items.forEach((it, i) => { if (g >= it.vocabAt) idx = i; });
  const item = items[idx];
  return (
    <AbsoluteFill>
      <Bg id={id} top={top} bottom={bottom} frame={frame} />
      <StickerTitle text="حالا توی جمله!" sub="مرحله ۲: جمله‌ها" pop={pop} fontSize={104} color={TEAL} />
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        {item.vocab.map((v, i) => (
          <WordCard key={v.en} x={item.vocab.length === 2 ? (i === 0 ? 310 : 760) : 540} y={620}
            w={item.vocab.length === 2 ? (i === 0 ? 300 : 430) : 480}
            en={v.en} fa={v.fa} bg={YELLOW} color={INK} enSize={80} faSize={54}
            rotate={i === 0 ? -3 : 3} scale={popAt(g, item.vocabAt + i * 30)} />
        ))}
      </div>
      {g >= item.vocabAt + 40 ? (
        <SentenceTransform key={item.tail} g={g} at={item.shortAt} pronoun={item.pronoun}
          verb={item.verb} tail={item.tail} fa={item.fa} size={item.size} noun={item.noun} />
      ) : null}
      {item.weather && g >= B.sColdWeather ? (
        <>
          <Svg>
            <g transform={`translate(860 ${520 + Math.sin(frame * 0.08) * 12})`}>
              <ellipse cx={0} cy={0} rx={100} ry={55} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
              <ellipse cx={-52} cy={16} rx={66} ry={42} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
              <ellipse cx={55} cy={16} rx={68} ry={42} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
              {[-55, -18, 18, 55].map((dx, i) => (
                <line key={i} x1={dx} y1={66} x2={dx - 13} y2={112} stroke={SKY} strokeWidth={11} strokeLinecap="round" />
              ))}
            </g>
          </Svg>
          <StickerChip x={540} y={1240} text="اینجا it یعنی هوا" bg={SKY} rotate={-2} fontSize={54} scale={popAt(g, B.sColdWeather)} />
        </>
      ) : null}
      <Mascot x={150} y={1470} scale={0.55} frame={frame} emotion="happy" pose="point" look="right" />
    </AbsoluteFill>
  );
};
export const SceneP2A: React.FC = () => {
  const frame = useCurrentFrame(); const g = B.p2 + frame;
  return <Phase2 g={g} frame={frame} items={SENT_A} id="g9p2-p2a" top="#00B8A9" bottom="#0077C8" />;
};
export const SceneP2B: React.FC = () => {
  const frame = useCurrentFrame(); const g = s59(frame);
  return <Phase2 g={g} frame={frame} items={SENT_B} id="g9p2-p2b" top="#0077C8" bottom="#6C3CE9" />;
};
const s59 = (frame: number) => Math.round(59.0 * 30) + frame;

export const SceneTraps: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.traps + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const fixed = g >= B.mistakeFix;
  return (
    <AbsoluteFill>
      <Bg id="g9p2-traps" top="#FF7A00" bottom="#FF2E63" frame={frame} />
      {g < B.mistake ? (
        <>
          <StickerTitle text="دام کوچیک!" sub="این دو تا رو قاطی نکن" pop={pop} fontSize={112} color="#FF7A00" />
          <WordCard x={300} y={830} w={400} en="he's" fa="او است" bg="#FFFFFF" color={INK} enSize={110} faSize={56} rotate={-3} scale={popAt(g, B.traps + 24)} />
          <WordCard x={780} y={830} w={400} en="his" fa="مال او" bg="#FFFFFF" color={INK} enSize={110} faSize={56} rotate={3} scale={popAt(g, B.hisWord)} />
          <div style={{
            position: 'absolute', left: 540, top: 830, transform: 'translate(-50%,-50%)',
            fontFamily: EN_FONT, fontSize: 110, fontWeight: 700, color: '#FFFFFF', zIndex: 30,
            textShadow: '0 6px 0 rgba(16,35,63,0.6)',
          }}>≠</div>
        </>
      ) : (
        <>
          <StickerTitle text="اشتباه رایج!" sub="آپاستروف رو جا ننداز" pop={pop} fontSize={112} color="#FF7A00" />
          <WordCard x={540} y={850} w={520} en={fixed ? "she's" : 'shes'} fa={fixed ? 'درسته!' : 'غلطه!'}
            bg={fixed ? '#00B8A9' : '#FFFFFF'} color={fixed ? '#FFFFFF' : INK}
            enSize={140} faSize={60} rotate={-2} scale={1} />
          <StatusStamp x={830} y={680} status={fixed ? 'good' : 'bad'} scale={1.5} rotate={10} />
        </>
      )}
      <Mascot x={540} y={1500} scale={0.72} frame={frame} emotion={fixed ? 'happy' : 'confident'} pose="point" look="up" />
    </AbsoluteFill>
  );
};

export const SceneExercise: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.exercise + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const answered = g >= B.exAnswer;
  return (
    <AbsoluteFill>
      <Bg id="g9p2-ex" top="#00A8FF" bottom="#00B8A9" frame={frame} />
      <StickerTitle text="حالا تمرین!" sub="شکل کوتاهش کدومه؟" pop={pop} fontSize={112} color={SKY} />
      <Sentence x={540} y={760} size={96} scale={popAt(g, B.exSentence)}
        parts={[{ t: 'She', c: ROLE.pronoun }, { t: 'is', c: ROLE.be }, { t: 'happy', c: '#B8860B' }]} fa="او خوشحال است" />
      {g >= B.exOptions && !answered ? (
        <div dir="ltr" style={{
          position: 'absolute', left: '50%', top: 1120, transform: 'translateX(-50%)',
          display: 'flex', gap: 40, direction: 'ltr', zIndex: 20,
        }}>
          {[{ pro: 'she', rest: "'s" }, { pro: 'shes', rest: '' }].map((opt, i) => (
            <div key={opt.pro + opt.rest} dir="ltr" style={{
              backgroundColor: '#FFFFFF', border: `9px solid ${INK}`, borderRadius: 44,
              padding: '14px 54px 22px', fontFamily: EN_FONT, fontSize: 104, fontWeight: 700, color: INK,
              transform: `scale(${popAt(g, B.exOptions + i * 20)}) rotate(${i === 0 ? -2 : 2}deg)`,
              boxShadow: '12px 12px 0 rgba(16,35,63,0.55)',
            }}><span style={{ color: ROLE.pronoun }}>{opt.pro}</span><span style={{ color: ROLE.be }}>{opt.rest}</span></div>
          ))}
        </div>
      ) : null}
      {g >= B.exPause && !answered ? (
        <div dir="ltr" style={{
          position: 'absolute', left: '50%', top: 1330, transform: 'translateX(-50%)',
          display: 'flex', gap: 22, direction: 'ltr', zIndex: 20,
        }}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{
              width: 34, height: 34, borderRadius: 999, border: `6px solid ${INK}`,
              backgroundColor: g >= B.exPause + 12 + i * 20 ? YELLOW : '#FFFFFF',
            }} />
          ))}
        </div>
      ) : null}
      {answered ? (
        <Sentence x={540} y={1150} size={96} scale={popAt(g, B.exAnswer)}
          parts={[{ t: 'She', c: ROLE.pronoun, joinNext: true }, { t: "'s", c: ROLE.be }, { t: 'happy', c: '#B8860B' }]} fa="او خوشحال است" />
      ) : null}
      <Mascot x={165} y={1480} scale={0.6} frame={frame} emotion="happy" pose="point" look="right" />
    </AbsoluteFill>
  );
};

export const SceneSummary: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.summary + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const pats = [
    { t: "am → 'm", at: B.pat0, bg: CORAL },
    { t: "is → 's", at: B.pat1, bg: CORAL },
    { t: "are → 're", at: B.pat2, bg: CORAL },
  ];
  return (
    <AbsoluteFill>
      <Bg id="g9p2-sum" top="#6C3CE9" bottom="#FF2E63" frame={frame} />
      <StickerTitle text="یادت بمونه!" sub="فقط سه الگو" pop={pop} fontSize={112} color={VIOLET} />
      {pats.map((p, i) => (
        <div key={p.t} dir="ltr" style={{
          position: 'absolute', left: '50%', top: 700 + i * 240,
          transform: `translate(-50%,-50%) rotate(${i % 2 === 0 ? -2 : 2}deg) scale(${popAt(g, p.at)})`,
          backgroundColor: '#FFFFFF', border: `10px solid ${INK}`, borderRadius: 999,
          padding: '16px 70px 24px', fontFamily: EN_FONT, fontSize: 110, fontWeight: 700, color: INK,
          direction: 'ltr', whiteSpace: 'nowrap', zIndex: 20,
          boxShadow: '12px 12px 0 rgba(16,35,63,0.55)',
        }}>
          <span style={{ color: p.bg }}>{p.t.split(' → ')[0]}</span>
          <span> → </span>
          <span style={{ color: ROLE.be }}>{p.t.split(' → ')[1]}</span>
        </div>
      ))}
      <Mascot x={540} y={1560} scale={0.66} frame={frame} emotion="happy" pose="celebrate" look="center" />
    </AbsoluteFill>
  );
};

export const SceneComment: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.comment + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  return (
    <AbsoluteFill>
      <Bg id="g9p2-cq" top="#FF7A00" bottom="#FF2E63" frame={frame} />
      <StickerTitle text="نوبت توئه!" sub="شکل کوتاهش کدومه؟" pop={pop} fontSize={112} color="#FF7A00" />
      <Sentence x={540} y={770} size={94} scale={popAt(g, B.cqSentence)}
        parts={[{ t: 'You', c: ROLE.pronoun }, { t: 'are', c: ROLE.be }, { t: 'clever', c: '#B8860B' }]} fa="تو باهوش هستی" />
      <div dir="ltr" style={{
        position: 'absolute', left: '50%', top: 1140, transform: 'translateX(-50%)',
        display: 'flex', gap: 36, direction: 'ltr', zIndex: 20,
      }}>
        {[{ k: 'A)', pro: 'Youre', rest: '', at: B.cqA }, { k: 'B)', pro: 'You', rest: "'re", at: B.cqB }].map((o) => (
          <div key={o.k} dir="ltr" style={{
            backgroundColor: '#FFFFFF', border: `9px solid ${INK}`, borderRadius: 44,
            padding: '12px 34px 20px', fontFamily: EN_FONT, fontSize: 76, fontWeight: 700, color: INK,
            transform: `scale(${popAt(g, o.at)})`, boxShadow: '12px 12px 0 rgba(16,35,63,0.55)', whiteSpace: 'nowrap',
          }}>
            <span style={{ color: INK }}>{o.k}</span>{' '}<span style={{ color: ROLE.pronoun }}>{o.pro}</span><span style={{ color: ROLE.be }}>{o.rest}</span>
          </div>
        ))}
      </div>
      <StickerChip x={540} y={1360} text="جواب رو کامنت کن!" bg={YELLOW} rotate={-2} fontSize={58} scale={popAt(g, B.cqAsk)} />
      <Mascot x={165} y={1500} scale={0.6} frame={frame} emotion="happy" pose="point" look="right" />
    </AbsoluteFill>
  );
};

export const SceneClosing: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const g = B.closing + frame;
  const pop = springPreset(frame, fps, 0, 'pop');
  const heart = 1 + Math.sin(frame * 0.35) * 0.12;
  return (
    <AbsoluteFill>
      <Bg id="g9p2-close" top="#6C3CE9" bottom="#00A8FF" frame={frame} />
      <StickerTitle text="قسمت ۳: منفی کردن" sub="نیستم، نیستی، نیست؟" pop={pop} fontSize={104} color={VIOLET} />
      <Svg>
        <g transform={`translate(300 830) scale(${heart * popAt(g, B.clLike)})`}>
          <path d="M 0 70 C -110 -10 -70 -110 0 -55 C 70 -110 110 -10 0 70 Z" fill="#FF2E63" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        </g>
      </Svg>
      <StickerChip x={300} y={1015} text="لایک کن" bg="#FFFFFF" rotate={-3} fontSize={58} scale={popAt(g, B.clLike + 8)} />
      <div style={{
        position: 'absolute', left: 760, top: 830, transform: `translate(-50%,-50%) scale(${popAt(g, B.clFollow)})`,
        backgroundColor: SKY, border: `9px solid ${INK}`, borderRadius: 44, padding: '18px 54px 26px',
        fontFamily: FONT, fontSize: 72, fontWeight: 800, color: '#FFFFFF', zIndex: 20, whiteSpace: 'nowrap',
        boxShadow: '12px 12px 0 rgba(16,35,63,0.55)',
      }}>فالو کن +</div>
      <StickerChip x={760} y={1015} text="قسمت ۳ رو از دست نده" bg={YELLOW} rotate={2} fontSize={48} scale={popAt(g, B.clFollow + 8)} />
      {g >= B.clFollow ? (
        <div style={{
          position: 'absolute', left: '50%', top: 1150, transform: `translate(-50%,-50%) scale(${popAt(g, B.clFollow + 12)})`,
          display: 'flex', gap: 26, direction: 'ltr', zIndex: 20,
        }}>
          {['Prospect.pro', 'Pixlod'].map((name) => (
            <div key={name} style={{
              backgroundColor: '#FFFFFF', border: `8px solid ${INK}`, borderRadius: 999,
              padding: '6px 40px 14px', fontFamily: EN_FONT, fontSize: 60, fontWeight: 700,
              color: INK, direction: 'ltr', whiteSpace: 'nowrap',
              boxShadow: '10px 10px 0 rgba(16,35,63,0.55)',
            }}>{name}</div>
          ))}
        </div>
      ) : null}
      <Mascot x={175} y={1600} scale={0.6} frame={frame} emotion="happy" pose="celebrate" look="center" />
      {g >= B.goodbye ? (
        <StickerChip x={540} y={1300} text="می‌بینمت!" bg={YELLOW} rotate={-2} fontSize={64} scale={popAt(g, B.goodbye)} />
      ) : null}
    </AbsoluteFill>
  );
};
