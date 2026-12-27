import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { CameraImpact, CameraKeyframe, CameraRig, MascotCharacter, rangeMap, withAlpha } from '../../../engine';
import { G9P8_BEATS as B } from '../storyboard';

/* منطق فضایی ثابت قسمت ۸ (نسخه کارگردانی‌شده با دوربین، ترنزیشن و نقطه‌گذاری معیار):
   سؤال بالای قاب می‌ماند؛ بالای آن کارت مقایسه «واقعیت ↔ سؤال» با کلیپ کامل و
   آیکون‌های پرجزئیات (چشمک‌زدن قطعی، تخته با تخته پاک‌کن، کتاب با بوکمارک، خودکار براق)
   دلیل Yes/No را بدون تیک/ضربدر/رنگ درستی نشان می‌دهد.
   هنگام کپی شدن ضمیر و فعل به جواب کوتاه، نسخه اصلی خیلی کمرنگ (۰٫۲۲) در سؤال می‌ماند
   تا بدون ایجاد گیجی، رابطه سؤال و جواب واضح باشد.
   در مکث جواب‌دادن، هر دو ردیف خنثی و هم‌وزن‌اند و فقط «نوبت تو» با نوار آرام دیده می‌شود.
   پس از نشستن توکن‌ها، کاما بعد از Yes/No و نقطه پایان فعل با هم‌ترازی دقیق عرض فونت
   Andika پاپ می‌کنند و دست‌یابی NotTok به VerbTok صفر پیکسل پرش دارد.
   کل صحنه داخل CameraRig پویا (با سقف زوم امن) و زیرنویس بیرون دوربین ثابت است. */

const INK = '#10233F';
const SUBJECT = '#1565C0';
const TOBE = '#E53935';
const NOT = '#7B1FA2';
const COMP = '#B26A00';
const YES = '#007F73';
const NO = '#8E24AA';
const YELLOW = '#FFC400';
const GREEN = '#00A651';
const SKY = '#00A8FF';
const PINK = '#FF4D7D';

const FONT = "'Vazirmatn',system-ui,sans-serif";
const EN = "'Andika','Vazirmatn',sans-serif";

// محور عمودی واحد (هماهنگ با زیرنویس ثابت خارج از دوربین)
const CX = 430;
const SIGN_Y = 420;
const SIGN_H = 176;
const QY = 646;
const Q_H = 138;
const ROW1 = 936;
const ROW2 = 1210;
const ROW_H = 156;

// عرض بهینه خانه‌ها با جایگیری راحت کاما و نقطه در Andika-Bold
const SLOT_X = [234, 434, 659] as const;
const SLOT_W = [160, 192, 232] as const;

const SWAP_Y = 786;
const LANE_P2 = 1060;
const LANE_V2 = 1088;

// عرض واقعی گلیف‌های Andika-Bold برای تحویل بی‌نقص NotTok -> VerbTok و جایگیری دقیق کاما/نقطه
const BASE_WIDTH_60: Record<string, number> = { is: 49.1, are: 98.4 };
const NT_WIDTH_60 = 80.7;
const NOT_O_WIDTH_60 = 33.98;
const NOT_AP_WIDTH_60 = 18.31;
const COMMA_WIDTH_64 = 20.8;
const PERIOD_WIDTH_60 = 20.8;
const PERIOD_WIDTH_74 = 25.7;

// عرض واقعی حروف در Andika-Bold @74px برای چیدمان دقیق سؤال و هاله اندازه واقعی دور کلمات کوتاه مثل it
const CHAR_WIDTH_74: Record<string, number> = {
  I: 37.8, S: 44.9, A: 53.7,
  a: 45.4, b: 43.9, c: 36.9, d: 45.7, e: 40.1, h: 44.6, i: 23.1,
  k: 41.1, n: 45.0, o: 41.9, p: 44.6, r: 36.0, s: 37.4, t: 32.0,
  u: 45.0, w: 56.7, y: 39.7, '?': 39.4, '.': 25.7,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const seg = (f: number, a: number, b: number) => clamp01(rangeMap(f, a, b, 0, 1));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const easeIO = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeSine = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * t);
const easeOutBack = (t: number) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
const popSpring = (f: number, at: number, dur = 16) => {
  if (f < at) return 0;
  return 0.78 + 0.22 * easeOutBack(seg(f, at, at + dur));
};
const pop = (f: number, at: number, dur = 14) => 0.9 + 0.1 * easeOutBack(seg(f, at, at + dur));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const path = (pts: [number, number][], t: number): [number, number] => {
  const lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const total = lens.reduce((a, b) => a + b, 0) || 1;
  let d = clamp01(t) * total;
  for (let i = 0; i < lens.length; i++) {
    if (d <= lens[i] || i === lens.length - 1) {
      const u = lens[i] ? d / lens[i] : 0;
      return [lerp(pts[i][0], pts[i + 1][0], u), lerp(pts[i][1], pts[i + 1][1], u)];
    }
    d -= lens[i];
  }
  return pts[pts.length - 1];
};

// کلیدفریم‌های کارگردانی‌شده دوربین (سقف زوم ۱٫۰۶۵ برای حفظ کامل ناحیه امن اینستاگرام)
const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  { frame: 0, zoom: 1.0, panX: 0, panY: 0, rotate: 0 },
  { frame: 26, zoom: 1.045, panX: 0, panY: 20, rotate: -0.35, easing: 'cinematic' },
  { frame: B.swap, zoom: 1.02, panX: 0, panY: 8, rotate: 0, easing: 'easeInOut' },
  { frame: B.swapMove + 18, zoom: 1.06, panX: 8, panY: 16, rotate: 0.4, easing: 'cinematic' },
  { frame: B.question, zoom: 1.025, panX: 0, panY: 10, rotate: 0, easing: 'easeInOut' },
  { frame: B.returnRule, zoom: 1.0, panX: 0, panY: 0, rotate: 0, easing: 'easeInOut' },
  { frame: B.yesRule + 10, zoom: 1.055, panX: -12, panY: -10, rotate: -0.3, easing: 'cinematic' },
  { frame: B.negIntro, zoom: 1.0, panX: 0, panY: 0, rotate: 0, easing: 'easeInOut' },
  { frame: B.noAttach + 15, zoom: 1.055, panX: -12, panY: -22, rotate: 0.3, easing: 'cinematic' },
  { frame: B.intro, zoom: 1.0, panX: 0, panY: 0, rotate: 0, easing: 'easeInOut' },
  // ریتم پرانرژی روی تمرین مثبت و منفی
  { frame: B.p1a, zoom: 1.035, panX: 0, panY: -6, rotate: 0, easing: 'easeOut' },
  { frame: B.p2q, zoom: 1.0, panX: 0, panY: 0, rotate: 0, easing: 'easeInOut' },
  { frame: B.p3a, zoom: 1.03, panX: 0, panY: -6, rotate: 0, easing: 'easeOut' },
  { frame: B.negLabel, zoom: 1.0, panX: 0, panY: 0, rotate: 0, easing: 'easeInOut' },
  { frame: B.n1a, zoom: 1.038, panX: -4, panY: -14, rotate: 0.25, easing: 'easeOut' },
  { frame: B.n3q, zoom: 1.0, panX: 0, panY: 0, rotate: 0, easing: 'easeInOut' },
  { frame: B.n4a, zoom: 1.04, panX: -4, panY: -14, rotate: -0.25, easing: 'easeOut' },
  // بخش مستقل there
  { frame: B.thereIntro, zoom: 1.0, panX: 0, panY: 0, rotate: 0, easing: 'easeInOut' },
  { frame: B.thereFormula, zoom: 1.045, panX: 0, panY: -10, rotate: 0, easing: 'cinematic' },
  { frame: B.therePred, zoom: 1.0, panX: 0, panY: 0, rotate: 0, easing: 'easeInOut' },
  { frame: B.tp2a, zoom: 1.04, panX: -4, panY: -14, rotate: 0.25, easing: 'easeOut' },
  // جمع‌بندی و پایان جشنواره‌ای
  { frame: B.summary, zoom: 1.01, panX: 0, panY: 0, rotate: 0, easing: 'easeInOut' },
  { frame: B.comment, zoom: 1.035, panX: 0, panY: 12, rotate: -0.25, easing: 'cinematic' },
  { frame: B.next, zoom: 1.0, panX: 0, panY: 0, rotate: 0, easing: 'easeInOut' },
  { frame: B.bye, zoom: 1.055, panX: 0, panY: -8, rotate: 0, easing: 'easeOut' },
  { frame: B.end, zoom: 1.04, panX: 0, panY: -6, rotate: 0, easing: 'easeInOut' },
];

// ضربه‌های بسیار ظریف و هماهنگ با نقاط اوج موشن
const CAMERA_IMPACTS: CameraImpact[] = [
  { frame: B.yesNoContr + 12, intensity: 6, duration: 10, frequency: 2.2, mode: 'horizontal' },
  { frame: B.guidedNo + 30, intensity: 7, duration: 12, frequency: 2.0, mode: 'punch' },
  { frame: B.p1a + 46, intensity: 4, duration: 8, mode: 'punch' },
  { frame: B.p4a + 46, intensity: 4, duration: 8, mode: 'punch' },
  { frame: B.n1a + 58, intensity: 5, duration: 9, mode: 'punch' },
  { frame: B.n4a + 58, intensity: 5, duration: 9, mode: 'punch' },
  { frame: B.tg2a + 32, intensity: 5, duration: 9, mode: 'punch' },
  { frame: B.tp2a + 58, intensity: 5, duration: 9, mode: 'punch' },
  { frame: B.youChip, intensity: 5, duration: 9, mode: 'punch' },
  { frame: B.bye, intensity: 8, duration: 14, frequency: 1.8, mode: 'omni' },
];

type Seg = {
  from: number;
  to: number;
  q: string[];
  pron: number;
  verb: number;
  pol: 'yes' | 'no' | 'both' | 'none';
  answerAt?: number;
  predict?: boolean;
  blank?: boolean;
  actual: string;
  asked: string;
  groupTag?: 'we' | 'they';
  thereTag?: 'مفرد' | 'جمع';
  seriesLabel?: string;
  phase: string;
  label: string;
};

