import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { MascotCharacter, rangeMap, springPreset } from '../../../engine';
import { SPARK_BEATS as B, SPARK_SCENE_STARTS as S } from '../storyboard';
import {
  ChargerAdapter, DioramaChip, DioramaStage, DioramaTitle, IsoBox, PAL, SparkBurst, WallSocket, iso,
} from '../props/DioramaProps';

/** نسخه ۲ — دایورامای ایزومتریک نرم؛ همان صدا، متن و تایم‌لاین نسخه ۱. */

const seg = (f: number, a: number, b: number): number => Math.min(1, Math.max(0, (f - a) / (b - a)));
const hop = (f: number, start: number, dur: number, h: number): number => {
  const t = seg(f, start, start + dur);
  return Math.sin(t * Math.PI) * h;
};
const tremble = (f: number, start: number, amp: number, dur: number): number =>
  f >= start && f < start + dur ? Math.sin((f - start) * 1.4) * amp * (1 - (f - start) / dur) : 0;

const OX = 265;
const OY = 1320;
const SOCK = { socketY: 0, socketZ: 300, socketR: 132 };

const HookSet: React.FC<{ frame: number; g: number; ending?: boolean }> = ({ frame, g, ending = false }) => {
  const insert = ending ? 0.68 : rangeMap(Math.min(g, B.sparkWord), 0, B.sparkWord, 0.38, 0.68);
  const sparkOn = ending ? g >= B.dangerWord : true;
  const sparkSize = ending ? 0.8 : g < B.sparkWord ? 0.4 : 0.95;
  const h2 = iso(OX, OY, 0, SOCK.socketR * 0.62, SOCK.socketZ);
  const pushX = rangeMap(Math.min(g, B.sparkWord), 0, B.sparkWord, 896, 868);
  const anticipate = seg(g, 30, B.sparkWord);
  const jumpBack = seg(g, B.sparkWord, B.sparkWord + 13);
  const land = seg(g, B.sparkWord + 13, B.sparkWord + 26);
  const relief = !ending && g >= B.notNecessarily;
  const mascotX = ending ? 880 : g < B.sparkWord ? pushX : 868 + jumpBack * 46 - land * 16 + tremble(g, B.burntQuestion, 4, 34);
  const mascotY = 1468 - (ending ? 0 : hop(g, B.sparkWord, 22, 104));
  const squash = ending ? 1 : g < B.sparkWord ? 1 - anticipate * 0.1 : g < B.sparkWord + 13 ? 1.13 : 1 - Math.sin(land * Math.PI) * 0.12;
  return (
    <>
      <DioramaStage bgTop="#FFE3C2" bgBottom="#FFB59E" platformY={1400} platformR={480}>
        <WallSocket ox={OX} oy={OY} halfW={300} height={560} {...SOCK} />
        <ChargerAdapter ox={OX} oy={OY} {...SOCK} insert={insert} />
        {sparkOn && <SparkBurst x={h2[0] + 26} y={h2[1] - 6} size={sparkSize} seed={frame >> 2} />}
        <g transform={`translate(${mascotX * 2} 0) scale(-1 1)`}>
          <MascotCharacter
            x={mascotX} y={mascotY} scale={0.9} frame={frame + 40}
            emotion={ending ? 'confused' : relief ? 'confident' : g >= B.sparkWord ? 'surprised' : 'thinking'}
            pose={ending ? 'push' : relief ? 'thumbsUp' : g >= B.sparkWord + 26 ? 'stop' : g >= B.sparkWord ? 'startle' : 'push'}
            look="right"
            bodyLean={ending ? 5 : g < B.sparkWord ? 4 + anticipate * 5 : -7 + land * 5}
            squash={squash}
            headShake={relief ? Math.sin((g - B.notNecessarily) * 0.5) * 11 * Math.max(0, 1 - (g - B.notNecessarily) / 24) : 0}
            gazeOffset={[2, g < B.sparkWord ? -3 : 0]}
          />
        </g>
      </DioramaStage>
      <DioramaTitle text="چرا جرقه می‌زنه؟!" y={452} size={96} />
    </>
  );
};

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const g = frame + S.hook;
  return (
    <AbsoluteFill>
      <HookSet frame={frame} g={g} />
      {g >= B.burntQuestion && g < B.notNecessarily && <DioramaChip text="نکنه سوخت؟!" x={300} y={1506} bg={PAL.coral} color="#FFF" size={54} />}
      {g >= B.notNecessarily && <DioramaChip text="نه لزوماً!" x={300} y={1506} bg={PAL.green} color="#FFF" size={54} />}
    </AbsoluteFill>
  );
};

