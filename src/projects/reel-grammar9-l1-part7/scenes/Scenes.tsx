import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { BRIGHT_PALETTE, MascotCharacter, rangeMap } from '../../../engine';
import { G9P7_BEATS as B } from '../storyboard';
const { ink: INK, yellow: YELLOW, pink: PINK } = BRIGHT_PALETTE;
/* رنگ نقش‌ها ثابت: There/فاعل آبی، فعل to be قرمز، اسم کهربایی تیره،
   a/an/one/some/many فیروزه‌ای، not بنفش، جای خالی صورتی، ضربدر فقط روی
   توکن غلط، تأیید سبز. همهٔ زمان‌ها نسبت به beat هستند تا با تغییر جزئی
   صدا/استوری‌بورد نشکنند. ناحیهٔ امن: کل پیش‌زمینه ۲۸px راست و ۲۴px پایین
   جابه‌جا شده تا فضای خالی راست استفاده شود؛ لبهٔ راست کارت ~۸۸۸ (چپ ریل
   اکشن) و پایین محتوا بالای زیرنویس است که از ~۱۵۱۸ شروع می‌شود. */
const SUBJECT = '#1565C0'; const TOBE = '#E53935'; const NOUN = '#6D4C00';
const AAN = '#007F73'; const SUFFIX = '#E64A19'; const QUESTION = '#D81B60';
const SKY = '#00A8FF'; const CORAL = '#FF4D3D'; const GREEN = '#00A651'; const NOT = '#7B1FA2';
const FONT = "'Vazirmatn', system-ui, sans-serif";
const EN = "'Andika', 'Vazirmatn', sans-serif";
const CX = 448; // مرکز امن محتوا؛ با جابه‌جایی ۱۲px، لبهٔ راست کارت ۸۶۰ و سایه‌اش ۸۷۴ است
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const seg = (g: number, a: number, b: number) => clamp01(rangeMap(g, a, b, 0, 1));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t: number) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeOutBack = (t: number) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
/* ورود حرفه‌ای قسمت ۶: شروع کوچک و پایین، ردشدن خفیف از اندازهٔ نهایی، نشستن نرم */
const pop = (g: number, at: number) => 0.94 + ease(seg(g, at, at + 11)) * 0.08 - easeInOut(seg(g, at + 11, at + 24)) * 0.02;
/* تأکید لحظهٔ فرود توکن درست؛ چسبیده و مات، فقط مقیاس که آرام می‌نشیند */
const emph = (g: number, at: number) => g < at ? 1 : 1 + (1 - ease(seg(g, at, at + 16))) * 0.15;
/* فرود واقعی: از بالا می‌آید، نزدیک مقصد تند و در پایان با نشستن کوچک تمام می‌شود */
const bounce = (t: number) => t >= 1 ? 1 : ease(t) + Math.sin(t * Math.PI) * 0.035 * (1 - t);
const enterRise = (g: number, at: number, px = 54) => (1 - ease(seg(g, at, at + 16))) * px;
const enterScale = (g: number, at: number) => 0.96 + 0.04 * easeOutBack(seg(g, at, at + 18));
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>{children}</svg>);
const Mascot: React.FC<{ x: number; y: number; frame: number; scale?: number; emotion?: string; pose?: string }> = ({ x, y, frame, scale = .58, emotion = 'happy', pose = 'point' }) => (
  <Svg><ellipse cx={x} cy={y + 6} rx={100 * scale} ry={16} fill="#123" opacity={.25} />
    <MascotCharacter x={x} y={y + Math.sin(frame * .16) * 6} scale={scale} frame={frame + 40} emotion={emotion as never} pose={pose as never} look="center" hoodieColor={'#243B6B'} /></Svg>);

type P = { t: string; c?: string; join?: boolean; ring?: boolean; strike?: boolean; scale?: number; blank?: boolean; badge?: '×' | '✓'; dim?: boolean; dy?: number; rot?: number; op?: number };
/* اندازهٔ انگلیسی از پهنای واقعی Andika Bold برآورد می‌شود (~۰٫۵۰em هر حرف)
   تا جملهٔ انگلیسی همیشه از ترجمهٔ فارسی (سقف ۵۰) بزرگ‌تر بماند؛ جمله‌های
   بلند به دو خط شکسته می‌شوند و عبارت مکان خط سومِ کوچک‌تر است. */
const Row: React.FC<{ parts: P[]; size?: number; maxW?: number }> = ({ parts, size = 96, maxW = 736 }) => {
  const units = parts.reduce((n, p) => n + (p.blank ? 1.9 : p.t.length * 0.55) + (p.ring ? 0.16 : 0) + (p.join ? 0 : 0.30), 0);
  const fit = Math.min(size, Math.floor((maxW - 16) / Math.max(1, units)));
  return (
  <div dir="ltr" style={{ fontFamily: EN, fontSize: fit, fontWeight: 700, lineHeight: 1.18, whiteSpace: 'nowrap', maxWidth: maxW }}>
    {parts.map((p, i) => p.blank ? (
      <span key={i} style={{ display: 'inline-block', width: '1.9em', height: '.15em', verticalAlign: 'baseline', background: QUESTION, borderRadius: 999, marginRight: i < parts.length - 1 && !p.join ? '.30em' : 0, opacity: p.op ?? 1 }} />
    ) : (
      <span key={i} style={{ position: 'relative', color: p.c ?? NOUN, display: 'inline-block', opacity: (p.dim ? .32 : 1) * (p.op ?? 1), transform: `translateY(${p.dy ?? 0}px) rotate(${p.rot ?? 0}deg) scale(${p.scale ?? 1})`, transformOrigin: 'center', marginRight: i < parts.length - 1 && !p.join ? '.30em' : 0, background: p.ring ? '#FFE082' : 'transparent', borderRadius: p.ring ? 16 : 0, padding: p.ring ? '0 .07em' : 0, boxShadow: p.ring ? `inset 0 -.14em 0 ${SUFFIX}` : 'none', textDecoration: p.strike ? 'line-through' : undefined, textDecorationColor: CORAL, textDecorationThickness: 11 }}>{p.t}
        {p.badge && <span style={{ position: 'absolute', left: '50%', top: '-1.42em', transform: 'translateX(-50%)', width: '1.35em', height: '1.35em', borderRadius: '50%', background: p.badge === '×' ? CORAL : GREEN, color: '#fff', fontSize: '.62em', fontWeight: 900, lineHeight: '1.28em', textAlign: 'center', border: `4px solid ${INK}`, zIndex: 5 }}>{p.badge}</span>}
      </span>
    ))}
  </div>); };

