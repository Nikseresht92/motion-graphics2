import React from 'react';

/**
 * سبک دایورامای ایزومتریک نرم — نسخه ۲ ریل جرقه شارژر.
 * دوربین ثابت ایزومتریک: محور x به راست-پایین، y به چپ-پایین، z بالا.
 * همه صحنه‌ها روی سکوی مینیاتوری با نور یکدست از بالا-چپ ساخته می‌شوند
 * تا آناتومی اشیا از یک زاویه ثابت و قابل پیش‌بینی دیده شود.
 */

export const ISO = {
  x: [0.866, 0.5] as const,
  y: [-0.866, 0.5] as const,
  z: [0, -1] as const,
};

export type Pt = readonly [number, number];

export const iso = (ox: number, oy: number, x: number, y: number, z: number): Pt => [
  ox + x * ISO.x[0] + y * ISO.y[0] + z * ISO.z[0],
  oy + x * ISO.x[1] + y * ISO.y[1] + z * ISO.z[1],
];

const pts = (list: readonly Pt[]): string => list.map((p) => `${p[0]},${p[1]}`).join(' ');

export const PAL = {
  ink: '#22303C',
  cream: '#FFF6E9',
  sand: '#F2D8AE',
  sandSide: '#DFAF72',
  sandDark: '#C98F4E',
  wall: '#FBF3E4',
  wallSide: '#E8D9BE',
  wallTop: '#FFF9EE',
  teal: '#1FA8A0',
  tealDark: '#147A74',
  coral: '#FF6B57',
  amber: '#FFB52E',
  blue: '#3E9BFF',
  sparkBlue: '#7FD4FF',
  orange: '#FF7A1A',
  green: '#2FBF71',
  red: '#E63B3B',
  metal: '#C7D2DC',
  metalDark: '#8FA3B3',
  brass: '#D9A441',
  white: '#FFFFFF',
  blockFace: '#FDFDFB',
  blockSide: '#DDE6EC',
  blockTop: '#FFFFFF',
} as const;

/** پس‌زمینه نرم + سکوی دایوراما (الماس ایزومتریک با ضخامت) */
export const DioramaStage: React.FC<{
  bgTop: string;
  bgBottom: string;
  platformY?: number;
  platformR?: number;
  children?: React.ReactNode;
}> = ({ bgTop, bgBottom, platformY = 1330, platformR = 470, children }) => {
  const cx = 540;
  const top: Pt[] = [
    [cx, platformY - platformR * 0.5],
    [cx + platformR, platformY],
    [cx, platformY + platformR * 0.5],
    [cx - platformR, platformY],
  ];
  const thick = 56;
  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <linearGradient id="dioramaBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={bgTop} />
          <stop offset="100%" stopColor={bgBottom} />
        </linearGradient>
        <radialGradient id="dioramaGlow" cx="50%" cy="38%" r="55%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1080" height="1920" fill="url(#dioramaBg)" />
      <rect width="1080" height="1920" fill="url(#dioramaGlow)" />
      {/* سایه نرم سکو */}
      <ellipse cx={cx} cy={platformY + platformR * 0.5 + thick + 26} rx={platformR * 0.92} ry={54} fill="#000000" opacity="0.14" />
      {/* وجه‌های جانبی سکو */}
      <polygon points={pts([top[3], top[2], [top[2][0], top[2][1] + thick], [top[3][0], top[3][1] + thick]])} fill={PAL.sandDark} />
      <polygon points={pts([top[2], top[1], [top[1][0], top[1][1] + thick], [top[2][0], top[2][1] + thick]])} fill={PAL.sandSide} />
      <polygon points={pts(top)} fill={PAL.sand} />
      <polygon points={pts(top.map((p) => [cx + (p[0] - cx) * 0.86, platformY + (p[1] - platformY) * 0.86] as Pt))} fill="none" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="4" />
      {children}
    </svg>
  );
};

