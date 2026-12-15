import React from 'react';
import { DEFAULT_FONT_FAMILY, DEFAULT_MONO_FAMILY } from '../context';
import { drawSvgPath, organicWave, springPreset } from '../core/motion';
import { blendHexColors } from '../themes';
import { clamp, seededRange } from '../utils';

/* ============================================================================
   ۱. خط آسمان شهر رویه‌ای (ProceduralCitySkyline) — بدون عکس، چندلایه و پارالاکس
============================================================================ */

export interface ProceduralCitySkylineProps {
  width: number;
  groundY: number;
  frame: number;
  parallaxX?: number;
  seed?: number;
  buildingColor?: string;
  windowColor?: string;
  buildingCount?: number;
}

export const ProceduralCitySkyline: React.FC<ProceduralCitySkylineProps> = ({
  width,
  groundY,
  frame,
  parallaxX = 0,
  seed = 10,
  buildingColor = '#1E1B4B',
  windowColor = '#FEF08A',
  buildingCount = 14,
}) => {
  const shade = blendHexColors(buildingColor, '#020617', 0.35);
  const step = (width + 240) / Math.max(1, buildingCount);

  return (
    <g transform={`translate(${(parallaxX * 0.32 - 120).toFixed(1)}, 0)`}>
      {Array.from({ length: buildingCount }, (_, i) => {
        const bw = seededRange(seed * 100 + i * 17.3, step * 0.65, step * 1.18);
        const bh = seededRange(seed * 200 + i * 29.1, 140, 380);
        const bx = i * step + seededRange(seed * 300 + i * 11.7, -14, 14);
        const by = groundY - bh;
        const cols = Math.max(2, Math.floor(bw / 26));
        const rows = Math.max(3, Math.floor(bh / 34));

        return (
          <g key={i}>
            {/* بدنه ساختمان */}
            <rect x={bx} y={by} width={bw} height={bh + 18} rx={4} fill={i % 2 === 0 ? buildingColor : shade} />
            {/* آنتن اختیاری روی سقف */}
            {i % 3 === 0 ? (
              <g>
                <line
                  x1={bx + bw * 0.5}
                  y1={by}
                  x2={bx + bw * 0.5}
                  y2={by - 32}
                  stroke={buildingColor}
                  strokeWidth={3}
                />
                <circle
                  cx={bx + bw * 0.5}
                  cy={by - 34}
                  r={3.5}
                  fill="#F43F5E"
                  opacity={0.4 + 0.6 * (0.5 + 0.5 * Math.sin(frame * 0.14 + i))}
                />
              </g>
            ) : null}

            {/* پنجره‌های روشن */}
            {Array.from({ length: rows }, (_, r) =>
              Array.from({ length: cols }, (_, c) => {
                const litSeed = seededRange(seed * 999 + i * 43 + r * 13 + c * 7, 0, 1);
                if (litSeed < 0.48) {
                  return null;
                }
                const wx = bx + 11 + c * ((bw - 22) / cols);
                const wy = by + 16 + r * 28;
                const flicker = 0.72 + 0.28 * Math.sin(frame * 0.04 + i + r * 2 + c);
                return (
                  <rect
                    key={`${r}-${c}`}
                    x={wx}
                    y={wy}
                    width={9}
                    height={14}
                    rx={2}
                    fill={windowColor}
                    opacity={0.45 * flicker}
                  />
                );
              })
            )}
          </g>
        );
      })}
    </g>
  );
};

/* ============================================================================
   ۲. میز کار استودیویی رویه‌ای + مانیتور کد زنده + ماگ با بخار متحرک
============================================================================ */

export interface ProceduralDeskSetupProps {
  x: number;
  y: number;
  scale?: number;
  frame: number;
  deskColor?: string;
  accentColor?: string;
}

