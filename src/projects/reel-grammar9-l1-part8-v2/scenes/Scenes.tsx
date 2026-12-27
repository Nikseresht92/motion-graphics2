import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { CameraImpact, CameraKeyframe, CameraRig, MascotCharacter } from '../../../engine';
import { G9P8V2_BEATS as B } from '../storyboard';
import { BorrowedBg, BorrowedSignIcon, Svg } from './Visuals';

// v2 بدون «واقعیت»: همان سؤال یک بار با Yes و یک بار با No جواب داده می‌شود.
// هویت بصری از نسخه قبلی قرض گرفته شده است؛ لایه‌های شلوغ و کارت واقعیت برنگشته‌اند.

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

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const seg = (f: number, a: number, b: number) => clamp01((f - a) / Math.max(1, b - a));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const easeIO = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOutBack = (t: number) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const pop = (f: number, at: number, dur = 18) => {
  const t = seg(f, at, at + dur);
  return { opacity: t, scale: 0.82 + 0.18 * easeOutBack(t), y: (1 - ease(t)) * 26 };
};

// دوربین نسخه قبلی، با زوم امن و تمرکز روی لحظه نشستن جواب‌ها
const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  { frame: 0, zoom: 1, panX: 0, panY: 0, rotate: 0 },
  { frame: 28, zoom: 1.04, panX: 0, panY: 16, rotate: -0.3, easing: 'cinematic' },
  { frame: B.positive, zoom: 1.015, panX: 0, panY: 6, rotate: 0, easing: 'easeInOut' },
  { frame: B.answerYes, zoom: 1.05, panX: -8, panY: -10, rotate: 0.25, easing: 'cinematic' },
  { frame: B.yesRule, zoom: 1.025, panX: 0, panY: 0, rotate: 0, easing: 'easeInOut' },
  { frame: B.negative, zoom: 1.015, panX: 0, panY: 6, rotate: 0, easing: 'easeInOut' },
  { frame: B.answerNo, zoom: 1.05, panX: -8, panY: -14, rotate: -0.25, easing: 'cinematic' },
  { frame: B.checklist, zoom: 1.01, panX: 0, panY: 0, rotate: 0, easing: 'easeInOut' },
  { frame: B.practiceIntro, zoom: 1.035, panX: 0, panY: -6, rotate: 0.2, easing: 'cinematic' },
  { frame: B.ex0 + 720, zoom: 1.01, panX: 0, panY: 0, rotate: 0, easing: 'easeInOut' },
  { frame: B.thereIntro, zoom: 1.04, panX: 0, panY: -8, rotate: -0.2, easing: 'cinematic' },
  { frame: B.thereYesQ, zoom: 1.015, panX: 0, panY: 4, rotate: 0, easing: 'easeInOut' },
  { frame: B.summary, zoom: 1.01, panX: 0, panY: 0, rotate: 0, easing: 'easeInOut' },
  { frame: B.comment, zoom: 1.035, panX: 0, panY: 10, rotate: -0.25, easing: 'cinematic' },
  { frame: B.next, zoom: 1, panX: 0, panY: 0, rotate: 0, easing: 'easeInOut' },
  { frame: B.bye, zoom: 1.05, panX: 0, panY: -8, rotate: 0, easing: 'easeOut' },
  { frame: B.end, zoom: 1.035, panX: 0, panY: -6, rotate: 0, easing: 'easeInOut' },
];
const CAMERA_IMPACTS: CameraImpact[] = [
  { frame: B.answerYes, intensity: 4, duration: 9, mode: 'punch' },
  { frame: B.answerNo, intensity: 5, duration: 10, mode: 'punch' },
  { frame: B.thereYes + 116, intensity: 4, duration: 9, mode: 'punch' },
  { frame: B.thereNo + 145, intensity: 5, duration: 10, mode: 'punch' },
  { frame: B.youChip, intensity: 4, duration: 9, mode: 'punch' },
  { frame: B.bye, intensity: 7, duration: 14, frequency: 1.8, mode: 'omni' },
];

const Pill: React.FC<{ frame: number; text: string; at: number; color?: string }> = ({ frame, text, at, color = YELLOW }) => {
  const p = pop(frame, at);
  const shadow = color === YELLOW ? PINK : color;
  return (
    <div style={{ position: 'absolute', left: CX, top: 150, transform: `translate(-50%,${p.y}px) rotate(-1.6deg) scale(${p.scale})`, opacity: p.opacity, background: color === YELLOW ? 'linear-gradient(180deg,#FFE066,#FFC400)' : `linear-gradient(180deg,${color},${color})`, color: color === YELLOW ? INK : '#fff', border: `8px solid ${INK}`, borderRadius: 999, boxShadow: `0 8px 0 ${shadow}, 12px 16px 0 rgba(16,35,63,.34), inset 0 4px 0 rgba(255,255,255,.55)`, padding: '8px 46px 17px', fontFamily: FONT, fontWeight: 900, fontSize: 52, whiteSpace: 'nowrap', zIndex: 40 }}>
      {text}
    </div>
  );
};