export const Scene2Capacitor: React.FC = () => {
  const frame = useCurrentFrame();
  const g = frame + S.capacitor;
  const fill = seg(g, B.emptyGlass, B.surge + 26);
  const capX = 610; const capBase = 1210; const capH = 430; const capW = 210;
  const mascotY = 1470 - hop(g, B.surge, 20, 84);
  return (
    <AbsoluteFill>
      <DioramaStage bgTop="#D8F3EC" bgBottom="#A8DFD2" platformY={1400} platformR={480}>
        {/* پوسته باز آداپتور روی سکو */}
        <IsoBox ox={330} oy={1330} dx={430} dy={360} dz={120} face="#EAF1F5" side="#CBD9E2" top="#2E9E63" />
        {/* برد سبز و مسیرها */}
        <polygon points="400,1246 720,1086 920,1186 600,1346" fill="#35B26F" stroke={PAL.ink} strokeWidth="5" strokeLinejoin="round" />
        <polyline points="450,1260 580,1196 610,1210" fill="none" stroke="#FFD166" strokeWidth="10" strokeLinecap="round" />
        <polyline points="720,1180 830,1130" fill="none" stroke="#FFD166" strokeWidth="10" strokeLinecap="round" />
        {/* شاخک‌ها از وجه راست پوسته */}
        <g strokeLinecap="round">
          <line x1="845" y1="1120" x2="960" y2="1186" stroke="#3A4652" strokeWidth="30" />
          <line x1="960" y1="1186" x2="1014" y2="1217" stroke={PAL.metal} strokeWidth="24" />
          <line x1="790" y1="1170" x2="905" y2="1236" stroke="#3A4652" strokeWidth="30" />
          <line x1="905" y1="1236" x2="959" y2="1267" stroke={PAL.metal} strokeWidth="24" />
        </g>
        {/* یکسوساز و ترانس */}
        <IsoBox ox={400} oy={1260} dx={110} dy={110} dz={90} face="#3A4652" side="#2A3642" top="#4A5A6A" />
        <IsoBox ox={770} oy={1210} dx={120} dy={120} dz={150} face="#FFC53D" side="#E09A1F" top="#FFD97A" />
        {/* خازن استوانه‌ای با سطح پرشدن */}
        <ellipse cx={capX} cy={capBase} rx={capW / 2} ry="42" fill="#274B73" stroke={PAL.ink} strokeWidth="5" />
        <path d={`M ${capX - capW / 2} ${capBase - capH} L ${capX - capW / 2} ${capBase} A ${capW / 2} 42 0 0 0 ${capX + capW / 2} ${capBase} L ${capX + capW / 2} ${capBase - capH}`} fill="#35679E" stroke={PAL.ink} strokeWidth="5" />
        {fill > 0.02 && (
          <path d={`M ${capX - capW / 2 + 8} ${capBase - capH * fill} L ${capX - capW / 2 + 8} ${capBase - 8} A ${capW / 2 - 8} 36 0 0 0 ${capX + capW / 2 - 8} ${capBase - 8} L ${capX + capW / 2 - 8} ${capBase - capH * fill} A ${capW / 2 - 8} 36 0 0 1 ${capX - capW / 2 + 8} ${capBase - capH * fill}`} fill={PAL.sparkBlue} opacity="0.85" />
        )}
        <ellipse cx={capX} cy={capBase - capH} rx={capW / 2} ry="42" fill="#B9CBD8" stroke={PAL.ink} strokeWidth="5" />
        <line x1={capX - 60} y1={capBase - capH} x2={capX + 60} y2={capBase - capH} stroke={PAL.ink} strokeWidth="5" strokeLinecap="round" />
        <rect x={capX + capW / 2 - 44} y={capBase - capH + 30} width="36" height={capH - 70} fill="#EAF2F8" opacity="0.9" />
        <text x={capX + capW / 2 - 26} y={capBase - capH + 92} textAnchor="middle" fontSize="52" fontWeight="900" fill={PAL.ink}>−</text>
        {g >= B.surge && g < B.surge + 30 && <SparkBurst x={capX} y={capBase - capH - 30} size={0.55} seed={frame >> 2} />}
        <MascotCharacter
          x={238} y={mascotY} scale={0.74} frame={frame + 40}
          emotion={g >= B.surge ? 'surprised' : g >= B.capacitorWord ? 'thinking' : 'confused'}
          pose={g >= B.surge && g < B.surge + 16 ? 'startle' : 'point'}
          look="right" bodyLean={4}
          gazeOffset={[4, 7 - fill * 13]}
        />
      </DioramaStage>
      <DioramaTitle text="داخل شارژر چه خبره؟" y={452} size={82} bg={PAL.tealDark} />
      <DioramaChip text="خازن" x={610} y={700} size={52} />
      {g >= B.emptyGlass && <DioramaChip text="مثل یه لیوان خالی" x={610} y={1510} bg={PAL.amber} size={50} />}
    </AbsoluteFill>
  );
};

