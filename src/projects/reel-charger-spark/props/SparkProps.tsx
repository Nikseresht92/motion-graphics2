import React from 'react';
import { BRIGHT_PALETTE } from '../../../engine';

const INK = BRIGHT_PALETTE.ink;
const FONT = "'Vazirmatn', system-ui, sans-serif";

/** شبه‌تصادفی قطعی برای ذرات جرقه — بدون Math.random تا رندر تکرارپذیر بماند */
const seeded = (n: number): number => {
  const v = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};

const SvgText: React.FC<{
  x: number; y: number; size?: number; fill?: string; weight?: number;
  anchor?: 'middle' | 'start' | 'end'; children: React.ReactNode;
}> = ({ x, y, size = 40, fill = INK, weight = 900, anchor = 'middle', children }) => (
  <text x={x} y={y} textAnchor={anchor} direction="rtl" fontFamily={FONT} fontSize={size}
    fontWeight={weight} fill={fill} stroke="#FFFFFF" strokeWidth={size / 7}
    paintOrder="stroke" strokeLinejoin="round">
    {children}
  </text>
);

/**
 * قوس الکتریکی دقیق: شاخه‌های زیگزاگی از نقطه تماس، هاله نور و ذرات گداخته.
 * مبدأ دقیقاً نقطه تماس شاخک و پریز است، نه مرکز تصادفی.
 */
export const SparkArc: React.FC<{
  x: number; y: number; r: number; frame: number; color?: string; branches?: number;
}> = ({ x, y, r, frame, color = '#35C4FF', branches = 7 }) => {
  const flicker = 0.82 + seeded(Math.floor(frame / 2)) * 0.36;
  const branchLines = Array.from({ length: branches }, (_, i) => {
    const a = (i / branches) * Math.PI * 2 + seeded(i * 7 + 3) * 0.7;
    const len = r * (0.45 + seeded(i * 11 + 5) * 0.6) * flicker;
    const midA = a + (seeded(i * 17 + Math.floor(frame / 4)) - 0.5) * 0.9;
    const mx = Math.cos(midA) * len * 0.55;
    const my = Math.sin(midA) * len * 0.55;
    const ex = Math.cos(a) * len;
    const ey = Math.sin(a) * len;
    const bx = ex + Math.cos(a + 0.8) * len * 0.3;
    const by = ey + Math.sin(a + 0.8) * len * 0.3;
    return (
      <g key={i}>
        <polyline points={`0,0 ${mx.toFixed(1)},${my.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`}
          fill="none" stroke={color} strokeWidth={Math.max(13, r * 0.16)}
          strokeLinecap="round" strokeLinejoin="round" opacity={0.2} />
        <polyline points={`0,0 ${mx.toFixed(1)},${my.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`}
          fill="none" stroke={color} strokeWidth={Math.max(7, r * 0.09)}
          strokeLinecap="round" strokeLinejoin="round" opacity={0.45} />
        <polyline points={`0,0 ${mx.toFixed(1)},${my.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`}
          fill="none" stroke={color} strokeWidth={Math.max(4, r * 0.055)}
          strokeLinecap="round" strokeLinejoin="round" opacity={0.95} />
        <polyline points={`${ex.toFixed(1)},${ey.toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)}`}
          fill="none" stroke="#FFFFFF" strokeWidth={Math.max(2.5, r * 0.032)}
          strokeLinecap="round" opacity={0.9} />
      </g>
    );
  });
  const particles = Array.from({ length: 16 }, (_, i) => {
    const a = seeded(i * 23 + 1) * Math.PI * 2;
    const dist = r * (0.35 + ((frame * (2 + (i % 4)) + i * 37) % 100) / 100) * 1.05;
    return (
      <circle key={i} cx={Math.cos(a) * dist}
        cy={Math.sin(a) * dist + dist * dist * 0.0016}
        r={3 + seeded(i * 29) * r * 0.028}
        fill={i % 3 === 0 ? '#FFC400' : '#FFFFFF'} opacity={0.95} />
    );
  });
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r * 0.92 * flicker} fill={color} opacity={0.1} />
      <circle r={r * 0.62 * flicker} fill={color} opacity={0.24} />
      <circle r={r * 0.4 * flicker} fill="#FFFFFF" opacity={0.28} />
      <circle r={r * 0.34 * flicker} fill={color} opacity={0.42} />
      {branchLines}
      {particles}
      <circle r={r * 0.13} fill="#FFFFFF" />
      <circle r={r * 0.07} fill="#FFF7C4" />
    </g>
  );
};

export const SparkBurst: React.FC<{ x: number; y: number; r: number; frame: number; color?: string }> = (p) => (
  <SparkArc {...p} />
);

/** پیچ صفحه پریز با شیار صلیبی */
const Screw: React.FC<{ cx: number; cy: number; r?: number }> = ({ cx, cy, r = 17 }) => (
  <g>
    <defs>
      <radialGradient id="spark-screw-metal" cx="0.34" cy="0.3" r="0.9">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="42%" stopColor="#D7E4F0" />
        <stop offset="78%" stopColor="#8FA9C0" />
        <stop offset="100%" stopColor="#5B7186" />
      </radialGradient>
    </defs>
    <circle cx={cx + 4} cy={cy + 6} r={r} fill="#5B7186" opacity={0.45} />
    <circle cx={cx} cy={cy} r={r} fill="url(#spark-screw-metal)" stroke={INK} strokeWidth={5} />
    <path d={`M${cx - r * 0.72} ${cy + r * 0.42} A ${r * 0.84} ${r * 0.84} 0 0 0 ${cx + r * 0.55} ${cy + r * 0.68}`}
      fill="none" stroke="#425A70" strokeWidth={4} strokeLinecap="round" opacity={0.8} />
    <circle cx={cx - r * 0.34} cy={cy - r * 0.36} r={r * 0.3} fill="#FFFFFF" opacity={0.9} />
    <line x1={cx - r * 0.62} y1={cy} x2={cx + r * 0.62} y2={cy} stroke="#5B7186" strokeWidth={5} strokeLinecap="round" />
    <line x1={cx} y1={cy - r * 0.62} x2={cx} y2={cy + r * 0.62} stroke="#5B7186" strokeWidth={5} strokeLinecap="round" />
  </g>
);