const CardFrame: React.FC<{ y: number; h: number; accent?: string; opacity?: number; scale?: number; rotate?: number }> = ({ y, h, accent = SKY, opacity = 1, scale = 1, rotate = 0 }) => (
  <div style={{ position: 'absolute', left: CX, top: y, width: 760, height: h, transform: `translate(-50%,-50%) rotate(${rotate}deg) scale(${scale})`, opacity, background: 'linear-gradient(180deg,#FFFDF7 0%,#FFF3D6 100%)', border: `9px solid ${INK}`, borderRadius: 44, boxShadow: `0 10px 0 ${accent}, 15px 22px 0 rgba(16,35,63,.34), inset 0 5px 0 rgba(255,255,255,.92)`, overflow: 'hidden', zIndex: 10 }}>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 18, background: `linear-gradient(90deg,${accent},${YELLOW},${PINK})`, opacity: 0.9 }} />
    <div style={{ position: 'absolute', left: -70, top: -90, width: 300, height: 190, borderRadius: '50%', background: 'rgba(255,255,255,.58)', transform: 'rotate(-18deg)' }} />
    <div style={{ position: 'absolute', right: -90, bottom: -120, width: 320, height: 220, borderRadius: '50%', background: 'rgba(0,168,255,.10)' }} />
  </div>
);

const Label: React.FC<{ text: string; y: number; color?: string; size?: number; x?: number }> = ({ text, y, color = INK, size = 52, x = CX }) => (
  <div style={{ position: 'absolute', left: x, top: y, transform: 'translate(-50%,-50%)', fontFamily: FONT, fontWeight: 900, fontSize: size, color, whiteSpace: 'nowrap', textAlign: 'center', textShadow: color === '#fff' || color === YELLOW ? '0 4px 0 rgba(16,35,63,.38)' : '0 2px 0 rgba(255,255,255,.65)', zIndex: 35 }}>{text}</div>
);

const Illustration: React.FC<{ frame: number; kind: string; at: number; y?: number; groupTag?: 'we' | 'they'; thereTag?: 'مفرد' | 'جمع'; scale?: number }> = ({ frame, kind, at, y = 392, groupTag, thereTag, scale = 1.02 }) => {
  const p = pop(frame, at, 20);
  const bob = Math.sin(frame * 0.085) * 3;
  return (
    <>
      <div style={{ position: 'absolute', left: CX, top: y + bob + p.y, width: 560, height: 224, transform: `translate(-50%,-50%) rotate(-0.7deg) scale(${p.scale})`, opacity: p.opacity, background: 'linear-gradient(180deg,#F0F8FF 0%,#D6ECFF 100%)', border: `8px solid ${INK}`, borderRadius: 42, boxShadow: '0 9px 0 #1A355E, 13px 18px 0 rgba(16,35,63,.32), inset 0 5px 0 rgba(255,255,255,.9)', overflow: 'hidden', zIndex: 12 }}>
        <div style={{ position: 'absolute', left: -40, top: -70, width: 280, height: 150, borderRadius: '50%', background: 'rgba(255,255,255,.62)' }} />
        <div style={{ position: 'absolute', left: '50%', bottom: -72, width: 560, height: 150, transform: 'translateX(-50%)', borderRadius: '50%', background: 'rgba(0,168,255,.24)' }} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 14, background: `linear-gradient(90deg,${SKY},${YELLOW},${PINK})` }} />
      </div>
      <Svg zIndex={16}>
        <g opacity={p.opacity} transform={`translate(${CX} ${y + bob + p.y}) scale(${scale * p.scale}) translate(${-CX} ${-(y + bob + p.y)})`}>
          <BorrowedSignIcon kind={kind} x={CX} y={y + bob + p.y - 8} frame={frame} groupTag={groupTag} thereTag={thereTag} />
        </g>
      </Svg>
    </>
  );
};

const Token: React.FC<{ text: string; x: number; y: number; color: string; size?: number; opacity?: number; scale?: number; rotate?: number; sticker?: boolean }> = ({ text, x, y, color, size = 80, opacity = 1, scale = 1, rotate = 0, sticker = true }) => {
  const w = Math.max(74, text.length * size * 0.56 + 34);
  return (
    <div dir="ltr" style={{ position: 'absolute', left: x, top: y, width: sticker ? w : undefined, height: sticker ? size * 1.28 : undefined, transform: `translate(-50%,-50%) rotate(${rotate}deg) scale(${scale})`, opacity, display: 'flex', alignItems: 'center', justifyContent: 'center', background: sticker ? 'linear-gradient(180deg,#FFFFFF,#FFF7E6)' : 'transparent', border: sticker ? `6px solid ${INK}` : 'none', borderRadius: 26, boxShadow: sticker ? '0 6px 0 rgba(16,35,63,.28), inset 0 3px 0 rgba(255,255,255,.9)' : 'none', fontFamily: EN, fontWeight: 700, fontSize: size, lineHeight: 1.05, color, whiteSpace: 'nowrap', textShadow: '0 2px 0 rgba(255,255,255,.65)', zIndex: 24 }}>
      {text}
    </div>
  );
};

