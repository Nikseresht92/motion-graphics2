import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { CameraImpact, CameraKeyframe, CameraRig, MascotCharacter, rangeMap, withAlpha } from '../../../engine';
import { G9P8V3_BEATS as B } from '../storyboard';
import { Svg, V3Bg, V3SignIcon } from './Visuals';

// v3 — ارتقای کامل استودیویی (زبان بصری شیشه‌ای-پورسلین، سایه‌های واقعی چندلایه،
// موشن‌بلور اکودار در تعویض، روبان‌های نوری گرادیان، نورافکن‌های صحنه و جلوه‌های سینمایی)
// بدون تغییر در زمان‌بندی تأییدشده یا محدوده درسی قسمت ۸ (بدون you و اسم‌ها).

const INK = '#0D1F38';
const SUBJECT = '#2563EB';
const TOBE = '#E11D48';
const NOT = '#7C3AED';
const COMP = '#92400E';
const YES = '#059669';
const NO = '#7E22CE';
const YELLOW = '#FBBF24';
const GREEN = '#10B981';
const SKY = '#0EA5E9';
const PINK = '#EC4899';
const FONT = "'Vazirmatn',system-ui,sans-serif";
const EN = "'Andika','Vazirmatn',sans-serif";
const CX = 430;

// چیدمان بهینه سینی جواب (width = 760, left = 50..810) با فضای مطمئن برای aren't.
const TRAY_W = 760;
const TRAY_H = 194;
const SLOT_X = [174, 386, 628] as const;
const SLOT_W = [164, 198, 250] as const;
const LANE_P2_OFF = 118;

// عرض واقعی گلیف‌های اندازه‌گیری‌شده از Andika-Bold.ttf
const BASE_WIDTH_60: Record<string, number> = { is: 49.1, are: 98.5 };
const NT_WIDTH_60 = 80.7;
const NOT_O_WIDTH_60 = 34.0;
const NOT_AP_WIDTH_60 = 18.3;
const COMMA_WIDTH_64 = 20.8;
const PERIOD_WIDTH_60 = 20.8;
const PERIOD_WIDTH_72 = 25.0;

const CHAR_WIDTH_74: Record<string, number> = {
  I: 37.8, S: 44.9, A: 53.7, B: 50.0, C: 50.0, D: 53.7, E: 43.8, F: 43.4, G: 53.2, H: 54.7,
  J: 37.2, K: 51.7, L: 40.8, M: 67.0, N: 55.8, O: 54.2, P: 46.1, Q: 55.8, R: 49.9, T: 45.7,
  U: 53.8, V: 52.9, W: 77.1, X: 49.3, Y: 49.3, Z: 45.2,
  a: 45.4, b: 43.9, c: 36.9, d: 45.7, e: 40.1, f: 28.9, g: 42.8, h: 44.6, i: 23.1, j: 24.2,
  k: 41.1, l: 23.1, m: 63.6, n: 45.0, o: 41.9, p: 44.6, q: 43.7, r: 36.0, s: 37.4, t: 32.0,
  u: 45.0, v: 39.9, w: 56.7, x: 42.8, y: 39.7, z: 38.3, '?': 39.4, '.': 25.7, "'": 22.6, ',': 24.0, '-': 32.3,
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
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const pop = (f: number, at: number, dur = 16) => {
  const t = seg(f, at, at + dur);
  return { opacity: t, scale: 0.88 + 0.12 * easeOutBack(t), y: (1 - ease(t)) * 20 };
};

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

const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  { frame: 0, zoom: 1, panX: 0, panY: 0, rotate: 0 },
  { frame: B.hookSpot, zoom: 1.045, panX: 0, panY: 12, rotate: -0.2, easing: 'cinematic' },
  { frame: B.yesBuild, zoom: 1.015, panX: 0, panY: 6, rotate: 0, easing: 'easeInOut' },
  { frame: B.yesRule, zoom: 1.03, panX: 0, panY: 0, rotate: 0, easing: 'easeInOut' },
  { frame: B.noBuild, zoom: 1.015, panX: 0, panY: 6, rotate: 0, easing: 'easeInOut' },
  { frame: B.formula, zoom: 1.02, panX: 0, panY: -4, rotate: 0, easing: 'easeInOut' },
  { frame: B.practiceIntro, zoom: 1.035, panX: 0, panY: -6, rotate: 0.18, easing: 'cinematic' },
  { frame: B.ex0 + 240 * 2, zoom: 1.01, panX: 0, panY: 0, rotate: 0, easing: 'easeInOut' },
  { frame: B.thereIntro, zoom: 1.04, panX: 0, panY: 8, rotate: -0.18, easing: 'cinematic' },
  { frame: B.thereTrap, zoom: 1.05, panX: 0, panY: 0, rotate: 0.2, easing: 'cinematic' },
  { frame: B.thereNo, zoom: 1.015, panX: 0, panY: 4, rotate: 0, easing: 'easeInOut' },
  { frame: B.summary, zoom: 1.01, panX: 0, panY: 0, rotate: 0, easing: 'easeInOut' },
  { frame: B.comment, zoom: 1.035, panX: 0, panY: 10, rotate: -0.2, easing: 'cinematic' },
  { frame: B.next, zoom: 1, panX: 0, panY: 0, rotate: 0, easing: 'easeInOut' },
  { frame: B.bye, zoom: 1.05, panX: 0, panY: -8, rotate: 0, easing: 'easeOut' },
  { frame: B.end, zoom: 1.035, panX: 0, panY: -6, rotate: 0, easing: 'easeInOut' },
];

const CAMERA_IMPACTS: CameraImpact[] = [
  { frame: B.hookSpot + 6, intensity: 4, duration: 9, mode: 'punch' },
  { frame: B.noContr + 10, intensity: 5, duration: 9, frequency: 2.1, mode: 'horizontal' },
  { frame: B.notRule + 42, intensity: 5, duration: 10, mode: 'punch' },
  { frame: B.thereTrap + 8, intensity: 6, duration: 10, frequency: 2.2, mode: 'horizontal' },
  { frame: B.youChip, intensity: 4, duration: 9, mode: 'punch' },
  { frame: B.bye, intensity: 7, duration: 14, frequency: 1.8, mode: 'omni' },
];

type SwapTiming = {
  yes: number;
  yesD: number;
  commaAt: number;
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

const makeTiming = (
  yes: number,
  yesD: number,
  commaAt: number,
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
    commaAt,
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

// زمان‌بندی دقیق و تأییدشده همه صحنه‌ها (صفر هم‌پوشانی)
const SCHEDULES = {
  guidedYes: makeTiming(B.yesWord, 20, B.commaYes, B.pronYes, 20, 10, 38, 10, 20, 20, 6, B.yesWord, 1),
  guidedNo: makeTiming(B.noWord, 20, B.commaNo, B.pronNo, 20, 10, 38, 10, 20, 20, 6, B.notRule, 42),
  thereYes: makeTiming(B.thereYes + 8, 18, B.thereYes + 31, B.thereYes + 44, 16, 6, 30, 6, 15, 15, 4, B.thereYes, 1),
  thereNo: makeTiming(B.thereNo + 6, 18, B.thereNo + 27, B.thereNo + 40, 14, 5, 28, 5, 14, 14, 4, B.thereNo + 134, 28),
  exTiming: (start: number, yes: boolean): SwapTiming => {
    const S = start + 114;
    if (yes) return makeTiming(S, 14, S + 16, S + 6, 14, 5, 28, 5, 14, 14, 4, S + 70, 20);
    return makeTiming(S, 14, S + 14, S + 2, 12, 4, 22, 4, 12, 12, 3, S + 69, 26);
  },
};

const copySourceOpacity = (frame: number, trigger: number) => {
  if (trigger < 0 || frame < trigger) return 1;
  return 1 - 0.78 * ease(seg(frame, trigger, trigger + 10));
};

const copyPulseScale = (frame: number, trigger: number) => {
  if (trigger < 0 || frame < trigger || frame >= trigger + 18) return 1;
  return 1 + Math.sin(((frame - trigger) / 18) * Math.PI) * 0.08;
};

// هاله شیشه‌ای دقیق دور کلمات کپی‌شده/برجسته‌شده
const CopySourceHalo: React.FC<{
  frame: number;
  x: number;
  y: number;
  w: number;
  c: string;
  trigger: number;
  badgeNum?: string;
}> = ({ frame, x, y, w, c, trigger, badgeNum }) => {
  if (trigger < 0 || frame < trigger) return null;
  const age = frame - trigger;
  const enter = ease(clamp01(age / 10));
  const burst = age < 22 ? Math.sin((age / 22) * Math.PI) : 0;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w + 24,
        height: 100,
        transform: `translate(-50%,-50%) scale(${0.92 + 0.08 * enter + burst * 0.05})`,
        border: `2.5px solid ${withAlpha(c, 0.85 * enter)}`,
        borderRadius: 22,
        background: `linear-gradient(180deg, ${withAlpha(c, (0.14 + burst * 0.08) * enter)}, ${withAlpha(c, 0.05 * enter)})`,
        boxShadow: `0 0 ${16 + burst * 18}px ${withAlpha(c, 0.28 * enter)}, inset 0 1px 0 rgba(255,255,255,0.65)`,
        boxSizing: 'border-box',
        pointerEvents: 'none',
        zIndex: 18,
      }}
    >
      {badgeNum && (
        <div
          style={{
            position: 'absolute',
            top: -22,
            left: '50%',
            transform: `translateX(-50%) scale(${easeOutBack(clamp01(age / 12))})`,
            width: 34,
            height: 34,
            borderRadius: '50%',
            background: `linear-gradient(180deg, ${c}, ${c})`,
            border: '2.5px solid #FFFFFF',
            color: '#FFFFFF',
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: 20,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: `0 6px 14px ${withAlpha(c, 0.45)}`,
          }}
        >
          {badgeNum}
        </div>
      )}
    </div>
  );
};

