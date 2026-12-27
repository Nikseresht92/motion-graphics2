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
import { AirPathArcs, AirToListenerArcs, BigPhone, RouteBadge, WaveBars, XrayWindow } from '../props/VoiceProps';
import { DEFAULT_FONT_FAMILY } from '../../../engine';
import { VOICE_MSG_BEATS, VOICE_MSG_STORYBOARD } from '../storyboard';

/**
 * فریم محلی صحنه روی همان تایم‌لاین نهایی ویدیوست؛ هیچ ضریب سرعتی اعمال
 * نمی‌شود. آستانه هر بیت از فریم سراسری‌اش در storyboard.ts کمِ فریم شروع
 * صحنه به دست می‌آید تا تصویر دقیقاً روی کلمه خودش فعال شود.
 */
const useSceneFrame = (): number => useCurrentFrame();
const localBeat = (scene: 'hook' | 'paths' | 'recording' | 'payoff', globalFrame: number): number =>
  globalFrame - VOICE_MSG_STORYBOARD.byId[scene].from;

const { ink: INK, teal: TEAL, yellow: YELLOW, violet: VIOLET, sky: SKY } =
  BRIGHT_PALETTE;

const QuestionMarks: React.FC<{ frame: number }> = ({ frame }) => (
  <g fontWeight={900} stroke={INK}>
    <text x={92} y={660} fontSize={160} fill={YELLOW} strokeWidth={5} transform={`rotate(-14 92 660) translate(0 ${Math.sin(frame * 0.18) * 12})`}>
      ؟
    </text>
    <text x={196} y={790} fontSize={104} fill="#FFFFFF" strokeWidth={4} transform={`rotate(12 196 790) translate(0 ${Math.cos(frame * 0.16) * 10})`}>
      ؟
    </text>
    <text x={872} y={640} fontSize={132} fill="#FFFFFF" strokeWidth={4} transform={`rotate(10 872 640) translate(0 ${Math.sin(frame * 0.2 + 2) * 11})`}>
      ؟
    </text>
  </g>
);

/** صحنه ۱ — هوک: مسکات از ویس خودش جا خورده */
export const Scene1Hook: React.FC = () => {
  const frame = useSceneFrame();
  const { fps } = useVideoConfig();
  const pop = Math.min(1, 0.92 + springPreset(frame, fps, 0, 'pop') * 0.08);
  const phoneIn = springPreset(frame, fps, 6, 'snappy');
  const punch = 1.14 - springPreset(frame, fps, 0, 'snappy') * 0.14;
  const shake = frame < 60 ? Math.sin(frame * 0.85) * 9 : Math.sin(frame * 0.3) * 3;
  return (
    <AbsoluteFill>
      <BrightBackdrop id="vm-hook" top="#FF7A2D" bottom="#FF2E63" accent={YELLOW} frame={frame} seed={11} />
      <StickerTitle text="این صدای منه؟!" sub="ویس خودتو پخش کردی؟" pop={pop} fontSize={126} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <g transform={`translate(540 980) scale(${punch}) translate(-540 -980)`}>
          <Burst x={650} y={960} r={540} fill={YELLOW} rotate={frame * 0.35} opacity={0.5} />
          <g transform={`translate(${shake} 0)`}>
            <BigPhone x={640} y={978 - (1 - phoneIn) * 120} frame={frame} scale={1.0} rotate={6} />
          </g>
          <QuestionMarks frame={frame} />
        </g>
        <MascotCharacter
          x={288}
          y={1435}
          scale={1.6}
          frame={frame + 20}
          fps={fps}
          emotion={frame < 55 ? 'disappointed' : 'surprised'}
          pose={frame < 55 ? 'stop' : 'shrug'}
          look="right"
        />
      </svg>
      {frame >= localBeat('hook', VOICE_MSG_BEATS.hookChip) ? (
        <StickerChip x={402} y={606} text="دلیلش توی سرته!" bg={YELLOW} scale={springPreset(frame, fps, localBeat('hook', VOICE_MSG_BEATS.hookChip), 'pop')} rotate={-4} fontSize={56} />
      ) : null}
    </AbsoluteFill>
  );
};

