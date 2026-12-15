import React, { useId } from 'react';
import {
  DEFAULT_FONT_FAMILY,
  DEFAULT_MONO_FAMILY,
  clamp,
  seededRandom,
  toPersianDigits,
  withAlpha,
} from '../../../engine';

/**
 * ساعت دیواری ۵ دقیقه‌ای با عقربه متحرک و قوس تپنده
 */
export const WallCountdownClock: React.FC<{
  cx: number;
  cy: number;
  radius?: number;
  frame: number;
  stress?: number;
}> = ({ cx, cy, radius = 92, frame, stress = 0 }) => {
  const pulse = 1 + Math.sin(frame * 0.24) * (0.02 + stress * 0.04);
  const minuteAngle = -90 + (frame / 144) * 30;
  const secondAngle = -90 + Math.floor(frame / 15) * 30;
  const shakeX = stress > 0.3 ? Math.sin(frame * 1.9) * stress * 4 : 0;

  return (
    <g transform={`translate(${(cx + shakeX).toFixed(1)}, ${cy}) scale(${pulse.toFixed(3)})`}>
      <circle
        cx={0}
        cy={0}
        r={radius + 14}
        fill={withAlpha(stress > 0.5 ? '#EF4444' : '#38BDF8', 0.14)}
      />
      <circle
        cx={0}
        cy={0}
        r={radius}
        fill="#0F172A"
        stroke={stress > 0.5 ? '#F87171' : '#38BDF8'}
        strokeWidth={7}
      />
      {/* قوس ۵ دقیقه (۳۰ درجه روی صفحه ساعت) */}
      <path
        d={`M 0 0 L 0 ${-radius + 14} A ${radius - 14} ${radius - 14} 0 0 1 ${
          (radius - 14) * 0.5
        } ${-(radius - 14) * 0.866} Z`}
        fill={withAlpha('#FBBF24', 0.35)}
        stroke="#FBBF24"
        strokeWidth={2}
      />
      {/* خط‌کش ساعت */}
      {Array.from({ length: 12 }).map((_, i) => {
        const ang = (i * 30 * Math.PI) / 180;
        const r1 = radius - 16;
        const r2 = radius - 6;
        return (
          <line
            key={i}
            x1={Math.cos(ang) * r1}
            y1={Math.sin(ang) * r1}
            x2={Math.cos(ang) * r2}
            y2={Math.sin(ang) * r2}
            stroke={i % 3 === 0 ? '#F8FAFC' : '#64748B'}
            strokeWidth={i % 3 === 0 ? 4 : 2}
            strokeLinecap="round"
          />
        );
      })}
      {/* عقربه دقیقه */}
      <line
        x1={0}
        y1={0}
        x2={Math.cos((minuteAngle * Math.PI) / 180) * (radius * 0.62)}
        y2={Math.sin((minuteAngle * Math.PI) / 180) * (radius * 0.62)}
        stroke="#F8FAFC"
        strokeWidth={6}
        strokeLinecap="round"
      />
      {/* عقربه ثانیه */}
      <line
        x1={0}
        y1={0}
        x2={Math.cos((secondAngle * Math.PI) / 180) * (radius * 0.72)}
        y2={Math.sin((secondAngle * Math.PI) / 180) * (radius * 0.72)}
        stroke="#F43F5E"
        strokeWidth={3}
        strokeLinecap="round"
      />
      <circle cx={0} cy={0} r={7} fill="#FBBF24" />
      <rect
        x={-48}
        y={radius + 12}
        width={96}
        height={34}
        rx={12}
        fill="#1E293B"
        stroke="#FBBF24"
        strokeWidth={2}
      />
      <text
        x={0}
        y={radius + 36}
        textAnchor="middle"
        fill="#FEF08A"
        fontFamily={DEFAULT_FONT_FAMILY}
        fontSize={22}
        fontWeight={900}
      >
        ۰۵:۰۰
      </text>
    </g>
  );
};

/**
 * تلویزیون پرسرصدا با بلندگوی لرزان، صفحه نویزی و امواج صوتی تهاجمی
 */
