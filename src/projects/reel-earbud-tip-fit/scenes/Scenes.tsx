import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BRIGHT_PALETTE,
  BrightBackdrop,
  Burst,
  DEFAULT_FONT_FAMILY,
  HumanCharacter,
  StickerChip,
  StickerTitle,
  blendHumanPose,
  createIdlePose,
  createPointPose,
  createSurprisedPose,
  createThinkPose,
  rangeMap,
  springPreset,
} from '../../../engine';
import {
  BassWaves,
  BigEarbud,
  EarDiagram,
  SodaBottle,
  TipStand,
} from '../props/TipProps';

const {
  ink: INK,
  coral: CORAL,
  teal: TEAL,
  yellow: YELLOW,
  violet: VIOLET,
  pink: PINK,
  sky: SKY,
} = BRIGHT_PALETTE;
import { TIP_FIT_HERO } from '../storyboard';

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = springPreset(frame, fps, 0, 'pop');
  const earbudIn = springPreset(frame, fps, 10, 'snappy');
  // پانچ‌زوم اول صحنه + لرزش ایرباد لق
  const punch = 1.22 - springPreset(frame, fps, 0, 'snappy') * 0.22;
  const wobble = Math.sin(frame * 0.7) * 16;
  const pose = blendHumanPose(
    createSurprisedPose(frame, { fps, seed: 41 }),
    createThinkPose(frame, { fps, seed: 41 }),
    rangeMap(frame, 62, 104, 0, 0.85)
  );
  const bars = [0.18, 0.26, 0.2, 0.66, 0.85, 0.6, 0.92];
  return (
    <AbsoluteFill>
      <BrightBackdrop id="hook" top="#FF7A2D" bottom="#FF2E63" accent={YELLOW} frame={frame} seed={3} />
      <StickerTitle text="بیس نداره؟!" sub="شاید خراب نیست!" pop={pop} fontSize={132} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <g transform={`translate(540 960) scale(${punch}) translate(-540 -960)`}>
          <Burst x={620} y={930} r={520} fill={YELLOW} rotate={frame * 0.35} opacity={0.5} />
          {/* گوش غول‌پیکر، سوژه اصلی قاب */}
          <EarDiagram x={590} y={940} scale={1.62} side="right" />
          <BassWaves x={520} y={960} frame={frame} leak scale={1.55} />
          <g transform={`translate(${wobble} ${Math.cos(frame * 0.55) * 11})`}>
            <BigEarbud
              x={878 - earbudIn * 70}
              y={965}
              scale={1.28}
              rotate={-7}
              tipScale={0.7}
              tipColor={PINK}
              accent={CORAL}
            />
          </g>
          {/* علامت سؤال‌های بزرگ */}
          <text x={96} y={640} fontSize={150} fontWeight={900} fill={YELLOW} stroke={INK} strokeWidth={4} transform={`rotate(-14 96 640)`}>
            ؟
          </text>
          <text x={205} y={760} fontSize={96} fontWeight={900} fill="#FFFFFF" stroke={INK} strokeWidth={3} transform={`rotate(12 205 760)`}>
            ؟
          </text>
        </g>
        {/* اکولایزر بیس خوابیده */}
        <g transform="translate(548 1318)">
          <rect x={-14} y={-132} width={452} height={172} rx={40} fill="#FFFFFF" stroke={INK} strokeWidth={9} />
          {bars.map((h, i) => {
            const live = i < 3 ? h : h * (0.7 + Math.sin(frame * 0.4 + i) * 0.26);
            return (
              <rect
                key={i}
                x={22 + i * 58}
                y={16 - live * 118}
                width={40}
                height={live * 118}
                rx={16}
                fill={i < 3 ? '#B9C6D6' : TEAL}
                stroke={INK}
                strokeWidth={5}
              />
            );
          })}
          <g transform="translate(212 78)">
            <rect x={-86} y={-38} width={172} height={72} rx={36} fill={CORAL} stroke={INK} strokeWidth={6} />
            <text x={0} y={14} textAnchor="middle" fontSize={44} fontWeight={900} fill="#FFFFFF">
              بیس
            </text>
          </g>
        </g>
      </svg>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <HumanCharacter
          x={212}
          y={1490}
          scale={1.78}
          facing="right"
          frame={frame}
          fps={fps}
          seed={41}
          pose={pose}
          expression={frame < 62 ? 'surprised' : 'sad'}
          appearance={TIP_FIT_HERO}
          wearingEarbuds
          earbudColor={CORAL}
        />
      </svg>
      {frame > 60 ? (
        <StickerChip x={318} y={668} text="صدا نشت می‌کنه!" bg={YELLOW} scale={springPreset(frame, fps, 60, 'pop')} rotate={-5} fontSize={52} />
      ) : null}
    </AbsoluteFill>
  );
};

