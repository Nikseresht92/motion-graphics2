import React from 'react';
import { DEFAULT_FONT_FAMILY } from '../../../engine';

/**
 * نسخه ۳ — سبک تخت وکتوری الهام‌گرفته از اینفوگرافیک‌های علمی (Kurzgesagt-inspired):
 * شکل‌های هندسی ساده و گرد، پالت محدود هماهنگ، فضای خالی تمیز،
 * بافت نقطه‌ای ظریف و وضوح نموداری. بدون کپی از هیچ اثر آماده‌ای.
 */

export const PAL = {
  cream: '#FFF6E9',
  ink: '#12303F',
  teal: '#0E7C86',
  tealDark: '#0A4D5C',
  tealSoft: '#BFE8E4',
  navy: '#173F5F',
  yellow: '#FFC53D',
  coral: '#FF6B57',
  coralSoft: '#FFD9D2',
  green: '#2FBF71',
  greenSoft: '#CDEEDD',
  blue: '#3FA7D6',
  metal: '#C7D3DC',
  metalDark: '#8FA6B5',
  white: '#FFFFFF',
} as const;

/** پس‌زمینه تخت: رنگ یکدست + دایره بزرگ + شبکه نقطه‌ای ظریف. */
export const FlatBg: React.FC<{
  bg: string;
  circle: string;
  circleX?: number;
  circleY?: number;
  circleR?: number;
  dots?: string;
}> = ({ bg, circle, circleX = 540, circleY = 980, circleR = 470, dots = 'rgba(18,48,63,0.10)' }) => {
  const pts: React.ReactNode[] = [];
  for (let x = 60; x < 1080; x += 72) {
    for (let y = 60; y < 1920; y += 72) {
      pts.push(<circle key={`${x}-${y}`} cx={x} cy={y} r={5} fill={dots} />);
    }
  }
  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
      <rect width="1080" height="1920" fill={bg} />
      <circle cx={circleX} cy={circleY} r={circleR} fill={circle} />
      <circle cx={circleX} cy={circleY} r={circleR + 46} fill="none" stroke={circle} strokeWidth="10" opacity="0.55" />
      {pts}
    </svg>
  );
};

/** تیتر قرصی تخت؛ داخل کراپ مربعی گرید (y بین ۴۲۰ تا ۱۵۰۰) می‌نشیند. */
export const FlatTitle: React.FC<{ text: string; y: number; size?: number; bg?: string; color?: string }> = ({
  text, y, size = 92, bg = PAL.ink, color = PAL.cream,
}) => {
  const w = Math.min(980, text.length * size * 0.62 + 110);
  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <rect x={540 - w / 2} y={y - size * 0.78} width={w} height={size * 1.56} rx={size * 0.78} fill={bg} />
      <circle cx={540 - w / 2 + 44} cy={y} r={13} fill={PAL.yellow} />
      <text x={548} y={y + size * 0.36} textAnchor="middle" fontFamily={DEFAULT_FONT_FAMILY}
        fontSize={size} fontWeight={900} fill={color}>{text}</text>
    </svg>
  );
};

export const FlatChip: React.FC<{
  text: string; x: number; y: number; bg?: string; color?: string; size?: number;
}> = ({ text, x, y, bg = PAL.yellow, color = PAL.ink, size = 52 }) => {
  const w = text.length * size * 0.6 + 76;
  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <rect x={x - w / 2} y={y - size * 0.82} width={w} height={size * 1.64} rx={size * 0.82} fill={bg} />
      <text x={x} y={y + size * 0.37} textAnchor="middle" fontFamily={DEFAULT_FONT_FAMILY}
        fontSize={size} fontWeight={900} fill={color}>{text}</text>
    </svg>
  );
};

