import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { BRIGHT_PALETTE, MascotCharacter, rangeMap } from '../../../engine';
import { G9P9_BEATS as B } from '../storyboard';
const { ink: INK, yellow: YELLOW, pink: PINK } = BRIGHT_PALETTE;
/* رنگ نقش‌ها ثابت: There/فاعل آبی، فعل to be قرمز، اسم کهربایی تیره،
   a/an/one/some/many فیروزه‌ای، not بنفش، جای خالی صورتی، ضربدر فقط روی
   توکن غلط، تأیید سبز. همهٔ زمان‌ها نسبت به beat هستند تا با تغییر جزئی
   صدا/استوری‌بورد نشکنند. ناحیهٔ امن: کل پیش‌زمینه ۲۸px راست و ۲۴px پایین
   جابه‌جا شده تا فضای خالی راست استفاده شود؛ لبهٔ راست کارت ~۸۸۸ (چپ ریل
   اکشن) و پایین محتوا بالای زیرنویس است که از ~۱۵۱۸ شروع می‌شود. */
const SUBJECT = '#1565C0'; const TOBE = '#E53935'; const NOUN = '#B26A00';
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
      <span key={i} style={{ position: 'relative', color: p.c ?? NOUN, display: 'inline-block', opacity: (p.dim ? .32 : 1) * (p.op ?? 1), transform: `translateY(${p.dy ?? 0}px) rotate(${p.rot ?? 0}deg) scale(${p.scale ?? 1})`, transformOrigin: 'center', marginRight: i < parts.length - 1 && !p.join ? '.30em' : 0, marginLeft: p.t.startsWith("'") ? '-.14em' : 0, background: p.ring ? '#FFE082' : 'transparent', borderRadius: p.ring ? 16 : 0, padding: p.ring ? '0 .07em' : 0, boxShadow: p.ring ? `inset 0 -.14em 0 ${SUFFIX}` : 'none', textDecoration: p.strike ? 'line-through' : undefined, textDecorationColor: CORAL, textDecorationThickness: 11 }}>{p.t}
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
const BG_STOPS: [number, string, string][] = [[0, '#00A651', '#0066D6'], [B.meaning, '#0096C7', '#1565C0'], [B.kate, '#00A651', '#007F73'], [B.jack, '#F57C00', '#D81B60'], [B.dog, '#0096C7', '#4527A0'], [B.plural, '#D81B60', '#F57C00'], [B.contrast, '#4527A0', '#1565C0'], [B.distinction, '#F57C00', '#D81B60'], [B.children, '#00A651', '#0066D6'], [B.decision, '#0066D6', '#00A651'], [B.trap1, '#B71C1C', '#4527A0'], [B.ex1, '#FFC400', '#F57C00'], [B.ex2, '#0096C7', '#00A651'], [B.summary, '#0066D6', '#00A651'], [B.comment, '#D81B60', '#6A1B9A'], [B.close, '#00B84F', '#0066D6']];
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
};const Confetti: React.FC<{ frame: number; from: number }> = ({ frame, from }) => frame < from || frame >= from + 78 ? null : <Svg>
  {Array.from({ length: 30 }).map((_, i) => { const age = frame - from - (i % 6) * 3; if (age < 0) return null; const x = 90 + ((i * 83) % 720); const y = 350 + age * 9; return <rect key={i} x={x} y={y} width={15} height={25} rx={5} fill={[YELLOW, PINK, SKY, GREEN, CORAL][i % 5]} stroke={INK} strokeWidth={3} opacity={Math.max(0, 1 - Math.max(0, age - 42) / 34)} transform={`rotate(${frame * 3 + i * 37} ${x} ${y})`} />; })}
</Svg>;
const Countdown: React.FC<{ frame: number; from: number; to: number }> = ({ frame, from, to }) => (
  frame >= from && frame < to ? <Svg><rect x={230} y={454} width={440} height={34} rx={17} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={238} y={461} width={424 * (1 - seg(frame, from, to))} height={20} rx={10} fill={to - frame < 18 ? CORAL : GREEN} /></Svg> : null);
const vb = (t: string): P => ({ t, c: TOBE });
/* There's: حرف i می‌افتد و 's با آپاستروف می‌لغزد و به There می‌چسبد؛
   هیچ فریم میانی فرم غلط نمی‌سازد و کارت همان کارت است. */
/* قسمت ۹: مالک آبی، آپاستروف و s قرمز، چیز کهربایی، of فیروزه‌ای فقط تیزر پایان.
   همهٔ حرکت‌ها روی همان کارت و روی onset کلمهٔ خودشان؛ هیچ جوابی زود لو نمی‌رود. */
