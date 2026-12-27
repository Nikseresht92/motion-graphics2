import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { SPARK_BEATS as B, SPARK_SCENE_STARTS as S } from '../storyboard';
import { FlatBg, FlatChip, FlatMascot, FlatSpark, FlatTitle, PAL, SocketAdapter } from '../props/FlatProps';

/** نسخه ۳ — سبک تخت وکتوری؛ همان صدا، متن و تایم‌لاین نسخه ۱. */

const seg = (f: number, a: number, b: number): number => Math.min(1, Math.max(0, (f - a) / (b - a)));
const hop = (f: number, start: number, dur: number, h: number): number =>
  Math.sin(seg(f, start, start + dur) * Math.PI) * h;
const tremble = (f: number, start: number, amp: number, dur: number): number =>
  f >= start && f < start + dur ? Math.sin((f - start) * 1.4) * amp * (1 - (f - start) / dur) : 0;

const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
    {children}
  </svg>
);

const HookSet: React.FC<{ frame: number; g: number; ending?: boolean }> = ({ frame, g, ending = false }) => {
  const insert = ending ? 0.72 : 0.42 + seg(g, 0, B.sparkWord) * 0.3;
  const sparkSize = ending ? (g >= B.dangerWord ? 0.85 : 0.55) : g < B.sparkWord ? 0.5 : 1.05;
  const jump = ending ? 0 : hop(g, B.sparkWord, 22, 92);
  const relief = !ending && g >= B.notNecessarily;
  const mascotX = ending ? 902 : 902 + seg(g, B.sparkWord, B.sparkWord + 13) * 34 - seg(g, B.sparkWord + 13, B.sparkWord + 26) * 12
    + tremble(g, B.burntQuestion, 4, 34);
  const squash = ending ? 1 : g < B.sparkWord ? 1 - seg(g, 28, B.sparkWord) * 0.08
    : g < B.sparkWord + 13 ? 1.1 : 1 - Math.sin(seg(g, B.sparkWord + 13, B.sparkWord + 26) * Math.PI) * 0.1;
  return (
    <>
      <FlatBg bg={PAL.cream} circle={PAL.yellow} circleY={1000} circleR={452} />
      <Stage>
        <SocketAdapter cx={308} cy={972} scale={0.88} insert={insert} spark={sparkSize} sparkSeed={frame >> 2} />
        <FlatMascot x={mascotX} y={1428 - jump} scale={0.86} flip
          emotion={ending ? 'worried' : relief ? 'happy' : g >= B.sparkWord ? 'surprised' : 'calm'}
          pose={ending ? 'push' : relief ? 'thumbsUp' : g >= B.sparkWord + 26 ? 'stop' : g >= B.sparkWord ? 'startle' : 'push'}
          squash={squash} lean={ending ? 4 : g < B.sparkWord ? 5 : -6}
          lookX={-6} blink={frame % 110 > 104} />
      </Stage>
      <FlatTitle text="چرا جرقه می‌زنه؟!" y={470} size={94} />
    </>
  );
};

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const g = frame + S.hook;
  return (
    <AbsoluteFill>
      <HookSet frame={frame} g={g} />
      {g >= B.burntQuestion && g < B.notNecessarily && (
        <FlatChip text="نکنه سوخت؟!" x={310} y={1448} bg={PAL.coral} color="#FFF" size={56} />
      )}
      {g >= B.notNecessarily && <FlatChip text="نه لزوماً!" x={310} y={1448} bg={PAL.green} color="#FFF" size={56} />}
    </AbsoluteFill>
  );
};

