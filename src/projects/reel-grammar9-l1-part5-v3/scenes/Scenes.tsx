import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { BRIGHT_PALETTE, MascotCharacter, rangeMap } from '../../../engine';
import { G9P5V3_BEATS as B } from '../storyboard';
const { ink: INK, yellow: YELLOW, pink: PINK } = BRIGHT_PALETTE;
/* رنگ نقش‌ها در کل قسمت ثابت است:
   فاعل (ضمیر/اسم در جایگاه فاعل) آبی، فعل to be قرمز، اسم/متمم کهربایی،
   a/an فیروزه‌ای، پسوند جمع و حرف پایانی نارنجی، جای خالی/پرسش بنفش،
   ضربدر فقط برای فرم غلط قرمز، تأیید درستی سبز. */
const SUBJECT = '#1565C0'; const TOBE = '#E53935'; const NOUN = '#8A5A00';
const AAN = '#007F73'; const SUFFIX = '#D9480F'; const QUESTION = '#7B1FA2';
const SKY = '#00A8FF'; const CORAL = '#FF4D3D'; const GREEN = '#00A651';
const FONT = "'Vazirmatn', system-ui, sans-serif";
const EN = "'Andika', 'Vazirmatn', sans-serif";
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const seg = (g: number, a: number, b: number) => clamp01(rangeMap(g, a, b, 0, 1));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeBack = (t: number) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const pop = (g: number, at: number) => 0.72 + easeBack(seg(g, at, at + 16)) * 0.28;
/* پرواز حرف/کلمه روی قوس و فرود با کمی بیش‌جهش؛ اتفاق تصویری، نه تعویض کارت. */
const fly = (g: number, at: number, fromX: number, fromY: number, dur = 24) => {
  const t = seg(g, at, at + dur); const e = easeOut(t);
  return { dx: (1 - e) * fromX, dy: (1 - e) * fromY - Math.sin(e * Math.PI) * 64,
    opacity: Math.min(1, t * 3), scale: 0.8 + easeBack(t) * 0.2 };
};
/* تلاش برای نشستن و رانده‌شدن: نزدیک می‌شود، به سد می‌خورد و برمی‌گردد. */
const reject = (g: number, at: number) => {
  const t = seg(g, at, at + 34);
  const approach = t < 0.45 ? easeOut(t / 0.45) : 1;
  const back = t <= 0.45 ? 0 : easeOut((t - 0.45) / 0.55);
  return { dx: -170 * approach + 60 * back, dy: -120 * approach - 90 * back,
    opacity: 1 - back * 0.85, scale: 1 - back * 0.25 };
};
/* تأکید پسوند: چسبیده و کاملاً مات، فقط مقیاس؛ هرگز جدا/شبحی با فاصله دیده نمی‌شود. */
const emph = (g: number, at: number) => 1 + (1 - easeOut(seg(g, at, at + 16))) * 0.16;
const soft = (g: number, at: number) => 1 + (1 - seg(g, at, at + 14)) * 0.07;
/* تبدیل درجا هم‌زمان با گفتار: از «شد» شروع و دقیقاً روی کلمه مقصد کامل می‌شود؛
   توکن قدیم ring می‌گیرد، روی محور عمودی برمی‌گردد و توکن تازه همان‌جا می‌نشیند. */
const morph = (g: number, from: string, to: string, c: string, start: number, end: number, ringFrom: number): P => {
  const t = seg(g, start, end); const mid = (start + end) / 2;
  return { t: g < mid ? from : to, c, ring: g >= ringFrom && g < end + 18,
    scale: 1 + Math.sin(t * Math.PI) * 0.08, scaleY: Math.max(0.08, Math.abs(1 - t * 2)),
    dy: -Math.sin(t * Math.PI) * 14 };
};
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>{children}</svg>);
/* مسکات کامل داخل قاب: نیم‌پهنای بدن ~۱۸۰×مقیاس؛ x=۱۵۰ و مقیاس ۰٫۶۲ یعنی لبه چپ ~۳۸. */
const Mascot: React.FC<{ x: number; y: number; frame: number; scale?: number; emotion?: string; pose?: string }> = ({ x, y, frame, scale = .62, emotion = 'happy', pose = 'point' }) => (
  <Svg><ellipse cx={x} cy={y + 6} rx={100 * scale} ry={16} fill="#123" opacity={.25} />
    <MascotCharacter x={x} y={y + Math.sin(frame * .16) * 6} scale={scale} frame={frame + 40} emotion={emotion as never} pose={pose as never} look="right" hoodieColor={AAN} /></Svg>);
type P = { t: string; c?: string; join?: boolean; ring?: boolean; strike?: boolean; scale?: number; scaleY?: number; blank?: boolean; blankW?: number; opacity?: number; dx?: number; dy?: number };
const Row: React.FC<{ parts: P[]; size?: number; maxW?: number }> = ({ parts, size = 118, maxW = 766 }) => {
  const units = parts.reduce((n, p) => n + (p.blank ? (p.blankW ?? 1.66) : p.t.length * 0.60) + (p.join ? 0 : 0.36), 0);
  const fit = Math.min(size, Math.floor((maxW - 20) / Math.max(1, units)));
  return (
  <div dir="ltr" style={{ fontFamily: EN, fontSize: fit, fontWeight: 700, lineHeight: 1.15, whiteSpace: 'nowrap', maxWidth: maxW }}>
    {parts.map((p, i) => p.blank ? (
      <span key={i} style={{ display: 'inline-block', position: 'relative', width: `${p.blankW ?? 1.3}em`, height: '.92em', verticalAlign: 'baseline', marginRight: i < parts.length - 1 && !p.join ? '.36em' : 0 }}><span style={{ position: 'absolute', left: '.06em', right: '.06em', bottom: '.04em', height: '.11em', borderRadius: 999, background: QUESTION }} /></span>
    ) : (
      <span key={i} style={{ color: p.c ?? NOUN, display: 'inline-block', opacity: p.opacity ?? 1, transform: `translate(${p.dx ?? 0}px, ${p.dy ?? 0}px) scale(${p.scale ?? 1}, ${p.scaleY ?? p.scale ?? 1})`, transformOrigin: 'left bottom', marginRight: i < parts.length - 1 && !p.join ? '.36em' : 0, background: p.ring ? 'rgba(255,196,0,.5)' : 'transparent', padding: p.ring ? '0 .1em' : 0, borderRadius: p.ring ? '.22em' : 0, boxShadow: p.ring ? `inset 0 -.14em 0 ${SUFFIX}` : 'none', textDecoration: p.strike ? 'line-through' : undefined, textDecorationColor: CORAL, textDecorationThickness: 15 }}>{p.t}</span>
    ))}
  </div>); };
