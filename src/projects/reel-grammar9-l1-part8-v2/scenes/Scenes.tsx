import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { CameraImpact, CameraKeyframe, CameraRig, MascotCharacter, rangeMap, withAlpha } from '../../../engine';
import { G9P8V2_BEATS as B } from '../storyboard';
import { BorrowedBg, BorrowedSignIcon, Svg } from './Visuals';

// v2 بدون «واقعیت»: همان سؤال یک بار با Yes و یک بار با No جواب داده می‌شود.
// ارتقایافته با کارگردانی سه‌مرحله‌ای (بلند شدن ← مکث ← تعویض آرام ← مکث ← نشستن)،
// هاله و کمرنگ‌سازی نسخه اصلی در سؤال، پرواز not→n't با جرقه، نوار شمارش معکوس و ترنزیشن نرم.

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
const CX = 430;

// چیدمان بهینه سینی جواب (width = 760, left = 50..810) با فضای کافی برای aren't.
const TRAY_W = 760;
const TRAY_H = 192;
const SLOT_X = [174, 386, 628] as const;
const SLOT_W = [164, 198, 250] as const;
const LANE_P2_OFF = 118;

// عرض واقعی گلیف‌های Andika-Bold برای تحویل بی‌نقص NotTok -> VerbTok و جایگیری دقیق کاما/نقطه
const BASE_WIDTH_60: Record<string, number> = { is: 49.1, are: 98.4 };
const NT_WIDTH_60 = 80.7;
const NOT_O_WIDTH_60 = 33.98;
const NOT_AP_WIDTH_60 = 18.31;
const COMMA_WIDTH_64 = 20.8;
const PERIOD_WIDTH_60 = 20.8;
const PERIOD_WIDTH_72 = 25.0;

// عرض واقعی حروف در Andika-Bold @74px برای چیدمان دقیق سؤال و هاله اندازه واقعی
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
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const pop = (f: number, at: number, dur = 18) => {
  const t = seg(f, at, at + dur);
  return { opacity: t, scale: 0.82 + 0.18 * easeOutBack(t), y: (1 - ease(t)) * 24 };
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

// دوربین هماهنگ با نقاط اوج کارگردانی جدید
const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  { frame: 0, zoom: 1, panX: 0, panY: 0, rotate: 0 },
  { frame: 28, zoom: 1.04, panX: 0, panY: 16, rotate: -0.3, easing: 'cinematic' },
  { frame: B.positive, zoom: 1.015, panX: 0, panY: 6, rotate: 0, easing: 'easeInOut' },
  { frame: 461, zoom: 1.05, panX: -8, panY: -10, rotate: 0.25, easing: 'cinematic' },
  { frame: B.yesRule, zoom: 1.025, panX: 0, panY: 0, rotate: 0, easing: 'easeInOut' },
  { frame: B.negative, zoom: 1.015, panX: 0, panY: 6, rotate: 0, easing: 'easeInOut' },
  { frame: 944, zoom: 1.05, panX: -8, panY: -14, rotate: -0.25, easing: 'cinematic' },
  { frame: B.checklist, zoom: 1.01, panX: 0, panY: 0, rotate: 0, easing: 'easeInOut' },
  { frame: B.practiceIntro, zoom: 1.035, panX: 0, panY: -6, rotate: 0.2, easing: 'cinematic' },
  { frame: B.ex0 + 270 * 3, zoom: 1.01, panX: 0, panY: 0, rotate: 0, easing: 'easeInOut' },
  { frame: B.thereIntro, zoom: 1.04, panX: 0, panY: -8, rotate: -0.2, easing: 'cinematic' },
  { frame: B.thereYesQ, zoom: 1.015, panX: 0, panY: 4, rotate: 0, easing: 'easeInOut' },
  { frame: 3684, zoom: 1.04, panX: -6, panY: -8, rotate: 0.2, easing: 'cinematic' },
  { frame: B.thereNo, zoom: 1.015, panX: 0, panY: 0, rotate: 0, easing: 'easeInOut' },
  { frame: 3952, zoom: 1.04, panX: -6, panY: -10, rotate: -0.2, easing: 'cinematic' },
  { frame: B.summary, zoom: 1.01, panX: 0, panY: 0, rotate: 0, easing: 'easeInOut' },
  { frame: B.comment, zoom: 1.035, panX: 0, panY: 10, rotate: -0.25, easing: 'cinematic' },
  { frame: B.next, zoom: 1, panX: 0, panY: 0, rotate: 0, easing: 'easeInOut' },
  { frame: B.bye, zoom: 1.05, panX: 0, panY: -8, rotate: 0, easing: 'easeOut' },
  { frame: B.end, zoom: 1.035, panX: 0, panY: -6, rotate: 0, easing: 'easeInOut' },
];
const CAMERA_IMPACTS: CameraImpact[] = [
  { frame: 461, intensity: 4, duration: 9, mode: 'punch' },
  { frame: B.noContr + 10, intensity: 5, duration: 9, frequency: 2.1, mode: 'horizontal' },
  { frame: 944, intensity: 6, duration: 11, frequency: 2.0, mode: 'punch' },
  { frame: B.thereSlot + 14, intensity: 4, duration: 8, mode: 'punch' },
  { frame: 3684, intensity: 4, duration: 9, mode: 'punch' },
  { frame: 3952, intensity: 5, duration: 10, mode: 'punch' },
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

// زمان‌بندی متمرکز تمام بخش‌ها (همگام با G9P8V2_BEATS و زیرنویس‌ها)
const SCHEDULES = {
  guidedYes: makeTiming(B.yesWord, 22, B.commaYes, B.pronYes, 22, 12, 42, 12, 22, 22, 6, B.yesWord, 1),
  guidedNo: makeTiming(B.noWord, 22, B.commaNo, B.pronNo, 20, 10, 38, 10, 20, 20, 5, B.notRule, 44),
  thereYes: makeTiming(B.thereYes, 20, B.thereYes + 22, B.thereYes + 40, 20, 10, 38, 10, 20, 20, 6, B.thereYes, 1),
  thereNo: makeTiming(B.thereNo + 30, 20, B.thereNo + 52, B.thereNo + 70, 18, 8, 34, 8, 18, 18, 5, B.thereNo + 164, 38),
  exTiming: (start: number, yes: boolean): SwapTiming => {
    const S = start + 165;
    if (yes) return makeTiming(S, 16, S + 16, S + 4, 14, 5, 26, 5, 14, 14, 4, S + 56, 26);
    return makeTiming(S, 16, S + 16, S + 4, 13, 4, 24, 4, 13, 13, 3, S + 56, 26);
  },
};

// شفافیت نسخه اصلی در سؤال: هم‌زمان با بلند شدن کپی خیلی کمرنگ می‌شود
const copySourceOpacity = (frame: number, trigger: number) => {
  if (trigger < 0 || frame < trigger) return 1;
  return 1 - 0.78 * ease(seg(frame, trigger, trigger + 10));
};

// پالس ملایم روی کلمه اصلی در سؤال هنگام جدا شدن نسخه کپی
const copyPulseScale = (frame: number, trigger: number) => {
  if (trigger < 0 || frame < trigger || frame >= trigger + 18) return 1;
  return 1 + Math.sin(((frame - trigger) / 18) * Math.PI) * 0.1;
};

// کادر رنگی و هاله ملایم دور کلمه کپی‌شده داخل سؤال
const CopySourceHalo: React.FC<{
  frame: number;
  x: number;
  y: number;
  w: number;
  c: string;
  trigger: number;
}> = ({ frame, x, y, w, c, trigger }) => {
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
        width: w + 18,
        height: 98,
        transform: `translate(-50%,-50%) scale(${0.92 + 0.08 * enter + burst * 0.06})`,
        border: `4.5px solid ${withAlpha(c, 0.72 * enter)}`,
        borderRadius: 24,
        background: withAlpha(c, (0.08 + burst * 0.1) * enter),
        boxShadow: `0 0 0 ${4 + burst * 6}px ${withAlpha(c, (0.14 + burst * 0.12) * enter)}`,
        boxSizing: 'border-box',
        pointerEvents: 'none',
        zIndex: 18,
      }}
    />
  );
};