export const Scene3Arc: React.FC = () => {
  const frame = useCurrentFrame();
  const g = frame + S.arc;
  const arcOn = g >= B.arcWord - 40;
  const recoil = seg(g, B.arcWord, B.arcWord + 14);
  const mascotX = 902 + recoil * 30 - seg(g, B.arcWord + 30, B.arcWord + 52) * 26;
  const mascotY = 1470 - hop(g, B.arcWord, 20, 78);
  return (
    <AbsoluteFill>
      <DioramaStage bgTop="#E4E0FF" bgBottom="#B9B0F2" platformY={1400} platformR={480}>
        {/* قطعه بزرگ‌شده پریز: بدنه، فنرهای تماس، شاخک ورودی */}
        <IsoBox ox={210} oy={1280} dx={300} dy={330} dz={520} face="#FBF3E4" side="#E8D9BE" top="#FFF9EE" />
        <ellipse cx="430" cy="980" rx="128" ry="150" fill="#EFE6D2" stroke={PAL.ink} strokeWidth="6" />
        {/* فنرهای برنجی بالا و پایین نوک شاخک */}
        <path d="M 360 880 Q 470 920 520 980" fill="none" stroke={PAL.brass} strokeWidth="34" strokeLinecap="round" />
        <path d="M 360 1080 Q 470 1040 520 980" fill="none" stroke={PAL.brass} strokeWidth="34" strokeLinecap="round" />
        <path d="M 360 880 Q 470 920 520 980" fill="none" stroke="#F2CD7E" strokeWidth="10" strokeLinecap="round" />
        <path d="M 360 1080 Q 470 1040 520 980" fill="none" stroke="#F2CD7E" strokeWidth="10" strokeLinecap="round" />
        {/* شاخک از وجه بلوک آداپتور (لبه راست) */}
        <IsoBox ox={880} oy={1240} dx={150} dy={200} dz={420} face={PAL.blockFace} side={PAL.blockSide} top={PAL.blockTop} />
        <g strokeLinecap="round">
          <line x1="905" y1="980" x2="640" y2="980" stroke="#3A4652" strokeWidth="42" />
          <line x1="640" y1="980" x2="556" y2="980" stroke={PAL.metal} strokeWidth="34" />
          <line x1="640" y1="968" x2="556" y2="968" stroke="#FFF" strokeWidth="9" opacity="0.85" />
          <circle cx="550" cy="980" r="17" fill={PAL.metal} />
        </g>
        {arcOn && <SparkBurst x={532} y={980} size={g >= B.arcWord ? 0.78 : 0.5} seed={frame >> 2} />}
        <MascotCharacter
          x={mascotX} y={mascotY} scale={0.7} frame={frame + 40}
          emotion={g >= B.arcWord ? 'surprised' : 'thinking'}
          pose={g >= B.arcWord && g < B.arcWord + 22 ? 'startle' : 'peek'}
          look="left" bodyLean={-4}
        />
      </DioramaStage>
      <DioramaTitle text="قوس در فاصله ریز!" y={452} size={88} bg="#5B4BC4" />
      <DioramaChip text="فنر تماس" x={330} y={760} size={46} />
      {g >= B.millisecond && <DioramaChip text="فقط چند میلی‌ثانیه!" x={540} y={1510} bg={PAL.amber} size={52} />}
    </AbsoluteFill>
  );
};