/** جرقه تخت: ستاره نامنظم زرد با هسته سفید و چند ذره. */
export const FlatSpark: React.FC<{ x: number; y: number; size?: number; seed?: number; color?: string }> = ({
  x, y, size = 1, seed = 0, color = PAL.yellow,
}) => {
  const spikes = 9;
  const pts: string[] = [];
  for (let i = 0; i < spikes * 2; i++) {
    const a = (i / (spikes * 2)) * Math.PI * 2 + (seed % 5) * 0.14;
    const r = (i % 2 === 0 ? 118 : 46) * size * (0.85 + ((i * 37 + seed * 13) % 10) / 34);
    pts.push(`${x + Math.cos(a) * r},${y + Math.sin(a) * r}`);
  }
  return (
    <g>
      <circle cx={x} cy={y} r={96 * size} fill={color} opacity="0.28" />
      <polygon points={pts.join(' ')} fill={color} />
      <circle cx={x} cy={y} r={30 * size} fill="#FFF" />
      {[0, 1, 2, 3, 4].map((i) => {
        const a = i * 1.35 + (seed % 4) * 0.3;
        return <circle key={i} cx={x + Math.cos(a) * 158 * size} cy={y + Math.sin(a) * 158 * size} r={11 * size} fill={color} />;
      })}
    </g>
  );
};

/**
 * پریز تایپ F + آداپتور، نمای سه‌ربع تخت.
 * آناتومی: صفحه مربعی، فرورفتگی گرد، دو سوراخ افقی کنار هم، گیره ارت
 * بالا و پایین، پیچ مرکزی. آداپتور بلوک گرد است و دو شاخک موازی مستقیم
 * از وجهش بیرون آمده‌اند (غلاف عایق در پایه + نوک فلزی) و نوک هر شاخک
 * روی سوراخ خودش است. USB-C و کابل زیر بلوک.
 * insert: ۰ = بیرون، ۱ = کاملاً جاافتاده.
 */