// نوار پیشرفت فصلی فوق‌ظریف با حس Keynote در بالای کادر
const ChapterProgressBar: React.FC<{ frame: number }> = ({ frame }) => {
  const total = B.end;
  const pct = clamp01(frame / total) * 100;
  const marks = [
    { at: B.hook, end: B.yesBuild, label: 'ترفند' },
    { at: B.yesBuild, end: B.practiceIntro, label: 'قانون' },
    { at: B.practiceIntro, end: B.thereIntro, label: 'تمرین' },
    { at: B.thereIntro, end: B.summary, label: 'there' },
    { at: B.summary, end: B.end + 1, label: 'خلاصه' },
  ];
  return (
    <div
      style={{
        position: 'absolute',
        left: CX,
        top: 64,
        width: 680,
        transform: 'translateX(-50%)',
        pointerEvents: 'none',
        zIndex: 60,
      }}
    >
      <div
        style={{
          position: 'relative',
          height: 8,
          borderRadius: 999,
          background: 'rgba(255,255,255,0.18)',
          backdropFilter: 'blur(6px)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: '100%',
            background: 'linear-gradient(90deg, #34D399, #FDE047, #FFFFFF)',
            boxShadow: '0 0 12px rgba(253,224,71,0.7)',
            borderRadius: 999,
          }}
        />
        {marks.slice(1).map((m) => (
          <div
            key={m.label}
            style={{
              position: 'absolute',
              left: `${(m.at / total) * 100}%`,
              top: 0,
              bottom: 0,
              width: 2,
              background: 'rgba(15,23,42,0.55)',
            }}
          />
        ))}
      </div>
      {/* توزیع یکنواخت برچسب‌ها تا «ترفند» و «قانون» هرگز روی هم نیفتند */}
      <div
        dir="rtl"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 8,
          padding: '0 4px',
        }}
      >
        {marks.map((m) => {
          const isCurrent = frame >= m.at && frame < m.end;
          const isDone = frame >= m.end;
          return (
            <div
              key={m.label}
              style={{
                fontFamily: m.label === 'there' ? EN : FONT,
                fontSize: 19,
                fontWeight: isCurrent ? 900 : 700,
                color: isCurrent ? '#FDE047' : isDone ? 'rgba(255,255,255,0.88)' : 'rgba(255,255,255,0.48)',
                textShadow: isCurrent ? '0 0 10px rgba(253,224,71,0.5)' : '0 1px 4px rgba(0,0,0,0.4)',
                whiteSpace: 'nowrap',
              }}
            >
              {m.label}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// بج بالای صحنه با طراحی شیشه‌ای مدرن (حذف دورخط ضخیم کارتونی)
const Pill: React.FC<{ frame: number; text: string; at: number; color?: string; badge?: string }> = ({
  frame,
  text,
  at,
  color = YELLOW,
  badge,
}) => {
  const p = pop(frame, at);
  const isGold = color === YELLOW;
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: CX,
          top: 146,
          transform: `translate(-50%,${p.y}px) scale(${p.scale})`,
          opacity: p.opacity,
          background: isGold
            ? 'linear-gradient(135deg, #FDE047 0%, #F59E0B 100%)'
            : `linear-gradient(135deg, ${color} 0%, ${withAlpha(color, 0.85)} 100%)`,
          color: isGold ? INK : '#FFFFFF',
          border: '2px solid rgba(255,255,255,0.65)',
          borderRadius: 999,
          boxShadow: `0 18px 34px -10px ${withAlpha(isGold ? '#F59E0B' : color, 0.55)}, 0 6px 16px -4px rgba(2,6,23,0.35), inset 0 2px 0 rgba(255,255,255,0.65)`,
          padding: '9px 44px 15px',
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: 48,
          whiteSpace: 'nowrap',
          zIndex: 40,
        }}
      >
        {text}
      </div>
      {badge && (
        <div
          dir="rtl"
          style={{
            position: 'absolute',
            left: CX,
            top: 238,
            transform: `translate(-50%,${p.y * 0.5}px) scale(${p.scale})`,
            opacity: p.opacity,
            background: 'rgba(15,23,42,0.58)',
            color: '#FFFFFF',
            border: '1.5px solid rgba(255,255,255,0.35)',
            borderRadius: 999,
            padding: '2px 22px 5px',
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 25,
            boxShadow: '0 8px 18px -6px rgba(2,6,23,0.45)',
            whiteSpace: 'nowrap',
            zIndex: 39,
          }}
        >
          {badge}
        </div>
      )}
    </>
  );
};

// کارت پورسلین استودیویی با سایه‌های چندلایه واقعی، لبه نوری و درخشش مورب ظریف
const CardFrame: React.FC<{
  y: number;
  h: number;
  accent?: string;
  opacity?: number;
  scale?: number;
  rotate?: number;
  frame?: number;
}> = ({ y, h, accent = SKY, opacity = 1, scale = 1, rotate = 0, frame = 0 }) => {
  const sheen = ((frame * 0.85) % 280) - 90;
  return (
    <div
      style={{
        position: 'absolute',
        left: CX,
        top: y,
        width: 760,
        height: h,
        transform: `translate(-50%,-50%) rotate(${rotate}deg) scale(${scale})`,
        opacity,
        background: 'linear-gradient(170deg, rgba(255,255,255,0.98) 0%, rgba(244,248,255,0.95) 100%)',
        border: '2px solid rgba(255,255,255,0.85)',
        borderRadius: 42,
        boxShadow: `0 34px 64px -16px rgba(2,12,28,0.46), 0 14px 26px -10px ${withAlpha(accent, 0.34)}, inset 0 2px 0 rgba(255,255,255,1)`,
        overflow: 'hidden',
        zIndex: 10,
      }}
    >
      {/* نوار باریک رنگی بالای کارت با حس لوکس */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 0,
          height: 8,
          background: `linear-gradient(90deg, ${accent}, ${YELLOW}, ${SKY})`,
        }}
      />
      <div style={{ position: 'absolute', left: -70, top: -90, width: 320, height: 196, borderRadius: '50%', background: 'rgba(255,255,255,0.75)', transform: 'rotate(-16deg)' }} />
      <div
        style={{
          position: 'absolute',
          top: -40,
          bottom: -40,
          left: `${sheen}%`,
          width: 78,
          background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.55), rgba(255,255,255,0))',
          transform: 'skewX(-22deg)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};

const Label: React.FC<{ text: string; y: number; color?: string; size?: number; x?: number; at?: number; frame?: number }> = ({
  text,
  y,
  color = INK,
  size = 50,
  x = CX,
  at,
  frame,
}) => {
  const p = at !== undefined && frame !== undefined ? pop(frame, at, 14) : { opacity: 1, scale: 1, y: 0 };
  const isLight = color === '#fff' || color === '#FFFFFF' || color === YELLOW || color === '#FDE047';
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y + p.y * 0.65,
        transform: `translate(-50%,-50%) scale(${p.scale})`,
        opacity: p.opacity,
        fontFamily: FONT,
        fontWeight: 900,
        fontSize: size,
        color,
        whiteSpace: 'nowrap',
        textAlign: 'center',
        textShadow: isLight ? '0 4px 16px rgba(2,12,28,0.52)' : '0 1px 0 rgba(255,255,255,0.8)',
        zIndex: 35,
      }}
    >
      {text}
    </div>
  );
};

// ویترین دایورامای شیشه‌ای برای نمایش کاراکتر و اشیا با عمق واقعی
const Illustration: React.FC<{
  frame: number;
  kind: string;
  at: number;
  y?: number;
  thereTag?: 'مفرد' | 'جمع';
  scale?: number;
}> = ({ frame, kind, at, y = 408, thereTag, scale = 0.96 }) => {
  const p = pop(frame, at, 18);
  const bob = Math.sin(frame * 0.085) * 2.6;
  const sweep = ((frame * 1.05) % 300) - 90;
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: CX,
          top: y + bob + p.y,
          width: 576,
          height: 218,
          transform: `translate(-50%,-50%) scale(${p.scale})`,
          opacity: p.opacity,
          background: 'radial-gradient(ellipse at 50% 30%, #FFFFFF 0%, #E8F4FF 56%, #CBE6FF 100%)',
          border: '2.5px solid rgba(255,255,255,0.9)',
          borderRadius: 42,
          boxShadow: '0 28px 54px -14px rgba(2,12,28,0.44), 0 10px 22px -6px rgba(14,165,233,0.25), inset 0 3px 0 rgba(255,255,255,1)',
          overflow: 'hidden',
          zIndex: 12,
        }}
      >
        <div style={{ position: 'absolute', left: -40, top: -72, width: 310, height: 155, borderRadius: '50%', background: 'rgba(255,255,255,0.78)' }} />
        <div style={{ position: 'absolute', left: '50%', bottom: -84, width: 580, height: 150, transform: 'translateX(-50%)', borderRadius: '50%', background: 'rgba(14,165,233,0.2)' }} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 6, background: `linear-gradient(90deg, ${SKY}, ${YELLOW}, ${PINK})` }} />
        <div
          style={{
            position: 'absolute',
            top: -30,
            bottom: -30,
            left: `${sweep}%`,
            width: 56,
            background: 'linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.5),rgba(255,255,255,0))',
            transform: 'skewX(-20deg)',
          }}
        />
      </div>
      <Svg zIndex={16}>
        <g opacity={p.opacity} transform={`translate(${CX} ${y + bob + p.y}) scale(${scale * p.scale}) translate(${-CX} ${-(y + bob + p.y)})`}>
          <V3SignIcon kind={kind} x={CX} y={y + bob + p.y - 6} frame={frame} thereTag={thereTag} />
        </g>
      </Svg>
    </>
  );
};

const tokenLayout = (tokens: string[], size = 74) => {
  const ratio = size / 74;
  const raw = tokens.map((t) =>
    Math.max(44 * ratio, [...t].reduce((sum, ch) => sum + (CHAR_WIDTH_74[ch] ?? 42) * ratio, 0))
  );
  const gap = 30 * ratio;
  const rawTotal = raw.reduce((a, b) => a + b, 0) + gap * (tokens.length - 1);
  const k = Math.min(1, 650 / rawTotal);
  const widths = raw.map((w) => w * k);
  const total = widths.reduce((a, b) => a + b, 0) + gap * k * (tokens.length - 1);
  let x = CX - total / 2;
  const centers = widths.map((w) => {
    const cx = x + w / 2;
    x += w + gap * k;
    return cx;
  });
  return { widths, total, centers, size: size * k };
};

const Tok: React.FC<{
  x: number;
  y: number;
  t: string;
  c: string;
  size: number;
  scale?: number;
  scaleX?: number;
  scaleY?: number;
  rotate?: number;
  opacity?: number;
  z?: number;
  suffix?: string;
  suffixColor?: string;
  suffixProgress?: number;
}> = ({
  x,
  y,
  t,
  c,
  size,
  scale = 1,
  scaleX = 1,
  scaleY = 1,
  rotate = 0,
  opacity = 1,
  z = 24,
  suffix,
  suffixColor = INK,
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
      fontWeight: 700,
      fontSize: size,
      lineHeight: 1.08,
      color: c,
      opacity,
      whiteSpace: 'nowrap',
      textShadow: '0 2px 0 rgba(255,255,255,0.75)',
      pointerEvents: 'none',
      zIndex: z,
    }}
  >
    <span style={{ position: 'relative', display: 'inline-block' }}>
      {t}
      {suffix && suffixProgress > 0 && (
        <span
          style={{
            position: 'absolute',
            left: '100%',
            top: 0,
            color: suffixColor,
            opacity: clamp01(suffixProgress * 1.6),
            transform: `scale(${easeOutBack(suffixProgress)})`,
            transformOrigin: 'left bottom',
          }}
        >
          {suffix}
        </span>
      )}
    </span>
  </div>
);