export const Scene4Sine: React.FC = () => {
  const frame = useCurrentFrame();
  const g = frame + S.sine;
  const atZero = g >= B.noSpark && g < B.waveCompare;
  const compare = g >= B.waveCompare;
  // مسیر موج روی سکو
  const waveY = (x: number): number => 1120 - Math.sin(((x - 130) / 820) * Math.PI * 2) * 210;
  const path = Array.from({ length: 61 }, (_, i) => {
    const x = 130 + (820 * i) / 60;
    return `${i === 0 ? 'M' : 'L'} ${x} ${waveY(x)}`;
  }).join(' ');
  const peakX = 335; const zeroX = 540;
  const ride = seg(g, B.noSpark - 26, B.noSpark + 10);
  const mascotX = compare ? zeroX : peakX + (zeroX - peakX) * ride;
  const mascotY = waveY(mascotX) + 6 - hop(g, B.sometimes, 18, 60);
  return (
    <AbsoluteFill>
      <DioramaStage bgTop="#D9F0FF" bgBottom="#A9D8F5" platformY={1420} platformR={480}>
        {/* ریل موج: سایه، بدنه و برق بالا */}
        <path d={path} transform="translate(0 26)" fill="none" stroke="#000" strokeOpacity="0.14" strokeWidth="46" strokeLinecap="round" />
        <path d={path} fill="none" stroke={PAL.tealDark} strokeWidth="46" strokeLinecap="round" />
        <path d={path} transform="translate(0 -12)" fill="none" stroke={PAL.teal} strokeWidth="30" strokeLinecap="round" />
        <path d={path} transform="translate(0 -24)" fill="none" stroke="#BFF3EC" strokeWidth="9" strokeLinecap="round" />
        {/* پایه‌های ریل */}
        {[220, 450, 680, 880].map((x) => (
          <line key={x} x1={x} y1={waveY(x) + 16} x2={x} y2={1420} stroke="#8A6B45" strokeWidth="20" strokeLinecap="round" />
        ))}
        {/* نشانگر اوج و صفر روی خود منحنی */}
        <circle cx={peakX} cy={waveY(peakX) - 24} r="26" fill={PAL.amber} stroke={PAL.ink} strokeWidth="5" />
        <circle cx={zeroX} cy={waveY(zeroX) - 24} r="26" fill="#FFF" stroke={PAL.ink} strokeWidth="5" />
        {!atZero && <SparkBurst x={peakX} y={waveY(peakX) - 120} size={0.66} seed={frame >> 2} />}
        <MascotCharacter
          x={mascotX} y={mascotY} scale={0.82} frame={frame + 40}
          emotion={atZero ? 'confident' : 'surprised'}
          pose={atZero ? 'shrug' : compare ? 'point' : 'startle'}
          look={compare ? 'left' : 'center'}
        />
      </DioramaStage>
      <DioramaTitle text="گاهی جرقه، گاهی نه!" y={452} size={88} bg={PAL.tealDark} />
      <DioramaChip text="اوج موج = جرقه" x={300} y={720} size={46} bg={PAL.amber} />
      {(atZero || compare) && <DioramaChip text="نزدیک صفر = بدون جرقه" x={800} y={780} size={46} />}
    </AbsoluteFill>
  );
};