/** دود سوختگی موج‌دار */
export const SmokeWisps: React.FC<{ x: number; y: number; frame: number; scale?: number }> = ({
  x, y, frame, scale = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {[0, 1, 2].map((i) => {
      const sway = Math.sin(frame * 0.08 + i * 2.1) * 26;
      const d = `M${i * 34 - 34} 0 C ${sway - 60} -90, ${-sway + 50} -170, ${sway} -270`;
      return (
        <g key={i}>
          <path d={d} transform="translate(12 8)" fill="none" stroke="#1A202C"
            strokeWidth={34 - i * 5} strokeLinecap="round" opacity={0.24} />
          <path d={d} fill="none" stroke={i === 1 ? '#4A5568' : '#718096'}
            strokeWidth={26 - i * 5} strokeLinecap="round" opacity={0.52} />
          <path d={d} transform="translate(-7 -5)" fill="none" stroke="#CBD5E0"
            strokeWidth={8 - i * 2} strokeLinecap="round" opacity={0.42} />
          <ellipse cx={sway + i * 18 - 18} cy={-238 - i * 24} rx={42 - i * 6} ry={30 - i * 4}
            fill="#A0AEC0" opacity={0.3} />
        </g>
      );
    })}
  </g>
);

/** لکه سوختگی روی صفحه پریز */
export const ScorchMark: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 120 }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse rx={r} ry={r * 0.82} fill="#2B1A12" opacity={0.5} />
    <ellipse rx={r * 0.68} ry={r * 0.55} fill="#17100C" opacity={0.65} />
    <ellipse cx={-r * 0.2} cy={-r * 0.15} rx={r * 0.36} ry={r * 0.28} fill="#000000" opacity={0.7} />
    {Array.from({ length: 10 }, (_, i) => {
      const a = seeded(i * 31) * Math.PI * 2;
      const d = r * (0.55 + seeded(i * 37) * 0.6);
      return <circle key={i} cx={Math.cos(a) * d} cy={Math.sin(a) * d * 0.8}
        r={4 + seeded(i * 41) * 9} fill="#3A2418" opacity={0.8} />;
    })}
  </g>
);

export const HeatWaves: React.FC<{ x: number; y: number; frame: number }> = ({ x, y, frame }) => (
  <g transform={`translate(${x} ${y})`}>
    {[-56, 0, 56].map((dx, i) => {
      const w = Math.sin(frame * 0.22 + i * 1.9) * 14;
      return (
        <path key={dx} d={`M${dx} 0 C ${dx + w} -46, ${dx - w} -92, ${dx + w} -140`}
          fill="none" stroke="#FF7A00" strokeWidth={11} strokeLinecap="round" opacity={0.9} />
      );
    })}
  </g>
);

/**
 * آداپتور شارژر واقعی در نمای سه‌ربع از پهلو:
 * بلوک مستطیلی گرد، دو شاخک کوتاه و موازی مستقیم از وجه چپ بلوک
 * بیرون آمده‌اند (بدون سر دوشاخه جدا، بدون گردن)، نیمه پایه هر شاخک
 * غلاف عایق و نیمه نوک فلزی با انتهای گرد است. پورت USB-C روی وجه
 * پایینی بلوک است و کابل با کانکتور از همان‌جا بیرون می‌آید.
 * محور شاخک‌ها افقی است و به سمت پریز در سمت چپ اشاره می‌کند.
 * مختصات محلی: وجه چپ بلوک x=545، وجه جلو تا x=905.
 */