const cardStyle = (ring?: string): React.CSSProperties => ({
  background: ring === GREEN ? '#E8F9EE' : '#FFF9EC', border: `10px solid ${ring ?? INK}`, borderRadius: 48,
  boxShadow: ring ? `0 0 0 8px ${ring},14px 14px 0 rgba(16,35,63,.5)` : '14px 14px 0 rgba(16,35,63,.5)',
  boxSizing: 'border-box', textAlign: 'center', zIndex: 20,
});
const Card: React.FC<{ lines: P[][]; fa?: string; faSize?: number; y?: number; x?: number; size?: number; subSize?: number; scale?: number; ring?: string; w?: number; h?: number; opacity?: number; label?: string; faHidden?: boolean; enterAt?: number; enterDx?: number }> =
  ({ lines, fa, faSize = 50, y = 1040, x = CX, size = 96, subSize = 62, scale = 1, ring, w = 800, h, opacity = 1, label, faHidden, enterAt, enterDx = 0 }) => {
    const frame = useCurrentFrame();
    const en = enterAt === undefined ? 1 : seg(frame, enterAt, enterAt + 10);
    return (
    <div style={{ position: 'absolute', left: x + (enterAt === undefined ? 0 : enterDx * (1 - ease(seg(frame, enterAt, enterAt + 16)))), top: y + (enterAt === undefined ? 0 : enterRise(frame, enterAt)), width: w, height: h, opacity: opacity * en, transform: `translate(-50%,-50%) scale(${scale * (enterAt === undefined ? 1 : enterScale(frame, enterAt))})`, ...cardStyle(ring), padding: '20px 18px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      {label && <div style={{ position: 'absolute', left: -8, top: -26, width: 58, height: 58, borderRadius: '50%', background: INK, color: YELLOW, fontFamily: EN, fontSize: 38, fontWeight: 900, lineHeight: '56px', zIndex: 6 }}>{label}</div>}
      {lines.map((ln, i) => <Row key={i} parts={ln} size={i === lines.length - 1 && lines.length > 2 ? subSize : size} maxW={w - 64} />)}
      {fa && <div style={{ fontFamily: FONT, fontSize: Math.min(faSize, Math.floor((w - 72) / Math.max(1, Math.max(...fa.split('\n').map(l => l.length)) * 0.48))), fontWeight: 800, color: INK, opacity: faHidden ? 0 : 1, direction: 'rtl', marginTop: 6, whiteSpace: 'pre-line', lineHeight: 1.3, textAlign: 'center' }}>{fa}</div>}
    </div>); };
/* صحنهٔ توکنی برای تبدیل‌های واقعی (افتادن i، لغزش 's، فرود not، جابه‌جایی
   قوسی is/are با There): توکن‌ها داخل همان کارت حرکت می‌کنند، کارت عوض نمی‌شود. */
const Stage: React.FC<{ y?: number; h?: number; ring?: string; bare?: boolean; enterAt?: number; children: React.ReactNode }> = ({ y = 1040, h = 360, ring, bare, enterAt, children }) => {
  const frame = useCurrentFrame();
  return (
  <div style={{ position: 'absolute', left: CX, top: y + (enterAt === undefined ? 0 : enterRise(frame, enterAt)), width: 800, height: h, opacity: enterAt === undefined ? 1 : seg(frame, enterAt, enterAt + 10), transform: `translate(-50%,-50%) scale(${enterAt === undefined ? 1 : enterScale(frame, enterAt)})`, ...(bare ? { background: 'transparent', border: 'none', boxShadow: 'none', boxSizing: 'border-box' as const, zIndex: 24 } : cardStyle(ring)), overflow: 'visible', pointerEvents: 'none' }}>{children}</div>); };
const Tok: React.FC<{ x: number; y: number; t: string; c: string; size?: number; op?: number; scale?: number; rot?: number; badge?: '×' | '✓'; pill?: boolean; badgeLeft?: boolean }> =
  ({ x, y, t, c, size = 92, op = 1, scale = 1, rot = 0, badge, pill, badgeLeft }) => (
    <div dir="ltr" style={{ position: 'absolute', left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)`, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${scale})`, fontFamily: EN, fontSize: size, fontWeight: 700, lineHeight: 1.1, color: pill ? '#fff' : c, background: pill ? NOT : 'transparent', border: pill ? `7px solid ${INK}` : 'none', borderRadius: pill ? 26 : 0, padding: pill ? '2px 26px 8px' : 0, opacity: op, whiteSpace: 'nowrap', zIndex: 4 }}>{t}
      {badge && <span style={{ position: 'absolute', left: badgeLeft ? -72 : '50%', top: badgeLeft ? '50%' : -66, transform: badgeLeft ? 'translateY(-50%)' : 'translateX(-50%)', width: 78, height: 78, borderRadius: '50%', background: badge === '×' ? CORAL : GREEN, color: '#fff', fontSize: 58, fontWeight: 900, lineHeight: '74px', textAlign: 'center', border: `5px solid ${INK}` }}>{badge}</span>}
    </div>);
const StageLine: React.FC<{ y: number; parts: P[]; size?: number; x?: number }> = ({ y, parts, size = 88, x = 0 }) => (
  <div style={{ position: 'absolute', left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)`, transform: 'translate(-50%,-50%)', zIndex: 3 }}><Row parts={parts} size={size} /></div>);
/* جای خالی داخل همان کارت: وقتی توکن درست فرود می‌آید، خط جمع می‌شود */
const BlankDash: React.FC<{ x: number; y: number; shrink?: number; op?: number; w?: number }> = ({ x, y, shrink = 0, op = 1, w = 150 }) => (
  <div style={{ position: 'absolute', left: `calc(50% + ${x}px)`, top: `calc(50% + ${y + 34}px)`, transform: 'translate(-50%,-50%)', width: w * (1 - shrink), height: 15, borderRadius: 999, background: QUESTION, opacity: op * (1 - shrink), zIndex: 2 }} />);
/* ترجمه داخل همان کارت با لغزش بالا می‌آید، کارت عوض نمی‌شود */
const FaLine: React.FC<{ g: number; at: number; text: string; y?: number }> = ({ g, at, text, y = 152 }) => (
  <div style={{ position: 'absolute', left: '50%', top: `calc(50% + ${y + (1 - ease(seg(g, at, at + 16))) * 18}px)`, transform: 'translate(-50%,-50%)', fontFamily: FONT, fontSize: Math.min(50, Math.floor(700 / Math.max(1, text.length * 0.48))), fontWeight: 800, color: INK, direction: 'rtl', whiteSpace: 'nowrap', opacity: seg(g, at, at + 12), zIndex: 3 }}>{text}</div>);
/* عبارت مکان روی گفتار جمله داخل همان کارت می‌لغزد */
const PlaceIn: React.FC<{ g: number; at: number; text: string }> = ({ g, at, text }) => (
  <div style={{ position: 'absolute', left: `calc(50% + ${(1 - ease(seg(g, at, at + 18))) * 90}px)`, top: 'calc(50% + 88px)', transform: 'translate(-50%,-50%)', opacity: seg(g, at, at + 12), zIndex: 3 }}><Row parts={place(text)} size={62} /></div>);

const Chip: React.FC<{ text: string; y?: number; x?: number; bg?: string; size?: number; scale?: number; opacity?: number; enterAt?: number }> =
  ({ text, y = 1335, x = CX, bg = YELLOW, size = 50, scale = 1, opacity = 1, enterAt }) => {
    const frame = useCurrentFrame();
    const en = enterAt === undefined ? 1 : seg(frame, enterAt, enterAt + 9);
    return (
    <div style={{ position: 'absolute', left: x, top: y + (enterAt === undefined ? 0 : enterRise(frame, enterAt, 36)), transform: `translate(-50%,-50%) scale(${scale * (enterAt === undefined ? 1 : 0.9 + 0.1 * easeOutBack(seg(frame, enterAt, enterAt + 16)))})`, background: bg, color: INK, border: `6px solid ${INK}`, borderRadius: text.includes('\n') ? 34 : 999, padding: '4px 24px 9px', fontFamily: FONT, fontSize: Math.min(size, Math.floor(640 / Math.max(1, Math.max(...text.split('\n').map(l => l.length)) * 0.50))), fontWeight: 900, direction: /[\u0600-\u06FF]/.test(text) ? 'rtl' : 'ltr', whiteSpace: 'pre-line', lineHeight: 1.3, textAlign: 'center', boxSizing: 'border-box', width: 'max-content', maxWidth: 760, boxShadow: '10px 10px 0 rgba(16,35,63,.4)', zIndex: 35, opacity: opacity * en }}>{text}</div>); };
const Title: React.FC<{ text: string; from?: number }> = ({ text, from = 0 }) => {
  const frame = useCurrentFrame();
  return (
  <div style={{ position: 'absolute', top: 288 - (1 - ease(seg(frame, from, from + 16))) * 52, right: 228, opacity: seg(frame, from, from + 10), width: 'max-content', maxWidth: 760, boxSizing: 'border-box', transform: `rotate(${-4 + 2 * easeOutBack(seg(frame, from, from + 18))}deg) scale(${0.92 + 0.08 * easeOutBack(seg(frame, from, from + 18))})`, direction: 'rtl', fontFamily: FONT, fontSize: Math.min(68, Math.floor(560 / Math.max(1, text.length * 0.54))), lineHeight: 1.22, fontWeight: 900, color: INK, background: '#fff', border: `7px solid ${INK}`, borderRadius: 30, padding: '4px 34px 10px', boxShadow: `10px 10px 0 ${CORAL}`, whiteSpace: 'nowrap', zIndex: 30 }}>{text}</div>); };
/* نشان شمارش روی هر نفر/شیء هنگام ورود: تصمیم is/are از روی شمارش دیده می‌شود */
const Badge: React.FC<{ x: number; y: number; n: string; at: number; frame: number; dashed?: boolean; fadeAt?: number; size?: number }> = ({ x, y, n, at, frame, dashed, fadeAt, size = 58 }) => {
  if (frame < at) return null;
  const op = seg(frame, at, at + 8) * (fadeAt ? 1 - seg(frame, fadeAt, fadeAt + 6) : 1);
  const ringP = seg(frame, at + 6, at + 26);
  return <>{ringP > 0 && ringP < 1 && <div style={{ position: 'absolute', left: x, top: y, width: size, height: size, borderRadius: '50%', border: `6px solid ${YELLOW}`, transform: `translate(-50%,-50%) scale(${1 + ringP * 0.85})`, opacity: (1 - ringP) * 0.75, zIndex: 25 }} />}<div style={{ position: 'absolute', left: x, top: y + Math.sin(frame * .18 + x) * 4, transform: `translate(-50%,-50%) scale(${pop(frame, at)})`, width: size, height: size, borderRadius: '50%', background: dashed ? '#fff' : YELLOW, color: INK, border: `6px ${dashed ? 'dashed' : 'solid'} ${INK}`, fontFamily: EN, fontSize: size * .62, fontWeight: 900, lineHeight: `${size - 6}px`, textAlign: 'center', zIndex: 26, opacity: op }}>{n}</div></>;
};
/* پرتو اسکن تصمیم: روی نشانه (نفرها/کتاب‌ها/عدد) می‌لغزد و ذره‌بین همراهش است */
const ScanBeam: React.FC<{ frame: number; from: number; dur?: number; y?: number; x0?: number; x1?: number }> = ({ frame, from, dur = 64, y = 650, x0 = 150, x1 = 770 }) => {
  if (frame < from || frame > from + dur + 16) return null;
  const t = easeInOut(seg(frame, from, from + dur)); const x = x0 + (x1 - x0) * t;
  const op = seg(frame, from, from + 8) * (1 - seg(frame, from + dur + 4, from + dur + 16));
  return <Svg><g opacity={op * .9}>
    <rect x={x - 5} y={y - 118} width={10} height={236} rx={5} fill={YELLOW} opacity={.55} />
    <circle cx={x} cy={y} r={40} fill="none" stroke={INK} strokeWidth={8} />
    <circle cx={x} cy={y} r={40} fill="none" stroke={YELLOW} strokeWidth={3} strokeDasharray="10 12" />
    <path d={`M${x + 29} ${y + 29} l26 26`} stroke={INK} strokeWidth={15} strokeLinecap="round" />
  </g></Svg>;
};
/* موج صدا قبل از انتخاب a/an: اول صدای اول شنیده/دیده می‌شود، بعد گزینه انتخاب می‌شود */
const SoundWave: React.FC<{ frame: number; from: number; until?: number; x?: number; y?: number }> = ({ frame, from, until, x = CX, y = 740 }) => frame < from || (until !== undefined && frame >= until) ? null : (
  <Svg>{[0, 1, 2, 3, 4, 5, 6].map(i => { const env = seg(frame, from, from + 14); const h = (22 + Math.abs(Math.sin(frame * .24 + i * .9)) * 52) * (0.35 + 0.65 * env); return <rect key={i} x={x - 126 + i * 38} y={y - h / 2} width={22} height={h} rx={11} fill={AAN} stroke={INK} strokeWidth={4} opacity={seg(frame, from + i * 3, from + i * 3 + 10) * (until === undefined ? 1 : 1 - seg(frame, until - 12, until))} />; })}</Svg>);
/* گزینه‌های a/an یا is/are: هر دو از اول دیده می‌شوند؛ غلط کم‌رنگ و ضربدر، درست سبز و بزرگ */
const Options: React.FC<{ frame: number; opts: [string, string]; chooseAt: number; correct: number; y?: number; flyTo?: { x: number; y: number }; color?: string; enterAt?: number }> =
  ({ frame, opts, chooseAt, correct, y = 1285, flyTo, color = TOBE, enterAt: enterBase }) => (<>
    {opts.map((o, i) => {
      const chosen = frame >= chooseAt && i === correct; const wrong = frame >= chooseAt && i !== correct;
      const fly = chosen && flyTo ? easeInOut(seg(frame, chooseAt, chooseAt + 24)) : 0;
      const enterAt = (enterBase ?? chooseAt - 120) + i * 10;
      const shake = wrong ? Math.sin((frame - chooseAt) * 1.5) * 7 * (1 - seg(frame, chooseAt, chooseAt + 22)) : 0;
      const x = (i === 0 ? 320 : 600) + shake + (flyTo ? (flyTo.x - (i === 0 ? 320 : 600)) * fly : 0);
      const yy = y + enterRise(frame, enterAt, 44) + (flyTo ? (flyTo.y - y) * fly - Math.sin(fly * Math.PI) * 115 : 0);
      const sc = (0.9 + 0.1 * easeOutBack(seg(frame, enterAt, enterAt + 16))) * (chosen ? emph(frame, chooseAt) * 1.04 * (flyTo ? 1 - fly * 0.72 : 1) : wrong ? 1 - seg(frame, chooseAt, chooseAt + 18) * 0.08 : 1);
      return <div key={o} dir="ltr" style={{ position: 'absolute', left: x, top: yy, transform: `translate(-50%,-50%) scale(${sc})`, minWidth: 240, boxSizing: 'border-box', textAlign: 'center', fontFamily: EN, fontSize: 64, fontWeight: 700, lineHeight: 1.15, padding: '4px 20px 10px', borderRadius: 30, border: `8px solid ${INK}`, background: chosen ? GREEN : '#fff', color: chosen ? '#fff' : color, opacity: seg(frame, enterAt, enterAt + 9) * (wrong ? .38 : chosen && flyTo ? 1 - seg(frame, chooseAt + 6, chooseAt + 16) : 1), boxShadow: chosen ? `0 0 0 8px ${GREEN},10px 10px 0 rgba(16,35,63,.4)` : '10px 10px 0 rgba(16,35,63,.4)', zIndex: 36 }}>{o}
        {wrong && <span style={{ position: 'absolute', right: -18, top: -30, width: 54, height: 54, borderRadius: '50%', background: CORAL, color: '#fff', fontSize: 40, fontWeight: 900, lineHeight: '50px', border: `5px solid ${INK}` }}>×</span>}
      </div>;
    })}</>);
const Person: React.FC<{ x: number; y: number; scale?: number; skin: string; hair: string; shirt: string; longHair?: boolean; small?: boolean }> =
  ({ x, y, scale = 1, skin, hair, shirt, longHair, small }) => {
    const r = small ? 42 : 52;
    return <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {longHair && <path d={`M${-r * 1.08} ${r * .28} Q${-r * 1.22} ${r * 2.15} ${-r * .62} ${r * 2.42} L${r * .62} ${r * 2.42} Q${r * 1.22} ${r * 2.15} ${r * 1.08} ${r * .28} Q${r * .92} ${-r * 1.08} 0 ${-r * 1.12} Q${-r * .92} ${-r * 1.08} ${-r * 1.08} ${r * .28}Z`} fill={hair} stroke={INK} strokeWidth={5} />}
      <path d={`M${-r * .42} ${r * 2.45} L${-r * .5} ${r * 3.55} M${r * .42} ${r * 2.45} L${r * .5} ${r * 3.55}`} stroke="#243B6B" strokeWidth={24} strokeLinecap="round" />
      <ellipse cx={-r * .58} cy={r * 3.68} rx={30} ry={13} fill={INK} /><ellipse cx={r * .58} cy={r * 3.68} rx={30} ry={13} fill={INK} />
      <path d={longHair ? `M${-r * 1.02} ${r * 2.78} L${-r * .78} ${r * .92} Q0 ${r * .58} ${r * .78} ${r * .92} L${r * 1.02} ${r * 2.78} Q0 ${r * 3.02} ${-r * 1.02} ${r * 2.78}Z` : `M${-r * .95} ${r * 2.55} L${-r * .72} ${r * .95} Q0 ${r * .62} ${r * .72} ${r * .95} L${r * .95} ${r * 2.55} Q0 ${r * 2.82} ${-r * .95} ${r * 2.55}Z`} fill={shirt} stroke={INK} strokeWidth={6} />
      {longHair && <path d={`M${-r * .62} ${r * 2.72} Q0 ${r * 2.92} ${r * .62} ${r * 2.72}`} fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={.75} />}
      <path d={`M${-r * .82} ${r * 1.25} Q${-r * 1.35} ${r * 1.9} ${-r * 1.08} ${r * 2.45} M${r * .82} ${r * 1.25} Q${r * 1.35} ${r * 1.9} ${r * 1.08} ${r * 2.45}`} fill="none" stroke={shirt} strokeWidth={27} strokeLinecap="round" />
      {<path d={`M${-r * 1.16} ${r * 2.28} l${r * .16} ${r * .17} M${r * 1.16} ${r * 2.28} l${-r * .16} ${r * .17}`} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" />}
      {longHair && <><path d={`M${-r*.34} ${r*.78} Q0 ${r*1.06} ${r*.34} ${r*.78}`} fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={.8}/><path d={`M${-r*.98} ${r*2.58} Q0 ${r*2.84} ${r*.98} ${r*2.58}`} fill="none" stroke={INK} strokeWidth={5} opacity={.35}/></>}
      <rect x={-15} y={r * .72} width={30} height={34} rx={10} fill={skin} stroke={INK} strokeWidth={5} />
      <circle cx={-r} cy={r*.12} r={r*.2} fill={skin} stroke={INK} strokeWidth={5} /><circle cx={r} cy={r*.12} r={r*.2} fill={skin} stroke={INK} strokeWidth={5} /><circle r={r} fill={skin} stroke={INK} strokeWidth={7} />
      <path d={longHair ? `M${-r} ${r * .05} A${r} ${r} 0 0 1 ${r} ${r * .05} Q${r * .55} ${-r * .48} 0 ${-r * .42} Q${-r * .55} ${-r * .48} ${-r} ${r * .05}Z` : `M${-r} ${-r * .12} A${r} ${r} 0 0 1 ${r} ${-r * .12} Q0 ${-r * .82} ${-r} ${-r * .12}Z`} fill={hair} />
      <path d={`M${-r*.48} ${-r*.18} q${r*.16} ${-r*.1} ${r*.32} 0M${r*.16} ${-r*.18} q${r*.16} ${-r*.1} ${r*.32} 0`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" /><circle cx={-r * .32} cy={r * .08} r={6} fill={INK} /><circle cx={r * .32} cy={r * .08} r={6} fill={INK} /><path d={`M0 ${r*.12} q${r*.1} ${r*.14} 0 ${r*.24}`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" /><circle cx={-r*.58} cy={r*.36} r={r*.14} fill="#FF9E9E" opacity={.55} /><circle cx={r*.58} cy={r*.36} r={r*.14} fill="#FF9E9E" opacity={.55} />
      <path d={`M${-r * .3} ${r * .42} q${r * .3} ${r * .28} ${r * .6} 0`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      {[-1,1].map(s=><g key={s}><circle cx={s*r*1.08} cy={r*2.45} r={r*.24} fill={skin} stroke={INK} strokeWidth={4}/>{[-.14,-.05,.05,.14].map((o,i)=><path key={i} d={`M${s*r*1.08+o*r} ${r*2.58} v${r*.22}`} stroke={INK} strokeWidth={3.5} strokeLinecap="round"/>) }<path d={`M${s*r*.9} ${r*2.42} q${-s*r*.16} ${r*.08} ${-s*r*.2} ${r*.22}`} stroke={INK} strokeWidth={3.5} fill="none" strokeLinecap="round"/></g>)}
      <path d={`M${-r*.78} ${r*3.62}h${r*.4}M${r*.38} ${r*3.62}h${r*.4}`} stroke="#fff" strokeWidth={5} strokeLinecap="round"/>
    </g>;
  };
/* نفرها در جای ثابت خودشان وارد می‌شوند (گروه جابه‌جا نمی‌شود) و نشان شمارش
   روی سر هر نفر می‌نشیند؛ fadeAt برای کم‌شدن گروه در مرحلهٔ some است. */
type Item = { at: number; x: number; fadeAt?: number };
const PeopleRow: React.FC<{ frame: number; items: Item[]; y?: number; badges?: boolean; scale?: number; badgeFadeAt?: number; noGround?: boolean; opacity?: number }> = ({ frame, items, y = 585, badges = true, scale, badgeFadeAt, noGround, opacity = 1 }) => {
  const sc = scale ?? (items.length >= 5 ? .94 : items.length === 4 ? 1.04 : 1.16);
  const skins = ['#FFD9B3', '#C68B59', '#FFD9B3', '#8D5524', '#C68B59']; const shirts = [SKY, PINK, YELLOW, GREEN, '#FF8A00'];
  const groundY = y + 52 * 3.8 * sc;
  return <><Svg>{noGround ? <ellipse cx={CX} cy={groundY + 10} rx={330} ry={22} fill="#000" opacity={.14} /> : <><ellipse cx={CX} cy={groundY + 14} rx={350} ry={28} fill="#000" opacity={.16} /><path d={`M100 ${groundY}h700`} stroke={INK} strokeWidth={8} strokeLinecap="round" opacity={.55} /></>}
    {items.map((it, i) => frame >= it.at && (
      <g key={i} opacity={opacity * seg(frame, it.at, it.at + 10) * (it.fadeAt ? 1 - seg(frame, it.fadeAt, it.fadeAt + 7) : 1)}
        transform={`translate(0 ${(1 - ease(seg(frame, it.at, it.at + 18))) * 46 - Math.sin(seg(frame, it.at, it.at + 18) * Math.PI) * 10})`}>
        <Person x={it.x} y={y + (1 - seg(frame, it.at, it.at + 14)) * 30 + Math.sin(frame * .17 + i * 1.35) * 5} scale={sc * (0.8 + 0.2 * easeOutBack(seg(frame, it.at, it.at + 16)))}
          skin={skins[i % 5]} hair="#222" shirt={shirts[i % 5]} longHair={i % 2 === 1} />
      </g>))}
  </Svg>
  {badges && items.map((it, i) => <Badge key={i} x={it.x + 62 * sc} y={y - 72 * sc} n={String(i + 1)} at={it.at + 12} frame={frame} fadeAt={badgeFadeAt ?? (it.fadeAt ? it.fadeAt + 2 : undefined)} />)}</>;
};
const Prop: React.FC<{ kind: string; x: number; y: number; frame: number; scale?: number; still?: boolean; ghost?: boolean }> = ({ kind, x, y, frame, scale = 1, still, ghost }) => {
  const bob = still ? 0 : Math.sin(frame * .13 + x) * 2;
  const shadow: Record<string, [number, number]> = { computer: [118, 150], eraser: [150, 122], apple: [92, 108], book: [88, 84], class: [150, 50], city: [150, 122], table: [240, 100], camera: [0, 0] };
  const [srx, sby] = shadow[kind] ?? [0, 0];
  return <Svg><g transform={`translate(${x} ${y}) scale(${scale})`} opacity={ghost ? .58 : 1}>
    {srx > 0 && <ellipse cx={0} cy={sby} rx={srx} ry={14} fill="#123" opacity={.18} />}
    <g transform={`translate(0 ${bob}) rotate(${still ? 0 : Math.sin(frame * .07 + x) * 1.1})`}>
    {kind === 'computer' && <><rect x={-112} y={-92} width={224} height={150} rx={16} fill={ghost ? 'none' : INK} stroke={ghost ? '#fff' : 'none'} strokeWidth={ghost ? 7 : 0} strokeDasharray={ghost ? '16 12' : undefined} /><rect x={-96} y={-76} width={192} height={118} rx={8} fill={ghost ? 'none' : '#DFF6FF'} stroke={ghost ? '#fff' : 'none'} strokeWidth={5} strokeDasharray={ghost ? '12 10' : undefined} />{!ghost && <><path d="M-72-48h84M-72-18h128M-72 12h60" stroke={SKY} strokeWidth={11} strokeLinecap="round" /><circle cx={66} cy={-48} r={13} fill={YELLOW} stroke={INK} strokeWidth={5} /></>}<path d="M0 58v34M-58 104h116" stroke={ghost ? '#fff' : INK} strokeWidth={13} strokeLinecap="round" strokeDasharray={ghost ? '14 10' : undefined} /><rect x={-118} y={112} width={236} height={34} rx={12} fill={ghost ? 'none' : '#FFFFFF'} stroke={ghost ? '#fff' : INK} strokeWidth={7} strokeDasharray={ghost ? '14 10' : undefined} />{!ghost && [-84, -42, 0, 42, 84].map(xx => <rect key={xx} x={xx - 15} y={121} width={30} height={15} rx={5} fill="#B9D9EA" />)}</>}
    {kind === 'apple' && <><path d="M0-45 C-70-95-125-20-95 55 C-70 115-20 105 0 82 C20 105 70 115 95 55 C125-20 70-95 0-45Z" fill={CORAL} stroke={INK} strokeWidth={8} /><path d="M0-48 Q8-92 42-105" fill="none" stroke="#6B3410" strokeWidth={11} strokeLinecap="round" /><ellipse cx={52} cy={-82} rx={42} ry={20} fill={GREEN} stroke={INK} strokeWidth={6} transform="rotate(-24 52 -82)" /><ellipse cx={-42} cy={-6} rx={16} ry={34} fill="#fff" opacity={.35} transform="rotate(18 -42 -6)" /></>}
    {/* پاک‌کن: بدنهٔ پهنِ دو سر گرد + غلاف وسط؛ هیچ نوک تیزی ندارد تا مداد دیده نشود */}
    {kind === 'eraser' && <g transform="rotate(-8)"><rect x={-158} y={-64} width={316} height={128} rx={42} fill="#FF8FAB" stroke={INK} strokeWidth={9} /><path d="M-158-22a42 42 0 0 1 42-42h34v128h-34a42 42 0 0 1-42-42Z" fill="#FFFFFF" opacity={.85} /><rect x={-58} y={-64} width={150} height={128} fill="#007F73" stroke={INK} strokeWidth={8} /><rect x={-58} y={-64} width={150} height={30} fill="#00A651" /><text x={17} y={26} textAnchor="middle" fontFamily={EN} fontSize={40} fontWeight={700} fill="#fff" letterSpacing={3}>ERASER</text><path d="M104-38h30M104 0h38M104 38h30" stroke="#E56B8C" strokeWidth={10} strokeLinecap="round" /><circle cx={-140} cy={96} r={10} fill="#FF8FAB" stroke={INK} strokeWidth={4} /><circle cx={-96} cy={112} r={7} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><circle cx={-52} cy={98} r={6} fill="#FF8FAB" stroke={INK} strokeWidth={4} /></g>}
    {kind === 'book' && <><path d="M-88-68 Q-42-88 0-64 Q42-88 88-68 V78 Q42 58 0 82 Q-42 58-88 78Z" fill="#fff" stroke={INK} strokeWidth={8} /><line x1={0} y1={-64} x2={0} y2={82} stroke={INK} strokeWidth={6} /><path d="M-64-36q28-10 48 2M16-34q20-12 48-2M-64-4q28-10 48 2M16-2q20-12 48-2" stroke={SKY} strokeWidth={7} fill="none" /></>}
    {kind === 'class' && <><rect x={-150} y={-122} width={300} height={168} rx={18} fill="#175C3A" stroke="#8A5A2B" strokeWidth={14} /><path d="M-112-76h150M-112-36h196M-112 4h104" stroke="#FFFFFF" strokeWidth={11} strokeLinecap="round" opacity={.85} /><circle cx={104} cy={-72} r={30} fill="#FFFFFF" stroke={INK} strokeWidth={7} /><path d="M104-72V-92M104-72l16 10" stroke={INK} strokeWidth={7} strokeLinecap="round" /></>}
    {kind === 'camera' && <><rect x={-86} y={-52} width={172} height={112} rx={22} fill={INK} /><rect x={-34} y={-82} width={68} height={34} rx={12} fill={INK} /><circle r={38} fill="#DFF6FF" stroke="#fff" strokeWidth={8} /><circle r={18} fill={SKY} /><circle cx={62} cy={-30} r={10} fill={CORAL} /></>}
    {kind === 'city' && <><path d="M-150 118h300" stroke={INK} strokeWidth={10} strokeLinecap="round" /><rect x={-132} y={-28} width={76} height={146} fill={SKY} stroke={INK} strokeWidth={7} /><rect x={-42} y={-118} width={88} height={236} fill={YELLOW} stroke={INK} strokeWidth={7} /><rect x={60} y={-62} width={76} height={180} fill={PINK} stroke={INK} strokeWidth={7} /><path d="M-140-28h92M-52-118h108M52-62h92" stroke={INK} strokeWidth={12} strokeLinecap="round" />{[-108, -76, -16, 16, 84, 112].map((xx, i) => (<rect key={i} x={xx} y={i % 2 ? 18 : -66} width={22} height={28} fill="#FFFFFF" stroke={INK} strokeWidth={4} />))}<rect x={-14} y={58} width={30} height={60} fill={INK} /></>}
    {kind === 'table' && <><rect x={-230} y={0} width={460} height={36} rx={14} fill="#E8A33D" stroke={INK} strokeWidth={8} /><path d="M-190 36v58M190 36v58" stroke={INK} strokeWidth={17} strokeLinecap="round" /><path d="M-190 82h380" stroke={INK} strokeWidth={10} strokeLinecap="round" /></>}
    {ghost && <g stroke={CORAL} strokeWidth={17} strokeLinecap="round" opacity={.95}><path d="M-150-120 L150 150" /><path d="M150-120 L-150 150" /></g>}
    </g></g></Svg>;
};
/* سیب/کتاب روی سطح میز می‌نشینند (سطح میز y=۷۹۶؛ کف شیء دقیقاً روی آن) */
const TABLE_Y = 735;
const TableWith: React.FC<{ frame: number; kind: 'apple' | 'book'; items: Item[] }> = ({ frame, kind, items }) => (<>
  <Prop kind="table" x={CX} y={TABLE_Y} frame={frame} scale={1} still />
  {items.map((it, i) => frame >= it.at && (
    <div key={i} style={{ opacity: seg(frame, it.at, it.at + 10), transform: `translateY(${(1 - bounce(seg(frame, it.at, it.at + 20))) * -120}px)` }}>
      <Prop kind={kind} x={it.x} y={kind === 'apple' ? TABLE_Y - 96 : TABLE_Y - 80} frame={frame} scale={kind === 'apple' ? .92 : .98} still />
    </div>))}
  {items.map((it, i) => <Badge key={i} x={it.x} y={TABLE_Y - 215} n={String(i + 1)} at={it.at + 14} frame={frame} />)}
</>);
const BG_STOPS: [number, string, string][] = [[0, '#00A651', '#0066D6'], [B.meaning, '#00A651', '#007F73'], [B.singular, '#0096C7', '#1565C0'], [B.anEx, '#00A651', '#007F73'], [B.formula, '#F57C00', '#D81B60'], [B.theres, '#0096C7', '#4527A0'], [B.plural, '#F57C00', '#D81B60'], [B.someMany, '#D81B60', '#F57C00'], [B.negSing, '#4527A0', '#1565C0'], [B.negPlur, '#4527A0', '#6A1B9A'], [B.qSing, '#D81B60', '#6A1B9A'], [B.qPlur, '#6A1B9A', '#D81B60'], [B.traps, '#B71C1C', '#4527A0'], [B.ex1, '#FFC400', '#F57C00'], [B.sum1, '#0066D6', '#00A651'], [B.comment, '#D81B60', '#6A1B9A'], [B.close1, '#00B84F', '#0066D6']];
const hexMix = (a: string, b: string, t: number) => { const pa = [1, 3, 5].map(i => parseInt(a.slice(i, i + 2), 16)); const pb = [1, 3, 5].map(i => parseInt(b.slice(i, i + 2), 16)); return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * t)).join(',')})`; };
const Bg: React.FC<{ frame: number }> = ({ frame }) => {
  let i = 0; while (i < BG_STOPS.length - 2 && frame >= BG_STOPS[i + 1][0]) i++;
  const [f0, t0, b0] = BG_STOPS[i]; const [f1, t1, b1] = BG_STOPS[i + 1]; const t = seg(frame, Math.max(f0, f1 - 20), f1);
  const beat = Math.floor(frame / 45);
  return <Svg>
    <defs><linearGradient id="p7bg" x1="0" y1="0" x2="0.72" y2="1"><stop offset="0%" stopColor={hexMix(t0, t1, t)} /><stop offset="100%" stopColor={hexMix(b0, b1, t)} /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#p7bg)" />
    <circle cx={180 + Math.sin(frame * .02) * 70} cy={520 + Math.cos(frame * .017) * 60} r={300} fill="#FFFFFF" opacity={.09} />
    <circle cx={860 + Math.cos(frame * .019) * 65} cy={1180 + Math.sin(frame * .015) * 70} r={340} fill={YELLOW} opacity={.08} />
    <circle cx={820 + Math.sin(frame * .013 + 2) * 55} cy={420 + Math.cos(frame * .021) * 45} r={190} fill="#FFFFFF" opacity={.07} />
    {[0, 1, 2, 3].map(j => <rect key={j} x={-260 + ((frame * (2.2 + j * .35) + j * 330) % 1500)} y={410 + j * 285} width={210} height={34} rx={17} fill="#FFFFFF" opacity={.08} transform={`rotate(-18 ${200 + j * 180} ${430 + j * 285})`} />)}
    {Array.from({ length: 28 }).map((_, j) => { const x = 70 + (j % 7) * 128; const y = 390 + Math.floor(j / 7) * 285 + ((beat + j) % 3) * 18; return <circle key={j} cx={x} cy={y} r={7 + ((beat + j) % 3) * 4} fill="#FFFFFF" opacity={.12 + ((beat + j) % 3) * .07} />; })}
    <polygon points={`${((frame % 90) / 90) * 1500 - 300},250 ${((frame % 90) / 90) * 1500 - 150},250 ${((frame % 90) / 90) * 1500 - 480},1450 ${((frame % 90) / 90) * 1500 - 630},1450`} fill="#FFFFFF" opacity={.04} />
    <circle cx={CX} cy={860} r={440 + Math.sin(frame * .1) * 18} fill="#FFFFFF" opacity={.13} />
    <circle cx={CX} cy={860} r={440 + Math.sin(frame * .1) * 18} fill="none" stroke="#FFFFFF" strokeWidth={10} opacity={.28} />
    <circle cx={CX} cy={860} r={322 + Math.sin(frame * .13 + 1) * 14} fill="none" stroke={YELLOW} strokeWidth={8} strokeDasharray="28 22" opacity={.26} transform={`rotate(${frame * .35} ${CX} 860)`} />
    {Array.from({ length: 12 }).map((_, j) => { const a = (j * 30 + frame * .12) * Math.PI / 180; const a2 = a + 15 * Math.PI / 180; return <polygon key={j} points={`${CX},860 ${CX + Math.cos(a) * 1150},${860 + Math.sin(a) * 1150} ${CX + Math.cos(a2) * 1150},${860 + Math.sin(a2) * 1150}`} fill="#FFFFFF" opacity={j % 2 ? .025 : .05} />; })}
    {Array.from({ length: 14 }).map((_, j) => { const x = 70 + (j % 7) * 140; const y = 1470 + Math.floor(j / 7) * 210 + ((beat + j) % 3) * 22; const r = 13 + ((beat + j) % 3) * 6; return <path key={j} d={`M${x} ${y - r} L${x + r * .3} ${y - r * .3} L${x + r} ${y} L${x + r * .3} ${y + r * .3} L${x} ${y + r} L${x - r * .3} ${y + r * .3} L${x - r} ${y} L${x - r * .3} ${y - r * .3}Z`} fill="#FFFFFF" opacity={.10 + ((beat + j) % 3) * .05} />; })}
    <ellipse cx={180} cy={1960} rx={620} ry={300} fill="#000" opacity={.14} />
    <ellipse cx={900} cy={1990} rx={560} ry={320} fill="#FFFFFF" opacity={.10} />
  </Svg>;
};
const Halo: React.FC<{ frame: number; x?: number; y?: number; color?: string }> = ({ frame, x = CX, y = 650, color = YELLOW }) => (
  <Svg><g transform={`translate(${x} ${y}) scale(${1 + Math.sin(frame * .12) * .03})`}>
    <ellipse rx={252} ry={212} fill={color} opacity={.20} /><circle r={168} fill="#FFFFFF" opacity={.16} />
    <g transform={`rotate(${frame * .25})`}><circle r={202} fill="none" stroke={color} strokeWidth={11} strokeDasharray="3 30" strokeLinecap="round" opacity={.65} />
      {Array.from({ length: 6 }).map((_, i) => { const a = i * Math.PI / 3; return <circle key={i} cx={Math.cos(a) * 202} cy={Math.sin(a) * 202} r={11} fill={i % 2 ? color : '#FFFFFF'} stroke={INK} strokeWidth={4} opacity={.9} />; })}</g>
  </g></Svg>);
const Confetti: React.FC<{ frame: number; from: number }> = ({ frame, from }) => frame < from || frame >= from + 78 ? null : <Svg>
  {Array.from({ length: 30 }).map((_, i) => { const age = frame - from - (i % 6) * 3; if (age < 0) return null; const x = 90 + ((i * 83) % 720); const y = 350 + age * 9; return <rect key={i} x={x} y={y} width={15} height={25} rx={5} fill={[YELLOW, PINK, SKY, GREEN, CORAL][i % 5]} stroke={INK} strokeWidth={3} opacity={Math.max(0, 1 - Math.max(0, age - 42) / 34)} transform={`rotate(${frame * 3 + i * 37} ${x} ${y})`} />; })}
</Svg>;
const Countdown: React.FC<{ frame: number; from: number; to: number }> = ({ frame, from, to }) => (
  frame >= from && frame < to ? <Svg><rect x={230} y={454} width={440} height={34} rx={17} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={238} y={461} width={424 * (1 - seg(frame, from, to))} height={20} rx={10} fill={to - frame < 18 ? CORAL : GREEN} /></Svg> : null);
const th = (t: string): P => ({ t, c: SUBJECT }); const vb = (t: string): P => ({ t, c: TOBE }); const nn = (t: string): P => ({ t, c: NOUN });
const aa = (t: string): P => ({ t, c: AAN }); const nt = (t: string): P => ({ t, c: NOT });
const place = (t: string): P[] => [nn(t)];
/* There's: حرف i می‌افتد و 's با آپاستروف می‌لغزد و به There می‌چسبد؛
   هیچ فریم میانی فرم غلط نمی‌سازد و کارت همان کارت است. */
const TheresWord: React.FC<{ g: number; morphAt: number; x?: number; y?: number; size?: number }> = ({ g, morphAt, x = 0, y = -95, size = 92 }) => {
  const fall = seg(g, morphAt, morphAt + 26) ** 2;
  const slide = easeInOut(seg(g, morphAt + 2, morphAt + 18));
  const done = g >= morphAt + 30;
  return <div dir="ltr" style={{ position: 'absolute', left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)`, transform: `translate(-50%,-50%) scale(${done ? emph(g, morphAt + 30) : 1})`, fontFamily: EN, fontSize: size, fontWeight: 700, lineHeight: 1.1, whiteSpace: 'nowrap', zIndex: 4 }}>
    <span style={{ color: SUBJECT }}>There</span>
    {done ? <span style={{ display: 'inline-block', color: TOBE, marginLeft: '-.10em' }}>'s</span> : <>
      <span style={{ display: 'inline-block', width: `${(1 - slide) ** 2 * .28}em` }} />
      <span style={{ display: 'inline-block', width: `${(1 - slide) * .30}em`, color: TOBE, opacity: 1 - fall, transform: `translateY(${fall * 1.45}em) rotate(${fall * 55}deg)` }}>i</span>
      <span style={{ color: TOBE, opacity: seg(g, morphAt + 16, morphAt + 24) }}>’</span>
      <span style={{ display: 'inline-block', color: TOBE, marginLeft: `${-(1 - slide) * .22 - slide * .10}em` }}>s</span>
    </>}
  </div>;
};
const TheresStage: React.FC<{ g: number; morphAt: number; rest: P[]; placeText?: string; ring?: string; restX?: number; wordX?: number; enterAt?: number }> = ({ g, morphAt, rest, placeText, ring, restX = 0, wordX = 0, enterAt }) => {
  return <Stage ring={ring} enterAt={enterAt}>
    <TheresWord g={g} morphAt={morphAt} x={wordX} />
    <StageLine y={8} parts={rest} x={restX} />
    {placeText && <StageLine y={98} parts={place(placeText)} size={62} />}
  </Stage>;
};
/* منفی: بلوک not از بالا روی جای خودش فرود می‌آید و جمله را باز می‌کند.
   مرکزها از پهنای واقعی Andika Bold در ۹۲px: There=257, is=75, are=151, not=148؛
   فاصلهٔ نهایی توکن‌ها ۲۵px و حالت نهایی دقیقاً حالت شروع ContractStage است. */
const NotLandStage: React.FC<{ g: number; landAt: number; verb: string; rest: P[]; placeText?: string; ring?: string; enterAt?: number }> = ({ g, landAt, verb, rest, placeText, ring, enterAt }) => {
  const p = bounce(seg(g, landAt, landAt + 34)); const landed = g >= landAt + 34;
  const shift = easeInOut(seg(g, landAt, landAt + 34));
  const isV = verb === 'is';
  const thereX = (isV ? -50 : -88) - shift * 86;
  const verbX = 141 - shift * 86;
  const notX = isV ? 192 : 230;
  return <Stage ring={ring} enterAt={enterAt}>
    <Tok x={thereX} y={-95} t="There" c={SUBJECT} />
    <Tok x={verbX} y={-95} t={verb} c={TOBE} />
    {landed
      ? <Tok x={notX} y={-95} t="not" c={NOT} scale={emph(g, landAt + 34)} />
      : <Tok x={notX + (1 - p) * 130} y={-95 - (1 - p) * 280 + Math.sin(g * .2) * 6} t="not" c={NOT} pill scale={0.82 + (1 - p) * 0.18} op={seg(g, landAt - 34, landAt - 20)} />}
    {!landed && g >= landAt - 18 && <Tok x={notX} y={-168} t="↓" c={NOT} size={56} op={.55 + Math.sin(g * .25) * .3} />}
    <StageLine y={8} parts={rest} />
    {placeText && <StageLine y={98} parts={place(placeText)} size={62} />}
  </Stage>;
};
/* isn't / aren't: حرف o می‌افتد و n't به فعل می‌چسبد. حالت شروع = پایان
   NotLandStage و حالت پایان = جای واقعی گلیف‌های isn't/aren't در ۹۲px
   (isn't=199, aren't=275) تا هیچ پرش مرکز/فاصله‌ای در تبدیل نباشد. */
const ContractStage: React.FC<{ g: number; morphAt: number; verb: 'is' | 'are'; rest: P[]; placeText?: string; ring?: string; enterAt?: number }> = ({ g, morphAt, verb, rest, placeText, ring, enterAt }) => {
  const p = easeInOut(seg(g, morphAt, morphAt + 58));
  const fall = seg(g, morphAt + 8, morphAt + 34) ** 2; const slide = easeInOut(seg(g, morphAt + 16, morphAt + 46));
  const K = verb === 'is'
    ? { there: [-136, -112], verb: [55, 78], n: [146, 164], o: 203, t: [251, 216], ap: 128, doneX: 140, done: "isn't" }
    : { there: [-174, -150], verb: [55, 79], n: [184, 205], o: 241, t: [289, 251], ap: 169, doneX: 141, done: "aren't" };
  const L = (a: number[]) => a[0] + (a[1] - a[0]) * slide;
  return <Stage ring={ring} enterAt={enterAt}>
    {p >= 1 ? <>
      <Tok x={K.there[1]} y={-95} t="There" c={SUBJECT} />
      <Tok x={K.doneX} y={-95} t={K.done} c={TOBE} scale={emph(g, morphAt + 58)} />
    </> : <>
      <Tok x={L(K.there)} y={-95} t="There" c={SUBJECT} />
      <Tok x={L(K.verb)} y={-95} t={verb} c={TOBE} />
      <Tok x={L(K.n)} y={-95 - Math.sin(slide * Math.PI) * 14} t="n" c={NOT} />
      <Tok x={K.o + fall * 38} y={-95 + fall * 92} t="o" c={NOT} op={Math.max(0, 1 - fall * 1.5)} rot={fall * -55} />
      <Tok x={L(K.t)} y={-95 - Math.sin(slide * Math.PI) * 14} t="t" c={NOT} />
      <Tok x={K.ap} y={-142 - Math.sin(slide * Math.PI) * 14} t="'" c={TOBE} op={seg(g, morphAt + 8, morphAt + 18)} />
    </>}
    <StageLine y={8} parts={rest} />
    {placeText && <StageLine y={98} parts={place(placeText)} size={62} />}
  </Stage>;
};
/* سؤال: فعل to be روی قوس بالا و There روی قوس پایین جابه‌جا می‌شوند؛
   مرکزها از پهنای واقعی (There=257, there=240, is=75, Is=93, are=151, Are=161)
   با فاصلهٔ ۲۵px در هر دو حالت؛ ؟ در پایانِ جمله (بعد از عبارت مکان) می‌نشیند و
   قاب‌های بزرگ/کوچک هرکدام روی گفتار خودشان و به اندازهٔ خود توکن می‌آیند. */
const SwapStage: React.FC<{ g: number; swapAt: number; verb: 'is' | 'are'; rest: P[]; placeText: string; enterAt?: number; capVerbAt?: number; capThereAt?: number }> = ({ g, swapAt, verb, rest, placeText, enterAt, capVerbAt, capThereAt }) => {
  const p = easeInOut(seg(g, swapAt, swapAt + 56));
  const done = p >= 1; const cap = done;
  const thereX = (verb === 'is' ? -50 : -88) + p * (verb === 'is' ? 109 : 181) - Math.sin(p * Math.PI) * 28;
  const verbX = 141 - p * 273 + Math.sin(p * Math.PI) * 28;
  const capBox = (at: number, x: number, w: number, dashed?: boolean) => g >= at && (
    <div style={{ position: 'absolute', left: `calc(50% + ${x}px)`, top: 'calc(50% - 115px)', width: w, height: 106, transform: `translate(-50%,-50%) scale(${0.92 + 0.08 * easeOutBack(seg(g, at, at + 16))})`, opacity: seg(g, at, at + 9), border: `7px ${dashed ? 'dashed' : 'solid'} ${dashed ? SUBJECT : QUESTION}`, borderRadius: 24, zIndex: 5 }} />);
  return <Stage y={1060} h={440} ring={done ? GREEN : undefined} enterAt={enterAt}>
    <Tok x={thereX} y={-115 + Math.sin(p * Math.PI) * 20} t={cap ? 'there' : 'There'} c={SUBJECT} scale={done ? emph(g, swapAt + 56) : 1 - Math.sin(p * Math.PI) * 0.12} />
    <Tok x={verbX} y={-115 - Math.sin(p * Math.PI) * 55} t={cap ? (verb === 'is' ? 'Is' : 'Are') : verb} c={TOBE} scale={done ? emph(g, swapAt + 56) : 1 - Math.sin(p * Math.PI) * 0.12} />
    <StageLine y={-12 + Math.sin(p * Math.PI) * 35} parts={rest} />
    <StageLine y={78 + Math.sin(p * Math.PI) * 15} parts={done ? [{ ...nn(placeText), join: true }, { t: '?', c: QUESTION }] : place(placeText)} size={62} />
    {capVerbAt !== undefined && capBox(capVerbAt, -132, verb === 'is' ? 130 : 164)}
    {capThereAt !== undefined && capBox(capThereAt, verb === 'is' ? 59 : 93, 246, true)}
  </Stage>;
};

export const ScenePart7: React.FC = () => {
  const g = useCurrentFrame();
  const inR = (a: number, b: number) => g >= a && g < b;
  return (
  <AbsoluteFill style={{ overflow: 'hidden' }}>
    <Bg frame={g} />
    {/* پیش‌زمینه یکدست راست/پایین می‌رود تا فضای خالی سمت راست و بالای
        زیرنویسِ پایین‌آمده استفاده شود؛ پس‌زمینه سر جایش می‌ماند. */}
    <div style={{ position: 'absolute', inset: 0, transform: 'translate(12px, 12px)' }}>

    {/* هوک: هر دو گزینه از قاب‌های اول با برچسب A/B دیده می‌شوند؛ شمارش دو نفر
        اسکن می‌شود، بعد ضربدر روی خودِ is می‌نشیند (نه روی There). */}
    {inR(0, B.bridge) && <>
      <Title text="کدوم درسته؟!" from={-16} />
      <PeopleRow frame={g} items={[{ at: -18, x: 340 }, { at: -18, x: 580 }]} y={575} />
      <ScanBeam frame={g} from={34} dur={44} y={690} x0={300} x1={620} />
      <Card label="A" lines={[[th('There'), { ...vb('is'), badge: g >= 102 ? '×' as const : undefined }, nn('two'), nn('students')]]} y={905} h={152} size={84} scale={pop(g, -16)} opacity={1} enterAt={-16} enterDx={-80} ring={g >= 102 ? CORAL : undefined} />
      <Card label="B" lines={[[th('There'), vb('are'), nn('two'), nn('students')]]} y={1085} h={152} size={84} scale={pop(g, -10)} opacity={1} enterAt={-10} enterDx={80} ring={g >= 102 ? GREEN : undefined} />
      <Chip text={g >= 133 ? 'two students جمعن ← are' : 'مفرد؟ جمع؟'} y={1285} enterAt={g >= 133 ? 133 : -12} />
    </>}

    {/* معنی: هر دو کارت از اول حاضرند؛ are روی گفتارش روشن می‌شود */}
    {inR(B.meaning, B.singular) && <>
      <Title text="وجود داشتن" from={B.meaning} />
      <Prop kind="computer" x={242} y={650} frame={g} scale={.82} />
      <Badge x={242} y={518} n="1" at={B.meaning + 10} frame={g} />
      <PeopleRow frame={g} items={[{ at: B.meaning + 62, x: 575 }, { at: B.meaning + 78, x: 725 }]} y={590} scale={.98} badges={false} />
      <Badge x={650} y={485} n="2+" at={B.meaning + 92} frame={g} size={64} />
      <Card lines={[[th('There'), { ...vb('is'), scale: emph(g, B.meaning + 13) }]]} fa="هست" faHidden={g < B.meaning + 58} y={960} x={242} w={392} h={196} size={70} scale={pop(g, B.meaning + 6)} enterAt={B.meaning} enterDx={-60} />
      <Card lines={[[th('There'), { ...vb('are'), scale: emph(g, B.meaning + 77) }]]} fa="هستن" faHidden={g < B.meaning + 121} y={960} x={654} w={392} h={196} size={70} opacity={g >= B.meaning + 70 ? 1 : 0} scale={pop(g, B.meaning + 76)} enterAt={B.meaning + 70} enterDx={60} />
      {g >= B.meaning + 133 && g < B.meaning + 197 && <Chip text="اینجا «آنجا» نیست ✕" y={1295} bg="#FFD9E2" enterAt={B.meaning + 133} />}
      <ScanBeam frame={g} from={B.meaning + 197} dur={48} y={700} x0={250} x1={700} />
      {g >= B.meaning + 252 && <Chip text="اسم یکیه یا بیشتر از یکی؟" y={1295} enterAt={B.meaning + 252} />}
    </>}

    {/* مفرد: اول صدای اول computer با موج دیده می‌شود، بعد a از بین گزینه‌ها
        انتخاب می‌شود و تازه جملهٔ کامل می‌آید. */}
    {inR(B.singular, B.anEx) && <>
      <Title text="یکی یا بیشتر؟" from={B.singular} />
      <Halo frame={g} y={645} />
      <Prop kind="computer" x={CX} y={645} frame={g} scale={1.02} />
      <Badge x={CX} y={520} n="1" at={B.singular + 16} frame={g} />
      <SoundWave frame={g} from={B.singular + 225} until={B.singular + 310} y={798} />
      {(() => { const land = easeInOut(seg(g, B.singular + 287, B.singular + 312)); return (
        <Stage y={1030} h={400} ring={land >= 1 ? GREEN : undefined} enterAt={B.singular + 6}>
          <StageLine y={-118} parts={[th('There'), vb('is')]} size={96} />
          <BlankDash x={-228} y={-8} shrink={land} w={90} />
          <Tok x={-228} y={-8} t="a" c={AAN} size={96} op={seg(g, B.singular + 305, B.singular + 315)} scale={emph(g, B.singular + 315)} />
          <Tok x={92} y={-8} t="computer" c={NOUN} size={96} />
          <PlaceIn g={g} at={B.singular + 325} text="in the classroom." />
          <FaLine g={g} at={B.singular + 354} text="توی کلاس یه کامپیوتر هست" />
        </Stage>); })()}
      {g < B.singular + 315
        ? <Options frame={g} opts={['a', 'an']} chooseAt={B.singular + 287} correct={0} y={1310} color={AAN} enterAt={B.singular + 105} flyTo={{ x: 220, y: 1022 }} />
        : <Chip text="واکه نیست ← a" y={1310} enterAt={B.singular + 315} />}
    </>}

    {/* an: موج صدای «اِ» قبل از انتخاب an */}
    {inR(B.anEx, B.formula) && <>
      <Title text="صدای اول چیه؟" from={B.anEx} />
      <Halo frame={g} y={630} />
      <Prop kind="eraser" x={CX} y={625} frame={g} scale={1.12} />
      <Badge x={CX} y={520} n="1" at={B.anEx + 10} frame={g} />
      <SoundWave frame={g} from={B.anEx + 10} until={B.anEx + 108} y={788} />
      {(() => { const land = easeInOut(seg(g, B.anEx + 83, B.anEx + 110)); return (
        <Stage y={1030} h={400} ring={land >= 1 ? GREEN : undefined} enterAt={B.anEx + 2}>
          <StageLine y={-118} parts={[th('There'), vb('is')]} size={96} />
          <BlankDash x={-148} y={-8} shrink={land} w={130} />
          <Tok x={-148} y={-8} t="an" c={AAN} size={96} op={seg(g, B.anEx + 94, B.anEx + 104)} scale={emph(g, B.anEx + 110)} />
          <Tok x={118} y={-8} t="eraser" c={NOUN} size={96} />
          <PlaceIn g={g} at={B.anEx + 125} text="in the classroom." />
          <FaLine g={g} at={B.anEx + 145} text="توی کلاس یه پاک‌کن هست" />
        </Stage>); })()}
      {g < B.anEx + 112
        ? <Options frame={g} opts={['a', 'an']} chooseAt={B.anEx + 83} correct={1} y={1310} color={AAN} enterAt={B.anEx + 6} flyTo={{ x: 300, y: 1022 }} />
        : <Chip text="«اِ» واکه‌ست ← an" y={1310} enterAt={B.anEx + 112} />}
    </>}

    {/* a/an/one: کارت‌های مرجع بالا، کارت one پایین؛ مرجع قبل از گسترش one
        بالا می‌رود و محو می‌شود تا هیچ برخوردی با کارت در حال رشد نباشد؛
        در نگه‌داری پایانی حلقهٔ تأکید روی one و بعد computer می‌نشیند. */}
    {inR(B.formula, B.theres) && <>
      <Title text="a / an / one" from={B.formula} />
      {(() => { const morph = easeInOut(seg(g, B.formula + 45, B.formula + 77)); const out = easeInOut(seg(g, B.formula + 38, B.formula + 62)); return <>
        {([['a', 'computer'], ['an', 'eraser']] as const).map(([art, noun], i) => (
          <div key={i} style={{ opacity: 1 - out, transform: `translateY(${-out * 70}px)` }}>
            <Card lines={[[aa(art), nn(noun)]]} y={625} x={i === 0 ? 242 : 654} w={392} h={150} size={62}
              scale={pop(g, B.formula + i * 10)} opacity={seg(g, B.formula + i * 10, B.formula + i * 10 + 8)} enterAt={B.formula + i * 10} enterDx={i === 0 ? -60 : 60} />
          </div>))}
        <div style={{ opacity: seg(g, B.formula + 55, B.formula + 77) }}><Prop kind="computer" x={CX} y={690} frame={g} scale={.95} /></div>
        <Badge x={CX} y={572} n="1" at={B.formula + 54} frame={g} />
        <div style={{ position: 'absolute', left: CX, top: 900 + morph * 130, width: 560 + morph * 240, height: 170 + morph * 230, transform: 'translate(-50%,-50%)', ...cardStyle(morph >= 1 ? GREEN : (g >= B.formula + 28 ? GREEN : undefined)), overflow: 'visible' }}>
          <div style={{ position: 'absolute', left: '50%', top: 'calc(50% - 118px)', transform: 'translate(-50%,-50%)', opacity: morph, zIndex: 3 }}><Row parts={[th('There'), vb('is')]} size={96} /></div>
          <StageLine y={-8} parts={[{ ...aa('one'), ring: g >= B.formula + 112 && g < B.formula + 128 }, { ...nn('computer'), ring: g >= B.formula + 128 }]} size={82 + morph * 14} />
          <PlaceIn g={g} at={B.formula + 69} text="in the classroom." />
          <FaLine g={g} at={B.formula + 91} text="توی کلاس یک کامپیوتر هست" />
        </div>
        {g >= B.formula + 91 && <Chip text="a / an / one ← مفرد و is" y={1310} enterAt={B.formula + 91} />}
      </>; })()}
    </>}

    {/* There's: i می‌افتد، 's می‌لغزد و می‌چسبد */}
    {inR(B.theres, B.plural) && <>
      <Title text="شکل کوتاه" from={B.theres} />
      <Prop kind="computer" x={CX} y={640} frame={g} scale={1} />
      <Badge x={CX} y={520} n="1" at={B.theres + 10} frame={g} />
      <TheresStage g={g} morphAt={B.theres + 110} rest={[{ ...aa('a'), ring: g >= B.theres + 178 && g < B.theres + 190 }, { ...nn('computer'), ring: g >= B.theres + 190 }]} placeText="in the classroom." ring={g >= B.theres + 172 ? GREEN : undefined} enterAt={B.theres + 6} />
      {g >= B.theres + 172 && <Chip text={g >= B.theres + 205 ? "There's = There is" : "i رفت؛ 's چسبید"} y={1310} enterAt={g >= B.theres + 205 ? B.theres + 205 : B.theres + 172} />}
    </>}

    {/* جمع: نفر دوم وارد و شمرده می‌شود، بعد are در جای خالی فرود می‌آید؛
        جملهٔ غلط اصلاً نشان داده نمی‌شود. */}
    {inR(B.plural, B.someMany) && <>
      <Title text="یکی یا بیشتر؟" from={B.plural} />
      <PeopleRow frame={g} items={[{ at: B.plural + 4, x: 340 }, { at: B.plural + 29, x: 580 }]} y={585} />
      <ScanBeam frame={g} from={B.plural + 36} dur={44} y={690} x0={310} x1={610} />
      {(() => { const drop = bounce(seg(g, B.plural + 105, B.plural + 127)); const land = easeInOut(seg(g, B.plural + 105, B.plural + 127)); return (
        <Stage y={1030} h={400} ring={land >= 1 ? GREEN : undefined} enterAt={B.plural + 6}>
          <Tok x={-91} y={-118} t="There" c={SUBJECT} size={96} />
          <BlankDash x={146} y={-118} shrink={land} w={170} />
          <Tok x={146} y={-118 - (1 - drop) * 300} t="are" c={TOBE} size={96} op={seg(g, B.plural + 105, B.plural + 113)} scale={land >= 1 ? emph(g, B.plural + 127) : 1} />
          <StageLine y={-8} parts={[nn('two'), nn('students')]} size={96} />
          <PlaceIn g={g} at={B.plural + 138} text="in the classroom." />
          <FaLine g={g} at={B.plural + 162} text="توی کلاس دو دانش‌آموز هستن" />
        </Stage>); })()}
      <Chip text={g >= B.plural + 47 ? 'قبل از جمع a / an نمی‌آید ✕' : 'two students ← جمع؟'} y={1310} enterAt={g >= B.plural + 47 ? B.plural + 47 : B.plural + 10} />
    </>}

    {/* three=۳ نفر؛ تعریف many با رشد جمعیت و تعریف some با کم‌شدن جمعیت و
        نشان ؟ روی همان گفتار دیده می‌شود، بعد مثال‌های many/some همان حرکت را
        تکرار می‌کنند. شماره‌های شمارش با شروع many محو می‌شوند تا تعداد دقیق
        برای many/some القا نشود. */}
    {inR(B.someMany, B.negSing) && <>
      <Title text="three / many / some" from={B.someMany} />
      <PeopleRow frame={g} y={585} badgeFadeAt={B.someMany + 134} items={[
        { at: B.someMany + 2, x: 305 }, { at: B.someMany + 26, x: 460 }, { at: B.someMany + 44, x: 615 },
        { at: B.someMany + 138, x: 150, fadeAt: B.someMany + 172 }, { at: B.someMany + 162, x: 770, fadeAt: B.someMany + 172 },
        { at: B.someMany + 222, x: 150, fadeAt: B.someMany + 348 }, { at: B.someMany + 246, x: 770, fadeAt: B.someMany + 348 },
      ]} />
      <PeopleRow frame={g} y={500} scale={.66} badges={false} noGround items={[
        { at: B.someMany + 146, x: 205, fadeAt: B.someMany + 172 }, { at: B.someMany + 166, x: 715, fadeAt: B.someMany + 172 },
        { at: B.someMany + 234, x: 205, fadeAt: B.someMany + 348 }, { at: B.someMany + 254, x: 715, fadeAt: B.someMany + 348 },
      ]} />
      <ScanBeam frame={g} from={B.someMany + 34} dur={40} y={690} x0={270} x1={650} />
      {((g >= B.someMany + 182 && g < B.someMany + 220) || g >= B.someMany + 352) && <Badge x={460} y={468} n="?" at={g < B.someMany + 220 ? B.someMany + 182 : B.someMany + 352} frame={g} dashed size={78} />}
      {(() => {
        const areDrop = bounce(seg(g, B.someMany + 18, B.someMany + 42));
        const areLand = easeInOut(seg(g, B.someMany + 18, B.someMany + 42));
        const toMany = easeInOut(seg(g, B.someMany + 220, B.someMany + 244));
        const toSome = easeInOut(seg(g, B.someMany + 328, B.someMany + 352));
        const studentsX = 148; const defDim = g >= B.someMany + 134 && g < B.someMany + 220 ? .38 : 1;
        return (
        <Stage y={1030} h={400} ring={areLand >= 1 ? GREEN : undefined} enterAt={B.someMany + 2}>
          <Tok x={-91} y={-118} t="There" c={SUBJECT} size={96} />
          <BlankDash x={146} y={-118} shrink={areLand} w={170} />
          <Tok x={146} y={-118 - (1 - areDrop) * 300} t="are" c={TOBE} size={96} op={seg(g, B.someMany + 18, B.someMany + 28)} scale={areLand >= 1 ? emph(g, B.someMany + 42) : 1} />
          <Tok x={-228} y={-8 + toMany * 46} t="three" c={NOUN} size={96} op={defDim * Math.max(0, 1 - toMany * 1.8)} rot={toMany * -18} />
          <Tok x={-228} y={-8 - (1 - toMany) * 46 + toSome * 46} t="many" c={AAN} size={96} op={Math.min(1, Math.max(0, toMany * 1.8 - .3)) * Math.max(0, 1 - toSome * 1.8)} rot={toSome * -18} scale={toMany >= 1 && toSome === 0 ? emph(g, B.someMany + 244) : 1} />
          <Tok x={-228} y={-8 - (1 - toSome) * 46} t="some" c={AAN} size={96} op={Math.min(1, Math.max(0, toSome * 1.8 - .3))} scale={toSome >= 1 ? emph(g, B.someMany + 352) : 1} />
          <Tok x={studentsX} y={-8} t="students" c={NOUN} size={96} op={defDim} />
          <div style={{ opacity: defDim }}><PlaceIn g={g} at={B.someMany + 68} text="in the classroom." /></div>
          {g < B.someMany + 134 && <FaLine g={g} at={B.someMany + 93} text="توی کلاس سه دانش‌آموز هستن" />}
          {g >= B.someMany + 238 && g < B.someMany + 328 && <FaLine g={g} at={B.someMany + 238} text="توی کلاس دانش‌آموزهای زیادی هستن" />}
          {g >= B.someMany + 346 && <FaLine g={g} at={B.someMany + 346} text="توی کلاس تعدادی دانش‌آموز هستن" />}
        </Stage>); })()}
      <Chip text={g < B.someMany + 134 ? 'three ← are' : g < B.someMany + 175 || (g >= B.someMany + 230 && g < B.someMany + 328) ? 'many = تعداد زیاد' : 'some = تعدادی نامشخص'} y={1310} size={52} enterAt={g < B.someMany + 134 ? B.someMany + 6 : g < B.someMany + 175 ? B.someMany + 134 : g < B.someMany + 230 ? B.someMany + 175 : g < B.someMany + 328 ? B.someMany + 230 : B.someMany + 328} />
    </>}

    {/* منفی مفرد: not فرود می‌آید و کامپیوتر شبحِ خط‌خورده می‌شود؛ بعد o
        می‌افتد (isn't) و بعد There's + not؛ هر سه راه در پایان کنار هم. */}
    {inR(B.negSing, B.negPlur) && <>
      <Title text="منفی مفرد" from={B.negSing} />
      <div style={{ opacity: 1 - seg(g, B.negSing + 59, B.negSing + 104) }}><Prop kind="computer" x={CX} y={640} frame={g} scale={1} /></div>
      <div style={{ opacity: seg(g, B.negSing + 59, B.negSing + 104) }}><Prop kind="computer" x={CX} y={625} frame={g} scale={.78} ghost /></div>
      {g < B.negSing + 146
        ? <NotLandStage g={g} landAt={B.negSing + 59} verb="is" rest={[aa('a'), nn('computer')]} placeText="in the classroom." enterAt={B.negSing + 6} />
        : g < B.negSing + 223
        ? <ContractStage g={g} morphAt={B.negSing + 128} verb="is" rest={[aa('a'), nn('computer')]} placeText="in the classroom." />
        : g < B.negSing + 353
        ? (() => { const split = easeInOut(seg(g, B.negSing + 223, B.negSing + 255)); return (
          <Stage ring={g >= B.negSing + 255 ? GREEN : undefined}>
            <Tok x={-215 + split * 92} y={-95} t="There" c={SUBJECT} size={92} />
            <Tok x={55 - split * 13} y={-95 - Math.sin(split * Math.PI) * 46} t="'s" c={TOBE} size={92} op={split} />
            <Tok x={55 + split * 123} y={-95 + Math.sin(split * Math.PI) * 30} t="not" c={NOT} size={92} op={split} />
            <Tok x={55} y={-95 + split * 150} t="isn't" c={TOBE} size={92} op={1 - split} rot={split * 24} />
            <StageLine y={8} parts={[aa('a'), nn('computer')]} />
            <StageLine y={98} parts={place('in the classroom.')} size={62} />
          </Stage>); })()
        : (() => { const gather = easeInOut(seg(g, B.negSing + 353, B.negSing + 385)); return (
          <Stage h={400} ring={GREEN}>
            <div style={{ position: 'absolute', inset: 0, opacity: gather, transform: `translateY(${(1 - gather) * 40}px)` }}>
              <StageLine y={-128} parts={[th('There'), vb('is'), nt('not')]} size={72} />
              <StageLine y={-42} parts={[th('There'), vb("isn't")]} size={72} />
              <StageLine y={44} parts={[th("There's"), nt('not')]} size={72} />
            </div>
            <FaLine g={g} at={B.negSing + 366} text="هر سه یعنی توی کلاس کامپیوتری نیست" y={140} />
          </Stage>); })()}
      <Chip text={g < B.negSing + 93 ? 'not بعد از is یا are میاد' : g < B.negSing + 146 ? 'not اومد ← جمله منفی شد' : g < B.negSing + 223 ? "is not می‌شه isn't" : g < B.negSing + 353 ? "not بعد از There's اومده" : 'هر سه، یک معنی'} y={1310} enterAt={g < B.negSing + 93 ? B.negSing + 24 : g < B.negSing + 146 ? B.negSing + 93 : g < B.negSing + 223 ? B.negSing + 146 : g < B.negSing + 353 ? B.negSing + 223 : B.negSing + 353} />
    </>}

    {/* منفی جمع: شهر + فقط دو گردشگر (کم، نه صفر)؛ not فرود، o می‌افتد */}
    {inR(B.negPlur, B.qSing) && <>
      <Title text="منفی جمع" from={B.negPlur} />
      <Prop kind="city" x={232} y={690} frame={g} scale={.85} />
      <PeopleRow frame={g} items={[{ at: B.negPlur + 4, x: 520 }, { at: B.negPlur + 31, x: 688 }]} y={592} scale={1.0} badges={false} />
      <Prop kind="camera" x={688} y={705} frame={g} scale={.42} still />
      {g < B.negPlur + 82
        ? <NotLandStage g={g} landAt={B.negPlur + 10} verb="are" rest={[aa('many'), nn('tourists')]} placeText="in this city." enterAt={B.negPlur + 2} />
        : <ContractStage g={g} morphAt={B.negPlur + 65} verb="are" rest={[{ ...aa('many'), ring: g >= B.negPlur + 175 }, nn('tourists')]} placeText="in this city." ring={g >= B.negPlur + 127 ? GREEN : undefined} />}
      {g >= B.negPlur + 82 && <Chip text={g >= B.negPlur + 175 ? 'not many = زیاد نیست' : "are not ← aren't"} y={1310} enterAt={g >= B.negPlur + 175 ? B.negPlur + 175 : B.negPlur + 82} />}
    </>}

    {/* سؤال مفرد: سیب روی میز نشسته؛ is و There روی قوس جابه‌جا می‌شوند */}
    {inR(B.qSing, B.qPlur) && <>
      <Title text="سؤال بساز" from={B.qSing} />
      <TableWith frame={g} kind="apple" items={[{ at: B.qSing + 2, x: CX }]} />
      <SwapStage g={g} swapAt={B.qSing + 78} verb="is" rest={[aa('an'), nn('apple')]} placeText="on the table" enterAt={B.qSing + 6} />
      {g < B.qSing + 178 && <Chip text="is / are قبل از there" y={1310} enterAt={B.qSing + 10} />}
    </>}

    {/* سؤال جمع: پنج دانش‌آموز (many) و جابه‌جایی قوسی Are/there */}
    {inR(B.qPlur, B.traps) && <>
      <Title text="سؤال بساز" from={B.qPlur} />
      <PeopleRow frame={g} y={585} badges={false} items={[150, 305, 460, 615, 770].map((x, i) => ({ at: B.qPlur + 2 + i * 13, x }))} />
      <SwapStage g={g} swapAt={B.qPlur + 50} verb="are" rest={[aa('many'), nn('students')]} placeText="in the classroom" enterAt={B.qPlur + 6} capVerbAt={B.qPlur + 205} capThereAt={B.qPlur + 251} />
      <Chip text={g >= B.qPlur + 251 ? 'there با حرف کوچک' : g >= B.qPlur + 205 ? 'Is/Are با حرف بزرگ' : 'جمعش رو سؤال کن'} y={1310} enterAt={g >= B.qPlur + 251 ? B.qPlur + 251 : g >= B.qPlur + 205 ? B.qPlur + 205 : B.qPlur + 10} />
    </>}

    {/* دام‌ها: ضربدر روی توکن غلط ('s و a) روی گفتار «غلطه»، اصلاح روی همان کارت
        و نگه‌داری فرم درست قبل از دام بعد؛ موج صدا قبل از انتخاب an و خاموش بعد از اصلاح. */}
    {inR(B.traps, B.ex1) && <>
      <Title text="دو دام امتحانی" from={B.traps} />
      {inR(B.traps, B.traps + 171) && (() => {
        const fix = easeInOut(seg(g, B.traps + 118, B.traps + 144));
        const shake = g >= B.traps + 84 && g < B.traps + 118 ? Math.sin((g - B.traps - 84) * 1.4) * 6 * (1 - seg(g, B.traps + 75, B.traps + 110)) : 0;
        return <>
          <PeopleRow frame={g} items={[{ at: B.traps + 2, x: 340 }, { at: B.traps + 14, x: 580 }]} y={585} />
          <ScanBeam frame={g} from={B.traps + 37} dur={44} y={690} x0={310} x1={610} />
          <Stage ring={fix >= 1 ? GREEN : undefined} enterAt={B.traps + 6}>
            <Tok x={-198 + fix * 110} y={-95} t="There" c={SUBJECT} />
            {fix < 1 && <Tok x={-50 + shake} y={-95 + fix * 160} t="'s" c={TOBE} op={1 - fix} rot={fix * 50} badge={g >= B.traps + 84 ? '×' : undefined} />}
            {fix > 0 && <Tok x={170 - fix * 29} y={-95 - Math.sin(fix * Math.PI) * 60} t="are" c={TOBE} op={fix} scale={fix >= 1 ? emph(g, B.traps + 144) : 0.85 + fix * 0.15} />}
            <StageLine y={8} parts={[nn('two'), nn('students')]} />
            <StageLine y={98} parts={place('in the classroom.')} size={62} />
          </Stage>
          {g >= B.traps + 133 && <Chip text="two students جمع‌ان ← are" y={1310} enterAt={B.traps + 133} />}
        </>;
      })()}
      {inR(B.traps + 171, B.ex1) && (() => {
        const fix = easeInOut(seg(g, B.traps + 257, B.traps + 283));
        const shake = g >= B.traps + 195 && g < B.traps + 257 ? Math.sin((g - B.traps - 195) * 1.4) * 6 * (1 - seg(g, B.traps + 195, B.traps + 235)) : 0;
        return <>
          <TableWith frame={g} kind="apple" items={[{ at: B.traps + 176, x: CX }]} />
          <SoundWave frame={g} from={B.traps + 215} until={B.traps + 257} y={788} />
          <Stage ring={fix >= 1 ? GREEN : undefined} enterAt={B.traps + 176}>
            <StageLine y={-95} parts={[th('There'), vb('is')]} />
            {fix < 1 && <Tok x={-70 + shake} y={8 + fix * 150} t="a" c={AAN} op={1 - fix} rot={fix * -50} badge={g >= B.traps + 195 ? '×' : undefined} badgeLeft />}
            {fix > 0 && <Tok x={-85} y={8 - Math.sin(fix * Math.PI) * 40} t="an" c={AAN} op={fix} scale={fix >= 1 ? emph(g, B.traps + 283) : 0.85 + fix * 0.15} />}
            <Tok x={115} y={8} t="apple" c={NOUN} />
            <StageLine y={98} parts={place('on the table.')} size={62} />
          </Stage>
          {g >= B.traps + 215 && <Chip text={g >= B.traps + 265 ? 'پس: an apple' : 'صدای اول apple = «اَ»'} y={1310} enterAt={g >= B.traps + 265 ? B.traps + 265 : B.traps + 215} />}
        </>;
      })()}
    </>}

    {/* تمرین ۱: در مکث، اسکن استدلال روی سه کتاب (۱،۲،۳) و گزینه‌های is/are؛
        are به جای خالی پرواز می‌کند، دلیل بعد از جواب، ترجمه آخر. */}
    {inR(B.ex1, B.ex2) && <>
      <Title text="نوبت توئه" from={B.ex1} />
      <TableWith frame={g} kind="book" items={[{ at: B.ex1 + 18, x: 250 }, { at: B.ex1 + 43, x: 460 }, { at: B.ex1 + 66, x: 670 }]} />
      <ScanBeam frame={g} from={B.ex1 + 92} dur={58} y={760} x0={220} x1={700} />
      <Countdown frame={g} from={B.ex1a - 75} to={B.ex1a} />
      {(() => { const land = easeInOut(seg(g, B.ex1a + 14, B.ex1a + 38)); return (
        <Stage y={1030} h={400} ring={land >= 1 ? GREEN : undefined} enterAt={B.ex1 + 8}>
          <Tok x={-91} y={-118} t="There" c={SUBJECT} size={96} />
          <BlankDash x={146} y={-118} shrink={land} w={170} />
          <Tok x={146} y={-118} t="are" c={TOBE} size={96} op={seg(g, B.ex1a + 30, B.ex1a + 38)} scale={emph(g, B.ex1a + 38)} />
          <StageLine y={-8} parts={[nn('three'), nn('books')]} size={96} />
          <StageLine y={88} parts={place('in the classroom.')} size={62} />
          <FaLine g={g} at={B.ex1a + 134} text="توی کلاس سه کتاب هستن" />
        </Stage>); })()}
      {g < B.ex1a + 40
        ? <Options frame={g} opts={['is', 'are']} chooseAt={B.ex1a + 14} correct={1} y={1310} flyTo={{ x: 594, y: 912 }} enterAt={B.ex1 + 48} />
        : g < B.ex1a + 134 ? <Chip text="three books = سه کتاب ← جمع" y={1310} bg="#C8F7DC" enterAt={B.ex1a + 40} /> : null}
      <Confetti frame={g} from={B.ex1a + 26} />
    </>}

    {/* تمرین ۲: موج صدا + شمارش یک پاک‌کن در مکث؛ Is به اول جمله پرواز می‌کند */}
    {inR(B.ex2, B.sum1) && <>
      <Title text="یه سؤال" from={B.ex2} />
      <Prop kind="eraser" x={CX} y={625} frame={g} scale={1.12} />
      <Badge x={CX} y={520} n="1" at={B.ex2 + 12} frame={g} />
      <SoundWave frame={g} from={B.ex2 + 39} until={B.ex2a + 14} y={788} />
      <ScanBeam frame={g} from={B.ex2 + 78} dur={58} y={700} x0={280} x1={640} />
      <Countdown frame={g} from={B.ex2a - 75} to={B.ex2a} />
      {(() => { const land = easeInOut(seg(g, B.ex2a + 14, B.ex2a + 39)); return (
        <Stage y={1030} h={400} ring={land >= 1 ? GREEN : undefined} enterAt={B.ex2 + 8}>
          <BlankDash x={-152} y={-118} shrink={land} w={130} />
          <Tok x={-152} y={-118} t="Is" c={TOBE} size={96} op={seg(g, B.ex2a + 31, B.ex2a + 39)} scale={emph(g, B.ex2a + 39)} />
          <Tok x={74} y={-118} t="there" c={SUBJECT} size={96} />
          <StageLine y={-8} parts={[aa('an'), nn('eraser')]} size={96} />
          <StageLine y={88} parts={place('in the classroom?')} size={62} />
          <FaLine g={g} at={B.ex2a + 135} text="توی کلاس یه پاک‌کن هست؟" />
        </Stage>); })()}
      {g < B.ex2a + 41
        ? <Options frame={g} opts={['Is', 'Are']} chooseAt={B.ex2a + 14} correct={0} y={1310} flyTo={{ x: 296, y: 912 }} enterAt={B.ex2 + 35} />
        : g < B.ex2a + 135 ? <Chip text="an eraser مفرد ← Is" y={1310} bg="#C8F7DC" enterAt={B.ex2a + 41} /> : null}
      <Confetti frame={g} from={B.ex2a + 27} />
    </>}

    {/* جمع‌بندی ۱: دو کارت هم‌اندازه و بزرگ؛ تبدیل There's و ورود some/many
        داخل خود کارت‌ها بازپخش می‌شود. */}
    {inR(B.sum1, B.sum2) && (() => {
      const pluralIn = easeInOut(seg(g, B.sum1 + 145, B.sum1 + 167)); const singY = 840 - easeInOut(seg(g, B.sum1 + 135, B.sum1 + 158)) * 110;
      return <>
        <Title text="جمع‌بندی" from={B.sum1} />
        <Stage y={singY} h={210} ring={g >= B.sum1 + 127 ? GREEN : undefined} enterAt={B.sum1 + 6}>
          {g < B.sum1 + 90 && <><Tok x={-190} y={0} t="1" c={SUBJECT} size={96} op={seg(g, B.sum1 + 28, B.sum1 + 40) * (1 - seg(g, B.sum1 + 78, B.sum1 + 90))} /><Tok x={150} y={0} t="2+" c={TOBE} size={96} op={seg(g, B.sum1 + 44, B.sum1 + 56) * (1 - seg(g, B.sum1 + 78, B.sum1 + 90))} /></>}
          <Tok x={-300} y={-62} t="مفرد" c={INK} size={44} op={seg(g, B.sum1 + 78, B.sum1 + 90)} />
          <div style={{ opacity: seg(g, B.sum1 + 78, B.sum1 + 90) }}><TheresWord g={g} morphAt={B.sum1 + 97} x={-198} y={12} size={84} /></div>
          <Tok x={198} y={12} t="a / an / one" c={AAN} size={58} op={seg(g, B.sum1 + 130, B.sum1 + 145)} />
        </Stage>
        <Stage y={1005} h={210} ring={pluralIn >= 1 ? GREEN : undefined} enterAt={B.sum1 + 145}>
          <Tok x={-302} y={-80} t="جمع" c={INK} size={38} />
          <Tok x={-170} y={-18} t="There" c={SUBJECT} size={80} />
          <Tok x={62} y={-18 - (1 - bounce(pluralIn)) * 130} t="are" c={TOBE} size={80} op={pluralIn} scale={1 + pluralIn * .12} />
          <Tok x={0} y={58} t="two / three / some / many" c={AAN} size={46} op={seg(g, B.sum1 + 158, B.sum1 + 172)} />
        </Stage>
        <ScanBeam frame={g} from={B.sum1 + 34} dur={44} y={840} x0={180} x1={720} />
        <Chip text="اسم یکیه یا بیشتر از یکی؟" x={560} y={1205} size={52} enterAt={B.sum1 + 28} />
        <Mascot x={135} y={1325} frame={g} scale={.48} emotion="happy" pose="point" />
      </>;
    })()}

    {/* جمع‌بندی ۲: سه کارت هم‌اندازه؛ منفی‌ها با There کامل (There are not)،
        هر کارت روی گفتارش با فرود not / جابه‌جایی سؤال بازپخش می‌شود. */}
    {inR(B.sum2, B.comment) && <>
      <Title text="جمع‌بندی" from={B.sum2} />
      <Card lines={[[th('There'), vb('is'), { ...nt('not'), dy: -(1 - bounce(seg(g, B.sum2 + 14, B.sum2 + 38))) * 90, op: seg(g, B.sum2 + 14, B.sum2 + 22) }], [{ ...th('There'), op: seg(g, B.sum2 + 57, B.sum2 + 68) }, { ...vb("isn't"), op: seg(g, B.sum2 + 57, B.sum2 + 68), scale: emph(g, B.sum2 + 68) }, nn('·'), { ...th("There's"), op: seg(g, B.sum2 + 76, B.sum2 + 87) }, { ...nt('not'), op: seg(g, B.sum2 + 76, B.sum2 + 87) }]]} fa="منفی مفرد" faSize={42} y={630} h={244} size={62} scale={pop(g, B.sum2 + 10)} opacity={seg(g, B.sum2 + 2, B.sum2 + 10)} enterAt={B.sum2 + 2} ring={inR(B.sum2 + 14, B.sum2 + 88) ? GREEN : undefined} />
      <Card lines={[[th('There'), vb('are'), { ...nt('not'), dy: -(1 - bounce(seg(g, B.sum2 + 113, B.sum2 + 137))) * 90, op: seg(g, B.sum2 + 113, B.sum2 + 121) }], [{ ...th('There'), op: seg(g, B.sum2 + 155, B.sum2 + 165) }, { ...vb("aren't"), op: seg(g, B.sum2 + 155, B.sum2 + 165), scale: emph(g, B.sum2 + 165) }]]} fa="منفی جمع" faSize={42} y={905} h={244} size={62} scale={pop(g, B.sum2 + 108)} opacity={seg(g, B.sum2 + 100, B.sum2 + 108)} enterAt={B.sum2 + 100} ring={inR(B.sum2 + 113, B.sum2 + 170) ? GREEN : undefined} />
      <Card lines={[[{ ...vb('Is'), op: seg(g, B.sum2 + 178, B.sum2 + 186), dy: -Math.sin(easeInOut(seg(g, B.sum2 + 172, B.sum2 + 184)) * Math.PI) * 34, scale: emph(g, B.sum2 + 184) }, { ...th('there'), join: true, op: seg(g, B.sum2 + 178, B.sum2 + 186) }, { t: '?', c: QUESTION, op: seg(g, B.sum2 + 178, B.sum2 + 186) }], [{ ...vb('Are'), op: seg(g, B.sum2 + 202, B.sum2 + 210), dy: -Math.sin(easeInOut(seg(g, B.sum2 + 196, B.sum2 + 208)) * Math.PI) * 34, scale: emph(g, B.sum2 + 208) }, { ...th('there'), join: true, op: seg(g, B.sum2 + 202, B.sum2 + 210) }, { t: '?', c: QUESTION, op: seg(g, B.sum2 + 202, B.sum2 + 210) }]]} fa="سؤال‌ها" faSize={42} y={1180} h={244} size={62} scale={pop(g, B.sum2 + 172)} opacity={seg(g, B.sum2 + 164, B.sum2 + 172)} enterAt={B.sum2 + 164} ring={g >= B.sum2 + 178 ? GREEN : undefined} />
      {g >= B.sum2 + 172 && <Stage bare y={1180} h={244}><Tok x={290} y={-42} t="⇄" c={QUESTION} size={64} scale={pop(g, B.sum2 + 172)} /></Stage>}
    </>}

    {/* سؤال کامنت: کتاب‌ها روی میز، جای خالی بدون گزینه و بدون لو رفتن جواب */}
    {inR(B.comment, B.close1) && <>
      {g < B.comment + 100 ? <Title text="جوابش چیه؟" from={B.comment} /> : <Title text="توی کامنت بنویس" from={B.comment + 100} />}
      <TableWith frame={g} kind="book" items={[{ at: B.comment + 8, x: 250 }, { at: B.comment + 20, x: 460 }, { at: B.comment + 26, x: 670 }]} />
      <Card lines={[[{ t: '', blank: true }, th('there')], [nn('three'), nn('books')], [{ ...nn('on the table'), join: true }, { t: '?', c: QUESTION }]]} fa="روی میز سه کتاب هستن؟" faHidden={g < B.comment + 56} y={1030} h={400} size={96} scale={pop(g, B.comment + 14)} enterAt={B.comment + 8} />
      <ScanBeam frame={g} from={B.comment + 30} dur={54} y={760} x0={220} x1={700} />
    </>}

    {/* پایان: چیدمان عمودی بدون هم‌پوشانی؛ «می‌بینمت» جای چیپ لایک می‌نشیند و آخر می‌آید */}
    {g >= B.close1 && <>
      <Title text="قسمت بعد" from={B.close1} />
      <Card lines={[[nn('Short'), nn('answers')]]} fa={"جواب‌های کوتاهه؛\nجواب سؤال‌های There هم اونجاست"} faSize={40} y={680} h={272} size={96} scale={pop(g, B.close1 + 10)} enterAt={B.close1 + 4} />
      {g >= B.close1 + 55 && <Chip text="@Prospect.pro" y={930} bg="#fff" size={82} scale={pop(g, B.close1 + 55)} />}
      {g >= B.close2 && g < B.close3 && <Chip text="لایک و فالو یادت نره" y={1085} scale={1 + Math.sin(g * .20) * .035} enterAt={B.close2} />}
      {g >= B.close3 && <Chip text="می‌بینمت!" y={1170} bg={GREEN} size={82} scale={pop(g, B.close3)} />}
      <Mascot x={135} y={1330} frame={g} scale={.55} emotion="happy" pose="point" />
    </>}
    </div>
  </AbsoluteFill>);
};