export const Scene5Cards: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const g = frame + S.cards;
  const danger = g >= B.dangerStart;
  const smoke = seg(g, B.smoke, B.smoke + 40);
  const heat = seg(g, B.heat, B.heat + 30);
  const scorch = seg(g, B.scorch, B.scorch + 30);
  const signs = g >= B.scorch ? 3 : g >= B.heat ? 2 : g >= B.smoke ? 1 : 0;
  const pop = springPreset(frame, fps, 0, 'pop');
  const mascotY = 1486 - hop(g, B.dangerStart, 20, 76);
  return (
    <AbsoluteFill>
      <DioramaStage bgTop={danger ? '#FFE0D1' : '#E2F6E9'} bgBottom={danger ? '#FFB59E' : '#B7E8C8'} platformY={1410} platformR={490}>
        {/* دایورامای طبیعی سمت چپ */}
        <g transform="translate(20 300) scale(0.58)">
          <WallSocket ox={OX} oy={OY} halfW={300} height={560} {...SOCK} />
          <ChargerAdapter ox={OX} oy={OY} {...SOCK} insert={0.86} cable={false} />
          <SparkBurst x={iso(OX, OY, 0, 93, 300)[0] + 26} y={iso(OX, OY, 0, 93, 300)[1] - 6} size={0.5} seed={frame >> 3} />
        </g>
        {/* دایورامای خطر سمت راست */}
        <g transform="translate(550 300) scale(0.58)">
          <WallSocket ox={OX} oy={OY} halfW={300} height={560} {...SOCK} scorch={scorch} />
          <ChargerAdapter ox={OX} oy={OY} {...SOCK} insert={0.8} cable={false} />
          {danger && <SparkBurst x={iso(OX, OY, 0, 93, 300)[0] + 26} y={iso(OX, OY, 0, 93, 300)[1] - 6} size={0.85} color={PAL.orange} core="#FFE9B0" seed={frame >> 2} />}
          {smoke > 0 && (
            <g fill="#8A97A5" opacity={0.75 * smoke}>
              <circle cx="300" cy={860 - smoke * 90} r={44 + smoke * 30} />
              <circle cx="356" cy={800 - smoke * 130} r={36 + smoke * 26} />
              <circle cx="262" cy={742 - smoke * 160} r={30 + smoke * 22} />
            </g>
          )}
          {heat > 0 && (
            <g stroke={PAL.orange} strokeWidth="13" fill="none" strokeLinecap="round" opacity={heat}>
              <path d="M 180 900 q 26 -60 0 -120 q -26 -60 0 -120" />
              <path d="M 470 900 q 26 -60 0 -120 q -26 -60 0 -120" />
            </g>
          )}
        </g>
        <MascotCharacter
          x={540} y={mascotY} scale={0.62} frame={frame + 40}
          emotion={danger ? 'surprised' : 'happy'}
          pose={g >= B.electrician ? 'point' : g >= B.dontUse ? 'stop' : g >= B.smoke ? 'cough' : danger ? 'startle' : 'thumbsUp'}
          look={danger ? 'right' : 'left'}
        />
      </DioramaStage>
      <DioramaTitle text="طبیعی یا خطر؟" y={452} size={92} bg={danger ? PAL.red : PAL.green} scale={0.94 + pop * 0.06} />
      <DioramaChip text="جرقه کوچیک آبی ✓" x={268} y={760} size={44} bg={PAL.green} color="#FFF" />
      <DioramaChip text="جرقه بزرگ نارنجی ✗" x={812} y={760} size={44} bg={PAL.red} color="#FFF" />
      {danger && signs > 0 && <DioramaChip text={`نشانه‌های خطر: ${signs} از ۳`} x={540} y={1376} bg={PAL.ink} color="#FFF" size={48} />}
      {g >= B.electrician && <DioramaChip text="برقکار خبر کن!" x={812} y={1330} bg={PAL.amber} size={52} />}
    </AbsoluteFill>
  );
};

export const Scene6Ending: React.FC = () => {
  const frame = useCurrentFrame();
  const g = frame + S.ending;
  return (
    <AbsoluteFill>
      <HookSet frame={frame} g={g} ending />
      <DioramaChip text="جرقه کوچیک = پرشدن خازن" x={370} y={1446} bg={PAL.green} color="#FFF" size={46} />
      {g >= B.dangerWord && <DioramaChip text="جرقه بدبو یعنی خطر!" x={370} y={1546} bg={PAL.red} color="#FFF" size={52} />}
      {g >= B.finalQuestion && <DioramaChip text="تو هم از این جرقه می‌ترسی؟" x={470} y={1646} bg={PAL.ink} color="#FFF" size={50} />}
      <DioramaChip text="چرا این‌طوری می‌شه؟" x={540} y={640} size={42} bg={PAL.amber} />
    </AbsoluteFill>
  );
};
