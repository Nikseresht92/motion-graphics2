import React from 'react';
import { DEFAULT_FONT_FAMILY } from '../context';
import { seededRandom } from '../utils';

/**
 * سبک جسورانه و اشباع برای ریل‌های آموزشی روشن: پس‌زمینه برست‌دار،
 * عنوان استیکری، چیپ و مهر وضعیت. از ریل «سایز سری گوش» به موتور منتقل شد
 * تا ریل‌های بعدی از اول چشم‌نواز شروع شوند، نه پاستلی و تخت.
 * همه کامپوننت‌ها قطعی و فریم‌محورند؛ فریم از بیرون داده می‌شود.
 */

/** پالت اشباع سبک جسورانه؛ ink برای خط دور و متن روی پس‌زمینه روشن است */
export const BRIGHT_PALETTE = {
  ink: '#10233F',
  coral: '#FF4D3D',
  teal: '#00B8A9',
  yellow: '#FFC400',
  violet: '#6C3CE9',
  pink: '#FF5D8F',
  sky: '#00A8FF',
} as const;

export type BrightPalette = typeof BRIGHT_PALETTE;

const { ink: INK, coral: CORAL, pink: PINK, sky: SKY, yellow: YELLOW } =
  BRIGHT_PALETTE;

/** ستاره/برست چندضلعی برای پس‌زمینه و مهرها */
export interface BurstProps {
  x: number;
  y: number;
  r: number;
  fill: string;
  rotate?: number;
  opacity?: number;
  points?: number;
}

export const Burst: React.FC<BurstProps> = ({ x, y, r, fill, rotate = 0, opacity = 1, points = 14 }) => {
  const pts: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const ang = (i / (points * 2)) * Math.PI * 2;
    const rad = i % 2 === 0 ? r : r * 0.78;
    pts.push(`${(Math.cos(ang) * rad).toFixed(1)},${(Math.sin(ang) * rad).toFixed(1)}`);
  }
  return (
    <polygon
      points={pts.join(' ')}
      fill={fill}
      opacity={opacity}
      transform={`translate(${x} ${y}) rotate(${rotate})`}
    />
  );
};

/** پس‌زمینه اشباع: گرادیان پررنگ + شعاع‌های چرخان + هافتون + نوار مورب */
export interface BrightBackdropProps {
  id: string;
  top: string;
  bottom: string;
  accent: string;
  frame: number;
  seed?: number;
}

export const BrightBackdrop: React.FC<BrightBackdropProps> = ({ id, top, bottom, accent, frame, seed = 1 }) => {
  const rays = Array.from({ length: 12 }, (_, i) => i * 30);
  const halftone = Array.from({ length: 48 }, (_, i) => {
    const col = i % 8;
    const row = Math.floor(i / 8);
    return { x: 36 + col * 46, y: 250 + row * 46, r: 5 + row * 1.6, i };
  });
  const confetti = Array.from({ length: 26 }, (_, i) => {
    const x = 40 + seededRandom(seed * 100 + i * 3) * 1000;
    const y = 260 + seededRandom(seed * 200 + i * 7) * 1280;
    const drift = Math.sin(frame * 0.045 + i * 1.7) * 14;
    const rot = frame * (0.6 + (i % 5) * 0.22) + i * 37;
    return { x, y: y + drift, rot, i };
  });
  const confettiColors = [YELLOW, '#FFFFFF', PINK, SKY];
  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: 'absolute', inset: 0 }}
    >
      <defs>
        <linearGradient id={`bg-${id}`} x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0%" stopColor={top} />
          <stop offset="100%" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill={`url(#bg-${id})`} />
      {/* شعاع‌های خورشیدی چرخان پشت سوژه */}
      <g transform={`translate(540 960) rotate(${frame * 0.14})`} opacity={0.16}>
        {rays.map((a) => (
          <polygon
            key={a}
            points="0,0 -120,-1150 120,-1150"
            fill="#FFFFFF"
            transform={`rotate(${a})`}
          />
        ))}
      </g>
      <circle cx={540} cy={960} r={470} fill="#FFFFFF" opacity={0.14} />
      <circle
        cx={540}
        cy={960}
        r={470 + Math.sin(frame * 0.09) * 16}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={10}
        opacity={0.35}
      />
      {/* هافتون گوشه بالا-چپ */}
      {halftone.map((d) => (
        <circle key={d.i} cx={d.x} cy={d.y} r={d.r} fill="#FFFFFF" opacity={0.4} />
      ))}
      {/* کانفتی شناور */}
      {confetti.map((c) => (
        <rect
          key={c.i}
          x={c.x}
          y={c.y}
          width={22}
          height={12}
          rx={5}
          fill={confettiColors[c.i % 4]}
          opacity={0.75}
          transform={`rotate(${c.rot} ${c.x} ${c.y})`}
        />
      ))}
      {/* نوار مورب پایین */}
      <polygon points="0,1720 1080,1600 1080,1920 0,1920" fill={INK} opacity={0.22} />
      <polygon points="0,1780 1080,1668 1080,1736 0,1844" fill={accent} opacity={0.9} />
    </svg>
  );
};

