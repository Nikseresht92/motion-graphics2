import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { BRIGHT_PALETTE, MascotCharacter, rangeMap } from '../../../engine';
import { G9P6_BEATS as B } from '../storyboard';
const { ink: INK, yellow: YELLOW, pink: PINK } = BRIGHT_PALETTE;
/* رنگ نقش‌ها در کل قسمت ثابت است:
   فاعل (ضمیر/اسم در جایگاه فاعل) آبی، فعل to be قرمز، اسم/متمم کهربایی،
   a/an فیروزه‌ای، پسوند جمع و حرف پایانی نارنجی، جای خالی/پرسش بنفش،
   ضربدر فقط برای فرم غلط قرمز، تأیید درستی سبز. */
const SUBJECT = '#1565C0'; const TOBE = '#E53935'; const NOUN = '#6D4C00';
const AAN = '#007F73'; const SUFFIX = '#E64A19'; const QUESTION = '#D81B60';
const SKY = '#00A8FF'; const CORAL = '#FF4D3D'; const GREEN = '#00A651';
const FONT = "'Vazirmatn', system-ui, sans-serif";
const EN = "'Andika', 'Vazirmatn', sans-serif";
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const seg = (g: number, a: number, b: number) => clamp01(rangeMap(g, a, b, 0, 1));
const pop = (g: number, at: number) => 0.92 + seg(g, at, at + 10) * 0.11 - seg(g, at + 10, at + 20) * 0.03;
/* تأکید پسوند: چسبیده و کاملاً مات، فقط مقیاس؛ هرگز جدا/شبحی با فاصله دیده نمی‌شود. */
const emph = (g: number, at: number) => g < at ? 1 : 1 + (1 - seg(g, at, at + 14)) * 0.16;
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>{children}</svg>);
/* مسکات کامل داخل قاب: نیم‌پهنای بدن ~۱۸۰×مقیاس؛ x=۱۵۰ و مقیاس ۰٫۶۲ یعنی لبه چپ ~۳۸. */
const Mascot: React.FC<{ x: number; y: number; frame: number; scale?: number; emotion?: string; pose?: string }> = ({ x, y, frame, scale = .62, emotion = 'happy', pose = 'point' }) => (
  <Svg><ellipse cx={x} cy={y + 6} rx={100 * scale} ry={16} fill="#123" opacity={.25} />
    <MascotCharacter x={x} y={y + Math.sin(frame * .16) * 6} scale={scale} frame={frame + 40} emotion={emotion as never} pose={pose as never} look="center" hoodieColor={'#243B6B'} /></Svg>);
type P = { t: string; c?: string; join?: boolean; ring?: boolean; strike?: boolean; scale?: number; blank?: boolean };
const Row: React.FC<{ parts: P[]; size?: number; maxW?: number }> = ({ parts, size = 118, maxW = 766 }) => {
  const units = parts.reduce((n, p) => n + (p.blank ? 1.51 : p.t.length * 0.60) + (p.join ? 0 : 0.44), 0);
  const fit = Math.min(size, Math.floor((maxW - 20) / Math.max(1, units)));
  return (
  <div dir="ltr" style={{ fontFamily: EN, fontSize: fit, fontWeight: 700, lineHeight: 1.15, whiteSpace: 'nowrap', maxWidth: maxW }}>
    {parts.map((p, i) => p.blank ? (
      <span key={i} style={{ display: 'inline-block', width: '2.2em', height: '.16em', verticalAlign: 'baseline', background: QUESTION, borderRadius: 999, marginRight: i < parts.length - 1 && !p.join ? '.44em' : 0 }} />
    ) : (
      <span key={i} style={{ color: p.c ?? NOUN, display: 'inline-block', transform: `scale(${p.scale ?? 1})`, transformOrigin: 'center', marginRight: i < parts.length - 1 && !p.join ? '.44em' : 0, background: p.ring ? '#FFE082' : 'transparent', borderRadius: p.ring ? 16 : 0, padding: p.ring ? '0 .07em' : 0, boxShadow: p.ring ? `inset 0 -.14em 0 ${SUFFIX}` : 'none', textDecoration: p.strike ? 'line-through' : undefined, textDecorationColor: CORAL, textDecorationThickness: 11 }}>{p.t}</span>
    ))}
  </div>); };
