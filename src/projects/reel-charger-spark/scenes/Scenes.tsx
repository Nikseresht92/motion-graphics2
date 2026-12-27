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
import { ChargerCutaway, MacroGap, PlugSocket, SineWave } from '../props/SparkProps';
import { SPARK_BEATS, SPARK_SCENE_STARTS } from '../storyboard';

const { ink: INK, coral: CORAL, teal: TEAL, yellow: YELLOW, violet: VIOLET, sky: SKY } = BRIGHT_PALETTE;
const B = SPARK_BEATS;
const S = SPARK_SCENE_STARTS;

const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
    {children}
  </svg>
);

/**
 * تیتر هوک/پایان پایین‌تر از معمول است تا داخل کراپ مربعی گرید
 * پروفایل (y از ۴۲۰ تا ۱۵۰۰) بیفتد و سؤال اصلی در پروفایل دیده شود.
 */
const GridTitle: React.FC<{ text: string; sub?: string; pop: number; fontSize?: number }> = ({
  text, sub, pop, fontSize = 108,
}) => (
  <div style={{ position: 'absolute', inset: 0, transform: 'translateY(196px)', pointerEvents: 'none' }}>
    <StickerTitle text={text} sub={sub} pop={pop} fontSize={fontSize} />
  </div>
);

/* ---------- ابزار بازیگری: قطعی و فریم‌محور ---------- */
/** پیشرفت ۰ تا ۱ بین دو فریم سراسری */
const seg = (g: number, a: number, b: number): number => rangeMap(g, a, b, 0, 1);
/** پرش سینوسی: در start صفر، وسط اوج، در پایان صفر */
const hop = (g: number, start: number, dur: number, height: number): number =>
  Math.sin(seg(g, start, start + dur) * Math.PI) * height;
/** لرزش کاهنده بعد از یک بیت */
const tremble = (g: number, start: number, amp: number, dur = 26): number =>
  g < start || g > start + dur ? 0 : Math.sin((g - start) * 1.35) * amp * (1 - (g - start) / dur);

/** ذره‌های سرفه/بو کنار دهان مسکات */
const CoughPuffs: React.FC<{ x: number; y: number; frame: number }> = ({ x, y, frame }) => (
  <g>
    {[0, 1, 2].map((i) => {
      const t = ((frame + i * 9) % 27) / 27;
      return (
        <circle
          key={i}
          cx={x + 34 + t * 92}
          cy={y - 8 - t * 44 + Math.sin(frame * 0.4 + i * 2) * 6}
          r={13 + t * 24}
          fill="#E2E8F0"
          stroke={INK}
          strokeWidth={5}
          opacity={0.9 - t * 0.75}
        />
      );
    })}
  </g>
);

/** خط‌های حرکت برای پرش به عقب */
const MotionLines: React.FC<{ x: number; y: number; opacity: number }> = ({ x, y, opacity }) => (
  <g opacity={opacity} stroke="#FFFFFF" strokeWidth={11} strokeLinecap="round">
    <path d={`M ${x} ${y} h 92`} />
    <path d={`M ${x + 22} ${y + 66} h 76`} />
    <path d={`M ${x + 6} ${y + 132} h 86`} />
  </g>
);

const GroundShadow: React.FC<{ x: number; y: number; rx?: number }> = ({ x, y, rx = 120 }) => (
  <ellipse cx={x} cy={y + 8} rx={rx} ry={20} fill="#3B1530" opacity={0.3} />
);

/**
 * صحنه ۱ — هوک بازیگری: مسکات شارژر را هل می‌دهد، روی «جرقه زد»
 * به عقب می‌پرد، «نکنه سوخت؟» نگران می‌شود و «نه لزوماً» سر تکان می‌دهد.
 */