/**
 * صحنه ۲ — شش نمای مجزا با برش سخت روی شروع جمله‌ها تا صحنه بلند
 * «دو مسیر» یکنواخت نماند. زمان‌بندی کپشن و فریم بیت‌ها از storyboard
 * دست نخورده‌اند؛ فقط قاب‌بندی، پس‌زمینه و جای مسکات عوض می‌شود:
 *  A نمای باز و نشان‌های دو مسیر (v3) ← B مسیر هوا تا گوش شنونده (v4)
 *  ← C زوم اشعه ایکس استخوانی (v5) ← D نمای نزدیک حلزون و مسیر ارتعاش (v6)
 *  ← E موج بم (v7) ← F نمای باز جمع‌بندی هر دو مسیر (v8)
 * مسیر استخوانی از نظر آناتومی درست کشیده شده: ارتعاش حنجره در فک و
 * گونه و قاعده جمجمه پخش می‌شود و به حلزون داخل استخوان گیجگاهی
 * کنار گوش می‌رسد؛ خطی روی پیشانی یا بالای جمجمه نیست.
 */
const PATH_SHOTS = [
  { id: 'wide', from: 0, bgTop: '#00A8FF', bgBottom: '#6C3CE9', accent: YELLOW, title: 'صدات از دو مسیر میاد!', titleColor: TEAL, titleSize: 88 },
  { id: 'air', from: 101, bgTop: '#00C9B7', bgBottom: '#0057D9', accent: YELLOW, title: '۱) مسیر هوا', titleColor: SKY, titleSize: 96 },
  { id: 'bone', from: 184, bgTop: '#4A1D96', bgBottom: '#8F2D56', accent: '#FF7A2D', title: '۲) از استخوان جمجمه', titleColor: '#EA580C', titleSize: 84 },
  { id: 'vibration', from: 324, bgTop: '#2A145E', bgBottom: '#6C3CE9', accent: '#FF7A2D', title: 'ارتعاش تا گوش داخلی', titleColor: VIOLET, titleSize: 84 },
  { id: 'bass', from: 479, bgTop: '#FF7A2D', bgBottom: '#FF2E63', accent: YELLOW, title: 'بم‌ها پررنگ‌ترن!', titleColor: '#FF4D3D', titleSize: 96 },
  { id: 'warm', from: 556, bgTop: '#FFC400', bgBottom: '#FF7A2D', accent: TEAL, title: 'برای همین...', titleColor: TEAL, titleSize: 96 },
] as const;