/** جعبه ایزومتریک: مبدا گوشه جلویی-پایینی، ابعاد در محورهای x/y/z */
export const IsoBox: React.FC<{
  ox: number; oy: number; dx: number; dy: number; dz: number;
  face: string; side: string; top: string; stroke?: string; rx?: number;
}> = ({ ox, oy, dx, dy, dz, face, side, top, stroke = PAL.ink }) => {
  const a = iso(ox, oy, 0, 0, 0);
  const b = iso(ox, oy, dx, 0, 0);
  const c = iso(ox, oy, dx, dy, 0);
  const d = iso(ox, oy, 0, dy, 0);
  const a2 = iso(ox, oy, 0, 0, dz);
  const b2 = iso(ox, oy, dx, 0, dz);
  const c2 = iso(ox, oy, dx, dy, dz);
  const d2 = iso(ox, oy, 0, dy, dz);
  const sw = 5;
  return (
    <g stroke={stroke} strokeWidth={sw} strokeLinejoin="round">
      <polygon points={pts([d, c, c2, d2])} fill={side} />
      <polygon points={pts([b, c, c2, b2])} fill={face} />
      <polygon points={pts([a2, b2, c2, d2])} fill={top} />
      <polygon points={pts([a, b, b2, a2])} fill={side} opacity="0.55" />
    </g>
  );
};

/**
 * دیوار + پریز تایپ F روی وجه y-z دیوار (سمت چپ دایوراما).
 * مرکز پریز در مختصات ایزو (0, cy, cz) نسبت به مبدا صحنه.
 */