export const Scene2Capacitor: React.FC = () => {
  const frame = useCurrentFrame();
  const g = frame + S.capacitor;
  const fill = seg(g, B.emptyGlass, B.surge + 26);
  const capX = 548;
  const capTop = 730;
  const capH = 500;
  const capW = 248;
  const jump = hop(g, B.surge, 20, 76);
  return (
    <AbsoluteFill>
      <FlatBg bg="#E4F4F1" circle={PAL.tealSoft} circleY={1020} circleR={470} />
      <Stage>
        {/* پوسته باز آداپتور: بلوک گرد، شاخک‌ها از وجه راست، USB وجه چپ */}
        <rect x="250" y="620" width="640" height="760" rx="90" fill={PAL.white} />
        <rect x="250" y="620" width="640" height="760" rx="90" fill="none" stroke={PAL.tealSoft} strokeWidth="14" />
        {/* شاخک‌ها مستقیم از وجه راست پوسته */}
        <g strokeLinecap="round">
          <line x1="890" y1="820" x2="958" y2="820" stroke={PAL.ink} strokeWidth="42" />
          <line x1="958" y1="820" x2="1032" y2="820" stroke={PAL.metal} strokeWidth="34" />
          <line x1="890" y1="1010" x2="958" y2="1010" stroke={PAL.ink} strokeWidth="42" />
          <line x1="958" y1="1010" x2="1032" y2="1010" stroke={PAL.metal} strokeWidth="34" />
        </g>
        {/* پورت USB-C وجه چپ */}
        <rect x="196" y="900" width="70" height="130" rx="30" fill={PAL.ink} />
        {/* برد و مسیر جریان: شاخک ← یکسوساز ← خازن */}
        <rect x="310" y="690" width="520" height="620" rx="40" fill="#DFF2E4" />
        <polyline points="850,820 760,820 700,900" fill="none" stroke={PAL.yellow} strokeWidth="20" strokeLinecap="round" />
        <polyline points="850,1010 760,1010 700,960" fill="none" stroke={PAL.yellow} strokeWidth="20" strokeLinecap="round" />
        <rect x="700" y="880" width="120" height="120" rx="24" fill={PAL.navy} />
        <text x="760" y="958" textAnchor="middle" fontSize="62" fontWeight="900" fill="#FFF">~</text>
        <polyline points="700,940 672,940" fill="none" stroke={PAL.yellow} strokeWidth="20" strokeLinecap="round" />
        {/* ترانس */}
        <rect x="330" y="1120" width="150" height="150" rx="28" fill={PAL.yellow} />
        <rect x="362" y="1152" width="86" height="86" rx="18" fill="#E09A1F" />
        {/* خازن استوانه‌ای تخت با سطح پرشدن (تشبیه لیوان) */}
        <rect x={capX - capW / 2} y={capTop} width={capW} height={capH} rx="46" fill={PAL.navy} />
        {fill > 0.02 && (
          <rect x={capX - capW / 2 + 16} y={capTop + capH * (1 - fill) + 8}
            width={capW - 32} height={capH * fill - 24} rx="34" fill={PAL.blue} />
        )}
        <ellipse cx={capX} cy={capTop} rx={capW / 2} ry="40" fill={PAL.metal} />
        <line x1={capX - 78} y1={capTop} x2={capX + 78} y2={capTop} stroke={PAL.metalDark} strokeWidth="10" strokeLinecap="round" />
        <rect x={capX + capW / 2 - 62} y={capTop + 44} width="46" height={capH - 92} rx="20" fill={PAL.white} opacity="0.92" />
        <text x={capX + capW / 2 - 39} y={capTop + 118} textAnchor="middle" fontSize="58" fontWeight="900" fill={PAL.ink}>−</text>
        {g >= B.surge && g < B.surge + 30 && <FlatSpark x={capX} y={capTop - 56} size={0.6} seed={frame >> 2} />}
        <FlatMascot x={238} y={1506 - jump} scale={0.8}
          emotion={g >= B.surge ? 'surprised' : 'calm'}
          pose={g >= B.surge && g < B.surge + 16 ? 'startle' : 'point'}
          lookX={7} lookY={4 - fill * 8} blink={frame % 110 > 104} />
      </Stage>
      <FlatTitle text="داخل شارژر چه خبره؟" y={470} size={80} bg={PAL.tealDark} />
      <FlatChip text="خازن" x={548} y={632} size={54} />
      <FlatChip text="یکسوساز" x={760} y={1084} size={42} bg={PAL.tealSoft} />
      {g >= B.emptyGlass && <FlatChip text="مثل یه لیوان خالی" x={640} y={1448} bg={PAL.yellow} size={52} />}
    </AbsoluteFill>
  );
};