const Pill: React.FC<{ frame: number; text: string; at: number; color?: string; badge?: string }> = ({
  frame,
  text,
  at,
  color = YELLOW,
  badge,
}) => {
  const p = pop(frame, at);
  const shadow = color === YELLOW ? PINK : color;
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: CX,
          top: 148,
          transform: `translate(-50%,${p.y}px) rotate(-1.4deg) scale(${p.scale})`,
          opacity: p.opacity,
          background: color === YELLOW ? 'linear-gradient(180deg,#FFE066,#FFC400)' : color,
          color: color === YELLOW ? INK : '#fff',
          border: `8px solid ${INK}`,
          borderRadius: 999,
          boxShadow: `0 8px 0 ${shadow}, 12px 16px 0 rgba(16,35,63,.34), inset 0 4px 0 rgba(255,255,255,.55)`,
          padding: '8px 46px 17px',
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: 50,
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
            top: 244,
            transform: `translate(-50%,${p.y * 0.5}px) scale(${p.scale})`,
            opacity: p.opacity,
            background: '#FFFFFF',
            color: INK,
            border: `5px solid ${INK}`,
            borderRadius: 999,
            padding: '2px 22px 6px',
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: 28,
            boxShadow: '0 4px 0 rgba(16,35,63,.25)',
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

const CardFrame: React.FC<{ y: number; h: number; accent?: string; opacity?: number; scale?: number; rotate?: number }> = ({
  y,
  h,
  accent = SKY,
  opacity = 1,
  scale = 1,
  rotate = 0,
}) => (
  <div
    style={{
      position: 'absolute',
      left: CX,
      top: y,
      width: 760,
      height: h,
      transform: `translate(-50%,-50%) rotate(${rotate}deg) scale(${scale})`,
      opacity,
      background: 'linear-gradient(180deg,#FFFDF7 0%,#FFF3D6 100%)',
      border: `9px solid ${INK}`,
      borderRadius: 44,
      boxShadow: `0 10px 0 ${accent}, 15px 22px 0 rgba(16,35,63,.34), inset 0 5px 0 rgba(255,255,255,.92)`,
      overflow: 'hidden',
      zIndex: 10,
    }}
  >
    <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 18, background: `linear-gradient(90deg,${accent},${YELLOW},${PINK})`, opacity: 0.9 }} />
    <div style={{ position: 'absolute', left: -70, top: -90, width: 300, height: 190, borderRadius: '50%', background: 'rgba(255,255,255,.58)', transform: 'rotate(-18deg)' }} />
    <div style={{ position: 'absolute', right: -90, bottom: -120, width: 320, height: 220, borderRadius: '50%', background: 'rgba(0,168,255,.10)' }} />
  </div>
);

const Label: React.FC<{ text: string; y: number; color?: string; size?: number; x?: number; at?: number; frame?: number }> = ({
  text,
  y,
  color = INK,
  size = 52,
  x = CX,
  at,
  frame,
}) => {
  const p = at !== undefined && frame !== undefined ? pop(frame, at, 16) : { opacity: 1, scale: 1, y: 0 };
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
        textShadow: color === '#fff' || color === YELLOW ? '0 4px 0 rgba(16,35,63,.38)' : '0 2px 0 rgba(255,255,255,.65)',
        zIndex: 35,
      }}
    >
      {text}
    </div>
  );
};

const Illustration: React.FC<{
  frame: number;
  kind: string;
  at: number;
  y?: number;
  groupTag?: 'we' | 'they';
  thereTag?: 'مفرد' | 'جمع';
  scale?: number;
}> = ({ frame, kind, at, y = 408, groupTag, thereTag, scale = 0.96 }) => {
  const p = pop(frame, at, 20);
  const bob = Math.sin(frame * 0.085) * 3;
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: CX,
          top: y + bob + p.y,
          width: 560,
          height: 210,
          transform: `translate(-50%,-50%) rotate(-0.7deg) scale(${p.scale})`,
          opacity: p.opacity,
          background: 'linear-gradient(180deg,#F0F8FF 0%,#D6ECFF 100%)',
          border: `8px solid ${INK}`,
          borderRadius: 42,
          boxShadow: '0 9px 0 #1A355E, 13px 18px 0 rgba(16,35,63,.32), inset 0 5px 0 rgba(255,255,255,.9)',
          overflow: 'hidden',
          zIndex: 12,
        }}
      >
        <div style={{ position: 'absolute', left: -40, top: -70, width: 280, height: 150, borderRadius: '50%', background: 'rgba(255,255,255,.62)' }} />
        <div style={{ position: 'absolute', left: '50%', bottom: -72, width: 560, height: 150, transform: 'translateX(-50%)', borderRadius: '50%', background: 'rgba(0,168,255,.24)' }} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 14, background: `linear-gradient(90deg,${SKY},${YELLOW},${PINK})` }} />
      </div>
      <Svg zIndex={16}>
        <g opacity={p.opacity} transform={`translate(${CX} ${y + bob + p.y}) scale(${scale * p.scale}) translate(${-CX} ${-(y + bob + p.y)})`}>
          <BorrowedSignIcon kind={kind} x={CX} y={y + bob + p.y - 6} frame={frame} groupTag={groupTag} thereTag={thereTag} />
        </g>
      </Svg>
    </>
  );
};

// چیدمان دقیق سؤال با عرض واقعی گلیف‌های Andika-Bold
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
      textShadow: '0 2px 0 rgba(255,255,255,.68)',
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