// نمایش سؤال با نورافکن‌های مخروطی واقعی روی ۲ کلمه اول
const Question: React.FC<{
  frame: number;
  tokens: string[];
  at: number;
  y?: number;
  size?: number;
  copyTrigger?: number;
  spotlightTrigger?: number;
}> = ({ frame, tokens, at, y = 640, size = 74, copyTrigger = -1, spotlightTrigger = -1 }) => {
  const layout = tokenLayout(tokens, size);
  const spotOn = spotlightTrigger >= 0 && frame >= spotlightTrigger;
  const spotDim = spotOn ? 1 - 0.78 * ease(seg(frame, spotlightTrigger, spotlightTrigger + 12)) : 1;
  const spotT = spotOn ? ease(seg(frame, spotlightTrigger, spotlightTrigger + 14)) : 0;
  return (
    <>
      {spotOn && (
        <Svg zIndex={17}>
          <defs>
            <linearGradient id="spot-v" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={TOBE} stopOpacity="0.28" />
              <stop offset="100%" stopColor={TOBE} stopOpacity="0.02" />
            </linearGradient>
            <linearGradient id="spot-s" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={SUBJECT} stopOpacity="0.28" />
              <stop offset="100%" stopColor={SUBJECT} stopOpacity="0.02" />
            </linearGradient>
          </defs>
          {[0, 1].map((idx) => {
            const cx = layout.centers[idx];
            const hw = layout.widths[idx] * 0.68;
            return (
              <polygon
                key={idx}
                points={`${cx - hw * 0.3},${y - 110} ${cx + hw * 0.3},${y - 110} ${cx + hw},${y + 52} ${cx - hw},${y + 52}`}
                fill={idx === 0 ? 'url(#spot-v)' : 'url(#spot-s)'}
                opacity={spotT}
              />
            );
          })}
        </Svg>
      )}
      {tokens.map((t, i) => {
        const p = pop(frame, at + i * 8, 16);
        const isFirstTwo = i === 0 || i === 1;
        const isCopied = isFirstTwo && copyTrigger >= 0;
        const c = i === 0 ? TOBE : i === 1 ? SUBJECT : COMP;
        const baseOp = isCopied ? copySourceOpacity(frame, copyTrigger) : !isFirstTwo ? spotDim : 1;
        const opacity = p.opacity * baseOp;
        const pulse = isCopied ? copyPulseScale(frame, copyTrigger) : spotOn && isFirstTwo ? copyPulseScale(frame, spotlightTrigger) : 1;
        const haloTrigger = isCopied ? copyTrigger : spotOn && isFirstTwo ? spotlightTrigger : -1;
        return (
          <React.Fragment key={i}>
            {haloTrigger >= 0 && (
              <CopySourceHalo
                frame={frame}
                x={layout.centers[i]}
                y={y}
                w={layout.widths[i]}
                c={c}
                trigger={haloTrigger}
                badgeNum={spotOn && !isCopied && isFirstTwo ? (i === 0 ? '۱' : '۲') : undefined}
              />
            )}
            <Tok
              x={layout.centers[i]}
              y={y + p.y * 0.7}
              t={t}
              c={c}
              size={layout.size}
              opacity={opacity}
              scale={p.scale * pulse}
              z={24}
            />
          </React.Fragment>
        );
      })}
    </>
  );
};

const Slot: React.FC<{
  x: number;
  y: number;
  w: number;
  color: string;
  at: number;
  frame: number;
  highlight?: boolean;
  rippleAt?: number;
}> = ({ x, y, w, color, at, frame, highlight = false, rippleAt }) => {
  const p = pop(frame, at, 14);
  const rippleT = rippleAt !== undefined && frame >= rippleAt ? seg(frame, rippleAt, rippleAt + 18) : -1;
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: x,
          top: y + p.y * 0.6,
          width: w,
          height: 112,
          transform: `translate(-50%,-50%) scale(${p.scale})`,
          opacity: p.opacity,
          border: `2.5px dashed ${highlight ? '#F59E0B' : withAlpha(color, 0.58)}`,
          borderRadius: 26,
          background: highlight ? 'rgba(254,243,199,0.72)' : 'rgba(255,255,255,0.78)',
          boxShadow: highlight
            ? '0 0 22px rgba(251,191,36,0.34), inset 0 2px 6px rgba(255,255,255,0.9)'
            : 'inset 0 2px 8px rgba(15,23,42,0.06)',
          zIndex: 15,
        }}
      />
      {rippleT >= 0 && rippleT < 1 && (
        <div
          style={{
            position: 'absolute',
            left: x,
            top: y,
            width: w + rippleT * 58,
            height: 112 + rippleT * 42,
            transform: 'translate(-50%,-50%)',
            border: `3.5px solid ${color}`,
            borderRadius: 34,
            opacity: (1 - rippleT) * 0.85,
            pointerEvents: 'none',
            zIndex: 14,
          }}
        />
      )}
    </>
  );
};