export const ChargerAdapter: React.FC<{ gap?: number }> = ({ gap = 0 }) => {
  // شاخک دور (عقب‌تر، بالاتر) و شاخک نزدیک (جلوتر، پایین‌تر):
  // فاصله افقی واقعی شاخک‌ها در پرسپکتیو به جابه‌جایی قطری تبدیل می‌شود.
  const pins = [
    { baseX: 600, baseY: 858, tipX: 362, tipY: 858 },
    { baseX: 552, baseY: 906, tipX: 314, tipY: 906 },
  ];
  const pin = (baseX: number, baseY: number, tipX: number, tipY: number, key: number) => {
    const sleeveX = baseX - (baseX - tipX) * 0.46;
    return (
      <g key={key}>
        {/* نوک فلزی با انتهای گرد */}
        <rect x={tipX} y={tipY - 15} width={sleeveX - tipX + 6} height={30} rx={15}
          fill="url(#spark-metal)" stroke={INK} strokeWidth={6} />
        <rect x={tipX + 10} y={tipY - 9} width={sleeveX - tipX - 16} height={8} rx={4} fill="#FFFFFF" opacity={0.95} />
        <ellipse cx={tipX + 4} cy={tipY} rx={9} ry={14} fill="#8FA9C0" stroke={INK} strokeWidth={4} />
        {/* غلاف عایق نیمه پایه، چسبیده به وجه بلوک */}
        <rect x={sleeveX} y={baseY - 19} width={baseX - sleeveX + 14} height={38} rx={17}
          fill="url(#spark-insulator)" stroke={INK} strokeWidth={6} />
        <rect x={sleeveX + 10} y={baseY - 12} width={baseX - sleeveX - 12} height={9} rx={4} fill="#8FB6D8" opacity={0.85} />
      </g>
    );
  };
  return (
    <g transform={`translate(${gap} 0)`}>
      {/* کابل از کانکتور USB-C وجه پایینی تا پایین قاب */}
      <path d="M725 1246 C 700 1340, 800 1380, 768 1500" fill="none" stroke="#0B1526" strokeWidth={38} strokeLinecap="round" />
      <path d="M725 1246 C 700 1340, 800 1380, 768 1500" fill="none" stroke="#294763" strokeWidth={25} strokeLinecap="round" />
      <path d="M716 1254 C 694 1338, 788 1382, 758 1488" fill="none" stroke="#8FB6D8" strokeWidth={7} strokeLinecap="round" opacity={0.9} />

      {/* شاخک دور، پشت وجه چپ بلوک */}
      {pin(pins[0].baseX, pins[0].baseY, pins[0].tipX, pins[0].tipY, 0)}

      {/* وجه بالایی و وجه راست بلوک (عمق) */}
      <polygon points="545,712 600,656 960,656 905,712" fill="#DCE8F2" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <polygon points="905,712 960,656 960,1104 905,1160" fill="#93AEC6" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      {/* وجه چپ بلوک؛ شاخک‌ها مستقیم از همین وجه بیرون می‌آیند */}
      <polygon points="545,712 600,656 600,1104 545,1160" fill="#C7D5E4" stroke={INK} strokeWidth={9} strokeLinejoin="round" />

      {/* وجه جلوی بلوک */}
      <rect x={545} y={712} width={360} height={448} rx={52} fill="url(#spark-body)" stroke={INK} strokeWidth={13} />
      <rect x={568} y={735} width={314} height={402} rx={40} fill="none" stroke="#C9DAEC" strokeWidth={7} />
      <path d="M600 1137 L690 735 L738 735 L650 1137 Z" fill="#FFFFFF" opacity={0.36} />
      <circle cx={725} cy={838} r={36} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
      <path d="M737 808 L709 847 L727 847 L718 872 L749 832 L731 832 Z" fill="#FF4D3D" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {[0, 1].map((i) => (
        <rect key={i} x={645} y={936 + i * 34} width={160 - i * 46} height={13} rx={6} fill="#8FA9C0" opacity={0.85} />
      ))}
      <circle cx={612} cy={1096} r={11} fill="#00C853" stroke={INK} strokeWidth={4} />

      {/* شاخک نزدیک، جلوی وجه چپ */}
      {pin(pins[1].baseX, pins[1].baseY, pins[1].tipX, pins[1].tipY, 1)}

      {/* پورت USB-C روی وجه پایینی + کانکتور و غلاف ضدکشش */}
      <rect x={678} y={1152} width={96} height={28} rx={14} fill="#10233F" stroke="#FFFFFF" strokeWidth={4} />
      <rect x={698} y={1163} width={56} height={8} rx={4} fill="#7E97AE" />
      <rect x={695} y={1178} width={62} height={50} rx={14} fill="#22344D" stroke={INK} strokeWidth={7} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={701 + i * 2} y={1226 + i * 22} width={50 - i * 6} height={18} rx={8}
          fill={i % 2 ? '#22344D' : '#35506E'} stroke={INK} strokeWidth={5} />
      ))}
    </g>
  );
};

/**
 * پریز تایپ F در سمت چپ دیوار و آداپتور در سمت راست، در یک نمای
 * سه‌ربع یکدست. سوراخ‌ها افقی کنار هم‌اند؛ در پرسپکتیو، سوراخ دور
 * بالاتر و سوراخ نزدیک پایین‌تر دیده می‌شود و نوک هر شاخک دقیقاً
 * روی سوراخ خودش است. gap فاصله گرفتن آداپتور از پریز است.
 */