export const Scene3Arc: React.FC = () => {
  const frame = useCurrentFrame();
  const g = frame + S.arc;
  const arcOn = g >= B.millisecond;
  const recoil = seg(g, B.arcWord, B.arcWord + 12) - seg(g, B.arcWord + 20, B.arcWord + 44) * 0.7;
  return (
    <AbsoluteFill>
      <FlatBg bg={PAL.cream} circle="#FFE3B3" circleY={1010} circleR={470} />
      <Stage>
        {/* مقطع پریز: دیواره، فنرهای برنجی بالا و پایین نوک شاخک */}
        <rect x="90" y="600" width="560" height="760" rx="60" fill={PAL.tealSoft} />
        <rect x="90" y="600" width="560" height="760" rx="60" fill="none" stroke={PAL.teal} strokeWidth="12" />
        <rect x="150" y="880" width="440" height="210" rx="105" fill={PAL.white} />
        {/* فنر تماس بالا و پایین */}
        <path d="M 210 880 Q 330 956 470 918" fill="none" stroke="#D9A441" strokeWidth="34" strokeLinecap="round" />
        <path d="M 210 1090 Q 330 1014 470 1052" fill="none" stroke="#D9A441" strokeWidth="34" strokeLinecap="round" />
        {/* شاخک افقی از وجه بلوک آداپتور (راست) به سمت فنر */}
        <rect x="796" y="742" width="244" height="486" rx="72" fill={PAL.white} />
        <rect x="796" y="742" width="244" height="486" rx="72" fill="none" stroke={PAL.tealSoft} strokeWidth="12" />
        <g strokeLinecap="round">
          <line x1="796" y1="985" x2="706" y2="985" stroke={PAL.ink} strokeWidth="58" />
          <line x1="706" y1="985" x2="548" y2="985" stroke={PAL.metal} strokeWidth="48" />
          <circle cx="548" cy="985" r="24" fill={PAL.metal} />
        </g>
        {/* فاصله ریز و قوس */}
        <line x1="470" y1="900" x2="470" y2="1070" stroke={PAL.coral} strokeWidth="8" strokeDasharray="16 14" strokeLinecap="round" />
        {arcOn && <FlatSpark x={508} y={985} size={g >= B.arcWord ? 1.0 : 0.66} seed={frame >> 2} />}
        {/* ذره‌بین در دست مسکات روی فاصله ریز */}
        <g transform={`translate(${recoil * 56} 0)`}>
          <circle cx="508" cy="985" r="168" fill="rgba(191,232,228,0.35)" stroke={PAL.tealDark} strokeWidth="26" />
          <line x1="626" y1="1103" x2="770" y2="1247" stroke={PAL.tealDark} strokeWidth="44" strokeLinecap="round" />
        </g>
        <FlatMascot x={330 + recoil * 56} y={1560} scale={0.78} flip
          emotion={g >= B.arcWord ? 'surprised' : 'calm'}
          pose={g >= B.arcWord && g < B.arcWord + 18 ? 'startle' : 'push'}
          lookX={-7} lookY={-4} blink={frame % 110 > 104} />
      </Stage>
      <FlatTitle text="قوس در فاصله ریز" y={470} size={84} bg={PAL.tealDark} />
      <FlatChip text="فاصله ریز" x={508} y={772} size={48} bg={PAL.coral} color="#FFF" />
      <FlatChip text="فنر تماس" x={262} y={1418} size={46} bg={PAL.tealSoft} />
      {g >= B.millisecond && <FlatChip text="فقط چند میلی‌ثانیه!" x={700} y={1448} size={52} />}
    </AbsoluteFill>
  );
};