export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const g = frame;
  const pop = Math.min(1, 0.92 + springPreset(frame, fps, 0, 'pop') * 0.08);
  const gap = rangeMap(g, 0, 42, 58, 16);
  const burnt = g >= B.burntQuestion;
  const relief = g >= B.notNecessarily;

  // هل‌دادن: بدن جلو می‌رود و پیش‌بینی (جمع‌شدن) قبل از جرقه
  const pushX = rangeMap(g, 0, 42, 972, 944);
  const anticipate = seg(g, 30, 44);
  // پرش به عقب روی «جرقه زد»
  const jumpBack = seg(g, B.sparkWord, B.sparkWord + 13);
  const land = seg(g, B.sparkWord + 13, B.sparkWord + 26);
  const mascotX = g < B.sparkWord ? pushX : 944 + jumpBack * 40 - land * 14 + tremble(g, B.burntQuestion, 4, 34);
  const mascotY = 1284 - hop(g, B.sparkWord, 22, 118);
  const squash =
    g < B.sparkWord
      ? 1 - anticipate * 0.1
      : g < B.sparkWord + 13
        ? 1.14
        : 1 - Math.sin(land * Math.PI) * 0.13;
  const sparkScale = g < B.sparkWord ? 0.45 : 0.66;

  return (
    <AbsoluteFill>
      <BrightBackdrop id="spark-hook" top="#FF7A2D" bottom="#FF2E63" accent={YELLOW} frame={frame} seed={21} />
      <Svg>
        <Burst x={620} y={980} r={580} fill={YELLOW} rotate={frame * 0.3} opacity={0.45} />
        <g transform="translate(26 30)">
          <PlugSocket gap={gap} spark={1.0} sparkScale={sparkScale} frame={frame} />
        </g>
        <GroundShadow x={mascotX} y={1284} />
        <MotionLines x={mascotX - 210} y={mascotY - 330} opacity={g >= B.sparkWord && g < B.sparkWord + 18 ? 0.85 : 0} />
        {/* آینه‌ای تا دست‌های هل‌دادن روی وجه راست بلوک آداپتور باشند */}
        <g transform={`translate(${mascotX * 2} 0) scale(-1 1)`}>
          <MascotCharacter
            x={mascotX} y={mascotY} scale={0.84} frame={frame + 40}
            emotion={relief ? 'confident' : g >= B.sparkWord ? 'surprised' : 'thinking'}
            pose={relief ? 'thumbsUp' : g >= B.sparkWord + 26 ? 'stop' : g >= B.sparkWord ? 'startle' : 'push'}
            look="right"
            bodyLean={g < B.sparkWord ? 4 + anticipate * 5 : -7 + land * 5}
            squash={squash}
            headShake={relief ? Math.sin((g - B.notNecessarily) * 0.5) * 11 * Math.max(0, 1 - (g - B.notNecessarily) / 24) : 0}
            gazeOffset={[2, g < B.sparkWord ? -3 : 0]}
          />
        </g>
      </Svg>
      <GridTitle text="چرا جرقه می‌زنه؟!" sub="شارژر رو زدی به برق؟" pop={pop} />
      {burnt && !relief ? <StickerChip x={300} y={1420} text="نکنه سوخت؟!" bg={CORAL} color="#FFFFFF" rotate={-4} fontSize={60} /> : null}
      {relief ? <StickerChip x={300} y={1420} text="نه لزوماً!" bg="#00A344" color="#FFFFFF" rotate={-3} fontSize={60} /> : null}
    </AbsoluteFill>
  );
};

/**
 * صحنه ۲ — مسکات سرک می‌کشد، به خازن اشاره می‌کند، نگاهش سطح
 * پرشدن را دنبال می‌کند و روی هجوم جریان می‌پرد.
 */