export const PlugSocket: React.FC<{
  gap?: number; spark?: number; frame: number; sparkColor?: string; danger?: boolean;
  smoke?: boolean; scorch?: boolean; heat?: boolean; sparkScale?: number;
}> = ({ gap = 0, spark = 0, frame, sparkColor, danger = false,
  smoke = danger, scorch = danger, heat = danger, sparkScale = 1 }) => {
  const holeFar = { x: 362, y: 858 };
  const holeNear = { x: 314, y: 906 };
  const color = sparkColor ?? (danger ? '#FF7A00' : '#35C4FF');
  const wallDots = Array.from({ length: 44 }, (_, i) => ({
    x: 84 + seeded(i * 3 + 1) * 340, y: 600 + seeded(i * 5 + 2) * 640,
    r: 2 + seeded(i * 7) * 3.5, i,
  }));
  return (
    <g>
      <defs>
        <linearGradient id="spark-wall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3D6" /><stop offset="100%" stopColor="#FFD9A8" />
        </linearGradient>
        <linearGradient id="spark-face" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" /><stop offset="70%" stopColor="#EAF2FA" /><stop offset="100%" stopColor="#C9DAEC" />
        </linearGradient>
        <radialGradient id="spark-recess" cx="0.42" cy="0.38" r="0.85">
          <stop offset="0%" stopColor="#F4F9FF" /><stop offset="62%" stopColor="#D7E5F2" /><stop offset="100%" stopColor="#9FB8CF" />
        </radialGradient>
        <linearGradient id="spark-metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F2F7FC" /><stop offset="38%" stopColor="#B9CBDD" />
          <stop offset="62%" stopColor="#7E97AE" /><stop offset="100%" stopColor="#DCE8F2" />
        </linearGradient>
        <linearGradient id="spark-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" /><stop offset="55%" stopColor="#EDF3F9" /><stop offset="100%" stopColor="#C7D5E4" />
        </linearGradient>
        <linearGradient id="spark-insulator" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5B7186" /><stop offset="38%" stopColor="#22344D" /><stop offset="100%" stopColor="#0B1526" />
        </linearGradient>
      </defs>

      {/* دیوار در سمت چپ، با ضخامت لبه راست */}
      <polygon points="96,612 428,556 468,1248 136,1312" fill="#6E3410" opacity={0.42} />
      <polygon points="72,588 404,532 444,1224 112,1288" fill="url(#spark-wall)" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      {wallDots.map((d) => <circle key={d.i} cx={d.x} cy={d.y} r={d.r} fill="#E8B878" opacity={0.5} />)}

      {/* صفحه پریز تایپ F */}
      <polygon points="128,646 380,602 414,1192 162,1244" fill="#7E97AE" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <polygon points="108,626 360,582 394,1172 142,1224" fill="url(#spark-face)" stroke={INK} strokeWidth={13} strokeLinejoin="round" />

      {/* فرورفتگی گرد؛ گیره‌های ارت بالا و پایین */}
      <ellipse cx={262} cy={892} rx={118} ry={192} fill="#425A70" opacity={0.5} transform="rotate(-5 262 892)" />
      <ellipse cx={252} cy={882} rx={116} ry={190} fill="url(#spark-recess)" stroke={INK} strokeWidth={9} transform="rotate(-5 252 882)" />
      <path d="M168 742 A 104 214 0 0 1 300 676" fill="none" stroke="#FFFFFF" strokeWidth={11} strokeLinecap="round" opacity={0.88} />
      <path d="M176 1040 A 100 208 0 0 0 338 1086" fill="none" stroke="#5B7186" strokeWidth={15} strokeLinecap="round" opacity={0.42} />
      <g transform="translate(240 718) rotate(-5)">
        <rect x={-42} y={-14} width={84} height={28} rx={13} fill="#E8B33C" stroke={INK} strokeWidth={5} />
        <rect x={-33} y={-9} width={66} height={8} rx={4} fill="#FFF3C4" />
      </g>
      <g transform="translate(266 1046) rotate(-5)">
        <rect x={-42} y={-14} width={84} height={28} rx={13} fill="#E8B33C" stroke={INK} strokeWidth={5} />
        <rect x={-33} y={-9} width={66} height={8} rx={4} fill="#FFF3C4" />
      </g>

      {/* سوراخ‌ها: دور بالاتر، نزدیک پایین‌تر (فاصله افقی در پرسپکتیو) */}
      {[holeFar, holeNear].map((h, i) => (
        <g key={h.x}>
          <ellipse cx={h.x + 4} cy={h.y + 5} rx={i ? 34 : 30} ry={i ? 41 : 36} fill="#425A70" opacity={0.72} />
          <ellipse cx={h.x} cy={h.y} rx={i ? 34 : 30} ry={i ? 41 : 36} fill="#5B7186" />
          <ellipse cx={h.x} cy={h.y} rx={i ? 26 : 23} ry={i ? 33 : 29} fill="#0B1526" />
          <path d={`M${h.x - 20} ${h.y - 24} A 26 34 0 0 1 ${h.x + 20} ${h.y - 24}`} fill="none" stroke="#DCE8F2" strokeWidth={6} strokeLinecap="round" />
        </g>
      ))}
      {/* پیچ مرکزی صفحه، زیر سوراخ‌ها */}
      <Screw cx={252} cy={988} r={14} />
      {scorch ? <ScorchMark x={holeNear.x} y={holeNear.y} r={96} /> : null}

      {/* سایه آداپتور روی دیوار و زمین */}
      <ellipse cx={742 + gap} cy={1218} rx={240} ry={42} fill="#425A70" opacity={0.3} />

      <ChargerAdapter gap={gap} />

      {/* جرقه در فاصله بین نوک شاخک نزدیک و سوراخش، کنار وجه بلوک و فرورفتگی */}
      {spark > 0 ? (
        <SparkArc x={holeNear.x + gap * 0.55} y={holeNear.y} r={(danger ? 165 : 140) * spark * sparkScale}
          frame={frame} color={color} branches={danger ? 9 : 8} />
      ) : null}
      {spark > 0 ? (
        <SparkArc x={holeFar.x + gap * 0.55} y={holeFar.y} r={72 * spark * sparkScale}
          frame={frame + 7} color={color} branches={5} />
      ) : null}
      {smoke ? <SmokeWisps x={holeNear.x + 30} y={holeNear.y - 60} frame={frame} scale={0.72} /> : null}
      {heat ? <HeatWaves x={452} y={760} frame={frame} /> : null}
    </g>
  );
};

/**
 * برش داخلی شارژر در نمای نیم‌رخ: شاخک‌ها از وجه راست وارد می‌شوند،
 * سیم ورودی به یکسوساز پل می‌رسد، خروجی یکسوساز خازن بزرگ را پر
 * می‌کند، ترانس با سد عایقی، و خروجی به پورت USB-C وجه چپ می‌رود.
 * سطح شفاف داخل خازن فقط تشبیه «لیوان خالی» است.
 */