export const Scene4Sine: React.FC = () => {
  const frame = useCurrentFrame();
  const g = frame + S.sine;
  // حالت‌ها: اوج=جرقه، نزدیک صفر=بدون جرقه (۳ ثانیه)، مقایسه
  const phase = g < B.noSpark ? 'peak' : g < B.waveCompare ? 'zero' : 'compare';
  const waveY = (x: number): number => 1010 - Math.sin(((x - 110) / 860) * Math.PI * 2) * 250;
  const pts: string[] = [];
  for (let x = 110; x <= 970; x += 10) pts.push(`${x},${waveY(x).toFixed(1)}`);
  const peakX = 325;
  const zeroX = 540;
  const activeX = phase === 'peak' ? peakX : zeroX;
  const jump = hop(g, B.sometimes, 20, 70);
  return (
    <AbsoluteFill>
      <FlatBg bg="#EAF2FB" circle="#CFE6F7" circleY={1010} circleR={480} />
      <Stage>
        {/* محور و شبکه نمودار */}
        <line x1="110" y1="1010" x2="970" y2="1010" stroke={PAL.metalDark} strokeWidth="7" strokeDasharray="4 18" strokeLinecap="round" />
        <polyline points={pts.join(' ')} fill="none" stroke={PAL.teal} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
        {/* نشانگر اوج و صفر روی خود منحنی */}
        <circle cx={peakX} cy={waveY(peakX)} r="34" fill={phase === 'zero' ? PAL.metal : PAL.yellow} />
        <circle cx={zeroX} cy={waveY(zeroX)} r="34" fill={phase === 'peak' ? PAL.metal : PAL.green} />
        <circle cx={peakX} cy={waveY(peakX)} r="14" fill={PAL.white} />
        <circle cx={zeroX} cy={waveY(zeroX)} r="14" fill={PAL.white} />
        {/* آداپتور کوچک روی نقطه فعال: بلوک + دو شاخک موازی */}
        <g transform={`translate(${activeX} ${waveY(activeX) - 150})`}>
          <rect x="-86" y="-118" width="172" height="196" rx="44" fill={PAL.white} />
          <rect x="-86" y="-118" width="172" height="196" rx="44" fill="none" stroke={PAL.tealSoft} strokeWidth="10" />
          <g strokeLinecap="round">
            <line x1="-38" y1="78" x2="-38" y2="118" stroke={PAL.ink} strokeWidth="26" />
            <line x1="-38" y1="118" x2="-38" y2="150" stroke={PAL.metal} strokeWidth="21" />
            <line x1="38" y1="78" x2="38" y2="118" stroke={PAL.ink} strokeWidth="26" />
            <line x1="38" y1="118" x2="38" y2="150" stroke={PAL.metal} strokeWidth="21" />
          </g>
        </g>
        {phase !== 'zero' && <FlatSpark x={peakX} y={waveY(peakX) - 8} size={0.82} seed={frame >> 2} />}
        {phase === 'compare' && (
          <g>
            <circle cx={zeroX} cy={waveY(zeroX) - 150} r="58" fill={PAL.green} />
            <polyline points={`${zeroX - 30},${waveY(zeroX) - 150} ${zeroX - 8},${waveY(zeroX) - 126} ${zeroX + 34},${waveY(zeroX) - 178}`}
              fill="none" stroke="#FFF" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
        {/* مسکات روی منحنی؛ پاها روی خود موج */}
        <FlatMascot x={phase === 'peak' ? 700 : 800} y={waveY(phase === 'peak' ? 700 : 800) + 14 - jump}
          scale={0.72} flip emotion={phase === 'peak' ? 'surprised' : 'calm'}
          pose={phase === 'peak' ? 'startle' : phase === 'zero' ? 'shrug' : 'point'}
          lookX={-6} blink={frame % 110 > 104} />
      </Stage>
      <FlatTitle text="گاهی جرقه، گاهی نه!" y={470} size={84} bg={PAL.tealDark} />
      <FlatChip text="اوج = جرقه" x={300} y={1346} size={46} bg={phase === 'zero' ? PAL.metal : PAL.yellow} />
      <FlatChip text="نزدیک صفر = بی‌جرقه" x={730} y={1346} size={46} bg={phase === 'peak' ? PAL.metal : PAL.greenSoft} />
    </AbsoluteFill>
  );
};

export const Scene5Cards: React.FC = () => {
  const frame = useCurrentFrame();
  const g = frame + S.cards;
  const danger = g >= B.dangerStart;
  const smoke = seg(g, B.smoke, B.smoke + 40);
  const scorch = seg(g, B.scorch, B.scorch + 36);
  const signs = g >= B.scorch ? 3 : g >= B.heat ? 2 : g >= B.smoke ? 1 : 0;
  const cough = g >= B.smoke && g < B.smoke + 46;
  return (
    <AbsoluteFill>
      <FlatBg bg={PAL.cream} circle={danger ? PAL.coralSoft : PAL.greenSoft} circleY={1000} circleR={480} />
      <Stage>
        {!danger ? (
          <>
            <SocketAdapter cx={320} cy={950} scale={0.92} insert={0.74} spark={0.72} sparkSeed={frame >> 2} />
            <circle cx="836" cy="760" r="86" fill={PAL.green} />
            <polyline points="792,762 824,796 886,724" fill="none" stroke="#FFF" strokeWidth="26"
              strokeLinecap="round" strokeLinejoin="round" />
            <FlatMascot x={856} y={1440} scale={0.84} flip emotion="happy" pose="thumbsUp"
              lookX={-6} blink={frame % 110 > 104} />
          </>
        ) : (
          <>
            <SocketAdapter cx={320} cy={950} scale={0.92} insert={0.74} spark={1.12} sparkSeed={frame >> 2}
              danger smoke={smoke} scorch={scorch} />
            <circle cx="836" cy="760" r="86" fill={PAL.coral} />
            <g stroke="#FFF" strokeWidth="26" strokeLinecap="round">
              <line x1="800" y1="724" x2="872" y2="796" />
              <line x1="872" y1="724" x2="800" y2="796" />
            </g>
            {g >= B.heat && (
              <g fill="none" stroke="#FF8A3D" strokeWidth="14" strokeLinecap="round" opacity="0.85">
                <path d="M 250 620 q 26 -44 0 -88 q -26 -44 0 -88" />
                <path d="M 360 620 q 26 -44 0 -88 q -26 -44 0 -88" />
              </g>
            )}
            <FlatMascot x={856} y={1440} scale={0.84} flip
              emotion={cough ? 'cough' : 'worried'}
              pose={g >= B.dontUse ? 'stop' : 'startle'}
              lean={-6} lookX={-6} blink={frame % 110 > 104} />
          </>
        )}
      </Stage>
      <FlatTitle text={danger ? 'این یکی خطرناکه!' : 'جرقه کوچیک آبی'} y={470} size={86}
        bg={danger ? PAL.coral : PAL.tealDark} color="#FFF" />
      {!danger && <FlatChip text="معمولاً طبیعیه" x={420} y={1448} bg={PAL.green} color="#FFF" size={56} />}
      {danger && signs > 0 && (
        <FlatChip text={`نشانه‌های خطر: ${signs} از ۳`} x={420} y={1448} bg={PAL.coral} color="#FFF" size={52} />
      )}
      {g >= B.electrician && <FlatChip text="برقکار خبر کن!" x={760} y={1180} bg={PAL.ink} color={PAL.yellow} size={56} />}
    </AbsoluteFill>
  );
};

export const Scene6Ending: React.FC = () => {
  const frame = useCurrentFrame();
  const g = frame + S.ending;
  return (
    <AbsoluteFill>
      <HookSet frame={frame} g={g} ending />
      {g < B.dangerWord && (
        <FlatChip text="جرقه کوچیک = پرشدن خازن" x={470} y={1448} bg={PAL.green} color="#FFF" size={50} />
      )}
      {g >= B.dangerWord && g < B.finalQuestion && (
        <FlatChip text="جرقه بدبو یعنی خطر!" x={470} y={1448} bg={PAL.coral} color="#FFF" size={56} />
      )}
      {g >= B.finalQuestion && (
        <FlatChip text="تو هم از این جرقه می‌ترسی؟" x={500} y={1448} size={54} />
      )}
      <FlatChip text="چرا این‌طوری می‌شه؟" x={786} y={620} size={42} bg={PAL.tealDark} color={PAL.cream} />
    </AbsoluteFill>
  );
};