export const Scene2Paths: React.FC = () => {
  const frame = useSceneFrame();
  const { fps } = useVideoConfig();
  const badgesAt = localBeat('paths', VOICE_MSG_BEATS.routeBadges);
  const airAt = localBeat('paths', VOICE_MSG_BEATS.airChip);
  const boneGlowAt = localBeat('paths', VOICE_MSG_BEATS.boneGlowStart);
  const boneAt = localBeat('paths', VOICE_MSG_BEATS.boneChip);
  const innerEarAt = localBeat('paths', VOICE_MSG_BEATS.innerEarChip);
  const bassAt = localBeat('paths', VOICE_MSG_BEATS.bassChip);
  const warmAt = localBeat('paths', VOICE_MSG_BEATS.warmChip);
  const warmStartAt = localBeat('paths', VOICE_MSG_BEATS.warmStart);
  const airEndAt = localBeat('paths', VOICE_MSG_BEATS.airEnd);
  const shot = [...PATH_SHOTS].reverse().find((s) => frame >= s.from) ?? PATH_SHOTS[0];
  // پانچ‌زوم کوتاه ابتدای هر نما؛ برش سخت روی شروع جمله است
  const punch = 1.1 - springPreset(frame, fps, shot.from, 'snappy') * 0.1;
  const titlePop = springPreset(frame, fps, shot.from, 'pop');
  const bassBounce = shot.id === 'bass' ? 1 + Math.abs(Math.sin(frame * 0.42)) * 0.035 : 1;
  return (
    <AbsoluteFill>
      <BrightBackdrop
        key={shot.id}
        id={`vm-paths-${shot.id}`}
        top={shot.bgTop}
        bottom={shot.bgBottom}
        accent={shot.accent}
        frame={frame}
        seed={23}
      />
      <StickerTitle text={shot.title} pop={titlePop} fontSize={shot.titleSize} color={shot.titleColor} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <g transform={`translate(540 920) scale(${punch}) translate(-540 -920)`}>
          {shot.id === 'wide' ? (
            <>
              <Burst x={500} y={860} r={620} fill="#FFFFFF" rotate={frame * 0.22} opacity={0.26} />
              <MascotCharacter x={500} y={830 + 375 * 2.5} scale={2.5} frame={frame} fps={fps} emotion="thinking" pose="hold" look="center" talking showGroundShadow={false} />
            </>
          ) : null}
          {shot.id === 'air' ? (
            <>
              <Burst x={330} y={800} r={560} fill="#FFFFFF" rotate={frame * 0.25} opacity={0.22} />
              <MascotCharacter x={330} y={780 + 375 * 3.3} scale={3.3} frame={frame} fps={fps} emotion="happy" pose="hold" look="right" talking showGroundShadow={false} />
              <MascotCharacter x={825} y={1440} scale={1.25} frame={frame + 40} fps={fps} emotion="happy" pose="idle" look="left" hoodieColor="#FF5D8F" showGroundShadow={false} />
              {frame >= airAt ? <AirToListenerArcs frame={frame} from={[345, 1028]} to={[702, 999]} /> : null}
            </>
          ) : null}
          {shot.id === 'bone' ? (
            <>
              <Burst x={630} y={820} r={600} fill="#FF7A2D" rotate={-frame * 0.2} opacity={0.3} />
              <MascotCharacter x={285} y={810 + 375 * 2.9} scale={2.9} frame={frame} fps={fps} emotion="thinking" pose="think" look="right" talking showGroundShadow={false} />
              {frame < boneGlowAt ? (
                <g fill="none" stroke="#FFC400" strokeLinecap="round">
                  {[70, 118, 166].map((r, i) => (
                    <circle key={r} cx={330} cy={1120} r={r + Math.sin(frame * 0.3 + i) * 8} strokeWidth={9 - i * 2} opacity={0.65 - i * 0.16} strokeDasharray="40 26" strokeDashoffset={-frame * 4} />
                  ))}
                </g>
              ) : (
                <XrayWindow frame={frame} cx={630} cy={820} size={1.62} scale={springPreset(frame, fps, boneGlowAt, 'pop')} glow={rangeMap(frame, boneGlowAt, boneAt, 0.4, 1)} />
              )}
            </>
          ) : null}
          {shot.id === 'vibration' ? (
            <>
              <Burst x={455} y={790} r={660} fill="#FF7A2D" rotate={frame * 0.18} opacity={0.28} />
              <MascotCharacter x={828} y={1390} scale={1.2} frame={frame} fps={fps} emotion="surprised" pose="shrug" look="left" talking showGroundShadow={false} />
              <XrayWindow frame={frame} cx={455} cy={790} size={2.05} glow={1} />
              {[0, 1, 2].map((i) => (
                <circle
                  key={i}
                  cx={455 + 92 * 2.05}
                  cy={790 + 20 * 2.05}
                  r={105 + i * 52 + Math.sin(frame * 0.3 + i * 1.2) * 10}
                  fill="none"
                  stroke="#FFC400"
                  strokeWidth={9 - i * 2}
                  opacity={0.6 - i * 0.16}
                />
              ))}
              <RouteProgress frame={frame} from={324} to={innerEarAt} />
            </>
          ) : null}
          {shot.id === 'bass' ? (
            <>
              <Burst x={500} y={780} r={640} fill={YELLOW} rotate={frame * 0.3} opacity={0.45} />
              {[430, 520].map((r, i) => (
                <circle key={r} cx={500} cy={760} r={r + Math.sin(frame * 0.42 + i * 1.4) * 18} fill="none" stroke="#FFFFFF" strokeWidth={10} opacity={0.4 - i * 0.14} />
              ))}
              <MascotCharacter x={500} y={760 + 375 * 3.15 * bassBounce} scale={3.15 * bassBounce} frame={frame} fps={fps} emotion="surprised" pose="shrug" look="center" talking showGroundShadow={false} />
              <WaveBars x={500} y={1305} frame={frame} color="#FF7A2D" scale={1.45} />
            </>
          ) : null}
          {shot.id === 'warm' ? (
            <>
              <circle cx={500} cy={820} r={540} fill="#FF7A2D" opacity={0.3 * rangeMap(frame, warmStartAt, warmAt, 0.35, 1)} />
              <Burst x={500} y={860} r={620} fill="#FFFFFF" rotate={frame * 0.22} opacity={0.3} />
              <MascotCharacter x={500} y={820 + 375 * 2.65} scale={2.65} frame={frame} fps={fps} emotion={frame >= warmAt ? 'confident' : 'happy'} pose="hold" look="center" talking showGroundShadow={false} />
              <AirPathArcs frame={frame} opacity={0.95} transform="translate(-25 27)" />
              <path d="M 625 745 L 745 855" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" strokeDasharray="20 18" strokeDashoffset={-frame * 3} opacity={0.85} />
              <XrayWindow frame={frame} cx={500} cy={585} size={1.05} glow={1} />
            </>
          ) : null}
          {frame >= badgesAt && shot.id !== 'vibration' && shot.id !== 'bone' ? (
            <>
              <RouteBadge
                x={shot.id === 'air' ? 150 : 188}
                y={shot.id === 'bass' ? 560 : 612}
                num="۱"
                label="هوا"
                color="#0891B2"
                scale={springPreset(frame, fps, badgesAt, 'pop') * (shot.id === 'air' || shot.id === 'warm' ? 1.05 : 0.82)}
                active={shot.id === 'air' || shot.id === 'warm'}
                dim={shot.id === 'bass'}
              />
              <RouteBadge
                x={shot.id === 'air' ? 850 : 842}
                y={shot.id === 'bass' ? 560 : 612}
                num="۲"
                label="استخوان"
                color="#EA580C"
                scale={springPreset(frame, fps, badgesAt + 14, 'pop') * (shot.id === 'warm' ? 1.05 : 0.82)}
                active={shot.id === 'bass' || shot.id === 'warm'}
                dim={shot.id === 'air'}
              />
            </>
          ) : null}
        </g>
      </svg>
      {frame >= airAt && frame < airEndAt ? (
        <>
          <StickerChip x={300} y={1240} text="مسیر هوا" bg={SKY} color="#FFFFFF" scale={springPreset(frame, fps, airAt, 'pop')} rotate={-5} fontSize={58} />
          <StickerChip x={420} y={1362} text="همونی که بقیه می‌شنون" bg="#FFFFFF" scale={springPreset(frame, fps, airAt + 42, 'pop')} rotate={2} fontSize={50} />
        </>
      ) : null}
      {frame >= boneAt && frame < innerEarAt ? (
        <StickerChip x={600} y={1262} text="رسانایی استخوانی" bg={YELLOW} scale={springPreset(frame, fps, boneAt, 'pop')} rotate={3} fontSize={56} />
      ) : null}
      {frame >= innerEarAt && frame < bassAt ? (
        <StickerChip x={500} y={1128} text="مستقیم به گوش داخلی" bg="#FFFFFF" scale={springPreset(frame, fps, innerEarAt, 'pop')} rotate={-3} fontSize={52} />
      ) : null}
      {frame >= bassAt && frame < warmStartAt ? (
        <StickerChip x={540} y={1118} text="صداهای بم رو پررنگ‌تر می‌کنه" bg="#FFFFFF" scale={springPreset(frame, fps, bassAt, 'pop')} rotate={-2} fontSize={48} />
      ) : null}
      {frame >= warmAt ? (
        <StickerChip x={540} y={1268} text="گرم‌تر و پرتره!" bg="#FF7A2D" color="#FFFFFF" scale={springPreset(frame, fps, warmAt, 'pop')} rotate={-2} fontSize={58} />
      ) : null}
    </AbsoluteFill>
  );
};

