import React from 'react';
import { withAlpha } from '../../../engine';
import { G9P8V2_BEATS as B } from '../storyboard';

// مؤلفه‌های بصری اقتباس‌شده از نسخه قبلی قسمت ۸: پس‌زمینه زنده، آدمک‌ها،
// کوله، تخته، کتاب و خودکار پرجزئیات. منطق «واقعیت» نسخه قبلی منتقل نشده است.
const INK = '#10233F';
const SUBJECT = '#1565C0';
const TOBE = '#E53935';
const COMP = '#B26A00';
const YELLOW = '#FFC400';
const SKY = '#00A8FF';
const PINK = '#FF4D7D';
const FONT = "'Vazirmatn',system-ui,sans-serif";
const EN = "'Andika','Vazirmatn',sans-serif";
const CX = 430;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const seg = (f: number, a: number, b: number) => clamp01((f - a) / Math.max(1, b - a));
const easeIO = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export const Svg: React.FC<{ children: React.ReactNode; zIndex?: number }> = ({ children, zIndex }) => (
  <svg
    width={1080}
    height={1920}
    viewBox="0 0 1080 1920"
    style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex }}
  >
    {children}
  </svg>
);

// پس‌زمینه استودیویی پرجزئیات و کاملاً پیوسته
export const BorrowedBg: React.FC<{ frame: number }> = ({ frame }) => {
  const stops: [number, string, string][] = [
    [0, '#00A651', '#0062CC'],
    [B.practiceIntro, '#0096C7', '#009E5C'],
    [B.thereIntro, '#00897B', '#0277BD'],
    [B.summary, '#0066D6', '#00A651'],
    [B.next, '#00B84F', '#0062CC'],
    [B.end, '#00B84F', '#0062CC'],
  ];
  let i = 0;
  while (i < stops.length - 2 && frame >= stops[i + 1][0]) i++;
  const t = easeIO(seg(frame, stops[i + 1][0] - 60, stops[i + 1][0]));
  const mix = (a: string, b: string) => {
    const pa = [1, 3, 5].map((j) => parseInt(a.slice(j, j + 2), 16));
    const pb = [1, 3, 5].map((j) => parseInt(b.slice(j, j + 2), 16));
    return `rgb(${pa.map((v, j) => Math.round(v + (pb[j] - v) * t)).join(',')})`;
  };
  const topColor = mix(stops[i][1], stops[i + 1][1]);
  const botColor = mix(stops[i][2], stops[i + 1][2]);
  const breath = Math.sin(frame * 0.045);

  return (
    <Svg>
      <defs>
        <linearGradient id="p8bg" x1="0.1" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor={topColor} />
          <stop offset="100%" stopColor={botColor} />
        </linearGradient>
        <radialGradient id="p8spot" cx="40%" cy="46%" r="54%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.24" />
          <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <pattern id="p8dots" width="44" height="44" patternUnits="userSpaceOnUse">
          <circle cx="22" cy="22" r="2.2" fill="#FFFFFF" opacity="0.14" />
        </pattern>
      </defs>

      <rect x={-90} y={-90} width={1260} height={2100} fill="url(#p8bg)" />
      <rect x={-90} y={-90} width={1260} height={2100} fill="url(#p8dots)" />
      <rect x={-90} y={-90} width={1260} height={2100} fill="url(#p8spot)" />

      {/* پرتوهای نوری مورب متحرک */}
      <g opacity={0.08} transform={`translate(${Math.sin(frame * 0.018) * 38} 0)`}>
        <polygon points="-140,-80 180,-80 -220,2000 -540,2000" fill="#FFFFFF" />
        <polygon points="360,-80 600,-80 200,2000 -40,2000" fill="#FFFFFF" />
        <polygon points="790,-80 980,-80 580,2000 390,2000" fill="#FFFFFF" />
      </g>

      {/* حلقه‌های هندسی مرکزی */}
      <circle cx={CX} cy={900} r={470 + breath * 14} fill="#FFFFFF" opacity={0.095} />
      <circle cx={CX} cy={900} r={345} fill="none" stroke="#FFFFFF" strokeWidth={8} opacity={0.18} />
      <circle
        cx={CX}
        cy={900}
        r={262}
        fill="none"
        stroke={YELLOW}
        strokeWidth={7}
        strokeDasharray="24 22"
        strokeLinecap="round"
        opacity={0.24}
        transform={`rotate(${frame * 0.24} ${CX} 900)`}
      />
      <circle
        cx={CX}
        cy={900}
        r={414}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={4}
        strokeDasharray="6 26"
        strokeLinecap="round"
        opacity={0.24}
        transform={`rotate(${-frame * 0.16} ${CX} 900)`}
      />

      {/* ذرات بوکه، ستاره‌های ریز و بهعلاوه‌های روان */}
      {Array.from({ length: 18 }).map((_, j) => {
        const seed = j * 1.73 + 0.4;
        const bx = 52 + ((j * 163) % 930) + Math.sin(frame * 0.019 + seed) * 20;
        const by = 160 + ((j * 227) % 1500) + Math.cos(frame * 0.022 + seed * 1.3) * 24;
        const r = 8 + (j % 4) * 3.5 + Math.sin(frame * 0.048 + seed * 2) * 2.5;
        const op = 0.09 + 0.08 * Math.sin(frame * 0.04 + seed);
        if (j % 6 === 0) {
          return (
            <g key={j} transform={`translate(${bx} ${by}) rotate(${frame * 0.4 + j * 30})`} opacity={op * 1.7}>
              <path d="M-10 0 H10 M0 -10 V10" stroke="#FFFFFF" strokeWidth={4.5} strokeLinecap="round" />
            </g>
          );
        }
        if (j % 6 === 3) {
          return (
            <g key={j} transform={`translate(${bx} ${by}) rotate(${-frame * 0.35 + j * 22})`} opacity={op * 1.5}>
              <polygon points="0,-10 3,-3 10,0 3,3 0,10 -3,3 -10,0 -3,-3" fill={YELLOW} />
            </g>
          );
        }
        return <circle key={j} cx={bx} cy={by} r={r} fill={j % 4 === 0 ? YELLOW : '#FFFFFF'} opacity={op} />;
      })}
    </Svg>
  );
};