export const Scene2Bottle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = springPreset(frame, fps, 0, 'pop');
  const capLoose = rangeMap(frame, 10, 70, 0, 1, 'cinematic');
  const eqPop = springPreset(frame, fps, 46, 'pop');
  const pose = blendHumanPose(
    createIdlePose(frame, { fps, seed: 52 }),
    createPointPose(frame, { fps, seed: 52 }),
    rangeMap(frame, 20, 56, 0, 1)
  );
  return (
    <AbsoluteFill>
      <BrightBackdrop id="bottle" top="#00C2A8" bottom="#0077FF" accent={YELLOW} frame={frame} seed={7} />
      <StickerTitle text="مثل بطری نوشابه!" sub="درش شله، گازش می‌پره" pop={pop} color={TEAL} fontSize={100} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        {/* بطری غول‌پیکر */}
        <SodaBottle x={688} y={1010} scale={1.22} frame={frame} capLoose={capLoose} />
        <g opacity={rangeMap(frame, 40, 70, 0, 1)}>
          <Burst x={242} y={648} r={215} fill={YELLOW} rotate={-frame * 0.4} opacity={0.65} />
          <BigEarbud x={248} y={642} scale={0.78} rotate={7} flip tipScale={0.7} tipColor={PINK} accent={TEAL} />
        </g>
        {/* مساوی بزرگ بین ایرباد و بطری */}
        <g transform={`translate(466 656) scale(${eqPop})`}>
          <circle r={72} fill="#FFFFFF" stroke={INK} strokeWidth={10} />
          <text x={0} y={30} textAnchor="middle" fontSize={92} fontWeight={900} fill={INK}>
            =
          </text>
        </g>
        <BassWaves x={300} y={980} frame={frame} leak scale={0.8} color={YELLOW} />
      </svg>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <HumanCharacter
          x={208}
          y={1500}
          scale={1.72}
          facing="right"
          frame={frame}
          fps={fps}
          seed={52}
          pose={pose}
          expression="happy"
          appearance={TIP_FIT_HERO}
          wearingEarbuds
          earbudColor={TEAL}
        />
      </svg>
      {frame > 96 ? (
        <StickerChip x={300} y={1150} text="سری شل = درِ شل!" bg={YELLOW} scale={springPreset(frame, fps, 96, 'pop')} rotate={-4} fontSize={48} />
      ) : null}
    </AbsoluteFill>
  );
};

export const Scene3Sizes: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = springPreset(frame, fps, 0, 'pop');
  const smallActive = springPreset(frame, fps, 6, 'pop') * (1 - rangeMap(frame, 96, 114, 0, 0.75));
  const largeActive = springPreset(frame, fps, 107, 'pop') * (1 - rangeMap(frame, 214, 229, 0, 0.6));
  const mediumActive = 0.3 + springPreset(frame, fps, 214, 'pop') * 0.85;
  return (
    <AbsoluteFill>
      <BrightBackdrop id="sizes" top="#5B2EE5" bottom="#00A8FF" accent={PINK} frame={frame} seed={11} />
      <StickerTitle text="سایز اشتباه، دردسر!" sub="کوچک و بزرگ، هر دو اذیت می‌کنن" pop={pop} color={VIOLET} fontSize={92} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <TipStand x={198} y={972} label="کوچک" tipScale={0.55} color={CORAL} active={Math.min(1.15, smallActive)} status="bad" frame={frame} />
        <TipStand x={540} y={972} label="متوسط" tipScale={0.92} color={TEAL} active={Math.min(1.15, mediumActive)} status={frame > 214 ? 'good' : 'wait'} frame={frame} />
        <TipStand x={882} y={972} label="بزرگ" tipScale={1.32} color={VIOLET} active={Math.min(1.15, largeActive)} status="bad" frame={frame} />
      </svg>
      {frame < 107 ? (
        <StickerChip x={268} y={592} text="لق می‌زنه!" bg={YELLOW} scale={springPreset(frame, fps, 14, 'pop')} rotate={-5} fontSize={54} />
      ) : frame < 214 ? (
        <StickerChip x={790} y={592} text="گوش رو اذیت می‌کنه!" bg={YELLOW} scale={springPreset(frame, fps, 118, 'pop')} rotate={3} fontSize={48} />
      ) : (
        <StickerChip x={540} y={592} text="متوسط رو هم امتحان کن" bg={YELLOW} scale={springPreset(frame, fps, 214, 'pop')} rotate={-2} fontSize={48} />
      )}
    </AbsoluteFill>
  );
};