/**
 * نوار پیشرفت مسیر ارتعاش در نمای نزدیک: حنجره ← فک و جمجمه ← حلزون گوش.
 * راست‌به‌چپ خوانده می‌شود و نقطه نورانی در طول جمله v6 حرکت می‌کند.
 */
const RouteProgress: React.FC<{ frame: number; from: number; to: number }> = ({ frame, from, to }) => {
  const nodes: Array<[number, string]> = [
    [800, 'حنجره'],
    [540, 'فک و جمجمه'],
    [280, 'حلزون گوش'],
  ];
  const progress = rangeMap(frame, from, to, 0, 1);
  const dotX = 800 - progress * 520;
  return (
    <g fontFamily={DEFAULT_FONT_FAMILY} fontWeight={900}>
      <line x1={800} y1={1212} x2={280} y2={1212} stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" strokeDasharray="4 26" opacity={0.75} />
      <line x1={800} y1={1212} x2={dotX} y2={1212} stroke="#FFC400" strokeWidth={12} strokeLinecap="round" />
      {nodes.map(([x, label], i) => {
        const lit = progress >= i / 2 - 0.02;
        return (
          <g key={label}>
            <circle cx={x} cy={1212} r={lit ? 34 : 27} fill={lit ? '#FFC400' : '#FFFFFF'} stroke={INK} strokeWidth={8} />
            <text x={x} y={1284} textAnchor="middle" fontSize={38} fill="#FFFFFF" stroke={INK} strokeWidth={7} paintOrder="stroke">
              {label}
            </text>
          </g>
        );
      })}
      <circle cx={dotX} cy={1212} r={17} fill="#FF7A2D" stroke="#FFFFFF" strokeWidth={6} />
    </g>
  );
};