export const Scene2Capacitor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const g = frame + S.capacitor;
  const fill = rangeMap(g, B.surge, B.surge + 34, 0.04, 0.96);
  const pop = springPreset(frame, fps, 0, 'pop');
  const leanIn = seg(g, S.capacitor, B.capacitorWord + 30);
  const crouch = seg(g, B.surge - 26, B.surge);
  const mascotX = 138 + leanIn * 72 - seg(g, B.surge, B.surge + 14) * 30;
  const mascotY = 1462 - hop(g, B.surge, 20, 74);
  const squash = g < B.surge ? 1 - crouch * 0.09 : g < B.surge + 12 ? 1.12 : 1 - Math.sin(seg(g, B.surge + 12, B.surge + 26) * Math.PI) * 0.1;
  return (
    <AbsoluteFill>
      <BrightBackdrop id="spark-cap" top="#00A8FF" bottom="#6C3CE9" accent={YELLOW} frame={frame} seed={22} />
      <StickerTitle text="داخل شارژر چیه؟" sub="یه خازن خالی!" pop={pop} fontSize={104} color={SKY} />
      <Svg>
        <Burst x={540} y={940} r={520} fill="#FFFFFF" rotate={frame * 0.25} opacity={0.28} />
        <GroundShadow x={mascotX} y={1462} rx={110} />
        <g transform="translate(540 950) scale(1.13) translate(-540 -950)"><ChargerCutaway fill={fill} frame={frame} surge={rangeMap(g, B.surge, B.surge + 18, 0, 1)} showGlassLabel={g >= B.emptyGlass} /></g>
        <MascotCharacter
          x={mascotX} y={mascotY} scale={0.8} frame={frame + 40}
          emotion={g >= B.surge ? 'surprised' : g >= B.capacitorWord ? 'thinking' : 'confused'}
          pose={g >= B.surge && g < B.surge + 16 ? 'startle' : 'point'}
          look="right"
          bodyLean={3 + leanIn * 6 - seg(g, B.surge, B.surge + 14) * 9}
          squash={squash}
          gazeOffset={[4, 7 - fill * 13]}
        />
      </Svg>
      {g >= B.surge ? (
        <StickerChip x={640} y={520} text="یهو جریان زیادی می‌کشه!" bg={YELLOW} rotate={2} fontSize={52} />
      ) : null}
    </AbsoluteFill>
  );
};

/**
 * صحنه ۳ — مسکات با ذره‌بین به فاصله ریز نزدیک می‌شود و روی
 * «قوس می‌زنه» از برق قوس عقب می‌پرد، بعد دوباره سرک می‌کشد.
 */
export const Scene3Arc: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const g = frame + S.arc;
  const zoom = 0.92 + rangeMap(frame, 0, 120, 0, 0.07);
  const gap = rangeMap(g, B.millisecond, B.arcWord, 96, 34);
  const pop = springPreset(frame, fps, 0, 'pop');
  const leanIn = seg(g, S.arc + 10, B.arcWord - 24);
  const recoil = seg(g, B.arcWord, B.arcWord + 12);
  const returnIn = seg(g, B.arcWord + 26, B.arcWord + 52);
  const mascotX = 142 + leanIn * 86 - recoil * 84 + returnIn * 46;
  const mascotY = 1462 - hop(g, B.arcWord, 20, 92);
  const squash = g < B.arcWord ? 1 - leanIn * 0.05 : g < B.arcWord + 12 ? 1.13 : 1 - Math.sin(seg(g, B.arcWord + 12, B.arcWord + 26) * Math.PI) * 0.11;
  const magX = mascotX + 428;
  const magY = mascotY - 552 + Math.sin(frame * 0.16) * 7;
  const handX = mascotX + 142;
  const handY = mascotY - 206;
  return (
    <AbsoluteFill>
      <BrightBackdrop id="spark-arc" top="#6C3CE9" bottom="#FF2E63" accent={SKY} frame={frame} seed={23} />
      <StickerTitle text="قوس می‌زنه!" pop={pop} fontSize={112} color={VIOLET} />
      <Svg>
        <Burst x={540} y={940} r={540} fill={SKY} rotate={frame * 0.22} opacity={0.3} />
        <g transform={`translate(540 940) scale(${zoom}) translate(-540 -940)`}>
          <MacroGap frame={frame} arc={g >= B.arcWord - 20 ? 1.1 : 0.65} gapPx={gap} />
        </g>
        <GroundShadow x={mascotX} y={1462} rx={110} />
        <MotionLines x={mascotX + 116} y={mascotY - 320} opacity={g >= B.arcWord && g < B.arcWord + 16 ? 0.85 : 0} />
        <MascotCharacter
          x={mascotX} y={mascotY} scale={0.8} frame={frame + 40}
          emotion={g >= B.arcWord ? 'surprised' : 'thinking'}
          pose={g >= B.arcWord && g < B.arcWord + 22 ? 'startle' : 'point'}
          look="right"
          bodyLean={2 + leanIn * 8 - recoil * 13 + returnIn * 6}
          squash={squash}
          gazeOffset={[3, -2]}
        />
        {/* ذره‌بین در دست مسکات، رو به فاصله ریز */}
        <g>
          <line x1={magX - 52} y1={magY + 78} x2={handX} y2={handY} stroke="#8A5E08" strokeWidth={34} strokeLinecap="round" />
          <line x1={magX - 52} y1={magY + 78} x2={handX} y2={handY} stroke={INK} strokeWidth={40} strokeLinecap="round" opacity={0.18} />
          <circle cx={magX} cy={magY} r={96} fill="#BDEBFF" opacity={0.34} stroke={INK} strokeWidth={15} />
          <path d={`M ${magX - 58} ${magY - 52} A 78 78 0 0 1 ${magX + 30} ${magY - 72}`} fill="none" stroke="#FFFFFF" strokeWidth={13} strokeLinecap="round" opacity={0.9} />
        </g>
      </Svg>
      <StickerChip x={700} y={528} text="فقط چند میلی‌ثانیه!" bg={YELLOW} rotate={-2} fontSize={56} />
    </AbsoluteFill>
  );
};