const tokenLayout = (tokens: string[], size = 86) => {
  let widths = tokens.map((t) => Math.max(82, t.length * size * 0.54 + 30));
  let total = widths.reduce((a, b) => a + b, 0) + (tokens.length - 1) * 22;
  const fit = total > 690 ? 690 / total : 1;
  const fittedSize = Math.floor(size * fit);
  widths = tokens.map((t) => Math.max(66, t.length * fittedSize * 0.54 + 30));
  total = widths.reduce((a, b) => a + b, 0) + (tokens.length - 1) * 22;
  let cursor = CX - total / 2;
  const centers = widths.map((w) => { const x = cursor + w / 2; cursor += w + 22; return x; });
  return { widths, total, centers, size: fittedSize };
};

const Question: React.FC<{ frame: number; tokens: string[]; at: number; y?: number; size?: number; ghostFrom?: number; ghostVerbFrom?: number }> = ({ frame, tokens, at, y = 660, size = 82, ghostFrom = -1, ghostVerbFrom = -1 }) => {
  const layout = tokenLayout(tokens, size);
  return (
    <>
      {tokens.map((t, i) => {
        const p = pop(frame, at + i * 18, 22);
        const ghost = (i === 1 && ghostFrom >= 0 && frame >= ghostFrom) || (i === 0 && (ghostVerbFrom >= 0 ? frame >= ghostVerbFrom : ghostFrom >= 0 && frame >= ghostFrom));
        const color = i === 0 ? TOBE : i === 1 ? SUBJECT : COMP;
        return <Token key={i} text={t} x={layout.centers[i]} y={y + p.y} color={color} size={layout.size} opacity={p.opacity * (ghost ? 0.22 : 1)} scale={p.scale} rotate={i % 2 === 0 ? -1 : 1} />;
      })}
    </>
  );
};

const Slot: React.FC<{ x: number; y: number; w: number; color: string; at: number; frame: number }> = ({ x, y, w, color, at, frame }) => {
  const p = pop(frame, at, 16);
  return <div style={{ position: 'absolute', left: x, top: y + p.y, width: w, height: 112, transform: `translate(-50%,-50%) scale(${p.scale})`, opacity: p.opacity, border: `6px dashed ${color}`, borderRadius: 30, background: 'rgba(255,255,255,.52)', boxShadow: 'inset 0 4px 0 rgba(16,35,63,.06)', zIndex: 15 }} />;
};

const ArcPath: React.FC<{ x1: number; y1: number; x2: number; y2: number; t: number; color: string }> = ({ x1, y1, x2, y2, t, color }) => {
  if (t <= 0 || t >= 1) return null;
  const mx = (x1 + x2) / 2;
  const my = Math.min(y1, y2) - 120;
  return (
    <Svg zIndex={14}>
      <path d={`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`} fill="none" stroke={color} strokeWidth={7} strokeLinecap="round" strokeDasharray="3 18" opacity={0.72} />
      <circle cx={x1} cy={y1} r={10} fill="#fff" stroke={color} strokeWidth={5} opacity={0.8} />
    </Svg>
  );
};