export const SocketAdapter: React.FC<{
  cx?: number; cy?: number; scale?: number; insert?: number;
  spark?: number; sparkSeed?: number; danger?: boolean; smoke?: number; scorch?: number;
}> = ({ cx = 400, cy = 980, scale = 1, insert = 0.72, spark = 0, sparkSeed = 0, danger = false, smoke = 0, scorch = 0 }) => {
  // بردار عمق: از دیوار به سمت بیننده (راست و پایین)
  const depth = 190 * (1 - insert * 0.82);
  const dx = depth * 0.86;
  const dy = depth * 0.5;
  const holeGap = 128;
  const holes: Array<[number, number]> = [[cx - holeGap / 2, cy], [cx + holeGap / 2, cy]];
  // وجه بلوک موازی دیوار؛ مرکز بلوک نسبت به مرکز سوراخ‌ها
  const blockW = 360;
  const blockH = 440;
  const bx = cx + dx + 210;
  const by = cy + dy;
  const pinLen = Math.hypot(dx + 94, dy);
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale}) translate(${-cx} ${-cy})`}>
      {/* دیوار */}
      <rect x={cx - 330} y={cy - 430} width="660" height="860" rx="36" fill={PAL.tealSoft} />
      {/* صفحه پریز */}
      <rect x={cx - 252} y={cy - 252} width="504" height="504" rx="64" fill={PAL.white} />
      <rect x={cx - 252} y={cy + 196} width="504" height="56" rx="28" fill="#E7EEF2" />
      {/* فرورفتگی گرد */}
      <circle cx={cx} cy={cy} r="196" fill="#DCE8EE" />
      <circle cx={cx} cy={cy} r="196" fill="none" stroke="#C3D4DE" strokeWidth="10" />
      {/* گیره‌های ارت بالا و پایین */}
      <rect x={cx - 34} y={cy - 196} width="68" height="52" rx="14" fill={PAL.metalDark} />
      <rect x={cx - 34} y={cy + 144} width="68" height="52" rx="14" fill={PAL.metalDark} />
      {/* سوراخ‌ها افقی کنار هم + پیچ مرکزی */}
      {holes.map(([hx, hy], i) => (
        <g key={i}>
          <circle cx={hx} cy={hy} r="34" fill={PAL.ink} />
          <circle cx={hx} cy={hy} r="34" fill="none" stroke={PAL.metalDark} strokeWidth="7" />
        </g>
      ))}
      <circle cx={cx} cy={cy + 86} r="17" fill={PAL.metalDark} />
      <line x1={cx - 11} y1={cy + 86} x2={cx + 11} y2={cy + 86} stroke={PAL.white} strokeWidth="6" strokeLinecap="round" />
      {scorch > 0 && (
        <ellipse cx={holes[0][0] - 6} cy={cy - 52} rx={74 * scorch} ry={96 * scorch} fill="#3A2E28" opacity={0.55 * scorch} />
      )}
      {/* شاخک‌ها: از وجه بلوک تا سوراخ خودشان */}
      {holes.map(([hx, hy], i) => {
        const baseX = hx + dx + 94;
        const baseY = hy + dy;
        const tipX = hx + (1 - insert) * dx * 0.55;
        const tipY = hy + (1 - insert) * dy * 0.55;
        const mx = baseX + (tipX - baseX) * 0.48;
        const my = baseY + (tipY - baseY) * 0.48;
        return (
          <g key={i} strokeLinecap="round">
            <line x1={baseX} y1={baseY} x2={mx} y2={my} stroke={PAL.ink} strokeWidth="40" />
            <line x1={mx} y1={my} x2={tipX} y2={tipY} stroke={PAL.metal} strokeWidth="32" />
            <circle cx={tipX} cy={tipY} r="16" fill={PAL.metal} />
          </g>
        );
      })}
      {/* بلوک آداپتور */}
      <rect x={bx - blockW / 2} y={by - blockH / 2} width={blockW} height={blockH} rx="78"
        fill={danger ? '#FFE1DA' : PAL.white} />
      <rect x={bx - blockW / 2} y={by + blockH / 2 - 74} width={blockW} height="74" rx="37" fill="#E7EEF2" />
      <circle cx={bx + 118} cy={by - 128} r="17" fill={danger ? PAL.coral : PAL.green} />
      <rect x={bx - 118} y={by - 146} width="150" height="34" rx="17" fill={PAL.tealSoft} />
      {/* USB-C زیر بلوک + کابل با کانکتور */}
      <rect x={bx - 58} y={by + blockH / 2 - 8} width="116" height="86" rx="26" fill={PAL.ink} />
      <path d={`M ${bx} ${by + blockH / 2 + 78} C ${bx} ${by + blockH / 2 + 210}, ${bx + 170} ${by + blockH / 2 + 250}, ${bx + 230} ${by + blockH / 2 + 420}`}
        fill="none" stroke={PAL.ink} strokeWidth="34" strokeLinecap="round" />
      {smoke > 0 && (
        <g fill="#9FB3BF" opacity={0.75 * smoke}>
          <circle cx={holes[0][0] - 30} cy={cy - 190} r={44 * smoke} />
          <circle cx={holes[0][0] + 36} cy={cy - 268} r={58 * smoke} />
          <circle cx={holes[0][0] - 6} cy={cy - 362} r={74 * smoke} />
        </g>
      )}
      {spark > 0 && (
        <FlatSpark x={holes[0][0] + (1 - insert) * dx * 0.4} y={cy + (1 - insert) * dy * 0.4}
          size={spark} seed={sparkSeed} color={danger ? '#FF8A3D' : PAL.yellow} />
      )}
      {/* طول شاخک برای خوانایی نمودار (نامرئی، مرجع مقیاس) */}
      <line x1="0" y1="0" x2={pinLen * 0} y2="0" stroke="none" />
    </g>
  );
};

/** مسکات تخت ساده: سر گرد، موی تکه‌ای، هودی سبزآبی، ستاره زرد. */
export const FlatMascot: React.FC<{
  x: number; y: number; scale?: number; flip?: boolean;
  emotion?: 'happy' | 'surprised' | 'worried' | 'calm' | 'cough';
  pose?: 'push' | 'startle' | 'point' | 'stop' | 'thumbsUp' | 'idle' | 'shrug';
  squash?: number; lean?: number; lookX?: number; lookY?: number; blink?: boolean;
}> = ({ x, y, scale = 1, flip = false, emotion = 'happy', pose = 'idle', squash = 1, lean = 0, lookX = 0, lookY = 0, blink = false }) => {
  const arm = (side: 1 | -1): React.ReactNode => {
    const sx = side * 86;
    const sy = -196;
    let ex = side * 138;
    let ey = -96;
    if (pose === 'push') { ex = side * 196; ey = -216; }
    if (pose === 'startle') { ex = side * 168; ey = -348; }
    if (pose === 'point' && side === 1) { ex = 208; ey = -252; }
    if (pose === 'stop' && side === 1) { ex = 176; ey = -300; }
    if (pose === 'thumbsUp' && side === 1) { ex = 158; ey = -286; }
    if (pose === 'shrug') { ex = side * 172; ey = -238; }
    return (
      <g key={side}>
        <line x1={sx} y1={sy} x2={ex} y2={ey} stroke={PAL.teal} strokeWidth="46" strokeLinecap="round" />
        <circle cx={ex} cy={ey} r="27" fill="#FFD9B3" />
        {pose === 'thumbsUp' && side === 1 && (
          <line x1={ex} y1={ey - 12} x2={ex + 4} y2={ey - 58} stroke="#FFD9B3" strokeWidth="24" strokeLinecap="round" />
        )}
        {pose === 'stop' && side === 1 && <circle cx={ex} cy={ey} r="34" fill="#FFD9B3" />}
      </g>
    );
  };
  const eyeY = -392;
  return (
    <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * scale} ${scale * squash}) rotate(${lean})`}>
      <ellipse cx="0" cy="6" rx="118" ry="20" fill="rgba(18,48,63,0.14)" />
      {/* پاها و کفش */}
      <rect x="-72" y="-96" width="52" height="92" rx="24" fill={PAL.navy} />
      <rect x="20" y="-96" width="52" height="92" rx="24" fill={PAL.navy} />
      <ellipse cx="-52" cy="-8" rx="52" ry="24" fill={PAL.coral} />
      <ellipse cx="52" cy="-8" rx="52" ry="24" fill={PAL.coral} />
      {/* بدن هودی */}
      <path d="M -104 -96 L -96 -268 Q 0 -316 96 -268 L 104 -96 Q 0 -62 -104 -96 Z" fill={PAL.teal} />
      <rect x="-58" y="-176" width="116" height="66" rx="26" fill={PAL.tealDark} opacity="0.35" />
      <polygon points="0,-262 13,-232 45,-230 20,-210 29,-179 0,-197 -29,-179 -20,-210 -45,-230 -13,-232" fill={PAL.yellow} />
      {arm(-1)}
      {arm(1)}
      {/* سر */}
      <circle cx="0" cy="-392" r="118" fill="#FFD9B3" />
      <path d="M -118 -420 Q -96 -528 6 -520 L -18 -472 L 34 -516 L 44 -466 L 96 -500 Q 124 -440 112 -398 Q 60 -452 0 -448 Q -70 -452 -118 -420 Z" fill={PAL.ink} />
      <circle cx="-76" cy="-336" r="24" fill={PAL.coral} opacity="0.45" />
      <circle cx="76" cy="-336" r="24" fill={PAL.coral} opacity="0.45" />
      {blink || emotion === 'cough' ? (
        <g stroke={PAL.ink} strokeWidth="10" strokeLinecap="round">
          <line x1="-62" y1={eyeY} x2="-26" y2={eyeY} />
          <line x1="26" y1={eyeY} x2="62" y2={eyeY} />
        </g>
      ) : (
        <g>
          <circle cx={-44 + lookX} cy={eyeY + lookY} r={emotion === 'surprised' ? 17 : 13} fill={PAL.ink} />
          <circle cx={44 + lookX} cy={eyeY + lookY} r={emotion === 'surprised' ? 17 : 13} fill={PAL.ink} />
          <circle cx={-39 + lookX} cy={eyeY - 5 + lookY} r="4.5" fill="#FFF" />
          <circle cx={49 + lookX} cy={eyeY - 5 + lookY} r="4.5" fill="#FFF" />
        </g>
      )}
      {emotion === 'worried' && (
        <g stroke={PAL.ink} strokeWidth="9" strokeLinecap="round">
          <line x1="-68" y1={eyeY - 42} x2="-24" y2={eyeY - 26} />
          <line x1="68" y1={eyeY - 42} x2="24" y2={eyeY - 26} />
        </g>
      )}
      {emotion === 'happy' && <path d="M -34 -322 Q 0 -288 34 -322" fill="none" stroke={PAL.ink} strokeWidth="11" strokeLinecap="round" />}
      {emotion === 'calm' && <path d="M -26 -318 Q 0 -300 26 -318" fill="none" stroke={PAL.ink} strokeWidth="10" strokeLinecap="round" />}
      {emotion === 'surprised' && <ellipse cx="0" cy="-312" rx="22" ry="30" fill={PAL.ink} />}
      {emotion === 'worried' && <path d="M -30 -306 Q -15 -322 0 -306 Q 15 -290 30 -306" fill="none" stroke={PAL.ink} strokeWidth="10" strokeLinecap="round" />}
      {emotion === 'cough' && <ellipse cx="6" cy="-312" rx="26" ry="18" fill={PAL.ink} />}
    </g>
  );
};