const own = (t: string): P => ({ t, c: SUBJECT });
const poss = (t: string): P => ({ t, c: TOBE });
const thing = (t: string): P => ({ t, c: NOUN });
const Magnifier: React.FC<{ x: number; y: number; frame: number; op?: number }> = ({ x, y, frame, op = 1 }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, zIndex: 45, pointerEvents: 'none' }}><g opacity={op} transform={`translate(${x} ${y + Math.sin(frame * .15) * 5})`}>
    <circle r={74} fill="#FFFFFF" opacity={.28} /><circle r={74} fill="none" stroke={INK} strokeWidth={13} />
    <circle r={74} fill="none" stroke={YELLOW} strokeWidth={5} strokeDasharray="12 14" />
    <path d="M54 54 L118 118" stroke={INK} strokeWidth={24} strokeLinecap="round" />
    <path d="M-42 -34 Q-18 -56 18 -50" fill="none" stroke="#FFFFFF" strokeWidth={11} strokeLinecap="round" opacity={.85} />
  </g></svg>);
const Scarf: React.FC<{ x: number; y: number; frame: number; scale?: number }> = ({ x, y, frame, scale = 1 }) => (
  <Svg><g transform={`translate(${x} ${y + Math.sin(frame * .12) * 5}) scale(${scale})`}>
    <ellipse cy={158} rx={130} ry={16} fill="#123" opacity={.18} />
    <path d="M-84 -34 L-104 138 L-34 146 L-22 -18Z" fill="#FF8FAB" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M30 -22 L44 122 L112 112 L86 -40Z" fill={PINK} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-96 44 L-28 50 M-100 94 L-32 100 M40 42 L102 34 M44 86 L106 78" stroke="#FFFFFF" strokeWidth={11} strokeLinecap="round" opacity={.85} />
    {[-92, -70, -48].map(xx => <path key={xx} d={`M${xx} 144 v26`} stroke={INK} strokeWidth={6} strokeLinecap="round" />)}
    {[58, 80, 100].map(xx => <path key={xx} d={`M${xx} 116 v24`} stroke={INK} strokeWidth={6} strokeLinecap="round" />)}
    <path d="M-118 -62 Q0 -128 118 -62 Q126 6 62 22 Q0 -8 -62 22 Q-126 6 -118 -62Z" fill={PINK} stroke={INK} strokeWidth={8} />
    <path d="M-88 -70 Q0 -104 88 -70" fill="none" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={.85} />
  </g></Svg>);
const Shirt: React.FC<{ x: number; y: number; frame: number; scale?: number }> = ({ x, y, frame, scale = 1 }) => (
  <Svg><g transform={`translate(${x} ${y + Math.sin(frame * .12 + 2) * 5}) scale(${scale})`}>
    <ellipse cy={132} rx={122} ry={16} fill="#123" opacity={.18} />
    <path d="M-48 -88 L-132 -38 L-96 34 L-66 16 V122 H66 V16 L96 34 L132 -38 L48 -88 Q0 -52 -48 -88Z" fill={SKY} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-48 -88 Q0 -52 48 -88 Q34 -34 0 -30 Q-34 -34 -48 -88Z" fill="#DFF6FF" stroke={INK} strokeWidth={6} />
    <path d="M0 -28 V122M-66 92 H66" stroke={INK} strokeWidth={6} opacity={.45} />
    {[-2, 34, 70].map(yy => <circle key={yy} cx={0} cy={yy} r={7} fill="#FFFFFF" stroke={INK} strokeWidth={4} />)}
  </g></Svg>);
const Dog: React.FC<{ x: number; y: number; frame: number; scale?: number }> = ({ x, y, frame, scale = 1 }) => (
  <Svg><g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse cy={118} rx={168} ry={18} fill="#123" opacity={.18} />
    <path d={`M128 8 Q196 ${-64 + Math.sin(frame * .45) * 22} 214 -108`} fill="none" stroke="#B26A00" strokeWidth={30} strokeLinecap="round" />
    <path d="M-118 22 Q-128 -62 -30 -76 H74 Q146 -70 140 8 Q136 78 58 88 H-44 Q-112 84 -118 22Z" fill="#E8A33D" stroke={INK} strokeWidth={8} />
    <path d="M-84 84 V118 M84 84 V118" stroke="#B26A00" strokeWidth={30} strokeLinecap="round" />
    <ellipse cx={-84} cy={124} rx={30} ry={12} fill={INK} /><ellipse cx={84} cy={124} rx={30} ry={12} fill={INK} />
    <circle cx={-138} cy={-58} r={66} fill="#F2B95C" stroke={INK} strokeWidth={8} />
    <path d="M-188 -96 Q-226 -18 -184 34 Q-142 8 -148 -70Z" fill="#8A5A2B" stroke={INK} strokeWidth={7} />
    <ellipse cx={-188} cy={-34} rx={38} ry={28} fill="#FFF3C4" stroke={INK} strokeWidth={6} />
    <circle cx={-216} cy={-44} r={13} fill={INK} /><circle cx={-128} cy={-78} r={9} fill={INK} />
    <path d="M-196 -12 Q-172 4 -148 -10" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    <path d="M-176 2 Q-168 34 -146 30 Q-140 8 -156 -2Z" fill={PINK} stroke={INK} strokeWidth={5} />
    <path d="M-96 -96 Q-70 -58 -78 -16" fill="none" stroke={CORAL} strokeWidth={17} strokeLinecap="round" />
  </g></Svg>);
