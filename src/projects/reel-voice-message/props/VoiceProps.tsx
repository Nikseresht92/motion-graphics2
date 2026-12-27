import React from 'react';
import { BRIGHT_PALETTE, DEFAULT_FONT_FAMILY } from '../../../engine';

const { ink: INK, coral: CORAL, teal: TEAL, yellow: YELLOW, pink: PINK } =
  BRIGHT_PALETTE;

/** میله‌های موج صدا؛ thin یعنی موج نازک و کم‌جان ضبط هوایی */
export const WaveBars: React.FC<{
  x: number;
  y: number;
  frame: number;
  color?: string;
  thin?: boolean;
  scale?: number;
}> = ({ x, y, frame, color = TEAL, thin = false, scale = 1 }) => {
  const base = thin
    ? [0.34, 0.44, 0.38, 0.52, 0.44, 0.36, 0.48, 0.38, 0.3]
    : [0.35, 0.62, 0.45, 0.9, 0.7, 1, 0.55, 0.8, 0.4];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {base.map((h, i) => {
        const live = h * (0.75 + Math.sin(frame * 0.45 + i * 1.3) * 0.25);
        const height = Math.max(14, live * 150);
        return (
          <rect
            key={i}
            x={-176 + i * 44}
            y={-height / 2}
            width={thin ? 20 : 28}
            height={height}
            rx={thin ? 8 : 14}
            fill={color}
            stroke={INK}
            strokeWidth={5}
          />
        );
      })}
    </g>
  );
};

/** گوشی بزرگ با حباب ویس‌مسیج و دکمه پخش */
export const BigPhone: React.FC<{
  x: number;
  y: number;
  frame: number;
  scale?: number;
  rotate?: number;
  thin?: boolean;
  waveColor?: string;
}> = ({ x, y, frame, scale = 1, rotate = 0, thin = false, waveColor = TEAL }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    <rect x={-215} y={-430} width={430} height={860} rx={64} fill={INK} />
    <rect x={-215} y={-430} width={430} height={860} rx={64} fill="none" stroke="#FFFFFF" strokeWidth={10} opacity={0.25} />
    <rect x={-182} y={-392} width={364} height={784} rx={44} fill="#FFF8EC" />
    <rect x={-70} y={-392} width={140} height={34} rx={17} fill={INK} />
    {/* سربرگ چت */}
    <circle cx={118} cy={-292} r={42} fill={PINK} stroke={INK} strokeWidth={7} />
    <circle cx={104} cy={-304} r={7} fill={INK} />
    <circle cx={132} cy={-304} r={7} fill={INK} />
    <path d="M100 -272 Q118 -258 136 -272" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    <rect x={-150} y={-318} width={190} height={34} rx={17} fill="#D8E6F2" />
    <rect x={-150} y={-268} width={130} height={26} rx={13} fill="#E7EEF6" />
    {/* حباب ویس‌مسیج */}
    <g transform={`translate(0 ${Math.sin(frame * 0.12) * 6})`}>
      <rect x={-168} y={-150} width={336} height={300} rx={48} fill={thin ? '#E7EEF6' : '#D9F6F1'} stroke={INK} strokeWidth={9} />
      <polygon points="-120,150 -160,222 -52,150" fill={thin ? '#E7EEF6' : '#D9F6F1'} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <circle cx={-104} cy={0} r={52} fill={CORAL} stroke={INK} strokeWidth={8} />
      <polygon points="-118,-26 -118,26 -74,0" fill="#FFFFFF" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <WaveBars x={66} y={0} frame={frame} color={waveColor} thin={thin} scale={0.62} />
      <text x={0} y={112} textAnchor="middle" fontFamily={DEFAULT_FONT_FAMILY} fontSize={44} fontWeight={900} fill={INK}>
        {thin ? 'مسیر هوایی' : 'ویس‌مسیج'}
      </text>
    </g>
    {/* دکمه‌های پایین گوشی */}
    <rect x={-150} y={286} width={300} height={64} rx={32} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
    <circle cx={108} cy={318} r={16} fill={YELLOW} stroke={INK} strokeWidth={5} />
    <rect x={-118} y={306} width={180} height={24} rx={12} fill="#D8E6F2" />
  </g>
);

/** نشان مسیر: دایره بزرگ شماره‌دار «۱ هوا» / «۲ استخوان» */
export const RouteBadge: React.FC<{
  x: number;
  y: number;
  num: string;
  label: string;
  color: string;
  scale?: number;
  active?: boolean;
  dim?: boolean;
}> = ({ x, y, num, label, color, scale = 1, active = false, dim = false }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={dim ? 0.6 : 1}>
    {active ? <circle r={118} fill={color} opacity={0.35} /> : null}
    <circle r={96} fill="#FFFFFF" stroke={INK} strokeWidth={10} />
    <circle r={96} fill="none" stroke={color} strokeWidth={16} strokeDasharray="60 544" strokeLinecap="round" transform="rotate(-90)" />
    <text y={6} textAnchor="middle" fontFamily={DEFAULT_FONT_FAMILY} fontSize={86} fontWeight={900} fill={INK}>
      {num}
    </text>
    <text y={60} textAnchor="middle" fontFamily={DEFAULT_FONT_FAMILY} fontSize={35} fontWeight={900} fill={color}>
      {label}
    </text>
  </g>
);