/* همه کارت‌ها چپ ریل اکشن اینستاگرام می‌مانند: x + w/2 ≤ ۹۰۰. */
const Card: React.FC<{ parts: P[]; fa?: string; y?: number; x?: number; size?: number; scale?: number; ring?: string; w?: number; cross?: boolean; opacity?: number; h?: number }> =
  ({ parts, fa, y = 980, x = 475, size = 118, scale = 1, ring, w = 820, cross, opacity = 1, h }) => {
    const bob = 0;
    return (
    <div style={{ position: 'absolute', left: x, top: y + bob, width: w, height: h, boxSizing: 'border-box', opacity, transform: `translate(-50%,-50%) scale(${scale})`, background: ring === GREEN ? '#E8F9EE' : '#FFF9EC', border: `10px solid ${ring ?? INK}`, borderRadius: 48, boxShadow: ring ? `0 0 0 8px ${ring},14px 14px 0 rgba(16,35,63,.5)` : '14px 14px 0 rgba(16,35,63,.5)', padding: '22px 18px 18px', textAlign: 'center', zIndex: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <Row parts={parts} size={size} maxW={w - 64} />
      {fa && <div style={{ fontFamily: FONT, fontSize: Math.min(60, Math.floor((w - 84) / Math.max(1, (fa?.length ?? 1) * 0.54))), fontWeight: 800, color: INK, direction: 'rtl', marginTop: 4, whiteSpace: 'nowrap' }}>{fa}</div>}
      {cross && <div style={{ position: 'absolute', left: 26, top: -42, width: 104, height: 104, borderRadius: '50%', background: CORAL, color: '#fff', fontFamily: EN, fontSize: 82, fontWeight: 900, lineHeight: '96px', border: `8px solid ${INK}`, zIndex: 25, transform: 'scale(1)' }}>×</div>}
    </div>); };
const Chip: React.FC<{ text: string; y?: number; x?: number; bg?: string; size?: number; border?: string; scale?: number }> =
  ({ text, y = 1240, x = 485, bg = YELLOW, size = 60, border, scale = 1 }) => {
    return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${scale})`, background: bg, color: INK, border: `8px solid ${border ?? INK}`, borderRadius: 999, padding: '8px 30px 14px', fontFamily: FONT, fontSize: Math.min(size, Math.floor(700 / Math.max(1, text.length * 0.54))), fontWeight: 900, direction: 'rtl', whiteSpace: 'nowrap', maxWidth: 780, boxShadow: '10px 10px 0 rgba(16,35,63,.4)', zIndex: 35 }}>{text}</div>); };
const Title: React.FC<{ text: string; from?: number }> = ({ text, from = 0 }) => {
  const frame = useCurrentFrame();
  return (
  <div style={{ position: 'absolute', top: 292 - (1 - seg(frame, from, from + 14)) * 46, right: 186, opacity: seg(frame, from, from + 10), maxWidth: 820, transform: `rotate(-2deg)`, direction: 'rtl', fontFamily: FONT, fontSize: Math.min(96, Math.floor(740 / Math.max(1, text.length * 0.54))), lineHeight: 1.22, fontWeight: 900, color: INK, background: '#fff', border: `9px solid ${INK}`, borderRadius: 36, padding: '8px 48px 16px', boxShadow: `14px 14px 0 ${CORAL}`, whiteSpace: 'nowrap', zIndex: 30 }}>{text}</div>); };
const _Classroom: React.FC = () => {
  const frame = useCurrentFrame();
  return (<Svg>
  <rect x={44} y={392} width={848} height={348} rx={38} fill="#123B2A" stroke="#8A5A2B" strokeWidth={18} />
  <rect x={84} y={428} width={768} height={274} rx={24} fill="#175C3A" />
  {[0,1,2,3,4,5].map(i => { const x=145+i*132; const y=468+((i*53)%190); const r=13+Math.sin(frame*.18+i*1.7)*4;
    return <path key={i} d={`M${x} ${y-r} L${x+r*.28} ${y-r*.28} L${x+r} ${y} L${x+r*.28} ${y+r*.28} L${x} ${y+r} L${x-r*.28} ${y+r*.28} L${x-r} ${y} L${x-r*.28} ${y-r*.28}Z`} fill="#FFFFFF" opacity={.34+Math.sin(frame*.16+i)*.14}/>; })}
  <path d={`M128 664 Q300 ${632+Math.sin(frame*.12)*10} 470 662 T812 650`} fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={.28}/>
  <rect x={68} y={740} width={808} height={28} rx={14} fill="#E8A33D" stroke={INK} strokeWidth={6} />
</Svg>); };
const _Wave: React.FC<{ x: number; y: number; frame: number; color?: string }> = ({ x, y, frame, color = AAN }) => (
  <Svg>{[0, 1, 2, 3, 4].map(i => { const h = 34 + Math.abs(Math.sin(frame * .22 + i)) * 74; return <rect key={i} x={x - 88 + i * 40} y={y - h / 2} width={22} height={h} rx={11} fill={color} stroke={INK} strokeWidth={4} />; })}</Svg>);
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
/* نفر اول ثابت می‌ماند؛ نفرهای بعدی وارد می‌شوند و کل گروه جابه‌جا نمی‌شود. */
const PeopleRow: React.FC<{ frame: number; enters: number[]; y?: number; kind?: string }> = ({ frame, enters, y = 465, kind = 'student' }) => {
  const xs = enters.length >= 4 ? [205, 385, 565, 745] : [330, 475, 620];
  const skins = ['#FFD9B3', '#C68B59', '#FFD9B3', '#8D5524']; const shirts = [SKY, PINK, YELLOW, GREEN];
  const groundY = y + (kind === 'child' ? 196 : 248);
  return <Svg><ellipse cx={475} cy={groundY + 16} rx={400} ry={30} fill="#000" opacity={.16} /><path d={`M75 ${groundY}h800`} stroke={INK} strokeWidth={8} strokeLinecap="round" opacity={.55} />
    {enters.map((at, i) => frame >= at && (
      <g key={i} opacity={seg(frame, at, at + 10)} transform={`translate(${(i===0?0:i<2?-1:1)*(1-seg(frame,at,at+16))*110} 0)`}>
        <Person x={xs[i]} y={y + (1 - seg(frame, at, at + 14)) * 26 + Math.sin(frame * .17 + i * 1.35) * 7} scale={(kind === 'child' ? 1.2 : 1.26) * (0.8 + seg(frame, at, at + 14) * 0.2)}
          skin={skins[i]} hair="#222" shirt={shirts[i]} longHair={kind === 'woman' || (kind !== 'man' && i === 1)} small={kind === 'child'} />
      </g>))}
  </Svg>;
};
const Prop: React.FC<{ kind: string; x: number; y: number; frame: number; scale?: number }> = ({ kind, x, y, frame, scale = 1 }) => {
  const bob = Math.sin(frame * .13 + x) * 2;
  return <Svg><g transform={`translate(${x} ${y + bob}) rotate(${Math.sin(frame * .07 + x) * 1.1}) scale(${scale})`}>
    {kind === 'computer' && <><rect x={-112} y={-92} width={224} height={150} rx={16} fill={INK} /><rect x={-96} y={-76} width={192} height={118} rx={8} fill="#DFF6FF" /><path d="M-72-48h84M-72-18h128M-72 12h60" stroke={SKY} strokeWidth={11} strokeLinecap="round" /><circle cx={66} cy={-48} r={13} fill={YELLOW} stroke={INK} strokeWidth={5} /><path d="M0 58v34M-58 104h116" stroke={INK} strokeWidth={13} strokeLinecap="round" /><rect x={-118} y={112} width={236} height={34} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={7} />{[-84, -42, 0, 42, 84].map(xx => <rect key={xx} x={xx - 15} y={121} width={30} height={15} rx={5} fill="#B9D9EA" />)}<ellipse cx={158} cy={128} rx={30} ry={20} fill="#FFFFFF" stroke={INK} strokeWidth={7} /><path d="M158 108v16" stroke={INK} strokeWidth={6} /></>}
    {kind === 'apple' && <><path d="M0-45 C-70-95-125-20-95 55 C-70 115-20 105 0 82 C20 105 70 115 95 55 C125-20 70-95 0-45Z" fill={CORAL} stroke={INK} strokeWidth={8} /><path d="M0-48 Q8-92 42-105" fill="none" stroke="#6B3410" strokeWidth={11} strokeLinecap="round" /><ellipse cx={52} cy={-82} rx={42} ry={20} fill={GREEN} stroke={INK} strokeWidth={6} transform="rotate(-24 52 -82)" /></>}
    {kind === 'orange' && <><circle r={92} fill="#FF8A00" stroke={INK} strokeWidth={8} /><ellipse cx={38} cy={-88} rx={44} ry={20} fill={GREEN} stroke={INK} strokeWidth={6} transform="rotate(-22 38 -88)" /><circle cx={-30} cy={-18} r={7} fill="#D96C00" /><circle cx={28} cy={34} r={7} fill="#D96C00" /></>}
    {kind === 'eraser' && <g transform="rotate(-10)"><rect x={-150} y={-62} width={300} height={124} rx={30} fill="#FF8FAB" stroke={INK} strokeWidth={9} /><path d="M-150-32a30 30 0 0 1 30-30h52v124h-52a30 30 0 0 1-30-30Z" fill="#FFFFFF" stroke={INK} strokeWidth={7} /><path d="M28-62h84l38 62-38 62H28Z" fill="#007F73" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d="M52-34h44M52 0h58M52 34h44" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={.85} /><path d="M-118 34h34" stroke="#E56B8C" strokeWidth={9} strokeLinecap="round" /><circle cx={-168} cy={82} r={10} fill="#FF8FAB" stroke={INK} strokeWidth={4} /><circle cx={-128} cy={100} r={7} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><circle cx={-88} cy={84} r={6} fill="#FF8FAB" stroke={INK} strokeWidth={4} /></g>}
    {kind === 'book' && <><path d="M-88-68 Q-42-88 0-64 Q42-88 88-68 V78 Q42 58 0 82 Q-42 58-88 78Z" fill="#fff" stroke={INK} strokeWidth={8} /><line x1={0} y1={-64} x2={0} y2={82} stroke={INK} strokeWidth={6} /><path d="M-64-36q28-10 48 2M16-34q20-12 48-2" stroke={SKY} strokeWidth={7} fill="none" /></>}
    {kind === 'box' && <><path d="M-95-38 L0-90 L95-38 V74 L0 120 L-95 74Z" fill="#E8A33D" stroke={INK} strokeWidth={8} /><path d="M-95-38 L0 12 L95-38M0 12v108" fill="none" stroke={INK} strokeWidth={7} /><path d="M-38-62h76l-38 24Z" fill="#C47B25" opacity={.75}/><rect x={-58} y={42} width={52} height={34} fill="#FFF3C4" stroke={INK} strokeWidth={5}/><path d="M-48 54h32M-48 66h22" stroke={INK} strokeWidth={4}/></>}
    {kind === 'class' && <><rect x={-150} y={-122} width={300} height={168} rx={18} fill="#175C3A" stroke="#8A5A2B" strokeWidth={14} /><path d="M-112-76h150M-112-36h196M-112 4h104" stroke="#FFFFFF" strokeWidth={11} strokeLinecap="round" opacity={.85} /><circle cx={104} cy={-72} r={30} fill="#FFFFFF" stroke={INK} strokeWidth={7} /><path d="M104-72V-92M104-72l16 10" stroke={INK} strokeWidth={7} strokeLinecap="round" />{[-82,82].map(xx=><g key={xx}><rect x={xx-58} y={78} width={116} height={20} rx={8} fill="#E8A33D" stroke={INK} strokeWidth={6}/><path d={`M${xx-44} 98v44M${xx+44} 98v44`} stroke={INK} strokeWidth={9} strokeLinecap="round"/><rect x={xx-34} y={52} width={68} height={28} rx={8} fill={SKY} stroke={INK} strokeWidth={6}/><path d={`M${xx} 52v28`} stroke={INK} strokeWidth={5}/></g>)}</>}
    {kind === 'watch' && <><rect x={-50} y={-158} width={100} height={316} rx={28} fill={'#243B6B'} stroke={INK} strokeWidth={8} /><rect x={-62} y={-168} width={124} height={44} rx={20} fill="none" stroke={INK} strokeWidth={11} /><line x1={0} y1={-168} x2={0} y2={-128} stroke={INK} strokeWidth={9} strokeLinecap="round" />{[-104, -76, 76, 104, 132].map(yy => (<circle key={yy} cx={0} cy={yy} r={9} fill="#FFFFFF" stroke={INK} strokeWidth={5} />))}<rect x={-50} y={-52} width={100} height={18} fill="#00695C" /><rect x={-50} y={34} width={100} height={18} fill="#00695C" /><circle r={98} fill="#F5B301" stroke={INK} strokeWidth={11} /><circle r={84} fill="#fff" /><circle r={76} fill="none" stroke="#D8E6F2" strokeWidth={6} />{[0, 90, 180, 270].map(a => (<line key={a} x1={Math.cos(a * Math.PI / 180) * 60} y1={Math.sin(a * Math.PI / 180) * 60} x2={Math.cos(a * Math.PI / 180) * 72} y2={Math.sin(a * Math.PI / 180) * 72} stroke={INK} strokeWidth={8} strokeLinecap="round" />))}<rect x={94} y={-16} width={24} height={32} rx={8} fill={YELLOW} stroke={INK} strokeWidth={6} /><path d="M0 0V-56M0 0l42 26" stroke={INK} strokeWidth={10} strokeLinecap="round" /><circle r={10} fill={CORAL} /></>}
    {kind === 'bus' && <><rect x={-125} y={-78} width={250} height={145} rx={28} fill={YELLOW} stroke={INK} strokeWidth={8} /><rect x={-102} y={-55} width={58} height={48} fill="#DFF6FF" stroke={INK} strokeWidth={5} /><rect x={-28} y={-55} width={58} height={48} fill="#DFF6FF" stroke={INK} strokeWidth={5} /><rect x={46} y={-55} width={58} height={48} fill="#DFF6FF" stroke={INK} strokeWidth={5} /><rect x={76} y={8} width={34} height={59} fill="#DFF6FF" stroke={INK} strokeWidth={5}/><circle cx={-104} cy={38} r={13} fill="#fff" stroke={INK} strokeWidth={5}/><circle cx={104} cy={38} r={13} fill="#fff" stroke={INK} strokeWidth={5}/><circle cx={-72} cy={76} r={27} fill={INK} /><circle cx={76} cy={76} r={27} fill={INK} /><circle cx={-72} cy={76} r={11} fill="#D8E6F2"/><circle cx={76} cy={76} r={11} fill="#D8E6F2"/></>}
    {kind === 'city' && <><path d="M-150 118h300" stroke={INK} strokeWidth={10} strokeLinecap="round" /><rect x={-132} y={-28} width={76} height={146} fill={SKY} stroke={INK} strokeWidth={7} /><rect x={-42} y={-118} width={88} height={236} fill={YELLOW} stroke={INK} strokeWidth={7} /><rect x={60} y={-62} width={76} height={180} fill={PINK} stroke={INK} strokeWidth={7} /><path d="M-140-28h92M-52-118h108M52-62h92" stroke={INK} strokeWidth={12} strokeLinecap="round" />{[-108, -76, -16, 16, 84, 112].map((xx, i) => (<rect key={i} x={xx} y={i % 2 ? 18 : -66} width={22} height={28} fill="#FFFFFF" stroke={INK} strokeWidth={4} />))}<rect x={-14} y={58} width={30} height={60} fill={INK} /></>}
    {kind === 'umbrella' && <><path d="M-125 20 A125 125 0 0 1 125 20 Q82-8 42 20 Q0-8-42 20 Q-82-8-125 20Z" fill={SUFFIX} stroke={INK} strokeWidth={8} /><path d="M0-104v190q0 42-48 34" fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" /></>}
    {kind === 'bee' && <><ellipse cx={-18} cy={-72} rx={58} ry={30} fill="#DFF6FF" stroke={INK} strokeWidth={6} transform="rotate(-28 -18 -72)"/><ellipse cx={42} cy={-66} rx={50} ry={26} fill="#DFF6FF" stroke={INK} strokeWidth={6} transform="rotate(24 42 -66)"/><ellipse rx={96} ry={72} fill={YELLOW} stroke={INK} strokeWidth={8}/><path d="M-34-64v128M12-72v144M58-58v116" stroke={INK} strokeWidth={20}/><circle cx={-72} cy={-14} r={10} fill={INK}/><path d="M-88 22q18 14 36 2" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round"/><path d="M-58-58q-18-42-48-52M-34-66q-4-44-30-66" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round"/><circle cx={-108} cy={-112} r={9} fill={INK}/><circle cx={-66} cy={-134} r={9} fill={INK}/><path d="M94 0l44 14-44 14Z" fill={INK}/><path d="M-42 62l-22 42M0 70l-8 46M42 62l18 42" stroke={INK} strokeWidth={8} strokeLinecap="round"/>{[0,1,2].map(i=><path key={i} d={`M${-150-i*34} -46 q-30 46 0 92`} fill="none" stroke="#FFFFFF" strokeWidth={11} strokeLinecap="round" opacity={.55+.18*Math.abs(Math.sin(frame*.24-i*.9))}/>)}</>}
    {kind === 'baby' && <><circle cy={-58} r={58} fill="#FFD9B3" stroke={INK} strokeWidth={7}/><path d="M-12-112q24-30 42-4" stroke="#6B3410" strokeWidth={8} fill="none" strokeLinecap="round"/><circle cx={-20} cy={-62} r={6} fill={INK}/><circle cx={20} cy={-62} r={6} fill={INK}/><path d="M-16-34q16 14 32 0" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round"/><circle cx={-38} cy={-40} r={11} fill="#FF9E9E" opacity={.6}/><circle cx={38} cy={-40} r={11} fill="#FF9E9E" opacity={.6}/><path d="M-58 8q58-34 116 0l14 82q-72 30-144 0Z" fill={SKY} stroke={INK} strokeWidth={7}/><path d="M-58 28q-52 18-62 58M58 28q52 18 62 58" stroke="#FFD9B3" strokeWidth={22} fill="none" strokeLinecap="round"/><path d="M-34 96l-28 52M34 96l28 52" stroke="#FFD9B3" strokeWidth={24} strokeLinecap="round"/><ellipse cx={-70} cy={154} rx={28} ry={14} fill="#fff" stroke={INK} strokeWidth={6}/><ellipse cx={70} cy={154} rx={28} ry={14} fill="#fff" stroke={INK} strokeWidth={6}/></>}
    {kind === 'story' && <><path d="M-104-86Q-52-108 0-82Q52-108 104-86V92Q52 70 0 96Q-52 70-104 92Z" fill="#fff" stroke={INK} strokeWidth={8}/><path d="M0-82v178" stroke={INK} strokeWidth={6}/><path d="M-76-44q30-12 54 0M-76-8q30-12 54 0M22-44q30-12 54 0M22-8q30-12 54 0" stroke={SKY} strokeWidth={8} fill="none" strokeLinecap="round"/><path d="M58-112l14 28 30 4-22 20 6 30-28-16-28 16 6-30-22-20 30-4Z" fill={YELLOW} stroke={INK} strokeWidth={6} strokeLinejoin="round"/></>}
    {kind === 'dish' && <><ellipse cx={0} cy={86} rx={104} ry={20} fill="#000" opacity={.18}/><path d="M-132 6 Q-118 82 0 88 Q118 82 132 6Z" fill="#FFFFFF" stroke={INK} strokeWidth={8} /><ellipse cx={0} cy={6} rx={132} ry={44} fill="#FFFFFF" stroke={INK} strokeWidth={8} /><ellipse cx={0} cy={4} rx={92} ry={29} fill="#DFF6FF" stroke={INK} strokeWidth={6} /><ellipse cx={0} cy={2} rx={52} ry={16} fill="#FFE082" stroke={INK} strokeWidth={5}/><g stroke={INK} strokeWidth={8} strokeLinecap="round"><path d="M168-52v118"/><path d="M150-52v34M168-52v34M186-52v34M150-18q18 14 36 0" fill="none"/></g></>}
  </g></Svg>;
};
/* شیء اول ثابت؛ شیءهای بعدی در جای خودشان وارد می‌شوند. */
const PropRow: React.FC<{ kind: string; frame: number; enters: number[]; y?: number; scale?: number; xs?: number[] }> = ({ kind, frame, enters, y = 565, scale = 1.15, xs }) => {
  const pos = xs ?? (enters.length === 2 ? [320, 640] : [250, 480, 700]);
  return <>{enters.map((at, i) => frame >= at && (
    <div key={i} style={{ opacity: seg(frame, at, at + 10), transform: `translate(${(i===0?0:i===1?-1:1)*(1-seg(frame,at,at+16))*130}px,${(1-seg(frame,at,at+16))*44}px)` }}>
      <Prop kind={kind} x={pos[i]} y={y} frame={frame} scale={scale * (0.78 + seg(frame, at, at + 14) * 0.22) * (1 + Math.sin(frame * .14 + i * 1.4) * .025)} />
    </div>))}</>;
};
/* پالت منسجم سری سبز/آبی است، اما هر بخش آموزشی رنگ غالب خودش را دارد تا چشم
   تغییر بخش را همان لحظه ببیند؛ گذار کوتاه و محسوس است، نه پرش تصادفی. */
const BG_STOPS: [number, string, string][] = [[0,'#00A651','#0066D6'],[B.esRule,'#F4511E','#B71C1C'],[B.yRule,'#0096C7','#007F73'],[B.day1,'#29B6F6','#1565C0'],[B.cityRule,'#0096C7','#007F73'],[B.irr0,'#8E24AA','#4527A0'],[B.ex1,'#FFC400','#F57C00'],[B.sum1,'#0066D6','#00A651'],[B.comment,'#D81B60','#6A1B9A'],[B.close1,'#00B84F','#0066D6']];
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
      return <polygon key={j} points={`495,900 ${495+Math.cos(a)*1150},${900+Math.sin(a)*1150} ${495+Math.cos(a2)*1150},${900+Math.sin(a2)*1150}`} fill="#FFFFFF" opacity={j%2?.025:.05}/>; })}
    <ellipse cx={180} cy={1960} rx={620} ry={300} fill="#000000" opacity={.14} />
    <ellipse cx={900} cy={1990} rx={560} ry={320} fill="#FFFFFF" opacity={.10} />
    {Array.from({length:14}).map((_,j)=>{const x=70+(j%7)*140;const y=1470+Math.floor(j/7)*210+((beat+j)%3)*22;const r=13+((beat+j)%3)*6;
      return <path key={j} d={`M${x} ${y-r} L${x+r*.3} ${y-r*.3} L${x+r} ${y} L${x+r*.3} ${y+r*.3} L${x} ${y+r} L${x-r*.3} ${y+r*.3} L${x-r} ${y} L${x-r*.3} ${y-r*.3}Z`} fill="#FFFFFF" opacity={.10+((beat+j)%3)*.05}/>;})}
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
const _Rain: React.FC<{ frame: number }> = ({ frame }) => <Svg>
  {Array.from({length:26}).map((_,i)=>{ const x=85+((i*97)%750); const y=350+((frame*13+i*83)%880);
    return <path key={i} d={`M${x} ${y} l-24 58`} stroke="#DFF6FF" strokeWidth={9} strokeLinecap="round" opacity={.72}/>; })}
</Svg>;
const Floaters: React.FC<{ frame: number }> = ({ frame }) => (<Svg>{Array.from({length:9}).map((_,i) => {
  const x = 82 + (i % 3) * 360 + Math.sin(frame * .05 + i * 1.7) * 22;
  const y = 420 + Math.floor(i / 3) * 430 + Math.cos(frame * .07 + i) * 18;
  const cycle = ((frame + i * 17) % 60) / 60;
  const r = 24 + Math.sin(cycle * Math.PI) * 22;
  return <path key={i} d={`M${x} ${y-r} L${x+r*.3} ${y-r*.3} L${x+r} ${y} L${x+r*.3} ${y+r*.3} L${x} ${y+r} L${x-r*.3} ${y+r*.3} L${x-r} ${y} L${x-r*.3} ${y-r*.3}Z`} fill={i%3===0?YELLOW:'#FFFFFF'} stroke={INK} strokeWidth={4} opacity={.12+Math.sin(cycle*Math.PI)*.14} transform={`rotate(${frame*.8+i*31} ${x} ${y})`} />;
})}</Svg>);
const Countdown: React.FC<{ frame: number; from: number; to: number }> = ({ frame, from, to }) => (
  frame >= from && frame < to ? <Svg><rect x={300} y={898} width={500} height={38} rx={19} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={308} y={906} width={484 * (1 - seg(frame, from, to))} height={22} rx={10} fill={GREEN} /></Svg> : null);

const RefBar: React.FC<{items:string[];active:number;label:string;g?:number;from?:number}> = ({items,active,label,g=9999,from=0}) => (
  <div style={{position:'absolute',top:452-(1-seg(g,from,from+14))*42,left:44,width:806,zIndex:38,direction:'ltr',display:'flex',alignItems:'center',gap:10,opacity:seg(g,from,from+10)}}>
    <div dir="rtl" style={{fontFamily:FONT,fontWeight:900,fontSize:34,color:INK,background:'#fff',border:`6px solid ${INK}`,borderRadius:999,padding:'2px 20px 8px',whiteSpace:'nowrap'}}>{label}</div>
    {items.map((t,i)=><div key={t} style={{flex:1,textAlign:'center',fontFamily:EN,fontWeight:700,fontSize:50,padding:'0 6px 6px',borderRadius:24,border:`6px solid ${INK}`,background:i===active?INK:'#fff',color:i===active?YELLOW:SUFFIX,opacity:i===active?1:.85,transform:`scale(${i===active?1.14:1})`}}>{t}</div>)}
  </div>
);
/* ===== تبدیل حرف‌به‌حرف درجا =====
   پسوند از بالا پرواز می‌کند و دقیقاً در جای خودش کنار ریشه می‌نشیند؛
   a از داخل همان کارت رانده می‌شود؛ y سقوط می‌کند و ies در جایش رشد می‌کند؛
   حرف میانی (man→men) می‌چرخد. هیچ فریم میانی فرم غلط نمی‌سازد: پسوند تا
   لحظه فرود جدا و بالای کارت است و ریشه به‌تنهایی خوانده می‌شود. */
const ease3 = (t: number) => 1 - Math.pow(1 - t, 3);
const Shell: React.FC<{ fa?: string; y?: number; x?: number; w?: number; ring?: string; scale?: number; enter?: number; children: React.ReactNode }> =
  ({ fa, y = 1040, x = 475, w = 820, ring, scale = 1, enter = -999, children }) => {
    const frame = useCurrentFrame();
    const bob = 0;
    return (
    <div style={{ position: 'absolute', left: x, top: y + bob + (1 - seg(frame, enter, enter + 14)) * 54, width: w, boxSizing: 'border-box', opacity: seg(frame, enter, enter + 10), transform: `translate(-50%,-50%) scale(${scale * (.94 + seg(frame, enter, enter + 14) * .06)})`, background: ring === GREEN ? '#E8F9EE' : '#FFF9EC', border: `10px solid ${ring ?? INK}`, borderRadius: 48, boxShadow: ring ? `0 0 0 8px ${ring},14px 14px 0 rgba(16,35,63,.5)` : '14px 14px 0 rgba(16,35,63,.5)', padding: w < 300 ? '10px 6px 8px' : '22px 18px 18px', textAlign: 'center', zIndex: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      {children}
      {fa && <div style={{ fontFamily: FONT, fontSize: Math.min(60, Math.floor((w - 84) / Math.max(1, fa.length * 0.54))), fontWeight: 800, color: INK, direction: 'rtl', marginTop: 4, whiteSpace: 'nowrap' }}>{fa}</div>}
    </div>); };
const fitSize = (size: number, w: number, units: number) => Math.min(size, Math.floor((w - (w < 300 ? 24 : 84)) / Math.max(1, units)));
const Tok: React.FC<{ t: string; c?: string; ring?: boolean; style?: React.CSSProperties }> = ({ t, c, ring, style }) => (
  <span style={{ color: c ?? NOUN, display: 'inline-block', background: ring ? '#FFE082' : 'transparent', borderRadius: ring ? 16 : 0, padding: ring ? '0 .07em' : 0, boxShadow: ring ? `inset 0 -.14em 0 ${SUFFIX}` : 'none', ...style }}>{t}</span>);
/* a + ریشه + پسوند پرنده؛ blank یعنی جای خالی خط‌تیره هم‌اندازه پسوند که با فرودش جمع می‌شود. */
const MorphSuffix: React.FC<{ g: number; at: number; a?: boolean; blank?: boolean; base: P[]; suffix: string; faS: string; faP: string; y?: number; x?: number; w?: number; size?: number; ringAfter?: string; enter?: number }> =
  ({ g, at, a = true, blank, base, suffix, faS, faP, y = 1040, x = 475, w = 820, size = 112, ringAfter, enter }) => {
    const units = (a ? 0.94 : 0) + base.reduce((n, p) => n + p.t.length * 0.60 + (p.join ? 0 : 0.36), 0) + suffix.length * 0.60;
    const fit = fitSize(size, w, units);
    const t = ease3(seg(g, at - 14, at));
    const ta = seg(g, at - 16, at - 2);
    const suffixW = suffix.length * 0.60 * fit;
    const shift = (blank ? 0 : (1 - t) * suffixW / 2) + (a ? ta * 0.94 * fit / 2 : 0);
    return <Shell fa={g >= at ? faP : faS} y={y} x={x} w={Math.min(w, Math.max(w >= 800 ? 580 : 430, units * fit + 150))} ring={g >= at ? ringAfter : undefined} enter={enter}>
      <div dir="ltr" style={{ fontFamily: EN, fontSize: fit, fontWeight: 700, lineHeight: 1.15, whiteSpace: 'nowrap', transform: `translateX(${shift}px)` }}>
        {a && <Tok t="a" c={AAN} style={{ marginRight: '.36em', opacity: 1 - seg(g, at - 12, at - 2), transform: `translate(${-150 * ta}px,${-190 * ta}px) rotate(${-30 * ta}deg)` }} />}
        {base.map((p, i) => <Tok key={i} t={p.t} c={p.c} ring={p.ring && g < at} style={{ marginRight: p.join ? 0 : '.36em', transform: `scale(${p.scale ?? 1})` }} />)}
        <span style={{ display: 'inline-block', position: 'relative', width: suffixW }}>
          {blank && <span style={{ position: 'absolute', left: 0, bottom: '.18em', width: suffixW, height: '.16em', background: QUESTION, borderRadius: 999, opacity: 1 - t, transform: `scaleX(${1 - t})`, transformOrigin: 'left center' }} />}
          <Tok t={suffix} c={SUFFIX} ring={g >= at} style={{ opacity: seg(g, at - 8, at - 3), transform: `translate(${(1 - t) * 46}px,${-(1 - t) * 118 - Math.sin(t * Math.PI) * 34}px) scale(${(1.14 - .14 * t) * (g >= at ? emph(g, at) : 1)}) rotate(${(1 - t) * -6}deg)`, transformOrigin: 'left center' }} />
        </span>
      </div>
    </Shell>; };
/* ریشه + y که سقوط می‌کند و ies که در همان جا رشد می‌کند. */
const MorphY: React.FC<{ g: number; at: number; base: string; faS: string; faP: string; y?: number; x?: number; w?: number; size?: number; ringAfter?: string; blank?: boolean; a?: boolean; enter?: number; yAt?: number; showY?: boolean; baseRing?: boolean; iesFrom?: number }> =
  ({ g, at, base, faS, faP, y = 1040, x = 475, w = 820, size = 124, ringAfter, blank, a = true, enter, yAt, showY, baseRing, iesFrom }) => {
    const showA = a && !blank;
    const units = (showA ? 0.94 : 0) + (base.length + 3) * 0.60;
    const fit = fitSize(size, w, units);
    const t = ease3(seg(g, at - 14, at + 2));
    const ty = seg(g, (yAt ?? at) - 16, (yAt ?? at) - 2);
    const ta = seg(g, at - 16, at - 2);
    const iesW = 3 * 0.60 * fit;
    const shift = (1 - t) * (iesW - 0.60 * fit) / 2 + (showA ? ta * 0.94 * fit / 2 : 0);
    return <Shell fa={g >= at ? faP : faS} y={y} x={x} w={w} ring={g >= at ? ringAfter : undefined} enter={enter}>
      <div dir="ltr" style={{ fontFamily: EN, fontSize: fit, fontWeight: 700, lineHeight: 1.15, whiteSpace: 'nowrap', transform: `translateX(${shift}px)` }}>
        {showA && <Tok t="a" c={AAN} style={{ marginRight: '.36em', opacity: 1 - seg(g, at - 12, at - 2), transform: `translate(${-150 * ta}px,${-190 * ta}px) rotate(${-30 * ta}deg)` }} />}
        {baseRing ? <><Tok t={base.slice(0,-1)}/><Tok t={base.slice(-1)} c={SUFFIX} ring style={{transform:`scale(${1+Math.sin(g*.28)*.1})`}}/></> : <Tok t={base} />}
        <span style={{ display: 'inline-block', position: 'relative', width: iesW }}>
          {blank && <span style={{ position: 'absolute', left: showY ? 0.62 * fit : 0, bottom: '.18em', width: showY ? iesW - 0.62 * fit : iesW, height: '.16em', background: QUESTION, borderRadius: 999, opacity: 1 - t, transform: `scaleX(${1 - t})`, transformOrigin: 'left center' }} />}
          {(!blank || showY) && <Tok t="y" c={SUFFIX} ring={g < (yAt ?? at) - 16} style={{ position: 'absolute', left: 0, opacity: 1 - seg(g, (yAt ?? at) - 10, (yAt ?? at) - 2), transform: `translateY(${84 * ty}px) rotate(${26 * ty}deg)` }} />}
          <Tok t="ies" c={SUFFIX} ring={g >= at} style={{ opacity: seg(g, iesFrom ?? at - 26, (iesFrom ?? at - 26) + 12), transform: `translateY(${-26 * (1 - t)}px) scale(${(.72 + .28 * t) * (g >= at ? emph(g, at) : 1)})`, transformOrigin: 'left center' }} />
        </span>
      </div>
    </Shell>; };
/* حرف میانی می‌چرخد: man→men ، woman→women. در میانه چرخش حرف لبه‌ای و ناخواناست. */
const MorphFlip: React.FC<{ g: number; at: number; pre: string; from: string; to: string; post: string; faS: string; faP: string; size?: number; x?: number; y?: number; w?: number; a?: boolean; ringAt?: number }> =
  ({ g, at, pre, from, to, post, faS, faP, size = 128, x = 475, y = 1040, w = 820, a = true, ringAt }) => {
    const units = (a ? 0.94 : 0) + (pre.length + 1 + post.length) * 0.60;
    const fit = fitSize(size, w, units);
    const t = seg(g, at - 18, at);
    const ta = seg(g, at - 16, at - 2);
    return <Shell fa={g >= at ? faP : faS} y={y} x={x} w={w}>
      <div dir="ltr" style={{ fontFamily: EN, fontSize: fit, fontWeight: 700, lineHeight: 1.15, whiteSpace: 'nowrap', transform: `translateX(${a ? ta * 0.94 * fit / 2 : 0}px)` }}>
        {a && <Tok t="a" c={AAN} style={{ marginRight: '.36em', opacity: 1 - seg(g, at - 12, at - 2), transform: `translate(${-150 * ta}px,${-190 * ta}px) rotate(${-30 * ta}deg)` }} />}
        <Tok t={pre} />
        <Tok t={t < .5 ? from : to} c={SUFFIX} ring={ringAt === undefined ? true : g >= ringAt} style={{ transform: `scaleX(${Math.max(.08, Math.abs(1 - 2 * t)) * (g >= at ? emph(g, at) : 1)})` }} />
        <Tok t={post} />
      </div>
    </Shell>; };
/* person→people: حرف‌ها یکی‌یکی می‌چرخند و فرم تازه ساخته می‌شود. */
const MorphPeople: React.FC<{ g: number; at: number; x?: number; y?: number; w?: number; size?: number; a?: boolean }> = ({ g, at, x = 475, y = 1040, w = 820, size = 118, a = true }) => {
  const from = 'person'; const to = 'people';
  const fit = fitSize(size, w, (a ? 0.94 : 0) + 6 * 0.60);
  const ta = seg(g, at - 16, at - 2);
  return <Shell fa={g >= at ? 'آدم‌ها' : 'یک آدم'} y={y} x={x} w={w}>
    <div dir="ltr" style={{ fontFamily: EN, fontSize: fit, fontWeight: 700, lineHeight: 1.15, whiteSpace: 'nowrap', transform: `translateX(${a ? ta * 0.94 * fit / 2 : 0}px)` }}>
      {a && <Tok t="a" c={AAN} style={{ marginRight: '.36em', opacity: 1 - seg(g, at - 12, at - 2), transform: `translate(${-150 * ta}px,${-190 * ta}px) rotate(${-30 * ta}deg)` }} />}
      {from.split('').map((ch, i) => {
        const t = seg(g, at - 36 + i * 4, at - 26 + i * 4);
        const changed = ch !== to[i];
        return <Tok key={i} t={t < .5 ? ch : to[i]} c={changed && t >= .5 ? SUFFIX : undefined} ring={false}
          style={{ transform: `scaleX(${changed ? Math.max(.08, Math.abs(1 - 2 * t)) : 1}) translateY(${changed ? -Math.sin(t * Math.PI) * 14 : 0}px)` }} />;
      })}
    </div>
  </Shell>; };
/* اصلاح دام در همان کارت: boxs با فرود e می‌شود boxes؛ childs با سقوط s و رشد ren می‌شود children. */
const MorphTrap: React.FC<{ g: number; at: number; kind: 'box' | 'child'; fa: string }> = ({ g, at, kind, fa }) => {
  const fit = fitSize(124, 820, (kind === 'box' ? 5 : 8) * 0.60);
  const t = ease3(seg(g, at - 16, at));
  return <Shell fa={fa} y={1010} ring={g >= at ? GREEN : undefined}>
    <div dir="ltr" style={{ fontFamily: EN, fontSize: fit, fontWeight: 700, lineHeight: 1.15, whiteSpace: 'nowrap' }}>
      {kind === 'box' ? <>
        <Tok t="box" />
        <span style={{ display: 'inline-block', position: 'relative', width: 0.60 * fit }}>
          <Tok t="e" c={SUFFIX} ring={g >= at} style={{ opacity: seg(g, at - 16, at - 10), transform: `translateY(${-(1 - t) * 280}px) scale(${1.4 - .4 * t})`, transformOrigin: 'left center' }} />
        </span>
        <Tok t="s" c={g >= at ? SUFFIX : undefined} ring={g >= at} style={{ transform: `translateX(${(1 - t) * -0.30 * fit}px)` }} />
      </> : <>
        <Tok t="child" />
        <span style={{ display: 'inline-block', position: 'relative', width: 3 * 0.60 * fit }}>
          <Tok t="s" style={{ position: 'absolute', left: 0, opacity: 1 - seg(g, at - 8, at), transform: `translateY(${200 * seg(g, at - 14, at - 2)}px) rotate(${26 * seg(g, at - 14, at - 2)}deg)` }} />
          <Tok t="ren" c={SUFFIX} ring={g >= at} style={{ opacity: seg(g, at - 16, at - 10), transform: `translate(${(1 - t) * 150}px,${-(1 - t) * 280}px) scale(${1.4 - .4 * t})`, transformOrigin: 'left center' }} />
        </span>
      </>}
    </div>
  </Shell>; };
type Ex={beat:number;kind:string;sing:P[];plur:P[];faS:string;faP:string;off:number;suffix:string;scale?:number;y?:number;scan?:number};
const Example: React.FC<{g:number;ex:Ex}> = ({g,ex}) => {
  const T=ex.beat+ex.off;
  return <><Halo frame={g} y={640} color={YELLOW}/>
    <PropRow kind={ex.kind} frame={g} enters={[ex.beat,T-4,T+8]} y={ex.y??650} scale={ex.scale??1.05} xs={[475,270,680]}/>
    <MorphSuffix g={g} at={T} base={ex.sing.slice(1).map((p,i,arr)=>i===arr.length-1?{...p,ring:g>=(ex.scan??ex.beat)&&g<T,scale:g>=(ex.scan??ex.beat)?1+Math.sin(Math.min(1,(g-(ex.scan??ex.beat))/18)*Math.PI)*.22:1}:p)} suffix={ex.suffix} faS={ex.faS} faP={ex.faP} size={112} enter={ex.beat}/></>;
};
/* ===== هوک صحنهٔ ۱: سؤال بی‌جواب =====
   هوک واقعی یعنی کنجکاوی، نه داوری: قاب اول سؤال بزرگ «کدوم درسته؟!» با
   جعبه و بچه و حرف s سرگردان دیده می‌شود؛ هر گزینه دقیقاً روی کلمهٔ خودش
   با ضربه وارد می‌شود، ولی هیچ تیک/ضربدر/رنگ درستی نمی‌گیرد. نور بنفش
   بین دو گزینه می‌چرخد و صحنه با سؤال حل‌نشده تمام می‌شود تا پل بعدی
   جواب را باز کند. زمان‌ها از ASR: boxs ۲۰، یا ۴۲، boxes ۴۹،
   childs ۶۳، یا ۸۵، children ۹۳، پایان هوک ۱۰۸. */
const HookTile: React.FC<{ g: number; enter: number; x: number; y: number; base: string; suffix: string; size: number; side: -1 | 1 }> =
  ({ g, enter, x, y, base, suffix, size, side }) => {
    if (g < enter) return null;
    const t = ease3(seg(g, enter, enter + 11));
    const land = seg(g, enter + 11, enter + 17);
    /* نور سؤال بین دو گزینه می‌چرخد؛ هر دو به یک اندازه شانس دارند */
    const lit = Math.floor(g / 20) % 2 === (side < 0 ? 0 : 1) && g >= enter + 17;
    const wob = Math.sin(g * .3 + (side < 0 ? 0 : Math.PI)) * 1.6;
    return (
    <div style={{ position: 'absolute', left: x, top: y - Math.sin(Math.min(1, t) * Math.PI) * 46 + land * 0,
      width: 380, height: 218, boxSizing: 'border-box', opacity: seg(g, enter, enter + 5),
      transform: `translate(calc(-50% + ${side * (1 - t) * 560}px),-50%) rotate(${side * (1 - t) * 9 + wob * seg(g, enter + 17, enter + 25)}deg) scale(${0.88 + 0.12 * t + Math.sin(land * Math.PI) * 0.045 + (lit ? 0.035 : 0)})`,
      background: lit ? '#F3E8FF' : '#fff',
      border: `11px solid ${lit ? QUESTION : INK}`, borderRadius: 44,
      boxShadow: lit ? `0 0 0 9px ${QUESTION},16px 16px 0 rgba(16,35,63,.5)` : '14px 14px 0 rgba(16,35,63,.5)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 22 }}>
      <div dir="ltr" style={{ fontFamily: EN, fontSize: size, fontWeight: 700, lineHeight: 1.15, whiteSpace: 'nowrap' }}>
        <Tok t={base} />
        <Tok t={suffix} c={SUFFIX} style={{ transform: `scale(${1 + Math.sin(g * .32 + (side < 0 ? 0 : 2)) * .07})` }} />
      </div>
      <div style={{ position: 'absolute', top: 2, ...(side < 0 ? { left: 16 } : { right: 16 }), fontFamily: FONT, fontSize: 58, fontWeight: 900,
        color: QUESTION, textShadow: '4px 4px 0 #fff', opacity: seg(g, enter + 12, enter + 18),
        transform: `rotate(${Math.sin(g * .26 + side) * 10}deg) scale(${0.7 + seg(g, enter + 12, enter + 20) * 0.3})` }}>؟</div>
    </div>);
  };
const HookOr: React.FC<{ g: number; at: number; y: number }> = ({ g, at, y }) => g < at ? null : (
  <div style={{ position: 'absolute', left: 475, top: y, width: 94, height: 94, borderRadius: '50%', background: QUESTION, color: '#fff',
    fontFamily: FONT, fontSize: 48, fontWeight: 900, lineHeight: '88px', textAlign: 'center', direction: 'rtl',
    border: `8px solid ${INK}`, boxShadow: '10px 10px 0 rgba(16,35,63,.45)', zIndex: 28,
    transform: `translate(-50%,-50%) scale(${0.35 + 0.8 * seg(g, at, at + 7) - 0.15 * seg(g, at + 7, at + 13) + Math.sin(g * .3) * .03}) rotate(${-10 + 10 * seg(g, at, at + 9) + Math.sin(g * .22) * 4}deg)` }}>یا</div>
);
const HookScene: React.FC<{ g: number }> = ({ g }) => {
  const stageOut = seg(g, 44, 58); /* صحنهٔ سؤال کنار می‌رود تا گزینه‌ها جا داشته باشند */
  return (<>
  <Title text="جمع‌های خاص" from={-14} />
  <Halo frame={g} y={880} color={CORAL} />
  {/* قاب اول: سؤال بزرگ، خوانا و حل‌نشده */}
  <div style={{ position: 'absolute', left: 475, top: 512, transform: `translate(-50%,-50%) rotate(${-2 + Math.sin(g * .2) * 1.2}deg) scale(${pop(g, 0)})`,
    background: YELLOW, color: INK, border: `10px solid ${INK}`, borderRadius: 999, padding: '10px 54px 20px',
    fontFamily: FONT, fontSize: 104, fontWeight: 900, direction: 'rtl', whiteSpace: 'nowrap',
    boxShadow: `14px 14px 0 ${CORAL}`, zIndex: 34 }}>کدوم درسته؟!</div>
  {/* جعبه و بچه با حرف s سرگردان: فقط s کافی است؟ */}
  {g < 60 && <div style={{ opacity: 1 - stageOut, transform: `translateY(${-70 * stageOut}px) scale(${1 - .18 * stageOut})`, transformOrigin: '475px 860px' }}>
    <Prop kind="box" x={285} y={905} frame={g} scale={1.62} />
    <Svg><Person x={672} y={712} scale={1.5} skin="#FFD9B3" hair="#222" shirt={PINK} small longHair /></Svg>
    <div style={{ position: 'absolute', left: 408 + Math.sin(g * .21) * 70, top: 688 + Math.abs(Math.sin(g * .34)) * -40,
      transform: `translate(-50%,-50%) rotate(${Math.sin(g * .3) * 14}deg)`, width: 172, height: 172, borderRadius: '50%',
      background: '#fff', border: `10px solid ${SUFFIX}`, boxShadow: '12px 12px 0 rgba(16,35,63,.45)', zIndex: 26,
      fontFamily: EN, fontSize: 116, fontWeight: 700, color: SUFFIX, lineHeight: '160px', textAlign: 'center' }}>s</div>
    {[0, 1, 2].map(i => <div key={i} style={{ position: 'absolute', left: 210 + i * 265, top: 700 + Math.sin(g * .28 + i * 2.1) * 26,
      fontFamily: FONT, fontSize: 92 - i * 10, fontWeight: 900, color: YELLOW, textShadow: `5px 5px 0 ${INK}`, zIndex: 25,
      transform: `rotate(${Math.sin(g * .24 + i) * 12}deg)`, opacity: seg(g, 4 + i * 5, 12 + i * 5) }}>؟</div>)}
  </div>}
  <HookTile g={g} enter={20} x={252} y={845} base="box" suffix="s" size={110} side={-1} />
  <HookOr g={g} at={42} y={845} />
  <HookTile g={g} enter={49} x={682} y={845} base="box" suffix="es" size={110} side={1} />
  <HookTile g={g} enter={63} x={252} y={1175} base="child" suffix="s" size={82} side={-1} />
  <HookOr g={g} at={85} y={1175} />
  <HookTile g={g} enter={93} x={682} y={1175} base="child" suffix="ren" size={82} side={1} />
  {g < 63 && <Mascot x={155} y={1405} frame={g} scale={.7} emotion="confused" pose="shrug" />}
  {g >= 63 && <Mascot x={140} y={1470} frame={g} scale={.58} emotion="confused" pose="shrug" />}
  {/* پایان هوک: سؤال بزرگ‌تر می‌شود، جواب هنوز باز نشده */}
  {g >= 96 && <div style={{ position: 'absolute', left: 700, top: 1408, transform: `translate(-50%,-50%) rotate(${Math.sin(g * .3) * 8}deg) scale(${0.5 + seg(g, 96, 106) * 0.6})`,
    fontFamily: FONT, fontSize: 210, fontWeight: 900, color: '#fff', textShadow: `8px 8px 0 ${QUESTION}`, zIndex: 30,
    opacity: seg(g, 96, 102) }}>؟</div>}
</>); };
export const ScenePart6: React.FC = () => {
  const g = useCurrentFrame();
  const stage = (a: number, b: number) => g >= a && g < b;
  const esActive = g<343?-1:g<358?0:g<373?1:g<388?2:g<406?3:g<430?4:g<540?-1:g<610?1:g<941?-1:g<1025?4:g<1113?-1:g<1181?0:g<1264?-1:g<1308?3:g<1393?-1:g<1444?2:-1;
  const vowelActive = g<1806?-1:g<1821?0:g<1833?1:g<1845?2:g<1857?3:g<1888?4:g<1977?-1:g<2062?0:g<2545?-1:g<2655?Math.min(4,Math.floor((g-2545)/22)):g>=B.ex2&&g<4190?Math.min(4,Math.floor((g-4080)/22)):-1;
  return <AbsoluteFill style={{ overflow: 'hidden', background: '#00A651' }}>
    <Bg frame={g} />{[[B.esRule,'مدل ۱ از ۳'],[B.yRule,'مدل ۲ از ۳'],[B.irr0,'مدل ۳ از ۳'],[B.sum1,'هر سه مدل']].map(([at,t])=>g>=(at as number)&&g<(at as number)+56&&<div key={t as string} style={{position:'absolute',top:448,left:475,transform:`translate(-50%,-50%) scale(${pop(g,at as number)})`,opacity:1-seg(g,(at as number)+44,(at as number)+56),background:YELLOW,color:INK,border:`7px solid ${INK}`,borderRadius:999,padding:'4px 34px 10px',fontFamily:FONT,fontSize:46,fontWeight:900,direction:'rtl',boxShadow:'8px 8px 0 rgba(16,35,63,.4)',zIndex:41}}>{t as string}</div>)}
    {stage(B.hook,B.bridge) && <HookScene g={g} />}
    {stage(B.bridge,B.esRule) && <><Title text="سه مدل خاص" from={B.bridge}/><Halo frame={g} y={860}/>
      <Card parts={[{t:'student',join:true},{t:'s',c:SUFFIX,ring:true,scale:1+Math.sin(g*.25)*.1},{t:'book',join:true},{t:'s',c:SUFFIX,ring:true,scale:1+Math.sin(g*.25+1)*.1}]} fa="قسمت قبل: جمع معمولی با s" y={650} size={86} w={800} opacity={.9}/>
      <Card parts={[{t:'es',c:SUFFIX}]} fa="مدل ۱" y={950} x={285} size={80} w={360} ring={SUFFIX} scale={pop(g,251)}/>
      <Card parts={[{t:'?',c:QUESTION,join:true},{t:'y',c:SUFFIX}]} fa="مدل ۲" y={950} x={675} size={80} w={360} ring={SKY} scale={pop(g,266)}/>
      <Card parts={[{t:'؟',c:QUESTION}]} fa="مدل ۳: بی‌قاعده" y={1240} size={80} w={520} ring={PINK} scale={pop(g,280)}/></>}
    {stage(B.esRule,B.yRule) && <><Title text="مدل ۱: جمع با es" from={B.esRule}/>
      {g>=B.boxEx && g<B.yRule && <RefBar items={['s','x','z','sh','ch']} active={esActive} label="آخر اسم:" g={g} from={B.boxEx}/>}
      {stage(B.esRule,B.boxEx) && <><Chip text="آخر اسم را نگاه کن" y={650} scale={pop(g,328)}/>
        <Card parts={['s','x','z','sh','ch'].map((t,i)=>({t,c:SUFFIX,ring:esActive===i,scale:esActive===i?1.22:1}))} fa="یکی از این پایان‌ها" y={920} size={104} scale={pop(g,332)}/>
        {g>=338&&g<440&&<Svg><g transform={`translate(${205+seg(g,343,430)*540} 800)`}><circle r={34} fill="none" stroke={QUESTION} strokeWidth={11}/><line x1={24} y1={24} x2={62} y2={62} stroke={QUESTION} strokeWidth={13} strokeLinecap="round"/></g></Svg>}
        {g>=428 && <Card parts={[{t:'es',c:SUFFIX,ring:g>=439,scale:emph(g,439)}]} fa="با es جمع بسته می‌شه" y={1220} size={120} w={620} scale={pop(g,428)} opacity={seg(g,428,438)}/>}</>}
      {stage(B.boxEx,B.esWhy) && <Example g={g} ex={{beat:B.boxEx,kind:'box',off:123,suffix:'es',sing:[{t:'a',c:AAN},{t:'bo',join:true},{t:'x',c:SUFFIX,join:true,ring:true}],plur:[{t:'box',join:true},{t:'es',c:SUFFIX,ring:true,scale:emph(g,B.boxEx+105)}],faS:'یک جعبه',faP:'چند جعبه',scale:1.15,scan:546}}/>}
      {stage(B.esWhy,B.watchEx) && <><Halo frame={g} y={650}/><PropRow kind="box" frame={g} enters={[B.esWhy-120,B.esWhy-110,B.esWhy-100]} y={650} scale={1.15} xs={[475,270,680]}/>
        <Shell fa="es جدا شنیده می‌شه" y={1040}><div dir="ltr" style={{fontFamily:EN,fontSize:124,fontWeight:700,lineHeight:1.15,whiteSpace:'nowrap'}}><Tok t="box"/><span style={{display:'inline-block',width:seg(g,820,862)*54*(1-seg(g,862,888))}}/><Tok t="·" c={QUESTION} style={{opacity:seg(g,826,846)*(1-seg(g,862,880)),transform:`scale(${.6+seg(g,826,862)*.7})`}}/><span style={{display:'inline-block',width:seg(g,820,862)*54*(1-seg(g,862,888))}}/><Tok t="es" c={SUFFIX} ring={g>=839} style={{transform:`translateY(${-Math.sin(seg(g,839,875)*Math.PI)*26}px) scale(${emph(g,839)})`}}/></div></Shell>
        <Svg>{[0,1,2].map(i=><path key={i} d={`M${610+i*58} 880 q28 42 0 84`} stroke={SUFFIX} strokeWidth={11} fill="none" strokeLinecap="round" opacity={g>=839?.35+.3*Math.abs(Math.sin(g*.22-i*.8)):.12} strokeDasharray="14 12" strokeDashoffset={-g*2-i*9}/>)}</Svg></>}
      {stage(B.watchEx,B.classEx) && <Example g={g} ex={{beat:B.watchEx,kind:'watch',off:129,suffix:'es',sing:[{t:'a',c:AAN},{t:'wat',join:true},{t:'ch',c:SUFFIX,join:true,ring:true}],plur:[{t:'watch',join:true},{t:'es',c:SUFFIX,ring:true,scale:emph(g,B.watchEx+105)}],faS:'یک ساعت مچی',faP:'چند ساعت مچی',scale:.92,scan:946}}/>}
      {stage(B.classEx,B.dishEx) && <Example g={g} ex={{beat:B.classEx,kind:'class',off:113,suffix:'es',sing:[{t:'a',c:AAN},{t:'clas',join:true},{t:'s',c:SUFFIX,join:true,ring:true}],plur:[{t:'class',join:true},{t:'es',c:SUFFIX,ring:true,scale:emph(g,B.classEx+100)}],faS:'یک کلاس',faP:'چند کلاس',scale:1.05,scan:1118}}/>}
      {stage(B.dishEx,B.buzzEx) && <Example g={g} ex={{beat:B.dishEx,kind:'dish',off:89,suffix:'es',sing:[{t:'a',c:AAN},{t:'di',join:true},{t:'sh',c:SUFFIX,join:true,ring:true}],plur:[{t:'dish',join:true},{t:'es',c:SUFFIX,ring:true,scale:emph(g,B.dishEx+100)}],faS:'یک بشقاب',faP:'چند بشقاب',scale:1.25,scan:1269}}/>}
      {stage(B.buzzEx,B.yRule) && <Example g={g} ex={{beat:B.buzzEx,kind:'bee',off:96,suffix:'es',sing:[{t:'a',c:AAN},{t:'buz',join:true},{t:'z',c:SUFFIX,join:true,ring:true}],plur:[{t:'buzz',join:true},{t:'es',c:SUFFIX,ring:true,scale:emph(g,B.buzzEx+115)}],faS:'یک صدای وزوز',faP:'چند صدای وزوز',scale:1.05,scan:1398}}/>}
    </>}
    {stage(B.yRule,B.irr0) && <><Title text="مدل ۲: حرف قبل از y" from={B.yRule}/>
      {g>=B.vowelLetters && <RefBar items={['a','e','i','o','u']} active={vowelActive} label="حرف‌های صدادار:" g={g} from={B.vowelLetters}/>}
      {stage(B.yRule,B.yVowel) && <><Halo frame={g} y={760} color={SKY}/>
        <Card parts={[{t:'ci',join:true},{t:'t',c:SUFFIX,join:true,ring:g>=1614,scale:g>=1614?1+Math.sin(Math.min(1,(g-1614)/18)*Math.PI)*.22:1},{t:'y',join:true,ring:g<1614,scale:g<1614?1.14:1}]} fa="حرف قبل از y مهمه" y={900} size={140}/>
        {g>=1545&&g<1660&&<Svg><g transform={`translate(${640-seg(g,1560,1614)*118} 742)`}><circle r={32} fill="none" stroke={QUESTION} strokeWidth={11}/><line x1={23} y1={23} x2={58} y2={58} stroke={QUESTION} strokeWidth={13} strokeLinecap="round"/></g></Svg>}
        <Chip text="حرف قبل از y را ببین" y={1210} bg="#fff" scale={pop(g,1614)}/></>}
      {stage(B.yVowel,B.vowelLetters) && <><Halo frame={g} y={650} color={YELLOW}/><Chip text="صدادار + y ← فقط s" y={650} bg="#fff" scale={pop(g,1700)}/><Card parts={[{t:'؟',c:QUESTION,join:true,ring:g>=1700,scale:g>=1700?1+Math.sin(Math.min(1,(g-1700)/18)*Math.PI)*.25:1},{t:'y',c:SUFFIX,join:true,ring:g<1700}]} fa="حرف قبل از y صدادار بود؟" y={960} size={140}/>
        {g>=1652&&g<1760&&<Svg><g transform={`translate(${560-seg(g,1668,1700)*112} 800)`}><circle r={32} fill="none" stroke={QUESTION} strokeWidth={11}/><line x1={23} y1={23} x2={58} y2={58} stroke={QUESTION} strokeWidth={13} strokeLinecap="round"/></g></Svg>}</>}
      {stage(B.vowelLetters,B.day1) && <><Halo frame={g} y={820}/>
        <Card parts={['a','e','i','o','u'].map((t,i)=>({t,c:SUFFIX,ring:vowelActive===i,scale:pop(g,[1806,1821,1833,1845,1857][i])}))} fa="حرف‌های صدادار" y={960} size={124}/></>}
      {stage(B.day1,B.day2) && <><Svg><g transform={`rotate(${g*.6} 475 650)`}><circle cx={475} cy={650} r={102} fill={YELLOW} stroke={INK} strokeWidth={8}/>{[0,45,90,135,180,225,270,315].map(a=><line key={a} x1={475+Math.cos(a*Math.PI/180)*116} y1={650+Math.sin(a*Math.PI/180)*116} x2={475+Math.cos(a*Math.PI/180)*154} y2={650+Math.sin(a*Math.PI/180)*154} stroke={YELLOW} strokeWidth={18} strokeLinecap="round"/>)}</g><circle cx={440} cy={630} r={9} fill={INK}/><circle cx={510} cy={630} r={9} fill={INK}/><path d="M440 672q35 28 70 0" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round"/></Svg>
        <Card parts={[{t:'a',c:AAN},{t:'d',join:true},{t:'a',c:SUFFIX,join:true,ring:g>=1989,scale:g>=1989?1+Math.sin(Math.min(1,(g-1989)/18)*Math.PI)*.22:1},{t:'y',join:true,ring:g<1989}]} fa="یک روز" y={1040} size={124}/>
        {g>=1989 && <Chip text="a صداداره" y={1280} bg="#fff" scale={pop(g,1989)}/>}</>}
      {stage(B.day2,B.cityRule) && <><Svg>{[0,1,2].map(i=>g>=(i===0?B.day2:2119+(i-1)*12)&&<g key={i} opacity={seg(g,i===0?B.day2:2119+(i-1)*12,(i===0?B.day2:2119+(i-1)*12)+8)} transform={`translate(${270+i*205} ${650-Math.abs(Math.sin(g*.12+i))*22})`}><circle r={82} fill={YELLOW} stroke={INK} strokeWidth={8}/>{[0,60,120,180,240,300].map(a=><line key={a} x1={Math.cos(a*Math.PI/180)*94} y1={Math.sin(a*Math.PI/180)*94} x2={Math.cos(a*Math.PI/180)*124} y2={Math.sin(a*Math.PI/180)*124} stroke={'#FFFFFF'} strokeWidth={15} strokeLinecap="round"/>)}</g>)}</Svg>
        <MorphSuffix g={g} at={2123} base={[{t:'da',join:true},{t:'y',c:SUFFIX,join:true,ring:true}]} suffix="s" faS="یک روز" faP="چند روز" size={124}/>{g>=2145 && <Chip text="a دیگه نمیاد" y={1300} bg="#fff" scale={pop(g,2145)}/>}</>}
      {stage(B.cityRule,B.city1) && <><Halo frame={g} y={650} color={SKY}/><Prop kind="city" x={475} y={650} frame={g} scale={1.25}/><Card parts={[{t:'؟',c:QUESTION,join:true,ring:g>=2320,scale:g>=2320?1+Math.sin(Math.min(1,(g-2320)/18)*Math.PI)*.25:1},{t:'y',c:SUFFIX,join:true,ring:g<2320,scale:g>=2355?1+Math.sin(g*.3)*.08:1}]} fa="حرف قبل از y صدادار نیست" y={960} size={140}/></>}
      {stage(B.city1,B.city2) && <><Halo frame={g} y={650} color={SKY}/><Prop kind="city" x={475} y={650} frame={g} scale={1.55}/>
        <Card parts={[{t:'a',c:AAN},{t:'ci',join:true},{t:'t',c:SUFFIX,join:true,ring:g>=2545,scale:g>=2545?1+Math.sin(Math.min(1,(g-2545)/18)*Math.PI)*.22:1},{t:'y',join:true,ring:g<2545}]} fa="یک شهر" y={1040} size={124}/>
        {g>=2545 && <Chip text="t صدادار نیست" y={1280} bg="#fff" scale={pop(g,2545)}/>}</>}
      {stage(B.city2,B.yMethod) && <><Halo frame={g} y={650} color={SKY}/>
        <PropRow kind="city" frame={g} enters={[B.city2,2668,2677]} y={650} scale={1.05} xs={[475,270,680]}/>
        <MorphY g={g} at={2671} yAt={2642} base="cit" faS="یک شهر" faP="چند شهر"/></>}
      {stage(B.yMethod,B.irr0) && <><Halo frame={g} y={860}/>
        <MorphSuffix g={g} at={2795} a={false} base={[{t:'da',join:true},{t:'y',c:SUFFIX,join:true,ring:true}]} suffix="s" faS="صدادار بود" faP="صدادار بود: فقط s" y={720} size={112}/>
        <MorphY g={g} at={2850} yAt={2836} a={false} base="cit" faS="صدادار نبود" faP="صدادار نبود: ies" y={1080} size={112}/></>}
    </>}
    {stage(B.irr0,B.ex1) && <><Title text="مدل ۳: جمع بی‌قاعده" from={B.irr0}/>
      {stage(B.irr0,B.man) && <><PeopleRow frame={g} enters={[B.irr0,B.irr0+22,B.irr0+44,B.irr0+66]} y={560}/>
        <Chip text="شکل خودشون رو دارن" y={980} scale={pop(g,B.irr0+45)}/></>}
      {stage(B.man,B.woman) && <><PeopleRow frame={g} enters={[B.man,3163,3174]} kind="man" y={560}/>
        <MorphFlip g={g} at={3167} pre="m" from="a" to="e" post="n" faS="یک مرد" faP="مردها"/></>}
      {stage(B.woman,B.child) && <><PeopleRow frame={g} enters={[B.woman,3248,3258]} kind="woman" y={560}/>
        <MorphFlip g={g} at={3252} pre="wom" from="a" to="e" post="n" faS="یک زن" faP="زن‌ها" size={118}/>
        {g>=3278 && <Shell y={1290} w={700}><div dir="ltr" style={{fontFamily:EN,fontSize:76,fontWeight:700,lineHeight:1.15,whiteSpace:'nowrap'}}><Tok t="wom"/><Tok t="a" c={SUFFIX} ring={g>=3285&&g<3306} style={{transform:`scale(${g>=3285&&g<3306?1.28:1})`}}/><Tok t="n"/><Tok t=" ≠ " c={INK}/><Tok t="wom"/><Tok t="e" c={SUFFIX} ring={g>=3306} style={{transform:`scale(${g>=3306?emph(g,3306):1})`}}/><Tok t="n"/></div></Shell>}</>}
      {stage(B.child,B.person) && <><PeopleRow frame={g} enters={[B.child,3415,3424]} kind="child" y={600}/>
        <MorphSuffix g={g} at={3418} base={[{t:'child',join:true}]} suffix="ren" faS="یک بچه" faP="بچه‌ها" size={112}/></>}
      {stage(B.person,B.ex1) && <><PeopleRow frame={g} enters={[B.person,3534,3546]} y={560}/>
        <MorphPeople g={g} at={3538}/></>}
    </>}
    {stage(B.ex1,B.sum1) && <><Title text="حالا تو بگو" from={B.ex1}/><Mascot x={118} y={1335} frame={g} scale={.55}/>
      {g>=B.ex2 && g<B.ex2a && <RefBar items={['a','e','i','o','u']} active={vowelActive} label="حرف‌های صدادار:" g={g} from={B.ex2}/>}
      {stage(B.ex1,B.ex2) && <><Halo frame={g} y={650} color={YELLOW}/><RefBar items={['s','x','z','sh','ch']} active={g>=3650&&g<3818?0:-1} label="آخر اسم:" g={g} from={B.ex1}/>
        <PropRow kind="bus" frame={g} enters={[B.ex1,3818,3830]} y={650} scale={1.05} xs={[475,280,680]}/>
        <Countdown frame={g} from={3744} to={3818}/>{g>=3818 && <Confetti frame={g} from={3818}/>}
        <MorphSuffix g={g} at={3818} a={false} blank base={[{t:'bu',join:true},{t:'s',c:SUFFIX,join:true,ring:g>=3650,scale:g>=3650&&g<3818?1+Math.sin((g-3705)*.28)*.1:1}]} suffix="es" faS="چند اتوبوس؟" faP="چند اتوبوس" x={575} y={1075} w={650} size={118} ringAfter={GREEN}/></>}
      {stage(B.ex2,B.sum1) && <><Halo frame={g} y={650} color={SKY}/>
        <PropRow kind="baby" frame={g} enters={[B.ex2,4203,4215]} y={640} scale={1.0} xs={[475,280,680]}/>
        <Countdown frame={g} from={4134} to={4203}/>{g>=4203 && <Confetti frame={g} from={4203}/>}
        <MorphY g={g} at={4203} yAt={4203} iesFrom={4196} blank showY base="bab" baseRing={g>=4060&&g<4203} faS="چند نوزاد؟" faP="چند نوزاد" x={575} y={1075} w={650} size={118} ringAfter={GREEN}/></>}
    </>}
    {stage(B.sum1,B.comment) && <><Title text="جمع‌بندی" from={B.sum1}/>
      <MorphSuffix g={g} at={4458} a={false} base={[{t:'box',join:true}]} suffix="es" faS="آخر اسم s/x/z/sh/ch" faP="آخر اسم s/x/z/sh/ch: es" y={598} size={96}/>
      {g>=B.sum2 && <><MorphY g={g} at={4605} yAt={4582} a={false} base="cit" faS="صدادار نبود" faP="صدادار نبود: ies" x={675} y={828} w={380} size={72}/>
        <MorphSuffix g={g} at={4788} a={false} base={[{t:'da',join:true},{t:'y',c:SUFFIX,join:true,ring:true}]} suffix="s" faS="صدادار بود" faP="صدادار بود: فقط s" x={285} y={828} w={380} size={72}/></>}
      {g>=B.sum3 && <><MorphFlip g={g} at={4866} a={false} pre="m" from="a" to="e" post="n" faS="man" faP="مردها" x={675} y={1042} w={380} size={72}/>
        <MorphFlip g={g} at={4894} a={false} pre="wom" from="a" to="e" post="n" faS="woman" faP="زن‌ها" x={285} y={1042} w={380} size={72}/>
        <MorphSuffix g={g} at={4911} a={false} base={[{t:'child',join:true}]} suffix="ren" faS="child" faP="بچه‌ها" x={675} y={1252} w={380} size={72}/>
        <MorphPeople g={g} at={4945} a={false} x={285} y={1252} w={380} size={72}/></>}
    </>}
    {stage(B.comment,B.close1) && <><Title text="سؤال کامنت" from={B.comment}/><Halo frame={g} y={650} color={PINK}/>
      <PropRow kind="story" frame={g} enters={[B.comment]} y={660} scale={1.32} xs={[475,280,680]}/>
      {g>=4975 && <Card parts={[{t:'story',join:true},{t:'→',c:INK},{t:'',blank:true}]} fa="چند داستان؟" x={575} y={1075} w={650} size={104} scale={pop(g,4975)*(g>=5005?1+Math.sin(g*.25)*.02:1)} opacity={seg(g,4975,4981)}/>}
      {g>=5046 && <Chip text="کامنت کن" y={1300} scale={pop(g,5046)}/>}
      <Mascot x={118} y={1335} frame={g} scale={.55} emotion="confused" pose="shrug"/></>}
    {g>=B.close1 && <><Title text="قسمت بعد" from={B.close1}/><Halo frame={g} y={760}/>{g>=B.close2&&<Confetti frame={g} from={B.close2}/>}
      <Card parts={[{t:'There',c:SUBJECT},{t:'is',c:TOBE},{t:'/',c:QUESTION},{t:'There',c:SUBJECT},{t:'are',c:TOBE}]} fa="وجود داشتن" y={815} size={72} w={800} scale={pop(g,B.close1+15)}/>
      {g>=B.close2 && <div style={{position:'absolute',left:475,top:1125,transform:'translate(-50%,-50%)',display:'flex',gap:24,zIndex:30,direction:'ltr'}}>
        {['@Prospect.pro','@Pixlod'].map((n,i)=><div key={n} dir="ltr" style={{background:'#fff',color:INK,border:`8px solid ${INK}`,borderRadius:999,padding:'14px 30px',fontFamily:EN,fontSize:50,fontWeight:700,boxShadow:'10px 10px 0 rgba(16,35,63,.5)',transform:`scale(${pop(g,B.close2+12+i*12)})`}}>{n}</div>)}
      </div>}
      {g>=B.close3 && <Chip text="می‌بینمت!" y={1345} bg={PINK} scale={pop(g,B.close3+5)}/>}</>}
  </AbsoluteFill>;
};
void _Classroom; void _Wave; void _Rain; void Floaters;

void MorphTrap;