/**
 * صحنه ۴ — موج برق شهر؛ مسکات روی موج سوار است: روی اوج از جرقه
 * می‌پرد، روی نزدیک صفر آرام شانه بالا می‌اندازد.
 * اوج تا «نداری» (۶۷۲)، نزدیک صفر ۶۷۲ تا ۷۶۲ (۳ ثانیه)، بعد مقایسه.
 */
export const Scene4Sine: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const g = frame + S.sine;
  const state = g < B.noSpark ? 'peak' : g < B.waveCompare ? 'zero' : 'compare';
  const pop = springPreset(frame, fps, 0, 'pop');
  const chip = {
    peak: { text: 'اتصال روی اوج موج = جرقه!', bg: CORAL },
    zero: { text: 'اتصال نزدیک صفر = بدون جرقه', bg: '#00A344' },
    compare: { text: 'کجای موج؟ همون‌قدر جرقه!', bg: INK },
  }[state];
  // سواری روی موج: از اوج (217,747) به نزدیک صفر (325,985) و برگشت برای مقایسه
  const ride = seg(g, B.noSpark - 4, B.noSpark + 30);
  const back = seg(g, B.waveCompare, B.waveCompare + 26);
  const rideX = 202 + ride * 98 - back * 50;
  const curveY = 985 - Math.sin(((rideX - 110) / 860) * Math.PI * 4) * 238;
  const rideY = curveY + 8 - hop(g, B.sometimes, 18, 30) - hop(g, B.waveCompare + 26, 16, 40);
  const bobSquash = 1 + Math.sin(frame * 0.32) * 0.025;
  return (
    <AbsoluteFill>
      <BrightBackdrop id="spark-sine" top="#00B8A9" bottom="#00A8FF" accent={YELLOW} frame={frame} seed={24} />
      <StickerTitle text="گاهی جرقه، گاهی نه!" pop={pop} fontSize={100} color={TEAL} />
      <Svg>
        <rect x={72} y={642} width={936} height={742} rx={58} fill="#003D5C" opacity={0.3} />
        <rect x={54} y={622} width={936} height={742} rx={58} fill="#FFFFFF" opacity={0.18} stroke="#FFFFFF" strokeWidth={7} />
        <SineWave phase={state === 'peak' ? 0.125 : 0.25} highlightPeak={state === 'peak'} frame={frame} />
        <MascotCharacter
          x={rideX} y={rideY} scale={0.5} frame={frame + 40}
          emotion={state === 'peak' ? 'surprised' : state === 'zero' ? 'confident' : 'thinking'}
          pose={state === 'peak' ? 'startle' : state === 'zero' ? 'shrug' : 'point'}
          look="right"
          bodyLean={state === 'peak' ? -6 : state === 'zero' ? 0 : 5}
          squash={bobSquash}
          gazeOffset={[3, state === 'peak' ? -4 : 2]}
        />
      </Svg>
      <StickerChip x={560} y={564} text={chip.text} bg={chip.bg} color="#FFFFFF" fontSize={54} />
    </AbsoluteFill>
  );
};