/**
 * مسیر هوا: کمان‌های ضخیم فیروزه‌ای از دهان مسکات، بیرون گونه، تا گوش راست.
 * مختصات مطلق قاب‌اند و با جای سر غول‌پیکر صحنه ۲ تنظیم شده‌اند.
 */
export const AirPathArcs: React.FC<{ frame: number; opacity?: number; transform?: string }> = ({
  frame,
  opacity = 1,
  transform,
}) => {
  const paths = [
    'M 528 990 C 800 1035, 930 950, 842 825',
    'M 540 1050 C 865 1110, 975 980, 868 800',
    'M 552 1110 C 925 1180, 1005 1005, 890 775',
  ];
  return (
    <g opacity={opacity} fill="none" strokeLinecap="round" transform={transform}>
      {paths.map((d, i) => (
        <g key={i}>
          <path d={d} stroke={INK} strokeWidth={34 - i * 5} opacity={0.85} />
          <path
            d={d}
            stroke={i === 1 ? '#FFFFFF' : '#22D3EE'}
            strokeWidth={22 - i * 4}
            strokeDasharray="64 34"
            strokeDashoffset={-frame * 5 - i * 30}
          />
        </g>
      ))}
      <circle cx={525} cy={992} r={24} fill="#22D3EE" stroke={INK} strokeWidth={7} />
      <circle cx={832} cy={812} r={26} fill="#22D3EE" stroke={INK} strokeWidth={7} />
    </g>
  );
};

/**
 * مسیر هوا تا گوش شنونده: موج از دهان گوینده در هوا سفر می‌کند و وارد
 * کانال گوش شنونده می‌شود؛ همان صدایی که بقیه می‌شنوند.
 */
export const AirToListenerArcs: React.FC<{
  frame: number;
  from: [number, number];
  to: [number, number];
}> = ({ frame, from, to }) => {
  const [x1, y1] = from;
  const [x2, y2] = to;
  const paths = [0, 1, 2].map((i) => {
    const lift = 55 + i * 60;
    const spread = (i - 1) * 34;
    return `M ${x1} ${y1 + spread} C ${x1 + 170} ${y1 - lift}, ${x2 - 190} ${y2 - lift}, ${x2} ${y2 + spread * 0.5}`;
  });
  return (
    <g fill="none" strokeLinecap="round">
      {paths.map((d, i) => (
        <g key={i}>
          <path d={d} stroke={INK} strokeWidth={32 - i * 5} opacity={0.85} />
          <path
            d={d}
            stroke={i === 1 ? '#FFFFFF' : '#22D3EE'}
            strokeWidth={20 - i * 4}
            strokeDasharray="62 34"
            strokeDashoffset={-frame * 5 - i * 30}
          />
        </g>
      ))}
      <circle cx={x1} cy={y1} r={24} fill="#22D3EE" stroke={INK} strokeWidth={7} />
      <circle cx={x2} cy={y2} r={27} fill="#22D3EE" stroke={INK} strokeWidth={7} />
      <circle
        cx={x2}
        cy={y2}
        r={44 + Math.sin(frame * 0.3) * 8}
        fill="none"
        stroke="#22D3EE"
        strokeWidth={8}
        opacity={0.7}
      />
    </g>
  );
};

/**
 * پنجره اشعه ایکس کنار سر: نمای شماتیک ولی از نظر آناتومی درستِ
 * رسانایی استخوانی. ارتعاش از تارهای صوتی حنجره شروع می‌شود، بافت نرم
 * گلو و استخوان فک و گونه و قاعده جمجمه را می‌لرزاند و به‌صورت پخش‌شده
 * به استخوان گیجگاهی در سطح گوش می‌رسد؛ حلزون گوش داخلی داخل همان
 * استخوان نشسته و مستقیم تکان می‌خورد. مسیر، یک خط لوله‌ای روی
 * پیشانی یا بالای جمجمه نیست.
 */