export const ChargerCutaway: React.FC<{ fill: number; frame: number; surge: number; showGlassLabel?: boolean }> = ({
  fill, frame, surge, showGlassLabel = false,
}) => {
  const capX = 612;
  const capW = 156;
  const capTop = 662;
  const capBottom = 1052;
  const level = capBottom - fill * (capBottom - capTop - 40);
  const wave = Math.sin(frame * 0.35) * 6;
  return (
    <g>
      <defs>
        <linearGradient id="spark-pcb" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00A653" /><stop offset="100%" stopColor="#006B3F" />
        </linearGradient>
        <linearGradient id="spark-capbody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0B2447" /><stop offset="22%" stopColor="#2B7DE0" />
          <stop offset="45%" stopColor="#123B7A" /><stop offset="78%" stopColor="#071A36" />
          <stop offset="100%" stopColor="#1E63C8" />
        </linearGradient>
        <linearGradient id="spark-shell" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#0B2447" stopOpacity="0.18" />
        </linearGradient>
        <linearGradient id="spark-transformer" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFE45C" /><stop offset="58%" stopColor="#FFC400" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <clipPath id="spark-capclip">
          <path d={`M${capX} ${capTop} H${capX + capW} V${capBottom - 24} Q${capX + capW} ${capBottom} ${capX + capW - 28} ${capBottom} H${capX + 28} Q${capX} ${capBottom} ${capX} ${capBottom - 24} Z`} />
        </clipPath>
      </defs>

      {/* پوسته بریده‌شده */}
      <rect x={196} y={596} width={740} height={764} rx={80} fill="#0B2447" opacity={0.26} />
      <rect x={176} y={572} width={740} height={764} rx={80} fill="url(#spark-shell)" />
      <rect x={176} y={572} width={740} height={764} rx={80} fill="none" stroke={INK} strokeWidth={12} strokeDasharray="34 18" />

      {/* شاخک‌ها از وجه راست: یکی جلو، دومی عقب‌تر با خط‌چین */}
      <g opacity={0.5}>
        <rect x={904} y={716} width={50} height={40} rx={20} fill="#22344D" stroke={INK} strokeWidth={6} strokeDasharray="12 9" />
        <rect x={950} y={723} width={44} height={26} rx={13} fill="#8FA9C0" stroke={INK} strokeWidth={6} strokeDasharray="12 9" />
      </g>
      <rect x={898} y={806} width={56} height={52} rx={24} fill="#22344D" stroke={INK} strokeWidth={7} />
      <rect x={912} y={818} width={48} height={10} rx={5} fill="#A9C2D8" />
      <rect x={950} y={815} width={48} height={34} rx={17} fill="#B9CBDD" stroke={INK} strokeWidth={7} />
      <rect x={960} y={823} width={42} height={8} rx={4} fill="#FFFFFF" />
      <SvgText x={884} y={700} size={46}>شاخک‌ها</SvgText>

      {/* برد مدار چاپی، لبه‌نما */}
      <rect x={220} y={1052} width={656} height={52} rx={16} fill="#003D27" stroke={INK} strokeWidth={8} />
      <rect x={220} y={1040} width={656} height={44} rx={16} fill="url(#spark-pcb)" stroke={INK} strokeWidth={9} />
      {[300, 420, 540, 660, 780].map((x) => (
        <circle key={x} cx={x} cy={1062} r={9} fill="#FFD23C" stroke="#9A7414" strokeWidth={3} />
      ))}

      {/* سیم‌های ورودی: پایه شاخک‌ها تا پایانه‌های AC یکسوساز */}
      <path d="M892 832 C 892 920, 852 940, 846 1010" fill="none" stroke="#B33A2B" strokeWidth={13} strokeLinecap="round" />
      <path d="M912 756 C 900 880, 812 920, 806 1010" fill="none" stroke="#22344D" strokeWidth={13} strokeLinecap="round" strokeDasharray="16 10" opacity={0.75} />

      {/* یکسوساز پل کنار ورودی */}
      <g>
        {[800, 832, 864].map((x) => (
          <rect key={x} x={x} y={1004} width={14} height={44} fill="#C9D6E4" stroke={INK} strokeWidth={4} />
        ))}
        <rect x={788} y={912} width={112} height={104} rx={18} fill="#22344D" stroke={INK} strokeWidth={9} />
        <rect x={802} y={928} width={84} height={30} rx={10} fill="#3D5A78" />
        <SvgText x={844} y={998} size={40} fill="#FFFFFF">~ + −</SvgText>
        <SvgText x={844} y={1148} size={48}>یکسوساز</SvgText>
      </g>

      {/* مسیر خروجی یکسوساز تا پایه‌های خازن */}
      <path d="M812 1016 C 760 1016, 730 1000, 716 1052" fill="none" stroke="#B33A2B" strokeWidth={12} strokeLinecap="round" />
      <path d="M788 1030 C 730 1044, 676 1030, 664 1052" fill="none" stroke="#22344D" strokeWidth={12} strokeLinecap="round" />

      {/* خازن الکترولیتی بزرگ، ایستاده روی برد */}
      <g>
        <rect x={652} y={capBottom - 6} width={20} height={52} fill="#C9D6E4" stroke={INK} strokeWidth={5} />
        <rect x={708} y={capBottom - 6} width={20} height={52} fill="#C9D6E4" stroke={INK} strokeWidth={5} />
        <path d={`M${capX} ${capTop} H${capX + capW} V${capBottom - 24} Q${capX + capW} ${capBottom} ${capX + capW - 28} ${capBottom} H${capX + 28} Q${capX} ${capBottom} ${capX} ${capBottom - 24} Z`}
          fill="url(#spark-capbody)" stroke={INK} strokeWidth={11} />
        <g clipPath="url(#spark-capclip)">
          <path d={`M${capX} ${level + wave} Q${capX + capW / 2} ${level - 26 + wave} ${capX + capW} ${level + wave} V${capBottom} H${capX} Z`}
            fill="#35C4FF" opacity={0.86} />
          {fill > 0.06 ? Array.from({ length: 10 }, (_, i) => {
            const bx = capX + 26 + seeded(i * 13 + 2) * (capW - 52);
            const span = Math.max(46, fill * 320);
            const by = capBottom - 22 - ((frame * (3 + (i % 3)) + i * 71) % span);
            return <circle key={i} cx={bx} cy={by} r={6 + (i % 3) * 4} fill="#D8F4FF" opacity={0.9} />;
          }) : null}
          <rect x={capX + 18} y={capTop} width={28} height={capBottom - capTop} fill="#FFFFFF" opacity={0.3} />
          <rect x={capX + capW - 28} y={capTop} width={24} height={capBottom - capTop} fill="#020617" opacity={0.34} />
        </g>
        {/* نوار قطب منفی سمت پایه منفی */}
        <rect x={capX} y={capTop + 52} width={44} height={capBottom - capTop - 84} fill="#EAF2FA" opacity={0.92} />
        {[0, 1, 2, 3].map((i) => (
          <SvgText key={i} x={capX + 22} y={capTop + 122 + i * 84} size={48} fill="#123B7A">−</SvgText>
        ))}
        <ellipse cx={capX + capW / 2} cy={capTop} rx={78} ry={30} fill="#DCE8F2" stroke={INK} strokeWidth={10} />
        <ellipse cx={capX + capW / 2 - 26} cy={capTop - 11} rx={36} ry={13} fill="#FFFFFF" opacity={0.95} transform={`rotate(-8 ${capX + capW / 2 - 26} ${capTop - 11})`} />
        <path d={`M${capX + 38} ${capTop - 14} L${capX + capW - 38} ${capTop + 14} M${capX + capW - 38} ${capTop - 14} L${capX + 38} ${capTop + 14}`}
          stroke="#5B7186" strokeWidth={7} strokeLinecap="round" />
        <SvgText x={capX + capW / 2} y={1148} size={52}>خازن</SvgText>
      </g>

      {/* ترانس با سد عایقی بین اولیه و ثانویه */}
      <g>
        {[452, 484, 540, 572].map((x) => (
          <rect key={x} x={x} y={1004} width={14} height={44} fill="#C9D6E4" stroke={INK} strokeWidth={4} />
        ))}
        <rect x={436} y={842} width={152} height={172} rx={18} fill="url(#spark-transformer)" stroke={INK} strokeWidth={9} />
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1={436} y1={878 + i * 36} x2={588} y2={878 + i * 36} stroke="#D99A00" strokeWidth={9} />
        ))}
        <rect x={492} y={826} width={40} height={204} rx={10} fill="#5B7186" stroke={INK} strokeWidth={7} />
        <line x1={512} y1={800} x2={512} y2={1040} stroke={INK} strokeWidth={6} strokeDasharray="14 12" opacity={0.75} />
        <SvgText x={512} y={772} size={46}>ترانس</SvgText>
        <SvgText x={512} y={1148} size={40}>سد عایقی</SvgText>
      </g>

      {/* خازن خروجی کوچک و مسیر تا پورت USB-C */}
      <g>
        <rect x={330} y={1010} width={14} height={38} fill="#C9D6E4" stroke={INK} strokeWidth={4} />
        <rect x={366} y={1010} width={14} height={38} fill="#C9D6E4" stroke={INK} strokeWidth={4} />
        <rect x={312} y={884} width={86} height={132} rx={16} fill="#6C3CE9" stroke={INK} strokeWidth={8} />
        <rect x={312} y={908} width={24} height={108} fill="#EAF2FA" opacity={0.9} />
        <ellipse cx={355} cy={884} rx={43} ry={16} fill="#B9A6FF" stroke={INK} strokeWidth={6} />
        <path d="M436 950 C 410 950, 400 946, 398 940 M436 990 C 408 990, 400 986, 398 980" fill="none" stroke="#22344D" strokeWidth={11} strokeLinecap="round" />
        <path d="M312 946 C 282 946, 262 940, 248 934 M312 986 C 282 986, 262 980, 248 974" fill="none" stroke="#B33A2B" strokeWidth={11} strokeLinecap="round" />
      </g>
      {/* پورت USB-C روی وجه چپ پوسته */}
      <g>
        <rect x={196} y={906} width={58} height={92} rx={20} fill="#22344D" stroke={INK} strokeWidth={8} />
        <rect x={176} y={930} width={34} height={44} rx={16} fill="#10233F" stroke="#FFFFFF" strokeWidth={4} />
        <SvgText x={225} y={1052} size={42}>USB-C</SvgText>
      </g>

      {/* هجوم جریان: شاخک ← یکسوساز ← خازن */}
      {surge > 0 ? (
        <g opacity={Math.min(1, surge)} fill="none" strokeLinecap="round">
          <path d="M892 852 C 892 920, 856 942, 848 1004 M820 1012 C 772 1012, 736 1000, 720 1044"
            stroke="#FFC400" strokeWidth={17} strokeDasharray="28 22" strokeDashoffset={-frame * 7} />
          <path d="M892 852 C 892 920, 856 942, 848 1004 M820 1012 C 772 1012, 736 1000, 720 1044"
            stroke="#FFFFFF" strokeWidth={6} strokeDasharray="28 22" strokeDashoffset={-frame * 7} />
        </g>
      ) : null}

      {showGlassLabel ? (
        <g transform="rotate(-4 500 760)">
          <rect x={332} y={716} width={356} height={92} rx={46} fill="#0B2447" opacity={0.36} />
          <rect x={322} y={704} width={356} height={92} rx={46} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
          <SvgText x={500} y={768} size={48}>مثل یه لیوان خالی</SvgText>
        </g>
      ) : null}
    </g>
  );
};

