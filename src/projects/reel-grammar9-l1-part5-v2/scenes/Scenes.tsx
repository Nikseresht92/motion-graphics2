import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { BRIGHT_PALETTE, MascotCharacter, rangeMap } from '../../../engine';
import { G9P5V2_BEATS as B } from '../storyboard';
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
const pop = (g: number, at: number) => 0.92 + seg(g, at, at + 10) * 0.11 - seg(g, at + 10, at + 20) * 0.03;
/* تأکید پسوند: چسبیده و کاملاً مات، فقط مقیاس؛ هرگز جدا/شبحی با فاصله دیده نمی‌شود. */
const emph = (g: number, at: number) => 1 + (1 - seg(g, at, at + 14)) * 0.22;
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>{children}</svg>);
/* مسکات کامل داخل قاب: نیم‌پهنای بدن ~۱۸۰×مقیاس؛ x=۱۵۰ و مقیاس ۰٫۶۲ یعنی لبه چپ ~۳۸. */
const Mascot: React.FC<{ x: number; y: number; frame: number; scale?: number; emotion?: string; pose?: string }> = ({ x, y, frame, scale = .62, emotion = 'happy', pose = 'point' }) => (
  <Svg><ellipse cx={x} cy={y + 6} rx={100 * scale} ry={16} fill="#123" opacity={.25} />
    <MascotCharacter x={x} y={y + Math.sin(frame * .16) * 6} scale={scale} frame={frame + 40} emotion={emotion as never} pose={pose as never} look="center" hoodieColor={AAN} /></Svg>);
type P = { t: string; c?: string; join?: boolean; ring?: boolean; strike?: boolean; scale?: number; blank?: boolean };
const Row: React.FC<{ parts: P[]; size?: number; maxW?: number }> = ({ parts, size = 118, maxW = 766 }) => {
  const units = parts.reduce((n, p) => n + (p.blank ? 1.51 : p.t.length * 0.60) + (p.join ? 0 : 0.36), 0);
  const fit = Math.min(size, Math.floor((maxW - 20) / Math.max(1, units)));
  return (
  <div dir="ltr" style={{ fontFamily: EN, fontSize: fit, fontWeight: 700, lineHeight: 1.15, whiteSpace: 'nowrap', maxWidth: maxW }}>
    {parts.map((p, i) => p.blank ? (
      <span key={i} style={{ display: 'inline-block', width: '1.15em', height: '.92em', verticalAlign: 'baseline', border: `8px dashed ${QUESTION}`, borderRadius: 16, marginRight: i < parts.length - 1 && !p.join ? '.36em' : 0 }}>&nbsp;</span>
    ) : (
      <span key={i} style={{ color: p.c ?? NOUN, display: 'inline-block', transform: `scale(${p.scale ?? 1})`, transformOrigin: 'left center', marginRight: i < parts.length - 1 && !p.join ? '.36em' : 0, outline: p.ring ? `8px solid ${SUFFIX}` : 'none', outlineOffset: 3, borderRadius: p.ring ? 14 : 0, textDecoration: p.strike ? 'line-through' : undefined, textDecorationColor: CORAL, textDecorationThickness: 11 }}>{p.t}</span>
    ))}
  </div>); };