export const Scene4Fit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = springPreset(frame, fps, 0, 'pop');
  const seated = springPreset(frame, fps, 8, 'snappy');
  const leftRight = springPreset(frame, fps, 175, 'pop');
  const pulse = 1 + Math.sin(frame * 0.14) * 0.03;
  return (
    <AbsoluteFill>
      <BrightBackdrop id="fit" top="#FF5D8F" bottom="#6C3CE9" accent={YELLOW} frame={frame} seed={17} />
      {/* دو نیمه متضاد چپ/راست */}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <rect x={0} y={470} width={540} height={880} fill={TEAL} opacity={0.55} />
        <rect x={540} y={470} width={540} height={880} fill={CORAL} opacity={0.5} />
        <line x1={540} y1={470} x2={540} y2={1350} stroke="#FFFFFF" strokeWidth={12} strokeDasharray="34 26" />
        {/* پنل‌های سفید ضخیم */}
        <rect x={36} y={512} width={472} height={620} rx={56} fill="#FFFFFF" stroke={INK} strokeWidth={12} />
        <rect x={572} y={512} width={472} height={620} rx={56} fill="#FFFFFF" stroke={INK} strokeWidth={12} />
        {/* حلقه‌های پالس دور گوش‌ها */}
        {[282, 798].map((cx) => (
          <circle
            key={cx}
            cx={cx}
            cy={822}
            r={252 * pulse}
            fill="none"
            stroke={cx === 282 ? TEAL : CORAL}
            strokeWidth={10}
            opacity={0.55}
          />
        ))}
        {/* گوش چپ: جلو به سمت راست، سری ایرباد به سمت کانال (راست) */}
        <EarDiagram x={290} y={822} scale={0.98} side="left" />
        {/* گوش راست: جلو به سمت چپ، سری ایرباد به سمت کانال (چپ) */}
        <EarDiagram x={790} y={822} scale={0.98} side="right" />
        <g transform={`translate(${-(1 - seated) * 110} 0)`}>
          <BigEarbud x={192} y={845} scale={0.8} rotate={5} flip tipScale={0.95} tipColor={SKY} accent={TEAL} />
        </g>
        <g transform={`translate(${(1 - seated) * 110} 0)`}>
          <BigEarbud x={888} y={845} scale={0.8} rotate={-5} tipScale={1.25} tipColor={PINK} accent={CORAL} />
        </g>
        {/* تیک‌های سبز بزرگ روی هر پنل */}
        {[452, 988].map((cx, i) => {
          const s = springPreset(frame, fps, 44 + i * 26, 'pop');
          return (
            <g key={cx} transform={`translate(${cx} 566) rotate(-12) scale(${s})`}>
              <circle r={54} fill="#00C853" stroke="#FFFFFF" strokeWidth={10} />
              <path d="M-27 2 L-7 25 L32 -23" fill="none" stroke="#FFFFFF" strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          );
        })}
      </svg>
      <StickerTitle text="سایز درست یعنی…" sub="چفت، راحت و بدون لق‌زدن" pop={pop} color={PINK} fontSize={100} />
      <StickerChip x={272} y={1206} text="گوش چپ: متوسط" bg={TEAL} color="#FFFFFF" fontSize={48} scale={0.95 + leftRight * 0.18} rotate={-2} />
      <StickerChip x={808} y={1206} text="گوش راست: بزرگ" bg={CORAL} color="#FFFFFF" fontSize={48} scale={0.95 + leftRight * 0.18} rotate={2} />
      <StickerChip x={248} y={1352} text="راحت می‌شینه" bg="#FFFFFF" fontSize={42} scale={springPreset(frame, fps, 34, 'pop')} />
      <StickerChip x={540} y={1352} text="لق نمی‌زنه" bg={YELLOW} fontSize={42} scale={springPreset(frame, fps, 86, 'pop')} />
      <StickerChip x={832} y={1352} text="صدای بیرون کمتر" bg="#FFFFFF" fontSize={42} scale={springPreset(frame, fps, 114, 'pop')} />
    </AbsoluteFill>
  );
};