/** سازگاری: نام قبلی خازن لیوانی */
export const CapacitorGlass: React.FC<{ fill: number; frame: number }> = ({ fill, frame }) => (
  <ChargerCutaway fill={fill} frame={frame} surge={fill > 0.1 ? 1 : 0} />
);

/**
 * مقطع داخل پریز: شاخک افقی از سوراخ صفحه وارد می‌شود، دو فنر تماس
 * برنجی از بالا و پایین نوک شاخک را می‌گیرند و قوس در فاصله ریز بین
 * نوک شاخک و فنر می‌پرد. شاخک دوم با خط‌چین پشت این یکی است.
 */
export const MacroGap: React.FC<{ frame: number; arc: number; gapPx?: number }> = ({
  frame, arc, gapPx = 54,
}) => {
  const springTipX = 724;
  const tipX = springTipX - gapPx;
  const cy = 940;
  return (
    <g>
      <defs>
        <linearGradient id="spark-housing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" /><stop offset="100%" stopColor="#C9DAEC" />
        </linearGradient>
        <radialGradient id="spark-heat" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#FFE082" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#FF7A00" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#FF7A00" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* بدنه پریز در مقطع: دیواره چپ با سوراخ ورود، حفره داخلی */}
      <path d="M620 612 H1024 V1288 H620 V1046 H560 V834 H620 Z"
        fill="url(#spark-housing)" stroke={INK} strokeWidth={13} strokeLinejoin="round" />
      <rect x={620} y={700} width={404} height={480} fill="#22344D" opacity={0.14} />
      <rect x={620} y={700} width={404} height={44} fill="#0B1526" opacity={0.22} />
      <rect x={620} y={1136} width={404} height={44} fill="#FFFFFF" opacity={0.3} />
      {Array.from({ length: 13 }, (_, i) => 648 + i * 30).map((x) => (
        <g key={x} stroke="#8FA9C0" strokeWidth={5} opacity={0.8}>
          <line x1={x} y1={660} x2={x + 32} y2={616} />
          <line x1={x} y1={1284} x2={x + 32} y2={1240} />
        </g>
      ))}
      {/* سوراخ ورود روی دیواره چپ */}
      <rect x={548} y={cy - 52} width={84} height={104} rx={26} fill="#0B1526" stroke={INK} strokeWidth={8} />
      <rect x={560} y={cy - 40} width={60} height={80} rx={20} fill="#22344D" />

      {/* شاخک دوم، خط‌چین و عقب‌تر */}
      <g opacity={0.55}>
        <rect x={96} y={736} width={190} height={54} rx={26} fill="#22344D" stroke={INK} strokeWidth={7} strokeDasharray="14 10" />
        <rect x={286} y={746} width={330} height={42} rx={21} fill="#8FA9C0" stroke={INK} strokeWidth={7} strokeDasharray="14 10" />
        <SvgText x={300} y={700} size={44}>شاخک دوم، پشت این</SvgText>
      </g>

      {/* فنرهای تماس برنجی: از مهار راست می‌آیند و نوک شاخک را می‌گیرند */}
      <rect x={936} y={742} width={56} height={396} rx={20} fill="#E8B33C" stroke={INK} strokeWidth={8} />
      <rect x={946} y={758} width={13} height={364} rx={6} fill="#FFF3C4" />
      <path d={`M940 796 C 856 812, 782 862, ${springTipX + 6} ${cy - 34}`}
        fill="none" stroke="#B97E10" strokeWidth={36} strokeLinecap="round" />
      <path d={`M940 796 C 856 812, 782 862, ${springTipX + 6} ${cy - 34}`}
        fill="none" stroke="#FFD23C" strokeWidth={19} strokeLinecap="round" />
      <path d={`M940 1084 C 856 1068, 782 1018, ${springTipX + 6} ${cy + 34}`}
        fill="none" stroke="#B97E10" strokeWidth={36} strokeLinecap="round" />
      <path d={`M940 1084 C 856 1068, 782 1018, ${springTipX + 6} ${cy + 34}`}
        fill="none" stroke="#FFD23C" strokeWidth={19} strokeLinecap="round" />
      <circle cx={springTipX + 4} cy={cy - 32} r={17} fill="#FFE082" stroke={INK} strokeWidth={5} />
      <circle cx={springTipX + 4} cy={cy + 32} r={17} fill="#FFE082" stroke={INK} strokeWidth={5} />
      <SvgText x={856} y={688} size={52}>فنر تماس</SvgText>

      {/* وجه بلوک آداپتور در لبه چپ؛ شاخک مستقیم از همین وجه بیرون آمده */}
      <rect x={-30} y={cy - 190} width={128} height={380} rx={44} fill="#EDF3F9" stroke={INK} strokeWidth={11} />
      <rect x={-30} y={cy - 190} width={44} height={380} fill="#C7D5E4" />
      {/* شاخک در حال ورود: غلاف عایق نیمه پایه، نوک فلزی */}
      <rect x={92} y={cy - 40} width={150} height={80} rx={38} fill="#22344D" stroke={INK} strokeWidth={9} />
      <rect x={112} y={cy - 26} width={104} height={15} rx={7} fill="#A9C2D8" />
      <rect x={242} y={cy - 32} width={tipX - 242} height={64} rx={32} fill="#B9CBDD" stroke={INK} strokeWidth={9} />
      <rect x={268} y={cy - 20} width={Math.max(60, tipX - 336)} height={15} rx={7} fill="#FFFFFF" opacity={0.95} />
      <rect x={268} y={cy + 12} width={Math.max(60, tipX - 336)} height={11} rx={5} fill="#425A70" opacity={0.62} />
      <ellipse cx={tipX - 6} cy={cy} rx={16} ry={29} fill="#8FA9C0" stroke={INK} strokeWidth={5} />
      <ellipse cx={tipX - 11} cy={cy - 10} rx={8} ry={17} fill="#FFFFFF" />
      <SvgText x={330} y={cy + 108} size={54}>شاخک</SvgText>

      {/* گرمای موضعی و قوس بین نوک شاخک و فنر */}
      <circle cx={(tipX + springTipX) / 2} cy={cy} r={140} fill="url(#spark-heat)" opacity={arc} />
      {arc > 0 ? (
        <SparkArc x={(tipX + springTipX) / 2} y={cy} r={180 * arc} frame={frame} color="#35C4FF" branches={8} />
      ) : null}

      {/* اندازه‌گذاری فاصله ریز */}
      <g stroke={INK} strokeWidth={7} strokeLinecap="round">
        <line x1={tipX} y1={812} x2={tipX} y2={cy - 60} strokeDasharray="4 12" />
        <line x1={springTipX} y1={812} x2={springTipX} y2={cy - 60} strokeDasharray="4 12" />
        <line x1={tipX} y1={798} x2={springTipX} y2={798} />
      </g>
      <polygon points={`${tipX},798 ${tipX + 26},784 ${tipX + 26},812`} fill={INK} />
      <polygon points={`${springTipX},798 ${springTipX - 26},784 ${springTipX - 26},812`} fill={INK} />
      <SvgText x={(tipX + springTipX) / 2 - 235} y={742} size={54}>فاصله ریز</SvgText>
    </g>
  );
};

