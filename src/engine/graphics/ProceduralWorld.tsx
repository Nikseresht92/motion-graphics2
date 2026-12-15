import React, { useId } from 'react';
import { organicWave } from '../core/motion';
import { blendHexColors } from '../themes';
import { seededRange } from '../utils';

/* ============================================================================
   ۱. آسمان رویه‌ای چندحالته با خورشید/ماه، هاله‌های پله‌ای، ستاره و ابر متحرک
============================================================================ */

export type SkyMood = 'sunset' | 'twilight' | 'night' | 'day';

const SKY_PALETTES: Record<
  SkyMood,
  { top: string; mid: string; horizon: string; orb: string; halo: string; cloud: string; stars: number }
> = {
  sunset: {
    top: '#17153B',
    mid: '#4C2A6A',
    horizon: '#FB923C',
    orb: '#FEF08A',
    halo: '#FDBA74',
    cloud: '#FED7AA',
    stars: 0.45,
  },
  twilight: {
    top: '#0B1126',
    mid: '#1E2952',
    horizon: '#4F46E5',
    orb: '#E0E7FF',
    halo: '#818CF8',
    cloud: '#6366F1',
    stars: 0.85,
  },
  night: {
    top: '#050816',
    mid: '#0F172A',
    horizon: '#1E3A5F',
    orb: '#F8FAFC',
    halo: '#38BDF8',
    cloud: '#334155',
    stars: 1,
  },
  day: {
    top: '#0284C7',
    mid: '#38BDF8',
    horizon: '#BAE6FD',
    orb: '#FEF9C3',
    halo: '#FDE047',
    cloud: '#FFFFFF',
    stars: 0,
  },
};

export interface ProceduralSkyProps {
  width: number;
  height: number;
  frame: number;
  mood?: SkyMood;
  orbX?: number;
  orbY?: number;
  orbRadius?: number;
  starCount?: number;
  cloudCount?: number;
  parallaxX?: number;
}

export const ProceduralSky: React.FC<ProceduralSkyProps> = ({
  width,
  height,
  frame,
  mood = 'sunset',
  orbX,
  orbY,
  orbRadius = 86,
  starCount = 34,
  cloudCount = 5,
  parallaxX = 0,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const pal = SKY_PALETTES[mood];
  const sunX = orbX ?? width * 0.52;
  const sunY = orbY ?? height * 0.34;
  const gradId = `sky-grad-${uid}`;

  return (
    <g>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.top} />
          <stop offset="56%" stopColor={pal.mid} />
          <stop offset="100%" stopColor={pal.horizon} />
        </linearGradient>
      </defs>

      <rect x={0} y={0} width={width} height={height} fill={`url(#${gradId})`} />

      {/* ستاره‌های چشمک‌زن (۴پر الماسی سبک وکتور تمیز) */}
      {pal.stars > 0.02
        ? Array.from({ length: starCount }, (_, i) => {
            const sx = seededRange(i * 19.3 + 1, 30, width - 30);
            const sy = seededRange(i * 31.7 + 2, 40, height * 0.48);
            const r = seededRange(i * 47.1 + 3, 1.5, 4.2);
            const tw = 0.35 + 0.65 * Math.sin(frame * (0.04 + (i % 5) * 0.012) + i);
            return (
              <g key={i} transform={`translate(${sx}, ${sy})`} opacity={tw * pal.stars}>
                {i % 4 === 0 ? (
                  <path
                    d={`M 0 ${-r * 2.1} L ${r * 0.65} ${-r * 0.65} L ${r * 2.1} 0 L ${r * 0.65} ${r * 0.65} L 0 ${r * 2.1} L ${-r * 0.65} ${r * 0.65} L ${-r * 2.1} 0 L ${-r * 0.65} ${-r * 0.65} Z`}
                    fill="#F8FAFC"
                  />
                ) : (
                  <circle cx={0} cy={0} r={r} fill="#F8FAFC" />
                )}
              </g>
            );
          })
        : null}

      {/* هاله‌های پله‌ای هم‌مرکز (Stepped Flat Halos) */}
      <g transform={`translate(${sunX + parallaxX * 0.08}, ${sunY})`}>
        <circle cx={0} cy={0} r={orbRadius * 3.1} fill={pal.halo} opacity={0.09} />
        <circle cx={0} cy={0} r={orbRadius * 2.25} fill={pal.halo} opacity={0.14} />
        <circle cx={0} cy={0} r={orbRadius * 1.55} fill={pal.halo} opacity={0.22} />
        <circle cx={0} cy={0} r={orbRadius} fill={pal.orb} />
      </g>

      {/* ابرهای کپسولی شناور */}
      {Array.from({ length: cloudCount }, (_, i) => {
        const baseX = seededRange(i * 61.3 + 10, -100, width + 100);
        const y = seededRange(i * 83.1 + 20, height * 0.14, height * 0.44);
        const w = seededRange(i * 97.7 + 30, 140, 260);
        const speed = seededRange(i * 23.1 + 40, 0.25, 0.65);
        const span = width + 420;
        const cx = ((((baseX + frame * speed + parallaxX * 0.16) % span) + span) % span) - 210;
        const opacity = 0.2 + (i % 3) * 0.1;

        return (
          <g key={i} transform={`translate(${cx.toFixed(1)}, ${y.toFixed(1)})`} opacity={opacity}>
            <rect x={-w / 2} y={0} width={w} height={32} rx={16} fill={pal.cloud} />
            <circle cx={-w * 0.18} cy={0} r={26} fill={pal.cloud} />
            <circle cx={w * 0.12} cy={-6} r={34} fill={pal.cloud} />
          </g>
        );
      })}
    </g>
  );
};