export const WallSocket: React.FC<{
  ox: number; oy: number;
  /** نیم‌عرض دیوار در محور y و ارتفاع z */
  halfW?: number; height?: number; thick?: number;
  socketY?: number; socketZ?: number; socketR?: number;
  scorch?: number;
}> = ({ ox, oy, halfW = 300, height = 620, thick = 46, socketY = 0, socketZ = 330, socketR = 150, scorch = 0 }) => {
  // وجه دیوار: صفحه x=0، از y=-halfW تا +halfW، z=0..height
  const w00 = iso(ox, oy, 0, -halfW, 0);
  const w10 = iso(ox, oy, 0, halfW, 0);
  const w11 = iso(ox, oy, 0, halfW, height);
  const w01 = iso(ox, oy, 0, -halfW, height);
  const t01 = iso(ox, oy, -thick, -halfW, height);
  const t11 = iso(ox, oy, -thick, halfW, height);
  const t10 = iso(ox, oy, -thick, halfW, 0);
  const sc = iso(ox, oy, 0, socketY, socketZ);
  // سوراخ‌ها: جدا در محور y (افقی در واقعیت)، روی صفحه دیوار
  const holeGap = socketR * 0.62;
  const h1 = iso(ox, oy, 0, socketY - holeGap, socketZ);
  const h2 = iso(ox, oy, 0, socketY + holeGap, socketZ);
  const clipTop = iso(ox, oy, 0, socketY, socketZ + socketR * 0.92);
  const clipBot = iso(ox, oy, 0, socketY, socketZ - socketR * 0.92);
  const screw = iso(ox, oy, 0, socketY, socketZ - socketR * 0.45);
  return (
    <g>
      {/* سایه دیوار روی سکو */}
      <polygon points={pts([w00, w10, iso(ox, oy, 130, halfW, 0), iso(ox, oy, 130, -halfW, 0)])} fill="#000" opacity="0.10" />
      {/* ضخامت بالای دیوار و وجه جانبی */}
      <polygon points={pts([w01, w11, t11, t01])} fill={PAL.wallTop} stroke={PAL.ink} strokeWidth="5" strokeLinejoin="round" />
      <polygon points={pts([w10, t10, t11, w11])} fill={PAL.wallSide} stroke={PAL.ink} strokeWidth="5" strokeLinejoin="round" />
      {/* وجه اصلی دیوار */}
      <polygon points={pts([w00, w10, w11, w01])} fill={PAL.wall} stroke={PAL.ink} strokeWidth="5" strokeLinejoin="round" />
      {/* قاب پریز: مربع روی صفحه دیوار */}
      <polygon
        points={pts([
          iso(ox, oy, 0, socketY - socketR * 1.45, socketZ - socketR * 1.45),
          iso(ox, oy, 0, socketY + socketR * 1.45, socketZ - socketR * 1.45),
          iso(ox, oy, 0, socketY + socketR * 1.45, socketZ + socketR * 1.45),
          iso(ox, oy, 0, socketY - socketR * 1.45, socketZ + socketR * 1.45),
        ])}
        fill="#FFFFFF" stroke={PAL.ink} strokeWidth="5" strokeLinejoin="round"
      />
      {/* فرورفتگی گرد (بیضی در پرسپکتیو ایزو) */}
      <ellipse cx={sc[0]} cy={sc[1]} rx={socketR * 0.94} ry={socketR * 1.08} fill="#EFE6D2" stroke={PAL.ink} strokeWidth="5" transform={`rotate(0 ${sc[0]} ${sc[1]})`} />
      <ellipse cx={sc[0]} cy={sc[1] + 8} rx={socketR * 0.8} ry={socketR * 0.94} fill="#E2D5B8" />
      {/* گیره‌های ارت بالا و پایین */}
      {[clipTop, clipBot].map((p, i) => (
        <rect key={i} x={p[0] - 26} y={p[1] - 13} width="52" height="26" rx="8" fill={PAL.brass} stroke={PAL.ink} strokeWidth="4" />
      ))}
      {/* سوراخ‌ها */}
      {[h1, h2].map((p, i) => (
        <g key={i}>
          <ellipse cx={p[0]} cy={p[1]} rx="27" ry="31" fill="#2A3642" stroke={PAL.ink} strokeWidth="4" />
          <ellipse cx={p[0] - 6} cy={p[1] - 8} rx="9" ry="11" fill="#5A6B7A" />
        </g>
      ))}
      {/* پیچ مرکزی */}
      <circle cx={screw[0]} cy={screw[1]} r="17" fill={PAL.metal} stroke={PAL.ink} strokeWidth="4" />
      <line x1={screw[0] - 11} y1={screw[1]} x2={screw[0] + 11} y2={screw[1]} stroke={PAL.ink} strokeWidth="4" strokeLinecap="round" />
      <line x1={screw[0]} y1={screw[1] - 11} x2={screw[0]} y2={screw[1] + 11} stroke={PAL.ink} strokeWidth="4" strokeLinecap="round" />
      {scorch > 0 && (
        <ellipse cx={h2[0] + 34} cy={h2[1] - 44} rx={64 * scorch} ry={86 * scorch} fill="#3A2A20" opacity={0.55 * scorch} />
      )}
    </g>
  );
};

/**
 * آداپتور شارژر: بلوک گرد + دو شاخک مستقیم از وجه رو به دیوار.
 * وجه شاخک‌ها در x=pinFaceX؛ شاخک‌ها در راستای -x تا نوک‌ها.
 * insert: ۰ = بیرون، ۱ = کاملاً جاافتاده (نوک‌ها داخل سوراخ).
 */