/** دوشاخه کوچک نمای نیم‌رخ: بدنه راست، دو شاخک موازی به چپ */
const MiniPlug: React.FC<{ tipX: number; tipY: number; spark: boolean; frame: number }> = ({
  tipX, tipY, spark, frame,
}) => (
  <g transform={`translate(${tipX} ${tipY})`}>
    <ellipse cx={120} cy={86} rx={110} ry={18} fill="#003D3A" opacity={0.28} />
    {[-30, 30].map((dy) => (
      <g key={dy}>
        <rect x={48} y={dy - 13} width={56} height={26} rx={13} fill="#22344D" stroke={INK} strokeWidth={5} />
        <rect x={0} y={dy - 10} width={54} height={20} rx={10} fill="#B9CBDD" stroke={INK} strokeWidth={5} />
        <rect x={6} y={dy - 6} width={36} height={6} rx={3} fill="#FFFFFF" />
      </g>
    ))}
    <rect x={104} y={-64} width={116} height={128} rx={32} fill="#93AEC6" stroke={INK} strokeWidth={7} />
    <rect x={92} y={-76} width={116} height={128} rx={32} fill="#EDF3F9" stroke={INK} strokeWidth={8} />
    <path d="M108 -60 Q108 -70 126 -70 H168" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" />
    <path d="M138 -30 L120 6 L136 6 L128 34 L158 -4 L142 -4 Z" fill="#FF4D3D" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    {spark ? <SparkArc x={2} y={0} r={82} frame={frame} color="#35C4FF" branches={6} /> : null}
  </g>
);