export const NoisyTelevision: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
  intensity?: number;
}> = ({ x, y, scale = 1, frame, intensity = 1 }) => {
  const thump = Math.sin(frame * 0.95) * 4 * intensity;
  const shakeRot = Math.sin(frame * 1.45) * 2.4 * intensity;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale}) rotate(${shakeRot.toFixed(2)})`}>
      {/* آنتن */}
      <line x1={-36} y1={-110} x2={-78} y2={-168} stroke="#94A3B8" strokeWidth={5} strokeLinecap="round" />
      <line x1={36} y1={-110} x2={78} y2={-162} stroke="#94A3B8" strokeWidth={5} strokeLinecap="round" />
      <circle cx={-78} cy={-168} r={7} fill="#F43F5E" />
      <circle cx={78} cy={-162} r={7} fill="#FBBF24" />

      {/* بدنه تلویزیون */}
      <rect
        x={-142}
        y={-112}
        width={284}
        height={196}
        rx={26}
        fill="#1E293B"
        stroke="#F43F5E"
        strokeWidth={5}
      />
      {/* پایه */}
      <path d="M -92 84 L -112 114 M 92 84 L 112 114" stroke="#475569" strokeWidth={10} strokeLinecap="round" />

      {/* صفحه نمایش پرسرصدا */}
      <rect x={-122} y={-92} width={174} height={152} rx={16} fill="#0F172A" />
      {[0, 1, 2, 3, 4].map((i) => {
        const barH = 26 + Math.abs(Math.sin(frame * 0.55 + i * 1.3)) * 96 * intensity;
        const colors = ['#EF4444', '#F59E0B', '#38BDF8', '#A855F7', '#F43F5E'];
        return (
          <rect
            key={i}
            x={-106 + i * 31}
            y={46 - barH}
            width={22}
            height={barH}
            rx={6}
            fill={colors[i]}
          />
        );
      })}
      {/* نوار خبر فوری */}
      <rect x={-116} y={-84} width={162} height={26} rx={6} fill="#DC2626" />
      <text
        x={-35}
        y={-65}
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily={DEFAULT_FONT_FAMILY}
        fontSize={16}
        fontWeight={900}
      >
        صدای ۱۰۰٪ !
      </text>

      {/* اسپیکر سمت راست تلویزیون با لرزش بیس */}
      <g transform={`translate(95, -18) scale(${(1 + thump * 0.025).toFixed(3)})`}>
        <circle cx={0} cy={-26} r={26} fill="#0F172A" stroke="#64748B" strokeWidth={3} />
        <circle cx={0} cy={-26} r={10 + Math.abs(thump)} fill="#F43F5E" />
        <circle cx={0} cy={36} r={26} fill="#0F172A" stroke="#64748B" strokeWidth={3} />
        <circle cx={0} cy={36} r={10 + Math.abs(thump)} fill="#F59E0B" />
      </g>

      {/* امواج صوتی تهاجمی خارج‌شونده به سمت راست */}
      {[0, 1, 2].map((w) => {
        const phase = ((frame * 0.08 + w * 0.33) % 1);
        const offset = 152 + phase * 115;
        const alpha = (1 - phase) * 0.9 * intensity;
        return (
          <path
            key={w}
            d={`M ${offset} ${-58 - phase * 26} Q ${offset + 34} -14 ${offset} ${30 + phase * 26}`}
            fill="none"
            stroke={w % 2 === 0 ? '#F43F5E' : '#FBBF24'}
            strokeWidth={6}
            strokeLinecap="round"
            opacity={alpha}
          />
        );
      })}
    </g>
  );
};

/**
 * ماشین بوق‌زن شهری با چرخ‌های چرخان، چراغ روشن و امواج بوق
 */
export const HonkingCar: React.FC<{
  x: number;
  y: number;
  scale?: number;
  color?: string;
  facing?: 'left' | 'right';
  frame: number;
  honkPhase?: number;
}> = ({
  x,
  y,
  scale = 1,
  color = '#F59E0B',
  facing = 'right',
  frame,
  honkPhase = 0,
}) => {
  const bounce = Math.sin(frame * 0.65 + honkPhase) * 3.5;
  const flip = facing === 'left' ? -1 : 1;
  const isHonking = Math.sin(frame * 0.32 + honkPhase) > -0.15;

  return (
    <g transform={`translate(${x}, ${(y + bounce).toFixed(1)}) scale(${flip * scale}, ${scale})`}>
      {/* سایه زمین */}
      <ellipse cx={0} cy={46} rx={104} ry={12} fill="rgba(2, 6, 23, 0.45)" />
      {/* بدنه ماشین */}
      <path
        d="M -98 22 L -92 -8 L -52 -48 L 36 -48 L 76 -6 L 106 4 Q 112 18 102 32 L -96 32 Z"
        fill={color}
        stroke="#0F172A"
        strokeWidth={4}
        strokeLinejoin="round"
      />
      {/* شیشه‌ها */}
      <path
        d="M -46 -38 L -2 -38 L -2 -8 L -74 -8 Z"
        fill="#BAE6FD"
        opacity={0.9}
      />
      <path
        d="M 8 -38 L 32 -38 L 62 -8 L 8 -8 Z"
        fill="#E0F2FE"
        opacity={0.9}
      />
      {/* چراغ جلو */}
      <rect x={92} y={4} width={14} height={14} rx={4} fill="#FEF08A" />
      <polygon
        points="106,6 168,-14 168,34 106,18"
        fill={withAlpha('#FEF08A', isHonking ? 0.28 : 0.12)}
      />
      {/* چرخ‌ها */}
      {[-56, 56].map((wx) => (
        <g key={wx} transform={`translate(${wx}, 30) rotate(${(frame * 14) % 360})`}>
          <circle cx={0} cy={0} r={22} fill="#0F172A" stroke="#334155" strokeWidth={4} />
          <circle cx={0} cy={0} r={9} fill="#CBD5E1" />
          <line x1={-9} y1={0} x2={9} y2={0} stroke="#475569" strokeWidth={2.5} />
          <line x1={0} y1={-9} x2={0} y2={9} stroke="#475569" strokeWidth={2.5} />
        </g>
      ))}

      {/* امواج بوق و متن کمیک */}
      {isHonking ? (
        <g transform="translate(120, -16)">
          <path
            d="M 0 -18 Q 22 0 0 18 M 16 -30 Q 44 0 16 30"
            fill="none"
            stroke="#FEF08A"
            strokeWidth={5}
            strokeLinecap="round"
          />
          <g transform={`translate(54, -26) scale(${flip}, 1)`}>
            <rect
              x={-36}
              y={-18}
              width={72}
              height={32}
              rx={10}
              fill="#EF4444"
              stroke="#FEF08A"
              strokeWidth={2.5}
            />
            <text
              x={0}
              y={5}
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={DEFAULT_FONT_FAMILY}
              fontSize={19}
              fontWeight={900}
            >
              بوق!
            </text>
          </g>
        </g>
      ) : null}
    </g>
  );
};

/**
 * دسی‌بل‌متر زنده (از قرمز ۹۸ دسی‌بل در شلوغی تا فیروزه‌ای ۲۴ دسی‌بل با ANC)
 */
export const DecibelMeterHud: React.FC<{
  db: number;
  ancActive?: boolean;
  top?: number;
  right?: number;
}> = ({ db, ancActive = false, top = 160, right = 72 }) => {
  const clampedDb = clamp(Math.round(db), 18, 105);
  const ratio = clamp((clampedDb - 20) / 80, 0.05, 1);
  const accent = ancActive
    ? '#38BDF8'
    : clampedDb > 82
      ? '#F43F5E'
      : clampedDb > 65
        ? '#F59E0B'
        : '#38BDF8';

  const bars = 10;

  return (
    <div
      style={{
        position: 'absolute',
        top,
        right,
        backgroundColor: 'rgba(11, 17, 38, 0.9)',
        border: `2.5px solid ${withAlpha(accent, 0.8)}`,
        borderRadius: 20,
        padding: '12px 18px',
        minWidth: 200,
        boxShadow: `0 12px 30px rgba(2, 6, 23, 0.55), 0 0 22px ${withAlpha(accent, 0.25)}`,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          marginBottom: 8,
        }}
      >
        <span
          style={{
            fontFamily: DEFAULT_MONO_FAMILY,
            fontSize: 16,
            fontWeight: 800,
            color: accent,
            letterSpacing: '0.06em',
          }}
        >
          {ancActive ? 'ANC ON' : 'NOISE'}
        </span>
        <span
          style={{
            fontFamily: DEFAULT_FONT_FAMILY,
            fontSize: 28,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1,
          }}
        >
          {toPersianDigits(clampedDb)}{' '}
          <span style={{ fontSize: 15, color: '#94A3B8', fontFamily: DEFAULT_MONO_FAMILY }}>
            dB
          </span>
        </span>
      </div>
      <div style={{ display: 'flex', gap: 5, alignItems: 'flex-end', height: 22 }}>
        {Array.from({ length: bars }).map((_, idx) => {
          const active = (idx + 1) / bars <= ratio;
          const barColor = ancActive
            ? '#38BDF8'
            : idx >= 7
              ? '#F43F5E'
              : idx >= 4
                ? '#F59E0B'
                : '#22C55E';
          return (
            <div
              key={idx}
              style={{
                flex: 1,
                height: `${45 + idx * 6}%`,
                borderRadius: 4,
                backgroundColor: active ? barColor : 'rgba(148, 163, 184, 0.18)',
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

/**
 * لامپ ایده درخشان برای لحظه «ولی صبر کن...»
 */
export const IdeaLightbulb: React.FC<{
  x: number;
  y: number;
  scale?: number;
  glow?: number;
  frame: number;
}> = ({ x, y, scale = 1, glow = 1, frame }) => {
  const uid = useId().replace(/:/g, '');
  const pulse = 1 + Math.sin(frame * 0.25) * 0.06;

  return (
    <g transform={`translate(${x}, ${y}) scale(${(scale * pulse).toFixed(3)})`}>
      <defs>
        <radialGradient id={`bulb-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={withAlpha('#FEF08A', 0.85 * glow)} />
          <stop offset="55%" stopColor={withAlpha('#F59E0B', 0.25 * glow)} />
          <stop offset="100%" stopColor={withAlpha('#F59E0B', 0)} />
        </radialGradient>
      </defs>
      <circle cx={0} cy={-8} r={92} fill={`url(#bulb-glow-${uid})`} />
      {/* پرتوهای نور */}
      {Array.from({ length: 8 }).map((_, i) => {
        const ang = (i * 45 * Math.PI) / 180;
        const r1 = 46;
        const r2 = 64 + Math.sin(frame * 0.3 + i) * 6;
        return (
          <line
            key={i}
            x1={Math.cos(ang) * r1}
            y1={-10 + Math.sin(ang) * r1}
            x2={Math.cos(ang) * r2}
            y2={-10 + Math.sin(ang) * r2}
            stroke="#FEF08A"
            strokeWidth={4.5}
            strokeLinecap="round"
            opacity={glow}
          />
        );
      })}
      {/* حباب شیشه‌ای لامپ */}
      <path
        d="M -28 -10 A 30 30 0 1 1 28 -10 C 24 6 16 14 14 26 L -14 26 C -16 14 -24 6 -28 -10 Z"
        fill="#FEF08A"
        stroke="#F59E0B"
        strokeWidth={4}
      />
      {/* رشته داخلی */}
      <path
        d="M -8 24 L -8 2 L -3 -4 L 3 2 L 8 -4 L 8 24"
        fill="none"
        stroke="#D97706"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* سرپیچ */}
      <rect x={-13} y={26} width={26} height={16} rx={5} fill="#475569" stroke="#1E293B" strokeWidth={2.5} />
      <line x1={-11} y1={32} x2={11} y2={32} stroke="#94A3B8" strokeWidth={2} />
      <line x1={-11} y1={37} x2={11} y2={37} stroke="#94A3B8" strokeWidth={2} />
    </g>
  );
};