export const ChargerAdapter: React.FC<{
  ox: number; oy: number;
  socketY?: number; socketZ?: number; socketR?: number;
  insert?: number;
  cable?: boolean;
  scale?: number;
}> = ({ ox, oy, socketY = 0, socketZ = 330, socketR = 150, insert = 0.82, cable = true, scale = 1 }) => {
  const holeGap = socketR * 0.62;
  const pinLen = 190 * scale;
  // فاصله وجه بلوک از دیوار: با جاافتادن کم می‌شود
  const faceX = pinLen * (1 - insert) + 26;
  const blockD = 195 * scale; // عمق در x
  const blockW = 245 * scale; // عرض در y
  const blockH = 265 * scale; // ارتفاع z
  const baseZ = socketZ - blockH / 2;
  const bx = faceX;
  const by = socketY - blockW / 2;
  // شاخک‌ها: از وجه بلوک (x=faceX) به سمت دیوار (x کوچک‌تر)
  const pins = [-holeGap, holeGap].map((dy) => {
    const tip = iso(ox, oy, faceX - pinLen, socketY + dy, socketZ);
    const base = iso(ox, oy, faceX, socketY + dy, socketZ);
    const sleeveEnd = iso(ox, oy, faceX - pinLen * 0.45, socketY + dy, socketZ);
    return { tip, base, sleeveEnd };
  });
  // پورت USB-C روی وجه پایینی بلوک و کابل
  const usb = iso(ox, oy, bx + blockD * 0.55, socketY, baseZ);
  return (
    <g>
      {/* سایه بلوک روی سکو */}
      <polygon
        points={pts([
          iso(ox, oy, bx, by, 0), iso(ox, oy, bx + blockD, by, 0),
          iso(ox, oy, bx + blockD + 90, by + blockW, 0), iso(ox, oy, bx + 90, by + blockW, 0),
        ])}
        fill="#000" opacity="0.12"
      />
      {/* شاخک‌ها (پشت بلوک کشیده می‌شوند تا از وجه بیرون بیایند) */}
      {pins.map((p, i) => (
        <g key={i} strokeLinecap="round">
          <line x1={p.base[0]} y1={p.base[1]} x2={p.sleeveEnd[0]} y2={p.sleeveEnd[1]} stroke="#3A4652" strokeWidth={30 * scale} />
          <line x1={p.sleeveEnd[0]} y1={p.sleeveEnd[1]} x2={p.tip[0]} y2={p.tip[1]} stroke={PAL.metal} strokeWidth={24 * scale} />
          <line x1={p.sleeveEnd[0]} y1={p.sleeveEnd[1] - 6} x2={p.tip[0]} y2={p.tip[1] - 6} stroke="#FFFFFF" strokeWidth={7 * scale} opacity="0.8" />
          <circle cx={p.tip[0]} cy={p.tip[1]} r={12 * scale} fill={PAL.metal} />
        </g>
      ))}
      {/* بلوک آداپتور */}
      <IsoBox ox={ox + bx * ISO.x[0] + by * ISO.y[0]} oy={oy + bx * ISO.x[1] + by * ISO.y[1] - baseZ} dx={blockD} dy={blockW} dz={blockH} face={PAL.blockFace} side={PAL.blockSide} top={PAL.blockTop} />
      {/* برق لبه و درز بدنه روی وجه روبه‌رو */}
      <polygon
        points={pts([
          iso(ox, oy, bx + blockD, by + 18, baseZ + blockH - 26),
          iso(ox, oy, bx + blockD, by + blockW - 18, baseZ + blockH - 26),
          iso(ox, oy, bx + blockD, by + blockW - 18, baseZ + blockH - 52),
          iso(ox, oy, bx + blockD, by + 18, baseZ + blockH - 52),
        ])}
        fill="#FFFFFF" opacity="0.65"
      />
      {/* چراغ LED روی وجه روبه‌رو */}
      {(() => { const led = iso(ox, oy, bx + blockD, socketY + blockW * 0.28, baseZ + blockH * 0.72); return <circle cx={led[0]} cy={led[1]} r={13 * scale} fill={PAL.teal} stroke={PAL.ink} strokeWidth="4" />; })()}
      {cable && (
        <g>
          {/* کانکتور USB-C زیر بلوک + کابل */}
          <rect x={usb[0] - 30 * scale} y={usb[1] - 6} width={60 * scale} height={86 * scale} rx={18 * scale} fill="#3A4652" stroke={PAL.ink} strokeWidth="4" />
          <path d={`M ${usb[0]} ${usb[1] + 80 * scale} C ${usb[0] + 10} ${usb[1] + 210 * scale}, ${usb[0] + 150 * scale} ${usb[1] + 250 * scale}, ${usb[0] + 240 * scale} ${usb[1] + 330 * scale}`} fill="none" stroke="#3A4652" strokeWidth={30 * scale} strokeLinecap="round" />
          <path d={`M ${usb[0] - 7} ${usb[1] + 84 * scale} C ${usb[0] + 3} ${usb[1] + 210 * scale}, ${usb[0] + 143 * scale} ${usb[1] + 250 * scale}, ${usb[0] + 233 * scale} ${usb[1] + 330 * scale}`} fill="none" stroke="#6B7B8A" strokeWidth={8 * scale} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/** جرقه شاخه‌دار با هاله؛ مبدأ دقیقاً نقطه تماس */
export const SparkBurst: React.FC<{ x: number; y: number; size?: number; color?: string; core?: string; seed?: number }> = ({
  x, y, size = 1, color = PAL.sparkBlue, core = '#FFFFFF', seed = 0,
}) => {
  const branches = [0, 1, 2, 3, 4, 5].map((i) => {
    const ang = (i / 6) * Math.PI * 2 + seed * 0.7;
    const len = (86 + ((i * 37 + seed * 13) % 50)) * size;
    const mid = 0.55;
    const mx = x + Math.cos(ang) * len * mid + Math.cos(ang + 1.2) * 22 * size;
    const my = y + Math.sin(ang) * len * mid + Math.sin(ang + 1.2) * 22 * size;
    const ex = x + Math.cos(ang) * len;
    const ey = y + Math.sin(ang) * len;
    return { mx, my, ex, ey };
  });
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <circle cx={x} cy={y} r={92 * size} fill={color} opacity="0.28" />
      <circle cx={x} cy={y} r={48 * size} fill={color} opacity="0.4" />
      {branches.map((b, i) => (
        <polyline key={i} points={`${x},${y} ${b.mx},${b.my} ${b.ex},${b.ey}`} fill="none" stroke={color} strokeWidth={13 * size} />
      ))}
      {branches.map((b, i) => (
        <polyline key={`c${i}`} points={`${x},${y} ${b.mx},${b.my} ${b.ex},${b.ey}`} fill="none" stroke={core} strokeWidth={5 * size} />
      ))}
      <circle cx={x} cy={y} r={17 * size} fill={core} />
    </g>
  );
};

/** تیتر استیکری خوانا؛ داخل کراپ گرید نگه داشته می‌شود */
export const DioramaTitle: React.FC<{ text: string; y?: number; size?: number; bg?: string; color?: string; scale?: number }> = ({
  text, y = 520, size = 104, bg = PAL.ink, color = '#FFFFFF', scale = 1,
}) => (
  <div style={{
    position: 'absolute', top: y, left: 0, right: 0, display: 'flex', justifyContent: 'center',
    transform: `scale(${scale})`, pointerEvents: 'none',
  }}>
    <div style={{
      background: bg, color, fontFamily: 'Vazirmatn, sans-serif', fontWeight: 900, fontSize: size,
      padding: '18px 54px', borderRadius: 999, border: '6px solid #FFFFFF',
      boxShadow: '0 18px 0 rgba(34,48,60,0.18)', direction: 'rtl', whiteSpace: 'nowrap',
    }}>{text}</div>
  </div>
);

export const DioramaChip: React.FC<{ text: string; x: number; y: number; bg?: string; color?: string; size?: number }> = ({
  text, x, y, bg = '#FFFFFF', color = PAL.ink, size = 46,
}) => (
  <div style={{
    position: 'absolute', left: x, top: y, transform: 'translate(-50%,-50%)', pointerEvents: 'none',
    background: bg, color, fontFamily: 'Vazirmatn, sans-serif', fontWeight: 800, fontSize: size,
    padding: '12px 36px', borderRadius: 999, border: `5px solid ${PAL.ink}`, direction: 'rtl', whiteSpace: 'nowrap',
    boxShadow: '0 10px 0 rgba(34,48,60,0.15)',
  }}>{text}</div>
);