/* همه کارت‌ها چپ ریل اکشن اینستاگرام می‌مانند: x + w/2 ≤ ۹۰۰. */
const Card: React.FC<{ parts: P[]; fa?: string; y?: number; x?: number; size?: number; scale?: number; ring?: string; w?: number; cross?: boolean; opacity?: number; h?: number }> =
  ({ parts, fa, y = 980, x = 475, size = 118, scale = 1, ring, w = 820, cross, opacity = 1, h }) => {
    const frame = useCurrentFrame();
    const bob = Math.sin(frame * .075 + y * .01) * 4;
    return (
    <div style={{ position: 'absolute', left: x, top: y + bob, width: w, height: h, boxSizing: 'border-box', opacity, transform: `translate(-50%,-50%) scale(${scale})`, background: '#fff', border: `10px solid ${ring ?? INK}`, borderRadius: 48, boxShadow: ring ? `0 0 0 8px ${ring},14px 14px 0 rgba(16,35,63,.5)` : '14px 14px 0 rgba(16,35,63,.5)', padding: '22px 18px 18px', textAlign: 'center', zIndex: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <Row parts={parts} size={size} maxW={w - 64} />
      {fa && <div style={{ fontFamily: FONT, fontSize: Math.min(60, Math.floor((w - 84) / Math.max(1, (fa?.length ?? 1) * 0.54))), fontWeight: 800, color: INK, direction: 'rtl', marginTop: 4, whiteSpace: 'nowrap' }}>{fa}</div>}
      {cross && <div style={{ position: 'absolute', right: 26, top: -42, width: 104, height: 104, borderRadius: '50%', background: CORAL, color: '#fff', fontFamily: EN, fontSize: 82, fontWeight: 900, lineHeight: '96px', border: `8px solid ${INK}`, zIndex: 25, transform: `scale(${1 + Math.sin(frame * .22 + y) * .07}) rotate(${Math.sin(frame * .16 + y) * 5}deg)` }}>×</div>}
    </div>); };
const Chip: React.FC<{ text: string; y?: number; x?: number; bg?: string; size?: number; border?: string; scale?: number }> =
  ({ text, y = 1240, x = 485, bg = YELLOW, size = 60, border, scale = 1 }) => {
    const frame = useCurrentFrame();
    return (
    <div style={{ position: 'absolute', left: x, top: y + Math.sin(frame * .11 + x * .01) * 5, transform: `translate(-50%,-50%) scale(${scale}) rotate(${Math.sin(frame * .07 + x) * 1.2}deg)`, background: bg, color: INK, border: `8px solid ${border ?? INK}`, borderRadius: 999, padding: '8px 30px 14px', fontFamily: FONT, fontSize: Math.min(size, Math.floor(700 / Math.max(1, text.length * 0.54))), fontWeight: 900, direction: 'rtl', whiteSpace: 'nowrap', maxWidth: 780, boxShadow: '10px 10px 0 rgba(16,35,63,.4)', zIndex: 35 }}>{text}</div>); };
const Title: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  return (
  <div style={{ position: 'absolute', top: 260 + Math.sin(frame * .09) * 4, right: 186, maxWidth: 820, transform: `rotate(${-2 + Math.sin(frame * .06) * 1.1}deg) scale(${1 + Math.sin(frame * .12) * .012})`, direction: 'rtl', fontFamily: FONT, fontSize: Math.min(96, Math.floor(740 / Math.max(1, text.length * 0.54))), lineHeight: 1.22, fontWeight: 900, color: INK, background: '#fff', border: `9px solid ${INK}`, borderRadius: 36, padding: '8px 48px 16px', boxShadow: `14px 14px 0 ${CORAL}`, whiteSpace: 'nowrap', zIndex: 30 }}>{text}</div>); };
const Classroom: React.FC = () => {
  const frame = useCurrentFrame();
  return (<Svg>
  <rect x={44} y={392} width={848} height={348} rx={38} fill="#123B2A" stroke="#8A5A2B" strokeWidth={18} />
  <rect x={84} y={428} width={768} height={274} rx={24} fill="#175C3A" />
  {[0,1,2,3,4,5].map(i => { const x=145+i*132; const y=468+((i*53)%190); const r=13+Math.sin(frame*.18+i*1.7)*4;
    return <path key={i} d={`M${x} ${y-r} L${x+r*.28} ${y-r*.28} L${x+r} ${y} L${x+r*.28} ${y+r*.28} L${x} ${y+r} L${x-r*.28} ${y+r*.28} L${x-r} ${y} L${x-r*.28} ${y-r*.28}Z`} fill="#FFFFFF" opacity={.34+Math.sin(frame*.16+i)*.14}/>; })}
  <path d={`M128 664 Q300 ${632+Math.sin(frame*.12)*10} 470 662 T812 650`} fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={.28}/>
  <rect x={68} y={740} width={808} height={28} rx={14} fill="#E8A33D" stroke={INK} strokeWidth={6} />
</Svg>); };
const Wave: React.FC<{ x: number; y: number; frame: number; color?: string }> = ({ x, y, frame, color = AAN }) => (
  <Svg>{[0, 1, 2, 3, 4].map(i => { const h = 34 + Math.abs(Math.sin(frame * .22 + i)) * 74; return <rect key={i} x={x - 88 + i * 40} y={y - h / 2} width={22} height={h} rx={11} fill={color} stroke={INK} strokeWidth={4} />; })}</Svg>);
const Person: React.FC<{ x: number; y: number; scale?: number; skin: string; hair: string; shirt: string; longHair?: boolean; small?: boolean }> =
  ({ x, y, scale = 1, skin, hair, shirt, longHair, small }) => {
    const r = small ? 42 : 52;
    return <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {longHair && <path d={`M${-r} ${-r * .2} Q${-r - 18} ${r * 1.7} ${-r * .55} ${r * 1.95} L${r * .55} ${r * 1.95} Q${r + 18} ${r * 1.7} ${r} ${-r * .2} Q0 ${-r * 1.25} ${-r} ${-r * .2}Z`} fill={hair} />}
      <path d={`M${-r * .42} ${r * 2.45} L${-r * .5} ${r * 3.55} M${r * .42} ${r * 2.45} L${r * .5} ${r * 3.55}`} stroke="#243B6B" strokeWidth={24} strokeLinecap="round" />
      <ellipse cx={-r * .58} cy={r * 3.68} rx={30} ry={13} fill={INK} /><ellipse cx={r * .58} cy={r * 3.68} rx={30} ry={13} fill={INK} />
      <path d={`M${-r * .95} ${r * 2.55} L${-r * .72} ${r * .95} Q0 ${r * .62} ${r * .72} ${r * .95} L${r * .95} ${r * 2.55} Q0 ${r * 2.82} ${-r * .95} ${r * 2.55}Z`} fill={shirt} stroke={INK} strokeWidth={6} />
      <path d={`M${-r * .82} ${r * 1.25} Q${-r * 1.35} ${r * 1.9} ${-r * 1.08} ${r * 2.45} M${r * .82} ${r * 1.25} Q${r * 1.35} ${r * 1.9} ${r * 1.08} ${r * 2.45}`} fill="none" stroke={skin} strokeWidth={20} strokeLinecap="round" />
      <rect x={-15} y={r * .72} width={30} height={34} rx={10} fill={skin} stroke={INK} strokeWidth={5} />
      <circle r={r} fill={skin} stroke={INK} strokeWidth={7} />
      {!longHair && <path d={`M${-r} ${-r * .12} A${r} ${r} 0 0 1 ${r} ${-r * .12} Q0 ${-r * .82} ${-r} ${-r * .12}Z`} fill={hair} />}
      <circle cx={-r * .32} cy={r * .08} r={6} fill={INK} /><circle cx={r * .32} cy={r * .08} r={6} fill={INK} />
      <path d={`M${-r * .3} ${r * .42} q${r * .3} ${r * .28} ${r * .6} 0`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    </g>;
  };
/* نفر اول ثابت می‌ماند؛ نفرهای بعدی وارد می‌شوند و کل گروه جابه‌جا نمی‌شود. */
const PeopleRow: React.FC<{ frame: number; enters: number[]; y?: number; kind?: string }> = ({ frame, enters, y = 465, kind = 'student' }) => {
  const xs = [240, 425, 600, 760];
  const skins = ['#FFD9B3', '#C68B59', '#FFD9B3', '#8D5524']; const shirts = [SKY, PINK, YELLOW, GREEN];
  return <Svg><path d="M70 680h800" stroke={INK} strokeWidth={8} strokeLinecap="round" opacity={.55} />
    {enters.map((at, i) => frame >= at && (
      <g key={i} opacity={seg(frame, at, at + 8)}>
        <Person x={xs[i]} y={y + (1 - seg(frame, at, at + 14)) * 26 + Math.sin(frame * .17 + i * 1.35) * 7} scale={(kind === 'child' ? 1.06 : 1.26) * (0.8 + seg(frame, at, at + 14) * 0.2)}
          skin={skins[i]} hair="#222" shirt={shirts[i]} longHair={kind === 'woman' || (kind !== 'man' && i === 1)} small={kind === 'child'} />
      </g>))}
  </Svg>;
};
const Prop: React.FC<{ kind: string; x: number; y: number; frame: number; scale?: number }> = ({ kind, x, y, frame, scale = 1 }) => {
  const bob = Math.sin(frame * .13 + x) * 10;
  return <Svg><g transform={`translate(${x} ${y + bob}) rotate(${Math.sin(frame * .07 + x) * 2.2}) scale(${scale})`}>
    {kind === 'computer' && <><rect x={-112} y={-92} width={224} height={150} rx={16} fill={INK} /><rect x={-96} y={-76} width={192} height={118} rx={8} fill="#DFF6FF" /><path d="M-72-48h84M-72-18h128M-72 12h60" stroke={SKY} strokeWidth={11} strokeLinecap="round" /><circle cx={66} cy={-48} r={13} fill={YELLOW} stroke={INK} strokeWidth={5} /><path d="M0 58v34M-58 104h116" stroke={INK} strokeWidth={13} strokeLinecap="round" /><rect x={-118} y={112} width={236} height={34} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={7} />{[-84, -42, 0, 42, 84].map(xx => <rect key={xx} x={xx - 15} y={121} width={30} height={15} rx={5} fill="#B9D9EA" />)}<ellipse cx={158} cy={128} rx={30} ry={20} fill="#FFFFFF" stroke={INK} strokeWidth={7} /><path d="M158 108v16" stroke={INK} strokeWidth={6} /></>}
    {kind === 'apple' && <><path d="M0-45 C-70-95-125-20-95 55 C-70 115-20 105 0 82 C20 105 70 115 95 55 C125-20 70-95 0-45Z" fill={CORAL} stroke={INK} strokeWidth={8} /><path d="M0-48 Q8-92 42-105" fill="none" stroke="#6B3410" strokeWidth={11} strokeLinecap="round" /><ellipse cx={52} cy={-82} rx={42} ry={20} fill={GREEN} stroke={INK} strokeWidth={6} transform="rotate(-24 52 -82)" /></>}
    {kind === 'orange' && <><circle r={92} fill="#FF8A00" stroke={INK} strokeWidth={8} /><ellipse cx={38} cy={-88} rx={44} ry={20} fill={GREEN} stroke={INK} strokeWidth={6} transform="rotate(-22 38 -88)" /><circle cx={-30} cy={-18} r={7} fill="#D96C00" /><circle cx={28} cy={34} r={7} fill="#D96C00" /></>}
    {kind === 'eraser' && <g transform="rotate(-10)"><rect x={-150} y={-62} width={300} height={124} rx={30} fill="#FF8FAB" stroke={INK} strokeWidth={9} /><path d="M-150-32a30 30 0 0 1 30-30h52v124h-52a30 30 0 0 1-30-30Z" fill="#FFFFFF" stroke={INK} strokeWidth={7} /><path d="M28-62h84l38 62-38 62H28Z" fill="#007F73" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d="M52-34h44M52 0h58M52 34h44" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={.85} /><path d="M-118 34h34" stroke="#E56B8C" strokeWidth={9} strokeLinecap="round" /><circle cx={-168} cy={82} r={10} fill="#FF8FAB" stroke={INK} strokeWidth={4} /><circle cx={-128} cy={100} r={7} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><circle cx={-88} cy={84} r={6} fill="#FF8FAB" stroke={INK} strokeWidth={4} /></g>}
    {kind === 'book' && <><path d="M-88-68 Q-42-88 0-64 Q42-88 88-68 V78 Q42 58 0 82 Q-42 58-88 78Z" fill="#fff" stroke={INK} strokeWidth={8} /><line x1={0} y1={-64} x2={0} y2={82} stroke={INK} strokeWidth={6} /><path d="M-64-36q28-10 48 2M16-34q20-12 48-2" stroke={SKY} strokeWidth={7} fill="none" /></>}
    {kind === 'box' && <><path d="M-95-38 L0-90 L95-38 V74 L0 120 L-95 74Z" fill="#E8A33D" stroke={INK} strokeWidth={8} /><path d="M-95-38 L0 12 L95-38M0 12v108" fill="none" stroke={INK} strokeWidth={7} /></>}
    {kind === 'class' && <><rect x={-150} y={-108} width={300} height={168} rx={18} fill="#175C3A" stroke="#8A5A2B" strokeWidth={14} /><path d="M-112-62h150M-112-22h196M-112 18h104" stroke="#FFFFFF" strokeWidth={11} strokeLinecap="round" opacity={.85} /><circle cx={104} cy={-58} r={30} fill="#FFFFFF" stroke={INK} strokeWidth={7} /><path d="M104-58V-78M104-58l16 10" stroke={INK} strokeWidth={7} strokeLinecap="round" /><path d="M-128 108h96l-14 34h-68ZM32 108h96l-14 34H46Z" fill={YELLOW} stroke={INK} strokeWidth={7} strokeLinejoin="round" /></>}
    {kind === 'watch' && <><rect x={-50} y={-158} width={100} height={316} rx={28} fill={AAN} stroke={INK} strokeWidth={8} /><rect x={-62} y={-168} width={124} height={44} rx={20} fill="none" stroke={INK} strokeWidth={11} /><line x1={0} y1={-168} x2={0} y2={-128} stroke={INK} strokeWidth={9} strokeLinecap="round" />{[-104, -76, 76, 104, 132].map(yy => (<circle key={yy} cx={0} cy={yy} r={9} fill="#FFFFFF" stroke={INK} strokeWidth={5} />))}<rect x={-50} y={-52} width={100} height={18} fill="#00695C" /><rect x={-50} y={34} width={100} height={18} fill="#00695C" /><circle r={94} fill="#fff" stroke={INK} strokeWidth={11} /><circle r={76} fill="none" stroke="#D8E6F2" strokeWidth={6} />{[0, 90, 180, 270].map(a => (<line key={a} x1={Math.cos(a * Math.PI / 180) * 60} y1={Math.sin(a * Math.PI / 180) * 60} x2={Math.cos(a * Math.PI / 180) * 72} y2={Math.sin(a * Math.PI / 180) * 72} stroke={INK} strokeWidth={8} strokeLinecap="round" />))}<rect x={94} y={-16} width={24} height={32} rx={8} fill={YELLOW} stroke={INK} strokeWidth={6} /><path d="M0 0V-56M0 0l42 26" stroke={INK} strokeWidth={10} strokeLinecap="round" /><circle r={10} fill={CORAL} /></>}
    {kind === 'bus' && <><rect x={-125} y={-78} width={250} height={145} rx={28} fill={YELLOW} stroke={INK} strokeWidth={8} /><rect x={-102} y={-55} width={58} height={48} fill="#DFF6FF" stroke={INK} strokeWidth={5} /><rect x={-28} y={-55} width={58} height={48} fill="#DFF6FF" stroke={INK} strokeWidth={5} /><rect x={46} y={-55} width={58} height={48} fill="#DFF6FF" stroke={INK} strokeWidth={5} /><circle cx={-72} cy={76} r={27} fill={INK} /><circle cx={76} cy={76} r={27} fill={INK} /></>}
    {kind === 'city' && <><path d="M-150 118h300" stroke={INK} strokeWidth={10} strokeLinecap="round" /><rect x={-132} y={-28} width={76} height={146} fill={SKY} stroke={INK} strokeWidth={7} /><rect x={-42} y={-118} width={88} height={236} fill={YELLOW} stroke={INK} strokeWidth={7} /><rect x={60} y={-62} width={76} height={180} fill={PINK} stroke={INK} strokeWidth={7} /><path d="M-140-28h92M-52-118h108M52-62h92" stroke={INK} strokeWidth={12} strokeLinecap="round" />{[-108, -76, -16, 16, 84, 112].map((xx, i) => (<rect key={i} x={xx} y={i % 2 ? 18 : -66} width={22} height={28} fill="#FFFFFF" stroke={INK} strokeWidth={4} />))}<rect x={-14} y={58} width={30} height={60} fill={INK} /></>}
    {kind === 'umbrella' && <><path d="M-125 20 A125 125 0 0 1 125 20 Q82-8 42 20 Q0-8-42 20 Q-82-8-125 20Z" fill={SUFFIX} stroke={INK} strokeWidth={8} /><path d="M0-104v190q0 42-48 34" fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" /></>}
    {kind === 'dish' && <><ellipse cx={0} cy={18} rx={128} ry={42} fill="#FFFFFF" stroke={INK} strokeWidth={8} /><ellipse cx={0} cy={8} rx={86} ry={28} fill="#DFF6FF" stroke={INK} strokeWidth={6} /><path d="M-128 18 Q0 92 128 18" fill="none" stroke={INK} strokeWidth={8} /></>}
  </g></Svg>;
};
/* شیء اول ثابت؛ شیءهای بعدی در جای خودشان وارد می‌شوند. */
const PropRow: React.FC<{ kind: string; frame: number; enters: number[]; y?: number; scale?: number; xs?: number[] }> = ({ kind, frame, enters, y = 565, scale = 1.15, xs }) => {
  const pos = xs ?? (enters.length === 2 ? [320, 640] : [250, 480, 700]);
  return <>{enters.map((at, i) => frame >= at && (
    <div key={i} style={{ opacity: seg(frame, at, at + 8) }}>
      <Prop kind={kind} x={pos[i]} y={y} frame={frame} scale={scale * (0.78 + seg(frame, at, at + 14) * 0.22) * (1 + Math.sin(frame * .14 + i * 1.4) * .025)} />
    </div>))}</>;
};
/* پالت منسجم سری سبز/آبی است، اما هر بخش آموزشی رنگ غالب خودش را دارد تا چشم
   تغییر بخش را همان لحظه ببیند؛ گذار کوتاه و محسوس است، نه پرش تصادفی. */
const BG_STOPS: [number, string, string][] = [
  [0, '#00B84F', '#0066D6'], [B.one1, '#00A651', '#00A8FF'],
  [B.vowel1, '#7C3AED', '#0066D6'], [B.apple, '#9333EA', '#0077B6'],
  [B.rule, '#00A896', '#0057D9'], [B.student1, '#00B36B', '#0066D6'],
  [B.book, '#00A8A8', '#0077B6'], [B.esRule, '#FF8A00', '#D9480F'],
  [B.city1, '#0096C7', '#00A651'], [B.day1, '#FFB703', '#FB8500'],
  [B.irr0, '#C026D3', '#5B21B6'], [B.ex1, '#FFC400', '#00A651'],
  [B.sum1, '#0066D6', '#00A651'], [B.comment, '#7C3AED', '#0066D6'],
  [B.close1, '#00B84F', '#0066D6'],
];
const hexMix = (a: string, b: string, t: number) => {
  const pa = [1, 3, 5].map(i => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map(i => parseInt(b.slice(i, i + 2), 16));
  return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * t)).join(',')})`;
};
const Bg: React.FC<{ frame: number }> = ({ frame }) => {
  let i = 0; while (i < BG_STOPS.length - 2 && frame >= BG_STOPS[i + 1][0]) i++;
  const [f0, t0, b0] = BG_STOPS[i]; const [f1, t1, b1] = BG_STOPS[i + 1];
  const t = seg(frame, Math.max(f0, f1 - 20), f1);
  const beat = Math.floor(frame / 45); // تغییر معنادار تقریباً هر ۱٫۵ ثانیه
  const sweep = ((frame % 90) / 90) * 1500 - 300;
  return (
  <Svg>
    <defs><linearGradient id="p5v2-eye" x1="0" y1="0" x2="0.72" y2="1"><stop offset="0%" stopColor={hexMix(t0, t1, t)} /><stop offset="100%" stopColor={hexMix(b0, b1, t)} /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#p5v2-eye)" />
    {/* لکه‌های نرم متحرک به‌جای شعاع خورشیدی؛ چشم‌گیر می‌مانند ولی با درس رقابت نمی‌کنند */}
    <circle cx={180 + Math.sin(frame * .02) * 70} cy={520 + Math.cos(frame * .017) * 60} r={300} fill="#FFFFFF" opacity={.09} />
    <circle cx={860 + Math.cos(frame * .019) * 65} cy={1180 + Math.sin(frame * .015) * 70} r={340} fill={YELLOW} opacity={.08} />
    <circle cx={820 + Math.sin(frame * .013 + 2) * 55} cy={420 + Math.cos(frame * .021) * 45} r={190} fill="#FFFFFF" opacity={.07} />
    <circle cx={495} cy={900} r={452 + Math.sin(frame * .1) * 18} fill="#FFFFFF" opacity={.13} />
    <circle cx={495} cy={900} r={452 + Math.sin(frame * .1) * 18} fill="none" stroke="#FFFFFF" strokeWidth={10} opacity={.28} />
    <circle cx={495} cy={900} r={330 + Math.sin(frame * .13 + 1) * 14} fill="none" stroke={YELLOW} strokeWidth={8} strokeDasharray="28 22" opacity={.26} transform={`rotate(${frame * .35} 495 900)`} />
    {/* نوارهای مورب متحرک و نقطه‌های هافتون؛ از ریل اکشن و زیرنویس دور می‌مانند */}
    {[0,1,2,3].map(j => <rect key={j} x={-260 + ((frame * (2.2 + j * .35) + j * 330) % 1500)} y={410 + j * 285} width={210} height={34} rx={17} fill="#FFFFFF" opacity={.08} transform={`rotate(-18 ${200 + j * 180} ${430 + j * 285})`} />)}
    {Array.from({length: 28}).map((_, j) => { const x=70+(j%7)*128; const y=390+Math.floor(j/7)*285+((beat+j)%3)*18;
      return <circle key={j} cx={x} cy={y} r={7+((beat+j)%3)*4} fill="#FFFFFF" opacity={.12+((beat+j)%3)*.07}/>; })}
    <polygon points={`${sweep},250 ${sweep+150},250 ${sweep-180},1450 ${sweep-330},1450`} fill="#FFFFFF" opacity={.04} />
    {/* پرتوهای شعاعی قسمت ۱: قاب پر و چشم‌گیر، با شفافیت کم تا کارت‌ها خوانا بمانند */}
    {Array.from({length:12}).map((_,j)=>{ const a=(j*30+frame*.12)*Math.PI/180; const a2=a+15*Math.PI/180;
      return <polygon key={j} points={`495,900 ${495+Math.cos(a)*1150},${900+Math.sin(a)*1150} ${495+Math.cos(a2)*1150},${900+Math.sin(a2)*1150}`} fill="#FFFFFF" opacity={j%2?.05:.10}/>; })}
    <polygon points="0,1812 1080,1722 1080,1802 0,1892" fill={YELLOW} opacity={.92} />
  </Svg>); };
/* هاله نرم پشت شیء اصلی؛ انفجار نور خورشیدی حذف شد چون در صحنه‌های بی‌ربط
   حواس‌پرت‌کن بود. خورشید واقعی فقط در صحنه day می‌آید. */
const Halo: React.FC<{ frame: number; x?: number; y?: number; color?: string }> = ({ frame, x=495, y=590, color=YELLOW }) => {
  const pulse = 1 + Math.sin(frame * .12) * .03;
  return <Svg><g transform={`translate(${x} ${y}) scale(${pulse})`}>
    <ellipse rx={258} ry={218} fill={color} opacity={.20} />
    <circle r={172} fill="#FFFFFF" opacity={.16} />
    <g transform={`rotate(${frame * .25})`}>
      <circle r={208} fill="none" stroke={color} strokeWidth={11} strokeDasharray="3 30" strokeLinecap="round" opacity={.65} />
      {Array.from({length:6}).map((_,i)=>{ const a=i*Math.PI/3; return <circle key={i} cx={Math.cos(a)*208} cy={Math.sin(a)*208} r={11} fill={i%2?color:'#FFFFFF'} stroke={INK} strokeWidth={4} opacity={.9} />; })}
    </g></g></Svg>;
};
const Confetti: React.FC<{ frame: number; from: number }> = ({ frame, from }) => frame < from ? null : <Svg>
  {Array.from({length:42}).map((_,i)=>{ const age=(frame-from+i*7)%105; const x=70+((i*83)%760); const y=330+age*10.5;
    return <rect key={i} x={x} y={y} width={18} height={30} rx={5} fill={[YELLOW,PINK,SKY,GREEN,CORAL][i%5]} stroke={INK} strokeWidth={3} opacity={Math.max(0,1-age/115)} transform={`rotate(${frame*3+i*37} ${x} ${y})`}/>; })}
</Svg>;
const Rain: React.FC<{ frame: number }> = ({ frame }) => <Svg>
  {Array.from({length:26}).map((_,i)=>{ const x=85+((i*97)%750); const y=350+((frame*13+i*83)%880);
    return <path key={i} d={`M${x} ${y} l-24 58`} stroke="#DFF6FF" strokeWidth={9} strokeLinecap="round" opacity={.72}/>; })}
</Svg>;
const Floaters: React.FC<{ frame: number }> = ({ frame }) => (<Svg>{Array.from({length:9}).map((_,i) => {
  const x = 82 + (i % 3) * 360 + Math.sin(frame * .05 + i * 1.7) * 22;
  const y = 420 + Math.floor(i / 3) * 430 + Math.cos(frame * .07 + i) * 18;
  const cycle = ((frame + i * 17) % 60) / 60;
  const r = 24 + Math.sin(cycle * Math.PI) * 22;
  return <path key={i} d={`M${x} ${y-r} L${x+r*.3} ${y-r*.3} L${x+r} ${y} L${x+r*.3} ${y+r*.3} L${x} ${y+r} L${x-r*.3} ${y+r*.3} L${x-r} ${y} L${x-r*.3} ${y-r*.3}Z`} fill={i%3===0?YELLOW:'#FFFFFF'} stroke={INK} strokeWidth={4} opacity={.22+Math.sin(cycle*Math.PI)*.24} transform={`rotate(${frame*.8+i*31} ${x} ${y})`} />;
})}</Svg>);
const Countdown: React.FC<{ frame: number; from: number; to: number }> = ({ frame, from, to }) => (
  frame >= from && frame < to ? <Svg><rect x={245} y={800} width={500} height={26} rx={13} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={251} y={806} width={488 * (1 - seg(frame, from, to))} height={14} rx={7} fill={GREEN} /></Svg> : null);

export const ScenePart5V2: React.FC = () => {
  const g = useCurrentFrame();
  const stage = (a: number, b: number) => g >= a && g < b;
  const F = (sec: number) => Math.round(sec * 30);
  /* لحظه‌های تبدیل داخل هر خط، باززمان‌بندی‌شده از onset کلمه‌ای صدای واقعی Leda */
  const T = {
    computerA: F(9.66), eraserAn: F(12.32), appleAn: F(27.44), ruleSwitch: F(37.26),
    studentsS: F(43.88), booksS: F(51.87), classEs: F(62.93), boxEs: F(65.94), dishEs: F(68.46), watchEs: F(71.20),
    cities: F(84.97), days: F(92.52), men: F(101.24), women: F(104.01), children: F(106.55), people: F(111.71),
  };
  return <AbsoluteFill style={{ overflow: 'hidden', background: '#00A651' }}>
    <Bg frame={g} />
    <Floaters frame={g} />
    {stage(B.hook, B.one1) && <><Halo frame={g} y={875} color={CORAL} /><Title text="a یا an؟" /><Chip text="مفرد و جمع اسم — هر سه غلطن!" y={448} bg="#fff" size={52} scale={pop(g, 8)} />
      <Card parts={[{ t: 'a', c: AAN }, { t: 'students' }]} x={555} w={660} y={612} size={118} cross scale={pop(g, 0)} />
      <Card parts={[{ t: 'childs' }]} x={555} w={660} y={872} size={124} cross scale={pop(g, 14)} />
      <Card parts={[{ t: 'a', c: AAN }, { t: 'apple' }]} x={555} w={660} y={1132} size={124} cross scale={pop(g, 28)} />
      <Mascot x={178} y={1385} frame={g} scale={.8} emotion="confused" pose="shrug" />
    </>}
    {stage(B.one1, B.vowel1) && <><Title text="فقط یکی" /><Classroom />
      <Halo frame={g} y={555} /><Prop kind="computer" x={495} y={560} frame={g} scale={1.5} />
      {g >= B.one1 + 20 && <Chip text="۱ = مفرد" y={825} scale={pop(g, B.one1 + 20)} />}
      <Card parts={g < T.computerA ? [{ t: 'computer' }] : [{ t: 'a', c: AAN, ring: g < F(10.45), scale: emph(g, T.computerA) }, { t: 'computer' }]}
        fa="یک کامپیوتر" y={1015} size={118} scale={pop(g, B.one1 + 8)} />
      {g >= F(8.79) && <Chip text="این‌جا a و an یعنی «یک»" y={1265} bg="#fff" border={AAN} size={52} scale={pop(g, F(8.79))} />}
    </>}
    {stage(B.vowel1, B.apple) && <><Title text="صدای واکه یعنی چی؟" /><Classroom />
      <Halo frame={g} y={565} color={PINK} /><Prop kind="eraser" x={495} y={565} frame={g} scale={1.55} /><Wave x={495} y={725} frame={g} />
      {/* چیپ‌های واکه فقط وقتی خود صداها گفته می‌شوند ظاهر می‌شوند */}
      {g >= B.vowel2 && <>
        <Chip text="اَ" size={58} x={832} y={845} scale={pop(g, B.vowel2 + 12)} />
        <Chip text="آ" size={58} x={692} y={845} bg={PINK} scale={pop(g, B.vowel2 + 22)} />
        <Chip text="اِ" size={58} x={552} y={845} bg="#fff" scale={pop(g, B.vowel2 + 32)} />
        <Chip text="ای" size={54} x={412} y={845} bg={PINK} scale={pop(g, B.vowel2 + 42)} />
        <Chip text="اُ" size={58} x={272} y={845} bg="#fff" scale={pop(g, B.vowel2 + 52)} />
        <Chip text="او" size={54} x={132} y={845} scale={pop(g, B.vowel2 + 62)} />
      </>}
      <Card parts={g < T.eraserAn ? [{ t: 'eraser' }] : [{ t: 'an', c: AAN, ring: g < F(23.66), scale: emph(g, T.eraserAn) }, { t: 'eraser' }]}
        fa="یک پاک‌کن" y={1025} size={118} />
      {g >= F(23.66) && <Card parts={[{ t: 'an', c: AAN, ring: true }, { t: 'arm' }]} fa="یک بازو" y={1270} size={72} w={560} ring={AAN} scale={pop(g, F(23.66))} />}
    </>}
    {stage(B.apple, B.rule) && <><Title text="صدای واکه یعنی چی؟" /><Classroom />
      <Halo frame={g} y={565} color={CORAL} /><Prop kind="apple" x={495} y={565} frame={g} scale={1.55} /><Wave x={495} y={725} frame={g} color={CORAL} />
      {g >= F(28.21) && <Chip text="اولش صدای اَ" y={845} scale={pop(g, F(28.21))} />}
      {g < B.sent1
        ? <Card parts={g < T.appleAn ? [{ t: 'apple' }] : [{ t: 'an', c: AAN, ring: g < F(30.07), scale: emph(g, T.appleAn) }, { t: 'apple' }]} fa="یک سیب" y={1055} />
        : <Card parts={[{ t: 'It', c: SUBJECT }, { t: 'is', c: TOBE }, { t: 'an', c: AAN }, { t: 'apple' }]} fa="این یک سیبه" y={1055} size={112} scale={pop(g, B.sent1 + 22)} />}
    </>}
    {stage(B.rule, B.student1) && <><Halo frame={g} y={g < T.ruleSwitch ? 640 : 1035} color={AAN} /><Title text="قانون a و an" />
      <Card parts={[{ t: 'an', c: AAN, ring: g < T.ruleSwitch }, { t: 'apple' }]} fa="با صدای واکه" y={640} size={118} scale={pop(g, B.rule + 8)} ring={g < T.ruleSwitch ? AAN : undefined} opacity={g < T.ruleSwitch ? 1 : .78} />
      <Svg><path d={`M495 ${800 + Math.sin(g * .25) * 10} l0 64 M462 832 l33 40 l33-40`} fill="none" stroke="#FFFFFF" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /></Svg>
      <Card parts={[{ t: 'a', c: AAN, ring: g >= T.ruleSwitch }, { t: 'computer' }]} fa="با صدای دیگه" y={1035} size={112} scale={pop(g, B.rule + 8)} ring={g >= T.ruleSwitch ? AAN : undefined} opacity={g < T.ruleSwitch ? .78 : 1} />
      {g >= B.trapApple
        ? <Card parts={[{ t: 'an', c: AAN }, { t: 'apple' }]} fa="درست شد" y={1300} size={76} w={620} ring={GREEN} scale={pop(g, B.trapApple + 6)} />
        : <Chip text="یک دونه: a یا an" y={1300} border={AAN} scale={pop(g, B.rule + 30)} />}
    </>}
    {stage(B.student1, B.book) && <><Title text="یکی شد چند تا" />
      <Halo frame={g} y={575} /><PeopleRow frame={g} enters={[B.student1, T.studentsS - 42, T.studentsS - 24, T.studentsS - 6]} y={485} />
      {g < B.sent2
        ? <Card parts={g < T.studentsS ? [{ t: 'a', c: AAN }, { t: 'student' }] : [{ t: 'student', join: true }, { t: 's', c: SUFFIX, ring: true, scale: emph(g, T.studentsS) }]}
            fa={g < T.studentsS ? 'یک دانش‌آموز' : 'چند دانش‌آموز'} y={990} size={118} />
        : <Card parts={[{ t: 'They', c: SUBJECT }, { t: 'are', c: TOBE }, { t: 'students' }]} fa="اون‌ها دانش‌آموزن" y={990} size={112} scale={pop(g, B.sent2 + 10)} />}
      {g >= B.trapStudents
        ? <Card parts={[{ t: 'students' }]} fa="درست شد؛ بدون a" y={1265} size={76} w={700} ring={GREEN} scale={pop(g, B.trapStudents + 6)} />
        : g >= T.studentsS && <Chip text="اسم جمع شد" y={1245} scale={pop(g, T.studentsS + 10)} />}
    </>}
    {stage(B.book, B.esRule) && <><Title text="کتاب‌ها" /><Classroom />
      <Halo frame={g} y={575} /><PropRow kind="book" frame={g} enters={[B.book, T.booksS - 30, T.booksS - 12]} scale={1.28} />
      <Card parts={g < T.booksS ? [{ t: 'a', c: AAN }, { t: 'book' }] : [{ t: 'book', join: true }, { t: 's', c: SUFFIX, ring: true, scale: emph(g, T.booksS) }]}
        fa={g < T.booksS ? 'یک کتاب' : 'چند کتاب'} y={990} />
      {g >= B.noA && <Chip text="جمع: بدون a و an" y={1245} scale={pop(g, B.noA + 14)} />}
    </>}
    {stage(B.esRule, B.city1) && <><Title text="جمع با es" />
      {stage(B.esRule, B.classEx) && <>
        <Chip text="آخر اسم را نگاه کن" y={600} scale={pop(g, B.esRule + 10)} />
        <Card parts={[
          { t: 's', c: SUFFIX, ring: g >= F(55.15) && g < F(55.78) },
          { t: 'x', c: SUFFIX, ring: g >= F(55.78) && g < F(56.45) },
          { t: 'z', c: SUFFIX, ring: g >= F(56.45) && g < F(56.89) },
          { t: 'sh', c: SUFFIX, ring: g >= F(56.89) && g < F(59.35) },
          { t: 'ch', c: SUFFIX, ring: g >= F(57.93) },
        ]} fa="es می‌گیرن" y={950} size={120} scale={pop(g, B.esRule + 16)} />
        {g >= F(59.35) && <Chip text="es" y={1245} bg="#fff" border={SUFFIX} scale={pop(g, F(59.35))} />}
      </>}
      {stage(B.classEx, B.boxEx) && <><Halo frame={g} y={575} color="#FF8A00" /><PropRow kind="class" frame={g} enters={[B.classEx, T.classEs - 18]} scale={1.2} y={565} />
        <Card parts={g < T.classEs ? [{ t: 'a', c: AAN }, { t: 'clas', join: true }, { t: 's', c: SUFFIX, join: true, ring: g >= F(61.33) }] : [{ t: 'class', join: true }, { t: 'es', c: SUFFIX, ring: true, scale: emph(g, T.classEs) }]}
          fa={g < T.classEs ? 'یک کلاس' : 'چند کلاس'} y={1010} size={118} /></>}
      {stage(B.boxEx, B.dishEx) && <><Halo frame={g} y={575} color="#FF8A00" /><PropRow kind="box" frame={g} enters={[B.boxEx, T.boxEs - 18]} scale={1.3} />
        <Card parts={g < T.boxEs ? [{ t: 'a', c: AAN }, { t: 'bo', join: true }, { t: 'x', c: SUFFIX, join: true, ring: g >= F(64.63) }] : [{ t: 'box', join: true }, { t: 'es', c: SUFFIX, ring: true, scale: emph(g, T.boxEs) }]}
          fa={g < T.boxEs ? 'یک جعبه' : 'چند جعبه'} y={1010} /></>}
      {stage(B.dishEx, B.watchEx) && <><Halo frame={g} y={575} color={SKY} /><PropRow kind="dish" frame={g} enters={[B.dishEx, T.dishEs - 18]} scale={1.48} />
        <Card parts={g < T.dishEs ? [{ t: 'a', c: AAN }, { t: 'di', join: true }, { t: 'sh', c: SUFFIX, join: true, ring: g >= F(67.21) }] : [{ t: 'dish', join: true }, { t: 'es', c: SUFFIX, ring: true, scale: emph(g, T.dishEs) }]}
          fa={g < T.dishEs ? 'یک بشقاب' : 'چند بشقاب'} y={1010} /></>}
      {stage(B.watchEx, B.city1) && <><Halo frame={g} y={575} color={AAN} /><PropRow kind="watch" frame={g} enters={[B.watchEx, T.watchEs - 18]} y={565} scale={1.08} />
        <Card parts={g < T.watchEs ? [{ t: 'a', c: AAN }, { t: 'wat', join: true }, { t: 'ch', c: SUFFIX, join: true, ring: g >= F(70.07) }] : [{ t: 'watch', join: true }, { t: 'es', c: SUFFIX, ring: true, scale: emph(g, T.watchEs) }]}
          fa={g < T.watchEs ? 'یک ساعت مچی' : 'چند ساعت مچی'} y={1010} size={112} /></>}
    </>}
    {stage(B.city1, B.irr0) && <><Title text="حرف قبل از y" />
      {stage(B.city1, B.day1) && <><Halo frame={g} y={575} color={SKY} /><Prop kind="city" x={495} y={550} frame={g} scale={1.72} />
        <Card parts={g < T.cities
          ? [{ t: 'a', c: AAN }, { t: 'ci', join: true }, { t: 't', c: SUFFIX, join: true, ring: g >= F(80.75) }, { t: 'y', join: true, ring: g >= F(82.81) }]
          : [{ t: 'cit', join: true }, { t: 'ies', c: SUFFIX, ring: true, scale: emph(g, T.cities) }]}
          fa={g < T.cities ? 'یک شهر' : 'چند شهر'} y={990} scale={g >= T.cities ? pop(g, T.cities) : 1} />
        <Chip text="حرف‌های صدادار: a e i o u" y={1225} bg="#fff" size={54} scale={pop(g, F(76.50))} />
        {g >= B.city2 && <Chip text="y رفت، ies اومد" y={1365} size={54} scale={pop(g, B.city2 + 12)} />}
      </>}
      {stage(B.day1, B.irr0) && <><Svg><g transform={`rotate(${g * .7} 495 560)`}><circle cx={495} cy={560} r={104} fill={YELLOW} stroke={INK} strokeWidth={8} />{[0, 45, 90, 135, 180, 225, 270, 315].map(a => (<line key={a} x1={495 + Math.cos(a * Math.PI / 180) * 116} y1={560 + Math.sin(a * Math.PI / 180) * 116} x2={495 + Math.cos(a * Math.PI / 180) * 154} y2={560 + Math.sin(a * Math.PI / 180) * 154} stroke={YELLOW} strokeWidth={18} strokeLinecap="round" />))}</g></Svg>
        <Card parts={g < T.days
          ? [{ t: 'a', c: AAN }, { t: 'd', join: true }, { t: 'a', c: SUFFIX, join: true, ring: g >= F(88.27) }, { t: 'y', join: true, ring: g >= F(90.16) }]
          : [{ t: 'day', join: true }, { t: 's', c: SUFFIX, ring: true, scale: emph(g, T.days) }]}
          fa={g < T.days ? 'یک روز' : 'چند روز'} y={990} />
        <Chip text="حرف‌های صدادار: a e i o u" y={1225} bg="#fff" size={54} scale={pop(g, F(88.27))} />
        {g >= B.day2 && <Chip text="y موند، فقط s اومد" y={1365} size={54} scale={pop(g, B.day2 + 12)} />}
      </>}
    </>}
    {stage(B.irr0, B.ex1) && <><Title text="جمع بی‌قاعده" />
      {stage(B.irr0, B.man) && <><Halo frame={g} y={575} color={PINK} /><PeopleRow frame={g} enters={[B.irr0, B.irr0 + 14, B.irr0 + 28, B.irr0 + 42]} y={500} />
        <Chip text="شکل خودشون رو دارن" y={905} scale={pop(g, B.irr0 + 24)} /></>}
      {stage(B.man, B.woman) && <><Halo frame={g} y={575} color={SKY} /><PeopleRow frame={g} enters={[B.man, T.men - 14, T.men - 3]} kind="man" y={500} />
        <Card parts={g < T.men ? [{ t: 'a', c: AAN }, { t: 'm', join: true }, { t: 'a', c: SUFFIX, join: true, ring: g >= F(99.82) }, { t: 'n', join: true }]
          : [{ t: 'm', join: true }, { t: 'e', c: SUFFIX, join: true, ring: true, scale: emph(g, T.men) }, { t: 'n', join: true }]}
          fa={g < T.men ? 'یک مرد' : 'مردها'} y={990} scale={g >= T.men ? pop(g, T.men) : 1} /></>}
      {stage(B.woman, B.child) && <><Halo frame={g} y={575} color={PINK} /><PeopleRow frame={g} enters={[B.woman, T.women - 14, T.women - 3]} kind="woman" y={500} />
        <Card parts={g < T.women ? [{ t: 'a', c: AAN }, { t: 'wom', join: true }, { t: 'a', c: SUFFIX, join: true, ring: g >= F(102.41) }, { t: 'n', join: true }]
          : [{ t: 'wom', join: true }, { t: 'e', c: SUFFIX, join: true, ring: true, scale: emph(g, T.women) }, { t: 'n', join: true }]}
          fa={g < T.women ? 'یک زن' : 'زن‌ها'} y={990} size={118} scale={g >= T.women ? pop(g, T.women) : 1} /></>}
      {stage(B.child, B.person) && <><Halo frame={g} y={600} color={YELLOW} /><PeopleRow frame={g} enters={[B.child, T.children - 14, T.children - 3]} kind="child" y={545} />
        <Card parts={g < T.children ? [{ t: 'a', c: AAN }, { t: 'child' }] : [{ t: 'child', join: true }, { t: 'ren', c: SUFFIX, ring: true, scale: emph(g, T.children) }]}
          fa={g < T.children ? 'یک بچه' : 'بچه‌ها'} y={990} size={112} />
        {/* سبز و «درست شد» فقط بعد از نشستن کامل children */}
        {g >= B.trapChild && <Card parts={[{ t: 'children' }]} fa="درست شد" y={1265} size={76} w={620} ring={GREEN} scale={pop(g, B.trapChild + 6)} />}
      </>}
      {stage(B.person, B.ex1) && <><Halo frame={g} y={575} color={GREEN} /><PeopleRow frame={g} enters={[B.person, T.people - 14, T.people - 3]} y={500} />
        <Card parts={g < T.people ? [{ t: 'a', c: AAN }, { t: 'person' }] : [{ t: 'people', ring: true }]}
          fa={g < T.people ? 'یک آدم' : 'آدم‌ها'} y={990} scale={g >= T.people ? pop(g, T.people) : 1} /></>}
    </>}
    {stage(B.ex1, B.sum1) && <><Title text="حالا تو بگو" /><Mascot x={168} y={1310} frame={g} scale={.72} />
      {stage(B.ex1, B.ex2) && <><Halo frame={g} y={575} color={YELLOW} /><PropRow kind="bus" frame={g} enters={[B.ex1, B.ex1 + 20]} scale={1.12} xs={[275, 655]} />{g >= B.ex1a && <Confetti frame={g} from={B.ex1a} />}
        <Countdown frame={g} from={F(115.88)} to={F(118.38)} />
        {g < B.ex1a
          ? <><Chip text="چند اتوبوس" x={550} y={905} scale={pop(g, B.ex1 + 16)} />
            <Card parts={[{ t: 'bus', join: true }, { t: '', blank: true }]} x={550} y={1120} w={670} /></>
          : <Card parts={[{ t: 'bus', join: true }, { t: 'es', c: SUFFIX, ring: true, scale: emph(g, B.ex1a + 8) }]} fa="چند اتوبوس" x={550} y={1080} w={670} ring={GREEN} scale={pop(g, B.ex1a + 8)} />}
      </>}
      {stage(B.ex2, B.sum1) && <><Halo frame={g} y={585} color="#FF8A00" /><Prop kind="orange" x={495} y={570} frame={g} scale={1.76} />{g >= B.ex2a && <Confetti frame={g} from={B.ex2a} />}<Wave x={495} y={745} frame={g} color="#FF8A00" />
        <Countdown frame={g} from={F(123.85)} to={F(126.10)} />
        {g < B.ex2a
          ? <><Chip text="یک پرتقال" x={550} y={905} scale={pop(g, B.ex2 + 16)} />
            <Card parts={[{ t: '', blank: true }, { t: 'orange' }]} x={550} y={1120} w={670} size={112} /></>
          : <Card parts={[{ t: 'an', c: AAN, ring: true, scale: emph(g, B.ex2a + 8) }, { t: 'orange' }]} fa="یک پرتقال" x={550} y={1080} w={670} size={112} ring={GREEN} scale={pop(g, B.ex2a + 8)} />}
      </>}
    </>}
    {stage(B.sum1, B.comment) && <><Title text="جمع‌بندی" />
      {[
        { at: B.sum1, parts: [{ t: 'a', c: AAN }, { t: 'computer' }, { t: '/', c: INK }, { t: 'an', c: AAN }, { t: 'apple' }] as P[], fa: 'یک دونه' },
        { at: B.sum2, parts: [{ t: 'students' }, { t: '•', c: INK }, { t: 'books' }] as P[], fa: 'جمع با s' },
        { at: B.sum3, parts: [{ t: 'boxes' }, { t: '•', c: INK }, { t: 'watches' }] as P[], fa: 'جمع با es' },
        { at: B.sum4, parts: [{ t: 'cities' }, { t: '•', c: INK }, { t: 'days' }] as P[], fa: 'ies و فقط s' },
        { at: B.sum5, parts: [{ t: 'men' }, { t: '•', c: INK }, { t: 'women' }] as P[], fa: 'جمع بی‌قاعده' },
        { at: B.sum5 + 45, parts: [{ t: 'children' }, { t: '•', c: INK }, { t: 'people' }] as P[], fa: 'جمع بی‌قاعده' },
      ].map((row, i, rows) => g >= row.at && (
        <Card key={i} parts={row.parts} fa={row.fa} x={465} y={490 + i * 172} w={800} h={164} size={64}
          scale={pop(g, row.at + 8) * (g < (rows[i + 1]?.at ?? B.comment) ? 1.035 + Math.sin(g * .18) * .012 : .985)} ring={g < (rows[i + 1]?.at ?? B.comment) ? GREEN : undefined}
          opacity={g < (rows[i + 1]?.at ?? B.comment) ? 1 : .92} />
      ))}
    </>}
    {stage(B.comment, B.close1) && <><Title text="سؤال کامنت" />
      <Rain frame={g} /><Prop kind="umbrella" x={495} y={555} frame={g} scale={1.56} /><Wave x={495} y={740} frame={g} color={SUFFIX} />
      <Card parts={[{ t: '', blank: true }, { t: 'umbrella' }]} fa="یعنی یک چتر" x={550} y={1040} w={680} size={112} scale={pop(g, B.comment + 16)} />
      {g >= F(146.01) && <><Chip text="a" x={700} y={1300} bg="#fff" border={AAN} scale={pop(g, F(146.01))} />
        <Chip text="an" x={470} y={1300} bg="#fff" border={AAN} scale={pop(g, F(146.24))} /></>}
      <Mascot x={168} y={1310} frame={g} scale={.72} />
    </>}
    {g >= B.close1 && <><Halo frame={g} y={720} /><Confetti frame={g} from={B.close2} /><Title text="قسمت بعد" />
      <Card parts={[{ t: 'There', c: SUBJECT }, { t: 'is', c: TOBE }, { t: '/', c: INK }, { t: 'There', c: SUBJECT }, { t: 'are', c: TOBE }]}
        fa="جمله می‌سازیم" y={720} size={76} w={800} scale={pop(g, B.close1 + 18)} />
      {/* نام صفحه‌ها فقط وقتی لایک/فالو گفته می‌شود؛ «می‌بینمت» فقط در خط آخر */}
      {g >= B.close2 && <div style={{ position: 'absolute', left: 485, top: 1050, transform: 'translate(-50%,-50%)', display: 'flex', gap: 26, zIndex: 30, direction: 'ltr' }}>
        {['@Prospect.pro', '@Pixlod'].map((n, i) => (
          <div key={n} dir="ltr" style={{ background: '#fff', color: INK, border: `8px solid ${INK}`, borderRadius: 999, padding: '14px 30px', fontFamily: EN, fontSize: 52, fontWeight: 700, boxShadow: '10px 10px 0 rgba(16,35,63,.5)', transform: `scale(${pop(g, B.close2 + 14 + i * 12)})` }}>{n}</div>))}
      </div>}
      {g >= B.close3 && <Chip text="می‌بینمت!" y={1285} bg={PINK} scale={pop(g, B.close3 + 6)} />}
    </>}
  </AbsoluteFill>;
};