// کاراکترهای باجزئیات: دانش‌آموز و معلم با لباس متمایز، عینک، چوب اشاره، دست‌ها، موی لایه‌دار و چشمک نرم
const Person: React.FC<{
  x: number;
  y: number;
  girl?: boolean;
  role?: 'student' | 'teacher';
  shirtColor?: string;
  hairColor?: string;
  skinColor?: string;
  skinShade?: string;
  glasses?: boolean;
  pointer?: boolean;
  holdingBook?: boolean;
  wave?: boolean;
  scale?: number;
  bob?: number;
  frame?: number;
  seed?: number;
}> = ({
  x,
  y,
  girl = false,
  role = 'student',
  shirtColor,
  hairColor = '#242938',
  skinColor = '#FFD9B3',
  skinShade = '#F2BC8D',
  glasses = false,
  pointer = false,
  holdingBook = false,
  wave = false,
  scale = 1,
  bob = 0,
  frame = 0,
  seed = 0,
}) => {
  const isTeacher = role === 'teacher';
  const mainShirt = shirtColor ?? (isTeacher ? (girl ? '#6D28D9' : '#1E40AF') : girl ? PINK : SKY);
  const blinkPhase = (frame + seed * 37) % 108;
  const blinking = blinkPhase >= 100 && blinkPhase <= 105;
  const breath = 1 + Math.sin(frame * 0.09 + seed * 1.3) * 0.014;
  const gesture = Math.sin(frame * 0.14 + seed * 0.9) * 5;
  const waveAngle = -28 + Math.sin(frame * 0.22 + seed) * 14;

  return (
    <g transform={`translate(${x} ${y + bob}) scale(${scale})`}>
      {/* سایه روی زمین */}
      <ellipse cx={0} cy={98} rx={38} ry={8.5} fill={INK} opacity={0.18} />

      {/* موی پشت (دختر دانش‌آموز یا معلم خانم با گوجه مرتب) */}
      {girl && !isTeacher && (
        <path
          d="M-43 6 Q-55 76 -30 94 L30 94 Q55 76 43 6 Q34 -44 0 -46 Q-34 -44 -43 6Z"
          fill={hairColor}
          stroke={INK}
          strokeWidth={5}
          strokeLinejoin="round"
        />
      )}
      {girl && isTeacher && (
        <>
          <circle cx={0} cy={-44} r={17} fill={hairColor} stroke={INK} strokeWidth={5} />
          <path d="M-8 -48 Q0 -54 8 -48" fill="none" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" opacity={0.35} />
          <path
            d="M-40 4 Q-46 58 -26 78 L26 78 Q46 58 40 4 Q34 -40 0 -42 Q-34 -40 -40 4Z"
            fill={hairColor}
            stroke={INK}
            strokeWidth={5}
            strokeLinejoin="round"
          />
        </>
      )}

      {/* بازوی چپ */}
      {wave ? (
        <g transform={`translate(-31 46) rotate(${waveAngle})`}>
          <path
            d="M0 0 Q-16 -14 -20 -36"
            fill="none"
            stroke={INK}
            strokeWidth={22}
            strokeLinecap="round"
          />
          <path
            d="M0 0 Q-16 -14 -20 -36"
            fill="none"
            stroke={mainShirt}
            strokeWidth={13}
            strokeLinecap="round"
          />
          <circle cx={-21} cy={-40} r={8.5} fill={skinColor} stroke={INK} strokeWidth={4} />
        </g>
      ) : (
        <g>
          <path d="M-28 45 Q-40 62 -35 80" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
          <path d="M-28 45 Q-40 62 -35 80" fill="none" stroke={mainShirt} strokeWidth={10} strokeLinecap="round" />
          <circle cx={-35} cy={83} r={7.5} fill={skinColor} stroke={INK} strokeWidth={3.8} />
        </g>
      )}

      {/* بازوی راست (یا دست اشاره‌گر معلم با چوب اشاره) */}
      {pointer ? (
        <g transform={`translate(28 48) rotate(${-18 + gesture * 0.8})`}>
          {/* چوب اشاره به سمت تخته */}
          <line x1={22} y1={-4} x2={68} y2={-30} stroke="#8D5A2B" strokeWidth={5.5} strokeLinecap="round" />
          <line x1={22} y1={-4} x2={68} y2={-30} stroke="#D9A76C" strokeWidth={2} strokeLinecap="round" />
          <circle cx={68} cy={-30} r={4} fill={YELLOW} stroke={INK} strokeWidth={2} />
          <path d="M0 0 Q14 -2 24 -4" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
          <path d="M0 0 Q14 -2 24 -4" fill="none" stroke={mainShirt} strokeWidth={10} strokeLinecap="round" />
          <circle cx={26} cy={-4} r={7.8} fill={skinColor} stroke={INK} strokeWidth={3.8} />
        </g>
      ) : (
        <g>
          <path d="M28 45 Q40 62 35 80" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
          <path d="M28 45 Q40 62 35 80" fill="none" stroke={mainShirt} strokeWidth={10} strokeLinecap="round" />
          <circle cx={35} cy={83} r={7.5} fill={skinColor} stroke={INK} strokeWidth={3.8} />
        </g>
      )}

      {/* تنه با تنفس بسیار ملایم */}
      <g transform={`translate(0 92) scale(1 ${breath}) translate(0 -92)`}>
        <path
          d="M-36 94 L-28 38 Q0 24 28 38 L36 94 Q0 106 -36 94Z"
          fill={mainShirt}
          stroke={INK}
          strokeWidth={5.5}
          strokeLinejoin="round"
        />
        {/* هایلایت نرم روی شانه */}
        <path d="M-23 50 L-27 83" fill="none" stroke="#FFFFFF" strokeWidth={4.5} strokeLinecap="round" opacity={0.28} />

        {isTeacher ? (
          <>
            {/* یقه پیراهن سفید زیر کت معلم */}
            <path d="M-15 32 L0 64 L15 32 Q0 26 -15 32Z" fill="#FFFFFF" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
            {/* برگردان کت */}
            <path d="M-16 33 L-21 56 L-6 66 L0 64Z" fill={withAlpha('#FFFFFF', 0.16)} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            <path d="M16 33 L21 56 L6 66 L0 64Z" fill={withAlpha('#FFFFFF', 0.16)} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            {girl ? (
              /* گردنبند / شال ظریف معلم خانم */
              <path d="M-11 36 Q0 49 11 36" fill="none" stroke={YELLOW} strokeWidth={5} strokeLinecap="round" />
            ) : (
              /* کراوات معلم آقا */
              <path d="M-4 38 H4 L6 64 L0 74 L-6 64Z" fill={TOBE} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            )}
            {/* جیب سینه و دستمال */}
            <rect x={11} y={66} width={14} height={9} rx={2} fill="#FFFFFF" opacity={0.8} stroke={INK} strokeWidth={2.2} />
          </>
        ) : (
          <>
            {/* یقه و جزئیات لباس دانش‌آموزی */}
            <path d="M-14 33 Q0 46 14 33" fill="none" stroke="#FFFFFF" strokeWidth={5.5} strokeLinecap="round" opacity={0.95} />
            <path d="M-14 33 Q0 46 14 33" fill="none" stroke={INK} strokeWidth={2.2} strokeLinecap="round" opacity={0.35} />
            {/* نوارهای اسپرت یونیفرم یا دکمه‌ها */}
            {girl ? (
              <>
                <circle cx={0} cy={58} r={3.5} fill="#FFFFFF" stroke={INK} strokeWidth={1.6} />
                <circle cx={0} cy={74} r={3.5} fill="#FFFFFF" stroke={INK} strokeWidth={1.6} />
              </>
            ) : (
              <>
                <path d="M-24 62 Q0 70 24 62" fill="none" stroke="#FFFFFF" strokeWidth={4.5} opacity={0.65} />
                <rect x={-16} y={72} width={32} height={14} rx={6} fill="#FFFFFF" opacity={0.22} />
              </>
            )}
          </>
        )}
      </g>

      {/* کتاب کوچک در بغل دانش‌آموز بدون هم‌پوشانی با دست راست */}
      {holdingBook && (
        <g transform="translate(0 74) rotate(-8) scale(0.9)">
          <rect x={-18} y={-13} width={36} height={26} rx={4} fill={YELLOW} stroke={INK} strokeWidth={4} />
          <rect x={-13} y={-9} width={26} height={18} rx={2} fill="#FFFDF5" />
          <line x1={-8} y1={-3} x2={8} y2={-3} stroke={SKY} strokeWidth={2.8} strokeLinecap="round" />
          <line x1={-8} y1={3} x2={5} y2={3} stroke={COMP} strokeWidth={2.8} strokeLinecap="round" opacity={0.7} />
        </g>
      )}

      {/* گردن و سایه زیر چانه */}
      <rect x={-10} y={22} width={20} height={20} rx={7} fill={skinShade} stroke={INK} strokeWidth={4} />

      {/* گوش‌ها با جزئیات داخلی */}
      <circle cx={-35} cy={8} r={8.5} fill={skinColor} stroke={INK} strokeWidth={4} />
      <circle cx={-34} cy={8} r={3.5} fill={skinShade} />
      <circle cx={35} cy={8} r={8.5} fill={skinColor} stroke={INK} strokeWidth={4} />
      <circle cx={34} cy={8} r={3.5} fill={skinShade} />

      {/* سر */}
      <circle r={36.5} fill={skinColor} stroke={INK} strokeWidth={5.5} />
      {/* گرمای ملایم گونه‌ها */}
      <ellipse cx={-20} cy={14} rx={7.5} ry={4.2} fill={PINK} opacity={0.36} />
      <ellipse cx={20} cy={14} rx={7.5} ry={4.2} fill={PINK} opacity={0.36} />

      {/* موهای جلو با چتری و برق طبیعی */}
      <path
        d={
          girl
            ? isTeacher
              ? 'M-37 0 A37 37 0 0 1 37 0 Q18 -24 -4 -14 Q-20 -20 -37 0Z'
              : 'M-37 2 A37 37 0 0 1 37 2 Q18 -18 0 -14 Q-18 -18 -37 2Z'
            : isTeacher
              ? 'M-37 -5 A37 37 0 0 1 37 -5 Q14 -24 -10 -16 Q-24 -22 -37 -5Z'
              : 'M-37 -6 A37 37 0 0 1 37 -6 Q18 -28 0 -22 Q-14 -30 -37 -6Z'
        }
        fill={hairColor}
      />
      <path d="M-19 -22 Q-2 -31 16 -22" fill="none" stroke="#FFFFFF" strokeWidth={3.5} strokeLinecap="round" opacity={0.35} />
      {/* تل/گیره سر رنگی برای دانش‌آموز دختر */}
      {girl && !isTeacher && (
        <g transform="translate(22 -14) rotate(22)">
          <rect x={-9} y={-4.5} width={18} height={9} rx={4.5} fill={YELLOW} stroke={INK} strokeWidth={2.8} />
          <circle cx={0} cy={0} r={2} fill={TOBE} />
        </g>
      )}

      {/* ابروهای مهربان */}
      <path d="M-21 -5 Q-13 -10 -6 -6" fill="none" stroke={hairColor} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M6 -6 Q13 -10 21 -5" fill="none" stroke={hairColor} strokeWidth={3.2} strokeLinecap="round" />

      {/* چشم‌ها + چشمک منحنی */}
      {blinking ? (
        <>
          <path d="M-19 7 Q-13 11 -7 7" fill="none" stroke={INK} strokeWidth={3.8} strokeLinecap="round" />
          <path d="M7 7 Q13 11 19 7" fill="none" stroke={INK} strokeWidth={3.8} strokeLinecap="round" />
        </>
      ) : (
        <>
          <ellipse cx={-13} cy={6.5} rx={4.6} ry={5.2} fill={INK} />
          <ellipse cx={13} cy={6.5} rx={4.6} ry={5.2} fill={INK} />
          <circle cx={-11.2} cy={4.6} r={1.85} fill="#FFFFFF" />
          <circle cx={14.8} cy={4.6} r={1.85} fill="#FFFFFF" />
          <circle cx={-14.2} cy={8.6} r={0.9} fill="#FFFFFF" opacity={0.7} />
          <circle cx={11.8} cy={8.6} r={0.9} fill="#FFFFFF" opacity={0.7} />
        </>
      )}

      {/* عینک گرد معلم با برق شیشه */}
      {glasses && (
        <g>
          <circle cx={-13} cy={6.5} r={11.5} fill={withAlpha('#E0F7FA', 0.22)} stroke={INK} strokeWidth={3.4} />
          <circle cx={13} cy={6.5} r={11.5} fill={withAlpha('#E0F7FA', 0.22)} stroke={INK} strokeWidth={3.4} />
          <path d="M-1.5 6.5 H1.5" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
          <path d="M-24.5 5.5 L-34 3" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
          <path d="M24.5 5.5 L34 3" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
          <path d="M-18 1 Q-15 -2 -10 -1" fill="none" stroke="#FFFFFF" strokeWidth={2.2} strokeLinecap="round" opacity={0.85} />
          <path d="M8 1 Q11 -2 16 -1" fill="none" stroke="#FFFFFF" strokeWidth={2.2} strokeLinecap="round" opacity={0.85} />
        </g>
      )}

      {/* بینی خیلی ظریف */}
      <path d="M-1.5 13 Q0 15.2 2 13" fill="none" stroke={skinShade} strokeWidth={2.4} strokeLinecap="round" />

      {/* لبخند صمیمی */}
      <path d="M-10.5 20.5 Q0 29.5 10.5 20.5" fill="none" stroke={INK} strokeWidth={4.4} strokeLinecap="round" />
    </g>
  );
};