const SEGS: Seg[] = [
  { from: B.decl, to: B.intro, q: ['Is', 'she', 'a', 'student?'], pron: 1, verb: 0, pol: 'both', answerAt: B.returnRule, actual: 'girlStudent', asked: 'student', phase: 'الگو', label: 'روش جواب کوتاه' },
  { from: B.intro, to: B.p1q, q: ['Is', 'she', 'a', 'student?'], pron: 1, verb: 0, pol: 'none', actual: 'girlStudent', asked: 'student', blank: true, phase: 'تمرین', label: 'نوبت تو' },
  { from: B.p1q, to: B.p2q, q: ['Is', 'he', 'a', 'student?'], pron: 1, verb: 0, pol: 'yes', answerAt: B.p1a, predict: true, actual: 'boyStudent', asked: 'student', seriesLabel: '۱ / ۴', phase: 'مثبت', label: 'نوبت تو' },
  { from: B.p2q, to: B.p3q, q: ['Is', 'it', 'a', 'book?'], pron: 1, verb: 0, pol: 'yes', answerAt: B.p2a, predict: true, actual: 'book', asked: 'book', seriesLabel: '۲ / ۴', phase: 'مثبت', label: 'نوبت تو' },
  { from: B.p3q, to: B.p4q, q: ['Are', 'we', 'students?'], pron: 1, verb: 0, pol: 'yes', answerAt: B.p3a, predict: true, actual: 'groupStudents', asked: 'students', groupTag: 'we', seriesLabel: '۳ / ۴', phase: 'مثبت', label: 'نوبت تو' },
  { from: B.p4q, to: B.negLabel, q: ['Are', 'they', 'students?'], pron: 1, verb: 0, pol: 'yes', answerAt: B.p4a, predict: true, actual: 'groupStudents', asked: 'students', groupTag: 'they', seriesLabel: '۴ / ۴', phase: 'مثبت', label: 'نوبت تو' },
  { from: B.negLabel, to: B.n1q, q: ['Are', 'they', 'students?'], pron: 1, verb: 0, pol: 'none', actual: 'groupStudents', asked: 'students', groupTag: 'they', blank: true, phase: 'منفی', label: 'حالا جواب‌های منفی' },
  { from: B.n1q, to: B.n2q, q: ['Is', 'he', 'a', 'teacher?'], pron: 1, verb: 0, pol: 'no', answerAt: B.n1a, predict: true, actual: 'boyStudent', asked: 'teacher', seriesLabel: '۱ / ۴', phase: 'منفی', label: 'نوبت تو' },
  { from: B.n2q, to: B.n3q, q: ['Is', 'it', 'a', 'pen?'], pron: 1, verb: 0, pol: 'no', answerAt: B.n2a, predict: true, actual: 'book', asked: 'pen', seriesLabel: '۲ / ۴', phase: 'منفی', label: 'نوبت تو' },
  { from: B.n3q, to: B.n4q, q: ['Are', 'we', 'teachers?'], pron: 1, verb: 0, pol: 'no', answerAt: B.n3a, predict: true, actual: 'groupStudents', asked: 'teachers', groupTag: 'we', seriesLabel: '۳ / ۴', phase: 'منفی', label: 'نوبت تو' },
  { from: B.n4q, to: B.thereIntro, q: ['Are', 'they', 'teachers?'], pron: 1, verb: 0, pol: 'no', answerAt: B.n4a, predict: true, actual: 'groupStudents', asked: 'teachers', groupTag: 'they', seriesLabel: '۴ / ۴', phase: 'منفی', label: 'نوبت تو' },
  { from: B.thereIntro, to: B.tg1q, q: ['Is', 'there', 'a', 'book?'], pron: 1, verb: 0, pol: 'none', actual: 'book', asked: 'book', thereTag: 'مفرد', blank: true, phase: 'There', label: 'سؤال‌های there' },
  { from: B.tg1q, to: B.tg2q, q: ['Is', 'there', 'a', 'book?'], pron: 1, verb: 0, pol: 'yes', answerAt: B.tg1a, actual: 'book', asked: 'book', thereTag: 'مفرد', phase: 'There', label: 'همین کار با there' },
  { from: B.tg2q, to: B.therePred, q: ['Is', 'there', 'a', 'pen?'], pron: 1, verb: 0, pol: 'no', answerAt: B.tg2a, actual: 'book', asked: 'pen', thereTag: 'مفرد', phase: 'There', label: 'همین کار با there' },
  { from: B.therePred, to: B.tp1q, q: ['Are', 'there', 'books?'], pron: 1, verb: 0, pol: 'none', actual: 'books', asked: 'books', thereTag: 'جمع', blank: true, phase: 'There', label: 'نوبت تو' },
  { from: B.tp1q, to: B.tp2q, q: ['Are', 'there', 'books?'], pron: 1, verb: 0, pol: 'yes', answerAt: B.tp1a, predict: true, actual: 'books', asked: 'books', thereTag: 'جمع', seriesLabel: '۱ / ۲', phase: 'There', label: 'نوبت تو' },
  { from: B.tp2q, to: B.summary, q: ['Are', 'there', 'pens?'], pron: 1, verb: 0, pol: 'no', answerAt: B.tp2a, predict: true, actual: 'books', asked: 'pens', thereTag: 'جمع', seriesLabel: '۲ / ۲', phase: 'There', label: 'نوبت تو' },
  { from: B.summary, to: B.comment, q: ['Is', 'she', 'a', 'student?'], pron: 1, verb: 0, pol: 'both', answerAt: B.summary, actual: 'girlStudent', asked: 'student', phase: 'جمع‌بندی', label: 'همان روش' },
  { from: B.comment, to: B.next, q: ['Are', 'there', 'teachers?'], pron: 1, verb: 0, pol: 'none', actual: 'groupStudents', asked: 'teachers', thereTag: 'جمع', phase: 'کامنت', label: 'تو بنویس' },
];

const tokenColor = (s: Seg, i: number) => (i === s.pron ? SUBJECT : i === s.verb ? TOBE : COMP);

const qLayout = (q: string[]) => {
  const raw = q.map((t) =>
    Math.max(44, [...t].reduce((sum, ch) => sum + (CHAR_WIDTH_74[ch] ?? 42), 0))
  );
  const gap = 30;
  const rawTotal = raw.reduce((a, b) => a + b, 0) + gap * (q.length - 1);
  const k = Math.min(1, 646 / rawTotal);
  const widths = raw.map((w) => w * k);
  const total = widths.reduce((a, b) => a + b, 0) + gap * k * (q.length - 1);
  let x = CX - total / 2;
  return q.map((t, i) => {
    const cx = x + widths[i] / 2;
    x += widths[i] + gap * k;
    return { t, cx, w: widths[i], size: 74 * k };
  });
};