/**
 * صحنه ۵ — طبیعی: شست بالا و آسودگی. خطر: عقب‌پردن، سرفه از دود،
 * دست ایست و قدم‌به‌عقب، اشاره به «برقکار خبر کن!».
 * بیت‌ها: جرقه نارنجی (۸۹۴) ← دود (۹۴۹) ← گرما (۹۸۰) ← لکه (۱۰۰۸)
 * ← «استفاده نکن» (۱۰۳۴) ← «برقکار خبر کن!» (۱۰۶۸).
 */
export const Scene5Cards: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const g = frame + S.cards;
  const danger = g >= B.dangerStart;
  const pop = springPreset(frame, fps, 0, 'pop');
  const signs = !danger ? 0 : g >= B.heat ? 3 : g >= B.smoke ? 2 : 1;
  const dangerSpark = rangeMap(g, B.dangerStart, B.dangerStart + 16, 0.7, 1.25);
  const stepBack = seg(g, B.dangerStart, B.dangerStart + 16) * 44 + seg(g, B.dontUse, B.dontUse + 18) * 30;
  const coughing = g >= B.smoke && g < B.scorch;
  const mascotX = 884 + stepBack * 0.55 + (danger ? 0 : Math.sin(frame * 0.14) * 5);
  const mascotY = 1462 - hop(g, B.dangerStart, 18, 66) - (danger ? 0 : Math.abs(Math.sin(frame * 0.2)) * 12);
  const squash = danger
    ? g < B.dangerStart + 10
      ? 1.11
      : 1 - Math.sin(seg(g, B.dangerStart + 10, B.dangerStart + 24) * Math.PI) * 0.09
    : 1 + Math.sin(frame * 0.2) * 0.03;
  return (
    <AbsoluteFill>
      <BrightBackdrop id="spark-cards" top={danger ? '#FF4D3D' : '#00C853'} bottom={danger ? '#6C3CE9' : '#00A8FF'} accent={YELLOW} frame={frame} seed={25} />
      <StickerTitle text={danger ? 'این یکی خطرناکه!' : 'این جرقه طبیعیه'} pop={pop} fontSize={104} color={danger ? CORAL : TEAL} />
      <Svg>
        <rect x={116} y={590} width={900} height={760} rx={56} fill={INK} opacity={0.34} transform="rotate(1.4 566 970)" />
        <rect x={90} y={560} width={900} height={760} rx={56} fill="#FFFFFF" stroke={INK} strokeWidth={12} />
        <g transform="translate(34 96) scale(0.82)">
          <PlugSocket
            gap={44} frame={frame}
            spark={danger ? dangerSpark : 0.6}
            sparkScale={danger ? 0.8 : 0.72}
            sparkColor={danger ? '#FF7A00' : '#00C2FF'}
            danger={danger}
            smoke={g >= B.smoke}
            heat={g >= B.heat}
            scorch={g >= B.scorch}
          />
        </g>
        <GroundShadow x={mascotX} y={1462} rx={110} />
        <StatusStamp x={884} y={648} status={danger ? 'bad' : 'good'} scale={1.5} />
        <MascotCharacter
          x={mascotX} y={mascotY} scale={0.8} frame={frame + 40}
          emotion={!danger ? 'happy' : coughing ? 'disappointed' : 'surprised'}
          pose={
            !danger
              ? 'thumbsUp'
              : g >= B.electrician
                ? 'point'
                : coughing
                  ? 'cough'
                  : g < B.dangerStart + 20
                    ? 'startle'
                    : 'stop'
          }
          look="left"
          bodyLean={!danger ? -3 : 6}
          squash={squash}
          headShake={coughing ? Math.sin((g - B.smoke) * 0.85) * 6 : 0}
          gazeOffset={[3, danger ? -3 : 0]}
        />
        {coughing ? <CoughPuffs x={mascotX - 150} y={mascotY - 252} frame={frame} /> : null}
      </Svg>
      {!danger ? (
        <StickerChip x={470} y={1252} text="کوچیک، آبی و لحظه‌ای" bg="#FFFFFF" fontSize={54} rotate={-2} />
      ) : g >= B.electrician ? (
        <StickerChip x={470} y={1252} text="برقکار خبر کن!" bg={CORAL} color="#FFFFFF" fontSize={64} rotate={-3} />
      ) : g >= B.dontUse ? (
        <StickerChip x={470} y={1252} text="از این پریز استفاده نکن!" bg={INK} color="#FFFFFF" fontSize={56} rotate={-2} />
      ) : (
        <StickerChip x={470} y={1252} text={`نشانه‌های خطر: ${signs} از ۳`} bg={CORAL} color="#FFFFFF" fontSize={56} rotate={-2} />
      )}
    </AbsoluteFill>
  );
};