export const Scene5Checklist: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = springPreset(frame, fps, 0, 'pop');
  const checks = [
    { text: 'هر سه سایز رو امتحان کن', at: 80, color: CORAL },
    { text: 'چپ و راست رو جدا تست کن', at: 112, color: TEAL },
    { text: 'بعد ولوم رو زیاد کن', at: 144, color: VIOLET },
  ];
  return (
    <AbsoluteFill>
      <BrightBackdrop id="final" top="#FFC400" bottom="#00B8A9" accent={CORAL} frame={frame} seed={23} />
      <StickerTitle text="قبل از خرید…" sub="هر سه سایز سری رو امتحان کن" pop={pop} color={CORAL} fontSize={108} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <TipStand x={198} y={792} label="کوچک" tipScale={0.55} color={CORAL} active={0.5} status="wait" frame={frame} />
        <TipStand x={540} y={792} label="متوسط" tipScale={0.92} color={TEAL} active={1} status="good" frame={frame} />
        <TipStand x={882} y={792} label="بزرگ" tipScale={1.32} color={VIOLET} active={0.5} status="wait" frame={frame} />
        {/* بوکمارک ذخیره بزرگ */}
        <g transform={`translate(952 330) rotate(8) scale(${springPreset(frame, fps, 118, 'pop')})`}>
          <path
            d="M-58 -110 L58 -110 L58 130 L0 74 L-58 130 Z"
            fill={CORAL}
            stroke={INK}
            strokeWidth={10}
            strokeLinejoin="round"
          />
          <text x={0} y={2} textAnchor="middle" fontSize={52} fontWeight={900} fill="#FFFFFF">
            ذخیره
          </text>
          <text x={0} y={62} textAnchor="middle" fontSize={52} fontWeight={900} fill="#FFFFFF">
            کن!
          </text>
        </g>
      </svg>
      {frame < 85 ? (
        <StickerChip x={470} y={566} text="ولوم تا ته؟ صبر کن!" bg="#FFFFFF" scale={springPreset(frame, fps, 8, 'pop')} rotate={-3} fontSize={52} />
      ) : null}
      <div
        style={{
          position: 'absolute',
          left: 96,
          right: 170,
          top: 1072,
          direction: 'rtl',
          fontFamily: DEFAULT_FONT_FAMILY,
          zIndex: 34,
        }}
      >
        {checks.map((item, i) => {
          const s = springPreset(frame, fps, item.at, 'pop');
          return (
            <div
              key={item.text}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                backgroundColor: '#FFFFFF',
                border: `8px solid ${INK}`,
                borderRadius: 34,
                padding: '11px 28px',
                marginBottom: 12,
                opacity: Math.min(1, s),
                transform: `translateX(${((1 - s) * (i % 2 === 0 ? 140 : -140)).toFixed(1)}px) rotate(${((1 - s) * -4).toFixed(2)}deg) scale(${(0.85 + s * 0.15).toFixed(3)})`,
                boxShadow: `12px 12px 0 ${item.color}`,
              }}
            >
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: 999,
                  backgroundColor: '#00C853',
                  border: `6px solid ${INK}`,
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 44,
                  fontWeight: 900,
                  flexShrink: 0,
                }}
              >
                ✓
              </div>
              <div style={{ fontSize: 50, fontWeight: 900, color: INK, whiteSpace: 'nowrap' }}>
                {item.text}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