/* ============================================================================
   ۲. درخت وکتور پارامتریک با حرکت ارگانیک در باد (@remotion/noise)
============================================================================ */

export interface ProceduralTreeProps {
  x: number;
  y: number;
  scale?: number;
  frame: number;
  seed?: number;
  trunkColor?: string;
  foliageColor?: string;
  windStrength?: number;
}

export const ProceduralTree: React.FC<ProceduralTreeProps> = ({
  x,
  y,
  scale = 1,
  frame,
  seed = 1,
  trunkColor = '#451A03',
  foliageColor = '#0D9488',
  windStrength = 1,
}) => {
  const wind = organicWave(frame, `tree-${seed}`, 0.025) * 6.5 * windStrength;
  const topWind = organicWave(frame - 6, `tree-top-${seed}`, 0.032) * 9 * windStrength;
  const leafLight = blendHexColors(foliageColor, '#FEF08A', 0.26);
  const leafDark = blendHexColors(foliageColor, '#0F172A', 0.34);

  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})`}>
      <ellipse cx={0} cy={4} rx={48} ry={9} fill="#020617" opacity={0.28} />

      {/* تنه درخت */}
      <g transform={`rotate(${(wind * 0.28).toFixed(2)})`}>
        <path d="M -12 4 L -7 -138 L 7 -138 L 14 4 Z" fill={trunkColor} />
        <path
          d="M -2 -82 L -36 -116 M 2 -98 L 34 -128"
          stroke={trunkColor}
          strokeWidth={8}
          strokeLinecap="round"
        />

        {/* تاج درخت با حرکت ثانویه در باد */}
        <g transform={`translate(0, -148) rotate(${(topWind * 0.65).toFixed(2)})`}>
          <circle cx={-38} cy={14} r={44} fill={leafDark} />
          <circle cx={38} cy={18} r={40} fill={leafDark} />
          <circle cx={0} cy={-16} r={58} fill={foliageColor} />
          <circle cx={-26} cy={-4} r={38} fill={foliageColor} />
          <circle cx={26} cy={-2} r={36} fill={leafLight} opacity={0.78} />
          <circle cx={10} cy={-38} r={24} fill={leafLight} opacity={0.62} />
        </g>
      </g>
    </g>
  );
};

/* ============================================================================
   ۳. تپه‌ها و زمین چندلایه پارالاکس (Multi-Plane Ground & Hills)
============================================================================ */

export interface ProceduralHillsProps {
  width: number;
  height: number;
  groundY: number;
  parallaxX?: number;
  farColor?: string;
  midColor?: string;
  groundColor?: string;
  pathColor?: string;
}

export const ProceduralHills: React.FC<ProceduralHillsProps> = ({
  width,
  height,
  groundY,
  parallaxX = 0,
  farColor = '#312E81',
  midColor = '#1E1B4B',
  groundColor = '#111827',
  pathColor = '#1E293B',
}) => {
  return (
    <g>
      {/* تپه‌های دوردست */}
      <g transform={`translate(${(parallaxX * 0.22).toFixed(1)}, 0)`}>
        <path
          d={`M -160 ${groundY + 40} Q ${width * 0.2} ${groundY - 220} ${width * 0.55} ${groundY - 70} T ${width + 200} ${groundY - 120} L ${width + 200} ${height} L -160 ${height} Z`}
          fill={farColor}
        />
      </g>

      {/* تپه‌های میانی */}
      <g transform={`translate(${(parallaxX * 0.45).toFixed(1)}, 0)`}>
        <path
          d={`M -180 ${groundY + 60} Q ${width * 0.3} ${groundY - 120} ${width * 0.68} ${groundY - 30} T ${width + 220} ${groundY - 50} L ${width + 220} ${height} L -180 ${height} Z`}
          fill={midColor}
        />
      </g>

      {/* زمین اصلی و مسیر حرکت کاراکترها */}
      <rect x={-40} y={groundY - 18} width={width + 80} height={height - groundY + 60} fill={groundColor} />
      <rect x={-40} y={groundY - 18} width={width + 80} height={14} fill={blendHexColors(groundColor, '#38BDF8', 0.22)} />
      {/* مسیر پیاده‌روی */}
      <rect x={-40} y={groundY - 4} width={width + 80} height={74} fill={pathColor} />
      <line
        x1={0}
        y1={groundY + 34}
        x2={width}
        y2={groundY + 34}
        stroke="#38BDF8"
        strokeWidth={3}
        strokeDasharray="24 22"
        opacity={0.22}
      />
    </g>
  );
};

/* ============================================================================
   ۴. چراغ خیابان وکتور با مخروط نور زنده (Procedural Lamp Post)
============================================================================ */

export interface ProceduralLampPostProps {
  x: number;
  y: number;
  scale?: number;
  frame: number;
  glowColor?: string;
}

export const ProceduralLampPost: React.FC<ProceduralLampPostProps> = ({
  x,
  y,
  scale = 1,
  frame,
  glowColor = '#FDE047',
}) => {
  const pulse = 0.88 + 0.12 * Math.sin(frame * 0.08);
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* مخروط نور */}
      <polygon
        points="42,-286 -85,12 168,12"
        fill={glowColor}
        opacity={0.11 * pulse}
      />
      {/* پایه و میله */}
      <rect x={-16} y={-22} width={32} height={24} rx={6} fill="#1E293B" />
      <rect x={-6} y={-292} width={12} height={276} rx={6} fill="#334155" />
      <path
        d="M 0 -290 Q 0 -322 42 -316"
        fill="none"
        stroke="#334155"
        strokeWidth={10}
        strokeLinecap="round"
      />
      {/* کلاهک و لامپ */}
      <path d="M 22 -298 Q 42 -314 62 -298 Z" fill="#475569" />
      <circle cx={42} cy={-292} r={11} fill={glowColor} />
      <circle cx={42} cy={-292} r={24 * pulse} fill={glowColor} opacity={0.24} />
    </g>
  );
};