/**
 * صحنه ۶ — پایان: جمع‌بندی با اشاره، روی «خطر» سرفه و دست ایست، و از
 * سؤال پایانی قاب به ترکیب و ژست هل‌دادن قاب اول برمی‌گردد (لوپ)؛
 * مسکات نگران رو به دوربین سؤال می‌پرسد.
 */
export const Scene6Ending: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const g = frame + S.ending;
  const pop = springPreset(frame, fps, 0, 'pop');
  const danger = g >= B.dangerWord && g < B.finalQuestion;
  const loop = g >= B.finalQuestion;
  const returnHome = seg(g, B.finalQuestion, B.finalQuestion + 18);
  const mascotX = loop ? 984 - returnHome * 40 : danger ? 972 : 950;
  const mascotY = 1314 - hop(g, B.dangerWord, 18, 56);
  return (
    <AbsoluteFill>
      <BrightBackdrop id="spark-end" top="#FF7A2D" bottom="#FF2E63" accent={YELLOW} frame={frame} seed={21} />
      <Svg>
        <Burst x={620} y={980} r={580} fill={YELLOW} rotate={frame * 0.3} opacity={0.45} />
        <g transform="translate(26 30)">
          <PlugSocket
            gap={loop ? 16 + returnHome * 42 : 26} frame={frame}
            spark={loop ? 1.0 : danger ? 1.1 : 0.75}
            sparkScale={loop ? 0.66 - returnHome * 0.21 : 0.64}
            sparkColor={danger ? '#FF7A00' : '#35C4FF'}
            danger={danger}
            smoke={danger}
            scorch={false}
            heat={danger}
          />
        </g>
        <GroundShadow x={mascotX} y={1314} />
        <g transform={`translate(${mascotX * 2} 0) scale(-1 1)`}>
          <MascotCharacter
            x={mascotX} y={mascotY} scale={0.84} frame={frame + 40}
            emotion={loop ? 'confused' : danger ? 'surprised' : 'confident'}
            pose={loop ? 'push' : danger ? 'cough' : 'point'}
            look={loop ? 'center' : 'right'}
            bodyLean={loop ? 4 : danger ? -6 : 4}
            squash={danger ? 1.08 : 1}
            headShake={danger ? Math.sin((g - B.dangerWord) * 0.85) * 5 : 0}
            gazeOffset={loop ? [0, -2] : [3, -2]}
          />
        </g>
        {danger ? <CoughPuffs x={mascotX - 180} y={mascotY - 264} frame={frame} /> : null}
      </Svg>
      {loop ? (
        <GridTitle text="چرا جرقه می‌زنه؟!" sub="شارژر رو زدی به برق؟" pop={1} />
      ) : (
        <GridTitle
          text={danger ? 'جرقه بدبو یعنی خطر!' : 'جرقه کوچیک = پرشدن خازن'}
          pop={pop}
          fontSize={danger ? 104 : 76}
        />
      )}
      {loop ? (
        <StickerChip x={330} y={1420} text="تو هم از این جرقه می‌ترسی؟" bg="#FFFFFF" fontSize={50} rotate={-3} />
      ) : null}
      <StickerChip x={756} y={1624} text="چرا این‌طوری می‌شه؟" bg={INK} color="#FFFFFF" fontSize={46} />
    </AbsoluteFill>
  );
};