/** صحنه ۳ — گوشی فقط صدای توی هوا رو ضبط می‌کنه */
export const Scene3Recording: React.FC = () => {
  const frame = useSceneFrame();
  const { fps } = useVideoConfig();
  const pop = springPreset(frame, fps, 0, 'pop');
  const phoneIn = springPreset(frame, fps, 6, 'snappy');
  const stampIn = springPreset(frame, fps, localBeat('recording', VOICE_MSG_BEATS.bassStamp), 'pop');
  return (
    <AbsoluteFill>
      <BrightBackdrop id="vm-rec" top="#6C3CE9" bottom="#FF5D8F" accent={SKY} frame={frame} seed={37} />
      <StickerTitle text="میکروفون چی ضبط می‌کنه؟" sub="فقط مسیر هوایی رو" pop={pop} fontSize={74} color={VIOLET} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <Burst x={620} y={990} r={530} fill={SKY} rotate={-frame * 0.3} opacity={0.45} />
        <circle cx={628} cy={962} r={470 + Math.sin(frame * 0.22) * 22} fill="none" stroke="#FFFFFF" strokeWidth={8} opacity={0.35} />
        <g transform={`translate(0 ${(1 - phoneIn) * 150})`}>
          <BigPhone x={628} y={962} frame={frame} scale={1.0 + frame * 0.00014} rotate={-5} thin waveColor={SKY} />
        </g>
        {/* صدای توی سر ضبط نمی‌شود */}
        <g opacity={rangeMap(frame, localBeat('recording', VOICE_MSG_BEATS.bassCircle), localBeat('recording', VOICE_MSG_BEATS.bassCircle) + 9, 0, 1)}>
          <circle cx={238} cy={705} r={104} fill="#FFFFFF" stroke={INK} strokeWidth={10} />
          <WaveBars x={238} y={705} frame={frame} color="#FF7A2D" scale={0.48} />
          <StatusStamp x={322} y={618} status="bad" scale={stampIn} />
        </g>
        <MascotCharacter
          x={242}
          y={1455}
          scale={1.26}
          frame={frame}
          fps={fps}
          emotion={frame >= localBeat('recording', VOICE_MSG_BEATS.whoChip) ? 'surprised' : 'confused'}
          pose="shrug"
          look="right"
        />
      </svg>
      {frame >= localBeat('recording', VOICE_MSG_BEATS.bassStamp) ? (
        <StickerChip x={238} y={852} text="گرمای بم؟ نیست!" bg={YELLOW} scale={springPreset(frame, fps, localBeat('recording', VOICE_MSG_BEATS.bassStamp), 'pop')} rotate={-4} fontSize={46} />
      ) : null}
      {frame >= localBeat('recording', VOICE_MSG_BEATS.whoChip) ? (
        <StickerChip x={578} y={596} text="این صدای کیه؟" bg="#FFFFFF" scale={springPreset(frame, fps, localBeat('recording', VOICE_MSG_BEATS.whoChip), 'pop')} rotate={3} fontSize={52} />
      ) : null}
    </AbsoluteFill>
  );
};