// کوله‌پشتی دانش‌آموزی پرجزئیات با بند، دو جیب کناری، دوخت، زیپ فلزی و آویز ستاره‌ای
const Backpack: React.FC<{ x: number; y: number; scale?: number; frame?: number; color?: string }> = ({
  x,
  y,
  scale = 1,
  frame = 0,
  color = YELLOW,
}) => {
  const charmSwing = Math.sin(frame * 0.14) * 7;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx={0} cy={38} rx={36} ry={8} fill={INK} opacity={0.18} />
      {/* دسته بالایی */}
      <path d="M-15 -25 Q0 -48 15 -25" fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" />
      <path d="M-15 -25 Q0 -48 15 -25" fill="none" stroke="#D97706" strokeWidth={5.5} strokeLinecap="round" />
      {/* جیب‌های کناری */}
      <rect x={-37} y={2} width={12} height={26} rx={6} fill="#F59E0B" stroke={INK} strokeWidth={4.5} />
      <rect x={25} y={2} width={12} height={26} rx={6} fill="#F59E0B" stroke={INK} strokeWidth={4.5} />
      <path d="M-34 10 H-27 M28 10 H35" stroke={INK} strokeWidth={2.4} strokeLinecap="round" opacity={0.45} />
      {/* بدنه اصلی گنبدی */}
      <path
        d="M-30 20 V-8 Q-30 -28 0 -28 Q30 -28 30 -8 V20 Q30 34 18 34 H-18 Q-30 34 -30 20Z"
        fill={color}
        stroke={INK}
        strokeWidth={5.8}
        strokeLinejoin="round"
      />
      {/* درب بالایی با سایه و درخشش */}
      <path
        d="M-29 -6 Q-29 -26 0 -26 Q29 -26 29 -6 Q12 4 -12 4 Q-22 2 -29 -6Z"
        fill="#FFE680"
        opacity={0.78}
      />
      <path d="M-18 -17 Q-4 -23 12 -18" fill="none" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" opacity={0.68} />
      {/* نوارهای سگک جلو */}
      <rect x={-16} y={-8} width={6} height={15} rx={3} fill="#D97706" stroke={INK} strokeWidth={2.4} />
      <rect x={10} y={-8} width={6} height={15} rx={3} fill="#D97706" stroke={INK} strokeWidth={2.4} />
      {/* جیب جلو با زیپ و دوخت */}
      <rect x={-21} y={6} width={42} height={22} rx={9} fill="#FFFDF5" stroke={INK} strokeWidth={4.8} />
      <line x1={-15} y1={13} x2={15} y2={13} stroke={INK} strokeWidth={3} strokeDasharray="3.5 3.5" strokeLinecap="round" opacity={0.4} />
      {/* آویز ستاره‌ای متحرک روی زیپ */}
      <g transform={`translate(14 13) rotate(${charmSwing})`}>
        <line x1={0} y1={0} x2={0} y2={10} stroke={INK} strokeWidth={2.4} />
        <circle cx={0} cy={12} r={5.5} fill={PINK} stroke={INK} strokeWidth={2.4} />
        <circle cx={-1.5} cy={10.5} r={1.6} fill="#FFFFFF" opacity={0.85} />
      </g>
    </g>
  );
};