/** عنوان استیکری: پلاک سفید با حاشیه ضخیم، سایه سخت و زیرعنوان رنگی */
export interface StickerTitleProps {
  text: string;
  sub?: string;
  color?: string;
  pop: number;
  fontSize?: number;
}

export const StickerTitle: React.FC<StickerTitleProps> = ({ text, sub, color = CORAL, pop, fontSize = 96 }) => (
  <div
    style={{
      position: 'absolute',
      top: 252,
      left: 40,
      right: 150,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      direction: 'rtl',
      fontFamily: DEFAULT_FONT_FAMILY,
      opacity: Math.min(1, pop),
      transform: `translateY(${((1 - pop) * -60).toFixed(1)}px) scale(${(
        0.8 +
        pop * 0.2
      ).toFixed(3)}) rotate(-2deg)`,
      pointerEvents: 'none',
      zIndex: 30,
    }}
  >
    <div
      style={{
        fontSize,
        lineHeight: 1.22,
        fontWeight: 900,
        color: INK,
        backgroundColor: '#FFFFFF',
        border: `9px solid ${INK}`,
        borderRadius: 36,
        padding: '6px 44px 14px',
        boxShadow: `14px 14px 0 ${color}`,
        textAlign: 'center',
        whiteSpace: 'nowrap',
      }}
    >
      {text}
    </div>
    {sub ? (
      <div
        style={{
          marginTop: 22,
          fontSize: 46,
          fontWeight: 900,
          color: '#FFFFFF',
          backgroundColor: color,
          border: `6px solid ${INK}`,
          borderRadius: 999,
          padding: '4px 36px 10px',
          boxShadow: '8px 8px 0 rgba(16,35,63,0.45)',
          whiteSpace: 'nowrap',
        }}
      >
        {sub}
      </div>
    ) : null}
  </div>
);

export interface StickerChipProps {
  x: number;
  y: number;
  text: string;
  bg?: string;
  color?: string;
  scale?: number;
  rotate?: number;
  fontSize?: number;
}

export const StickerChip: React.FC<StickerChipProps> = ({
  x,
  y,
  text,
  bg = '#FFFFFF',
  color = INK,
  scale = 1,
  rotate = 0,
  fontSize = 46,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: `translate(-50%, -50%) rotate(${rotate}deg) scale(${scale})`,
      backgroundColor: bg,
      color,
      border: `7px solid ${INK}`,
      borderRadius: 999,
      padding: '10px 36px 16px',
      fontFamily: DEFAULT_FONT_FAMILY,
      fontSize,
      fontWeight: 900,
      direction: 'rtl',
      whiteSpace: 'nowrap',
      boxShadow: '10px 10px 0 rgba(16,35,63,0.4)',
      zIndex: 35,
      pointerEvents: 'none',
    }}
  >
    {text}
  </div>
);

/** مهر وضعیت دایره‌ای: تیک سبز یا ضربدر قرمز با حاشیه سفید (داخل SVG استفاده می‌شود) */
export interface StatusStampProps {
  x: number;
  y: number;
  status: 'good' | 'bad';
  scale?: number;
  rotate?: number;
}

export const StatusStamp: React.FC<StatusStampProps> = ({
  x,
  y,
  status,
  scale = 1,
  rotate = -14,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    <circle
      r={56}
      fill={status === 'good' ? '#00C853' : '#FF1744'}
      stroke="#FFFFFF"
      strokeWidth={11}
    />
    <circle r={56} fill="none" stroke={INK} strokeWidth={5} opacity={0.35} />
    {status === 'good' ? (
      <path
        d="M-28 2 L-7 26 L33 -24"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={18}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ) : (
      <path
        d="M-23 -23 L23 23 M23 -23 L-23 23"
        stroke="#FFFFFF"
        strokeWidth={18}
        strokeLinecap="round"
      />
    )}
  </g>
);