/** صحنه ۴ — جمع‌بندی و سؤال کامنت‌گیر */
export const Scene4Payoff: React.FC = () => {
  const frame = useSceneFrame();
  const { fps } = useVideoConfig();
  const pop = springPreset(frame, fps, 0, 'pop');
  const stampIn = springPreset(frame, fps, localBeat('payoff', VOICE_MSG_BEATS.payoffStamp), 'pop');
  const questionIn = springPreset(frame, fps, localBeat('payoff', VOICE_MSG_BEATS.finalQuestion), 'pop');
  return (
    <AbsoluteFill>
      <BrightBackdrop id="vm-payoff" top="#FFC400" bottom="#FF7A2D" accent={TEAL} frame={frame} seed={49} />
      <StickerTitle text="صدات خراب نیست!" sub="فقط داری مثل بقیه می‌شنوی" pop={pop} fontSize={102} color={TEAL} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <Burst x={540} y={1020} r={560} fill="#FFFFFF" rotate={frame * 0.3} opacity={0.4} />
        <MascotCharacter
          x={468}
          y={1375}
          scale={1.62 + frame * 0.0003}
          frame={frame}
          fps={fps}
          emotion={frame < localBeat('payoff', VOICE_MSG_BEATS.finalQuestion) ? 'confident' : 'happy'}
          pose={frame >= localBeat('payoff', VOICE_MSG_BEATS.finalQuestion) ? 'celebrate' : frame >= localBeat('payoff', VOICE_MSG_BEATS.seriesChip) ? 'point' : 'hold'}
          look="center"
          talking={frame >= localBeat('payoff', VOICE_MSG_BEATS.seriesChip)}
        />
        <StatusStamp x={788} y={712} status="good" scale={stampIn * 1.35} />
        {frame >= localBeat('payoff', VOICE_MSG_BEATS.finalQuestion) ? (
          <g opacity={questionIn}>
            <BigPhone x={812} y={1095} frame={frame} scale={0.56} rotate={6} />
          </g>
        ) : null}
      </svg>
      {frame >= localBeat('payoff', VOICE_MSG_BEATS.finalQuestion) ? (
        <StickerChip x={540} y={572} text="تو هم از ویس خودت بدت میاد؟" bg="#FFFFFF" scale={questionIn} rotate={-3} fontSize={56} />
      ) : null}
      <StickerChip x={540} y={1440} text="چرا این‌طوری می‌شه؟" bg={INK} color={YELLOW} scale={springPreset(frame, fps, localBeat('payoff', VOICE_MSG_BEATS.seriesChip), 'pop')} rotate={2} fontSize={46} />
    </AbsoluteFill>
  );
};