export const ProceduralDeskSetup: React.FC<ProceduralDeskSetupProps> = ({
  x,
  y,
  scale = 1,
  frame,
  deskColor = '#334155',
  accentColor = '#38BDF8',
}) => {
  const deskTop = blendHexColors(deskColor, '#FFFFFF', 0.14);
  const deskShade = blendHexColors(deskColor, '#020617', 0.35);
  const steamOffset = (frame * 1.1) % 36;
  const steamWave = organicWave(frame, 'mug-steam', 0.06) * 8;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* سایه زیر میز */}
      <ellipse cx={0} cy={14} rx={220} ry={16} fill="#020617" opacity={0.35} />

      {/* پایه‌های میز */}
      <rect x={-186} y={-140} width={18} height={152} rx={6} fill={deskShade} />
      <rect x={168} y={-140} width={18} height={152} rx={6} fill={deskShade} />

      {/* صفحه اصلی میز */}
      <rect x={-210} y={-156} width={420} height={22} rx={9} fill={deskTop} />
      <rect x={-204} y={-138} width={408} height={10} rx={4} fill={deskColor} />

      {/* مانیتور استودیویی رویه‌ای با خطوط کد/موج زنده */}
      <g transform="translate(-10, -156)">
        <rect x={-22} y={-24} width={44} height={24} rx={4} fill="#1E293B" />
        <rect x={-48} y={-8} width={96} height={10} rx={5} fill="#475569" />
        <rect
          x={-118}
          y={-166}
          width={236}
          height={146}
          rx={16}
          fill="#0F172A"
          stroke="#475569"
          strokeWidth={5}
        />
        <rect x={-106} y={-154} width={212} height={122} rx={9} fill="#060A14" />

        {/* خطوط کد متحرک روی نمایشگر */}
        {[0, 1, 2, 3, 4].map((lineIdx) => {
          const w = 55 + ((lineIdx * 37 + Math.floor(frame * 0.4)) % 105);
          const color = lineIdx % 2 === 0 ? accentColor : '#FBBF24';
          return (
            <rect
              key={lineIdx}
              x={-90}
              y={-138 + lineIdx * 20}
              width={w}
              height={9}
              rx={4.5}
              fill={color}
              opacity={0.78}
            />
          );
        })}
      </g>

      {/* ماگ قهوه با بخار رویه‌ای */}
      <g transform="translate(148, -156)">
        {/* بخار متحرک */}
        {[0, 1].map((s) => {
          const yShift = (steamOffset + s * 18) % 36;
          const alpha = Math.sin((yShift / 36) * Math.PI) * 0.55;
          return (
            <path
              key={s}
              d={`M ${-6 + s * 12} ${-44 - yShift} Q ${-10 + s * 12 + steamWave} ${-56 - yShift} ${-4 + s * 12} ${-68 - yShift}`}
              fill="none"
              stroke="#E2E8F0"
              strokeWidth={3.2}
              strokeLinecap="round"
              opacity={alpha}
            />
          );
        })}
        <path
          d="M 18 -34 C 30 -34 30 -12 18 -12"
          fill="none"
          stroke="#F8FAFC"
          strokeWidth={5}
          strokeLinecap="round"
        />
        <rect x={-18} y={-42} width={36} height={42} rx={8} fill="#F97316" />
        <rect x={-18} y={-42} width={36} height={10} rx={5} fill="#FDBA74" />
      </g>
    </g>
  );
};

/* ============================================================================
   ۳. کارت نمودار متحرک رویه‌ای (ProceduralChartCard — Powered by @remotion/paths)
============================================================================ */

export interface ProceduralChartCardProps {
  x: number;
  y: number;
  width?: number;
  height?: number;
  frame: number;
  fps?: number;
  startFrame?: number;
  title?: string;
  values?: readonly number[];
  accentColor?: string;
  trendColor?: string;
}

export const ProceduralChartCard: React.FC<ProceduralChartCardProps> = ({
  x,
  y,
  width = 380,
  height = 240,
  frame,
  fps = 30,
  startFrame = 0,
  title = 'رشد عملکرد',
  values = [0.32, 0.48, 0.42, 0.68, 0.84, 0.96],
  accentColor = '#38BDF8',
  trendColor = '#FBBF24',
}) => {
  const local = Math.max(0, frame - startFrame);
  const cardPop = springPreset(local, fps, 0, 'snappy');
  if (cardPop <= 0.01) {
    return null;
  }

  const padX = 32;
  const chartTop = 70;
  const chartBottom = height - 34;
  const chartH = chartBottom - chartTop;
  const chartW = width - padX * 2;
  const barGap = 14;
  const barW = (chartW - barGap * (values.length - 1)) / values.length;

  const pts = values.map((v, i) => {
    const cx = padX + i * (barW + barGap) + barW / 2;
    const cy = chartBottom - clamp(v, 0.05, 1) * chartH;
    return { x: cx, y: cy };
  });

  const trendPath = pts
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');
  const lineProgress = clamp((local - 8) / 28, 0, 1);
  const dash = drawSvgPath(trendPath, lineProgress);

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${(0.86 + 0.14 * cardPop).toFixed(3)})`}
      opacity={cardPop}
    >
      <rect
        x={0}
        y={0}
        width={width}
        height={height}
        rx={22}
        fill="#0F172A"
        stroke="rgba(56, 189, 248, 0.36)"
        strokeWidth={2.5}
      />
      <text
        x={width - 26}
        y={42}
        textAnchor="end"
        direction="rtl"
        fontFamily={DEFAULT_FONT_FAMILY}
        fontSize={24}
        fontWeight={800}
        fill="#F8FAFC"
      >
        {title}
      </text>
      <text
        x={26}
        y={42}
        textAnchor="start"
        direction="ltr"
        unicodeBidi="isolate"
        fontFamily={DEFAULT_MONO_FAMILY}
        fontSize={18}
        fontWeight={700}
        fill={trendColor}
      >
        +96%
      </text>

      {/* میله‌های انیمیشنی */}
      {values.map((v, i) => {
        const barPop = springPreset(local, fps, 4 + i * 3, 'snappy');
        const bh = clamp(v, 0.05, 1) * chartH * barPop;
        const bx = padX + i * (barW + barGap);
        return (
          <rect
            key={i}
            x={bx}
            y={chartBottom - bh}
            width={barW}
            height={bh}
            rx={8}
            fill={i === values.length - 1 ? trendColor : accentColor}
            opacity={0.85}
          />
        );
      })}

      {/* خط روند رسم‌شونده با @remotion/paths */}
      <path
        d={trendPath}
        fill="none"
        stroke={trendColor}
        strokeWidth={4.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={dash.strokeDasharray}
        strokeDashoffset={dash.strokeDashoffset}
      />
    </g>
  );
};