// چیدن جواب جزءبه‌جزء: Yes/No، کاما، ضمیر/there، فعل، و در منفی چسبیدن not.
const AnswerBuild: React.FC<{ frame: number; start: number; yes: boolean; subject: string; verb: string; qTokens: string[]; qY?: number; y?: number; slow?: number }> = ({ frame, start, yes, subject, verb, qTokens, qY = 660, y = 1052, slow = 1 }) => {
  const wordP = pop(frame, start, 20);
  const commaP = pop(frame, start + 60 * slow, 16);
  const pronT = easeIO(seg(frame, start + 105 * slow, start + 165 * slow));
  const verbT = easeIO(seg(frame, start + 150 * slow, start + 210 * slow));
  const notT = easeIO(seg(frame, start + 210 * slow, start + 255 * slow));
  const qCenters = tokenLayout(qTokens).centers;
  const pronX = lerp(qCenters[1], 398, pronT);
  const pronY = lerp(qY, y, pronT) - Math.sin(pronT * Math.PI) * 96;
  const verbX = lerp(qCenters[0], 590, verbT);
  const verbY = lerp(qY, y, verbT) - Math.sin(verbT * Math.PI) * 76;
  const trayP = pop(frame, start - 8, 18);
  const landed = yes ? verbT >= 1 : notT >= 1;
  const landAt = start + (yes ? 210 : 255) * slow;
  const ripple = seg(frame, landAt, landAt + 20);
  return (
    <>
      <div style={{ position: 'absolute', left: CX, top: y + trayP.y, width: 760, height: 204, transform: `translate(-50%,-50%) scale(${trayP.scale})`, opacity: trayP.opacity, background: 'linear-gradient(180deg,#FFFDF7,#FFEFC2)', border: `9px solid ${INK}`, borderRadius: 44, boxShadow: `0 10px 0 ${yes ? YES : NO}, 15px 22px 0 rgba(16,35,63,.32), inset 0 5px 0 rgba(255,255,255,.92)`, overflow: 'hidden', zIndex: 11 }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 16, background: `linear-gradient(90deg,${yes ? YES : NO},${YELLOW},${SKY})` }} />
      </div>
      <Slot frame={frame} at={start} x={178} y={y} w={154} color={yes ? YES : NO} />
      <Slot frame={frame} at={start + 60 * slow} x={282} y={y} w={66} color={INK} />
      <Slot frame={frame} at={start + 105 * slow} x={398} y={y} w={176} color={SUBJECT} />
      <Slot frame={frame} at={start + 150 * slow} x={590} y={y} w={224} color={TOBE} />
      <ArcPath x1={qCenters[1]} y1={qY} x2={398} y2={y} t={pronT} color={SUBJECT} />
      <ArcPath x1={qCenters[0]} y1={qY} x2={590} y2={y} t={verbT} color={TOBE} />
      <Token text={yes ? 'Yes' : 'No'} x={178} y={y + wordP.y} color={yes ? YES : NO} size={82} opacity={wordP.opacity} scale={wordP.scale} rotate={-1.5} />
      <Token text="," x={282} y={y + 20 + commaP.y} color={INK} size={82} opacity={commaP.opacity} scale={commaP.scale} />
      {frame >= start + 105 * slow && <Token text={subject} x={pronX} y={pronY} color={SUBJECT} size={80} rotate={Math.sin(pronT * Math.PI) * -5} scale={1 + Math.sin(pronT * Math.PI) * 0.06} />}
      {frame >= start + 150 * slow && (
        <div dir="ltr" style={{ position: 'absolute', left: verbX, top: verbY, width: 224, height: 104, transform: `translate(-50%,-50%) rotate(${Math.sin(verbT * Math.PI) * 4}deg) scale(${1 + Math.sin(verbT * Math.PI) * 0.05})`, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(180deg,#FFFFFF,#FFF7E6)', border: `6px solid ${INK}`, borderRadius: 28, boxShadow: '0 6px 0 rgba(16,35,63,.28), inset 0 3px 0 rgba(255,255,255,.9)', fontFamily: EN, fontWeight: 700, fontSize: 80, lineHeight: 1.05, whiteSpace: 'nowrap', zIndex: 25 }}>
          <span style={{ color: TOBE }}>{verb}</span>
          {!yes && notT > 0 && <span style={{ color: NOT, opacity: notT, marginLeft: lerp(46, 0, notT) }}>n<span style={{ color: TOBE }}>'</span>t</span>}
          <span style={{ color: INK, opacity: yes ? verbT : notT }}>.</span>
        </div>
      )}
      {landed && ripple < 1 && (
        <div style={{ position: 'absolute', left: 590, top: y, width: 224 + ripple * 70, height: 112 + ripple * 42, transform: 'translate(-50%,-50%)', border: `7px solid ${YELLOW}`, borderRadius: 38, opacity: (1 - ripple) * 0.85, zIndex: 13 }} />
      )}
    </>
  );
};

const Checklist: React.FC<{ frame: number; start: number; summary?: boolean }> = ({ frame, start, summary = false }) => {
  const rows = summary
    ? ['مشخص کن: جوابت مثبته یا منفی؟', 'مثبت: Yes؛ منفی: No؛ بعد کاما', 'اول ضمیر یا there، بعد همان فعل to be سؤال']
    : ['مشخص کن: جوابت مثبته یا منفی؟', 'مثبت: Yes؛ منفی: No؛ بعد کاما', 'اول ضمیر، بعد همان فعل to be سؤال'];
  const fills = ['linear-gradient(180deg,#EAF6FF,#CDEBFF)', 'linear-gradient(180deg,#FFF8D6,#FFE98A)', 'linear-gradient(180deg,#E9FFF1,#BFF0CE)'];
  const accents = [SKY, YELLOW, GREEN];
  return (
    <>
      {rows.map((r, i) => {
        const p = pop(frame, start + i * 60, 22);
        return (
          <div key={r} style={{ position: 'absolute', left: CX, top: 545 + i * 218 + p.y, transform: `translate(-50%,-50%) rotate(${i % 2 === 0 ? -0.7 : 0.7}deg) scale(${p.scale})`, opacity: p.opacity, width: 740, minHeight: 158, padding: '30px 92px 38px 34px', borderRadius: 42, background: fills[i], border: `8px solid ${INK}`, boxShadow: `0 9px 0 ${accents[i]}, 13px 18px 0 rgba(16,35,63,.30), inset 0 5px 0 rgba(255,255,255,.9)`, fontFamily: FONT, fontWeight: 900, fontSize: summary ? 43 : 49, color: INK, textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 20 }}>
            <span style={{ position: 'absolute', right: 24, top: '50%', transform: 'translateY(-50%) rotate(-4deg)', width: 58, height: 58, borderRadius: '50%', background: YELLOW, border: `6px solid ${INK}`, boxShadow: '0 5px 0 rgba(16,35,63,.28)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34 }}>{['۱', '۲', '۳'][i]}</span>
            {r}
          </div>
        );
      })}
      {summary && frame >= 4800 && (
        <div style={{ position: 'absolute', left: CX, top: 1222, transform: `translate(-50%,-50%) rotate(-1deg) scale(${pop(frame, 4800).scale})`, opacity: pop(frame, 4800).opacity, fontFamily: FONT, fontWeight: 900, fontSize: 40, color: INK, background: 'linear-gradient(180deg,#FFFFFF,#E9FFF1)', border: `7px solid ${YES}`, borderRadius: 999, padding: '8px 34px 14px', whiteSpace: 'nowrap', boxShadow: '0 6px 0 rgba(16,35,63,.28)', zIndex: 24 }}>
          Yes: فعل کامل
        </div>
      )}
      {summary && frame >= 4830 && (
        <div style={{ position: 'absolute', left: CX, top: 1352, transform: `translate(-50%,-50%) rotate(1deg) scale(${pop(frame, 4830).scale})`, opacity: pop(frame, 4830).opacity, fontFamily: FONT, fontWeight: 900, fontSize: 36, color: INK, background: 'linear-gradient(180deg,#FFFFFF,#F6E8FF)', border: `7px solid ${NO}`, borderRadius: 999, padding: '8px 34px 14px', whiteSpace: 'nowrap', boxShadow: '0 6px 0 rgba(16,35,63,.28)', zIndex: 24 }}>
          No: معمولاً کوتاه؛ کامل هم درسته
        </div>
      )}
    </>
  );
};

type Exercise = { q: string[]; fa: string; yes: boolean; subject: string; verb: string; icon: string; groupTag?: 'we' | 'they'; thereTag?: 'مفرد' | 'جمع' };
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

const ExerciseScene: React.FC<{ frame: number; start: number; ex: Exercise }> = ({ frame, start, ex }) => {
  const local = frame - start;
  return (
    <>
      <Pill frame={frame} text={ex.yes ? 'با Yes جواب بده' : 'با No جواب بده'} at={start} color={ex.yes ? YES : NO} />
      <Illustration frame={frame} kind={ex.icon} at={start + 12} groupTag={ex.groupTag} thereTag={ex.thereTag} />
      <CardFrame y={700} h={330} accent={ex.yes ? YES : NO} />
      <Question frame={frame} tokens={ex.q} at={start + 30} y={660} ghostFrom={start + 196} ghostVerbFrom={start + 210} />
      {local >= 75 && local < 165 && <Label text={ex.fa} y={790} size={50} />}
      {local >= 90 && local < 165 && (
        <div style={{ position: 'absolute', left: CX, top: 980, transform: `translate(-50%,-50%) rotate(-1deg) scale(${pop(frame, start + 90).scale})`, opacity: pop(frame, start + 90).opacity, background: 'linear-gradient(180deg,#FFFFFF,#FFF7FB)', border: `7px solid ${INK}`, borderRadius: 999, padding: '8px 38px 15px', boxShadow: `0 7px 0 ${PINK}, 10px 13px 0 rgba(16,35,63,.30)`, fontFamily: FONT, fontWeight: 900, fontSize: 52, color: INK, whiteSpace: 'nowrap', zIndex: 30 }}>
          نوبت تو؛ قبل از من جواب بده
        </div>
      )}
      {local >= 165 && <AnswerBuild frame={frame} start={start + 165} yes={ex.yes} subject={ex.subject} verb={ex.verb} qTokens={ex.q} qY={660} y={1120} slow={0.3} />}
    </>
  );
};

const MascotScene: React.FC<{ frame: number; at: number; title: string; subtitle?: string }> = ({ frame, at, title, subtitle }) => {
  const p = pop(frame, at, 22);
  return (
    <>
      <Pill frame={frame} text={title} at={at} />
      <Svg zIndex={18}>
        <circle cx={CX} cy={720} r={255} fill="#FFFFFF" opacity={0.16} />
        <circle cx={CX} cy={720} r={205} fill="none" stroke={YELLOW} strokeWidth={8} strokeDasharray="24 20" strokeLinecap="round" opacity={0.5} transform={`rotate(${frame * 0.35} ${CX} 720)`} />
        <ellipse cx={CX} cy={1015} rx={190} ry={34} fill="#063B24" opacity={0.28} />
        <g opacity={p.opacity} transform={`translate(${CX} ${760 + p.y}) scale(${p.scale}) translate(${-CX} -760)`}>
          <MascotCharacter x={CX} y={790 + Math.sin(frame * 0.14) * 7} scale={0.92} frame={frame + 40} emotion="happy" pose="point" look="center" hoodieColor="#243B6B" />
        </g>
      </Svg>
      {subtitle && <Label text={subtitle} y={1120} size={72} color="#fff" />}
    </>
  );
};

export const ScenePart8V2: React.FC = () => {
  const frame = useCurrentFrame();
  const exIndex = Math.floor((frame - B.ex0) / 270);
  const thereExIndex = Math.floor((frame - B.thereEx0) / 270);
  const guidedQ = ['Is', 'she', 'a', 'student?'];

  return (
    <CameraRig keyframes={CAMERA_KEYFRAMES} handheld={0.2} handheldSeed={8} impacts={CAMERA_IMPACTS} originX="40%" originY="47%">
      <AbsoluteFill style={{ overflow: 'hidden' }}>
        <BorrowedBg frame={frame} />

        {frame < B.positive && (
          <>
            <Pill frame={frame} text="سؤال" at={0} />
            <Illustration frame={frame} kind="girlStudent" at={8} />
            <CardFrame y={700} h={430} accent={SKY} />
            <Question frame={frame} tokens={guidedQ} at={30} y={650} />
            {frame >= B.questionFa && <Label text="آیا او یک دانش‌آموز است؟" y={790} size={56} />}
            {frame >= B.how && <Label text="جواب کوتاه چطور ساخته می‌شه؟" y={1020} size={62} color={YELLOW} />}
          </>
        )}

        {frame >= B.positive && frame < B.yesRule && (
          <>
            <Pill frame={frame} text="اگه جواب مثبته و بله هست" at={B.positive} color={YES} />
            <Illustration frame={frame} kind="girlStudent" at={B.positive} />
            <CardFrame y={640} h={300} accent={YES} />
            <Question frame={frame} tokens={guidedQ} at={B.positive} y={640} ghostFrom={B.pronYes} ghostVerbFrom={B.verbYes} />
            <AnswerBuild frame={frame} start={B.yesWord} yes subject="she" verb="is" qTokens={guidedQ} qY={640} y={1040} />
          </>
        )}

        {frame >= B.yesRule && frame < B.negative && (
          <>
            <Pill frame={frame} text="در Yes" at={B.yesRule} color={YES} />
            <Illustration frame={frame} kind="girlStudent" at={B.yesRule} />
            <CardFrame y={830} h={520} accent={YES} />
            <div dir="ltr" style={{ position: 'absolute', left: CX, top: 760, transform: 'translate(-50%,-50%)', display: 'flex', alignItems: 'center', gap: 18, fontFamily: EN, fontWeight: 700, fontSize: 100, whiteSpace: 'nowrap', zIndex: 24 }}>
              <span style={{ color: YES, background: '#fff', border: `7px solid ${INK}`, borderRadius: 28, padding: '0 24px', boxShadow: '0 6px 0 rgba(16,35,63,.28)' }}>Yes,</span>
              <span style={{ color: SUBJECT, background: '#fff', border: `7px solid ${INK}`, borderRadius: 28, padding: '0 24px', boxShadow: '0 6px 0 rgba(16,35,63,.28)' }}>she</span>
              <span style={{ color: TOBE, background: '#FFF3C4', border: `9px solid ${YES}`, borderRadius: 30, padding: '0 28px', boxShadow: `0 0 0 8px rgba(0,127,115,.18), 0 7px 0 rgba(16,35,63,.28)` }}>is</span>
              <span style={{ color: INK }}>.</span>
            </div>
            <Label text="فعل کامل میاد" y={940} size={66} color={YES} />
            {frame >= B.noContr && <Label text="مخفف، یعنی شکل کوتاه، نمیاد" y={1035} size={54} color={NO} />}
          </>
        )}

        {frame >= B.negative && frame < B.checklist && (
          <>
            <Pill frame={frame} text="اگه جواب منفیه و خیر هست" at={B.negative} color={NO} />
            <Illustration frame={frame} kind="girlStudent" at={B.negative} />
            <CardFrame y={640} h={300} accent={NO} />
            <Question frame={frame} tokens={guidedQ} at={B.negative} y={640} ghostFrom={B.pronNo} ghostVerbFrom={B.verbNo} />
            <AnswerBuild frame={frame} start={B.noWord} yes={false} subject="she" verb="is" qTokens={guidedQ} qY={640} y={1040} />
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
          <ExerciseScene frame={frame} start={B.ex0 + exIndex * 270} ex={EXERCISES[exIndex]} />
        )}

        {frame >= B.thereIntro && frame < B.thereYesQ && (
          <>
            <Pill frame={frame} text="حالا there" at={B.thereIntro} />
            <Illustration frame={frame} kind="book" at={B.thereIntro + 8} thereTag="مفرد" />
            <CardFrame y={820} h={540} accent={SKY} />
            {frame < B.thereIntro + 60 ? (
              <Token text="there" x={CX} y={760} color={SUBJECT} size={104} scale={pop(frame, B.thereIntro).scale} opacity={pop(frame, B.thereIntro).opacity} />
            ) : (
              <>
                <div dir="ltr" style={{ position: 'absolute', left: CX, top: 750, transform: 'translate(-50%,-50%)', display: 'flex', alignItems: 'center', gap: 16, fontFamily: EN, fontWeight: 700, fontSize: 62, whiteSpace: 'nowrap', zIndex: 24 }}>
                  <span style={{ color: YES, background: '#fff', border: `6px solid ${INK}`, borderRadius: 24, padding: '2px 20px', boxShadow: '0 5px 0 rgba(16,35,63,.25)' }}>Yes/No</span>
                  <span style={{ color: INK }}>,</span>
                  <span style={{ width: 210, height: 112, border: `8px solid ${SUBJECT}`, borderRadius: 30, background: '#EAF6FF', boxShadow: 'inset 0 4px 0 rgba(255,255,255,.9), 0 6px 0 rgba(16,35,63,.22)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: SUBJECT }}>
                    {frame < B.thereSlot ? 'she' : 'there'}
                  </span>
                  <span style={{ color: TOBE, background: '#fff', border: `6px solid ${INK}`, borderRadius: 24, padding: '2px 20px', boxShadow: '0 5px 0 rgba(16,35,63,.25)' }}>is/are</span>
                </div>
                <Label text="همان فعل to be سؤال" y={875} size={48} color={TOBE} />
              </>
            )}
            {frame >= B.thereIntro + 90 && frame < B.thereSlot && <Label text="there ضمیر نیست" y={990} size={60} />}
            {frame >= B.thereSlot && <Label text="فقط همان جای ضمیر می‌نشیند" y={990} size={56} />}
          </>
        )}

        {frame >= B.thereYesQ && frame < B.thereNo && (
          <>
            <Pill frame={frame} text="اگه جواب مثبته" at={B.thereYes - 30} color={YES} />
            <Illustration frame={frame} kind="book" at={B.thereYesQ} thereTag="مفرد" />
            <CardFrame y={660} h={340} accent={YES} />
            <Question frame={frame} tokens={['Is', 'there', 'a', 'book?']} at={B.thereYesQ} y={620} ghostFrom={B.thereYes + 57} ghostVerbFrom={B.thereYes + 82} />
            {frame >= B.thereYesQ + 60 && frame < B.thereYes - 30 && <Label text="آیا یک کتاب وجود دارد؟" y={750} size={54} />}
            {frame >= B.thereYes && <AnswerBuild frame={frame} start={B.thereYes} yes subject="there" verb="is" qTokens={['Is', 'there', 'a', 'book?']} qY={620} y={1040} slow={0.55} />}
          </>
        )}

        {frame >= B.thereNo && frame < B.therePractice && (
          <>
            <Pill frame={frame} text="اگه جواب منفیه" at={B.thereNo} color={NO} />
            <Illustration frame={frame} kind="book" at={B.thereNo} thereTag="مفرد" />
            <CardFrame y={660} h={340} accent={NO} />
            <Question frame={frame} tokens={['Is', 'there', 'a', 'book?']} at={B.thereNo} y={620} ghostFrom={B.thereNo + 87} ghostVerbFrom={B.thereNo + 97} />
            <AnswerBuild frame={frame} start={B.thereNo + 30} yes={false} subject="there" verb="is" qTokens={['Is', 'there', 'a', 'book?']} qY={620} y={1040} slow={0.45} />
          </>
        )}

        {frame >= B.therePractice && frame < B.thereEx0 && (
          <MascotScene frame={frame} at={B.therePractice} title="نوبت تو" subtitle="حالا نوبت توئه" />
        )}

        {frame >= B.thereEx0 && frame < B.summary && thereExIndex >= 0 && thereExIndex < THERE_EXERCISES.length && (
          <ExerciseScene frame={frame} start={B.thereEx0 + thereExIndex * 270} ex={THERE_EXERCISES[thereExIndex]} />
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
            <Question frame={frame} tokens={['Are', 'there', 'teachers?']} at={B.comment} y={650} />
            {frame >= B.commentFa && <Label text="آیا معلم‌هایی وجود دارند؟" y={790} size={54} />}
            {frame >= B.commentWrite && <Label text="جواب منفی کوتاه رو تو کامنت بنویس" y={1020} size={56} color={YELLOW} />}
          </>
        )}

        {frame >= B.next && (
          <>
            <Pill frame={frame} text="قسمت بعد" at={B.next} />
            {frame >= B.bye && (
              <Svg zIndex={8}>
                <g transform={`translate(${CX} 720) rotate(${frame * 0.45})`} opacity={0.2}>
                  {Array.from({ length: 12 }).map((_, i) => (
                    <polygon key={i} points="0,0 -44,-560 44,-560" fill={i % 2 === 0 ? YELLOW : '#FFFFFF'} transform={`rotate(${i * 30})`} />
                  ))}
                </g>
              </Svg>
            )}
            <CardFrame y={720} h={620} accent={YELLOW} scale={pop(frame, B.next, 20).scale} opacity={pop(frame, B.next, 20).opacity} />
            {frame < B.bye ? (
              <>
                {frame >= B.youChip && (
                  <div dir="ltr" style={{ position: 'absolute', left: CX - 190, top: 650, transform: `translate(-50%,-50%) rotate(-2deg) scale(${pop(frame, B.youChip).scale})`, opacity: pop(frame, B.youChip).opacity, background: 'linear-gradient(180deg,#EAF9FF,#CBEFFF)', border: `8px solid ${INK}`, borderRadius: 38, padding: '18px 58px 26px', boxShadow: '0 8px 0 rgba(16,35,63,.28)', fontFamily: EN, fontWeight: 700, fontSize: 84, color: SUBJECT, zIndex: 24 }}>
                    <span style={{ position: 'absolute', top: -24, right: -18, width: 46, height: 46, borderRadius: '50%', background: YELLOW, border: `5px solid ${INK}`, fontFamily: FONT, fontSize: 28, fontWeight: 900, color: INK, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>۱</span>
                    you
                  </div>
                )}
                {frame >= B.namesChip && (
                  <div style={{ position: 'absolute', left: CX + 190, top: 650, transform: `translate(-50%,-50%) rotate(2deg) scale(${pop(frame, B.namesChip).scale})`, opacity: pop(frame, B.namesChip).opacity, background: 'linear-gradient(180deg,#FFF7FB,#FFE3EF)', border: `8px solid ${INK}`, borderRadius: 38, padding: '18px 58px 26px', boxShadow: '0 8px 0 rgba(16,35,63,.28)', fontFamily: FONT, fontWeight: 900, fontSize: 72, color: INK, zIndex: 24 }}>
                    <span style={{ position: 'absolute', top: -24, right: -18, width: 46, height: 46, borderRadius: '50%', background: YELLOW, border: `5px solid ${INK}`, fontFamily: FONT, fontSize: 28, fontWeight: 900, color: INK, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>۲</span>
                    اسم‌ها
                  </div>
                )}
                <Label text="تو جواب چی می‌شن؟" y={820} size={64} />
                {frame >= B.follow && (
                  <>
                    <Label text="لایک و فالو یادت نره" y={950} size={60} color={YES} />
                    <div dir="ltr" style={{ position: 'absolute', left: CX, top: 1080, transform: `translate(-50%,-50%) rotate(${Math.sin(frame * 0.14) * 1.2}deg) scale(${pop(frame, B.follow).scale * (1 + 0.025 * Math.sin(frame * 0.25))})`, opacity: pop(frame, B.follow).opacity, background: 'linear-gradient(180deg,#FFE066,#FFC400)', color: SUBJECT, border: `8px solid ${INK}`, borderRadius: 34, padding: '14px 54px 22px', boxShadow: '0 8px 0 rgba(16,35,63,.30)', fontFamily: EN, fontWeight: 700, fontSize: 68, zIndex: 26 }}>@Prospect.pro</div>
                  </>
                )}
              </>
            ) : (
              <div style={{ position: 'absolute', left: CX, top: 720, transform: `translate(-50%,-50%) rotate(${Math.sin(frame * 0.18) * 1.8}deg) scale(${pop(frame, B.bye, 18).scale * (1 + 0.035 * Math.sin(frame * 0.28))})`, fontFamily: FONT, fontSize: 124, fontWeight: 900, color: INK, textShadow: `0 7px 0 ${YELLOW}`, whiteSpace: 'nowrap', zIndex: 26 }}>
                می‌بینمت!
              </div>
            )}
            <Svg zIndex={22}>
              {Array.from({ length: 12 }).map((_, j) => {
                const ang = frame * 0.032 + (j / 12) * Math.PI * 2;
                return <circle key={j} cx={CX + Math.cos(ang) * 398} cy={720 + Math.sin(ang) * 330} r={7 + 3 * Math.sin(frame * 0.14 + j * 1.1)} fill={[YELLOW, PINK, SKY, '#FFFFFF'][j % 4]} opacity={0.92} />;
              })}
              {frame >= B.bye && Array.from({ length: 20 }).map((_, j) => {
                const t = ease(seg(frame, B.bye, B.bye + 26));
                const ang = (j / 20) * Math.PI * 2 + 0.12;
                const dist = 1 + (j % 3) * 0.18;
                const cx = CX + Math.cos(ang) * 340 * t * dist;
                const cy = 720 + Math.sin(ang) * 270 * t * dist + t * t * 34;
                return <rect key={j} x={cx - 8} y={cy - 13} width={16} height={26} rx={6} fill={[YELLOW, PINK, SKY, GREEN][j % 4]} opacity={1 - t * 0.55} transform={`rotate(${t * (j % 2 === 0 ? 180 : -180) + j * 25} ${cx} ${cy})`} />;
              })}
              <ellipse cx={frame >= B.bye ? CX : 205} cy={1245} rx={120} ry={24} fill="#063B24" opacity={0.3} />
              <MascotCharacter x={frame >= B.bye ? CX : 205} y={1215 + Math.sin(frame * 0.14) * 5} scale={frame >= B.bye ? 0.72 : 0.62} frame={frame + 40} emotion="happy" pose={frame >= B.bye ? 'celebrate' : 'point'} look="center" hoodieColor="#243B6B" />
            </Svg>
          </>
        )}
      </AbsoluteFill>
    </CameraRig>
  );
};