// تخته سبز کلاس با قاب چوبی فارسی‌بر، نقاشی‌های گچی، پاک‌کن نمدی و گچ رنگی
const Board: React.FC<{ x: number; y: number; scale?: number; frame?: number }> = ({
  x,
  y,
  scale = 1,
  frame = 0,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse cx={0} cy={50} rx={68} ry={8.5} fill={INK} opacity={0.18} />
    {/* قاب چوبی */}
    <rect x={-64} y={-46} width={128} height={86} rx={10} fill="#9C6434" stroke={INK} strokeWidth={5} />
    <rect x={-56} y={-38} width={112} height={70} rx={5} fill="#18603C" stroke="#6E411C" strokeWidth={3.5} />
    {/* درزهای مورب قاب چوبی */}
    <path d="M-62 -44 L-55 -37 M62 -44 L55 -37 M-62 38 L-55 31 M62 38 L55 31" stroke="#6E411C" strokeWidth={2.4} opacity={0.65} />
    {/* بازتاب مورب شیشه‌ای ملایم */}
    <path d="M-54 -36 L-12 -36 L-54 6Z" fill="#FFFFFF" opacity={0.09} />
    <path d="M-38 -36 L-26 -36 L-54 -8 L-54 -20Z" fill="#FFFFFF" opacity={0.06} />
    {/* نوشته‌ها و نمادهای گچی */}
    <text x={-44} y={-14} fontFamily={EN} fontSize={18} fontWeight={700} fill="#FFFFFF" opacity={0.94}>
      ABC
    </text>
    <path d="M8 -20 H40" stroke="#FFE066" strokeWidth={4.5} strokeLinecap="round" opacity={0.9} />
    <path d="M-44 2 H14" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.86} />
    <path d="M-44 17 Q-26 11 -8 17 T26 17" fill="none" stroke="#93C5FD" strokeWidth={4} strokeLinecap="round" opacity={0.85} />
    {/* ستاره طلایی چشمک‌زن روی تخته */}
    <g transform={`translate(37 3) scale(${0.72 + Math.sin(frame * 0.14) * 0.08})`}>
      <polygon
        points="0,-13 3.5,-4 13,-4 5.5,2 8.2,11 0,5.5 -8.2,11 -5.5,2 -13,-4 -3.5,-4"
        fill="#FFE066"
        opacity={0.92}
      />
    </g>
    {/* طاقچه چوبی پایین + تخته پاک‌کن + دو تکه گچ */}
    <rect x={-60} y={32} width={120} height={11} rx={4.5} fill="#7B4820" stroke={INK} strokeWidth={3} />
    <g transform="translate(18 22)">
      <rect x={0} y={0} width={28} height={11} rx={3} fill="#374151" stroke={INK} strokeWidth={2.4} />
      <rect x={0} y={-5} width={28} height={7} rx={2.5} fill="#FF9EBB" stroke={INK} strokeWidth={2.4} />
    </g>
    <rect x={-14} y={26} width={16} height={6} rx={3} fill="#FFFFFF" stroke={INK} strokeWidth={1.6} />
    <rect x={-34} y={27} width={13} height={5} rx={2.5} fill="#FFE066" stroke={INK} strokeWidth={1.6} />
  </g>
);