const Door: React.FC<{ x: number; y: number; frame: number; scale?: number }> = ({ x, y, frame, scale = 1 }) => (
  <Svg><g transform={`translate(${x} ${y + Math.sin(frame * .1) * 3}) scale(${scale})`}>
    <ellipse cy={140} rx={118} ry={15} fill="#123" opacity={.18} />
    <rect x={-92} y={-138} width={184} height={276} rx={16} fill="#8A5A2B" stroke={INK} strokeWidth={9} />
    <rect x={-66} y={-112} width={132} height={96} rx={12} fill="#DFF6FF" stroke={INK} strokeWidth={7} />
    <rect x={-66} y={8} width={132} height={104} rx={12} fill="#A96F35" stroke={INK} strokeWidth={7} />
    <circle cx={58} cy={4} r={13} fill={YELLOW} stroke={INK} strokeWidth={6} />
  </g></Svg>);
const Toys: React.FC<{ x: number; y: number; frame: number }> = ({ x, y, frame }) => (
  <Svg><g transform={`translate(${x} ${y})`}>
    <ellipse cy={104} rx={190} ry={17} fill="#123" opacity={.18} />
    <circle cx={-104} cy={34} r={66} fill={CORAL} stroke={INK} strokeWidth={8} />
    <path d="M-168 10 Q-104 52 -40 8 M-104 -32 V100" fill="none" stroke="#FFFFFF" strokeWidth={10} opacity={.85} />
    <rect x={-8} y={6} width={92} height={92} rx={14} fill={YELLOW} stroke={INK} strokeWidth={8} transform={`rotate(${-6 + Math.sin(frame * .1) * 2} 38 52)`} />
    <text x={38} y={76} textAnchor="middle" fontFamily={EN} fontSize={62} fontWeight={700} fill={INK}>B</text>
    <g transform={`translate(132 18) rotate(${frame * .8})`}><circle r={42} fill={SKY} stroke={INK} strokeWidth={8} /><path d="M-42 0 H42 M0 -42 V42" stroke="#FFFFFF" strokeWidth={9} /></g>
  </g></Svg>);
const CarTeaser: React.FC<{ x: number; y: number; frame: number }> = ({ x, y, frame }) => (
  <Svg><g transform={`translate(${x} ${y + Math.sin(frame * .14) * 4})`}>
    <ellipse cy={112} rx={240} ry={18} fill="#123" opacity={.18} />
    <path d="M-228 62 L-198 -18 Q-188 -44 -140 -50 L-78 -118 Q-64 -134 -24 -134 H92 Q128 -132 158 -92 L206 -54 Q236 -42 234 6 L230 62Z" fill={CORAL} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M-58 -116 H8 V-56 H-104Z M26 -116 H88 Q112 -114 136 -82 L158 -56 H26Z" fill="#DFF6FF" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <circle cx={-132} cy={72} r={52} fill={INK} /><circle cx={-132} cy={72} r={24} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <circle cx={142} cy={72} r={52} fill={INK} /><circle cx={142} cy={72} r={24} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <circle cx={-132} cy={72} r={64} fill="none" stroke={YELLOW} strokeWidth={8} strokeDasharray="14 16" transform={`rotate(${frame * 1.2} -132 72)`} />
    <circle cx={142} cy={72} r={64} fill="none" stroke={YELLOW} strokeWidth={8} strokeDasharray="14 16" transform={`rotate(${-frame * 1.2} 142 72)`} />
  </g></Svg>);