const Svg: React.FC<{ children: React.ReactNode; zIndex?: number }> = ({ children, zIndex }) => (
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
const Bg: React.FC<{ frame: number }> = ({ frame }) => {
  const stops: [number, string, string][] = [
    [0, '#00A651', '#0062CC'],
    [B.intro, '#0096C7', '#009E5C'],
    [B.negLabel, '#5E35B1', '#1565C0'],
    [B.thereIntro, '#00897B', '#0277BD'],
    [B.summary, '#0066D6', '#00A651'],
    [B.next, '#00B84F', '#0062CC'],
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
const SignIcon: React.FC<{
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

// کارت مقایسه واقعیت ↔ سؤال با clipPath اختصاصی، خط افق ملایم و انیمیشن نرم تعویض پنل سؤال
const Sign: React.FC<{
  frame: number;
  s: Seg;
  skipEnterA?: boolean;
  askedChangeAt?: number;
  blank?: boolean;
}> = ({ frame, s, skipEnterA = false, askedChangeAt, blank = false }) => {
  const enterA = skipEnterA ? 1 : easeOutBack(seg(frame, s.from, s.from + 14));
  const baseEnterB = easeOutBack(seg(frame, s.from, s.from + 12));
  const swapBounce =
    askedChangeAt !== undefined && frame >= askedChangeAt && frame < askedChangeAt + 18
      ? 0.84 + 0.16 * easeOutBack(seg(frame, askedChangeAt, askedChangeAt + 18))
      : 1;
  const enterB = baseEnterB * swapBounce;
  const bob = Math.sin(frame * 0.085) * 2.5;
  const halfH = SIGN_H / 2;
  const halfW = 150;

  const panel = (
    id: string,
    cx: number,
    enter: number,
    kind: string,
    label: string,
    groundColor: string,
    groupTag?: 'we' | 'they',
    thereTag?: 'مفرد' | 'جمع'
  ) => (
    <g
      transform={`translate(${cx} ${SIGN_Y + bob}) scale(${0.86 + 0.14 * enter}) translate(${-cx} ${-(SIGN_Y + bob)})`}
      opacity={clamp01(enter * 1.4)}
    >
      <rect x={cx - halfW + 7} y={SIGN_Y - halfH + 9} width={halfW * 2} height={SIGN_H} rx={30} fill={INK} opacity={0.28} />
      <rect x={cx - halfW} y={SIGN_Y - halfH} width={halfW * 2} height={SIGN_H} rx={30} fill={`url(#${id}-bg)`} stroke={INK} strokeWidth={7} />
      <g clipPath={`url(#${id}-clip)`}>
        <ellipse cx={cx - 48} cy={SIGN_Y - halfH + 10} rx={110} ry={34} fill="#FFFFFF" opacity={0.55} />
        {/* نوار افق ملایم زیر پای کاراکترها و اشیا برای حس عمق */}
        <ellipse cx={cx} cy={SIGN_Y + halfH + 8} rx={182} ry={58} fill={groundColor} opacity={0.48} />
        {blank ? (
          <g opacity={0.55}>
            <rect x={cx - 74} y={SIGN_Y - 62} width={148} height={96} rx={24} fill="none" stroke="#8BA3BC" strokeWidth={5} strokeDasharray="12 10" />
            <text x={cx} y={SIGN_Y + 2} textAnchor="middle" fontFamily={EN} fontSize={54} fontWeight={700} fill="#8BA3BC">?</text>
          </g>
        ) : (
          <SignIcon kind={kind} x={cx} y={SIGN_Y - 18} frame={frame} groupTag={groupTag} thereTag={thereTag} />
        )}
        {!blank && id === 'p8signL' && (s.pol === 'no' || s.from === B.comment) && ['pen', 'pens', 'teachers'].includes(s.asked) && (
          <g>
            <rect x={cx + 58} y={SIGN_Y - 66} width={82} height={82} rx={18} fill="rgba(255,255,255,0.72)" stroke={NO} strokeWidth={5} strokeDasharray="10 8" />
            <g opacity={0.32} transform={`translate(${cx + 99} ${SIGN_Y - 25}) scale(0.34) translate(${-(cx + 99)} ${-(SIGN_Y - 25)})`}>
              <SignIcon kind={s.asked} x={cx + 99} y={SIGN_Y - 25} frame={frame} />
            </g>
            <path d={`M${cx + 72} ${SIGN_Y - 52} L${cx + 126} ${SIGN_Y + 2} M${cx + 126} ${SIGN_Y - 52} L${cx + 72} ${SIGN_Y + 2}`} stroke={NO} strokeWidth={7} strokeLinecap="round" />
          </g>
        )}
      </g>
      <path d={`M${cx - halfW + 28} ${SIGN_Y - halfH + 7} H${cx + halfW - 28}`} stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" opacity={0.72} />
      <rect x={cx - 72} y={SIGN_Y + 38} width={144} height={42} rx={21} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      <text x={cx} y={SIGN_Y + 69} textAnchor="middle" fontFamily={FONT} fontSize={30} fontWeight={900} fill={INK}>
        {label}
      </text>
    </g>
  );

  const badgePulse = 1 + 0.06 * Math.sin(frame * 0.2);

  return (
    <Svg zIndex={18}>
      <defs>
        <linearGradient id="p8signL-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F0F8FF" />
          <stop offset="100%" stopColor="#D6ECFF" />
        </linearGradient>
        <linearGradient id="p8signR-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFBE6" />
          <stop offset="100%" stopColor="#FFE9A3" />
        </linearGradient>
        <clipPath id="p8signL-clip">
          <rect x={255 - halfW + 4} y={SIGN_Y - halfH + 4} width={halfW * 2 - 8} height={SIGN_H - 8} rx={26} />
        </clipPath>
        <clipPath id="p8signR-clip">
          <rect x={605 - halfW + 4} y={SIGN_Y - halfH + 4} width={halfW * 2 - 8} height={SIGN_H - 8} rx={26} />
        </clipPath>
      </defs>
      {panel('p8signL', 255, enterA, s.actual, 'واقعیت', '#B3DBFF', s.groupTag, s.thereTag)}
      {panel('p8signR', 605, enterB, s.asked, 'سؤال', '#FFD970', undefined, s.thereTag)}
      <g transform={`translate(${CX} ${SIGN_Y + bob}) scale(${badgePulse * clamp01(baseEnterB)})`}>
        <circle r={39} fill={YELLOW} opacity={0.35 + 0.15 * Math.sin(frame * 0.22)} />
        <circle cx={3} cy={5} r={32} fill={INK} opacity={0.25} />
        <circle r={32} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
        <path
          d="M-15 -7 H13 M5 -15 L14 -7 L5 1 M15 9 H-13 M-5 1 L-14 9 L-5 17"
          stroke={INK}
          strokeWidth={5.5}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </Svg>
  );
};

// کارت سه‌بعدی فلت با ضخامت پایین و سایه
const CardFrame: React.FC<{
  y: number;
  h: number;
  active?: boolean;
  dim?: boolean;
  accent?: string;
  children: React.ReactNode;
}> = ({ y, h, active, dim, accent, children }) => (
  <div
    style={{
      position: 'absolute',
      left: CX,
      top: y,
      width: 720,
      height: h,
      transform: `translate(-50%,-50%) scale(${dim ? 0.985 : 1})`,
      background: active
        ? 'linear-gradient(180deg, #FFFDF7 0%, #FFF5DF 100%)'
        : 'linear-gradient(180deg, #F5F9FC 0%, #E6EFF7 100%)',
      border: `8px solid ${active ? INK : '#B6C9DC'}`,
      borderRadius: 40,
      boxShadow: active
        ? `0 9px 0 ${accent ?? '#1A355E'}, 12px 18px 0 rgba(16,35,63,0.34), inset 0 4px 0 rgba(255,255,255,0.9)`
        : '0 6px 0 rgba(16,35,63,0.16), 8px 12px 0 rgba(16,35,63,0.18)',
      opacity: dim ? 0.45 : 1,
      boxSizing: 'border-box',
      zIndex: 20,
    }}
  >
    {children}
  </div>
);

const Slot: React.FC<{
  x: number;
  y: number;
  w: number;
  active: boolean;
  highlight?: boolean;
  rippleAt?: number;
  rippleColor?: string;
  frame: number;
}> = ({ x, y, w, active, highlight, rippleAt, rippleColor = YELLOW, frame }) => {
  const rt = rippleAt !== undefined ? seg(frame, rippleAt, rippleAt + 18) : 0;
  const showRipple = rippleAt !== undefined && frame >= rippleAt && frame < rippleAt + 18;
  return (
    <>
      {showRipple && (
        <div
          style={{
            position: 'absolute',
            left: x,
            top: y,
            width: w + 26 * ease(rt),
            height: 108 + 26 * ease(rt),
            transform: 'translate(-50%,-50%)',
            border: `7px solid ${rippleColor}`,
            borderRadius: 32,
            opacity: (1 - rt) * 0.85,
            boxSizing: 'border-box',
            zIndex: 22,
          }}
        />
      )}
      <div
        style={{
          position: 'absolute',
          left: x,
          top: y,
          width: w,
          height: 108,
          transform: `translate(-50%,-50%) scale(${highlight ? 1.03 : 1})`,
          border: `${highlight ? 8 : 5.5}px dashed ${highlight ? YELLOW : active ? '#8BA3BC' : '#C5D2DF'}`,
          borderRadius: 26,
          background: highlight
            ? 'rgba(255,196,0,0.28)'
            : active
              ? 'rgba(255,255,255,0.68)'
              : 'rgba(255,255,255,0.4)',
          boxShadow: highlight ? '0 0 0 5px rgba(255,196,0,0.25)' : 'inset 0 3px 0 rgba(16,35,63,0.06)',
          boxSizing: 'border-box',
          zIndex: 21,
        }}
      />
    </>
  );
};

const Tok: React.FC<{
  x: number;
  y: number;
  t: string;
  c: string;
  size?: number;
  scale?: number;
  scaleX?: number;
  scaleY?: number;
  rotate?: number;
  opacity?: number;
  z?: number;
  suffix?: string;
  suffixProgress?: number;
}> = ({
  x,
  y,
  t,
  c,
  size = 74,
  scale = 1,
  scaleX = 1,
  scaleY = 1,
  rotate = 0,
  opacity = 1,
  z = 60,
  suffix,
  suffixProgress = 0,
}) => (
  <div
    dir="ltr"
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: `translate(-50%,-50%) rotate(${rotate}deg) scale(${scale * scaleX}, ${scale * scaleY})`,
      fontFamily: EN,
      fontSize: size,
      fontWeight: 700,
      lineHeight: 1.1,
      color: c,
      opacity,
      whiteSpace: 'nowrap',
      textShadow: '0 2px 0 rgba(255,255,255,0.65)',
      zIndex: z,
    }}
  >
    {t}
    {suffix && suffixProgress > 0 && (
      <span
        style={{
          display: 'inline-block',
          position: 'absolute',
          left: '100%',
          top: 0,
          transformOrigin: 'left bottom',
          transform: `scale(${easeOutBack(suffixProgress)})`,
        }}
      >
        {suffix}
      </span>
    )}
  </div>
);

// تحویل پیوسته VerbTok با داک دقیق n't و افزودن نرم نقطه (.) در پایان جمله
const VerbTok: React.FC<{
  x: number;
  y: number;
  verb: string;
  neg: boolean;
  attached: boolean;
  dockProgress: number;
  periodProgress: number;
  settleAt?: number;
  frame: number;
}> = ({ x, y, verb, neg, attached, dockProgress, periodProgress, settleAt, frame }) => {
  const base = verb.toLowerCase();
  const baseShift = neg && !attached ? -easeIO(dockProgress) * (NT_WIDTH_60 / 2) : 0;
  const periodW = neg ? PERIOD_WIDTH_60 : PERIOD_WIDTH_74;
  const periodShift = -easeIO(periodProgress) * (periodW / 2);
  const st = settleAt !== undefined && frame >= settleAt ? seg(frame, settleAt, settleAt + 10) : 1;
  const bump = settleAt !== undefined && frame >= settleAt && frame < settleAt + 10 ? Math.sin(st * Math.PI) : 0;
  const sx = 1 + bump * 0.08;
  const sy = 1 - bump * 0.06;

  return (
    <div
      dir="ltr"
      style={{
        position: 'absolute',
        left: x + baseShift + periodShift,
        top: y,
        transform: `translate(-50%,-50%) scale(${sx}, ${sy})`,
        fontFamily: EN,
        fontSize: neg ? 60 : 74,
        fontWeight: 700,
        lineHeight: 1.1,
        whiteSpace: 'nowrap',
        textShadow: '0 2px 0 rgba(255,255,255,0.65)',
        zIndex: 60,
      }}
    >
      <span style={{ color: TOBE }}>{base}</span>
      {neg && attached && (
        <span>
          <span style={{ color: NOT }}>n</span>
          <span style={{ color: TOBE }}>'</span>
          <span style={{ color: NOT }}>t</span>
        </span>
      )}
      {periodProgress > 0 && (
        <span
          style={{
            display: 'inline-block',
            position: 'absolute',
            left: '100%',
            top: 0,
            color: INK,
            transformOrigin: 'left bottom',
            transform: `scale(${easeOutBack(periodProgress)})`,
          }}
        >
          .
        </span>
      )}
    </div>
  );
};

type SwapTiming = {
  yes: number;
  yesD: number;
  liftStart: number;
  liftD: number;
  liftHoldD: number;
  swapD: number;
  swapHoldD: number;
  pronDropD: number;
  verbDropD: number;
  verbDropDelay: number;
  pronLand: number;
  verbLand: number;
  not: number;
  notD: number;
};

// زمان‌بندی آرام و خوانای سه‌مرحله‌ای با مکث‌های کوتاه هوایی: بلند شدن → مکث → تعویض آرام → مکث → نشستن در جواب
const swapSchedule = (s: Seg, row: 'yes' | 'no'): SwapTiming => {
  const build = (
    yes: number,
    yesD: number,
    liftStart: number,
    liftD: number,
    liftHoldD: number,
    swapD: number,
    swapHoldD: number,
    pronDropD: number,
    verbDropD: number,
    verbDropDelay: number,
    not: number,
    notD: number
  ): SwapTiming => {
    const dropStart = liftStart + liftD + liftHoldD + swapD + swapHoldD;
    return {
      yes,
      yesD,
      liftStart,
      liftD,
      liftHoldD,
      swapD,
      swapHoldD,
      pronDropD,
      verbDropD,
      verbDropDelay,
      pronLand: dropStart + pronDropD,
      verbLand: dropStart + verbDropDelay + verbDropD,
      not,
      notD,
    };
  };

  if (s.from === B.decl && row === 'yes')
    return build(B.yesNoIntro, 22, B.returnRule + 12, 22, 12, 42, 14, 26, 26, 8, B.returnRule, 1);
  if (s.from === B.decl && row === 'no')
    return build(B.noRule, 22, B.guidedNo - 47, 12, 3, 18, 3, 12, 12, 2, B.noRule, B.guidedNo + 30 - B.noRule);
  if (s.from === B.tg1q)
    return build(B.tg1a, 14, B.tg1a + 24, 18, 8, 34, 8, 20, 20, 6, B.tg1Fa, 1);
  if (s.from === B.tg2q)
    return build(B.tg2a, 14, B.tg2a + 24, 12, 3, 20, 3, 12, 12, 4, B.tg2a + 74, 24);
  if (s.from === B.summary && row === 'yes')
    return build(B.summary, 20, B.sumPron, 13, 4, 24, 5, 15, 15, 4, B.summary, 1);
  if (s.from === B.summary && row === 'no')
    return build(B.sumNo, 18, B.sumYes + 2, 16, 6, 30, 6, 18, 18, 4, B.sumNo, 56);
  const S = s.answerAt ?? s.from;
  if (s.actual === 'books') {
    if (row === 'no') return build(S, 14, S + 24, 10, 3, 18, 3, 10, 10, 2, S + 74, 24);
    return build(S, 14, S + 24, 10, 3, 18, 3, 10, 10, 2, S + 120, 22);
  }
  // ۳۴ فریم بلندشدن+تعویض در مسیر خنثی پیش از شروع Yes/No انجام می‌شود تا داخل جواب
  // سکوت بریده نباشد؛ ردیف درست فقط با شروع گفتن Yes/No از نشستن توکن‌ها معلوم می‌شود.
  if (row === 'no') return build(S, 14, S - 34, 10, 3, 18, 3, 10, 10, 2, S + 10, 18);
  return build(S, 14, S - 34, 10, 3, 18, 3, 10, 10, 2, S + 48, 22);
};

// شفافیت نسخه اصلی در سؤال: پس از کپی خیلی کمرنگ می‌شود تا گیجی با جواب ایجاد نشود
const copySourceOpacity = (frame: number, triggers: number[]) => {
  const first = triggers.find((t) => frame >= t);
  if (first === undefined) return 1;
  const base = 1 - 0.78 * ease(seg(frame, first, first + 10));
  let lift = 0;
  for (const t of triggers) {
    if (t > first && frame >= t && frame < t + 18) {
      lift = Math.max(lift, Math.sin(((frame - t) / 18) * Math.PI) * 0.36);
    }
  }
  return Math.min(1, base + lift);
};

// پالس ملایم روی کلمه اصلی در سؤال هنگام بلند شدن نسخه کپی
const copyPulseScale = (frame: number, triggers: number[]) => {
  let boost = 0;
  for (const t of triggers) {
    if (frame >= t && frame < t + 18) {
      const u = (frame - t) / 18;
      boost = Math.max(boost, Math.sin(u * Math.PI) * 0.1);
    }
  }
  return 1 + boost;
};

// هاله ملایم و کادر دور رنگی روی کلمه منبع (پس از نشستن نسخه کپی نرم و کم‌رنگ می‌ماند)
const CopySourceHalo: React.FC<{
  frame: number;
  x: number;
  y: number;
  w: number;
  c: string;
  triggers: number[];
}> = ({ frame, x, y, w, c, triggers }) => {
  const activeTriggers = triggers.filter((t) => frame >= t);
  if (activeTriggers.length === 0) return null;
  const latest = Math.max(...activeTriggers);
  const fadeCalm = ease(seg(frame, latest, latest + 18));
  const pulse = copyPulseScale(frame, triggers);
  const ringU = frame >= latest && frame < latest + 22 ? (frame - latest) / 22 : -1;

  return (
    <>
      {ringU >= 0 && (
        <div
          style={{
            position: 'absolute',
            left: x,
            top: y,
            width: w + 26,
            height: 98,
            transform: `translate(-50%,-50%) scale(${1 + ringU * 0.28})`,
            border: `5px solid ${c}`,
            borderRadius: 28,
            opacity: (1 - ease(ringU)) * 0.72,
            pointerEvents: 'none',
            zIndex: 23,
          }}
        />
      )}
      <div
        style={{
          position: 'absolute',
          left: x,
          top: y,
          width: w + 24,
          height: 96,
          transform: `translate(-50%,-50%) scale(${pulse})`,
          backgroundColor: withAlpha(c, lerp(0.14, 0.055, fadeCalm)),
          border: `4.5px dashed ${withAlpha(c, lerp(0.85, 0.36, fadeCalm))}`,
          borderRadius: 24,
          pointerEvents: 'none',
          zIndex: 24,
        }}
      />
    </>
  );
};

// نقطه روی منحنی بزیه درجه دو برای قوس‌های روان تعویض هوایی
const quadBez = (
  x0: number,
  y0: number,
  cx: number,
  cy: number,
  x1: number,
  y1: number,
  t: number
): [number, number] => {
  const mt = 1 - t;
  return [mt * mt * x0 + 2 * mt * t * cx + t * t * x1, mt * mt * y0 + 2 * mt * t * cy + t * t * y1];
};

// کارگردانی هماهنگ جفت ضمیر + فعل: بلند شدن ← تعویض هوایی متقاطع ← نشستن در جواب
const SwapPairChoreography: React.FC<{
  frame: number;
  sc: SwapTiming;
  pronX: number;
  verbX: number;
  pronText: string;
  verbText: string;
  row: 'yes' | 'no';
  rowY: number;
}> = ({ frame, sc, pronX, verbX, pronText, verbText, row, rowY }) => {
  if (frame < sc.liftStart - 6) return null;

  const liftEnd = sc.liftStart + sc.liftD;
  const swapStart = liftEnd + sc.liftHoldD;
  const swapEnd = swapStart + sc.swapD;
  const dropStart = swapEnd + sc.swapHoldD;
  const verbDropStart = dropStart + sc.verbDropDelay;
  const fadeGuide = 1 - seg(frame, sc.verbLand, sc.verbLand + 12);
  const guideReveal = ease(seg(frame, sc.liftStart - 6, swapStart + sc.swapD * 0.5));

  const pArcCx = (pronX + SLOT_X[1]) / 2;
  const pArcCy = SWAP_Y - 168;
  const vArcCx = (verbX + SLOT_X[2]) / 2;
  const vArcCy = SWAP_Y + 168;
  const crossX = (pArcCx + vArcCx) / 2;

  const pronSize = pronText.length >= 5 ? 62 : 74;
  const verbSize = row === 'no' ? 60 : 74;

  // محاسبه موقعیت، مقیاس و چرخش ضمیر (با مکث قبل و بعد از تعویض و حرکت سینوسی نرم)
  const calcPron = () => {
    if (frame < liftEnd) {
      const u = easeSine(seg(frame, sc.liftStart, liftEnd));
      return {
        x: pronX,
        y: lerp(QY, SWAP_Y, u),
        rot: 0,
        scale: lerp(1, 1.08, u),
        sx: 1,
        sy: 1,
        inAir: frame >= sc.liftStart,
      };
    }
    if (frame < swapStart) {
      const h = seg(frame, liftEnd, swapStart);
      return {
        x: pronX,
        y: SWAP_Y - Math.sin(h * Math.PI) * 5,
        rot: 0,
        scale: 1.08 + Math.sin(h * Math.PI) * 0.02,
        sx: 1,
        sy: 1,
        inAir: true,
      };
    }
    if (frame < swapEnd) {
      const raw = seg(frame, swapStart, swapEnd);
      const u = easeSine(raw);
      const [x, y] = quadBez(pronX, SWAP_Y, pArcCx, pArcCy, SLOT_X[1], SWAP_Y, u);
      const arc = Math.sin(raw * Math.PI);
      return { x, y, rot: -6 * arc, scale: 1.08 + arc * 0.05, sx: 1, sy: 1, inAir: true };
    }
    if (frame < dropStart) {
      const h = seg(frame, swapEnd, dropStart);
      return {
        x: SLOT_X[1],
        y: SWAP_Y - Math.sin(h * Math.PI) * 4,
        rot: 0,
        scale: 1.08,
        sx: 1,
        sy: 1,
        inAir: true,
      };
    }
    const raw = seg(frame, dropStart, sc.pronLand);
    const u = easeSine(raw);
    const landed = frame >= sc.pronLand;
    const bounce =
      landed && frame < sc.pronLand + 10
        ? Math.sin(seg(frame, sc.pronLand, sc.pronLand + 10) * Math.PI)
        : 0;
    return {
      x: SLOT_X[1],
      y: lerp(SWAP_Y, rowY, u),
      rot: 0,
      scale: lerp(1.08, 1, u),
      sx: 1 + bounce * 0.1,
      sy: 1 - bounce * 0.08,
      inAir: !landed,
    };
  };

  // محاسبه موقعیت، مقیاس و چرخش فعل + تبدیل نرم حروف Is→is در اوج قوس
  const calcVerb = () => {
    if (frame < liftEnd) {
      const u = easeSine(seg(frame, sc.liftStart, liftEnd));
      return {
        x: verbX,
        y: lerp(QY, SWAP_Y, u),
        rot: 0,
        scale: lerp(1, 1.06, u),
        text: verbText,
        inAir: frame >= sc.liftStart,
      };
    }
    if (frame < swapStart) {
      const h = seg(frame, liftEnd, swapStart);
      return {
        x: verbX,
        y: SWAP_Y + Math.sin(h * Math.PI) * 5,
        rot: 0,
        scale: 1.06 + Math.sin(h * Math.PI) * 0.02,
        text: verbText,
        inAir: true,
      };
    }
    if (frame < swapEnd) {
      const raw = seg(frame, swapStart, swapEnd);
      const u = easeSine(raw);
      const [x, y] = quadBez(verbX, SWAP_Y, vArcCx, vArcCy, SLOT_X[2], SWAP_Y, u);
      const arc = Math.sin(raw * Math.PI);
      return {
        x,
        y,
        rot: 6 * arc,
        scale: 1.06 + arc * 0.04,
        text: raw < 0.5 ? verbText : verbText.toLowerCase(),
        inAir: true,
      };
    }
    if (frame < verbDropStart) {
      const h = seg(frame, swapEnd, dropStart);
      return {
        x: SLOT_X[2],
        y: SWAP_Y + (frame < dropStart ? Math.sin(h * Math.PI) * 4 : 0),
        rot: 0,
        scale: 1.06,
        text: verbText.toLowerCase(),
        inAir: true,
      };
    }
    const raw = seg(frame, verbDropStart, sc.verbLand);
    const u = easeSine(raw);
    return {
      x: SLOT_X[2],
      y: lerp(SWAP_Y, rowY, u),
      rot: 0,
      scale: lerp(1.06, 1, u),
      text: verbText.toLowerCase(),
      inAir: true,
    };
  };

  const pState = calcPron();
  const vState = calcVerb();
  const swapBadgeU = seg(frame, swapStart, swapEnd);
  const swapBadgePop =
    frame >= swapStart && frame < swapEnd ? Math.sin(swapBadgeU * Math.PI) : 0;
  const verbVisible = frame >= sc.liftStart && frame < sc.verbLand;

  const sticker = (
    x: number,
    y: number,
    t: string,
    c: string,
    size: number,
    rot: number,
    scale: number,
    sx: number,
    sy: number,
    inAir: boolean,
    z: number
  ) => (
    <>
      {inAir && (
        <>
          <div
            style={{
              position: 'absolute',
              left: x,
              top: y + 15,
              width: Math.max(82, t.length * (size * 0.56) + 28),
              height: 62,
              transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${scale * 0.94})`,
              background: 'rgba(16,35,63,0.2)',
              borderRadius: 24,
              pointerEvents: 'none',
              zIndex: z - 4,
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: Math.max(86, t.length * (size * 0.58) + 34),
              height: 76,
              transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${scale * sx}, ${scale * sy})`,
              background: '#FFFFFF',
              border: `5px solid ${c}`,
              borderRadius: 24,
              boxShadow: '0 4px 0 rgba(16,35,63,0.18)',
              pointerEvents: 'none',
              zIndex: z - 2,
            }}
          />
        </>
      )}
      <Tok
        x={x}
        y={y}
        t={t}
        c={c}
        size={size}
        rotate={rot}
        scale={scale}
        scaleX={sx}
        scaleY={sy}
        z={z}
      />
    </>
  );

  return (
    <>
      {fadeGuide > 0 && (
        <Svg zIndex={26}>
          {/* مسیر قوس‌دار ضمیر (بالا به چپ) */}
          <path
            d={`M${pronX} ${QY} L${pronX} ${SWAP_Y} Q${pArcCx} ${pArcCy} ${SLOT_X[1]} ${SWAP_Y} L${SLOT_X[1]} ${rowY}`}
            fill="none"
            stroke={SUBJECT}
            strokeWidth={5.5}
            strokeDasharray="6 16"
            strokeDashoffset={-frame * 1.8}
            strokeLinecap="round"
            opacity={0.72 * guideReveal * fadeGuide}
          />
          {/* مسیر قوس‌دار فعل (پایین به راست) */}
          <path
            d={`M${verbX} ${QY} L${verbX} ${SWAP_Y} Q${vArcCx} ${vArcCy} ${SLOT_X[2]} ${SWAP_Y} L${SLOT_X[2]} ${rowY}`}
            fill="none"
            stroke={TOBE}
            strokeWidth={5.5}
            strokeDasharray="6 16"
            strokeDashoffset={-frame * 1.8}
            strokeLinecap="round"
            opacity={0.72 * guideReveal * fadeGuide}
          />
        </Svg>
      )}

      {/* نشانگر ظریف ⇄ در مرکز تعویض هوایی */}
      {swapBadgePop > 0.04 && (
        <div
          style={{
            position: 'absolute',
            left: crossX,
            top: SWAP_Y,
            width: 58,
            height: 58,
            transform: `translate(-50%,-50%) scale(${0.65 + 0.45 * swapBadgePop})`,
            background: YELLOW,
            border: `5px solid ${INK}`,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: EN,
            fontSize: 32,
            fontWeight: 700,
            color: INK,
            opacity: Math.min(1, swapBadgePop * 1.4),
            boxShadow: '0 4px 0 rgba(16,35,63,0.28)',
            pointerEvents: 'none',
            zIndex: 58,
          }}
        >
          ⇄
        </div>
      )}

      {/* فعل در قوس پایین (z پایین‌تر) تا هنگام عبور کاملاً تفکیک شوند */}
      {verbVisible &&
        sticker(vState.x, vState.y, vState.text, TOBE, verbSize, vState.rot, vState.scale, 1, 1, vState.inAir, 62)}

      {/* ضمیر در قوس بالا (z بالاتر) — پس از فرود نیز همین‌جا می‌ماند */}
      {frame >= sc.liftStart &&
        sticker(
          pState.x,
          pState.y,
          pronText,
          SUBJECT,
          pronSize,
          pState.rot,
          pState.scale,
          pState.sx,
          pState.sy,
          pState.inAir,
          64
        )}
    </>
  );
};

// سفر not با هم‌ترازی دقیق بر اساس عرض واقعی verb در سایز ۶۰px
const NotTok: React.FC<{
  frame: number;
  at: number;
  dur: number;
  rowY: number;
  verb: string;
}> = ({ frame, at, dur, rowY, verb }) => {
  if (frame < at || frame >= at + dur) return null;
  const travel = dur * 0.58;
  const u = easeIO(seg(frame, at, at + travel));
  const baseW = BASE_WIDTH_60[verb.toLowerCase()] ?? 58;
  const endX = SLOT_X[2] + baseW / 2;
  const pts: [number, number][] = [
    [-70, (LANE_P2 + LANE_V2) / 2],
    [SLOT_X[2] - 70, (LANE_P2 + LANE_V2) / 2],
    [Math.min(endX + 18, 738), rowY],
  ];
  const [x, y] = path(pts, u);
  const m = seg(frame, at + travel, at + dur);
  const dock = easeIO(m);
  const mxBase = lerp(x, endX + 24, dock);
  const descend = easeIO(seg(m, 0.72, 1));
  const mx = lerp(mxBase, endX, descend);
  const yy = y - (1 - descend) * 104;
  const isFlying = frame < at + travel;
  const pillW = lerp(110, 92, u);
  const pillX = Math.min(mx, 790 - pillW / 2 - 4);
  const midW = lerp(NOT_O_WIDTH_60, NOT_AP_WIDTH_60, dock);

  return (
    <>
      {isFlying && (
        <div
          style={{
            position: 'absolute',
            left: pillX,
            top: yy,
            width: pillW,
            height: 66,
            transform: 'translate(-50%,-50%)',
            background: '#F8EDFF',
            border: `5px solid ${NOT}`,
            borderRadius: 22,
            boxShadow: '0 6px 0 rgba(123,31,162,0.28)',
            zIndex: 56,
          }}
        />
      )}
      <div
        dir="ltr"
        style={{
          position: 'absolute',
          left: mx,
          top: yy,
          transform: 'translate(-50%,-50%)',
          fontFamily: EN,
          fontSize: 60,
          fontWeight: 700,
          lineHeight: 1.1,
          whiteSpace: 'nowrap',
          display: 'inline-flex',
          alignItems: 'baseline',
          textShadow: '0 2px 0 rgba(255,255,255,0.65)',
          zIndex: 60,
        }}
      >
        <span style={{ color: NOT }}>n</span>
        <span
          style={{
            position: 'relative',
            display: 'inline-block',
            width: midW,
            height: '1.1em',
            verticalAlign: 'baseline',
          }}
        >
          {m < 1 && (
            <span
              style={{
                position: 'absolute',
                left: '50%',
                bottom: 0,
                color: NOT,
                transform: `translate(-50%, ${dock * 54}px) rotate(${dock * 28}deg) scale(${1 - dock * 0.85})`,
                opacity: 1 - Math.pow(m, 2),
                transformOrigin: 'center bottom',
              }}
            >
              o
            </span>
          )}
          <span
            style={{
              position: 'absolute',
              left: '50%',
              bottom: 0,
              color: TOBE,
              transform: `translateX(-50%) scale(${m > 0 ? easeOutBack(m) : 0})`,
              transformOrigin: 'center bottom',
            }}
          >
            '
          </span>
        </span>
        <span style={{ color: NOT }}>t</span>
      </div>
      {m > 0.15 && m < 0.95 && (
        <Svg zIndex={59}>
          {Array.from({ length: 5 }).map((_, i) => {
            const p = seg(m, 0.15, 0.95);
            const ang = Math.PI * 0.15 + (i / 4) * Math.PI * 0.7;
            return (
              <circle
                key={i}
                cx={mx + Math.cos(ang) * p * 34}
                cy={yy + 30 + Math.sin(ang) * p * 26}
                r={5 * (1 - p * 0.6)}
                fill={i % 2 === 0 ? NOT : YELLOW}
                opacity={(1 - p) * 0.9}
              />
            );
          })}
        </Svg>
      )}
    </>
  );
};

const AnswerRow: React.FC<{ frame: number; s: Seg; row: 'yes' | 'no' }> = ({ frame, s, row }) => {
  const y = row === 'yes' ? ROW1 : ROW2;
  const target = s.from === B.comment || s.pol === 'both' || s.pol === row;
  const guided = s.from === B.decl;
  const beforeAnswer = Boolean(s.predict && s.answerAt && frame < s.answerAt);
  const visualTarget = beforeAnswer ? true : target;
  const hlCol =
    s.from === B.summary && frame >= B.summary && frame < B.sumYes
      ? frame < B.sumPron
        ? 0
        : frame < B.sumVerb
          ? 1
          : 2
      : -1;
  const sc = swapSchedule(s, row);
  const show = target && s.pol !== 'none' && s.from !== B.comment && frame >= Math.min(sc.yes, sc.liftStart) - 8;
  const q = qLayout(s.q);
  const pron = q[s.pron];
  const verb = q[s.verb];
  const flyingCol =
    frame >= sc.liftStart - 6 && frame < sc.pronLand
      ? 1
      : frame >= sc.liftStart - 6 && frame < sc.verbLand
        ? 2
        : -1;

  const badgeColor = row === 'yes' ? YES : NO;
  const dockProgress = row === 'no' ? seg(frame, sc.not + sc.notD * 0.58, sc.not + sc.notD) : 0;

  // زمان ظاهر شدن کاما بعد از Yes/No و نقطه بعد از فعل (بلافاصله پس از نشستن)
  const commaAt = guided && row === 'yes' ? B.comma : sc.yes + sc.yesD + 1;
  const commaProgress = show ? seg(frame, commaAt, commaAt + 9) : 0;
  const periodAt = row === 'no' ? sc.not + sc.notD + 1 : sc.verbLand + 1;
  const periodProgress = show ? seg(frame, periodAt, periodAt + 9) : 0;

  const rowBuildAt = guided ? (row === 'yes' ? B.yesNoIntro : B.negIntro) : s.from;
  if (guided && frame < rowBuildAt) return null;
  const rowEnter = guided ? ease(seg(frame, rowBuildAt, rowBuildAt + 16)) : 1;
  const guidedYesFade = guided && row === 'yes' ? 1 - 0.84 * ease(seg(frame, B.negIntro, B.negQ + 18)) : 1;
  const ripples = show
    ? [sc.yes + sc.yesD, sc.pronLand, row === 'no' ? sc.not + sc.notD : sc.verbLand]
    : [undefined, undefined, undefined];
  const rippleColors = [badgeColor, SUBJECT, row === 'no' ? NOT : TOBE];

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity: rowEnter * guidedYesFade,
        transform: `translateY(${(1 - rowEnter) * 46}px)`,
        pointerEvents: 'none',
      }}
    >
      <CardFrame
        y={y}
        h={ROW_H}
        active={visualTarget}
        dim={!visualTarget}
        accent={beforeAnswer ? undefined : target ? badgeColor : undefined}
      >
        <div />
      </CardFrame>
      <div
        style={{
          position: 'absolute',
          left: 108,
          top: y,
          transform: `translate(-50%,-50%) scale(${pop(frame, s.from)})`,
          fontFamily: FONT,
          fontSize: 33,
          fontWeight: 900,
          color: '#FFFFFF',
          background: badgeColor,
          border: `5px solid ${INK}`,
          borderRadius: 999,
          padding: '1px 16px 5px',
          boxShadow: '0 4px 0 rgba(16,35,63,0.28)',
          opacity: visualTarget ? 1 : 0.48,
          zIndex: 25,
          whiteSpace: 'nowrap',
        }}
      >
        {row === 'yes' ? 'مثبت' : 'منفی'}
      </div>
      {SLOT_X.map((x, i) => (
        <Slot
          key={i}
          x={x}
          y={y}
          w={SLOT_W[i]}
          active={visualTarget}
          highlight={!beforeAnswer && (hlCol === i || flyingCol === i)}
          rippleAt={ripples[i]}
          rippleColor={rippleColors[i]}
          frame={frame}
        />
      ))}
      {show && (
        <>
          {/* ورود کشویی Yes/No + پاپ کامای استاندارد */}
          {frame >= sc.yes &&
            (() => {
              const u = easeOutBack(seg(frame, sc.yes, sc.yes + sc.yesD));
              const xx = lerp(-85, SLOT_X[0], u) - easeIO(commaProgress) * (COMMA_WIDTH_64 / 2);
              const settling = seg(frame, sc.yes, sc.yes + sc.yesD);
              const tilt = (1 - settling) * -6;
              return (
                <Tok
                  x={xx}
                  y={y}
                  t={row === 'yes' ? 'Yes' : 'No'}
                  c={badgeColor}
                  size={64}
                  rotate={tilt}
                  z={22}
                  suffix=","
                  suffixProgress={commaProgress}
                />
              );
            })()}
          <SwapPairChoreography
            frame={frame}
            sc={sc}
            pronX={pron.cx}
            verbX={verb.cx}
            pronText={s.q[s.pron]}
            verbText={s.q[s.verb]}
            row={row}
            rowY={y}
          />
          {frame >= sc.verbLand && (
            <VerbTok
              x={SLOT_X[2]}
              y={y}
              verb={s.q[s.verb]}
              neg={row === 'no'}
              attached={row === 'no' && frame >= sc.not + sc.notD}
              dockProgress={dockProgress}
              periodProgress={periodProgress}
              settleAt={row === 'no' ? sc.not + sc.notD : sc.verbLand}
              frame={frame}
            />
          )}
          {row === 'no' && <NotTok frame={frame} at={sc.not} dur={sc.notD} rowY={y} verb={s.q[s.verb]} />}
          {row === 'yes' && guided && frame >= B.yesRule && frame < B.negIntro && (
            <div
              style={{
                position: 'absolute',
                left: SLOT_X[2],
                top: y,
                width: SLOT_W[2],
                height: 108,
                transform: `translate(-50%,-50%) scale(${1 + 0.03 * Math.sin(frame * 0.25)})`,
                border: `7px solid ${GREEN}`,
                borderRadius: 26,
                boxShadow: '0 0 0 6px rgba(0,166,81,0.22)',
                boxSizing: 'border-box',
                zIndex: 29,
              }}
            />
          )}
          {row === 'yes' &&
            guided &&
            frame >= B.yesNoContr &&
            frame < B.negIntro &&
            (() => {
              const t = seg(frame, B.yesNoContr, B.negIntro - 4);
              const hit = t >= 0.42;
              const x = !hit
                ? lerp(875, 796, easeIO(t / 0.42))
                : lerp(796, 886, easeOutBack((t - 0.42) / 0.58));
              const k = !hit ? 1 : Math.max(0.35, 1 - 0.65 * ease((t - 0.42) / 0.58));
              const op = !hit ? 1 : 1 - seg(t, 0.72, 1);
              return (
                <>
                  {hit && t < 0.75 && (
                    <div
                      style={{
                        position: 'absolute',
                        left: 760,
                        top: y,
                        width: 14,
                        height: 96,
                        transform: `translate(-50%,-50%) scaleY(${1 + (t - 0.42) * 0.4})`,
                        borderRadius: 999,
                        background: GREEN,
                        opacity: 1 - (t - 0.42) / 0.33,
                        zIndex: 57,
                      }}
                    />
                  )}
                  <Tok x={x} y={y} t="n't" c={NOT} size={60} scale={k} opacity={op} rotate={hit ? 14 : -4} z={58} />
                </>
              );
            })()}
        </>
      )}
    </div>
  );
};