// کتاب باز سه‌بعدی با لبه برگه‌های لایه‌دار، جلدهای متنوع و روبان بوکمارک مواج
const BookIcon: React.FC<{ x: number; y: number; scale?: number; frame?: number; coverColor?: string }> = ({
  x,
  y,
  scale = 1,
  frame = 0,
  coverColor = SKY,
}) => {
  const ribbonSway = Math.sin(frame * 0.13) * 3.2;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx={0} cy={58} rx={62} ry={9.5} fill={INK} opacity={0.18} />
      {/* جلد گالینگور زیر */}
      <path
        d="M-66 -44 Q-33 -60 0 -43 Q33 -60 66 -44 V53 Q33 37 0 54 Q-33 37 -66 53Z"
        fill={coverColor}
        stroke={INK}
        strokeWidth={6.5}
        strokeLinejoin="round"
      />
      {/* لبه ضخیم برگه‌های زیرین */}
      <path
        d="M-59 -41 Q-30 -55 0 -39 Q30 -55 59 -41 V46 Q30 32 0 47 Q-30 32 -59 46Z"
        fill="#FDE8C8"
        stroke={INK}
        strokeWidth={3.8}
        strokeLinejoin="round"
      />
      {/* برگه‌های اصلی سفید */}
      <path
        d="M-56 -44 Q-28 -58 0 -41 Q28 -58 56 -44 V41 Q28 26 0 43 Q-28 26 -56 41Z"
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth={4.2}
        strokeLinejoin="round"
      />
      {/* سایه وسط کتاب */}
      <path d="M-8 -41 Q0 -37 8 -41 V42 Q0 46 -8 42Z" fill={INK} opacity={0.08} />
      <line x1={0} y1={-41} x2={0} y2={43} stroke={INK} strokeWidth={4.2} />
      {/* محتوای صفحه چپ: تصویر کوچک و خطوط متن */}
      <rect x={-44} y={-28} width={31} height={18} rx={4} fill={withAlpha(coverColor, 0.28)} stroke={coverColor} strokeWidth={2.5} />
      <circle cx={-34} cy={-19} r={4.2} fill={YELLOW} />
      <path d="M-43 2 q14 -6 29 0 M-43 16 q14 -6 29 0" stroke={coverColor} strokeWidth={4.8} strokeLinecap="round" fill="none" opacity={0.78} />
      {/* محتوای صفحه راست: خطوط پاراگراف */}
      <path
        d="M14 -24 q14 -6 29 0 M14 -8 q14 -6 29 0 M14 8 q14 -6 29 0 M14 22 q10 -4 20 0"
        stroke={INK}
        strokeWidth={4.2}
        strokeLinecap="round"
        fill="none"
        opacity={0.25 + Math.sin(frame * 0.08) * 0.05}
      />
      {/* روبان بوکمارک قرمز مواج */}
      <path
        d={`M18 -46 V${10} L${24 + ribbonSway * 0.5} ${2} L${30 + ribbonSway * 0.4} ${10} V-49Z`}
        fill={TOBE}
        stroke={INK}
        strokeWidth={2.6}
        strokeLinejoin="round"
      />
    </g>
  );
};