/**
 * موج سینوسی دقیق برق شهر: نشانگرها روی خود منحنی، نوک دوشاخه روی
 * نقطه فعال و جرقه فقط روی اوج موج.
 */
export const SineWave: React.FC<{ phase: number; highlightPeak: boolean; frame?: number }> = ({
  phase, highlightPeak, frame = 0,
}) => {
  const x0 = 110;
  const width = 860;
  const midY = 985;
  const amp = 238;
  const pts: string[] = [];
  for (let x = 0; x <= width; x += 8) {
    const y = midY - Math.sin((x / width) * Math.PI * 4) * amp;
    pts.push(`${x0 + x},${y.toFixed(1)}`);
  }
  const peakX = x0 + width * 0.125;
  const peakY = midY - amp;
  const zeroX = x0 + width * 0.25;
  const px = x0 + phase * width;
  const py = midY - Math.sin(phase * Math.PI * 4) * amp;
  return (
    <g>
      {[midY - amp, midY - amp / 2, midY + amp / 2, midY + amp].map((y) => (
        <line key={y} x1={x0 - 24} y1={y} x2={x0 + width + 24} y2={y}
          stroke="#FFFFFF" strokeWidth={4} strokeDasharray="10 14" opacity={0.55} />
      ))}
      {[0, 0.25, 0.5, 0.75, 1].map((t) => (
        <line key={t} x1={x0 + width * t} y1={midY - amp - 46} x2={x0 + width * t} y2={midY + amp + 46}
          stroke="#FFFFFF" strokeWidth={4} strokeDasharray="10 14" opacity={0.4} />
      ))}
      <line x1={x0 - 34} y1={midY} x2={x0 + width + 44} y2={midY} stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <polygon points={`${x0 + width + 62},${midY} ${x0 + width + 30},${midY - 15} ${x0 + width + 30},${midY + 15}`} fill={INK} />
      <SvgText x={x0 + width - 170} y={midY - amp - 70} size={50}>ولتاژ برق شهر</SvgText>

      <polyline points={pts.join(' ')} transform="translate(9 14)" fill="none" stroke="#003D5C" strokeWidth={24}
        strokeLinecap="round" strokeLinejoin="round" opacity={0.34} />
      <polyline points={pts.join(' ')} fill="none" stroke="#FFFFFF" strokeWidth={34}
        strokeLinecap="round" strokeLinejoin="round" opacity={0.42} />
      <polyline points={pts.join(' ')} fill="none" stroke="#35C4FF" strokeWidth={25}
        strokeLinecap="round" strokeLinejoin="round" opacity={0.38} />
      <polyline points={pts.join(' ')} fill="none" stroke="#00A8FF" strokeWidth={17}
        strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={pts.join(' ')} fill="none" stroke="#BDEBFF" strokeWidth={6}
        strokeLinecap="round" strokeLinejoin="round" />

      {/* نشانگر اوج موج، روی منحنی */}
      <line x1={peakX} y1={peakY} x2={peakX} y2={midY} stroke="#FF4D3D" strokeWidth={6} strokeDasharray="6 12" />
      <circle cx={peakX} cy={peakY} r={highlightPeak ? 34 : 23} fill="#FF4D3D" stroke="#FFFFFF" strokeWidth={10} />
      <ellipse cx={peakX - 11} cy={peakY - 13} rx={13} ry={9} fill="#FFFFFF" opacity={0.92} transform={`rotate(-24 ${peakX - 11} ${peakY - 13})`} />
      <SvgText x={peakX + 64} y={peakY - 58} size={54} fill="#FF4D3D">اوج موج</SvgText>

      {/* نشانگر نزدیک صفر، روی منحنی و محور */}
      <circle cx={zeroX} cy={midY} r={highlightPeak ? 23 : 34} fill="#00C853" stroke="#FFFFFF" strokeWidth={10} />
      <ellipse cx={zeroX - 11} cy={midY - 13} rx={13} ry={9} fill="#FFFFFF" opacity={0.92} transform={`rotate(-24 ${zeroX - 11} ${midY - 13})`} />
      <SvgText x={zeroX + 196} y={midY + 118} size={54} fill="#00873D">نزدیک صفر</SvgText>

      {/* نوک شاخک‌ها روی نقطه فعال منحنی */}
      <MiniPlug tipX={px + 14} tipY={py} spark={highlightPeak} frame={frame} />
      <circle cx={px} cy={py} r={14} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    </g>
  );
};