/* همه کارت‌ها چپ ریل اکشن اینستاگرام می‌مانند: x + w/2 ≤ ۹۰۰. */
const Card: React.FC<{ parts: P[]; fa?: string; y?: number; x?: number; size?: number; scale?: number; ring?: string; w?: number; cross?: boolean; opacity?: number; h?: number; dx?: number; dy?: number; rotate?: number }> =
  ({ parts, fa, y = 980, x = 475, size = 118, scale = 1, ring, w = 820, cross, opacity = 1, h, dx = 0, dy = 0, rotate = 0 }) => {
    const frame = useCurrentFrame();
    const bob = 0;
    return (
    <div style={{ position: 'absolute', left: x, top: y + bob, width: w, height: h, boxSizing: 'border-box', opacity, transform: `translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(${scale}) rotate(${rotate}deg)`, background: '#fff', border: `10px solid ${ring ?? INK}`, borderRadius: 44, boxShadow: ring ? `0 0 0 7px ${ring}, 13px 13px 0 rgba(16,35,63,.5)` : '13px 13px 0 rgba(16,35,63,.5)', padding: '22px 18px 18px', textAlign: 'center', zIndex: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <Row parts={parts} size={size} maxW={w - 64} />
      {fa && <div style={{ fontFamily: FONT, fontSize: Math.min(60, Math.floor((w - 84) / Math.max(1, (fa?.length ?? 1) * 0.54))), fontWeight: 800, color: INK, direction: 'rtl', marginTop: 4, whiteSpace: 'nowrap' }}>{fa}</div>}
      {cross && <div style={{ position: 'absolute', right: 26, top: -42, width: 104, height: 104, borderRadius: '50%', background: CORAL, color: '#fff', fontFamily: EN, fontSize: 82, fontWeight: 900, lineHeight: '96px', border: `8px solid ${INK}`, zIndex: 25, transform: `scale(${1 + Math.sin(frame * .22 + y) * .07}) rotate(${Math.sin(frame * .16 + y) * 5}deg)` }}>×</div>}
    </div>); };
const Chip: React.FC<{ text: string; y?: number; x?: number; bg?: string; size?: number; border?: string; scale?: number; opacity?: number }> =
  ({ text, y = 1240, x = 485, bg = YELLOW, size = 60, border, scale = 1, opacity = 1 }) => {
    return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${scale})`, background: bg, color: INK, border: `6px solid ${border ?? INK}`, borderRadius: 999, padding: '8px 30px 14px', fontFamily: FONT, fontSize: Math.min(size, Math.floor(700 / Math.max(1, text.length * 0.54))), fontWeight: 900, direction: 'rtl', whiteSpace: 'nowrap', maxWidth: 780, boxShadow: '9px 9px 0 rgba(16,35,63,.45)', zIndex: 35, opacity }}>{text}</div>); };
const Title: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: 'absolute', top: 190, right: 196, maxWidth: 760, direction: 'rtl', textAlign: 'center', fontFamily: FONT, fontSize: Math.min(82, Math.floor(680 / Math.max(1, text.length * 0.54))), lineHeight: 1.25, fontWeight: 900, color: INK, background: '#fff', border: `9px solid ${INK}`, borderRadius: 999, padding: '4px 42px 14px', boxShadow: `11px 11px 0 ${CORAL}`, transform: 'rotate(-2deg)', whiteSpace: 'nowrap', zIndex: 30 }}>
    {text}
  </div>);
const Wave: React.FC<{ x: number; y: number; frame: number; color?: string }> = ({ x, y, frame, color = AAN }) => (
  <Svg><g transform={`translate(${x} ${y})`}>
    {[0,1,2].map(i=>{ const r=44+i*36+Math.sin(frame*.22+i)*5; return <path key={i} d={`M${-r*.55} ${-r*.72} A${r} ${r} 0 0 1 ${-r*.55} ${r*.72}`} fill="none" stroke={color} strokeWidth={13} strokeLinecap="round" opacity={.95-i*.22}/>; })}
  </g></Svg>);
/* دانش‌آموز با آناتومی خوانا: آستین و ساعد جدا، کف دست با انگشت و شست،
   شلوار و کفش ورزشی، گوش و ابرو و بینی؛ بدون کلاه کارگری، فقط مو/کوله/کتاب. */
const Hand: React.FC<{ x: number; y: number; skin: string; pose: number; flip?: boolean }> = ({ x, y, skin, pose, flip }) => {
  const f = flip ? -1 : 1;
  if (pose === 0) return <g transform={`translate(${x} ${y}) scale(${f} 1)`}>
    <ellipse cx={0} cy={0} rx={19} ry={17} fill={skin} stroke={INK} strokeWidth={5} />
    <rect x={10} y={-7} width={34} height={13} rx={6.5} fill={skin} stroke={INK} strokeWidth={5} />
    <path d="M-6 8 q8 8 18 4 M-12 -2 q8 6 16 2" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" opacity={.65} />
    <path d="M-4 12 q-4 12 6 14" fill="none" stroke={skin} strokeWidth={11} strokeLinecap="round" />
    <path d="M-4 12 q-4 12 6 14" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" opacity={.5} /></g>;
  if (pose === 1) return <g transform={`translate(${x} ${y}) scale(${f} 1)`}>
    {[-15,-5,5,15].map((fx,i)=><rect key={fx} x={fx-5} y={-40-(i===1||i===2?7:0)} width={11} height={34} rx={5.5} fill={skin} stroke={INK} strokeWidth={4.5} transform={`rotate(${fx*.7} ${fx} -8)`} />)}
    <path d="M-19 -14 Q-21 16 0 19 Q21 16 19 -14 Q10 -24 0 -24 Q-10 -24 -19 -14Z" fill={skin} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-17 2 q-15-3-17-15" fill="none" stroke={skin} strokeWidth={11} strokeLinecap="round" />
    <path d="M-9 -4 q9 6 18 0" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" opacity={.55} /></g>;
  return <g transform={`translate(${x} ${y}) scale(${f} 1)`}>
    <ellipse cx={0} cy={0} rx={19} ry={21} fill={skin} stroke={INK} strokeWidth={5} />
    <path d="M-11 -12 v16 M-3 -15 v19 M5 -15 v19 M12 -11 v15" stroke={INK} strokeWidth={3.5} strokeLinecap="round" opacity={.6} />
    <path d="M14 4 q13 2 11 13" fill="none" stroke={skin} strokeWidth={10} strokeLinecap="round" /></g>;
};
const Person: React.FC<{ x: number; y: number; scale?: number; skin: string; hair: string; shirt: string; longHair?: boolean; small?: boolean; variant?: number }> =
  ({ x, y, scale = 1, skin, hair, shirt, longHair, small, variant = 0 }) => {
    const r = small ? 42 : 52;
    const pants = ['#2B3A67','#5B3A8E','#14532D','#7C2D12'][variant % 4];
    const shoe = [CORAL, SKY, '#FF8A00', AAN][variant % 4];
    return <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx={0} cy={r * 3.86} rx={r * 1.35} ry={14} fill="#123" opacity={.28} />
      {variant === 2 && <><rect x={-r * 1.22} y={r * .92} width={r * .62} height={r * 1.62} rx={18} fill={CORAL} stroke={INK} strokeWidth={6} />
        <rect x={-r * 1.1} y={r * 1.55} width={r * .4} height={r * .55} rx={10} fill="#FFD9E2" stroke={INK} strokeWidth={5} />
        <circle cx={-r * .91} cy={r * 1.22} r={9} fill={YELLOW} stroke={INK} strokeWidth={4} /></>}
      {longHair && <path d={`M${-r} ${-r * .2} Q${-r - 20} ${r * 1.75} ${-r * .55} ${r * 2.02} L${r * .55} ${r * 2.02} Q${r + 20} ${r * 1.75} ${r} ${-r * .2} Q0 ${-r * 1.3} ${-r} ${-r * .2}Z`} fill={hair} stroke={INK} strokeWidth={5} />}
      {/* پاها: شلوار با زانو و دمپا، کفش ورزشی با زیره و بند */}
      <path d={`M${-r*.62} ${r*2.28} L${-r*.55} ${r*3.02} L${-r*.5} ${r*3.52} L${-r*.08} ${r*3.52} L${-r*.16} ${r*2.28}Z`} fill={pants} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d={`M${r*.62} ${r*2.28} L${r*.55} ${r*3.02} L${r*.5} ${r*3.52} L${r*.08} ${r*3.52} L${r*.16} ${r*2.28}Z`} fill={pants} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d={`M${-r*.52} ${r*3.34} h${r*.46} M${r*.06} ${r*3.34} h${r*.46}`} stroke="#FFFFFF" strokeWidth={7} opacity={.75} />
      <path d={`M${-r*.62} ${r*3.5} h${r*.62} q${r*.34} 2 ${r*.3} ${r*.24} q-2 ${r*.14} -${r*.3} ${r*.14} h-${r*.72} q-${r*.18} 0 -${r*.16} -${r*.2} q0 -${r*.16} ${r*.26} -${r*.18}Z`} fill={shoe} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d={`M${r*.0} ${r*3.5} h${r*.62} q${r*.34} 2 ${r*.3} ${r*.24} q-2 ${r*.14} -${r*.3} ${r*.14} h-${r*.72} q-${r*.18} 0 -${r*.16} -${r*.2} q0 -${r*.16} ${r*.26} -${r*.18}Z`} fill={shoe} stroke={INK} strokeWidth={6} strokeLinejoin="round" transform={`translate(${r*.08} 0)`} />
      <path d={`M${-r*.42} ${r*3.58} l${r*.2} ${r*.1} M${-r*.24} ${r*3.56} l${r*.2} ${r*.1} M${r*.28} ${r*3.58} l${r*.2} ${r*.1} M${r*.46} ${r*3.56} l${r*.2} ${r*.1}`} stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" />
      {/* تنه: یقه، دکمه/نوار و جیب */}
      <path d={`M${-r * .95} ${r * 2.5} L${-r * .74} ${r * .92} Q0 ${r * .6} ${r * .74} ${r * .92} L${r * .95} ${r * 2.5} Q0 ${r * 2.78} ${-r * .95} ${r * 2.5}Z`} fill={shirt} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d={`M${-r*.34} ${r*.78} L0 ${r*1.14} L${r*.34} ${r*.78} L${r*.2} ${r*.66} Q0 ${r*.82} -${r*.2} ${r*.66}Z`} fill="#FFFFFF" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M0 ${r*1.14} V${r*2.52}`} stroke={INK} strokeWidth={4} opacity={.55} />
      {[1.45,1.8,2.15].map(yy=><circle key={yy} cx={0} cy={r*yy} r={5.5} fill="#FFFFFF" stroke={INK} strokeWidth={3.5} />)}
      <rect x={r*.34} y={r*1.72} width={r*.42} height={r*.4} rx={7} fill="none" stroke={INK} strokeWidth={4.5} opacity={.65} />
      {variant === 2 && <path d={`M${-r*.66} ${r*.95} q-${r*.34} ${r*.7} -${r*.12} ${r*1.42}`} fill="none" stroke={CORAL} strokeWidth={15} strokeLinecap="round" />}
      {/* بازوها: آستین تا آرنج، ساعد پوست، دست واقعی */}
      {variant === 3 ? <>
        <path d={`M${-r*.8} ${r*1.18} Q${-r*1.22} ${r*1.72} ${-r*.78} ${r*2.18}`} fill="none" stroke={shirt} strokeWidth={34} strokeLinecap="round" />
        <path d={`M${r*.8} ${r*1.18} Q${r*1.22} ${r*1.72} ${r*.78} ${r*2.18}`} fill="none" stroke={shirt} strokeWidth={34} strokeLinecap="round" />
        <g transform={`translate(0 ${r*2.08}) rotate(-4)`}><path d={`M${-r*.92} ${-r*.42} Q-${r*.46} ${-r*.6} 0 ${-r*.38} Q${r*.46} ${-r*.6} ${r*.92} ${-r*.42} V${r*.52} Q${r*.46} ${r*.34} 0 ${r*.56} Q-${r*.46} ${r*.34} -${r*.92} ${r*.52}Z`} fill="#FFFFFF" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d={`M0 ${-r*.38} V${r*.56} M-${r*.68} ${-r*.18} q${r*.3} -${r*.1} ${r*.48} 0 M${r*.2} ${-r*.18} q${r*.24} -${r*.1} ${r*.48} 0 M-${r*.68} ${r*.12} q${r*.3} -${r*.1} ${r*.48} 0 M${r*.2} ${r*.12} q${r*.24} -${r*.1} ${r*.48} 0`} stroke={SKY} strokeWidth={5} fill="none" /></g>
        <Hand x={-r*.82} y={r*2.3} skin={skin} pose={2} flip />
        <Hand x={r*.82} y={r*2.3} skin={skin} pose={2} />
      </> : variant === 1 ? <>
        <path d={`M${-r*.8} ${r*1.18} Q${-r*1.3} ${r*1.86} ${-r*1.04} ${r*2.42}`} fill="none" stroke={shirt} strokeWidth={34} strokeLinecap="round" />
        <path d={`M${-r*1.04} ${r*2.42} L${-r*1.0} ${r*2.62}`} stroke={skin} strokeWidth={24} strokeLinecap="round" />
        <Hand x={-r*1.0} y={r*2.78} skin={skin} pose={2} flip />
        <path d={`M${r*.8} ${r*1.18} Q${r*1.38} ${r*.96} ${r*1.34} ${r*.52}`} fill="none" stroke={shirt} strokeWidth={34} strokeLinecap="round" />
        <path d={`M${r*1.34} ${r*.52} L${r*1.54} ${-r*.02}`} stroke={skin} strokeWidth={24} strokeLinecap="round" />
        <Hand x={r*1.56} y={-r*.24} skin={skin} pose={1} />
      </> : variant === 0 ? <>
        <path d={`M${-r*.8} ${r*1.18} Q${-r*1.3} ${r*1.86} ${-r*1.04} ${r*2.42}`} fill="none" stroke={shirt} strokeWidth={34} strokeLinecap="round" />
        <Hand x={-r*1.02} y={r*2.66} skin={skin} pose={2} flip />
        <path d={`M${r*.8} ${r*1.18} Q${r*1.3} ${r*1.28} ${r*1.48} ${r*1.4}`} fill="none" stroke={shirt} strokeWidth={34} strokeLinecap="round" />
        <path d={`M${r*1.48} ${r*1.4} L${r*1.82} ${r*1.46}`} stroke={skin} strokeWidth={24} strokeLinecap="round" />
        <Hand x={r*1.98} y={r*1.48} skin={skin} pose={0} />
      </> : <>
        <path d={`M${-r*.8} ${r*1.18} Q${-r*1.28} ${r*1.8} ${-r*.92} ${r*2.2}`} fill="none" stroke={shirt} strokeWidth={34} strokeLinecap="round" />
        <Hand x={-r*.88} y={r*2.42} skin={skin} pose={2} flip />
        <path d={`M${r*.8} ${r*1.18} Q${r*1.3} ${r*1.86} ${r*1.04} ${r*2.42}`} fill="none" stroke={shirt} strokeWidth={34} strokeLinecap="round" />
        <Hand x={r*1.02} y={r*2.66} skin={skin} pose={2} />
      </>}
      {/* گردن و سر: گوش، ابرو، چشم، بینی، گونه، موی دانش‌آموزی */}
      <rect x={-14} y={r * .68} width={28} height={36} rx={10} fill={skin} stroke={INK} strokeWidth={5} />
      <circle cx={-r} cy={r*.08} r={15} fill={skin} stroke={INK} strokeWidth={5} />
      <circle cx={r} cy={r*.08} r={15} fill={skin} stroke={INK} strokeWidth={5} />
      <path d={`M${-r-4} ${r*.02} q7 7 0 14 M${r+4} ${r*.02} q-7 7 0 14`} fill="none" stroke={INK} strokeWidth={3.5} opacity={.55} />
      <circle r={r} fill={skin} stroke={INK} strokeWidth={7} />
      {variant === 0 && <path d={`M${-r} ${-r*.18} Q${-r*.92} ${-r*1.02} -${r*.28} ${-r*1.04} Q${r*.1} ${-r*1.24} ${r*.44} ${-r*1.0} Q${r*.96} ${-r*.9} ${r} ${-r*.18} Q${r*.62} ${-r*.52} ${r*.3} ${-r*.4} Q0 ${-r*.66} -${r*.34} ${-r*.42} Q-${r*.72} ${-r*.52} -${r} ${-r*.18}Z`} fill={hair} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      {variant === 1 && <><path d={`M${-r} ${-r*.1} Q${-r*.9} ${-r*1.05} 0 ${-r*1.06} Q${r*.9} ${-r*1.05} ${r} ${-r*.1} Q${r*.55} ${-r*.58} 0 ${-r*.52} Q-${r*.55} ${-r*.58} -${r} ${-r*.1}Z`} fill={hair} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <circle cx={r*.58} cy={-r*.62} r={10} fill={YELLOW} stroke={INK} strokeWidth={4} /></>}
      {variant === 2 && <><circle cx={0} cy={-r*1.08} r={r*.36} fill={hair} stroke={INK} strokeWidth={5} />
        <path d={`M${-r} ${-r*.14} Q${-r*.88} ${-r*1.0} 0 ${-r*1.02} Q${r*.88} ${-r*1.0} ${r} ${-r*.14} Q${r*.5} ${-r*.6} 0 ${-r*.54} Q-${r*.5} ${-r*.6} -${r} ${-r*.14}Z`} fill={hair} stroke={INK} strokeWidth={5} strokeLinejoin="round" /></>}
      {variant === 3 && <>{[-.72,-.36,0,.36,.72].map((xx,i)=><circle key={i} cx={r*xx} cy={-r*(.86+((i%2)*.14))} r={r*.34} fill={hair} stroke={INK} strokeWidth={5} />)}
        <path d={`M${-r*.96} ${-r*.34} Q0 ${-r*.78} ${r*.96} ${-r*.34} L${r*.96} ${-r*.62} Q0 ${-r*1.02} -${r*.96} ${-r*.62}Z`} fill={hair} /></>}
      <path d={`M${-r*.52} ${-r*.3} q${r*.2} -${r*.12} ${r*.4} -2 M${r*.12} ${-r*.32} q${r*.2} -${r*.1} ${r*.4} 2`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <ellipse cx={-r*.34} cy={-r*.02} rx={11} ry={14} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
      <ellipse cx={r*.34} cy={-r*.02} rx={11} ry={14} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
      <circle cx={-r*.3} cy={0} r={5.5} fill={INK} /><circle cx={r*.38} cy={0} r={5.5} fill={INK} />
      <circle cx={-r*.3+2} cy={-3} r={2} fill="#FFFFFF" /><circle cx={r*.38+2} cy={-3} r={2} fill="#FFFFFF" />
      <path d={`M2 ${r*.14} q7 8 -1 14`} fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      <ellipse cx={-r*.58} cy={r*.34} rx={13} ry={8} fill={PINK} opacity={.55} />
      <ellipse cx={r*.58} cy={r*.34} rx={13} ry={8} fill={PINK} opacity={.55} />
      {variant === 1
        ? <ellipse cx={0} cy={r * .52} rx={12} ry={15} fill="#7A2E1D" stroke={INK} strokeWidth={4} />
        : <path d={`M${-r * .3} ${r * .46} q${r * .3} ${r * .3} ${r * .6} 0`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />}
    </g>;
  };
/* نفر اول ثابت می‌ماند؛ نفرهای بعدی وارد می‌شوند و کل گروه جابه‌جا نمی‌شود. */
const PeopleRow: React.FC<{ frame: number; enters: number[]; y?: number; kind?: string; scale?: number; xs?: number[] }> = ({ frame, enters, y = 465, kind = 'student', scale = 1.52, xs = [205, 400, 590, 765] }) => {
  const skins = ['#FFD9B3', '#C68B59', '#FFD9B3', '#8D5524']; const shirts = [SKY, PINK, YELLOW, GREEN];
  return <Svg><path d={`M${Math.min(...xs) - 120} ${y + 205 * scale / 1.52} h${Math.max(...xs) - Math.min(...xs) + 240}`} stroke={INK} strokeWidth={8} strokeLinecap="round" opacity={.55} />
    {enters.map((at, i) => frame >= at && (
      <g key={i} opacity={seg(frame, at, at + 8)}>
        <Person x={xs[i] - (1 - easeOut(seg(frame, at, at + 20))) * 130} y={y - Math.sin(easeOut(seg(frame, at, at + 20)) * Math.PI) * 34} scale={scale * (kind === 'child' ? 0.84 : 1) * (0.7 + easeBack(seg(frame, at, at + 20)) * 0.3)}
          skin={skins[i]} hair="#222" shirt={shirts[i]} longHair={kind === 'woman' || (kind !== 'man' && i === 1)} small={kind === 'child'} variant={i} />
      </g>))}
  </Svg>;
};
const Prop: React.FC<{ kind: string; x: number; y: number; frame: number; scale?: number; rotate?: number; opacity?: number }> = ({ kind, x, y, frame, scale = 1, rotate = 0, opacity = 1 }) => {
  return <Svg><ellipse cx={x} cy={y + 150 * scale} rx={150 * scale} ry={24} fill="#123" opacity={.22 * opacity} /><g opacity={opacity} transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    {kind === 'computer' && <><rect x={-112} y={-92} width={224} height={150} rx={16} fill={INK} /><rect x={-96} y={-76} width={192} height={118} rx={8} fill="#DFF6FF" /><path d="M-72-48h84M-72-18h128M-72 12h60" stroke={SKY} strokeWidth={11} strokeLinecap="round" /><circle cx={66} cy={-48} r={13} fill={YELLOW} stroke={INK} strokeWidth={5} /><path d="M0 58v34M-58 104h116" stroke={INK} strokeWidth={13} strokeLinecap="round" /><rect x={-118} y={112} width={236} height={34} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={7} />{[-96,-64,-32,0,32,64,96].map(xx => <rect key={xx} x={xx - 13} y={119} width={26} height={11} rx={4} fill="#B9D9EA" />)}{[-80,-48,-16,16,48,80].map(xx => <rect key={xx} x={xx - 13} y={133} width={26} height={9} rx={4} fill="#D8E6F2" />)}<path d="M118 128 C 150 96, 128 74, 104 58" fill="none" stroke={INK} strokeWidth={5} /><ellipse cx={158} cy={128} rx={30} ry={20} fill="#FFFFFF" stroke={INK} strokeWidth={7} /><path d="M158 108v16" stroke={INK} strokeWidth={6} /><circle cx={-84} cy={-62} r={7} fill={CORAL} /><circle cx={-62} cy={-62} r={7} fill={YELLOW} /><circle cx={-40} cy={-62} r={7} fill={GREEN} /></>}
    {kind === 'apple' && <><path d="M0-45 C-70-95-125-20-95 55 C-70 115-20 105 0 82 C20 105 70 115 95 55 C125-20 70-95 0-45Z" fill={CORAL} stroke={INK} strokeWidth={8} /><path d="M0-48 Q8-92 42-105" fill="none" stroke="#6B3410" strokeWidth={11} strokeLinecap="round" /><ellipse cx={52} cy={-82} rx={42} ry={20} fill={GREEN} stroke={INK} strokeWidth={6} transform="rotate(-24 52 -82)" /><path d="M18-72 Q52-84 88-94" fill="none" stroke="#14532D" strokeWidth={5} strokeLinecap="round" /><ellipse cx={-46} cy={-6} rx={20} ry={42} fill="#FFFFFF" opacity={.38} transform="rotate(-18 -46 -6)" /><path d="M-24 88 Q0 76 24 88" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" opacity={.55} /></>}
    {kind === 'orange' && <><circle r={92} fill="#FF8A00" stroke={INK} strokeWidth={8} /><ellipse cx={38} cy={-88} rx={44} ry={20} fill={GREEN} stroke={INK} strokeWidth={6} transform="rotate(-22 38 -88)" /><path d="M0-90 q4-18 18-24" fill="none" stroke="#6B3410" strokeWidth={9} strokeLinecap="round" /><path d="M8-98 Q38-90 74-100" fill="none" stroke="#14532D" strokeWidth={5} strokeLinecap="round" /><ellipse cx={-38} cy={-30} rx={18} ry={34} fill="#FFFFFF" opacity={.35} transform="rotate(-20 -38 -30)" />{[[-52,28],[-18,58],[34,-38],[58,18],[8,8],[-64,-34],[66,52]].map(([cx,cy],i)=><circle key={i} cx={cx} cy={cy} r={5} fill="#D96C00" opacity={.8} />)}</>}
    {kind === 'eraser' && <g transform="rotate(-3)"><path d="M-168-34 L-132-66 H150 Q178-66 178-38 V34 Q178 62 150 62 H-132 L-168 30Z" fill="#FF9EBB" stroke={INK} strokeWidth={9} strokeLinejoin="round" /><path d="M-168-34 L-132-66 H150 Q178-66 178-38 L142-10 H-132Z" fill="#FFC2D4" stroke={INK} strokeWidth={7} strokeLinejoin="round" /><rect x={-58} y={-66} width={150} height={128} fill="#007F73" stroke={INK} strokeWidth={8} /><path d="M-58-66 L-22-38 H92 L128-66Z" fill="#009688" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><rect x={-30} y={-24} width={94} height={58} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><path d="M-12-4h58M-12 16h40" stroke={INK} strokeWidth={9} strokeLinecap="round" /><path d="M-196 88 q14-10 28 0 M-148 100 q12-8 24 0" fill="none" stroke="#FF9EBB" strokeWidth={8} strokeLinecap="round" /></g>}
    {kind === 'book' && <><path d="M-88-68 Q-42-88 0-64 Q42-88 88-68 V78 Q42 58 0 82 Q-42 58-88 78Z" fill="#fff" stroke={INK} strokeWidth={8} /><line x1={0} y1={-64} x2={0} y2={82} stroke={INK} strokeWidth={6} /><path d="M-64-36q28-10 48 2M16-34q20-12 48-2" stroke={SKY} strokeWidth={7} fill="none" /></>}
    {kind === 'closedbook' && <><rect x={-82} y={-104} width={164} height={208} rx={18} fill={SKY} stroke={INK} strokeWidth={8} /><rect x={-82} y={-104} width={30} height={208} fill="#0066D6" stroke={INK} strokeWidth={6} /><rect x={-34} y={-66} width={88} height={62} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><path d="M-18-42h56M-18-18h40" stroke={CORAL} strokeWidth={9} strokeLinecap="round" /><path d="M-34 42h88M-34 72h64" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" /><path d="M82-88 v176 M70-88 v176" stroke="#FFFFFF" strokeWidth={7} opacity={.85} /><path d="M34 104 v-58 l14 12 l14-12 v58Z" fill={CORAL} stroke={INK} strokeWidth={5} strokeLinejoin="round" /></>}
    {kind === 'box' && <><path d="M-95-38 L0-90 L95-38 V74 L0 120 L-95 74Z" fill="#E8A33D" stroke={INK} strokeWidth={8} /><path d="M-95-38 L0 12 L95-38M0 12v108" fill="none" stroke={INK} strokeWidth={7} /><path d="M-30-74 L66-24 L38-8 L-58-58Z" fill="#F6C87E" opacity={.9} /><rect x={-66} y={34} width={62} height={44} rx={7} fill="#FFFFFF" stroke={INK} strokeWidth={5} transform="rotate(-4 -35 56)" /><path d="M-54 48h38M-54 64h26" stroke={CORAL} strokeWidth={7} strokeLinecap="round" /></>}
    {kind === 'class' && <><rect x={-150} y={-108} width={300} height={168} rx={18} fill="#175C3A" stroke="#8A5A2B" strokeWidth={14} /><path d="M-112-62h150M-112-22h196M-112 18h104" stroke="#FFFFFF" strokeWidth={11} strokeLinecap="round" opacity={.85} /><circle cx={104} cy={-58} r={30} fill="#FFFFFF" stroke={INK} strokeWidth={7} /><path d="M104-58V-78M104-58l16 10" stroke={INK} strokeWidth={7} strokeLinecap="round" /><path d="M-128 108h96l-14 34h-68ZM32 108h96l-14 34H46Z" fill={YELLOW} stroke={INK} strokeWidth={7} strokeLinejoin="round" /></>}
    {kind === 'watch' && <><rect x={-50} y={-158} width={100} height={316} rx={28} fill={AAN} stroke={INK} strokeWidth={8} /><rect x={-62} y={-168} width={124} height={44} rx={20} fill="none" stroke={INK} strokeWidth={11} /><line x1={0} y1={-168} x2={0} y2={-128} stroke={INK} strokeWidth={9} strokeLinecap="round" />{[-104, -76, 76, 104, 132].map(yy => (<circle key={yy} cx={0} cy={yy} r={9} fill="#FFFFFF" stroke={INK} strokeWidth={5} />))}<rect x={-50} y={-52} width={100} height={18} fill="#00695C" /><rect x={-50} y={34} width={100} height={18} fill="#00695C" /><circle r={94} fill="#fff" stroke={INK} strokeWidth={11} /><circle r={76} fill="none" stroke="#D8E6F2" strokeWidth={6} />{[0, 90, 180, 270].map(a => (<line key={a} x1={Math.cos(a * Math.PI / 180) * 60} y1={Math.sin(a * Math.PI / 180) * 60} x2={Math.cos(a * Math.PI / 180) * 72} y2={Math.sin(a * Math.PI / 180) * 72} stroke={INK} strokeWidth={8} strokeLinecap="round" />))}<rect x={94} y={-16} width={24} height={32} rx={8} fill={YELLOW} stroke={INK} strokeWidth={6} /><path d="M0 0V-56M0 0l42 26" stroke={INK} strokeWidth={10} strokeLinecap="round" /><circle r={10} fill={CORAL} /></>}
    {kind === 'bus' && <><rect x={-125} y={-78} width={250} height={145} rx={28} fill={YELLOW} stroke={INK} strokeWidth={8} /><rect x={-102} y={-55} width={58} height={48} fill="#DFF6FF" stroke={INK} strokeWidth={5} /><rect x={-28} y={-55} width={58} height={48} fill="#DFF6FF" stroke={INK} strokeWidth={5} /><rect x={46} y={-55} width={58} height={48} fill="#DFF6FF" stroke={INK} strokeWidth={5} /><circle cx={-72} cy={76} r={27} fill={INK} /><circle cx={76} cy={76} r={27} fill={INK} /></>}
    {kind === 'city' && <><path d="M-150 118h300" stroke={INK} strokeWidth={10} strokeLinecap="round" /><rect x={-132} y={-28} width={76} height={146} fill={SKY} stroke={INK} strokeWidth={7} /><rect x={-42} y={-118} width={88} height={236} fill={YELLOW} stroke={INK} strokeWidth={7} /><rect x={60} y={-62} width={76} height={180} fill={PINK} stroke={INK} strokeWidth={7} /><path d="M-140-28h92M-52-118h108M52-62h92" stroke={INK} strokeWidth={12} strokeLinecap="round" />{[-108, -76, -16, 16, 84, 112].map((xx, i) => (<rect key={i} x={xx} y={i % 2 ? 18 : -66} width={22} height={28} fill="#FFFFFF" stroke={INK} strokeWidth={4} />))}<rect x={-14} y={58} width={30} height={60} fill={INK} /></>}
    {kind === 'university' && <><path d="M-190 128h380" stroke={INK} strokeWidth={11} strokeLinecap="round" />
      <rect x={-160} y={-18} width={320} height={146} fill="#FFF3D6" stroke={INK} strokeWidth={8} />
      <path d="M-186-18 L0-118 L186-18Z" fill={CORAL} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <circle cx={0} cy={-58} r={30} fill="#FFFFFF" stroke={INK} strokeWidth={7} /><path d="M0-58V-78M0-58l15 10" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      {[-128,-78,78,128].map(xx=><g key={xx}><rect x={xx-17} y={6} width={34} height={104} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><path d={`M${xx-17} 34h34M${xx-17} 62h34M${xx-17} 90h34M${xx} 6v104`} stroke="#B9D9EA" strokeWidth={5} /><path d={`M${xx-24} 6h48M${xx-24} 110h48`} stroke={INK} strokeWidth={9} strokeLinecap="round" /></g>)}
      <path d="M-34 128V44q34-26 68 0v84Z" fill="#6B3410" stroke={INK} strokeWidth={7} /><circle cx={20} cy={88} r={6} fill={YELLOW} />
      <path d="M-70 128h140M-88 146h176" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <path d="M0-118v-52" stroke={INK} strokeWidth={8} strokeLinecap="round" /><path d="M0-170 q30-12 58 0 q-28 12-58 4Z" fill={GREEN} stroke={INK} strokeWidth={5} strokeLinejoin="round" /></>}
    {kind === 'umbrella' && <><path d="M-125 20 A125 125 0 0 1 125 20 Q82-8 42 20 Q0-8-42 20 Q-82-8-125 20Z" fill={SUFFIX} stroke={INK} strokeWidth={8} /><path d="M0-104 Q-62-62-125 20 M0-104 Q-30-40-42 20 M0-104 Q30-40 42 20 M0-104 Q62-62 125 20" fill="none" stroke={INK} strokeWidth={5} opacity={.55} /><path d="M0-104v-26" stroke={INK} strokeWidth={10} strokeLinecap="round" /><circle cx={0} cy={-136} r={9} fill={YELLOW} stroke={INK} strokeWidth={5} /><path d="M0-104v190q0 42-48 34" fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" /><path d="M0 40 q38 6 34 44 q-2 20-22 24" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" opacity={.85} /><circle cx={12} cy={108} r={8} fill={YELLOW} stroke={INK} strokeWidth={4} />{[-125,-42,42,125].map(xx=><circle key={xx} cx={xx} cy={22} r={8} fill={YELLOW} stroke={INK} strokeWidth={4} />)}</>}
    {kind === 'ear' && <><path d="M-42-118 Q78-142 104-38 Q122 42 58 96 Q8 138-48 104 Q-92 76-72 18 Q-88-62-42-118Z" fill="#FFD9B3" stroke={INK} strokeWidth={9} strokeLinejoin="round" /><path d="M-18-72 Q48-88 62-24 Q72 30 24 58 Q-12 78-30 42 Q-42 14-12-2 Q22-20 34 8" fill="none" stroke="#D99A63" strokeWidth={11} strokeLinecap="round" /><path d="M-34 62 q28 34 66 18" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" opacity={.55} /></>}
    {kind === 'ocean' && <><circle cx={92} cy={-92} r={42} fill={YELLOW} stroke={INK} strokeWidth={8} /><path d="M-170-18 Q-112-66-54-18 T62-18 T178-18 V118 H-170Z" fill="#00A8FF" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d="M-150 28 Q-96-14-42 28 T66 28 T174 28 M-132 78 Q-78 38-24 78 T84 78" fill="none" stroke="#FFFFFF" strokeWidth={11} strokeLinecap="round" opacity={.9} /><path d="M-62-34 L0-108 L8-34Z" fill="#FFFFFF" stroke={INK} strokeWidth={7} strokeLinejoin="round" /><path d="M14-34 L70-78 L76-34Z" fill={PINK} stroke={INK} strokeWidth={7} strokeLinejoin="round" /><path d="M-86-30h176l-28 42H-58Z" fill="#8A5A2B" stroke={INK} strokeWidth={8} strokeLinejoin="round" /></>}
    {kind === 'arm' && <g>
    {/* بازوی واقعی از نیم‌رخ: شانه و آستین، بازوی بالا با برجستگی عضله، آرنج،
        ساعد باریک‌شونده تا مچ، کف دست و انگشت‌ها با نسبت طول درست
        (دست تقریباً هم‌طول ساعد، انگشت وسط بلندترین، شست کنار و پایین‌تر). */}
    {/* ساعد: از آرنج تا مچ، نزدیک آرنج پهن‌تر و در مچ باریک */}
    <path d="M-54 58 Q14 -10 78 -58 L112 -34 Q58 22 6 88 Q-28 116 -46 96 Q-58 82 -54 58Z" fill="#FFD9B3" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-30 58 Q28 2 76 -42" fill="none" stroke="#D99A63" strokeWidth={6} strokeLinecap="round" opacity={.8} />
    {/* بازوی بالا: از زیر آستین تا آرنج، با شکم عضله در بالا */}
    <path d="M-152 -58 Q-94 -80 -60 -34 Q-30 8 -22 64 Q-18 106 -54 110 Q-94 112 -112 58 Q-140 -8 -152 -58Z" fill="#FFD9B3" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-116 -34 Q-78 -18 -62 34" fill="none" stroke="#D99A63" strokeWidth={6} strokeLinecap="round" opacity={.8} />
    {/* چین آرنج */}
    <path d="M-58 74 q22 16 44 8" fill="none" stroke="#D99A63" strokeWidth={6} strokeLinecap="round" />
    {/* شانه و آستین کوتاه روی دلتوئید، با نوار لبه آستین */}
    <path d="M-208 -52 L-158 -108 Q-112 -122 -88 -78 Q-76 -52 -84 -28 L-96 18 Q-150 34 -196 2 Q-220 -18 -208 -52Z" fill={SKY} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M-96 18 Q-150 34 -196 2 L-186 -34 Q-144 -8 -104 -18Z" fill="#0066D6" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-196 -78 Q-160 -104 -124 -92" fill="none" stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" opacity={.75} />
    {/* دست: کف رو به بیننده، در ادامه محور ساعد */}
    <g transform="translate(96 -46) rotate(-34) scale(0.84)">
      {/* شست: کنار کف، پایین‌تر از انگشت‌ها، با بند و ناخن */}
      <path d="M-30 -8 Q-62 -22 -78 -58 Q-84 -82 -66 -88 Q-50 -92 -40 -68 Q-30 -42 -20 -26Z" fill="#FFD9B3" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <ellipse cx={-66} cy={-76} rx={10} ry={13} fill="#FFE8D6" stroke={INK} strokeWidth={3.5} transform="rotate(-18 -63 -82)" />
      <path d="M-52 -52 q10 6 20 4" fill="none" stroke="#D99A63" strokeWidth={4.5} strokeLinecap="round" />
      {/* چهار انگشت: وسط بلندترین، کوچک کوتاه‌ترین؛ هرکدام باریک‌شونده با چین بند و ناخن */}
      {[{x:-30,len:76,rot:-9},{x:-10,len:94,rot:-3},{x:11,len:86,rot:2},{x:31,len:60,rot:9}].map((f,i)=>(
        <g key={i} transform={`translate(${f.x} -84) rotate(${f.rot})`}>
          <path d={`M-10 6 L-9 ${-f.len+14} Q-9 ${-f.len} 0 ${-f.len} Q9 ${-f.len} 9 ${-f.len+14} L10 6 Q0 12 -10 6Z`} fill="#FFD9B3" stroke={INK} strokeWidth={6.5} strokeLinejoin="round" />
          <path d={`M-7 ${-f.len*.62} q7 5 14 0 M-7 ${-f.len*.34} q7 5 14 0`} fill="none" stroke="#D99A63" strokeWidth={4} strokeLinecap="round" />
          <ellipse cx={0} cy={-f.len+13} rx={5.5} ry={8} fill="#FFE8D6" stroke={INK} strokeWidth={3} />
        </g>))}
      {/* کف دست: مچ باریک، برجستگی شست و خطوط کف */}
      <path d="M-24 16 Q-40 -30 -38 -74 Q-38 -92 -24 -90 Q-12 -98 0 -91 Q12 -99 24 -90 Q40 -92 40 -74 Q42 -28 26 12 Q2 28 -24 16Z" fill="#FFD9B3" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-30 -30 Q-14 -52 -8 -84 M-24 -58 Q4 -70 30 -62" fill="none" stroke="#D99A63" strokeWidth={4.5} strokeLinecap="round" opacity={.85} />
      <path d="M-24 2 q24 10 48 0" fill="none" stroke="#D99A63" strokeWidth={5} strokeLinecap="round" />
    </g>
  </g>}
    {kind === 'pen' && <g transform="rotate(-18)"><rect x={-170} y={-25} width={250} height={50} rx={25} fill={SKY} stroke={INK} strokeWidth={8} /><path d="M80-25l48 25-48 25Z" fill="#D8E6F2" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><circle cx={132} cy={0} r={7} fill={INK} /><rect x={-188} y={-19} width={30} height={38} rx={14} fill={CORAL} stroke={INK} strokeWidth={7} /><path d="M38-25v50M58-25v50" stroke="#FFFFFF" strokeWidth={8} /><path d="M-40-25v50" stroke={INK} strokeWidth={7} /><path d="M-168-18 v-20 q0-10 12-10 h86 q12 0 12 12 v6" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" /><rect x={-178} y={-30} width={24} height={34} rx={9} fill={INK} /><path d="M44-25 l8 50 M58-25 l8 50 M72-25 l6 50" stroke={INK} strokeWidth={6} opacity={.65} /></g>}
    {kind === 'dish' && <><ellipse cx={0} cy={18} rx={128} ry={42} fill="#FFFFFF" stroke={INK} strokeWidth={8} /><ellipse cx={0} cy={8} rx={86} ry={28} fill="#DFF6FF" stroke={INK} strokeWidth={6} /><path d="M-128 18 Q0 92 128 18" fill="none" stroke={INK} strokeWidth={8} /></>}
  </g></Svg>;
};
/* شیء اول ثابت؛ شیءهای بعدی در جای خودشان وارد می‌شوند. */
const PropRow: React.FC<{ kind: string; frame: number; enters: number[]; y?: number; scale?: number; xs?: number[] }> = ({ kind, frame, enters, y = 565, scale = 1.15, xs }) => {
  const pos = xs ?? (enters.length === 2 ? [320, 640] : [250, 480, 700]);
  return <>{enters.map((at, i) => frame >= at && (
    <div key={i} style={{ opacity: seg(frame, at, at + 8) }}>
      <Prop kind={kind} x={pos[i]} y={y} frame={frame} scale={scale * (0.55 + easeBack(seg(frame, at, at + 18)) * 0.45)} />
    </div>))}</>;
};
/* پالت منسجم سری سبز/آبی است، اما هر بخش آموزشی رنگ غالب خودش را دارد تا چشم
   تغییر بخش را همان لحظه ببیند؛ گذار کوتاه و محسوس است، نه پرش تصادفی. */
const BG_STOPS: [number, string, string][] = [
  [0,'#00C853','#0066D6'],[B.student1,'#00B0FF','#7C3AED'],[B.one2,'#FF8A00','#E91E63'],
  [B.vowel1,'#7C3AED','#E91E63'],[B.rule,'#00A896','#00B84F'],[B.sound,'#3D5AFE','#00B0FF'],
  [B.book,'#FF6D00','#FFC400'],[B.ex1,'#E91E63','#7C3AED'],[B.exA,'#7C3AED','#3D5AFE'],
  [B.ex2,'#FF8A00','#E91E63'],[B.sum1,'#0066D6','#7C3AED'],[B.comment,'#00A8FF','#00C853'],
  [B.close1,'#00B84F','#0066D6']];
const hexMix = (a: string, b: string, t: number) => {
  const pa = [1, 3, 5].map(i => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map(i => parseInt(b.slice(i, i + 2), 16));
  return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * t)).join(',')})`;
};
const Bg: React.FC<{ frame: number }> = ({ frame }) => {
  let i = 0; while (i < BG_STOPS.length - 2 && frame >= BG_STOPS[i + 1][0]) i++;
  const [f0, t0, b0] = BG_STOPS[i]; const [f1, t1, b1] = BG_STOPS[i + 1];
  const t = seg(frame, Math.max(f0, f1 - 18), f1);
  const rays = Array.from({ length: 12 }).map((_, k) => {
    const a = (k * 30 + frame * .12) * Math.PI / 180;
    return <path key={k} d={`M495 880 L${495 + Math.cos(a) * 1050} ${880 + Math.sin(a) * 1050} L${495 + Math.cos(a + .16) * 1050} ${880 + Math.sin(a + .16) * 1050}Z`} fill="#FFFFFF" opacity={.08} />;
  });
  const stars = [[120,300],[850,360],[150,1250],[820,1180],[700,220],[230,1520],[860,1500],[90,760],[880,760]].map(([x,y],k)=>(
    <path key={k} d={`M${x} ${y-34} L${x+10} ${y-10} L${x+34} ${y} L${x+10} ${y+10} L${x} ${y+34} L${x-10} ${y+10} L${x-34} ${y} L${x-10} ${y-10}Z`} fill={[YELLOW,'#FFFFFF',PINK][k%3]} opacity={.55} transform={`rotate(${frame*.6+k*40} ${x} ${y})`} />));
  const confetti = [[180,470],[760,470],[120,1020],[840,980],[300,180],[620,1600],[180,1660],[780,300]].map(([x,y],k)=>(
    k%2===0
      ? <rect key={k} x={x-26} y={y-10} width={52} height={20} rx={9} fill={[PINK,YELLOW,'#FFFFFF',SKY][k%4]} opacity={.5} transform={`rotate(${frame*.8+k*47} ${x} ${y})`} />
      : <circle key={k} cx={x} cy={y} r={15} fill={[YELLOW,'#FFFFFF',PINK,SKY][k%4]} opacity={.5} />));
  const dots = [];
  for (let r=0;r<6;r++) for (let c=0;c<6;c++) dots.push(<circle key={`b${r}-${c}`} cx={70+c*42} cy={1560+r*42} r={9-r} fill="#FFFFFF" opacity={.3} />);
  for (let r=0;r<5;r++) for (let c=0;c<5;c++) dots.push(<circle key={`t${r}-${c}`} cx={1010-c*42} cy={90+r*42} r={8-r} fill="#FFFFFF" opacity={.3} />);
  return (
  <Svg>
    <defs><linearGradient id="p5-room" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={hexMix(t0, t1, t)} /><stop offset="100%" stopColor={hexMix(b0, b1, t)} /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#p5-room)" />
    {rays}
    <circle cx={495} cy={880} r={430} fill="none" stroke="#FFFFFF" strokeWidth={7} strokeDasharray="4 26" strokeLinecap="round" opacity={.4} transform={`rotate(${frame*.25} 495 880)`} />
    <circle cx={495} cy={880} r={340} fill="#FFFFFF" opacity={.1} />
    <circle cx={495} cy={880} r={520} fill="none" stroke="#FFFFFF" strokeWidth={5} strokeDasharray="3 30" strokeLinecap="round" opacity={.3} transform={`rotate(${-frame*.18} 495 880)`} />
    <circle cx={-60} cy={240} r={210} fill="#FFFFFF" opacity={.12} /><circle cx={1120} cy={1330} r={240} fill="#FFFFFF" opacity={.1} />
    {stars}{confetti}{dots}
    <path d="M-40 1620 L1120 1470 L1120 1565 L-40 1715Z" fill={YELLOW} opacity={.92} />
    <path d="M-40 1745 L1120 1595 L1120 1635 L-40 1785Z" fill={PINK} opacity={.75} />
  </Svg>); };
/* هاله نرم پشت شیء اصلی؛ انفجار نور خورشیدی حذف شد چون در صحنه‌های بی‌ربط
   حواس‌پرت‌کن بود. خورشید واقعی فقط در صحنه day می‌آید. */
const Halo: React.FC<{ frame: number; x?: number; y?: number; color?: string }> = ({ x=495, y=590 }) => (
  <Svg><ellipse cx={x} cy={y + 168} rx={250} ry={34} fill="#123" opacity={.22} /></Svg>);
const Rain: React.FC<{ frame: number }> = ({ frame }) => <Svg>
  {Array.from({length:26}).map((_,i)=>{ const x=85+((i*97)%750); const y=360+((frame*13+i*83)%470);
    return <path key={i} d={`M${x} ${y} l-24 58`} stroke="#DFF6FF" strokeWidth={9} strokeLinecap="round" opacity={.72}/>; })}
</Svg>;
const Countdown: React.FC<{ frame: number; from: number; to: number }> = ({ frame, from, to }) => (
  frame >= from && frame < to ? <Svg><rect x={285} y={1248} width={500} height={26} rx={13} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={291} y={1254} width={488 * (1 - seg(frame, from, to))} height={14} rx={7} fill={GREEN} /></Svg> : null);

/* گذار صحنه: نوار مورب رنگی کوتاه که روی مرز بخش‌ها می‌لغزد، نه برش سخت. */
const TRANSITIONS = [B.student1, B.one2, B.vowel1, B.rule, B.sound, B.book, B.ex1, B.sum1, B.comment, B.close1];
const Transition: React.FC<{ frame: number }> = ({ frame }) => {
  const at = TRANSITIONS.find(b => frame >= b - 7 && frame < b + 9);
  if (at === undefined) return null;
  const t = seg(frame, at - 7, at + 9);
  const x = -500 + easeOut(t) * 2100;
  return <Svg><g opacity={Math.sin(t * Math.PI) * 0.9}>
    <path d={`M${x} -100 L${x + 340} -100 L${x - 160} 2020 L${x - 500} 2020Z`} fill={YELLOW} />
    <path d={`M${x + 340} -100 L${x + 430} -100 L${x - 70} 2020 L${x - 160} 2020Z`} fill="#FFFFFF" />
  </g></Svg>;
};
/* آهن‌ربای n بیرون کارت: a و n بالای جای خالی به هم می‌رسند و an کامل فرود می‌آید؛
   در هیچ فریم میانی فرم غلط a apple خوانده نمی‌شود. */
const MagnetAn: React.FC<{ frame: number; at: number; x: number; y: number }> = ({ frame, at, x, y }) => {
  if (frame < at || frame >= at + 46) return null;
  const t = easeOut(seg(frame, at, at + 30));
  const drop = easeOut(seg(frame, at + 30, at + 46));
  const cy = y - 210 + drop * 190;
  return <><Chip text="a" x={x - 190 + t * 165} y={cy - Math.sin(t * Math.PI) * 50} bg="#fff" border={AAN} size={64} scale={pop(frame, at)} opacity={1 - drop} />
    <Chip text="n" x={x + 210 - t * 185} y={cy - Math.sin(t * Math.PI) * 70} bg="#DFF6FF" border={AAN} size={64} scale={pop(frame, at + 6)} opacity={1 - drop} /></>;
};

/* ردیف شش واکه بالای صفحه: از لحظه معرفی هر صدا می‌آید و تا پایان آموزش a/an
   (سؤال کامنت) می‌ماند تا دانش‌آموز لازم نباشد فهرست را حفظ کند؛ صدای فعلی
   درشت و رنگی است و بقیه کم‌رنگ. لبه راست ۸۴۵، چپ ریل اکشن؛ زیر عنوان. */
const VOWELS = [
  { t: 'اَ', at: 1434, bg: YELLOW }, { t: 'آ', at: 1449, bg: PINK },
  { t: 'اِ', at: 1464, bg: '#fff' }, { t: 'ای', at: 1478, bg: PINK },
  { t: 'اُ', at: 1493, bg: '#fff' }, { t: 'او', at: 1508, bg: PINK },
];
const VOWEL_ACTIVE: [number, number, number][] = [
  [1434, 1449, 0], [1449, 1464, 1], [1464, 1478, 2], [1478, 1493, 3], [1493, 1508, 4], [1508, 1560, 5],
  [1683, 1805, 2], [1805, 1899, 1], [1899, 1994, 3], [1994, 2099, 5],
  [2192, 2259, 0], [4215, 4333, 4], [4436, 4470, 0],
];
const VowelBar: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < VOWELS[0].at || frame >= B.close1) return null;
  const active = VOWEL_ACTIVE.find(([a, b]) => frame >= a && frame < b)?.[2] ?? -1;
  return <>{VOWELS.map((v, i) => frame >= v.at && (
    <Chip key={v.t} text={v.t} x={790 - i * 120} y={415} size={60}
      bg={i === active ? v.bg : '#FFFFFF'} border={i === active ? CORAL : INK}
      scale={pop(frame, v.at) * (i === active ? 1.22 : 0.92)}
      opacity={i === active ? 1 : 0.78} />))}</>;
};
export const ScenePart5V3: React.FC = () => {
  const g = useCurrentFrame();
  const stage = (a: number, b: number) => g >= a && g < b;
  const grow = (at: number) => 0.68 + seg(g, at, at + 18) * 0.32;
  const fadeOut = (at: number) => 1 - seg(g, at, at + 12);
  return <AbsoluteFill style={{ overflow: 'hidden', background: '#00A651' }}>
    <Bg frame={g} />
    {stage(B.hook, B.student1) && <><Title text="یکی یا چندتا؟" />
      <Prop kind="apple" x={155} y={560 - (1 - easeOut(seg(g, 0, 20))) * 260} frame={g} scale={1.02 * (0.6 + easeBack(seg(g, 0, 20)) * 0.4)} />
      {g >= 45 && g < 96 && <><Chip text="a" x={300 + easeOut(seg(g, 45, 66)) * 120} y={455 - Math.sin(easeOut(seg(g, 45, 66)) * Math.PI) * 60} bg="#fff" border={AAN} scale={pop(g, 45)} opacity={fadeOut(84)} />
      <Chip text="an" x={760 - easeOut(seg(g, 60, 81)) * 120} y={455 - Math.sin(easeOut(seg(g, 60, 81)) * Math.PI) * 60} bg="#fff" border={AAN} scale={pop(g, 60)} opacity={fadeOut(84)} /></>}
      {g >= 76 && <PeopleRow frame={g} enters={[88, 104, 120]} y={1210} scale={0.74} xs={[440, 580, 715]} />}
      <Card parts={[{ t: 'a', c: AAN }, { t: 'apple' }, { t: '/', c: INK }, { t: 'an', c: AAN }, { t: 'apple' }]} fa="یک سیب" x={580} w={620} y={675} size={88} scale={pop(g, 0)} ring={g < 88 ? AAN : undefined} />
      <Card parts={[{ t: 'a', c: AAN, strike: g >= 140, ...reject(g, 140) }, { t: 'students' }, { t: '/', c: INK }, { t: 'students' }]} fa="چند دانش‌آموز" x={580} w={620} y={1015} size={80} scale={pop(g, 88)} opacity={seg(g, 84, 94)} ring={g >= 84 ? AAN : undefined} />
      <Mascot x={165} y={1245} frame={g} scale={0.74} emotion="confused" pose="point" /></>}
    {stage(B.student1, B.one2) && <><Title text="یکی، بعد چندتا" /><Halo frame={g} y={575} />
      {g < B.student2 && <PeopleRow frame={g} enters={[B.student1]} y={485} />}
      {stage(B.student2, B.one1) && <PeopleRow frame={g} enters={[B.student1, B.student2 + 2, B.student2 + 12, B.student2 + 22]} y={485} />}
      {stage(B.one1, B.sent1) && <Svg><path d="M70 680h800" stroke={INK} strokeWidth={8} strokeLinecap="round" opacity={.55} />
        <Person x={300} y={485 + Math.sin(g * .17) * 6} scale={1.18} skin="#FFD9B3" hair="#222" shirt={SKY} />
        <Person x={575} y={485 + Math.sin(g * .17 + 1) * 6} scale={1.02} skin="#C68B59" hair="#222" shirt={PINK} longHair />
        <Person x={685} y={485 + Math.sin(g * .17 + 2) * 6} scale={1.02} skin="#FFD9B3" hair="#222" shirt={YELLOW} />
        <Person x={795} y={485 + Math.sin(g * .17 + 3) * 6} scale={1.02} skin="#8D5524" hair="#222" shirt={GREEN} /></Svg>}
      {stage(B.sent1, B.sent2) && <PeopleRow frame={g} enters={[B.student1]} y={485} />}
      {g >= B.sent2 && <PeopleRow frame={g} enters={[B.student1, B.sent2 + 3, B.sent2 + 13, B.sent2 + 23]} y={485} />}
      {g < B.one1
        ? <Card parts={g < B.student2 + 52
            ? [{ t: 'a', c: AAN, ring: g >= B.student1 + 141, ...fly(g, B.student1 + 117, -300, -220) }, { t: 'student', scale: emph(g, B.student1 + 34) }]
            : g < B.student2 + 62
            ? [{ t: 'a', c: AAN, opacity: fadeOut(B.student2 + 52), dy: -42 * seg(g, B.student2 + 52, B.student2 + 62) }, { t: 'student' }]
            : [{ t: 'student', join: true }, { t: 's', c: SUFFIX, ring: g >= B.student2 + 86, scale: grow(B.student2 + 62) }]}
            fa={g < B.student2 + 86 ? 'یک دانش‌آموز' : 'چند دانش‌آموز'} y={990} size={118} />
        : g < B.sent1
        ? <>{g >= B.one1 + 32 && g < B.one1 + 113 && <><Chip text="اسم = شخص" x={300} y={815} bg="#DFF6FF" border={SKY} scale={pop(g, B.one1 + 32)} /><Chip text="یا چیز" x={685} y={815} bg="#FFE8D6" border={SUFFIX} scale={pop(g, B.one1 + 47)} /></>}
            {g >= B.one1 + 113 && <Card parts={[{ t: 'a', c: AAN }, { t: 'student' }]} fa="یک دونه = مفرد" x={300} w={400} y={1010} size={70} scale={pop(g, B.one1 + 113)} dx={-(1 - easeOut(seg(g, B.one1 + 113, B.one1 + 139))) * 420} />}
            {g >= B.one1 + 161 && <Card parts={[{ t: 'students' }]} fa="بیشتر از یکی = جمع" x={685} w={400} y={1010} size={76} scale={pop(g, B.one1 + 161)} ring={GREEN} dx={(1 - easeOut(seg(g, B.one1 + 161, B.one1 + 187))) * 420} />}</>
        : g < B.sent2
        ? (g < B.sent1 + 68
          ? <><Card parts={[{ t: 'a', c: AAN }, { t: 'student' }]} fa="فعل نداره؛ جمله نیست" y={990} size={112} scale={pop(g, B.sent1 + 6)} />{g >= B.sent1 + 50 && g < B.sent1 + 68 && <Chip text="فعل؟ نیست" y={815} bg="#fff" border={CORAL} scale={pop(g, B.sent1 + 50)} />}</>
          : <Card parts={[{ t: 'He', c: SUBJECT, ring: g >= B.sent1 + 89, ...fly(g, B.sent1 + 65, -240, -160) }, { t: 'is', c: TOBE, ring: g >= B.sent1 + 101, ...fly(g, B.sent1 + 77, 0, -240) }, { t: 'a', c: AAN }, { t: 'student' }]} fa="او یک دانش‌آموزه" y={990} size={104} scale={pop(g, B.sent1 + 68)} />)
        : g < B.sent2 + 139
        ? <Card parts={[morph(g, 'He', 'They', SUBJECT, B.sent2 + 36, B.sent2 + 43, B.sent2 + 28),
            morph(g, 'is', 'are', TOBE, B.sent2 + 73, B.sent2 + 81, B.sent2 + 60),
            ...(g < B.sent2 + 115 ? [{ t: 'a', c: AAN, ring: g >= B.sent2 + 94 && g < B.sent2 + 115,
              opacity: g < B.sent2 + 94 ? 1 : fadeOut(B.sent2 + 104),
              dx: -70 * seg(g, B.sent2 + 94, B.sent2 + 115), dy: -64 * seg(g, B.sent2 + 94, B.sent2 + 115) } as P] : []),
            { t: 'student', join: g >= B.sent2 + 115 },
            ...(g >= B.sent2 + 115 ? [{ t: 's', c: SUFFIX, ring: true, scale: grow(B.sent2 + 115) } as P] : [])]}
            fa="حالا چند نفرن" y={990} size={104} />
        : <Card parts={[{ t: 'They', c: SUBJECT, ring: g < B.sent2 + 151 }, { t: 'are', c: TOBE, ring: g >= B.sent2 + 151 && g < B.sent2 + 163 }, { t: 'student', join: true }, { t: 's', c: SUFFIX, ring: g >= B.sent2 + 163, scale: emph(g, B.sent2 + 163) }]} fa={g < B.sent2 + 171 ? 'حالا چند نفرن' : 'اون‌ها دانش‌آموزن'} y={990} size={112} />}
          </>}
    {stage(B.one2, B.vowel1) && <><Title text="a یا an؟" /><Halo frame={g} y={565} />
      <Prop kind="closedbook" x={495} y={600} frame={g} scale={1.45 * (0.6 + easeBack(seg(g, B.one2 + 6, B.one2 + 30)) * 0.4)} rotate={-(1 - easeOut(seg(g, B.one2 + 6, B.one2 + 30))) * 9} />
      {g >= B.one2 + 61 && <><Chip text="a" x={300 + easeOut(seg(g, B.one2 + 61, B.one2 + 131)) * 70} y={830} bg="#fff" border={AAN} scale={pop(g, B.one2 + 61)} /><Chip text="an" x={690 - easeOut(seg(g, B.one2 + 74, B.one2 + 144)) * 70} y={830} bg="#fff" border={AAN} scale={pop(g, B.one2 + 74)} /></>}
      <Card parts={[{ t: '', blank: true }, { t: 'book' }]} fa="یک کتاب؛ کدوم میاد؟" y={1015} size={124} />
          </>}
    {stage(B.vowel1, B.rule) && <><Title text="صدای واکه" />
      <Halo frame={g} y={565} color={CORAL} />
      {g < B.vowel3 && <><Prop kind="apple" x={495} y={605} frame={g} scale={1.72 * (0.65 + easeBack(seg(g, B.vowel1 + 4, B.vowel1 + 28)) * 0.35)} /><Wave x={760} y={500} frame={g} color={CORAL} /></>}
      {stage(B.vowel3, B.vowel3 + 122) && <><Prop kind="eraser" x={480 + Math.sin(seg(g, B.vowel3 + 6, B.vowel3 + 60) * Math.PI * 2) * 46} y={565} frame={g} scale={1.32} rotate={Math.sin(seg(g, B.vowel3 + 6, B.vowel3 + 60) * Math.PI * 2) * 4} /><Wave x={760} y={500} frame={g} /></>}
      {stage(B.vowel3 + 122, B.vowel4) && <><Prop kind="arm" x={450} y={625} frame={g} scale={1.16} rotate={Math.sin(g * .16) * 3} /><Wave x={760} y={500} frame={g} color={CORAL} /></>}
      {stage(B.vowel4, B.vowel4 + 95) && <><Prop kind="ear" x={480} y={565} frame={g} scale={1.35} /><Wave x={760} y={500} frame={g} /></>}
      {stage(B.vowel4 + 95, B.rule) && <><Prop kind="ocean" x={480} y={575} frame={g} scale={1.28} /><Wave x={760} y={500} frame={g} color={SKY} /></>}
      <MagnetAn frame={g} at={B.vowel1 + 44} x={300} y={1055} />
      {g < B.vowel2
        ? <Card parts={g < B.vowel1 + 90 ? [{ t: '', blank: true }, { t: 'apple', scale: emph(g, B.vowel1 + 32) }] : [{ t: 'an', c: AAN, ring: true, scale: emph(g, B.vowel1 + 90) }, { t: 'apple' }]}
            fa={g < B.vowel1 + 32 ? 'سیب؛ اولش رو گوش کن' : g < B.vowel1 + 90 ? 'صدای اول: اَ' : 'یک سیب'} y={1055} size={118} />
        : g < B.vowel3
        ? <Card parts={[{ t: 'an', c: AAN, ring: true }, { t: 'apple' }]} fa="یک سیب؛ اولش صدای اَ" y={1055} size={118} />
        : g < B.vowel3 + 122
        ? <><MagnetAn frame={g} at={B.vowel3 + 38} x={300} y={1025} /><Card parts={g < B.vowel3 + 84 ? [{ t: '', blank: true }, { t: 'eraser', scale: emph(g, B.vowel3) }] : [{ t: 'an', c: AAN, ring: true, scale: emph(g, B.vowel3 + 84) }, { t: 'eraser' }]}
            fa={g < B.vowel3 + 84 ? 'پاک‌کن؛ صدای اول: اِ' : 'یک پاک‌کن'} y={1025} size={112} /></>
        : g < B.vowel4
        ? <><MagnetAn frame={g} at={B.vowel3 + 148} x={300} y={1025} /><Card parts={g < B.vowel3 + 194 ? [{ t: '', blank: true }, { t: 'arm', scale: emph(g, B.vowel3 + 122) }] : [{ t: 'an', c: AAN, ring: true, scale: emph(g, B.vowel3 + 194) }, { t: 'arm' }]}
            fa={g < B.vowel3 + 194 ? 'بازو؛ صدای اول: آ' : 'یک بازو'} y={1025} size={118} /></>
        : g < B.vowel4 + 95
        ? <><MagnetAn frame={g} at={B.vowel4 + 17} x={300} y={1025} /><Card parts={g < B.vowel4 + 63 ? [{ t: '', blank: true }, { t: 'ear', scale: emph(g, B.vowel4) }] : [{ t: 'an', c: AAN, ring: true, scale: emph(g, B.vowel4 + 63) }, { t: 'ear' }]}
            fa={g < B.vowel4 + 63 ? 'گوش؛ صدای اول: ای' : 'یک گوش'} y={1025} size={118} /></>
        : <><MagnetAn frame={g} at={B.vowel4 + 122} x={300} y={1025} /><Card parts={g < B.vowel4 + 168 ? [{ t: '', blank: true }, { t: 'ocean', scale: emph(g, B.vowel4 + 95) }] : [{ t: 'an', c: AAN, ring: true, scale: emph(g, B.vowel4 + 168) }, { t: 'ocean' }]}
            fa={g < B.vowel4 + 168 ? 'اقیانوس؛ صدای اول: او' : 'یک اقیانوس'} y={1025} size={112} /></>}
    </>}
    {stage(B.rule, B.sound) && <><Halo frame={g} y={g < B.rule + 160 ? 640 : 1010} color={AAN} /><Title text="قانون a و an" />
      {g >= B.rule + 21 && <Chip text="۱. بگو" x={795} y={520} size={52} bg="#fff" border={SKY} scale={pop(g, B.rule + 21)} />}
      {g >= B.rule + 70 && <Chip text="۲. گوش کن" x={495} y={520} size={52} bg="#DFF6FF" border={AAN} scale={pop(g, B.rule + 70)} />}
      {g >= B.rule + 93 && <Chip text="۳. انتخاب" x={195} y={520} size={52} bg="#FFE8D6" border={SUFFIX} scale={pop(g, B.rule + 93)} />}
      <MagnetAn frame={g} at={B.rule + 66} x={385} y={700} />
      {g >= B.rule + 21 && <Card parts={g < B.rule + 112 ? [{ t: '', blank: true }, { t: 'apple' }] : [{ t: 'an', c: AAN, ring: true, scale: emph(g, B.rule + 112) }, { t: 'apple' }]} fa="اولش صدای واکه" y={700} size={118}
        scale={pop(g, B.rule + 21)} ring={g >= B.trapApple ? GREEN : AAN} opacity={g < B.rule + 160 || g >= B.trapApple ? 1 : .72} />}
      {g >= B.rule + 160 && <Card parts={g < B.rule + 201 ? [{ t: '', blank: true }, { t: 'book', scale: emph(g, B.rule + 160) }] : [{ t: 'a', c: AAN, ring: true, ...fly(g, B.rule + 177, -280, 200) }, { t: 'book' }]} fa={g < B.rule + 177 ? 'کتاب؛ صدای اول رو گوش کن' : 'صدای اول: ب، واکه نیست'} y={1070} size={118}
        scale={pop(g, B.rule + 160)} ring={g >= B.trapApple ? undefined : AAN} opacity={g >= B.trapApple ? .72 : 1} />}
      {g >= B.trapApple && <Prop kind="apple" x={165} y={1285} frame={g} scale={0.78 * (0.5 + easeBack(seg(g, B.trapApple, B.trapApple + 20)) * 0.5)} />}
      {g >= B.trapApple && <Chip text="جواب سیب همین بود" y={1300} bg="#D9F7E8" border={GREEN} scale={pop(g, B.trapApple + 8)} />}
    </>}
    {stage(B.sound, B.book) && <><Title text="صدا، نه حرف" /><Halo frame={g} y={575} color={SKY} />
      {g < B.sound2 ? <>
      <Prop kind="university" x={480} y={625 + (1 - easeOut(seg(g, B.sound + 8, B.sound + 62))) * 120} frame={g} scale={1.5 * (0.74 + easeBack(seg(g, B.sound + 8, B.sound + 62)) * 0.26)} />
      {g >= B.sound + 102 && <PeopleRow frame={g} enters={[B.sound + 102, B.sound + 124]} y={765} scale={0.62} xs={[250, 720]} />}
      {g >= B.sound + 72 && <Wave x={760} y={500} frame={g} color={SKY} />}
      {g < B.sound + 72
        ? <Chip text="حرف اول؟ نه" y={815} bg="#fff" border={CORAL} scale={pop(g, B.sound + 50)} />
        : <Chip text="صدای اول: یـو، مثل یِ یک" y={815} bg="#DFF6FF" border={SKY} scale={pop(g, B.sound + 72)} />}
      <Card parts={g < B.sound + 171
          ? [{ t: '', blank: true }, { t: 'university' }]
          : [{ t: 'a', c: AAN, ring: true, ...fly(g, B.sound + 147, -320, -260) }, { t: 'university' }]}
        fa={g < B.sound + 72 ? 'دانشگاه؛ اولش رو گوش کن' : g < B.sound + 171 ? 'اولش ی میاد؛ واکه نیست' : 'یک دانشگاه'} y={1045} w={820} size={96} ring={g >= B.sound + 171 ? GREEN : undefined} />
      </> : <>
      <Rain frame={g} /><Prop kind="umbrella" x={480} y={590 - (1 - easeOut(seg(g, B.sound2 + 4, B.sound2 + 30))) * 90} frame={g} scale={1.34 * (0.6 + easeBack(seg(g, B.sound2 + 4, B.sound2 + 30)) * 0.4)} /><Wave x={760} y={500} frame={g} color={SUFFIX} />
      {g >= B.sound2 + 173 && <><Chip text="a university" x={270} y={830} bg="#DFF6FF" border={SKY} size={52} scale={pop(g, B.sound2 + 173)} />
      <Chip text="an umbrella" x={690} y={830} bg="#FFE8D6" border={SUFFIX} size={52} scale={pop(g, B.sound2 + 185)} /></>}
      {g < B.sound2 + 173 && <Chip text="صدای اول: واکه‌ای دیگه" y={815} bg="#FFE8D6" border={SUFFIX} scale={pop(g, B.sound2 + 40)} />}
      <MagnetAn frame={g} at={B.sound2 + 90} x={350} y={1045} />
      <Card parts={g < B.sound2 + 136
          ? [{ t: '', blank: true }, { t: 'umbrella' }]
          : [{ t: 'an', c: AAN, ring: true, scale: emph(g, B.sound2 + 136) }, { t: 'umbrella' }]}
        fa={g < B.sound2 + 136 ? 'چتر؛ اولش رو گوش کن' : g < B.sound2 + 173 ? 'یک چتر؛ اولش واکه‌ای دیگه‌ست' : 'هر دو با u، ولی صداشون فرق داره'} y={1045} w={760} size={104} ring={g >= B.sound2 + 136 ? GREEN : undefined} />
      </>}
    </>}
    {stage(B.book, B.ex1) && <><Title text="جمع با s" /><Halo frame={g} y={575} />
      {g < B.book + 120 ? <PeopleRow frame={g} enters={[B.book + 69, B.book + 81, B.book + 93, B.book + 105]} y={485} />
        : <PropRow kind="closedbook" frame={g} enters={[B.book + 120, B.book + 132, B.book + 144]} scale={1.02} xs={[270, 480, 690]} />}
      <Card parts={g < B.book + 120
          ? (g < B.book + 90 ? [{ t: 'student' }] : [{ t: 'student', join: true }, { t: 's', c: SUFFIX, ring: true, scale: grow(B.book + 90) }])
          : g < B.book + 156
          ? [{ t: 'a', c: AAN, strike: g >= B.book + 120, ...reject(g, B.book + 120) }, { t: 'book' }]
          : [{ t: 'book', join: true }, { t: 's', c: SUFFIX, ring: true, scale: grow(B.book + 156) }]}
        fa={g < B.book + 90 ? 'جمع معمولی بیشتر اسم‌ها' : g < B.book + 120 ? 'چند دانش‌آموز' : g < B.book + 156 ? 'یک کتاب' : 'چند کتاب'} y={990} size={124} />
            {g >= B.noA + 34 && g < B.trapStudents && <><Chip text="a" x={300 + easeOut(seg(g, B.noA + 34, B.noA + 68)) * 90 - easeOut(seg(g, B.noA + 84, B.noA + 120)) * 220} y={1265 - Math.sin(seg(g, B.noA + 34, B.noA + 120) * Math.PI) * 80} bg="#fff" border={CORAL} scale={pop(g, B.noA + 34)} opacity={fadeOut(B.noA + 108)} />
            <Chip text="an" x={660 - easeOut(seg(g, B.noA + 46, B.noA + 84)) * 90 + easeOut(seg(g, B.noA + 96, B.noA + 132)) * 220} y={1265 - Math.sin(seg(g, B.noA + 46, B.noA + 132) * Math.PI) * 80} bg="#fff" border={CORAL} scale={pop(g, B.noA + 46)} opacity={fadeOut(B.noA + 120)} /></>}
            {g >= B.trapStudents + 39 && <Card parts={g < B.trapStudents + 78 ? [{ t: 'a', c: AAN, strike: g >= B.trapStudents + 54, ...reject(g, B.trapStudents + 54) }, { t: 'students' }] : [{ t: 'students' }]} fa="بدون a" y={1265} size={72} w={720} ring={GREEN} scale={pop(g, B.trapStudents + 39)} />}
    </>}
    {stage(B.ex1, B.sum1) && <><Title text="تمرین" /><Mascot x={150} y={1280} frame={g} scale={.68} />
      {stage(B.ex1, B.exA) && <><Halo frame={g} y={575} color={YELLOW} />
        <Prop kind="computer" x={330} y={565} frame={g} scale={1.52} />
        {g >= B.ex1a + 8 && <Prop kind="computer" x={660} y={565 - (1 - easeOut(seg(g, B.ex1a + 8, B.ex1a + 32))) * 150} frame={g} scale={1.52 * (0.55 + easeBack(seg(g, B.ex1a + 8, B.ex1a + 32)) * 0.45)} />}
        {g < B.ex1a + 63 && <Chip text="a computer" x={660 - easeOut(seg(g, B.ex1a + 46, B.ex1a + 63)) * 180} y={830 - easeOut(seg(g, B.ex1a + 46, B.ex1a + 63)) * 90} bg="#fff" border={AAN} size={56} scale={pop(g, B.ex1 + 22)} opacity={g < B.ex1a + 46 ? 1 : fadeOut(B.ex1a + 56)} />}
        <Countdown frame={g} from={B.ex1a - 84} to={B.ex1a} />
        {g < B.ex1a
          ? <Card parts={[{ t: '', blank: true, blankW: 5.4 }]} fa="چند کامپیوتر؛ چی می‌شه؟" x={575} y={1100} w={760} h={230} size={104} scale={pop(g, B.ex1 + 63)} dy={Math.sin(seg(g, B.ex1a - 84, B.ex1a) * Math.PI) * -14} />
          : <Card parts={[{ t: 'computer', join: true, ...fly(g, B.ex1a, -220, -200) }, { t: 's', c: SUFFIX, ring: true, ...fly(g, B.ex1a + 30, 320, -340) }]} fa="s اومد و a رفت" x={575} y={1100} w={760} h={230} size={104} ring={GREEN} scale={pop(g, B.ex1a)} />}
      </>}
      {stage(B.exA, B.ex2) && <><Halo frame={g} y={585} color={SKY} /><Prop kind="pen" x={480 + Math.sin(seg(g, B.exA + 10, B.exA + 70) * Math.PI * 2) * 70} y={610} frame={g} scale={1.32} rotate={Math.sin(seg(g, B.exA + 10, B.exA + 70) * Math.PI * 2) * 7} />
        <Svg><path d="M250 760 C 380 700, 560 800, 720 735" fill="none" stroke={SKY} strokeWidth={11} strokeLinecap="round" strokeDasharray={560} strokeDashoffset={560 * (1 - easeOut(seg(g, B.exA + 10, B.exA + 70)))} opacity={.9} /></Svg><Wave x={760} y={500} frame={g} color={SKY} />
        <Countdown frame={g} from={B.exAa - 80} to={B.exAa} />
        {g < B.exAa
          ? <>
            <Card parts={[{ t: '', blank: true }, { t: 'pen', scale: emph(g, B.exA + 57) }]} x={575} y={1120} w={620} size={112} /></>
          : <Card parts={[{ t: 'a', c: AAN, ring: true, ...fly(g, B.exAa - 24, -320, -280) }, { t: 'pen' }]} fa="صدای اول: پ، واکه نیست" x={575} y={1080} w={620} size={112} ring={GREEN} scale={pop(g, B.exAa)} />}
      </>}
      {stage(B.ex2, B.sum1) && <><Halo frame={g} y={585} color="#FF8A00" /><Prop kind="orange" x={480} y={600} frame={g} scale={1.58} rotate={easeOut(seg(g, B.ex2 + 6, B.ex2 + 66)) * 36} /><Wave x={760} y={500} frame={g} color="#FF8A00" />
        <Countdown frame={g} from={B.ex2a - 81} to={B.ex2a} />
        {g < B.ex2a
          ? <>
            <Card parts={[{ t: '', blank: true }, { t: 'orange', scale: emph(g, B.ex2 + 49) }]} x={575} y={1120} w={670} size={112} /></>
          : <><MagnetAn frame={g} at={B.ex2a - 46} x={380} y={1080} /><Card parts={[{ t: 'an', c: AAN, ring: true, scale: emph(g, B.ex2a) }, { t: 'orange' }]} fa="صدای اول: اُ، واکه‌ست" x={575} y={1080} w={670} size={112} ring={GREEN} scale={pop(g, B.ex2a)} /></>}
      </>}
    </>}
    {stage(B.sum1, B.comment) && <><Title text="یادمون بمونه" />
      {[
        { at: B.sum1, parts: [{ t: 'an', c: AAN, ring: g >= B.sum1 + 103 && g < B.sum1 + 137, scale: soft(g, B.sum1 + 103) }, { t: 'apple' }, { t: '   ' }, { t: 'a', c: AAN, ring: g >= B.sum1 + 137, scale: soft(g, B.sum1 + 137) }, { t: 'book' }] as P[], fa: 'صدای اول: واکه an، نبود a' },
        { at: B.sum2, parts: [{ t: 'student', join: true }, { t: 's', c: SUFFIX, ring: g >= B.sum2 + 75, scale: emph(g, B.sum2 + 75) }, { t: '   ' }, { t: 'book', join: true }, { t: 's', c: SUFFIX, ring: g >= B.sum2 + 96, scale: emph(g, B.sum2 + 96) }] as P[], fa: 'بیشتر اسم‌ها s می‌گیره' },
        { at: B.sum3, parts: [{ t: 'students' }] as P[], fa: 'یعنی یک؛ قبل از جمع نمیان' },
      ].map((row, i, rows) => g >= row.at && (<React.Fragment key={i}>
        {i === 0 && <><Prop kind="apple" x={105} y={605} frame={g} scale={0.62 * (0.5 + easeBack(seg(g, row.at + 6, row.at + 28)) * 0.5)} />
          <Prop kind="closedbook" x={105} y={705} frame={g} scale={0.5 * (0.5 + easeBack(seg(g, row.at + 122, row.at + 144)) * 0.5)} /></>}
        {i === 1 && <PeopleRow frame={g} enters={[row.at + 75, row.at + 87, row.at + 99]} y={895} scale={0.58} xs={[45, 110, 175]} />}
        {i === 2 && <><Chip text="a" x={135 - easeOut(seg(g, row.at + 78, row.at + 112)) * 60} y={1190} bg="#fff" border={CORAL} scale={pop(g, row.at + 3)} opacity={fadeOut(row.at + 104)} />
          <Chip text="an" x={135 - easeOut(seg(g, row.at + 90, row.at + 124)) * 60} y={1310} bg="#fff" border={CORAL} scale={pop(g, row.at + 12)} opacity={fadeOut(row.at + 116)} /></>}
        <Card parts={row.parts} fa={row.fa} x={565} y={640 + i * 300} w={690} h={240} size={80}
          scale={pop(g, row.at + 8)} ring={g < (rows[i + 1]?.at ?? B.comment) ? GREEN : undefined}
          opacity={g < (rows[i + 1]?.at ?? B.comment) ? 1 : .94} /></React.Fragment>
      ))}
    </>}
    {stage(B.comment, B.close1) && <><Title text="نوبت توئه" />
      <Rain frame={g} /><Prop kind="umbrella" x={480} y={610} frame={g} scale={1.36 * (0.55 + easeBack(seg(g, B.comment, B.comment + 36)) * 0.45)} /><Wave x={760} y={500} frame={g} color={SUFFIX} />
      <Card parts={[{ t: '', blank: true }, { t: 'umbrella' }]} fa="یعنی یک چتر" x={575} y={1040} w={660} size={104} scale={pop(g, B.comment + 24)} />
      {g >= B.comment + 97 && <Chip text="صدای اول رو گوش کن" x={575} y={1212} bg="#DFF6FF" border={SKY} scale={pop(g, B.comment + 97)} />}
      {g >= B.comment + 97 && <><Chip text="a" x={700 - Math.sin(seg(g, B.comment + 97, B.comment + 177) * Math.PI) * 110} y={1368 - Math.sin(seg(g, B.comment + 97, B.comment + 177) * Math.PI) * 52} bg="#fff" border={AAN} scale={pop(g, B.comment + 97)} />
        <Chip text="an" x={470 + Math.sin(seg(g, B.comment + 106, B.comment + 186) * Math.PI) * 110} y={1368 - Math.sin(seg(g, B.comment + 106, B.comment + 186) * Math.PI) * 52} bg="#fff" border={AAN} scale={pop(g, B.comment + 106)} /></>}
      <Mascot x={150} y={1280} frame={g} scale={.68} />
    </>}
    {g >= B.close1 && <><Title text="دفعه بعد" />
      <Prop kind="box" x={285} y={540} frame={g} scale={0.85 * (0.5 + easeBack(seg(g, B.close1 + 6, B.close1 + 34)) * 0.5)} rotate={Math.sin(g * .2) * 4} />
      <Prop kind="city" x={500} y={540 + (1 - easeOut(seg(g, B.close1 + 24, B.close1 + 70))) * 130} frame={g} scale={0.72} />
      <Prop kind="apple" x={660} y={540} frame={g} scale={0.66} />
      {g >= B.close1 + 52 && <Prop kind="apple" x={770} y={560 - (1 - easeOut(seg(g, B.close1 + 52, B.close1 + 80))) * 120} frame={g} scale={0.55 * (0.5 + easeBack(seg(g, B.close1 + 52, B.close1 + 80)) * 0.5)} />}
      {g >= B.close1 + 68 && <Prop kind="apple" x={585} y={575 - (1 - easeOut(seg(g, B.close1 + 68, B.close1 + 96))) * 120} frame={g} scale={0.5 * (0.5 + easeBack(seg(g, B.close1 + 68, B.close1 + 96)) * 0.5)} />}<Card parts={[{ t: '?', c: QUESTION, scale: emph(g, B.close1 + 18) }, { t: '?', c: QUESTION, scale: emph(g, B.close1 + 36) }, { t: '?', c: QUESTION, scale: emph(g, B.close1 + 54) }]}
        fa="بعضی جمع‌ها s معمولی نمی‌گیرن" y={770} size={104} w={700} scale={pop(g, B.close1 + 18)} />
      {g >= B.close2 && <div style={{ position: 'absolute', left: 585, top: 1050, transform: 'translate(-50%,-50%)', display: 'flex', gap: 26, zIndex: 30, direction: 'ltr' }}>
        {['@Prospect.pro', '@Pixlod'].map((n, i) => (
          <div key={n} dir="ltr" style={{ background: '#fff', color: INK, border: `8px solid ${INK}`, borderRadius: 999, padding: '12px 26px', fontFamily: EN, fontSize: 46, fontWeight: 700, boxShadow: '9px 9px 0 rgba(16,35,63,.5)', transform: `scale(${pop(g, B.close2 + 14 + i * 12)})` }}>{n}</div>))}
      </div>}
      <Mascot x={122} y={1125} frame={g} scale={0.58} />
      {g >= B.close3 && <Chip text="می‌بینمت!" y={1285} bg={PINK} scale={pop(g, B.close3 + 6)} />}
    </>}
    <VowelBar frame={g} />
    <Transition frame={g} />
  </AbsoluteFill>;
};