// خودکار واقعی براق (هماهنگ با واژه انگلیسی pen) با گیره فلزی، گریپ شیاردار و نوک ساچمه‌ای
const PenIcon: React.FC<{
  x: number;
  y: number;
  scale?: number;
  angle?: number;
  bodyColor?: string;
  frame?: number;
}> = ({ x, y, scale = 1, angle = 34, bodyColor = '#1565C0', frame = 0 }) => {
  const glintY = -44 + ((Math.sin(frame * 0.09) + 1) / 2) * 38;
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
      {/* سایه ملایم کنار خودکار */}
      <rect x={-10} y={-64} width={28} height={116} rx={12} fill={INK} opacity={0.14} />
      {/* دکمه فشاری بالا */}
      <rect x={-8.5} y={-76} width={17} height={18} rx={6} fill="#CFD8DC" stroke={INK} strokeWidth={4.8} />
      {/* بدنه اصلی خودکار */}
      <rect x={-14} y={-60} width={28} height={74} rx={10} fill={bodyColor} stroke={INK} strokeWidth={5.5} />
      {/* هایلایت براق طولی */}
      <rect x={-8.5} y={-52} width={6.5} height={54} rx={3.2} fill="#FFFFFF" opacity={0.42} />
      <circle cx={-5.2} cy={glintY} r={3.2} fill="#FFFFFF" opacity={0.78} />
      {/* حلقه میانی کرومی */}
      <rect x={-14.5} y={-10} width={29} height={9} rx={2.5} fill="#E2E8F0" stroke={INK} strokeWidth={3.6} />
      {/* گریپ لاستیکی شیاردار */}
      <rect x={-13} y={-1} width={26} height={26} rx={5} fill="#1E293B" stroke={INK} strokeWidth={4.5} />
      <line x1={-10} y1={6} x2={10} y2={6} stroke="#94A3B8" strokeWidth={2.5} strokeLinecap="round" />
      <line x1={-10} y1={13} x2={10} y2={13} stroke="#94A3B8" strokeWidth={2.5} strokeLinecap="round" />
      <line x1={-10} y1={20} x2={10} y2={20} stroke="#94A3B8" strokeWidth={2.5} strokeLinecap="round" />
      {/* گیره فلزی جیبی با دورخط تیره بیرونی درست */}
      <path
        d="M12 -52 H21 Q25 -52 25 -46 V-12 Q25 -8 21 -8 H17"
        fill="none"
        stroke={INK}
        strokeWidth={10.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 -52 H21 Q25 -52 25 -46 V-12 Q25 -8 21 -8 H17"
        fill="none"
        stroke="#E2E8F0"
        strokeWidth={4.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* مخروط کرومی و نوک ساچمه‌ای */}
      <path d="M-12.5 25 L0 60 L12.5 25Z" fill="#E2E8F0" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-4.5 47 L0 62 L4.5 47Z" fill={bodyColor} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <circle cx={0} cy={62.5} r={2.8} fill={INK} />
    </g>
  );
};