// کارگردانی سه‌مرحله‌ای استودیویی با اکوی موشن‌بلور، روبان‌های نوری گرادیان و انفجار جرقه‌ای فرود
const SwapPairChoreography: React.FC<{
  frame: number;
  sc: SwapTiming;
  pronX: number;
  verbX: number;
  pronText: string;
  verbText: string;
  startSize: number;
  yes: boolean;
  qY: number;
  rowY: number;
  swapY: number;
}> = ({ frame, sc, pronX, verbX, pronText, verbText, startSize, yes, qY, rowY, swapY }) => {
  if (frame < sc.liftStart - 6) return null;

  const liftEnd = sc.liftStart + sc.liftD;
  const swapStart = liftEnd + sc.liftHoldD;
  const swapEnd = swapStart + sc.swapD;
  const dropStart = swapEnd + sc.swapHoldD;
  const verbDropStart = dropStart + sc.verbDropDelay;
  const fadeGuide = 1 - seg(frame, sc.verbLand, sc.verbLand + 12);
  const guideReveal = ease(seg(frame, sc.liftStart - 6, swapStart + sc.swapD * 0.5));

  // وقتی ضمیر نزدیک SLOT_X[1] باشد، قوس را کمی به بیرون باز می‌کنیم تا حرکت دوطرفه‌ی تعویض واضح‌تر دیده شود
  const pArcCx = (pronX + SLOT_X[1]) / 2 + 54;
  const pArcCy = swapY - 72;
  const vArcCx = (verbX + SLOT_X[2]) / 2;
  const vArcCy = swapY + 66;
  const crossX = (pArcCx + vArcCx) / 2;

  const pronTargetSize = pronText.length >= 5 ? 62 : 72;
  const verbTargetSize = yes ? 72 : 60;

  const evalPron = (f: number) => {
    const szU = easeSine(seg(f, sc.liftStart, swapEnd));
    const size = lerp(startSize, pronTargetSize, szU);
    if (f < liftEnd) {
      const u = easeSine(seg(f, sc.liftStart, liftEnd));
      return { x: pronX, y: lerp(qY, swapY, u), rot: 0, scale: lerp(1, 1.08, u), size, sx: 1, sy: 1, inAir: f >= sc.liftStart };
    }
    if (f < swapStart) {
      const h = seg(f, liftEnd, swapStart);
      return { x: pronX, y: swapY - Math.sin(h * Math.PI) * 5, rot: 0, scale: 1.08 + Math.sin(h * Math.PI) * 0.02, size, sx: 1, sy: 1, inAir: true };
    }
    if (f < swapEnd) {
      const raw = seg(f, swapStart, swapEnd);
      const u = easeSine(raw);
      const [x, y] = quadBez(pronX, swapY, pArcCx, pArcCy, SLOT_X[1], swapY, u);
      const arc = Math.sin(raw * Math.PI);
      return { x, y, rot: -5.5 * arc, scale: 1.08 + arc * 0.05, size, sx: 1, sy: 1, inAir: true };
    }
    if (f < dropStart) {
      const h = seg(f, swapEnd, dropStart);
      return { x: SLOT_X[1], y: swapY - Math.sin(h * Math.PI) * 4, rot: 0, scale: 1.08, size: pronTargetSize, sx: 1, sy: 1, inAir: true };
    }
    const raw = seg(f, dropStart, sc.pronLand);
    const u = easeSine(raw);
    const landed = f >= sc.pronLand;
    const bounce = landed && f < sc.pronLand + 10 ? Math.sin(seg(f, sc.pronLand, sc.pronLand + 10) * Math.PI) : 0;
    return { x: SLOT_X[1], y: lerp(swapY, rowY, u), rot: 0, scale: lerp(1.08, 1, u), size: pronTargetSize, sx: 1 + bounce * 0.1, sy: 1 - bounce * 0.08, inAir: !landed };
  };

  const evalVerb = (f: number) => {
    const szU = easeSine(seg(f, sc.liftStart, swapEnd));
    const size = lerp(startSize, verbTargetSize, szU);
    if (f < liftEnd) {
      const u = easeSine(seg(f, sc.liftStart, liftEnd));
      return { x: verbX, y: lerp(qY, swapY, u), rot: 0, scale: lerp(1, 1.06, u), size, text: verbText, inAir: f >= sc.liftStart };
    }
    if (f < swapStart) {
      const h = seg(f, liftEnd, swapStart);
      return { x: verbX, y: swapY + Math.sin(h * Math.PI) * 5, rot: 0, scale: 1.06 + Math.sin(h * Math.PI) * 0.02, size, text: verbText, inAir: true };
    }
    if (f < swapEnd) {
      const raw = seg(f, swapStart, swapEnd);
      const u = easeSine(raw);
      const [x, y] = quadBez(verbX, swapY, vArcCx, vArcCy, SLOT_X[2], swapY, u);
      const arc = Math.sin(raw * Math.PI);
      return { x, y, rot: 5.5 * arc, scale: 1.06 + arc * 0.04, size, text: raw < 0.5 ? verbText : verbText.toLowerCase(), inAir: true };
    }
    if (f < verbDropStart) {
      const h = seg(f, swapEnd, dropStart);
      return { x: SLOT_X[2], y: swapY + (f < dropStart ? Math.sin(h * Math.PI) * 4 : 0), rot: 0, scale: 1.06, size: verbTargetSize, text: verbText.toLowerCase(), inAir: true };
    }
    const raw = seg(f, verbDropStart, sc.verbLand);
    const u = easeSine(raw);
    return { x: SLOT_X[2], y: lerp(swapY, rowY, u), rot: 0, scale: lerp(1.06, 1, u), size: verbTargetSize, text: verbText.toLowerCase(), inAir: true };
  };

  const pState = evalPron(frame);
  const vState = evalVerb(frame);
  const swapBadgePop = frame >= swapStart && frame < swapEnd ? Math.sin(seg(frame, swapStart, swapEnd) * Math.PI) : 0;
  const verbVisible = frame >= sc.liftStart && frame < sc.verbLand;
  const isCrossing = frame >= swapStart && frame < swapEnd;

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
    z: number,
    alpha = 1
  ) => (
    <>
      {inAir && (
        <div
          style={{
            position: 'absolute',
            left: x,
            top: y,
            width: Math.max(88, t.length * (size * 0.58) + 38),
            height: 78,
            transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${scale * sx}, ${scale * sy})`,
            background: 'linear-gradient(180deg, rgba(255,255,255,0.98), rgba(241,247,255,0.96))',
            border: `2.5px solid ${withAlpha(c, 0.8)}`,
            borderRadius: 22,
            boxShadow: `0 18px 34px -8px ${withAlpha(c, 0.42)}, 0 6px 14px rgba(2,12,28,0.22), inset 0 2px 0 rgba(255,255,255,1)`,
            opacity: alpha,
            pointerEvents: 'none',
            zIndex: z - 2,
          }}
        />
      )}
      <Tok x={x} y={y} t={t} c={c} size={size} rotate={rot} scale={scale} scaleX={sx} scaleY={sy} z={z} opacity={alpha} />
    </>
  );

  return (
    <>
      {/* روبان‌های گرادیان نرم راهنمای مسیر */}
      {fadeGuide > 0 && (
        <Svg zIndex={26}>
          <path
            d={`M${pronX} ${qY} L${pronX} ${swapY} Q${pArcCx} ${pArcCy} ${SLOT_X[1]} ${swapY} L${SLOT_X[1]} ${rowY}`}
            fill="none"
            stroke={SUBJECT}
            strokeWidth={4}
            strokeDasharray="8 14"
            strokeDashoffset={-frame * 1.8}
            strokeLinecap="round"
            opacity={0.62 * guideReveal * fadeGuide}
          />
          <path
            d={`M${verbX} ${qY} L${verbX} ${swapY} Q${vArcCx} ${vArcCy} ${SLOT_X[2]} ${swapY} L${SLOT_X[2]} ${rowY}`}
            fill="none"
            stroke={TOBE}
            strokeWidth={4}
            strokeDasharray="8 14"
            strokeDashoffset={-frame * 1.8}
            strokeLinecap="round"
            opacity={0.62 * guideReveal * fadeGuide}
          />
        </Svg>
      )}

      {/* اکوی موشن‌بلور سینمایی پشت کلمات در حال پرواز */}
      {isCrossing &&
        [1, 2, 3].map((step) => {
          const ep = evalPron(Math.max(swapStart, frame - step * 1.9));
          const ev = evalVerb(Math.max(swapStart, frame - step * 1.9));
          const op = (0.28 - step * 0.075);
          return (
            <React.Fragment key={step}>
              <div
                style={{
                  position: 'absolute',
                  left: ep.x,
                  top: ep.y,
                  width: Math.max(84, pronText.length * (ep.size * 0.54) + 30),
                  height: 68,
                  transform: `translate(-50%,-50%) rotate(${ep.rot}deg) scale(${ep.scale * 0.96})`,
                  background: withAlpha(SUBJECT, op),
                  borderRadius: 20,
                  filter: 'blur(3px)',
                  pointerEvents: 'none',
                  zIndex: 55,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: ev.x,
                  top: ev.y,
                  width: Math.max(80, ev.text.length * (ev.size * 0.54) + 30),
                  height: 68,
                  transform: `translate(-50%,-50%) rotate(${ev.rot}deg) scale(${ev.scale * 0.96})`,
                  background: withAlpha(TOBE, op),
                  borderRadius: 20,
                  filter: 'blur(3px)',
                  pointerEvents: 'none',
                  zIndex: 54,
                }}
              />
            </React.Fragment>
          );
        })}

      {/* مدالیون شیشه‌ای ⇄ با هاله طلایی */}
      {swapBadgePop > 0.04 && (
        <div
          style={{
            position: 'absolute',
            left: crossX,
            top: swapY,
            width: 62,
            height: 62,
            transform: `translate(-50%,-50%) scale(${0.65 + 0.48 * swapBadgePop})`,
            background: 'linear-gradient(135deg, #FDE047, #F59E0B)',
            border: '3px solid #FFFFFF',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: EN,
            fontSize: 34,
            fontWeight: 700,
            color: INK,
            opacity: Math.min(1, swapBadgePop * 1.4),
            boxShadow: `0 0 ${Math.round(swapBadgePop * 26)}px rgba(251,191,36,0.75), 0 8px 18px rgba(2,12,28,0.3)`,
            pointerEvents: 'none',
            zIndex: 58,
          }}
        >
          ⇄
        </div>
      )}

      {/* جرقه‌های لوزی‌شکل فرود هنگام نشستن */}
      {[
        { land: sc.pronLand, x: SLOT_X[1], c: SUBJECT },
        { land: sc.verbLand, x: SLOT_X[2], c: TOBE },
      ].map(({ land, x, c }, idx) => {
        if (frame < land || frame >= land + 18) return null;
        const t = seg(frame, land, land + 18);
        return (
          <Svg key={idx} zIndex={57}>
            {Array.from({ length: 8 }).map((_, j) => {
              const ang = (j / 8) * Math.PI * 2 + 0.3;
              const px = x + Math.cos(ang) * (42 + t * 58);
              const py = rowY + Math.sin(ang) * (28 + t * 38);
              return (
                <polygon
                  key={j}
                  points={`${px},${py - 7} ${px + 5},${py} ${px},${py + 7} ${px - 5},${py}`}
                  fill={j % 2 === 0 ? c : YELLOW}
                  opacity={(1 - t) * 0.92}
                />
              );
            })}
          </Svg>
        );
      })}

      {verbVisible &&
        sticker(vState.x, vState.y, vState.text, TOBE, vState.size, vState.rot, vState.scale, 1, 1, vState.inAir, 62)}
      {frame >= sc.liftStart &&
        sticker(pState.x, pState.y, pronText, SUBJECT, pState.size, pState.rot, pState.scale, pState.sx, pState.sy, pState.inAir, 64)}
    </>
  );
};

const VerbTok: React.FC<{
  x: number;
  y: number;
  verb: string;
  neg: boolean;
  attached: boolean;
  dockProgress: number;
  periodProgress: number;
  settleAt: number;
  frame: number;
}> = ({ x, y, verb, neg, attached, dockProgress, periodProgress, settleAt, frame }) => {
  const lower = verb.toLowerCase();
  const baseW = BASE_WIDTH_60[lower] ?? 58;
  const size = neg ? 60 : 72;
  const periodW = neg ? PERIOD_WIDTH_60 : PERIOD_WIDTH_72;
  const periodShift = easeIO(periodProgress) * (periodW / 2);
  const pulse =
    frame >= settleAt && frame < settleAt + 14
      ? Math.sin(seg(frame, settleAt, settleAt + 14) * Math.PI) * 0.08
      : 0;
  const left = neg ? x - easeIO(dockProgress) * (NT_WIDTH_60 / 2) - periodShift : x - periodShift;
  const ntLeft = left + baseW / 2 + NT_WIDTH_60 / 2;

  return (
    <>
      <Tok
        x={left}
        y={y}
        t={lower}
        c={TOBE}
        size={size}
        scale={1 + pulse}
        scaleX={1 + pulse * 0.8}
        scaleY={1 - pulse * 0.4}
        z={24}
        suffix={!neg ? '.' : undefined}
        suffixProgress={!neg ? periodProgress : 0}
      />
      {attached && (
        <div
          dir="ltr"
          style={{
            position: 'absolute',
            left: ntLeft,
            top: y,
            transform: `translate(-50%,-50%) scale(${1 + pulse})`,
            fontFamily: EN,
            fontSize: 60,
            fontWeight: 700,
            lineHeight: 1.08,
            whiteSpace: 'nowrap',
            textShadow: '0 2px 0 rgba(255,255,255,0.75)',
            zIndex: 25,
          }}
        >
          <span style={{ position: 'relative', display: 'inline-block' }}>
            <span style={{ color: NOT }}>n</span>
            <span style={{ color: TOBE }}>'</span>
            <span style={{ color: NOT }}>t</span>
            {periodProgress > 0 && (
              <span
                style={{
                  position: 'absolute',
                  left: '100%',
                  top: 0,
                  color: INK,
                  opacity: clamp01(periodProgress * 1.6),
                  transform: `scale(${easeOutBack(periodProgress)})`,
                  transformOrigin: 'left bottom',
                }}
              >
                .
              </span>
            )}
          </span>
        </div>
      )}
    </>
  );
};

// پرواز استودیویی not → n't با رد نور بنفش و حلقه شوک‌ویو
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
  const laneY = rowY - LANE_P2_OFF;
  const pts: [number, number][] = [
    [-70, laneY],
    [SLOT_X[2] - 70, laneY],
    [Math.min(endX + 18, 740), rowY],
  ];
  const [x, y] = path(pts, u);
  const m = seg(frame, at + travel, at + dur);
  const dock = easeIO(m);
  const mx = lerp(x, endX, dock);
  const pillFade = 1 - ease(seg(m, 0, 0.4));
  const pillW = lerp(110, 92, u);
  const pillX = Math.min(mx, 790 - pillW / 2 - 4);
  const midW = lerp(NOT_O_WIDTH_60, NOT_AP_WIDTH_60, dock);

  return (
    <>
      {pillFade > 0.02 && (
        <div
          style={{
            position: 'absolute',
            left: pillX,
            top: y,
            width: pillW,
            height: 66,
            transform: `translate(-50%,-50%) scale(${0.92 + 0.08 * pillFade})`,
            background: 'linear-gradient(180deg, #FAF5FF, #EDE9FE)',
            border: `2.5px solid ${NOT}`,
            borderRadius: 20,
            boxShadow: `0 14px 28px -6px ${withAlpha(NOT, 0.45)}`,
            opacity: pillFade,
            zIndex: 56,
          }}
        />
      )}
      <div
        dir="ltr"
        style={{
          position: 'absolute',
          left: mx,
          top: y,
          transform: 'translate(-50%,-50%)',
          fontFamily: EN,
          fontSize: 60,
          fontWeight: 700,
          lineHeight: 1.08,
          whiteSpace: 'nowrap',
          display: 'inline-flex',
          alignItems: 'baseline',
          textShadow: '0 2px 0 rgba(255,255,255,0.75)',
          zIndex: 60,
        }}
      >
        <span style={{ color: NOT }}>n</span>
        <span style={{ position: 'relative', display: 'inline-block', width: midW, height: '1.08em', verticalAlign: 'baseline' }}>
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
          <circle
            cx={mx}
            cy={y}
            r={22 + seg(m, 0.15, 0.95) * 50}
            fill="none"
            stroke={NOT}
            strokeWidth={4.5 * (1 - seg(m, 0.15, 0.95))}
            opacity={(1 - seg(m, 0.15, 0.95)) * 0.78}
          />
          {Array.from({ length: 8 }).map((_, i) => {
            const p = seg(m, 0.15, 0.95);
            const ang = (i / 8) * Math.PI * 2;
            const px = mx + Math.cos(ang) * p * 52;
            const py = y + Math.sin(ang) * p * 42;
            return (
              <polygon
                key={i}
                points={`${px},${py - 6} ${px + 4.5},${py} ${px},${py + 6} ${px - 4.5},${py}`}
                fill={i % 2 === 0 ? NOT : YELLOW}
                opacity={(1 - p) * 0.95}
              />
            );
          })}
        </Svg>
      )}
    </>
  );
};

const AnswerBuild: React.FC<{
  frame: number;
  sc: SwapTiming;
  yes: boolean;
  subject: string;
  verb: string;
  qTokens: string[];
  qY: number;
  y: number;
  swapY: number;
}> = ({ frame, sc, yes, subject, verb, qTokens, qY, y, swapY }) => {
  const layout = tokenLayout(qTokens, 74);
  const trayP = pop(frame, sc.yes - 8, 16);
  const badgeColor = yes ? YES : NO;

  const commaProgress = seg(frame, sc.commaAt, sc.commaAt + 12);
  const commaHighlight =
    frame >= sc.commaAt && frame < sc.commaAt + 22 ? Math.sin(((frame - sc.commaAt) / 22) * Math.PI) : 0;
  const dockProgress = !yes ? seg(frame, sc.not + sc.notD * 0.58, sc.not + sc.notD) : 0;
  const periodAt = !yes ? sc.not + sc.notD + 1 : sc.verbLand + 1;
  const periodProgress = seg(frame, periodAt, periodAt + 10);

  const yesEnterU = easeOutBack(seg(frame, sc.yes, sc.yes + sc.yesD));
  const yesX = lerp(-90, SLOT_X[0], yesEnterU) - easeIO(commaProgress) * (COMMA_WIDTH_64 / 2);
  const yesTilt = (1 - seg(frame, sc.yes, sc.yes + sc.yesD)) * -5;

  const flyingCol =
    frame >= sc.liftStart - 6 && frame < sc.pronLand
      ? 1
      : frame >= sc.liftStart - 6 && frame < sc.verbLand
        ? 2
        : -1;

  const ripples = [sc.yes + sc.yesD, sc.pronLand, !yes ? sc.not + sc.notD : sc.verbLand];
  const slotColors = [badgeColor, SUBJECT, !yes ? NOT : TOBE];

  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: CX,
          top: y + trayP.y * 0.5,
          width: TRAY_W,
          height: TRAY_H,
          transform: `translate(-50%,-50%) scale(${trayP.scale})`,
          opacity: trayP.opacity,
          background: 'linear-gradient(170deg, rgba(255,255,255,0.98), rgba(241,247,255,0.95))',
          border: '2.5px solid rgba(255,255,255,0.9)',
          borderRadius: 42,
          boxShadow: `0 34px 64px -16px rgba(2,12,28,0.44), 0 12px 24px -8px ${withAlpha(badgeColor, 0.35)}, inset 0 2px 0 #FFFFFF`,
          overflow: 'hidden',
          zIndex: 11,
        }}
      >
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 8, background: `linear-gradient(90deg, ${badgeColor}, ${YELLOW}, ${SKY})` }} />
      </div>

      {SLOT_X.map((sx, i) => (
        <Slot
          key={i}
          frame={frame}
          at={sc.yes - 4 + i * 4}
          x={sx}
          y={y}
          w={SLOT_W[i]}
          color={slotColors[i]}
          highlight={flyingCol === i || (i === 0 && commaHighlight > 0.15)}
          rippleAt={ripples[i]}
        />
      ))}

      {frame >= sc.yes && (
        <Tok
          x={yesX}
          y={y}
          t={yes ? 'Yes' : 'No'}
          c={badgeColor}
          size={64}
          rotate={yesTilt}
          z={24}
          suffix=","
          suffixColor={commaHighlight > 0.15 ? TOBE : INK}
          suffixProgress={commaProgress}
        />
      )}

      <SwapPairChoreography
        frame={frame}
        sc={sc}
        pronX={layout.centers[1]}
        verbX={layout.centers[0]}
        pronText={subject}
        verbText={qTokens[0]}
        startSize={layout.size}
        yes={yes}
        qY={qY}
        rowY={y}
        swapY={swapY}
      />

      {frame >= sc.verbLand && (
        <VerbTok
          x={SLOT_X[2]}
          y={y}
          verb={verb}
          neg={!yes}
          attached={!yes && frame >= sc.not + sc.notD}
          dockProgress={dockProgress}
          periodProgress={periodProgress}
          settleAt={!yes ? sc.not + sc.notD : sc.verbLand}
          frame={frame}
        />
      )}

      {!yes && <NotTok frame={frame} at={sc.not} dur={sc.notD} rowY={y} verb={verb} />}
    </>
  );
};