const Question: React.FC<{
  frame: number;
  tokens: string[];
  at: number;
  y?: number;
  size?: number;
  copyTrigger?: number;
}> = ({ frame, tokens, at, y = 640, size = 74, copyTrigger = -1 }) => {
  const layout = tokenLayout(tokens, size);
  return (
    <>
      {tokens.map((t, i) => {
        const p = pop(frame, at + i * 10, 18);
        const isCopied = (i === 0 || i === 1) && copyTrigger >= 0;
        const c = i === 0 ? TOBE : i === 1 ? SUBJECT : COMP;
        const opacity = p.opacity * (isCopied ? copySourceOpacity(frame, copyTrigger) : 1);
        const pulse = isCopied ? copyPulseScale(frame, copyTrigger) : 1;
        return (
          <React.Fragment key={i}>
            {isCopied && (
              <CopySourceHalo frame={frame} x={layout.centers[i]} y={y} w={layout.widths[i]} c={c} trigger={copyTrigger} />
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
  const p = pop(frame, at, 16);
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
          border: `6px dashed ${highlight ? YELLOW : color}`,
          borderRadius: 30,
          background: highlight ? 'rgba(255,244,196,.72)' : 'rgba(255,255,255,.58)',
          boxShadow: highlight ? '0 0 0 5px rgba(255,196,0,.22), inset 0 4px 0 rgba(255,255,255,.8)' : 'inset 0 4px 0 rgba(16,35,63,.06)',
          zIndex: 15,
        }}
      />
      {rippleT >= 0 && rippleT < 1 && (
        <div
          style={{
            position: 'absolute',
            left: x,
            top: y,
            width: w + rippleT * 52,
            height: 112 + rippleT * 38,
            transform: 'translate(-50%,-50%)',
            border: `6px solid ${color}`,
            borderRadius: 36,
            opacity: (1 - rippleT) * 0.85,
            pointerEvents: 'none',
            zIndex: 14,
          }}
        />
      )}
    </>
  );
};

// کارگردانی کامل سه‌مرحله‌ای جفت ضمیر + فعل:
// بلند شدن ← مکث هوایی ← تعویض آرام متقاطع با ⇄ و تبدیل Is→is ← مکث ← نشستن در جواب
const SwapPairChoreography: React.FC<{
  frame: number;
  sc: SwapTiming;
  pronX: number;
  verbX: number;
  pronText: string;
  verbText: string;
  yes: boolean;
  qY: number;
  rowY: number;
  swapY: number;
}> = ({ frame, sc, pronX, verbX, pronText, verbText, yes, qY, rowY, swapY }) => {
  if (frame < sc.liftStart - 6) return null;

  const liftEnd = sc.liftStart + sc.liftD;
  const swapStart = liftEnd + sc.liftHoldD;
  const swapEnd = swapStart + sc.swapD;
  const dropStart = swapEnd + sc.swapHoldD;
  const verbDropStart = dropStart + sc.verbDropDelay;
  const fadeGuide = 1 - seg(frame, sc.verbLand, sc.verbLand + 12);
  const guideReveal = ease(seg(frame, sc.liftStart - 6, swapStart + sc.swapD * 0.5));

  const pArcCx = (pronX + SLOT_X[1]) / 2;
  const pArcCy = swapY - 62;
  const vArcCx = (verbX + SLOT_X[2]) / 2;
  const vArcCy = swapY + 62;
  const crossX = (pArcCx + vArcCx) / 2;

  const pronSize = pronText.length >= 5 ? 62 : 72;
  const verbSize = yes ? 72 : 60;

  const calcPron = () => {
    if (frame < liftEnd) {
      const u = easeSine(seg(frame, sc.liftStart, liftEnd));
      return { x: pronX, y: lerp(qY, swapY, u), rot: 0, scale: lerp(1, 1.08, u), sx: 1, sy: 1, inAir: frame >= sc.liftStart };
    }
    if (frame < swapStart) {
      const h = seg(frame, liftEnd, swapStart);
      return { x: pronX, y: swapY - Math.sin(h * Math.PI) * 5, rot: 0, scale: 1.08 + Math.sin(h * Math.PI) * 0.02, sx: 1, sy: 1, inAir: true };
    }
    if (frame < swapEnd) {
      const raw = seg(frame, swapStart, swapEnd);
      const u = easeSine(raw);
      const [x, y] = quadBez(pronX, swapY, pArcCx, pArcCy, SLOT_X[1], swapY, u);
      const arc = Math.sin(raw * Math.PI);
      return { x, y, rot: -6 * arc, scale: 1.08 + arc * 0.05, sx: 1, sy: 1, inAir: true };
    }
    if (frame < dropStart) {
      const h = seg(frame, swapEnd, dropStart);
      return { x: SLOT_X[1], y: swapY - Math.sin(h * Math.PI) * 4, rot: 0, scale: 1.08, sx: 1, sy: 1, inAir: true };
    }
    const raw = seg(frame, dropStart, sc.pronLand);
    const u = easeSine(raw);
    const landed = frame >= sc.pronLand;
    const bounce = landed && frame < sc.pronLand + 10 ? Math.sin(seg(frame, sc.pronLand, sc.pronLand + 10) * Math.PI) : 0;
    return { x: SLOT_X[1], y: lerp(swapY, rowY, u), rot: 0, scale: lerp(1.08, 1, u), sx: 1 + bounce * 0.1, sy: 1 - bounce * 0.08, inAir: !landed };
  };

  const calcVerb = () => {
    if (frame < liftEnd) {
      const u = easeSine(seg(frame, sc.liftStart, liftEnd));
      return { x: verbX, y: lerp(qY, swapY, u), rot: 0, scale: lerp(1, 1.06, u), text: verbText, inAir: frame >= sc.liftStart };
    }
    if (frame < swapStart) {
      const h = seg(frame, liftEnd, swapStart);
      return { x: verbX, y: swapY + Math.sin(h * Math.PI) * 5, rot: 0, scale: 1.06 + Math.sin(h * Math.PI) * 0.02, text: verbText, inAir: true };
    }
    if (frame < swapEnd) {
      const raw = seg(frame, swapStart, swapEnd);
      const u = easeSine(raw);
      const [x, y] = quadBez(verbX, swapY, vArcCx, vArcCy, SLOT_X[2], swapY, u);
      const arc = Math.sin(raw * Math.PI);
      return { x, y, rot: 6 * arc, scale: 1.06 + arc * 0.04, text: raw < 0.5 ? verbText : verbText.toLowerCase(), inAir: true };
    }
    if (frame < verbDropStart) {
      const h = seg(frame, swapEnd, dropStart);
      return { x: SLOT_X[2], y: swapY + (frame < dropStart ? Math.sin(h * Math.PI) * 4 : 0), rot: 0, scale: 1.06, text: verbText.toLowerCase(), inAir: true };
    }
    const raw = seg(frame, verbDropStart, sc.verbLand);
    const u = easeSine(raw);
    return { x: SLOT_X[2], y: lerp(swapY, rowY, u), rot: 0, scale: lerp(1.06, 1, u), text: verbText.toLowerCase(), inAir: true };
  };

  const pState = calcPron();
  const vState = calcVerb();
  const swapBadgePop = frame >= swapStart && frame < swapEnd ? Math.sin(seg(frame, swapStart, swapEnd) * Math.PI) : 0;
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
      <Tok x={x} y={y} t={t} c={c} size={size} rotate={rot} scale={scale} scaleX={sx} scaleY={sy} z={z} />
    </>
  );

  return (
    <>
      {fadeGuide > 0 && (
        <Svg zIndex={26}>
          <path
            d={`M${pronX} ${qY} L${pronX} ${swapY} Q${pArcCx} ${pArcCy} ${SLOT_X[1]} ${swapY} L${SLOT_X[1]} ${rowY}`}
            fill="none"
            stroke={SUBJECT}
            strokeWidth={5.5}
            strokeDasharray="6 16"
            strokeDashoffset={-frame * 1.8}
            strokeLinecap="round"
            opacity={0.72 * guideReveal * fadeGuide}
          />
          <path
            d={`M${verbX} ${qY} L${verbX} ${swapY} Q${vArcCx} ${vArcCy} ${SLOT_X[2]} ${swapY} L${SLOT_X[2]} ${rowY}`}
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
      {swapBadgePop > 0.04 && (
        <div
          style={{
            position: 'absolute',
            left: crossX,
            top: swapY,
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
      {verbVisible &&
        sticker(vState.x, vState.y, vState.text, TOBE, verbSize, vState.rot, vState.scale, 1, 1, vState.inAir, 62)}
      {frame >= sc.liftStart &&
        sticker(pState.x, pState.y, pronText, SUBJECT, pronSize, pState.rot, pState.scale, pState.sx, pState.sy, pState.inAir, 64)}
    </>
  );
};

// فعل نشسته‌شده در جواب با انتقال کاملاً هموار به حالت منفی (is→isn't / are→aren't) و پاپ نقطه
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
            textShadow: '0 2px 0 rgba(255,255,255,.68)',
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

// سفر not با سقوط حرف o، جایگزینی با آپاستروف قرمز و جرقه‌های بنفش/طلایی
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
            top: y,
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
          top: y,
          transform: 'translate(-50%,-50%)',
          fontFamily: EN,
          fontSize: 60,
          fontWeight: 700,
          lineHeight: 1.08,
          whiteSpace: 'nowrap',
          display: 'inline-flex',
          alignItems: 'baseline',
          textShadow: '0 2px 0 rgba(255,255,255,0.68)',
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
          {Array.from({ length: 6 }).map((_, i) => {
            const p = seg(m, 0.15, 0.95);
            const ang = Math.PI * 0.1 + (i / 5) * Math.PI * 0.8;
            return (
              <circle
                key={i}
                cx={mx + Math.cos(ang) * p * 36}
                cy={y + 28 + Math.sin(ang) * p * 26}
                r={5.5 * (1 - p * 0.55)}
                fill={i % 2 === 0 ? NOT : YELLOW}
                opacity={(1 - p) * 0.92}
              />
            );
          })}
        </Svg>
      )}
    </>
  );
};

// سینی کامل ساخت جواب جزءبه‌جزء (Yes/No + کامای پیوسته + تعویض سه‌مرحله‌ای + n't + نقطه)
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
  const trayP = pop(frame, sc.yes - 8, 18);
  const badgeColor = yes ? YES : NO;

  const commaProgress = seg(frame, sc.commaAt, sc.commaAt + 12);
  const commaHighlight =
    frame >= sc.commaAt && frame < sc.commaAt + 22 ? Math.sin(((frame - sc.commaAt) / 22) * Math.PI) : 0;
  const dockProgress = !yes ? seg(frame, sc.not + sc.notD * 0.58, sc.not + sc.notD) : 0;
  const periodAt = !yes ? sc.not + sc.notD + 1 : sc.verbLand + 1;
  const periodProgress = seg(frame, periodAt, periodAt + 10);

  const yesEnterU = easeOutBack(seg(frame, sc.yes, sc.yes + sc.yesD));
  const yesX = lerp(-90, SLOT_X[0], yesEnterU) - easeIO(commaProgress) * (COMMA_WIDTH_64 / 2);
  const yesTilt = (1 - seg(frame, sc.yes, sc.yes + sc.yesD)) * -6;

  const flyingCol =
    frame >= sc.liftStart - 6 && frame < sc.pronLand
      ? 1
      : frame >= sc.liftStart - 6 && frame < sc.verbLand
        ? 2
        : -1;

  const ripples = [
    sc.yes + sc.yesD,
    sc.pronLand,
    !yes ? sc.not + sc.notD : sc.verbLand,
  ];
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
          background: 'linear-gradient(180deg,#FFFDF7,#FFEFC2)',
          border: `9px solid ${INK}`,
          borderRadius: 44,
          boxShadow: `0 10px 0 ${badgeColor}, 15px 22px 0 rgba(16,35,63,.32), inset 0 5px 0 rgba(255,255,255,.92)`,
          overflow: 'hidden',
          zIndex: 11,
        }}
      >
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 16, background: `linear-gradient(90deg,${badgeColor},${YELLOW},${SKY})` }} />
      </div>

      {SLOT_X.map((sx, i) => (
        <Slot
          key={i}
          frame={frame}
          at={sc.yes - 4 + i * 5}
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

// نوار شمارش معکوس روان برای مکث تمرین
const PauseBar: React.FC<{ frame: number; from: number; to: number }> = ({ frame, from, to }) => {
  if (frame < from || frame >= to) return null;
  const u = seg(frame, from, to);
  const fadeOut = 1 - seg(frame, to - 10, to);
  const urgent = seg(u, 0.72, 1);
  const fillColor = urgent > 0.3 ? TOBE : u > 0.45 ? '#F59E0B' : GREEN;
  return (
    <div
      style={{
        position: 'absolute',
        left: CX,
        top: 990,
        transform: `translate(-50%,-50%) scale(${0.92 + 0.08 * easeOutBack(seg(frame, from, from + 10)) + urgent * 0.03 * Math.sin(frame * 0.55)})`,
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
          background: 'linear-gradient(180deg,#FFFFFF,#FFF7FB)',
          border: `7px solid ${INK}`,
          borderRadius: 999,
          padding: '8px 38px 15px',
          boxShadow: `0 7px 0 ${PINK}, 10px 13px 0 rgba(16,35,63,.30)`,
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: 48,
          color: INK,
          whiteSpace: 'nowrap',
        }}
      >
        نوبت تو؛ قبل از من جواب بده
      </div>
      <div
        style={{
          width: 480,
          height: 24,
          background: '#FFFFFF',
          border: `5px solid ${INK}`,
          borderRadius: 999,
          overflow: 'hidden',
          boxShadow: '0 4px 0 rgba(16,35,63,.26)',
        }}
      >
        <div
          style={{
            width: `${(1 - u) * 100}%`,
            height: '100%',
            background: fillColor,
            borderRadius: 999,
          }}
        />
      </div>
    </div>
  );
};

const Checklist: React.FC<{ frame: number; start: number; summary?: boolean }> = ({ frame, start, summary = false }) => {
  const rows = summary
    ? ['مشخص کن: جوابت مثبته یا منفی؟', 'مثبت: Yes؛ منفی: No؛ بعد کاما', 'اول ضمیر یا there، بعد همان فعل to be سؤال']
    : ['مشخص کن: جوابت مثبته یا منفی؟', 'مثبت: Yes؛ منفی: No؛ بعد کاما', 'اول ضمیر، بعد همان فعل to be سؤال'];
  const fills = ['linear-gradient(180deg,#EAF6FF,#CDEBFF)', 'linear-gradient(180deg,#FFF8D6,#FFE98A)', 'linear-gradient(180deg,#E9FFF1,#BFF0CE)'];
  const accents = [SKY, YELLOW, GREEN];
  const activeIdx = Math.min(2, Math.floor(Math.max(0, frame - start) / 60));

  return (
    <>
      {rows.map((r, i) => {
        const p = pop(frame, start + i * 60, 22);
        const isCurrent = frame >= start + i * 60 && i === activeIdx;
        const done = frame >= start + (i + 1) * 60;
        const glow = isCurrent ? 1 : 0;
        return (
          <div
            key={r}
            style={{
              position: 'absolute',
              left: CX,
              top: 528 + i * 212 + p.y,
              transform: `translate(-50%,-50%) rotate(${i % 2 === 0 ? -0.7 : 0.7}deg) scale(${p.scale * (isCurrent ? 1.02 + Math.sin(frame * 0.2) * 0.012 : 1)})`,
              opacity: p.opacity,
              width: 740,
              minHeight: 152,
              padding: '26px 96px 34px 32px',
              borderRadius: 42,
              background: fills[i],
              border: `8px solid ${glow ? YES : INK}`,
              boxShadow: `0 9px 0 ${accents[i]}, ${glow ? `0 0 0 6px ${withAlpha(YES, 0.2)},` : ''} 13px 18px 0 rgba(16,35,63,.30), inset 0 5px 0 rgba(255,255,255,.9)`,
              fontFamily: FONT,
              fontWeight: 900,
              fontSize: summary ? 42 : 48,
              color: INK,
              textAlign: 'center',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 20,
            }}
          >
            <span
              style={{
                position: 'absolute',
                right: 24,
                top: '50%',
                transform: 'translateY(-50%) rotate(-4deg)',
                width: 58,
                height: 58,
                borderRadius: '50%',
                background: done ? GREEN : YELLOW,
                color: done ? '#FFFFFF' : INK,
                border: `6px solid ${INK}`,
                boxShadow: '0 5px 0 rgba(16,35,63,.28)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 34,
              }}
            >
              {done ? '✓' : ['۱', '۲', '۳'][i]}
            </span>
            {r}
          </div>
        );
      })}
      {summary && frame >= 4800 && (
        <div
          style={{
            position: 'absolute',
            left: CX,
            top: 1212,
            transform: `translate(-50%,-50%) rotate(-1deg) scale(${pop(frame, 4800).scale})`,
            opacity: pop(frame, 4800).opacity,
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: 40,
            color: INK,
            background: 'linear-gradient(180deg,#FFFFFF,#E9FFF1)',
            border: `7px solid ${YES}`,
            borderRadius: 999,
            padding: '8px 34px 14px',
            whiteSpace: 'nowrap',
            boxShadow: '0 6px 0 rgba(16,35,63,.28)',
            zIndex: 24,
          }}
        >
          ✓ Yes: فعل کامل
        </div>
      )}
      {summary && frame >= 4830 && (
        <div
          style={{
            position: 'absolute',
            left: CX,
            top: 1334,
            transform: `translate(-50%,-50%) rotate(1deg) scale(${pop(frame, 4830).scale})`,
            opacity: pop(frame, 4830).opacity,
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: 36,
            color: INK,
            background: 'linear-gradient(180deg,#FFFFFF,#F6E8FF)',
            border: `7px solid ${NO}`,
            borderRadius: 999,
            padding: '8px 34px 14px',
            whiteSpace: 'nowrap',
            boxShadow: '0 6px 0 rgba(16,35,63,.28)',
            zIndex: 24,
          }}
        >
          No: معمولاً کوتاه؛ کامل هم درسته
        </div>
      )}
    </>
  );
};

type Exercise = {
  q: string[];
  fa: string;
  yes: boolean;
  subject: string;
  verb: string;
  icon: string;
  groupTag?: 'we' | 'they';
  thereTag?: 'مفرد' | 'جمع';
};
const EXERCISES: Exercise[] = [
  { q: ['Is', 'he', 'a', 'student?'], fa: 'آیا او یک دانش‌آموز است؟', yes: true, subject: 'he', verb: 'is', icon: 'boyStudent' },
  { q: ['Is', 'it', 'a', 'pen?'], fa: 'آیا آن یک خودکار است؟', yes: false, subject: 'it', verb: 'is', icon: 'pen' },
  { q: ['Are', 'we', 'students?'], fa: 'آیا ما دانش‌آموزیم؟', yes: true, subject: 'we', verb: 'are', icon: 'groupStudents', groupTag: 'we' },
  { q: ['Are', 'they', 'teachers?'], fa: 'آیا آن‌ها معلم‌اند؟', yes: false, subject: 'they', verb: 'are', icon: 'teachers' },
  { q: ['Is', 'it', 'a', 'book?'], fa: 'آیا آن یک کتاب است؟', yes: true, subject: 'it', verb: 'is', icon: 'book' },
  { q: ['Are', 'we', 'teachers?'], fa: 'آیا ما معلمیم؟', yes: false, subject: 'we', verb: 'are', icon: 'teachers' },
  { q: ['Are', 'they', 'students?'], fa: 'آیا آن‌ها دانش‌آموزند؟', yes: true, subject: 'they', verb: 'are', icon: 'groupStudents', groupTag: 'they' },
];
const THERE_EXERCISES: Exercise[] = [
  { q: ['Are', 'there', 'pens?'], fa: 'آیا خودکارهایی وجود دارند؟', yes: false, subject: 'there', verb: 'are', icon: 'pens', thereTag: 'جمع' },
  { q: ['Are', 'there', 'books?'], fa: 'آیا کتاب‌هایی وجود دارند؟', yes: true, subject: 'there', verb: 'are', icon: 'books', thereTag: 'جمع' },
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
      <Illustration frame={frame} kind={ex.icon} at={start + 12} y={408} groupTag={ex.groupTag} thereTag={ex.thereTag} />
      <CardFrame y={650} h={196} accent={ex.yes ? YES : NO} />
      <Question frame={frame} tokens={ex.q} at={start + 24} y={650} copyTrigger={sc.liftStart} />
      {local >= 68 && local < 156 && <Label text={ex.fa} y={818} size={48} color="#FFFFFF" at={start + 68} frame={frame} />}
      <PauseBar frame={frame} from={start + 90} to={start + 157} />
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
  const p = pop(frame, at, 22);
  return (
    <>
      <Pill frame={frame} text={title} at={at} />
      <Svg zIndex={18}>
        <circle cx={CX} cy={720} r={255 + Math.sin(frame * 0.1) * 8} fill="#FFFFFF" opacity={0.16} />
        <circle
          cx={CX}
          cy={720}
          r={205}
          fill="none"
          stroke={YELLOW}
          strokeWidth={8}
          strokeDasharray="24 20"
          strokeLinecap="round"
          opacity={0.55}
          transform={`rotate(${frame * 0.45} ${CX} 720)`}
        />
        {Array.from({ length: 6 }).map((_, j) => {
          const ang = frame * 0.04 + (j / 6) * Math.PI * 2;
          return (
            <circle
              key={j}
              cx={CX + Math.cos(ang) * 282}
              cy={720 + Math.sin(ang) * 250}
              r={8 + Math.sin(frame * 0.18 + j) * 3}
              fill={[YELLOW, PINK, '#FFFFFF'][j % 3]}
              opacity={0.9}
            />
          );
        })}
        <ellipse cx={CX} cy={1015} rx={190} ry={34} fill="#063B24" opacity={0.28} />
        <g opacity={p.opacity} transform={`translate(${CX} ${760 + p.y}) scale(${p.scale}) translate(${-CX} -760)`}>
          <MascotCharacter x={CX} y={790 + Math.sin(frame * 0.14) * 7} scale={0.92} frame={frame + 40} emotion="happy" pose="point" look="center" hoodieColor="#243B6B" />
        </g>
      </Svg>
      {subtitle && <Label text={subtitle} y={1126} size={70} color="#fff" at={at + 8} frame={frame} />}
    </>
  );
};

// کارت بصری «در Yes فعل کامل میاد / مخفف نمیاد» با ضربدر متحرک روی she's
const YesRuleCard: React.FC<{ frame: number }> = ({ frame }) => {
  const showCross = frame >= B.noContr;
  const crossDraw = ease(seg(frame, B.noContr, B.noContr + 14));
  const sheBadgeP = pop(frame, B.noContr - 2, 16);
  const isBreath = 1 + 0.04 * Math.sin(frame * 0.22);

  return (
    <>
      <Pill frame={frame} text="در Yes" at={B.yesRule} color={YES} />
      <Illustration frame={frame} kind="girlStudent" at={B.yesRule} />
      <CardFrame y={840} h={540} accent={YES} />
      <div
        dir="ltr"
        style={{
          position: 'absolute',
          left: CX,
          top: 726,
          transform: `translate(-50%,-50%) scale(${pop(frame, B.yesRule + 6, 18).scale})`,
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          fontFamily: EN,
          fontWeight: 700,
          fontSize: 92,
          whiteSpace: 'nowrap',
          zIndex: 24,
        }}
      >
        <span style={{ color: YES, background: '#fff', border: `7px solid ${INK}`, borderRadius: 26, padding: '0 22px', boxShadow: '0 6px 0 rgba(16,35,63,.28)' }}>
          Yes,
        </span>
        <span style={{ color: SUBJECT, background: '#fff', border: `7px solid ${INK}`, borderRadius: 26, padding: '0 22px', boxShadow: '0 6px 0 rgba(16,35,63,.28)' }}>
          she
        </span>
        <span
          style={{
            color: TOBE,
            background: '#FFF3C4',
            border: `9px solid ${YES}`,
            borderRadius: 28,
            padding: '0 26px',
            transform: `scale(${isBreath})`,
            boxShadow: `0 0 0 8px rgba(0,127,115,.18), 0 7px 0 rgba(16,35,63,.28)`,
          }}
        >
          is
        </span>
        <span style={{ color: INK }}>.</span>
      </div>
      <Label text="✓ فعل کامل میاد" y={874} size={58} color={YES} at={B.yesRule + 10} frame={frame} />
      {showCross && (
        <>
          <div
            style={{
              position: 'absolute',
              left: CX,
              top: 992,
              transform: `translate(-50%,-50%) scale(${sheBadgeP.scale})`,
              opacity: sheBadgeP.opacity,
              display: 'flex',
              alignItems: 'center',
              gap: 20,
              zIndex: 25,
            }}
          >
            <div style={{ position: 'relative', fontFamily: EN, fontSize: 66, fontWeight: 700, color: '#64748B', background: '#FEF2F2', border: `6px solid ${TOBE}`, borderRadius: 24, padding: '2px 30px', direction: 'ltr' }}>
              Yes, she's.
              <svg viewBox="0 0 260 88" preserveAspectRatio="none" style={{ position: 'absolute', inset: -6, width: 'calc(100% + 12px)', height: 'calc(100% + 12px)', pointerEvents: 'none' }}>
                <line x1={18} y1={72} x2={lerp(18, 242, crossDraw)} y2={lerp(72, 16, crossDraw)} stroke={TOBE} strokeWidth={10} strokeLinecap="round" />
                {crossDraw > 0.3 && (
                  <line
                    x1={242}
                    y1={72}
                    x2={lerp(242, 18, seg(crossDraw, 0.3, 1))}
                    y2={lerp(72, 16, seg(crossDraw, 0.3, 1))}
                    stroke={TOBE}
                    strokeWidth={10}
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </div>
          </div>
          <Label text="مخفف، یعنی شکل کوتاه، نمیاد" y={1082} size={44} color={NO} at={B.noContr + 4} frame={frame} />
        </>
      )}
    </>
  );
};

// معرفی there با انیمیشن جایگزینی نرم she → there داخل خانه آبی
const ThereIntroScene: React.FC<{ frame: number }> = ({ frame }) => {
  const swapT = easeIO(seg(frame, B.thereSlot, B.thereSlot + 22));
  const rippleT = frame >= B.thereSlot + 14 ? seg(frame, B.thereSlot + 14, B.thereSlot + 34) : -1;
  return (
    <>
      <Pill frame={frame} text="حالا there" at={B.thereIntro} />
      <Illustration frame={frame} kind="book" at={B.thereIntro + 8} thereTag="مفرد" />
      <CardFrame y={830} h={520} accent={SKY} />
      {frame < B.thereIntro + 60 ? (
        <Tok
          x={CX}
          y={790}
          t="there"
          c={SUBJECT}
          size={104}
          scale={pop(frame, B.thereIntro).scale}
          opacity={pop(frame, B.thereIntro).opacity}
        />
      ) : (
        <>
          <div
            dir="ltr"
            style={{
              position: 'absolute',
              left: CX,
              top: 758,
              transform: 'translate(-50%,-50%)',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              fontFamily: EN,
              fontWeight: 700,
              fontSize: 52,
              whiteSpace: 'nowrap',
              zIndex: 24,
            }}
          >
            <span style={{ color: YES, background: '#fff', border: `6px solid ${INK}`, borderRadius: 22, padding: '2px 16px', boxShadow: '0 5px 0 rgba(16,35,63,.25)' }}>
              Yes/No
            </span>
            <span style={{ color: INK }}>,</span>
            <span
              style={{
                position: 'relative',
                width: 196,
                height: 106,
                border: `8px solid ${SUBJECT}`,
                borderRadius: 30,
                background: swapT > 0.2 ? '#DCF2FF' : '#EAF6FF',
                boxShadow: `inset 0 4px 0 rgba(255,255,255,.9), 0 6px 0 rgba(16,35,63,.22)${rippleT >= 0 && rippleT < 1 ? `, 0 0 0 ${rippleT * 18}px ${withAlpha(YELLOW, (1 - rippleT) * 0.7)}` : ''}`,
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  color: SUBJECT,
                  transform: `translateY(${-swapT * 96}px)`,
                  opacity: 1 - swapT,
                }}
              >
                she
              </span>
              <span
                style={{
                  position: 'absolute',
                  color: SUBJECT,
                  transform: `translateY(${(1 - swapT) * 96}px) scale(${0.86 + 0.14 * swapT})`,
                  opacity: swapT,
                }}
              >
                there
              </span>
            </span>
            <span style={{ color: TOBE, background: '#fff', border: `6px solid ${INK}`, borderRadius: 24, padding: '2px 20px', boxShadow: '0 5px 0 rgba(16,35,63,.25)' }}>
              is/are
            </span>
          </div>
          <Label text="همان فعل to be سؤال" y={878} size={46} color={TOBE} />
        </>
      )}
      {frame >= B.thereIntro + 90 && frame < B.thereSlot && (
        <Label text="there ضمیر نیست" y={992} size={58} at={B.thereIntro + 90} frame={frame} />
      )}
      {frame >= B.thereSlot && (
        <Label text="فقط همان جای ضمیر می‌نشیند" y={992} size={54} color={YES} at={B.thereSlot + 8} frame={frame} />
      )}
    </>
  );
};

export const ScenePart8V2: React.FC = () => {
  const frame = useCurrentFrame();
  const exIndex = Math.floor((frame - B.ex0) / 270);
  const thereExIndex = Math.floor((frame - B.thereEx0) / 270);
  const guidedQ = ['Is', 'she', 'a', 'student?'];
  const thereQ = ['Is', 'there', 'a', 'book?'];

  return (
    <CameraRig keyframes={CAMERA_KEYFRAMES} handheld={0.2} handheldSeed={8} impacts={CAMERA_IMPACTS} originX="40%" originY="47%">
      <AbsoluteFill style={{ overflow: 'hidden' }}>
        <BorrowedBg frame={frame} />

        {frame < B.positive && (
          <>
            <Pill frame={frame} text="سؤال" at={0} />
            <Illustration frame={frame} kind="girlStudent" at={8} />
            <CardFrame y={700} h={430} accent={SKY} />
            <Question frame={frame} tokens={guidedQ} at={24} y={646} />
            {frame >= B.questionFa && <Label text="آیا او یک دانش‌آموز است؟" y={786} size={54} at={B.questionFa} frame={frame} />}
            {frame >= B.how && <Label text="جواب کوتاه چطور ساخته می‌شه؟" y={1020} size={60} color={YELLOW} at={B.how} frame={frame} />}
          </>
        )}

        {frame >= B.positive && frame < B.yesRule && (
          <>
            <Pill frame={frame} text="اگه جواب مثبته و بله هست" at={B.positive} color={YES} />
            <Illustration frame={frame} kind="girlStudent" at={B.positive} />
            <CardFrame y={640} h={198} accent={YES} />
            <Question frame={frame} tokens={guidedQ} at={B.positive} y={640} copyTrigger={SCHEDULES.guidedYes.liftStart} />
            <AnswerBuild
              frame={frame}
              sc={SCHEDULES.guidedYes}
              yes
              subject="she"
              verb="is"
              qTokens={guidedQ}
              qY={640}
              y={1040}
              swapY={840}
            />
          </>
        )}

        {frame >= B.yesRule && frame < B.negative && <YesRuleCard frame={frame} />}

        {frame >= B.negative && frame < B.checklist && (
          <>
            <Pill frame={frame} text="اگه جواب منفیه و خیر هست" at={B.negative} color={NO} />
            <Illustration frame={frame} kind="girlStudent" at={B.negative} />
            <CardFrame y={640} h={198} accent={NO} />
            <Question frame={frame} tokens={guidedQ} at={B.negative} y={640} copyTrigger={SCHEDULES.guidedNo.liftStart} />
            <AnswerBuild
              frame={frame}
              sc={SCHEDULES.guidedNo}
              yes={false}
              subject="she"
              verb="is"
              qTokens={guidedQ}
              qY={640}
              y={1040}
              swapY={840}
            />
          </>
        )}

        {frame >= B.checklist && frame < B.practiceIntro && (
          <>
            <Pill frame={frame} text="هر بار همین سه قدم" at={B.checklist} />
            <Checklist frame={frame} start={B.check1} />
          </>
        )}

        {frame >= B.practiceIntro && frame < B.ex0 && (
          <MascotScene frame={frame} at={B.practiceIntro} title="نوبت تو" subtitle="قبل از من جواب بده" />
        )}

        {frame >= B.ex0 && frame < B.thereIntro && exIndex >= 0 && exIndex < EXERCISES.length && (
          <ExerciseScene
            frame={frame}
            start={B.ex0 + exIndex * 270}
            ex={EXERCISES[exIndex]}
            badge={`${['۱', '۲', '۳', '۴', '۵', '۶', '۷'][exIndex]} / ۷`}
          />
        )}

        {frame >= B.thereIntro && frame < B.thereYesQ && <ThereIntroScene frame={frame} />}

        {frame >= B.thereYesQ && frame < B.thereNo && (
          <>
            <Pill frame={frame} text="اگه جواب مثبته" at={B.thereYes - 30} color={YES} />
            <Illustration frame={frame} kind="book" at={B.thereYesQ} thereTag="مفرد" />
            <CardFrame y={640} h={198} accent={YES} />
            <Question frame={frame} tokens={thereQ} at={B.thereYesQ} y={640} copyTrigger={SCHEDULES.thereYes.liftStart} />
            {frame >= B.thereYesQ + 60 && frame < B.thereYes - 12 && (
              <Label text="آیا یک کتاب وجود دارد؟" y={824} size={54} color="#FFFFFF" at={B.thereYesQ + 60} frame={frame} />
            )}
            {frame >= B.thereYes && (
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
            )}
          </>
        )}

        {frame >= B.thereNo && frame < B.therePractice && (
          <>
            <Pill frame={frame} text="اگه جواب منفیه" at={B.thereNo} color={NO} />
            <Illustration frame={frame} kind="book" at={B.thereNo} thereTag="مفرد" />
            <CardFrame y={640} h={198} accent={NO} />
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
          <MascotScene frame={frame} at={B.therePractice} title="نوبت تو" subtitle="حالا نوبت توئه" />
        )}

        {frame >= B.thereEx0 && frame < B.summary && thereExIndex >= 0 && thereExIndex < THERE_EXERCISES.length && (
          <ExerciseScene
            frame={frame}
            start={B.thereEx0 + thereExIndex * 270}
            ex={THERE_EXERCISES[thereExIndex]}
            badge={`${['۱', '۲'][thereExIndex]} / ۲`}
          />
        )}

        {frame >= B.summary && frame < B.comment && (
          <>
            <Pill frame={frame} text="جمع‌بندی" at={B.summary} />
            <Checklist frame={frame} start={B.sum1} summary />
          </>
        )}

        {frame >= B.comment && frame < B.next && (
          <>
            <Pill frame={frame} text="سؤال کامنت" at={B.comment} />
            <Illustration frame={frame} kind="teachers" at={B.comment + 8} />
            <CardFrame y={700} h={430} accent={PINK} />
            <Question frame={frame} tokens={['Are', 'there', 'teachers?']} at={B.comment} y={648} />
            {frame >= B.commentFa && <Label text="آیا معلم‌هایی وجود دارند؟" y={788} size={52} at={B.commentFa} frame={frame} />}
            {frame >= B.commentWrite && (
              <Label text="جواب منفی کوتاه رو تو کامنت بنویس" y={1020} size={54} color={YELLOW} at={B.commentWrite} frame={frame} />
            )}
          </>
        )}

        {frame >= B.next && (
          <>
            <Pill frame={frame} text="قسمت بعد" at={B.next} />
            {frame >= B.bye && (
              <Svg zIndex={8}>
                <g transform={`translate(${CX} 700) rotate(${frame * 0.45})`} opacity={0.22}>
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
              scale={pop(frame, B.next, 20).scale}
              opacity={pop(frame, B.next, 20).opacity}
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
                      transform: `translate(-50%,-50%) rotate(-2deg) scale(${pop(frame, B.youChip).scale})`,
                      opacity: pop(frame, B.youChip).opacity,
                      background: 'linear-gradient(180deg,#EAF9FF,#CBEFFF)',
                      border: `8px solid ${INK}`,
                      borderRadius: 38,
                      padding: '16px 54px 24px',
                      boxShadow: '0 8px 0 rgba(16,35,63,.28)',
                      fontFamily: EN,
                      fontWeight: 700,
                      fontSize: 82,
                      color: SUBJECT,
                      zIndex: 24,
                    }}
                  >
                    <span style={{ position: 'absolute', top: -24, right: -18, width: 46, height: 46, borderRadius: '50%', background: YELLOW, border: `5px solid ${INK}`, fontFamily: FONT, fontSize: 28, fontWeight: 900, color: INK, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>۱</span>
                    you
                  </div>
                )}
                {frame >= B.namesChip && (
                  <div
                    style={{
                      position: 'absolute',
                      left: CX + 186,
                      top: 608 + Math.sin(frame * 0.12 + 1.5) * 4,
                      transform: `translate(-50%,-50%) rotate(2deg) scale(${pop(frame, B.namesChip).scale})`,
                      opacity: pop(frame, B.namesChip).opacity,
                      background: 'linear-gradient(180deg,#FFF7FB,#FFE3EF)',
                      border: `8px solid ${INK}`,
                      borderRadius: 38,
                      padding: '16px 54px 24px',
                      boxShadow: '0 8px 0 rgba(16,35,63,.28)',
                      fontFamily: FONT,
                      fontWeight: 900,
                      fontSize: 70,
                      color: INK,
                      zIndex: 24,
                    }}
                  >
                    <span style={{ position: 'absolute', top: -24, right: -18, width: 46, height: 46, borderRadius: '50%', background: YELLOW, border: `5px solid ${INK}`, fontFamily: FONT, fontSize: 28, fontWeight: 900, color: INK, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>۲</span>
                    اسم‌ها
                  </div>
                )}
                <Label text="تو جواب چی می‌شن؟" y={746} size={62} />
                {frame >= B.follow && (
                  <>
                    <Label text="لایک و فالو یادت نره" y={846} size={54} color={YES} at={B.follow} frame={frame} />
                    <div
                      dir="ltr"
                      style={{
                        position: 'absolute',
                        left: CX,
                        top: 948,
                        transform: `translate(-50%,-50%) rotate(${Math.sin(frame * 0.14) * 1.2}deg) scale(${pop(frame, B.follow).scale * (1 + 0.025 * Math.sin(frame * 0.25))})`,
                        opacity: pop(frame, B.follow).opacity,
                        background: 'linear-gradient(180deg,#FFE066,#FFC400)',
                        color: SUBJECT,
                        border: `8px solid ${INK}`,
                        borderRadius: 34,
                        padding: '10px 46px 16px',
                        boxShadow: '0 8px 0 rgba(16,35,63,.30)',
                        fontFamily: EN,
                        fontWeight: 700,
                        fontSize: 60,
                        overflow: 'hidden',
                        zIndex: 26,
                      }}
                    >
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
                  transform: `translate(-50%,-50%) rotate(${Math.sin(frame * 0.18) * 1.8}deg) scale(${pop(frame, B.bye, 18).scale * (1 + 0.035 * Math.sin(frame * 0.28))})`,
                  fontFamily: FONT,
                  fontSize: 124,
                  fontWeight: 900,
                  color: INK,
                  textShadow: `0 7px 0 ${YELLOW}`,
                  whiteSpace: 'nowrap',
                  zIndex: 26,
                }}
              >
                می‌بینمت!
              </div>
            )}
            <Svg zIndex={22}>
              {Array.from({ length: 12 }).map((_, j) => {
                const ang = frame * 0.032 + (j / 12) * Math.PI * 2;
                return (
                  <circle
                    key={j}
                    cx={CX + Math.cos(ang) * 398}
                    cy={690 + Math.sin(ang) * 304}
                    r={7 + 3 * Math.sin(frame * 0.14 + j * 1.1)}
                    fill={[YELLOW, PINK, SKY, '#FFFFFF'][j % 4]}
                    opacity={0.92}
                  />
                );
              })}
              {frame >= B.bye &&
                Array.from({ length: 24 }).map((_, j) => {
                  const t = ease(seg(frame, B.bye, B.bye + 26));
                  const ang = (j / 24) * Math.PI * 2 + 0.12;
                  const dist = 1 + (j % 3) * 0.18;
                  const cx = CX + Math.cos(ang) * 340 * t * dist;
                  const cy = 690 + Math.sin(ang) * 265 * t * dist + t * t * 36;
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
              <ellipse cx={frame >= B.bye ? CX : 205} cy={1272} rx={120} ry={22} fill="#063B24" opacity={0.3} />
              <MascotCharacter
                x={frame >= B.bye ? CX : 205}
                y={1242 + Math.sin(frame * 0.14) * 5}
                scale={frame >= B.bye ? 0.72 : 0.62}
                frame={frame + 40}
                emotion="happy"
                pose={frame >= B.bye ? 'celebrate' : 'point'}
                look="center"
                hoodieColor="#243B6B"
              />
            </Svg>
          </>
        )}
      </AbsoluteFill>
    </CameraRig>
  );
};