/**
 * نمایش زنده حذف نویز با امواج متضاد (Anti-Phase Cancellation)
 * موج قرمز مزاحم + موج فیروزه‌ای معکوس ANC = خط آرامش!
 */
export const AcousticWaveCancel: React.FC<{
  x: number;
  y: number;
  width: number;
  height: number;
  frame: number;
  cancelProgress: number; // 0 = full noise, 1 = fully cancelled
}> = ({ x, y, width, height, frame, cancelProgress }) => {
  const samples = 44;
  const midY = y + height / 2;
  const amp = height * 0.36;

  const noisePoints: string[] = [];
  const antiPoints: string[] = [];
  const resultPoints: string[] = [];

  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const px = x + t * width;
    const env = Math.sin(t * Math.PI);
    const wave =
      (Math.sin(t * 16 - frame * 0.24) * 0.65 +
        Math.sin(t * 29 + frame * 0.35) * 0.35) *
      amp *
      env;

    const residual = wave * (1 - cancelProgress * 0.92);
    noisePoints.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${(midY + wave).toFixed(1)}`);
    antiPoints.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${(midY - wave * cancelProgress).toFixed(1)}`);
    resultPoints.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${(midY + residual).toFixed(1)}`);
  }

  return (
    <g>
      <rect
        x={x - 18}
        y={y - 16}
        width={width + 36}
        height={height + 32}
        rx={22}
        fill="rgba(11, 17, 38, 0.78)"
        stroke={withAlpha('#38BDF8', 0.45)}
        strokeWidth={2}
      />
      {/* موج نویز مزاحم */}
      <path
        d={noisePoints.join(' ')}
        fill="none"
        stroke="#F43F5E"
        strokeWidth={3.5}
        opacity={0.75 * (1 - cancelProgress * 0.55)}
        strokeLinecap="round"
      />
      {/* موج معکوس ANC */}
      {cancelProgress > 0.05 ? (
        <path
          d={antiPoints.join(' ')}
          fill="none"
          stroke="#38BDF8"
          strokeWidth={3}
          strokeDasharray="8 6"
          opacity={0.85 * cancelProgress}
          strokeLinecap="round"
        />
      ) : null}
      {/* خروجی نهایی آرام */}
      <path
        d={resultPoints.join(' ')}
        fill="none"
        stroke="#FEF08A"
        strokeWidth={4.5}
        strokeLinecap="round"
      />
    </g>
  );
};

/**
 * نت‌های موسیقی شناور برای حس آرامش و موزیک موردعلاقه
 */
export const MusicNotesStream: React.FC<{
  cx: number;
  cy: number;
  frame: number;
  opacity?: number;
  count?: number;
}> = ({ cx, cy, frame, opacity = 1, count = 8 }) => {
  if (opacity <= 0.01) {
    return null;
  }

  const symbols = ['♪', '♫', '♬'];

  return (
    <g opacity={opacity}>
      {Array.from({ length: count }).map((_, i) => {
        const speed = 0.012 + seededRandom(i * 19 + 3) * 0.009;
        const p = (frame * speed + i / count) % 1;
        const spreadX = (seededRandom(i * 31 + 7) - 0.5) * 520;
        const nx = cx + spreadX + Math.sin(p * Math.PI * 2 + i) * 32;
        const ny = cy - p * 340;
        const alpha = Math.sin(p * Math.PI);
        const size = 34 + (i % 3) * 10;
        const color = i % 2 === 0 ? '#FEF08A' : '#7DD3FC';

        return (
          <text
            key={i}
            x={nx}
            y={ny}
            textAnchor="middle"
            fill={color}
            fontFamily={DEFAULT_FONT_FAMILY}
            fontSize={size}
            fontWeight={900}
            opacity={alpha * 0.92}
          >
            {symbols[i % symbols.length]}
          </text>
        );
      })}
    </g>
  );
};