// کارت مقایسه تله امتحانی به سبک نشریات و استودیوهای مدرن
const TrapCard: React.FC<{
  frame: number;
  at: number;
  crossAt: number;
  pillText: string;
  goodParts: { t: string; c: string }[];
  goodNote: string;
  badText: string;
  badNote: string;
  kind: string;
  thereTag?: 'مفرد' | 'جمع';
}> = ({ frame, at, crossAt, pillText, goodParts, goodNote, badText, badNote, kind, thereTag }) => {
  const showCross = frame >= crossAt;
  const crossDraw = ease(seg(frame, crossAt, crossAt + 12));
  const badP = pop(frame, crossAt - 2, 14);
  const pulse = 1 + 0.03 * Math.sin(frame * 0.2);

  return (
    <>
      <Pill frame={frame} text={pillText} at={at} color={TOBE} />
      <Illustration frame={frame} kind={kind} at={at} thereTag={thereTag} />
      <CardFrame y={850} h={530} accent={TOBE} frame={frame} />
      <div
        dir="ltr"
        style={{
          position: 'absolute',
          left: CX,
          top: 726,
          transform: `translate(-50%,-50%) scale(${pop(frame, at + 4, 14).scale})`,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          fontFamily: EN,
          fontWeight: 700,
          fontSize: goodParts.some((p) => p.t.length >= 5) ? 68 : 86,
          whiteSpace: 'nowrap',
          zIndex: 24,
        }}
      >
        {goodParts.map((part, i) =>
          part.t === '.' ? (
            <span key={i} style={{ color: INK }}>
              .
            </span>
          ) : (
            <span
              key={i}
              style={{
                color: part.c,
                background: i === goodParts.length - 2 || part.t === 'there' ? '#ECFDF5' : '#FFFFFF',
                border: `2.5px solid ${i === goodParts.length - 2 || part.t === 'there' ? YES : '#CBD5E1'}`,
                borderRadius: 22,
                padding: '2px 24px',
                transform: i === goodParts.length - 2 || part.t === 'there' ? `scale(${pulse})` : undefined,
                boxShadow:
                  i === goodParts.length - 2 || part.t === 'there'
                    ? '0 10px 24px -6px rgba(5,150,105,0.34)'
                    : '0 8px 18px -6px rgba(15,23,42,0.12)',
              }}
            >
              {part.t}
            </span>
          )
        )}
      </div>
      <Label text={goodNote} y={854} size={46} color={YES} at={at + 8} frame={frame} />
      {showCross && (
        <>
          <div
            style={{
              position: 'absolute',
              left: CX,
              top: 974,
              transform: `translate(-50%,-50%) scale(${badP.scale})`,
              opacity: badP.opacity,
              zIndex: 25,
            }}
          >
            <div
              style={{
                position: 'relative',
                fontFamily: EN,
                fontSize: 66,
                fontWeight: 700,
                color: '#64748B',
                background: 'linear-gradient(180deg, #FFF1F2, #FFE4E6)',
                border: `2.5px solid ${withAlpha(TOBE, 0.72)}`,
                borderRadius: 24,
                padding: '4px 36px',
                direction: 'ltr',
                boxShadow: '0 14px 28px -8px rgba(225,29,72,0.28)',
              }}
            >
              {badText}
              <svg viewBox="0 0 260 88" preserveAspectRatio="none" style={{ position: 'absolute', inset: -6, width: 'calc(100% + 12px)', height: 'calc(100% + 12px)', pointerEvents: 'none' }}>
                <line x1={18} y1={72} x2={lerp(18, 242, crossDraw)} y2={lerp(72, 16, crossDraw)} stroke={TOBE} strokeWidth={9} strokeLinecap="round" />
                {crossDraw > 0.3 && (
                  <line
                    x1={242}
                    y1={72}
                    x2={lerp(242, 18, seg(crossDraw, 0.3, 1))}
                    y2={lerp(72, 16, seg(crossDraw, 0.3, 1))}
                    stroke={TOBE}
                    strokeWidth={9}
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </div>
          </div>
          <Label text={badNote} y={1068} size={40} color={TOBE} at={crossAt + 4} frame={frame} />
        </>
      )}
    </>
  );
};

// اینفوگرافیک فرمول برعکس‌کن به سبک Apple Keynote
const FormulaCard: React.FC<{ frame: number }> = ({ frame }) => {
  const flipT = easeSine(seg(frame, B.formulaFlip, B.formulaFlip + 26));
  const showNo = frame >= B.formulaNo;
  const x1 = lerp(CX - 122, CX + 122, flipT);
  const x2 = lerp(CX + 122, CX - 122, flipT);
  const yArc1 = Math.sin(flipT * Math.PI) * 52;
  const yArc2 = -Math.sin(flipT * Math.PI) * 52;

  return (
    <>
      <Pill frame={frame} text="فرمول برعکس‌کن" at={B.formula} />
      <CardFrame y={780} h={660} accent={YELLOW} frame={frame} />

      <div
        dir="ltr"
        style={{
          position: 'absolute',
          left: CX,
          top: 560,
          transform: `translate(-50%,-50%) scale(${pop(frame, B.formula + 4).scale})`,
          fontFamily: EN,
          fontWeight: 700,
          fontSize: 64,
          color: YES,
          background: '#FFFFFF',
          border: '2px solid #CBD5E1',
          borderRadius: 26,
          padding: '6px 38px',
          boxShadow: '0 14px 28px -10px rgba(15,23,42,0.16)',
          zIndex: 24,
        }}
      >
        Yes / No<span style={{ color: INK }}>,</span>
      </div>

      <Label text="۱. بله یا نه؟ + کاما" y={650} size={38} color="#475569" at={B.formula + 10} frame={frame} />

      <Svg zIndex={22}>
        {/* مسیر قرمز ① کلمه اول (پایین — مطابق yArc1 = +52) */}
        <path
          d={`M${CX - 122} 780 Q${CX} 884 ${CX + 122} 780`}
          fill="none"
          stroke={TOBE}
          strokeWidth={4}
          strokeDasharray="8 10"
          strokeLinecap="round"
          opacity={0.55}
        />
        {/* مسیر آبی ② کلمه دوم (بالا — مطابق yArc2 = -52) */}
        <path
          d={`M${CX + 122} 780 Q${CX} 676 ${CX - 122} 780`}
          fill="none"
          stroke={SUBJECT}
          strokeWidth={4}
          strokeDasharray="8 10"
          strokeLinecap="round"
          opacity={0.55}
        />
      </Svg>

      <div
        style={{
          position: 'absolute',
          left: x1,
          top: 780 + yArc1,
          width: 222,
          height: 112,
          transform: 'translate(-50%,-50%)',
          background: 'linear-gradient(180deg, #FFF1F2, #FFE4E6)',
          border: `3px solid ${TOBE}`,
          borderRadius: 28,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: 36,
          color: TOBE,
          boxShadow: '0 16px 30px -10px rgba(225,29,72,0.3)',
          zIndex: 26,
        }}
      >
        ① کلمه اول
      </div>
      <div
        style={{
          position: 'absolute',
          left: x2,
          top: 780 + yArc2,
          width: 222,
          height: 112,
          transform: 'translate(-50%,-50%)',
          background: 'linear-gradient(180deg, #EFF6FF, #DBEAFE)',
          border: `3px solid ${SUBJECT}`,
          borderRadius: 28,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: 36,
          color: SUBJECT,
          boxShadow: '0 16px 30px -10px rgba(37,99,235,0.3)',
          zIndex: 27,
        }}
      >
        ② کلمه دوم
      </div>

      {flipT > 0.2 && flipT < 0.85 && (
        <div
          style={{
            position: 'absolute',
            left: CX,
            top: 780,
            transform: 'translate(-50%,-50%)',
            width: 58,
            height: 58,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #FDE047, #F59E0B)',
            border: '3px solid #FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: EN,
            fontWeight: 700,
            fontSize: 32,
            color: INK,
            boxShadow: '0 0 24px rgba(251,191,36,0.7)',
            zIndex: 30,
          }}
        >
          ⇄
        </div>
      )}

      <Label text="۲. دو کلمه اول رو برعکس کن!" y={890} size={42} color={SUBJECT} at={B.formulaFlip + 8} frame={frame} />

      {showNo && (
        <div
          style={{
            position: 'absolute',
            left: CX,
            top: 1004,
            transform: `translate(-50%,-50%) scale(${pop(frame, B.formulaNo, 14).scale})`,
            opacity: pop(frame, B.formulaNo, 14).opacity,
            background: 'linear-gradient(135deg, #FAF5FF, #EDE9FE)',
            border: `2.5px solid ${NO}`,
            borderRadius: 999,
            padding: '8px 34px 12px',
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: 40,
            color: NO,
            boxShadow: '0 14px 28px -8px rgba(126,34,206,0.28)',
            whiteSpace: 'nowrap',
            zIndex: 25,
          }}
        >
          ۳. برای No: فقط <span dir="ltr" style={{ fontFamily: EN, fontWeight: 700 }}>+ n't</span> بچسبون!
        </div>
      )}
    </>
  );
};

// برگه تقلب لوکس جمع‌بندی با بج‌های جواهری و بنر طلایی
const SummaryCard: React.FC<{ frame: number }> = ({ frame }) => {
  const rows: { content: React.ReactNode; ac: string; bg: string }[] = [
    {
      content: <span>فقط ۲ کلمه اول رو برعکس کن!</span>,
      bg: 'linear-gradient(135deg, #FFFFFF, #EFF6FF)',
      ac: SKY,
    },
    {
      content: (
        <span>
          <span dir="ltr" style={{ unicodeBidi: 'isolate', fontFamily: EN, color: YES }}>Yes</span>: کامل می‌مونه (بدون مخفف)
        </span>
      ),
      bg: 'linear-gradient(135deg, #FFFFFF, #ECFDF5)',
      ac: GREEN,
    },
    {
      content: (
        <span>
          <span dir="ltr" style={{ unicodeBidi: 'isolate', fontFamily: EN, color: NO }}>No</span>: آخرش <span dir="ltr" style={{ unicodeBidi: 'isolate', fontFamily: EN, color: NOT }}>n't</span> بچسبون!
        </span>
      ),
      bg: 'linear-gradient(135deg, #FFFFFF, #FAF5FF)',
      ac: NO,
    },
  ];
  return (
    <>
      <Pill frame={frame} text="برگه تقلب یک‌ثانیه‌ای" at={B.summary} />
      {rows.map((r, i) => {
        const at = [B.sum1, B.sum2, B.sum3][i];
        const p = pop(frame, at, 16);
        return (
          <div
            key={i}
            dir="rtl"
            style={{
              position: 'absolute',
              left: CX,
              top: 520 + i * 204 + p.y,
              transform: `translate(-50%,-50%) scale(${p.scale})`,
              opacity: p.opacity,
              width: 740,
              minHeight: 146,
              padding: '22px 98px 22px 32px',
              borderRadius: 36,
              background: r.bg,
              border: '2px solid rgba(255,255,255,0.9)',
              boxShadow: `0 26px 46px -14px rgba(2,12,28,0.38), 0 8px 20px -6px ${withAlpha(r.ac, 0.34)}, inset 0 2px 0 #FFFFFF`,
              fontFamily: FONT,
              fontWeight: 900,
              fontSize: 44,
              color: INK,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              zIndex: 20,
            }}
          >
            <span
              style={{
                position: 'absolute',
                right: 24,
                top: '50%',
                transform: 'translateY(-50%)',
                width: 56,
                height: 56,
                borderRadius: '50%',
                background: `linear-gradient(135deg, ${r.ac}, ${r.ac})`,
                color: '#FFFFFF',
                border: '3px solid #FFFFFF',
                boxShadow: `0 10px 20px -4px ${withAlpha(r.ac, 0.55)}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 30,
              }}
            >
              {['۱', '۲', '۳'][i]}
            </span>
            {r.content}
          </div>
        );
      })}
      {frame >= B.sumBadges && (
        <div
          dir="rtl"
          style={{
            position: 'absolute',
            left: CX,
            top: 1170,
            transform: `translate(-50%,-50%) scale(${pop(frame, B.sumBadges, 14).scale})`,
            opacity: pop(frame, B.sumBadges, 14).opacity,
            background: 'linear-gradient(135deg, #FDE047, #F59E0B)',
            border: '2.5px solid rgba(255,255,255,0.85)',
            borderRadius: 999,
            padding: '10px 40px 15px',
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: 42,
            color: INK,
            boxShadow: '0 20px 36px -10px rgba(245,158,11,0.52), 0 8px 16px rgba(2,12,28,0.28)',
            whiteSpace: 'nowrap',
            zIndex: 24,
          }}
        >
          ✓ در Is there: همون <span dir="ltr" style={{ fontFamily: EN, color: SUBJECT }}>there</span> می‌مونه!
        </div>
      )}
    </>
  );
};

// نوار شمارش معکوس مدرن شیشه‌ای
const PauseBar: React.FC<{ frame: number; from: number; to: number }> = ({ frame, from, to }) => {
  if (frame < from || frame >= to) return null;
  const u = seg(frame, from, to);
  const fadeOut = 1 - seg(frame, to - 8, to);
  const urgent = seg(u, 0.72, 1);
  const fillColor = urgent > 0.3 ? TOBE : u > 0.45 ? '#F59E0B' : GREEN;
  return (
    <div
      style={{
        position: 'absolute',
        left: CX,
        top: 990,
        transform: `translate(-50%,-50%) scale(${0.92 + 0.08 * easeOutBack(seg(frame, from, from + 10)) + urgent * 0.025 * Math.sin(frame * 0.55)})`,
        opacity: fadeOut,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 16,
        zIndex: 32,
      }}
    >
      <div
        style={{
          background: 'rgba(255,255,255,0.96)',
          border: '2px solid rgba(255,255,255,0.9)',
          borderRadius: 999,
          padding: '8px 40px 14px',
          boxShadow: '0 18px 34px -10px rgba(2,12,28,0.38)',
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: 46,
          color: INK,
          whiteSpace: 'nowrap',
        }}
      >
        سریع جواب بده!
      </div>
      <div
        style={{
          width: 480,
          height: 18,
          background: 'rgba(15,23,42,0.45)',
          border: '2px solid rgba(255,255,255,0.45)',
          borderRadius: 999,
          overflow: 'hidden',
          boxShadow: '0 8px 18px rgba(2,12,28,0.3)',
        }}
      >
        <div
          style={{
            width: `${(1 - u) * 100}%`,
            height: '100%',
            background: `repeating-linear-gradient(-45deg, ${fillColor}, ${fillColor} 14px, rgba(255,255,255,0.3) 14px, rgba(255,255,255,0.3) 28px)`,
            backgroundPositionX: `${-frame * 1.6}px`,
            boxShadow: `0 0 12px ${withAlpha(fillColor, 0.7)}`,
            borderRadius: 999,
          }}
        />
      </div>
    </div>
  );
};

type Exercise = {
  q: string[];
  fa: string;
  yes: boolean;
  subject: string;
  verb: string;
  icon: string;
  thereTag?: 'مفرد' | 'جمع';
};

const EXERCISES: Exercise[] = [
  { q: ['Is', 'it', 'red?'], fa: 'آیا قرمزه؟', yes: true, subject: 'it', verb: 'is', icon: 'redApple' },
  { q: ['Is', 'he', 'rude?'], fa: 'آیا بی‌ادبه؟', yes: false, subject: 'he', verb: 'is', icon: 'boyPolite' },
  { q: ['Are', 'they', 'neat?'], fa: 'آیا مرتبن؟', yes: true, subject: 'they', verb: 'are', icon: 'groupNeat' },
  { q: ['Are', 'we', 'nervous?'], fa: 'آیا مضطربیم؟', yes: false, subject: 'we', verb: 'are', icon: 'groupCalm' },
];
const THERE_EXERCISES: Exercise[] = [
  { q: ['Are', 'there', 'two', 'books?'], fa: 'آیا دو تا کتاب هست؟', yes: true, subject: 'there', verb: 'are', icon: 'twoBooks', thereTag: 'جمع' },
  { q: ['Are', 'there', 'any', 'pens?'], fa: 'آیا هیچ خودکاری هست؟', yes: false, subject: 'there', verb: 'are', icon: 'pensAbsent', thereTag: 'جمع' },
];

const ExerciseScene: React.FC<{ frame: number; start: number; ex: Exercise; badge: string }> = ({
  frame,
  start,
  ex,
  badge,
}) => {
  const local = frame - start;
  const sc = SCHEDULES.exTiming(start, ex.yes);
  return (
    <>
      <Pill frame={frame} text={ex.yes ? 'با Yes جواب بده' : 'با No جواب بده'} at={start} color={ex.yes ? YES : NO} badge={badge} />
      <Illustration frame={frame} kind={ex.icon} at={start + 8} y={408} thereTag={ex.thereTag} />
      <CardFrame y={650} h={196} accent={ex.yes ? YES : NO} frame={frame} />
      <Question frame={frame} tokens={ex.q} at={start + 16} y={650} copyTrigger={sc.liftStart} />
      {local >= 42 && local < 104 && <Label text={ex.fa} y={818} size={48} color="#FFFFFF" at={start + 42} frame={frame} />}
      <PauseBar frame={frame} from={start + 48} to={start + 106} />
      {frame >= sc.yes - 8 && (
        <AnswerBuild
          frame={frame}
          sc={sc}
          yes={ex.yes}
          subject={ex.subject}
          verb={ex.verb}
          qTokens={ex.q}
          qY={650}
          y={1090}
          swapY={870}
        />
      )}
    </>
  );
};

const MascotScene: React.FC<{ frame: number; at: number; title: string; subtitle?: string }> = ({
  frame,
  at,
  title,
  subtitle,
}) => {
  const p = pop(frame, at, 18);
  return (
    <>
      <Pill frame={frame} text={title} at={at} />
      <Svg zIndex={18}>
        <circle cx={CX} cy={720} r={260 + Math.sin(frame * 0.08) * 10} fill="#FFFFFF" opacity={0.12} />
        <circle
          cx={CX}
          cy={720}
          r={205}
          fill="none"
          stroke={YELLOW}
          strokeWidth={4}
          strokeDasharray="18 22"
          strokeLinecap="round"
          opacity={0.5}
          transform={`rotate(${frame * 0.36} ${CX} 720)`}
        />
        <ellipse cx={CX} cy={1015} rx={190} ry={34} fill="#020617" opacity={0.28} />
        <g opacity={p.opacity} transform={`translate(${CX} ${760 + p.y}) scale(${p.scale}) translate(${-CX} -760)`}>
          <MascotCharacter x={CX} y={790 + Math.sin(frame * 0.14) * 7} scale={0.92} frame={frame + 40} emotion="happy" pose="point" look="center" hoodieColor="#2563EB" />
        </g>
      </Svg>
      {subtitle && <Label text={subtitle} y={1126} size={64} color="#fff" at={at + 6} frame={frame} />}
    </>
  );
};

export const ScenePart8V3: React.FC = () => {
  const frame = useCurrentFrame();
  const exIndex = Math.floor((frame - B.ex0) / 240);
  const thereExIndex = Math.floor((frame - B.thereEx0) / 240);

  const hookQ = ['Is', 'he', 'clever?'];
  const shyQ = ['Is', 'she', 'shy?'];
  const thereQ = ['Is', 'there', 'a', 'computer?'];

  return (
    <CameraRig keyframes={CAMERA_KEYFRAMES} handheld={0.18} handheldSeed={8} impacts={CAMERA_IMPACTS} originX="40%" originY="47%">
      <AbsoluteFill style={{ overflow: 'hidden' }}>
        <V3Bg frame={frame} />
        <ChapterProgressBar frame={frame} />

        {/* قلاب: spotlight استودیویی روی دو کلمه اول */}
        {frame < B.yesBuild && (
          <>
            <Pill frame={frame} text="ترفند ۱۰ ثانیه‌ای!" at={B.hook} />
            <Illustration frame={frame} kind="boyClever" at={B.hook + 6} />
            <CardFrame y={738} h={382} accent={YELLOW} frame={frame} />
            <Question
              frame={frame}
              tokens={hookQ}
              at={B.hook + 18}
              y={668}
              spotlightTrigger={B.hookSpot}
            />
            {frame < B.hookSpot && (
              <Label text="اصلاً لازم نیست کل سؤال رو بخونی!" y={824} size={45} color={INK} at={B.hook + 30} frame={frame} />
            )}
            {frame >= B.hookSpot && (
              <Label text="فقط همین ۲ کلمه اول رو ببین!" y={824} size={46} color={TOBE} at={B.hookSpot + 4} frame={frame} />
            )}
            {frame >= B.hookPromise && (
              <div
                style={{
                  position: 'absolute',
                  left: CX,
                  top: 1020,
                  transform: `translate(-50%,-50%) scale(${pop(frame, B.hookPromise, 14).scale})`,
                  opacity: pop(frame, B.hookPromise, 14).opacity,
                  background: 'linear-gradient(135deg, #FDE047, #F59E0B)',
                  border: '2.5px solid rgba(255,255,255,0.85)',
                  borderRadius: 999,
                  padding: '8px 42px 14px',
                  fontFamily: FONT,
                  fontWeight: 900,
                  fontSize: 46,
                  color: INK,
                  boxShadow: '0 18px 34px -8px rgba(245,158,11,0.52), 0 8px 18px rgba(2,12,28,0.28)',
                  whiteSpace: 'nowrap',
                  zIndex: 30,
                }}
              >
                ⇄ فقط جاشون رو عوض کن!
              </div>
            )}
          </>
        )}

        {/* ساخت Yes روی Is he clever? */}
        {frame >= B.yesBuild && frame < B.yesRule && (
          <>
            <Pill frame={frame} text="جواب بله (Yes)" at={B.yesBuild} color={YES} />
            <Illustration frame={frame} kind="boyClever" at={B.yesBuild} />
            <CardFrame y={640} h={198} accent={YES} frame={frame} />
            <Question frame={frame} tokens={hookQ} at={B.yesBuild} y={640} copyTrigger={SCHEDULES.guidedYes.liftStart} />
            <AnswerBuild
              frame={frame}
              sc={SCHEDULES.guidedYes}
              yes
              subject="he"
              verb="is"
              qTokens={hookQ}
              qY={640}
              y={1040}
              swapY={840}
            />
          </>
        )}

        {/* تله امتحانی ۱ */}
        {frame >= B.yesRule && frame < B.noBuild && (
          <TrapCard
            frame={frame}
            at={B.yesRule}
            crossAt={B.noContr}
            pillText="تله امتحانی ۱"
            kind="boyClever"
            goodParts={[
              { t: 'Yes,', c: YES },
              { t: 'he', c: SUBJECT },
              { t: 'is', c: TOBE },
              { t: '.', c: INK },
            ]}
            goodNote="✓ تو Yes همیشه کامل بنویس"
            badText="Yes, he's."
            badNote="هیچ‌وقت مخفف نکن!"
          />
        )}

        {/* ساخت No روی Is she shy? + نکته کتاب */}
        {frame >= B.noBuild && frame < B.formula && (
          <>
            <Pill frame={frame} text="جواب نه (No)" at={B.noBuild} color={NO} />
            <Illustration frame={frame} kind="girlNotShy" at={B.noBuild} />
            <CardFrame y={640} h={198} accent={NO} frame={frame} />
            <Question frame={frame} tokens={shyQ} at={B.noBuild} y={640} copyTrigger={SCHEDULES.guidedNo.liftStart} />
            <AnswerBuild
              frame={frame}
              sc={SCHEDULES.guidedNo}
              yes={false}
              subject="she"
              verb="is"
              qTokens={shyQ}
              qY={640}
              y={1040}
              swapY={840}
            />
            {frame >= B.bookNote && (
              <div
                dir="rtl"
                style={{
                  position: 'absolute',
                  left: CX,
                  top: 1234,
                  width: 720,
                  boxSizing: 'border-box',
                  textAlign: 'center',
                  lineHeight: 1.48,
                  transform: `translate(-50%,-50%) scale(${pop(frame, B.bookNote, 14).scale})`,
                  opacity: pop(frame, B.bookNote, 14).opacity,
                  background: 'rgba(255,255,255,0.96)',
                  border: `2px solid ${withAlpha(NO, 0.5)}`,
                  borderRadius: 26,
                  padding: '12px 26px 14px',
                  boxShadow: '0 16px 30px -10px rgba(2,12,28,0.34)',
                  fontFamily: FONT,
                  fontWeight: 900,
                  fontSize: 31,
                  color: INK,
                  zIndex: 28,
                }}
              >
                نکته کتاب: شکل <span dir="ltr" style={{ unicodeBidi: 'isolate', fontFamily: EN, color: NO }}>she&apos;s not / he&apos;s not</span> هم درسته؛
                <br />
                اما همین <span dir="ltr" style={{ unicodeBidi: 'isolate', fontFamily: EN, color: NO }}>isn&apos;t</span> برای شروع آسون‌تره!
              </div>
            )}
          </>
        )}

        {frame >= B.formula && frame < B.practiceIntro && <FormulaCard frame={frame} />}

        {frame >= B.practiceIntro && frame < B.ex0 && (
          <MascotScene frame={frame} at={B.practiceIntro} title="نوبت تو!" subtitle="سریع جواب بده" />
        )}

        {frame >= B.ex0 && frame < B.thereIntro && exIndex >= 0 && exIndex < EXERCISES.length && (
          <ExerciseScene
            frame={frame}
            start={B.ex0 + exIndex * 240}
            ex={EXERCISES[exIndex]}
            badge={`${['۱', '۲', '۳', '۴'][exIndex]} / ۴`}
          />
        )}

        {frame >= B.thereIntro && frame < B.thereYes && (
          <>
            <Pill frame={frame} text="حالا there is / are" at={B.thereIntro} color={YES} />
            <Illustration frame={frame} kind="computer" at={B.thereIntro + 6} thereTag="مفرد" />
            <CardFrame y={738} h={382} accent={SKY} frame={frame} />
            <Question
              frame={frame}
              tokens={thereQ}
              at={B.thereIntro + 14}
              y={668}
              spotlightTrigger={B.thereIntro + 48}
            />
            <Label text="هیچ قانون جدیدی نداره!" y={824} size={46} color={YES} at={B.thereIntro + 54} frame={frame} />
            <Label text="باز هم فقط همین ۲ کلمه اول" y={1020} size={48} color="#FDE047" at={B.thereIntro + 82} frame={frame} />
          </>
        )}

        {frame >= B.thereYes && frame < B.thereTrap && (
          <>
            <Pill frame={frame} text="there — جواب بله" at={B.thereYes} color={YES} />
            <Illustration frame={frame} kind="computer" at={B.thereYes} thereTag="مفرد" />
            <CardFrame y={640} h={198} accent={YES} frame={frame} />
            <Question frame={frame} tokens={thereQ} at={B.thereYes} y={640} copyTrigger={SCHEDULES.thereYes.liftStart} />
            <AnswerBuild
              frame={frame}
              sc={SCHEDULES.thereYes}
              yes
              subject="there"
              verb="is"
              qTokens={thereQ}
              qY={640}
              y={1040}
              swapY={840}
            />
          </>
        )}

        {frame >= B.thereTrap && frame < B.thereNo && (
          <TrapCard
            frame={frame}
            at={B.thereTrap}
            crossAt={B.thereTrap + 8}
            pillText="تله امتحانی ۲!"
            kind="computer"
            thereTag="مفرد"
            goodParts={[
              { t: 'Yes,', c: YES },
              { t: 'there', c: SUBJECT },
              { t: 'is', c: TOBE },
              { t: '.', c: INK },
            ]}
            goodNote="✓ همون there می‌مونه"
            badText="Yes, it is."
            badNote="تو سؤال Is there ننویس it!"
          />
        )}

        {frame >= B.thereNo && frame < B.therePractice && (
          <>
            <Pill frame={frame} text="there — جواب نه" at={B.thereNo} color={NO} />
            <Illustration frame={frame} kind="computerAbsent" at={B.thereNo} thereTag="مفرد" />
            <CardFrame y={640} h={198} accent={NO} frame={frame} />
            <Question frame={frame} tokens={thereQ} at={B.thereNo} y={640} copyTrigger={SCHEDULES.thereNo.liftStart} />
            <AnswerBuild
              frame={frame}
              sc={SCHEDULES.thereNo}
              yes={false}
              subject="there"
              verb="is"
              qTokens={thereQ}
              qY={640}
              y={1040}
              swapY={840}
            />
          </>
        )}

        {frame >= B.therePractice && frame < B.thereEx0 && (
          <MascotScene frame={frame} at={B.therePractice} title="۲ تا تمرین there" subtitle="قبل از من بگو!" />
        )}

        {frame >= B.thereEx0 && frame < B.summary && thereExIndex >= 0 && thereExIndex < THERE_EXERCISES.length && (
          <ExerciseScene
            frame={frame}
            start={B.thereEx0 + thereExIndex * 240}
            ex={THERE_EXERCISES[thereExIndex]}
            badge={`${['۱', '۲'][thereExIndex]} / ۲`}
          />
        )}

        {frame >= B.summary && frame < B.comment && <SummaryCard frame={frame} />}

        {frame >= B.comment && frame < B.next && (
          <>
            <Pill frame={frame} text="چالش کامنت" at={B.comment} />
            <Illustration frame={frame} kind="eraserAbsent" at={B.comment + 6} thereTag="مفرد" />
            <CardFrame y={738} h={382} accent={PINK} frame={frame} />
            <Question frame={frame} tokens={['Is', 'there', 'an', 'eraser?']} at={B.comment} y={668} />
            {frame >= B.commentFa && <Label text="آیا یک پاک‌کن هست؟" y={824} size={50} at={B.commentFa} frame={frame} />}
            {frame >= B.commentWrite && (
              <Label text="جواب منفی کوتاه رو تو کامنت بنویس!" y={1020} size={46} color="#FDE047" at={B.commentWrite} frame={frame} />
            )}
          </>
        )}

        {frame >= B.next && (
          <>
            <Pill frame={frame} text="قسمت بعد" at={B.next} />
            {frame >= B.bye && (
              <Svg zIndex={8}>
                <g transform={`translate(${CX} 700) rotate(${frame * 0.4})`} opacity={0.14}>
                  {Array.from({ length: 12 }).map((_, i) => (
                    <polygon key={i} points="0,0 -44,-560 44,-560" fill={i % 2 === 0 ? YELLOW : '#FFFFFF'} transform={`rotate(${i * 30})`} />
                  ))}
                </g>
              </Svg>
            )}
            <CardFrame
              y={720}
              h={600}
              accent={YELLOW}
              scale={pop(frame, B.next, 18).scale}
              opacity={pop(frame, B.next, 18).opacity}
              frame={frame}
            />
            {frame < B.bye ? (
              <>
                {frame >= B.youChip && (
                  <div
                    dir="ltr"
                    style={{
                      position: 'absolute',
                      left: CX - 186,
                      top: 608 + Math.sin(frame * 0.12) * 4,
                      transform: `translate(-50%,-50%) rotate(-1.5deg) scale(${pop(frame, B.youChip).scale})`,
                      opacity: pop(frame, B.youChip).opacity,
                      background: 'linear-gradient(180deg, #FFFFFF, #EFF6FF)',
                      border: `2.5px solid ${SUBJECT}`,
                      borderRadius: 32,
                      padding: '14px 52px 22px',
                      boxShadow: '0 18px 34px -10px rgba(37,99,235,0.34)',
                      fontFamily: EN,
                      fontWeight: 700,
                      fontSize: 80,
                      color: SUBJECT,
                      zIndex: 24,
                    }}
                  >
                    <span style={{ position: 'absolute', top: -18, right: -14, width: 42, height: 42, borderRadius: '50%', background: YELLOW, border: '3px solid #FFFFFF', fontFamily: FONT, fontSize: 24, fontWeight: 900, color: INK, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 14px rgba(2,12,28,0.28)' }}>۱</span>
                    you
                  </div>
                )}
                {frame >= B.namesChip && (
                  <div
                    style={{
                      position: 'absolute',
                      left: CX + 186,
                      top: 608 + Math.sin(frame * 0.12 + 1.5) * 4,
                      transform: `translate(-50%,-50%) rotate(1.5deg) scale(${pop(frame, B.namesChip).scale})`,
                      opacity: pop(frame, B.namesChip).opacity,
                      background: 'linear-gradient(180deg, #FFFFFF, #FFF1F2)',
                      border: `2.5px solid ${PINK}`,
                      borderRadius: 32,
                      padding: '14px 52px 22px',
                      boxShadow: '0 18px 34px -10px rgba(236,72,153,0.3)',
                      fontFamily: FONT,
                      fontWeight: 900,
                      fontSize: 68,
                      color: INK,
                      zIndex: 24,
                    }}
                  >
                    <span style={{ position: 'absolute', top: -18, right: -14, width: 42, height: 42, borderRadius: '50%', background: YELLOW, border: '3px solid #FFFFFF', fontFamily: FONT, fontSize: 24, fontWeight: 900, color: INK, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 14px rgba(2,12,28,0.28)' }}>۲</span>
                    اسم‌ها
                  </div>
                )}
                {frame >= B.namesChip + 4 && (
                  <div
                    dir="rtl"
                    style={{
                      position: 'absolute',
                      left: CX,
                      top: 746 + pop(frame, B.namesChip + 4, 14).y * 0.65,
                      transform: `translate(-50%,-50%) scale(${pop(frame, B.namesChip + 4, 14).scale})`,
                      opacity: pop(frame, B.namesChip + 4, 14).opacity,
                      fontFamily: FONT,
                      fontWeight: 900,
                      fontSize: 48,
                      color: '#334155',
                      whiteSpace: 'nowrap',
                      textAlign: 'center',
                      zIndex: 35,
                    }}
                  >
                    مثل <span dir="ltr" style={{ unicodeBidi: 'isolate', fontFamily: EN, color: SUBJECT }}>Ali</span> و <span dir="ltr" style={{ unicodeBidi: 'isolate', fontFamily: EN, color: PINK }}>Zahra</span> چی می‌شن؟
                  </div>
                )}
                {frame >= B.follow && (
                  <>
                    <Label text="لایک و فالو یادت نره" y={844} size={50} color={YES} at={B.follow} frame={frame} />
                    <div
                      dir="ltr"
                      style={{
                        position: 'absolute',
                        left: CX,
                        top: 948,
                        transform: `translate(-50%,-50%) scale(${pop(frame, B.follow).scale * (1 + 0.02 * Math.sin(frame * 0.22))})`,
                        opacity: pop(frame, B.follow).opacity,
                        background: 'linear-gradient(135deg, #0F172A, #1E3A8A)',
                        color: '#FDE047',
                        border: '2.5px solid rgba(253,224,71,0.72)',
                        borderRadius: 28,
                        padding: '10px 48px 16px',
                        boxShadow: '0 20px 38px -10px rgba(2,12,28,0.45)',
                        fontFamily: EN,
                        fontWeight: 700,
                        fontSize: 58,
                        overflow: 'hidden',
                        zIndex: 26,
                      }}
                    >
                      <span
                        style={{
                          position: 'absolute',
                          top: -12,
                          bottom: -12,
                          left: `${((frame * 2.2) % 220) - 60}%`,
                          width: 52,
                          background: 'linear-gradient(90deg,rgba(255,255,255,0),rgba(253,224,71,0.45),rgba(255,255,255,0))',
                          transform: 'skewX(-20deg)',
                          pointerEvents: 'none',
                        }}
                      />
                      @Prospect.pro
                    </div>
                  </>
                )}
              </>
            ) : (
              <div
                style={{
                  position: 'absolute',
                  left: CX,
                  top: 690,
                  transform: `translate(-50%,-50%) scale(${pop(frame, B.bye, 16).scale * (1 + 0.03 * Math.sin(frame * 0.24))})`,
                  fontFamily: FONT,
                  fontSize: 120,
                  fontWeight: 900,
                  color: INK,
                  textShadow: `0 6px 0 ${YELLOW}`,
                  whiteSpace: 'nowrap',
                  zIndex: 26,
                }}
              >
                می‌بینمت!
              </div>
            )}
            <Svg zIndex={22}>
              {frame >= B.bye &&
                Array.from({ length: 28 }).map((_, j) => {
                  const t = ease(seg(frame, B.bye, B.bye + 28));
                  const ang = (j / 28) * Math.PI * 2 + 0.12;
                  const dist = 1 + (j % 3) * 0.19;
                  const cx = CX + Math.cos(ang) * 350 * t * dist;
                  const cy = 690 + Math.sin(ang) * 270 * t * dist + t * t * 38;
                  const fill = [YELLOW, PINK, SKY, GREEN][j % 4];
                  if (j % 3 === 0) {
                    return <circle key={j} cx={cx} cy={cy} r={8.5} fill={fill} opacity={1 - t * 0.5} />;
                  }
                  return (
                    <rect
                      key={j}
                      x={cx - 8}
                      y={cy - 13}
                      width={16}
                      height={26}
                      rx={5}
                      fill={fill}
                      opacity={1 - t * 0.5}
                      transform={`rotate(${t * (j % 2 === 0 ? 180 : -180) + j * 25} ${cx} ${cy})`}
                    />
                  );
                })}
              <circle cx={frame >= B.bye ? CX : 205} cy={1208} r={142} fill="#38BDF8" opacity={0.18} />
              <ellipse cx={frame >= B.bye ? CX : 205} cy={1272} rx={124} ry={22} fill="#020617" opacity={0.34} />
              <MascotCharacter
                x={frame >= B.bye ? CX : 205}
                y={1242 + Math.sin(frame * 0.14) * 5}
                scale={frame >= B.bye ? 0.72 : 0.62}
                frame={frame + 40}
                emotion="happy"
                pose={frame >= B.bye ? 'celebrate' : 'point'}
                look="center"
                hoodieColor="#2563EB"
              />
            </Svg>
          </>
        )}
      </AbsoluteFill>
    </CameraRig>
  );
};