export const XrayWindow: React.FC<{
  frame: number;
  scale?: number;
  glow?: number;
  cx?: number;
  cy?: number;
  size?: number;
}> = ({ frame, scale = 1, glow = 1, cx = 500, cy = 535, size = 0.9 }) => {
  const pulse = 0.75 + Math.sin(frame * 0.35) * 0.25;
  // درخشش پخش‌شده ارتعاش در مسیر فک و گونه تا استخوان گیجگاهی
  const glowBlobs: Array<[number, number, number]> = [
    [-70, 112, 36],
    [-38, 122, 42],
    [14, 104, 46],
    [58, 72, 50],
    [92, 22, 58],
  ];
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale * size})`}>
      <circle r={212} fill="#FF7A2D" opacity={0.4 * glow * pulse} />
      <circle r={186} fill="#14264D" stroke="#FFFFFF" strokeWidth={12} />
      <circle r={186} fill="none" stroke={INK} strokeWidth={5} strokeDasharray="18 14" opacity={0.7} />
      <clipPath id="vm-xray-clip">
        <circle r={178} />
      </clipPath>
      <g clipPath="url(#vm-xray-clip)">
        {/* outline جمجمه فقط برای جهت‌یابی؛ مسیر ارتعاش از روی آن رد نمی‌شود */}
        <path
          d="M -142 74 Q -152 -92 -40 -142 Q 62 -176 132 -96 Q 166 -42 142 62"
          fill="none"
          stroke="#FFE9C9"
          strokeWidth={22}
          strokeLinecap="round"
          opacity={0.5}
        />
        {/* ناحیه استخوان گیجگاهی در سطح گوش؛ حلزون داخل آن نشسته است */}
        <ellipse
          cx={92}
          cy={20}
          rx={80}
          ry={68}
          fill="#FFB35C"
          opacity={0.3 * glow}
          stroke="#FF7A2D"
          strokeWidth={6}
          strokeDasharray="16 12"
        />
        {/* درخشش پخش‌شده ارتعاش در بافت و استخوان، نه یک خط باریک */}
        {glowBlobs.map(([x, y, r], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={r * (0.9 + Math.sin(frame * 0.32 + i * 1.1) * 0.14)}
            fill="#FF7A2D"
            opacity={0.42 * glow * pulse}
          />
        ))}
        {/* استخوان فک و گونه تا مفصل فک کنار گوش */}
        <path
          d="M -122 116 Q -44 152 38 120 Q 92 98 116 56"
          fill="none"
          stroke="#FFE9C9"
          strokeWidth={27}
          strokeLinecap="round"
        />
        <path
          d="M -122 116 Q -44 152 38 120 Q 92 98 116 56"
          fill="none"
          stroke="#FFB35C"
          strokeWidth={11}
          strokeLinecap="round"
          strokeDasharray="44 30"
          strokeDashoffset={-frame * 4}
        />
        <circle cx={118} cy={54} r={17} fill="#FFE9C9" stroke={INK} strokeWidth={6} />
        {/* موج‌های پخش‌شونده ارتعاش از حنجره در بافت گلو و فک */}
        {[52, 92, 132].map((r, i) => (
          <path
            key={r}
            d={`M ${-96 + r * 0.72} ${104 - r * 0.7} A ${r} ${r} 0 0 1 ${-96 + r} 104`}
            fill="none"
            stroke="#FFC400"
            strokeWidth={10 - i * 2}
            strokeLinecap="round"
            strokeDasharray="34 24"
            strokeDashoffset={-frame * 4.5 - i * 22}
            opacity={(0.85 - i * 0.22) * glow}
          />
        ))}
        {/* حنجره و تارهای صوتی؛ خاستگاه ارتعاش */}
        <g transform="translate(-96 104)">
          <path d="M -34 -30 L 8 0 L -34 30" fill="none" stroke="#FF5D8F" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 34 -30 L -8 0 L 34 30" fill="none" stroke="#FF8FAB" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />
          <circle r={11} fill="#FFC400" stroke={INK} strokeWidth={5} />
        </g>
        {/* حلزون گوش داخلی داخل استخوان گیجگاهی */}
        <g transform="translate(92 20)">
          <circle r={47} fill="#FFF3C4" stroke={INK} strokeWidth={8} />
          <path
            d="M 31 5 Q 27 -27 -4 -29 Q -34 -27 -32 4 Q -30 29 -5 29 Q 16 27 14 7 Q 12 -9 -4 -9 Q -16 -7 -13 4"
            fill="none"
            stroke="#FF7A2D"
            strokeWidth={11}
            strokeLinecap="round"
          />
          <circle r={9} fill={INK} />
        </g>
        <text
          x={0}
          y={166}
          textAnchor="middle"
          fontFamily={DEFAULT_FONT_FAMILY}
          fontSize={36}
          fontWeight={900}
          fill="#FFFFFF"
          stroke={INK}
          strokeWidth={7}
          paintOrder="stroke"
        >
          حنجره
        </text>
        <text
          x={76}
          y={-64}
          textAnchor="middle"
          fontFamily={DEFAULT_FONT_FAMILY}
          fontSize={36}
          fontWeight={900}
          fill="#FFFFFF"
          stroke={INK}
          strokeWidth={7}
          paintOrder="stroke"
        >
          حلزون گوش
        </text>
      </g>
    </g>
  );
};