/* 's از بالا پرواز می‌کند و به مالک می‌چسبد؛ قبل از فرود هیچ فرم غلطی ساخته نمی‌شود */
const FlyPoss: React.FC<{ g: number; at: number; x: number; y: number; t?: string; size?: number }> = ({ g, at, x, y, t = "'s", size = 92 }) => {
  const p = easeInOut(seg(g, at, at + 22));
  if (g < at) return null;
  return <Tok x={x + (1 - p) * 150} y={y - (1 - p) * 260 - Math.sin(p * Math.PI) * 60} t={t} c={TOBE} size={size} scale={g >= at + 22 ? emph(g, at + 22) : 1} op={seg(g, at, at + 6)} />;
};
const RejectTok: React.FC<{ g: number; at: number; x: number; y: number; t: string; size?: number }> = ({ g, at, x, y, t, size = 72 }) => {
  if (g < at) return null;
  const fall = seg(g, at + 16, at + 40) ** 2;
  return <Tok x={x + Math.sin((g - at) * 1.4) * 6 * (1 - seg(g, at, at + 18))} y={y - (1 - ease(seg(g, at, at + 16))) * 170 + fall * 330} t={t} c={AAN} size={size} op={seg(g, at, at + 6) * (1 - seg(g, at + 30, at + 44))} badge={g >= at + 14 && g < at + 34 ? '×' : undefined} rot={fall * 38} />;
};
const CountdownBar: React.FC<{ frame: number; from: number; to: number }> = ({ frame, from, to }) => <Countdown frame={frame} from={from} to={to} />;