// آیکون‌های متناسب‌شده داخل پنل مقایسه + برچسب تفکیک we/they و مفرد/جمع در there
export const BorrowedSignIcon: React.FC<{
  kind: string;
  x: number;
  y: number;
  frame: number;
  groupTag?: 'we' | 'they';
  thereTag?: 'مفرد' | 'جمع';
}> = ({ kind, x, y, frame, groupTag, thereTag }) => {
  const bob = Math.sin(frame * 0.1) * 2.2;
  const renderThereTag = () =>
    thereTag ? (
      <g transform={`translate(${x + 100} ${y - 46})`}>
        <rect x={-36} y={-15} width={72} height={28} rx={14} fill={thereTag === 'جمع' ? YELLOW : '#FFFFFF'} stroke={INK} strokeWidth={3.5} />
        <text x={0} y={6} textAnchor="middle" fontFamily={FONT} fontSize={19} fontWeight={900} fill={INK}>
          {thereTag}
        </text>
      </g>
    ) : null;

  switch (kind) {
    case 'girlStudent':
      return (
        <>
          <Backpack x={x + 60} y={y + 26} scale={0.86} frame={frame} color={YELLOW} />
          <Person
            x={x - 26}
            y={y - 16}
            girl
            shirtColor={PINK}
            hairColor="#2B1E1A"
            holdingBook
            wave
            scale={0.78}
            bob={bob}
            frame={frame}
            seed={1}
          />
        </>
      );
    case 'boyStudent':
    case 'student':
      return (
        <>
          <Backpack x={x + 60} y={y + 26} scale={0.86} frame={frame} color="#FBBF24" />
          <Person
            x={x - 26}
            y={y - 16}
            shirtColor={SKY}
            hairColor="#242938"
            holdingBook
            scale={0.78}
            bob={bob}
            frame={frame}
            seed={2}
          />
        </>
      );
    case 'groupStudents':
    case 'students': {
      const spread = groupTag === 'they' ? 76 : 56;
      return (
        <>
          {groupTag === 'we' && (
            <ellipse
              cx={x - 10}
              cy={y + 4}
              rx={106}
              ry={58}
              fill={YELLOW}
              opacity={0.24}
              stroke={COMP}
              strokeWidth={3.5}
              strokeDasharray="8 6"
            />
          )}
          <Person
            x={x - spread - 6}
            y={y - 2}
            shirtColor="#0EA5E9"
            hairColor="#2C1D16"
            skinColor="#F4C7A1"
            skinShade="#E0AC82"
            scale={0.62}
            bob={bob * 0.8}
            frame={frame}
            seed={3}
          />
          <Person
            x={x + spread - 12}
            y={y - 2}
            girl
            shirtColor="#EC4899"
            hairColor="#1F2937"
            scale={0.62}
            bob={-bob * 0.8}
            frame={frame}
            seed={4}
          />
          <Person
            x={x - 9}
            y={y - 22}
            shirtColor="#10B981"
            hairColor="#3B2314"
            holdingBook
            scale={0.66}
            bob={bob}
            frame={frame}
            seed={5}
          />
          <Backpack x={x + 98} y={y + 34} scale={0.66} frame={frame} color={YELLOW} />
          {groupTag && (
            <g transform={`translate(${x - 96} ${y - 44})`}>
              <rect x={-32} y={-16} width={64} height={30} rx={15} fill={groupTag === 'we' ? YELLOW : '#FFFFFF'} stroke={INK} strokeWidth={4} />
              <text x={0} y={7} textAnchor="middle" fontFamily={FONT} fontSize={21} fontWeight={900} fill={INK}>
                {groupTag === 'we' ? 'ما' : 'آن‌ها'}
              </text>
            </g>
          )}
        </>
      );
    }
    case 'book':
      return (
        <>
          <BookIcon x={x} y={y + 6} scale={0.94} frame={frame} coverColor={SKY} />
          {renderThereTag()}
        </>
      );
    case 'pen':
      return (
        <>
          <PenIcon x={x} y={y + 4} scale={0.98} angle={34} bodyColor={SUBJECT} frame={frame} />
          {renderThereTag()}
        </>
      );
    case 'books':
      return (
        <>
          <BookIcon x={x - 58} y={y + 12} scale={0.7} frame={frame} coverColor="#FF7A45" />
          <BookIcon x={x + 58} y={y + 12} scale={0.7} frame={frame + 12} coverColor="#10B981" />
          <BookIcon x={x} y={y - 12} scale={0.78} frame={frame + 24} coverColor={SKY} />
          {renderThereTag()}
        </>
      );
    case 'pens':
      return (
        <>
          <PenIcon x={x - 62} y={y + 10} scale={0.8} angle={22} bodyColor={PINK} frame={frame} />
          <PenIcon x={x} y={y} scale={0.88} angle={34} bodyColor={SUBJECT} frame={frame + 15} />
          <PenIcon x={x + 62} y={y + 18} scale={0.76} angle={38} bodyColor="#00A896" frame={frame + 30} />
          {renderThereTag()}
        </>
      );
    case 'teacher':
      return (
        <>
          <Board x={x + 42} y={y - 6} scale={0.82} frame={frame} />
          <Person
            x={x - 64}
            y={y - 6}
            girl
            role="teacher"
            shirtColor="#6D28D9"
            hairColor="#2B1E1A"
            glasses
            pointer
            scale={0.72}
            bob={bob}
            frame={frame}
            seed={6}
          />
        </>
      );
    case 'teachers':
      return (
        <>
          <Board x={x + 56} y={y - 10} scale={0.76} frame={frame} />
          <Person
            x={x - 82}
            y={y + 2}
            role="teacher"
            shirtColor="#1E40AF"
            hairColor="#242938"
            skinColor="#F4C7A1"
            skinShade="#E0AC82"
            glasses
            scale={0.6}
            bob={bob * 0.8}
            frame={frame}
            seed={7}
          />
          <Person
            x={x - 20}
            y={y - 16}
            girl
            role="teacher"
            shirtColor="#6D28D9"
            hairColor="#2B1E1A"
            glasses
            pointer
            scale={0.66}
            bob={-bob * 0.8}
            frame={frame}
            seed={8}
          />
        </>
      );
    default:
      return null;
  }
};