// تیتر استیکری + نشانگر شمارنده سری تمرین (۱ / ۴، ۲ / ۴، ...)
const Title: React.FC<{ frame: number; label: string; popAt: number; seriesLabel?: string }> = ({
  frame,
  label,
  popAt,
  seriesLabel,
}) => (
  <div
    style={{
      position: 'absolute',
      top: 196,
      right: 290,
      display: 'flex',
      flexDirection: 'row-reverse',
      alignItems: 'center',
      gap: 12,
      zIndex: 40,
    }}
  >
    <div
      style={{
        transform: `rotate(-1.8deg) scale(${pop(frame, popAt, 16)})`,
        background: 'linear-gradient(180deg, #FFFFFF 0%, #FFF7FB 100%)',
        border: `7px solid ${INK}`,
        borderRadius: 28,
        padding: '3px 28px 9px',
        boxShadow: `0 6px 0 ${PINK}, 10px 12px 0 rgba(16,35,63,0.28)`,
        fontFamily: FONT,
        fontSize: 56,
        fontWeight: 900,
        color: INK,
        direction: 'rtl',
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </div>
    {seriesLabel && (
      <div
        dir="rtl"
        style={{
          transform: `rotate(2deg) scale(${pop(frame, popAt, 14)})`,
          background: YELLOW,
          border: `6px solid ${INK}`,
          borderRadius: 999,
          padding: '6px 18px 10px',
          boxShadow: '0 5px 0 rgba(16,35,63,0.28)',
          fontFamily: FONT,
          fontSize: 34,
          fontWeight: 900,
          color: INK,
          whiteSpace: 'nowrap',
        }}
      >
        {seriesLabel}
      </div>
    )}
  </div>
);

// نوار پیشرفت آرام در مکث جواب‌دادن، بدون شمارش معکوس و فشار زمانی
const PauseBar: React.FC<{ frame: number; s: Seg }> = ({ frame, s }) => {
  if (!s.predict || !s.answerAt || frame < s.answerAt - 109 || frame >= s.answerAt - 34) return null;
  const enter = ease(seg(frame, s.answerAt - 109, s.answerAt - 101));
  return (
    <div
      dir="rtl"
      style={{
        position: 'absolute',
        left: CX,
        top: 1368,
        transform: `translate(-50%,-50%) scale(${0.92 + 0.08 * enter})`,
        opacity: enter,
        background: '#FFFFFF',
        border: `5px solid ${INK}`,
        borderRadius: 999,
        padding: '2px 30px 8px',
        fontFamily: FONT,
        fontSize: 34,
        fontWeight: 900,
        color: INK,
        whiteSpace: 'nowrap',
        boxShadow: '0 4px 0 rgba(16,35,63,0.28)',
        zIndex: 35,
      }}
    >
      نوبت تو
    </div>
  );
};

// نوار فرمول هم‌عرض کارت‌های ۷۲۰px؛ هر چیپ فقط با گفته‌شدن بخش خودش ساخته می‌شود
const FormulaStrip: React.FC<{ frame: number }> = ({ frame }) => {
  const guidedSec = frame >= B.yesNoIntro && frame < B.intro;
  const thereSec = frame >= B.thereYesNo && frame < B.therePred;
  const summarySec = frame >= B.summary && frame < B.comment;
  if (!guidedSec && !thereSec && !summarySec) return null;
  const chips = guidedSec
    ? [
        { t: 'Yes / No', en: true, c: INK, at: B.yesNoIntro },
        { t: '،', en: false, c: INK, at: B.comma },
        { t: 'همان ضمیر', en: false, c: SUBJECT, at: B.returnRule },
        { t: 'همان فعل to be', en: false, c: TOBE, at: B.returnRule },
      ]
    : thereSec
      ? [
          { t: 'Yes / No', en: true, c: INK, at: B.thereYesNo },
          { t: '،', en: false, c: INK, at: B.thereComma },
          { t: 'there', en: true, c: SUBJECT, at: B.therePron },
          { t: 'همان فعل to be', en: false, c: TOBE, at: B.thereVerbSay },
        ]
      : [
          { t: 'Yes / No', en: true, c: INK, at: B.summary },
          { t: '،', en: false, c: INK, at: B.sumComma },
          { t: 'ضمیر یا there', en: false, c: SUBJECT, at: B.sumPron },
          { t: 'همان فعل to be', en: false, c: TOBE, at: B.sumVerb },
        ];
  const hl = chips.reduce((acc, c, i) => (frame >= c.at ? i : acc), -1);
  return (
    <div
      dir="ltr"
      style={{
        position: 'absolute',
        left: CX,
        top: 1368,
        transform: 'translate(-50%,-50%)',
        display: 'flex',
        gap: 6,
        alignItems: 'center',
        zIndex: 35,
      }}
    >
      {chips.map((c, i) => {
        const appear = easeOutBack(seg(frame, c.at, c.at + 14));
        const visible = frame >= c.at;
        return (
          <React.Fragment key={c.t + i}>
            {i > 0 && (
              <span
                style={{
                  fontFamily: EN,
                  fontSize: 34,
                  fontWeight: 700,
                  color: '#FFFFFF',
                  textShadow: '0 2px 0 rgba(16,35,63,0.4)',
                  opacity: visible ? 1 : 0,
                }}
              >
                +
              </span>
            )}
            <span
              dir={c.en ? 'ltr' : 'rtl'}
              style={{
                fontFamily: c.en ? EN : FONT,
                fontSize: summarySec && i === 1 ? 26 : 30,
                fontWeight: 900,
                color: c.c,
                background: hl === i ? YELLOW : '#FFFDF5',
                border: `5px solid ${INK}`,
                borderRadius: 20,
                padding: '2px 13px 6px',
                whiteSpace: 'nowrap',
                boxShadow: hl === i ? '0 5px 0 #1A355E' : '0 4px 0 rgba(16,35,63,0.28)',
                opacity: visible ? 1 : 0,
                transform: `scale(${visible ? (0.7 + 0.3 * appear) * (hl === i ? 1.07 : 1) : 0.7}) translateY(${hl === i ? -3 : 0}px)`,
              }}
            >
              {c.t}
            </span>
          </React.Fragment>
        );
      })}
    </div>
  );
};

// کارت پایان جشنواره‌ای با انتقال نرم مسکات و صفر سرریز
const Ending: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < B.next) return null;
  const bye = frame >= B.bye;
  const cardEnter = popSpring(frame, B.next, 18);
  const byeT = easeIO(seg(frame, B.bye, B.bye + 16));
  const chips = [
    { t: 'you', en: true, at: B.youChip },
    { t: 'اسم‌ها', en: false, at: B.namesChip },
  ];
  const cardY = 668 + Math.sin(frame * 0.1) * 6;
  const mascotStep = easeIO(seg(frame, B.next, B.youChip)) * 90 + easeIO(seg(frame, B.follow, B.bye)) * 120;
  const mascotX = lerp(190 + mascotStep, CX, byeT);
  const mascotScale = lerp(0.6, 0.72, byeT);
  const mascotY = lerp(1356, 1342, byeT) + Math.sin(frame * 0.14) * (bye ? 4 : 6);

  return (
    <>
      {bye && (
        <Svg zIndex={12}>
          <g transform={`translate(${CX} ${cardY}) rotate(${frame * 0.45})`} opacity={0.2 * ease(seg(frame, B.bye, B.bye + 14))}>
            {Array.from({ length: 12 }).map((_, i) => (
              <polygon
                key={i}
                points="0,0 -44,-560 44,-560"
                fill={i % 2 === 0 ? YELLOW : '#FFFFFF'}
                transform={`rotate(${i * 30})`}
              />
            ))}
          </g>
        </Svg>
      )}

      <div
        style={{
          position: 'absolute',
          left: CX,
          top: cardY,
          width: 720,
          height: 560,
          transform: `translate(-50%,-50%) scale(${cardEnter})`,
          background: 'linear-gradient(180deg, #FFFDF7 0%, #FFF4DC 100%)',
          border: `8px solid ${INK}`,
          borderRadius: 42,
          boxShadow: '0 10px 0 #1A355E, 14px 22px 0 rgba(16,35,63,0.34), inset 0 5px 0 rgba(255,255,255,0.9)',
          boxSizing: 'border-box',
          zIndex: 20,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          padding: '22px 26px',
        }}
      >
        {!bye ? (
          <>
            <div style={{ fontFamily: FONT, fontSize: 52, fontWeight: 900, color: INK, direction: 'rtl', transform: `scale(${pop(frame, B.next)})` }}>
              قسمت بعد
            </div>
            <div dir="ltr" style={{ display: 'flex', gap: 14, alignItems: 'center', justifyContent: 'center', marginTop: 4 }}>
              {chips.map((c, i) => (
                <React.Fragment key={c.t}>
                  {i > 0 && (
                    <span
                      style={{
                        fontFamily: EN,
                        fontSize: 48,
                        fontWeight: 700,
                        color: COMP,
                        opacity: frame >= c.at - 8 ? 1 : 0,
                        transform: `scaleX(${ease(seg(frame, c.at - 8, c.at + 6))})`,
                      }}
                    >
                      →
                    </span>
                  )}
                  <span
                    dir={c.en ? 'ltr' : 'rtl'}
                    style={{
                      position: 'relative',
                      fontFamily: c.en ? EN : FONT,
                      fontSize: 48,
                      fontWeight: 800,
                      color: INK,
                      background: 'linear-gradient(180deg, #EAF9FF 0%, #CBEFFF 100%)',
                      border: `6px solid ${INK}`,
                      borderRadius: 24,
                      padding: '4px 26px 8px',
                      boxShadow: '0 5px 0 rgba(16,35,63,0.22)',
                      opacity: frame >= c.at ? 1 : 0,
                      transform: `translateY(${(1 - easeOutBack(seg(frame, c.at, c.at + 16))) * -36 + Math.sin(frame * 0.18 + i * Math.PI) * 5}px) scale(${pop(frame, c.at)})`,
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        top: -22,
                        right: -16,
                        width: 42,
                        height: 42,
                        borderRadius: '50%',
                        background: YELLOW,
                        border: `5px solid ${INK}`,
                        fontFamily: FONT,
                        fontSize: 27,
                        fontWeight: 900,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {['۱', '۲'][i]}
                    </span>
                    {c.t}
                  </span>
                </React.Fragment>
              ))}
            </div>
            <div
              style={{
                fontFamily: FONT,
                fontSize: 42,
                fontWeight: 900,
                color: INK,
                direction: 'rtl',
                opacity: frame >= B.nextQ ? 1 : 0,
                transform: `scale(${pop(frame, B.nextQ)})`,
              }}
            >
              تو جواب چی می‌شن؟
            </div>
            <div
              dir="ltr"
              style={{
                fontFamily: EN,
                fontSize: 66,
                fontWeight: 700,
                color: SUBJECT,
                background: 'linear-gradient(180deg, #FFE066 0%, #FFC400 100%)',
                border: `7px solid ${INK}`,
                borderRadius: 30,
                padding: '4px 34px 10px',
                boxShadow: '0 6px 0 rgba(16,35,63,0.26)',
                opacity: frame >= B.follow ? 1 : 0,
                transform: `scale(${pop(frame, B.follow) * (1 + 0.025 * Math.sin(frame * 0.25))}) rotate(${Math.sin(frame * 0.14) * 1.2}deg)`,
              }}
            >
              @Prospect.pro
            </div>
            <div
              style={{
                fontFamily: FONT,
                fontSize: 44,
                fontWeight: 900,
                color: INK,
                direction: 'rtl',
                opacity: frame >= B.follow + 14 ? 1 : 0,
                transform: `translateY(${(1 - ease(seg(frame, B.follow + 14, B.follow + 28))) * 22}px) scale(${pop(frame, B.follow + 14)})`,
              }}
            >
              لایک و فالو یادت نره
            </div>
          </>
        ) : (
          <div
            style={{
              fontFamily: FONT,
              fontSize: 126,
              fontWeight: 900,
              color: INK,
              direction: 'rtl',
              transform: `scale(${pop(frame, B.bye, 18) * (1 + 0.035 * Math.sin(frame * 0.28))}) rotate(${Math.sin(frame * 0.18) * 1.8}deg)`,
              textShadow: `0 6px 0 ${YELLOW}`,
            }}
          >
            می‌بینمت!
          </div>
        )}
      </div>

      <Svg zIndex={22}>
        {Array.from({ length: 12 }).map((_, j) => {
          const ang = frame * 0.032 + (j / 12) * Math.PI * 2;
          const r = 7 + 3 * Math.sin(frame * 0.14 + j * 1.1);
          return (
            <circle
              key={j}
              cx={CX + Math.cos(ang) * 394}
              cy={cardY + Math.sin(ang) * 298}
              r={r}
              fill={[YELLOW, PINK, SKY, '#FFFFFF'][j % 4]}
              opacity={0.9}
            />
          );
        })}
      </Svg>

      {bye && (
        <Svg zIndex={24}>
          {Array.from({ length: 20 }).map((_, j) => {
            const t = ease(seg(frame, B.bye, B.bye + 26));
            const ang = (j / 20) * Math.PI * 2 + 0.12;
            const dist = 1 + (j % 3) * 0.18;
            const cx = CX + Math.cos(ang) * 340 * t * dist;
            const cy = cardY + Math.sin(ang) * 255 * t * dist + t * t * 34;
            return (
              <rect
                key={j}
                x={cx - 8}
                y={cy - 13}
                width={16}
                height={26}
                rx={6}
                fill={[YELLOW, PINK, SKY, GREEN][j % 4]}
                opacity={1 - t * 0.55}
                transform={`rotate(${t * (j % 2 === 0 ? 180 : -180) + j * 25} ${cx} ${cy})`}
              />
            );
          })}
        </Svg>
      )}

      <Svg zIndex={30}>
        <MascotCharacter
          x={mascotX}
          y={mascotY}
          scale={mascotScale}
          frame={frame + 40}
          emotion="happy"
          pose={bye ? 'celebrate' : 'point'}
          look="center"
          hoodieColor="#243B6B"
        />
      </Svg>
    </>
  );
};


// نشانه تصمیم Yes/No: یکی است/نیست و هست/نیست، هم‌زمان با همان بخش توضیح
const DecisionPill: React.FC<{ frame: number }> = ({ frame }) => {
  const items: { from: number; to: number; text: string; c: string }[] = [
    { from: B.decisionSame, to: B.decisionDiff, text: 'یکی است ← Yes', c: YES },
    { from: B.decisionDiff, to: B.yesNoIntro, text: 'یکی نیست ← No', c: NO },
    { from: B.negQ, to: B.guidedNoFa, text: 'یکی نیست ← No', c: NO },
    { from: B.thereExists, to: B.thereAbsent, text: 'هست ← Yes', c: YES },
    { from: B.thereAbsent, to: B.tg1q, text: 'نیست ← No', c: NO },
  ];
  const it = items.find((x) => frame >= x.from && frame < x.to);
  if (!it) return null;
  return (
    <div
      dir="rtl"
      style={{
        position: 'absolute', left: CX, top: SIGN_Y + 124,
        transform: `translate(-50%,-50%) scale(${pop(frame, it.from, 12)})`,
        background: '#FFFFFF', border: `6px solid ${it.c}`, borderRadius: 999,
        padding: '2px 28px 8px', fontFamily: FONT, fontSize: 38, fontWeight: 900,
        color: INK, whiteSpace: 'nowrap', boxShadow: '0 5px 0 rgba(16,35,63,0.28)', zIndex: 36,
      }}
    >
      {it.text}
    </div>
  );
};

// بخش آموزش راهنما
const Guided: React.FC<{ frame: number; s: Seg }> = ({ frame, s }) => {
  const decl = qLayout(['She', 'is', 'a', 'student.']);
  const ques = qLayout(s.q);
  const swapT = easeIO(seg(frame, B.swapMove + 20, B.question));
  const swapV = easeIO(seg(frame, B.swapMove, B.question - 20));
  const sheX = lerp(decl[0].cx, ques[1].cx, swapT);
  const isX = lerp(decl[1].cx, ques[0].cx, swapV);
  const arcShe = Math.sin(swapT * Math.PI);
  const arcIs = Math.sin(swapV * Math.PI);

  const label =
    frame < B.swap
      ? 'جمله خبری'
      : frame < B.answerIntro
        ? 'سؤال'
        : frame < B.negIntro
          ? 'جواب کوتاه'
          : 'جواب منفی';
  const labelPopAt =
    frame < B.swap
      ? 0
      : frame < B.answerIntro
        ? B.swap
        : frame < B.negIntro
          ? B.answerIntro
          : B.negIntro;

  // ساخت قدم‌به‌قدم جمله خبری هم‌زمان با توضیح: هر توکن فقط با گفته‌شدن قدم خودش وارد می‌شود
  const declStarts = [B.declPron, B.declVerb, B.declComp];
  const declLands = [B.declVerb - 4, B.declComp - 4, B.declEn - 4];
  const declStep =
    frame < B.declPron ? -1 : frame < B.declVerb ? 0 : frame < B.declComp ? 1 : 2;
  const entryU = (start: number, land: number) => easeSine(seg(frame, start, land));
  const sheEntry = entryU(B.declPron, declLands[0]);
  const isEntry = entryU(B.declVerb, declLands[1]);
  const landPulse = (land: number) =>
    frame >= land && frame < land + 14
      ? 1 + Math.sin(seg(frame, land, land + 14) * Math.PI) * 0.07
      : 1;
  const compCx = (decl[2].cx - decl[2].w / 2 + decl[3].cx + decl[3].w / 2) / 2;
  const compW = decl[3].cx + decl[3].w / 2 - (decl[2].cx - decl[2].w / 2);
  const declSlots = [
    { x: decl[0].cx, w: decl[0].w + 34, label: 'ضمیر یا فاعل', c: SUBJECT },
    { x: decl[1].cx, w: decl[1].w + 34, label: 'فعل to be', c: TOBE },
    { x: compCx, w: compW + 30, label: 'ادامه جمله', c: COMP },
  ];

  const compOut = ease(seg(frame, B.negQ, B.negQ + 22));
  const compIn = easeOutBack(seg(frame, B.negQ + 10, B.negQ + 34));

  return (
    <>
      <Title frame={frame} label={label} popAt={labelPopAt} />
      {frame < B.question ? (
        <Svg zIndex={18}>
          <defs>
            <linearGradient id="p8single-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F0F8FF" />
              <stop offset="100%" stopColor="#D6ECFF" />
            </linearGradient>
            <clipPath id="p8single-clip">
              <rect x={CX - 186} y={SIGN_Y - SIGN_H / 2 + 4} width={372} height={SIGN_H - 8} rx={26} />
            </clipPath>
          </defs>
          <g transform={`translate(${CX} ${SIGN_Y}) scale(${pop(frame, 8)}) translate(${-CX} ${-SIGN_Y})`}>
            <rect x={CX - 190 + 7} y={SIGN_Y - SIGN_H / 2 + 9} width={380} height={SIGN_H} rx={30} fill={INK} opacity={0.28} />
            <rect x={CX - 190} y={SIGN_Y - SIGN_H / 2} width={380} height={SIGN_H} rx={30} fill="url(#p8single-bg)" stroke={INK} strokeWidth={7} />
            <g clipPath="url(#p8single-clip)">
              <ellipse cx={CX - 48} cy={SIGN_Y - SIGN_H / 2 + 10} rx={120} ry={34} fill="#FFFFFF" opacity={0.55} />
              <ellipse cx={CX} cy={SIGN_Y + SIGN_H / 2 + 8} rx={216} ry={58} fill="#B3DBFF" opacity={0.48} />
              <SignIcon kind="girlStudent" x={CX} y={SIGN_Y - 18} frame={frame} />
            </g>
            <rect x={CX - 72} y={SIGN_Y + 38} width={144} height={42} rx={21} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
            <text x={CX} y={SIGN_Y + 69} textAnchor="middle" fontFamily={FONT} fontSize={30} fontWeight={900} fill={INK}>
              واقعیت
            </text>
          </g>
        </Svg>
      ) : (
        <Sign
          frame={frame}
          skipEnterA
          askedChangeAt={B.negQ}
          s={{ ...s, from: B.question, actual: 'girlStudent', asked: frame >= B.negQ || (frame >= B.decisionDiff && frame < B.yesNoIntro) ? 'teacher' : 'student' }}
        />
      )}

      <DecisionPill frame={frame} />
      <CardFrame y={QY} h={Q_H} active>
        <div />
      </CardFrame>

      {frame >= B.swap && frame < B.question + 10 && (
        <Svg zIndex={26}>
          <path
            d={`M${decl[1].cx} ${QY - 40} Q${(decl[1].cx + ques[0].cx) / 2} ${QY - 108} ${ques[0].cx} ${QY - 40}`}
            fill="none"
            stroke={TOBE}
            strokeWidth={6}
            strokeDasharray="6 14"
            strokeDashoffset={-frame * 1.4}
            strokeLinecap="round"
            opacity={0.72}
          />
          <path
            d={`M${decl[0].cx} ${QY + 40} Q${(decl[0].cx + ques[1].cx) / 2} ${QY + 108} ${ques[1].cx} ${QY + 40}`}
            fill="none"
            stroke={SUBJECT}
            strokeWidth={6}
            strokeDasharray="6 14"
            strokeDashoffset={frame * 1.4}
            strokeLinecap="round"
            opacity={0.72}
          />
        </Svg>
      )}

      {frame < B.swap + 16 &&
        declSlots.map((slot, i) => {
          if (frame < declStarts[i]) return null;
          const appear = ease(seg(frame, declStarts[i], declStarts[i] + 8));
          const fadeOut = 1 - seg(frame, B.swap, B.swap + 16);
          const active = declStep === i && frame < B.declEn;
          return (
            <React.Fragment key={slot.label}>
              <div
                style={{
                  position: 'absolute',
                  left: slot.x,
                  top: QY,
                  width: slot.w,
                  height: 104,
                  transform: `translate(-50%,-50%) scale(${0.94 + 0.06 * appear})`,
                  border: `${active ? 7 : 5}px dashed ${slot.c}`,
                  borderRadius: 26,
                  background: withAlpha(slot.c, active ? 0.14 : 0.07),
                  boxShadow: active ? `0 0 0 6px ${withAlpha(slot.c, 0.2)}` : undefined,
                  opacity: appear * fadeOut,
                  pointerEvents: 'none',
                  zIndex: 23,
                }}
              />
              <div
                dir="rtl"
                style={{
                  position: 'absolute',
                  left: slot.x,
                  top: QY + 102,
                  transform: `translate(-50%,-50%) scale(${0.9 + 0.1 * appear})`,
                  fontFamily: FONT,
                  fontSize: 29,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  background: slot.c,
                  border: `4px solid ${INK}`,
                  borderRadius: 999,
                  padding: '0 16px 5px',
                  whiteSpace: 'nowrap',
                  opacity: appear * fadeOut * (active ? 1 : 0.82),
                  zIndex: 24,
                }}
              >
                {slot.label}
              </div>
            </React.Fragment>
          );
        })}

      {decl.map((tok, i) => {
        if (i < 2) return null;
        const compStart = B.declComp + (i - 2) * 8;
        const compLand = i === 2 ? B.declEn - 12 : B.declEn - 4;
        const enter = easeSine(seg(frame, compStart, compLand));
        if (enter <= 0) return null;
        if (i === 3 && frame >= B.negQ) {
          return (
            <React.Fragment key={i}>
              {compOut < 1 && (
                <Tok
                  x={tok.cx + compOut * 86}
                  y={QY + compOut * 74}
                  t="student?"
                  c={COMP}
                  size={tok.size}
                  scale={1 - compOut * 0.4}
                  rotate={compOut * 12}
                  opacity={1 - compOut}
                />
              )}
              {compIn > 0 && (
                <Tok
                  x={tok.cx}
                  y={QY - (1 - compIn) * 68}
                  t="teacher?"
                  c={COMP}
                  size={tok.size}
                  scale={0.7 + 0.3 * compIn}
                />
              )}
            </React.Fragment>
          );
        }
        return (
          <Tok
            key={i}
            x={tok.cx + (1 - enter) * 300}
            y={QY - Math.sin(enter * Math.PI) * 56}
            t={frame >= B.question && i === 3 ? 'student?' : tok.t}
            c={COMP}
            size={tok.size}
            scale={(0.88 + 0.12 * enter) * landPulse(compLand)}
            opacity={seg(frame, compStart, compStart + 7)}
          />
        );
      })}

      {(() => {
        const guidedYesSc = swapSchedule(s, 'yes');
        const guidedNoSc = swapSchedule(s, 'no');
        const liftTriggers = frame < B.negQ ? [guidedYesSc.liftStart] : [guidedNoSc.liftStart];
        const shePulse = copyPulseScale(frame, liftTriggers);
        const isPulse = copyPulseScale(frame, liftTriggers);
        const sheOpacity = copySourceOpacity(frame, liftTriggers);
        const isOpacity = copySourceOpacity(frame, liftTriggers);
        return (
          <>
            <CopySourceHalo frame={frame} x={ques[1].cx} y={QY} w={ques[1].w} c={SUBJECT} triggers={liftTriggers} />
            <CopySourceHalo frame={frame} x={ques[0].cx} y={QY} w={ques[0].w} c={TOBE} triggers={liftTriggers} />
            <Tok
              x={sheX - (1 - sheEntry) * 300}
              y={QY + arcShe * 112 + (1 - sheEntry) * 130 - Math.sin(sheEntry * Math.PI) * 40}
              t={swapT < 0.5 ? 'She' : 'she'}
              c={SUBJECT}
              size={ques[1].size}
              scale={(0.88 + 0.12 * sheEntry + arcShe * 0.08) * shePulse * landPulse(declLands[0])}
              opacity={sheOpacity * seg(frame, B.declPron, B.declPron + 7)}
            />
            <Tok
              x={isX}
              y={QY - arcIs * 112 - (1 - isEntry) * 190}
              t={swapV < 0.5 ? 'is' : 'Is'}
              c={TOBE}
              size={ques[0].size}
              scale={(0.88 + 0.12 * isEntry + arcIs * 0.08) * isPulse * landPulse(declLands[1])}
              opacity={isOpacity * seg(frame, B.declVerb, B.declVerb + 7)}
            />
          </>
        );
      })()}

      <AnswerRow frame={frame} s={s} row="yes" />
      <AnswerRow frame={frame} s={s} row="no" />
      <FormulaStrip frame={frame} />
    </>
  );
};

export const ScenePart8: React.FC = () => {
  const frame = useCurrentFrame();
  const s = SEGS.find((x) => frame >= x.from && frame < x.to) ?? SEGS[SEGS.length - 1];
  const prev = SEGS[SEGS.indexOf(s) - 1];
  const sameQ = prev && prev.q.join(' ') === s.q.join(' ');
  const q = qLayout(s.q);
  const pulsePron = s.from === B.summary && frame >= B.sumPron && frame < B.sumYes;
  const pulseVerb = s.from === B.summary && frame >= B.sumVerb && frame < B.sumYes;

  return (
    <CameraRig
      keyframes={CAMERA_KEYFRAMES}
      handheld={0.22}
      handheldSeed={8}
      impacts={CAMERA_IMPACTS}
      originX="40%"
      originY="47%"
    >
      <AbsoluteFill style={{ overflow: 'hidden' }}>
        <Bg frame={frame} />
        {frame < B.intro ? (
          <Guided frame={frame} s={SEGS[0]} />
        ) : (
          frame < B.next && (
            <>
              <Title frame={frame} label={s.label} popAt={s.from} seriesLabel={s.seriesLabel} />
              <Sign frame={frame} s={s} blank={Boolean(s.blank)} />
              <DecisionPill frame={frame} />
              <CardFrame y={QY} h={Q_H} active>
                <div />
              </CardFrame>
              {!s.blank && q.map((tok, i) => {
                const at = s.from + i * 3;
                const enter = sameQ ? 1 : easeOutBack(seg(frame, at, at + 10));
                if (enter <= 0) return null;
                const pulse = (i === s.pron && pulsePron) || (i === s.verb && pulseVerb);
                const scYes = swapSchedule(s, 'yes');
                const scNo = swapSchedule(s, 'no');

                const copyTriggersFor = (): number[] => {
                  if (s.pol === 'both') return [scYes.liftStart, scNo.liftStart];
                  if (s.pol === 'yes') return [scYes.liftStart];
                  if (s.pol === 'no') return [scNo.liftStart];
                  return [];
                };
                const copyTriggers =
                  i === s.pron || i === s.verb ? copyTriggersFor() : [];
                const copyScale = copyPulseScale(frame, copyTriggers);
                const tokOpacity = copySourceOpacity(frame, copyTriggers);
                const showPreYellow = pulse && !copyTriggers.some((t) => frame >= t);
                const k = (0.9 + 0.1 * enter) * (showPreYellow ? 1 + 0.07 * Math.sin(frame * 0.4) : 1) * copyScale;
                const tokColor = tokenColor(s, i);

                return (
                  <React.Fragment key={i}>
                    {copyTriggers.length > 0 && (
                      <CopySourceHalo
                        frame={frame}
                        x={tok.cx}
                        y={QY}
                        w={tok.w}
                        c={tokColor}
                        triggers={copyTriggers}
                      />
                    )}
                    {showPreYellow && (
                      <div
                        style={{
                          position: 'absolute',
                          left: tok.cx,
                          top: QY,
                          width: tok.w + 22,
                          height: 100,
                          transform: `translate(-50%,-50%) scale(${1 + 0.03 * Math.sin(frame * 0.35)})`,
                          border: `7px solid ${YELLOW}`,
                          borderRadius: 26,
                          boxShadow: '0 0 0 5px rgba(255,196,0,0.24)',
                          zIndex: 29,
                        }}
                      />
                    )}
                    <Tok
                      x={tok.cx}
                      y={QY - (1 - enter) * 48}
                      t={tok.t}
                      c={tokColor}
                      size={tok.size}
                      scale={k}
                      opacity={tokOpacity}
                    />
                  </React.Fragment>
                );
              })}
              <AnswerRow frame={frame} s={s} row="yes" />
              <AnswerRow frame={frame} s={s} row="no" />
              <PauseBar frame={frame} s={s} />
              <FormulaStrip frame={frame} />
            </>
          )
        )}
        <Ending frame={frame} />
      </AbsoluteFill>
    </CameraRig>
  );
};