export const ScenePart9: React.FC = () => {
  const frame = useCurrentFrame();
  const inR = (a: number, b: number) => frame >= a && frame < b;
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <Bg frame={frame} />
      {/* هوک: دو کارت هم‌اندازه، ذره‌بین با مکث برابر، بدون هایلایت/تیک/ضربدر */}
      {inR(B.hook, B.meaning) && <>
        <Title text="دفتر یک معلم یا معلم‌ها؟" from={0} />
        <Card x={248} y={780} w={392} h={300} size={58} enterAt={8} lines={[[{ ...own("teacher"), join: true }, poss("'s")], [thing('office')]]} />
        <Card x={648} y={780} w={392} h={300} size={58} enterAt={18} lines={[[{ ...own('teachers'), join: true }, poss("'")], [thing('office')]]} />
        {frame >= 127 && frame < 186 && <Magnifier x={355} y={738} frame={frame} op={seg(frame, 127, 135) * (1 - seg(frame, 178, 186))} />}
        {frame >= 186 && frame < 245 && <Magnifier x={760} y={738} frame={frame} op={seg(frame, 186, 194) * (1 - seg(frame, 237, 245))} />}
        <Chip text="آپاستروف قبل از s یا بعدش؟" y={1180} enterAt={157} />
        {frame >= 245 && <Chip text="کدوم دفتر معلم‌هاست؟" y={1335} bg="#FFFFFF" enterAt={245} />}
        <Mascot x={150} y={1420} frame={frame} scale={.5} emotion="confused" pose="shrug" />
      </>}
      {inR(B.meaning, B.kate) && <>
        <Title text="مالکیت آدم‌ها و حیوان‌ها" from={B.meaning} />
        <Svg><Person x={300} y={560} scale={1.05} skin="#FFD9B3" hair="#222" shirt={PINK} longHair /></Svg>
        <Scarf x={470} y={860} frame={frame} scale={.8} />
        <Dog x={640} y={700} frame={frame} scale={.95} />
        <Chip text="یک چیز مال کیه؟" y={1180} enterAt={B.meaning + 77} size={62} />
      </>}
      {inR(B.kate, B.jack) && <>
        <Title text="اول مالک، بعد چیز" from={B.kate} />
        <Svg><Person x={280} y={540} scale={1.0} skin="#FFD9B3" hair="#222" shirt={PINK} longHair /></Svg>
        <Scarf x={620} y={650} frame={frame} />
        <Stage y={1080} h={330} enterAt={B.kate + 22}>
          <Tok x={-185} y={-40} t="Kate" c={SUBJECT} />
          <FlyPoss g={frame} at={B.kate + 112} x={-66} y={-46} />
          <Tok x={105 + (1 - ease(seg(frame, B.kate + 190, B.kate + 214))) * 120} y={-40} t="scarf" c={NOUN} op={frame < B.kate + 52 ? 0 : 1} />
          <FaLine g={frame} at={B.kate + 78} text="روسریِ کیت" y={105} />
        </Stage>
        {frame >= B.kate + 214 && <Chip text="برعکس فارسی!" y={1360} enterAt={B.kate + 214} />}
      </>}
      {inR(B.jack, B.dog) && <>
        <Title text="اسم مشخص، بدون a و the" from={B.jack} />
        <Svg><Person x={280} y={540} scale={1.0} skin="#C68B59" hair="#222" shirt={SKY} /></Svg>
        <Shirt x={620} y={650} frame={frame} />
        <Stage y={1080} h={330} enterAt={B.jack + 14}>
          {frame < B.jack + 202 ? <>
            <Tok x={-185} y={-40} t="Jack" c={SUBJECT} />
            <FlyPoss g={frame} at={B.jack + 14} x={-66} y={-46} />
            <Tok x={105} y={-40} t="shirt" c={NOUN} />
            <FaLine g={frame} at={B.jack + 36} text="پیراهنِ جک" y={105} />
            <RejectTok g={frame} at={B.jack + 137} x={-300} y={-120} t="a" />
            <RejectTok g={frame} at={B.jack + 152} x={-300} y={30} t="the" size={62} />
          </> : frame < B.jack + 255 ? <>
            <Tok x={-268} y={-40} t="the" c={AAN} scale={emph(frame, B.jack + 202)} />
            <Tok x={-88} y={-40} t="teacher" c={SUBJECT} size={84} />
            <Tok x={92} y={-58} t="'s" c={TOBE} size={84} />
            <Tok x={228} y={-40} t="office" c={NOUN} size={84} />
            <FaLine g={frame} at={B.jack + 202} text="دفترِ یک معلم" y={105} />
          </> : <>
            <StageLine y={-78} parts={[{ ...own('Kate'), join: true }, poss("'s"), thing('scarf')]} size={76} />
            <StageLine y={28} parts={[{ ...own('Jack'), join: true }, poss("'s"), thing('shirt')]} size={76} />
            <RejectTok g={frame} at={B.jack + 255} x={-300} y={-78} t="the" size={56} />
            <RejectTok g={frame} at={B.jack + 270} x={-300} y={28} t="a" size={56} />
          </>}
        </Stage>
        {frame >= B.jack + 323 && <Chip text="Kate's و Jack's جاش رو گرفتن" y={1360} enterAt={B.jack + 323} />}
      </>}
      {inR(B.dog, B.plural) && <>
        <Title text="حیوان هم همین‌طور" from={B.dog} />
        <Dog x={448} y={650} frame={frame} scale={1.15} />
        <Stage y={1080} h={330} enterAt={B.dog + 29}>
          <Tok x={-312} y={-40} t="the" c={AAN} scale={frame >= B.dog + 70 ? emph(frame, B.dog + 70) : 1} />
          <Tok x={-112} y={-40} t="dog" c={SUBJECT} />
          <FlyPoss g={frame} at={B.dog + 40} x={-22} y={-46} />
          <Tok x={135} y={-40} t="tail" c={NOUN} />
          <FaLine g={frame} at={B.dog + 52} text="دمِ سگ" y={105} />
        </Stage>
        {frame >= B.dog + 70 && <Chip text="the = همون سگ مشخص" y={1360} enterAt={B.dog + 70} />}
      </>}
      {inR(B.plural, B.contrast) && <>
        <Title text="جواب سؤال اول" from={B.plural} />
        <PeopleRow frame={frame} y={540} items={[{ at: B.plural + 37, x: 250 }, { at: B.plural + 49, x: 448 }, { at: B.plural + 61, x: 646 }]} />
        <Stage y={1080} h={330} enterAt={B.plural + 37}>
          <Tok x={-150} y={-40} t="teachers" c={SUBJECT} size={84} />
          <RejectTok g={frame} at={B.plural + 112} x={72} y={-120} t="s" size={80} />
          <FlyPoss g={frame} at={B.plural + 152} x={78} y={-72} t="'" size={96} />
          <Tok x={230} y={-40} t="office" c={NOUN} size={84} op={frame < B.plural + 225 ? .35 : 1} />
          <FaLine g={frame} at={B.plural + 258} text="دفتر معلم‌ها" y={105} />
        </Stage>
        {frame >= B.plural + 152 && frame < B.plural + 258 && <Chip text="فقط آپاستروف، بعد از s" y={1360} enterAt={B.plural + 152} />}
      </>}
      {inR(B.contrast, B.distinction) && <>
        <Title text="جای آپاستروف رو ببین" from={B.contrast} />
        <PeopleRow frame={frame} y={500} scale={.78} badges={false} items={[{ at: B.contrast + 68, x: 248 }]} />
        <PeopleRow frame={frame} y={500} scale={.78} badges={false} items={[{ at: B.contrast + 68, x: 548 }, { at: B.contrast + 78, x: 648 }, { at: B.contrast + 88, x: 748 }]} />
        <Card x={248} y={980} w={392} h={300} size={58} enterAt={B.contrast} lines={[[{ ...own('teacher'), join: true }, poss("'s")], [thing('office')]]} fa="یک معلم" />
        <Card x={648} y={980} w={392} h={300} size={58} enterAt={B.contrast + 10} lines={[[{ ...own('teachers'), join: true }, poss("'")], [thing('office')]]} fa="چند معلم" />
        {frame >= B.contrast + 170 && frame < B.contrast + 215 && <Magnifier x={355} y={938} frame={frame} />}
        {frame >= B.contrast + 215 && <Magnifier x={760} y={938} frame={frame} />}
        {frame >= B.contrast + 215 && <><SoundWave frame={frame} from={B.contrast + 215} x={248} y={1245} /><SoundWave frame={frame} from={B.contrast + 215} x={648} y={1245} />
        <Chip text="صداشون یکیه؛ فرق توی نوشتنه" y={1395} enterAt={B.contrast + 240} /></>}
      </>}
      {inR(B.distinction, B.children) && <>
        <Title text="این 's یعنی is یا مالکیت؟" from={B.distinction} />
        <Svg><Person x={280} y={540} scale={1.0} skin="#FFD9B3" hair="#222" shirt={PINK} longHair /></Svg>
        {frame < B.distinction + 303 ? <Scarf x={620} y={650} frame={frame} scale={.001} /> : <Scarf x={620} y={650} frame={frame} />}
        <Stage y={1080} h={360} enterAt={B.distinction + 83}>
          <Tok x={-190} y={-70} t="Kate" c={SUBJECT} />
          <Tok x={-52} y={-88} t="'s" c={TOBE} scale={frame >= B.distinction + 175 && frame < B.distinction + 303 ? emph(frame, B.distinction + 175) : frame >= B.distinction + 426 ? emph(frame, B.distinction + 426) : 1} />
          {frame < B.distinction + 303
            ? <Tok x={150} y={-70} t="happy" c={NOUN} />
            : <Tok x={150} y={-70} t="scarf" c={NOUN} scale={emph(frame, B.distinction + 303)} />}
          {frame >= B.distinction + 83 && frame < B.distinction + 303 && <StageLine y={42} parts={[own('Kate'), vb('is'), thing('happy')]} size={72} />}
          <FaLine g={frame} at={B.distinction + 146} text={frame < B.distinction + 303 ? 'کیت خوشحاله؛ جمله کامله' : 'روسری مال کیه؛ جمله نیست'} y={122} />
        </Stage>
        {frame >= B.distinction + 175 && frame < B.distinction + 303 && <Chip text="صفت happy: 's یعنی is" y={1360} enterAt={B.distinction + 175} />}
        {frame >= B.distinction + 426 && <Chip text="اسم scarf: 's مالکیته" y={1360} enterAt={B.distinction + 426} />}
      </>}
      {inR(B.children, B.decision) && <>
        <Title text="جمعِ بدون s" from={B.children} />
        <PeopleRow frame={frame} y={560} scale={.8} items={[{ at: B.children, x: 280 }, { at: B.children + 12, x: 448 }, { at: B.children + 24, x: 616 }]} />
        <Prop kind="book" x={448} y={850} frame={frame} scale={.8} />
        <Stage y={1120} h={320} enterAt={B.children}>
          <Tok x={-150} y={-40} t="children" c={SUBJECT} size={84} />
          {frame >= B.children + 73 && frame < B.children + 140 && <ScanBeam frame={frame} from={B.children + 73} dur={52} y={1080} x0={210} x1={520} />}
          <FlyPoss g={frame} at={B.children + 115} x={92} y={-58} size={84} />
          <Tok x={268} y={-40} t="books" c={NOUN} size={84} op={frame < B.children + 150 ? .35 : 1} />
          <FaLine g={frame} at={B.children + 200} text="کتاب‌های بچه‌ها" y={100} />
        </Stage>
        {frame >= B.children + 73 && frame < B.children + 140 && <Chip text="آخرش s نداره" y={1400} enterAt={B.children + 73} />}
      </>}
      {inR(B.decision, B.trap1) && <>
        <Title text="تصمیم دومرحله‌ای" from={B.decision} />
        <Chip text="مالک آدم یا حیوانه؟" y={620} size={64} enterAt={B.decision + 23} bg="#FFFFFF" />
        {frame >= B.decision + 64 && <Chip text="اول: مفرد یا جمع؟" y={790} size={64} enterAt={B.decision + 64} />}
        {frame >= B.decision + 109 && <Card x={448} y={1010} w={760} h={190} size={72} enterAt={B.decision + 109} lines={[[{ ...own('Kate'), join: true }, poss("'s"), thing('scarf')]]} fa="مفرد: آپاستروف و s" />}
        {frame >= B.decision + 185 && <Chip text="جمع؟ حرف آخرش رو ببین" y={1215} size={56} enterAt={B.decision + 185} bg="#FFFFFF" />}
        {frame >= B.decision + 238 && <Card x={248} y={1395} w={392} h={170} size={54} enterAt={B.decision + 238} lines={[[{ ...own('teachers'), join: true }, poss("'")]]} fa="آخرش s ← فقط آپاستروف" faSize={40} />}
        {frame >= B.decision + 285 && <Card x={648} y={1395} w={392} h={170} size={54} enterAt={B.decision + 285} lines={[[{ ...own('children'), join: true }, poss("'s")]]} fa="بدون s: آپاستروف و s" faSize={40} />}
      </>}
      {inR(B.trap1, B.trap2) && <>
        <Title text="دام امتحانی ۱" from={B.trap1} />
        <Scarf x={448} y={640} frame={frame} />
        <Stage y={1060} h={340} enterAt={B.trap1 + 29}>
          <Tok x={-190} y={-40} t="Kate" c={SUBJECT} />
          {frame < B.trap1 + 169
            ? <Tok x={-40} y={-40} t="s" c={TOBE} badge={frame >= B.trap1 + 66 ? '×' : undefined} />
            : <><FlyPoss g={frame} at={B.trap1 + 169} x={-58} y={-72} t="'" size={100} /><Tok x={-18} y={-40} t="s" c={TOBE} /></>}
          <Tok x={165} y={-40} t="scarf" c={NOUN} />
          <FaLine g={frame} at={B.trap1 + 90} text="صداش یکیه؛ نوشتنش فرق داره" y={105} />
        </Stage>
        {frame >= B.trap1 + 169 && <Chip text="آپاستروف بین Kate و s" y={1360} enterAt={B.trap1 + 190} />}
      </>}
      {inR(B.trap2, B.ex1) && <>
        <Title text="دام امتحانی ۲" from={B.trap2} />
        <PeopleRow frame={frame} y={540} items={[{ at: B.trap2, x: 280 }, { at: B.trap2 + 10, x: 448 }, { at: B.trap2 + 20, x: 616 }]} />
        <Stage y={1080} h={330} enterAt={B.trap2}>
          <Tok x={-170} y={-40} t="teachers" c={SUBJECT} size={80} />
          {frame < B.trap2 + 112
            ? <Tok x={62} y={-58} t="'s" c={TOBE} size={80} badge={frame >= B.trap2 + 36 ? '×' : undefined} />
            : <Tok x={58} y={-72} t="'" c={TOBE} size={92} scale={emph(frame, B.trap2 + 112)} />}
          <Tok x={225} y={-40} t="office" c={NOUN} size={80} />
          <FaLine g={frame} at={B.trap2 + 42} text="teachers خودش s داره" y={105} />
        </Stage>
        {frame >= B.trap2 + 112 && <Chip text="s تازه نمیاریم" y={1360} enterAt={B.trap2 + 112} />}
      </>}
      {inR(B.ex1, B.ex2) && <>
        <Title text="نوبت توئه" from={B.ex1} />
        <PeopleRow frame={frame} y={540} badges={false} items={[{ at: B.ex1 + 19, x: 350 }, { at: B.ex1 + 31, x: 546 }]} />
        <CountdownBar frame={frame} from={B.ex1a - 75} to={B.ex1a} />
        <Stage y={1060} h={340} enterAt={B.ex1 + 65}>
          <Tok x={-195} y={-55} t="parents" c={SUBJECT} size={84} />
          {frame < B.ex1a
            ? <BlankDash x={28} y={-55} w={92} />
            : <Tok x={30} y={-88} t="'" c={TOBE} size={104} scale={emph(frame, B.ex1a + 8)} />}
          <Tok x={205} y={-55} t="room" c={NOUN} size={84} />
          <FaLine g={frame} at={B.ex1 + 19} text="اتاق پدر و مادرها" y={95} />
          {frame >= B.ex1 + 137 && frame < B.ex1a && <ScanBeam frame={frame} from={B.ex1 + 150} dur={60} y={1005} x0={180} x1={430} />}
        </Stage>
        {frame < B.ex1a
          ? <Options frame={frame} opts={["'", "'s"]} chooseAt={B.ex1a} correct={0} y={1360} enterAt={B.ex1 + 137} />
          : <Chip text="آفرین! فقط آپاستروف بعد از s" y={1360} enterAt={B.ex1a + 37} bg="#B9F6CA" />}
        {frame >= B.ex1a && <Confetti frame={frame} from={B.ex1a + 8} />}
      </>}
      {inR(B.ex2, B.summary) && <>
        <Title text="یکی دیگه" from={B.ex2} />
        <PeopleRow frame={frame} y={520} scale={.8} items={[{ at: B.ex2 + 14, x: 280 }, { at: B.ex2 + 26, x: 448 }, { at: B.ex2 + 38, x: 616 }]} />
        <Toys x={448} y={800} frame={frame} />
        <CountdownBar frame={frame} from={B.ex2a - 75} to={B.ex2a} />
        <Stage y={1120} h={320} enterAt={B.ex2 + 56}>
          <Tok x={-180} y={-45} t="children" c={SUBJECT} size={82} />
          {frame < B.ex2a
            ? <BlankDash x={58} y={-45} w={104} />
            : <Tok x={62} y={-52} t="'s" c={TOBE} size={82} scale={emph(frame, B.ex2a + 8)} />}
          <Tok x={225} y={-45} t="toys" c={NOUN} size={82} />
          <FaLine g={frame} at={B.ex2 + 14} text="اسباب‌بازی‌های بچه‌ها" y={95} />
          {frame >= B.ex2 + 101 && frame < B.ex2a && <ScanBeam frame={frame} from={B.ex2 + 120} dur={60} y={1075} x0={180} x1={500} />}
        </Stage>
        {frame < B.ex2a
          ? <Options frame={frame} opts={["'", "'s"]} chooseAt={B.ex2a} correct={1} y={1410} enterAt={B.ex2 + 101} />
          : <Chip text="درسته! children آخرش s نداره" y={1410} enterAt={B.ex2a + 53} bg="#B9F6CA" />}
        {frame >= B.ex2a && <Confetti frame={frame} from={B.ex2a + 8} />}
      </>}
      {inR(B.summary, B.comment) && <>
        <Title text="جمع‌بندی" from={B.summary} />
        {frame >= B.summary + 20 && <Card x={448} y={640} w={800} h={220} size={80} enterAt={B.summary + 20} lines={[[{ ...own('Kate'), join: true }, poss("'s"), thing('scarf')]]} fa="مفرد: آپاستروف و s" />}
        {frame >= B.summary + 133 && <Card x={448} y={920} w={800} h={220} size={76} enterAt={B.summary + 133} lines={[[{ ...own('teachers'), join: true }, poss("'"), thing('office')]]} fa="جمعِ آخرش s: فقط آپاستروف" />}
        {frame >= B.summary + 225 && <Card x={448} y={1200} w={800} h={220} size={72} enterAt={B.summary + 225} lines={[[{ ...own('children'), join: true }, poss("'s"), thing('books')]]} fa="جمعِ بدون s: آپاستروف و s" />}
      </>}
      {inR(B.comment, B.close) && <>
        <Title text="توی کامنت بنویس" from={B.comment} />
        <PeopleRow frame={frame} y={560} items={[{ at: B.comment + 39, x: 280 }, { at: B.comment + 51, x: 448 }, { at: B.comment + 63, x: 616 }]} />
        <Door x={448} y={845} frame={frame} scale={.62} />
        <Stage y={1150} h={300} enterAt={B.comment + 85}>
          <Tok x={-185} y={-40} t="students" c={SUBJECT} size={82} />
          <BlankDash x={42} y={-40} w={110} />
          <Tok x={225} y={-40} t="office" c={NOUN} size={82} />
          <FaLine g={frame} at={B.comment + 39} text="دفتر دانش‌آموزها" y={92} />
        </Stage>
        <Chip text="آپاستروف کجا می‌شینه؟" y={1410} enterAt={B.comment + 85} />
      </>}
      {frame >= B.close && <>
        <Title text="قسمت بعد: مالکیت چیزها" from={B.close} />
        <CarTeaser x={448} y={700} frame={frame} />
        <Chip text="of" y={980} size={84} enterAt={B.close + 19} bg="#B2DFDB" />
        {frame >= B.close + 67 && <Chip text="چرخ‌های ماشین رو اونجا می‌گیم" y={1120} enterAt={B.close + 67} bg="#FFFFFF" />}
        <div style={{ position: 'absolute', left: CX + 30, top: 1255, transform: 'translate(-50%,-50%)', fontFamily: EN, fontSize: 76, fontWeight: 700, color: '#FFFFFF', background: INK, border: `7px solid ${YELLOW}`, borderRadius: 999, padding: '6px 44px 14px', direction: 'ltr', whiteSpace: 'nowrap', zIndex: 40, opacity: seg(frame, B.close + 67, B.close + 79) }}>@Prospect.pro</div>
        {frame >= B.close + 127 && frame < B.close + 153 && <Chip text="لایک و فالو یادت نره" y={1395} enterAt={B.close + 127} />}
        {frame >= B.close + 153 && <Chip text="می‌بینمت!" y={1395} size={76} enterAt={B.close + 153} bg="#B9F6CA" />}
        <Mascot x={118} y={1420} frame={frame} scale={.46} emotion="happy" pose="point" />
      </>}
    </AbsoluteFill>
  );
};
