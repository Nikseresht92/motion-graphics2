import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { BRIGHT_PALETTE, BrightBackdrop, MascotCharacter, StickerChip, StickerTitle, rangeMap } from '../../../engine';
import { G9P5_BEATS as B } from '../storyboard';
const { ink: INK, teal: TEAL, yellow: YELLOW, pink: PINK } = BRIGHT_PALETTE;
const FONT = "'Vazirmatn', system-ui, sans-serif";
const EN = "'Andika', 'Vazirmatn', sans-serif";
const AMBER = '#B8860B'; const SKY = '#00A8FF'; const CORAL = '#FF4D3D'; const GREEN = '#00A651';
const clamp01 = (v:number)=>Math.max(0,Math.min(1,v));
const seg=(g:number,a:number,b:number)=>clamp01(rangeMap(g,a,b,0,1));
const pop=(g:number,at:number)=>g<at?0:0.55+seg(g,at,at+12)*0.55-seg(g,at+12,at+22)*0.1;
const Svg:React.FC<{children:React.ReactNode}>=({children})=>(<svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute',inset:0}}>{children}</svg>);
const Mascot:React.FC<{x:number;y:number;frame:number;scale?:number}>=({x,y,frame,scale=.8})=>(
 <Svg><ellipse cx={x} cy={y+8} rx={110*scale} ry={18} fill="#123" opacity={.25}/><MascotCharacter x={x} y={y+Math.sin(frame*.16)*7} scale={scale} frame={frame+40} emotion="happy" pose="point" look="center" hoodieColor={TEAL}/></Svg>);
type P={t:string;c?:string;join?:boolean;ring?:boolean};
const Row:React.FC<{parts:P[];size?:number}>=({parts,size=104})=>(<div dir="ltr" style={{fontFamily:EN,fontSize:size,fontWeight:700,lineHeight:1.15,whiteSpace:'nowrap'}}>{parts.map((p,i)=>(<span key={i} style={{color:p.c??AMBER,position:'relative',display:'inline-block',padding:p.ring?'0 8px':0,border:p.ring?'7px solid #FFC400':'none',borderRadius:p.ring?24:0}}>{p.t}{i<parts.length-1&&!p.join?'\u00A0':''}</span>))}</div>);
const Card:React.FC<{parts:P[];fa?:string;y?:number;size?:number;scale?:number;strike?:boolean;ring?:string;w?:number}>=({parts,fa,y=820,size=104,scale=1,strike,ring,w=920})=>(
 <div style={{position:'absolute',left:540,top:y,width:w,boxSizing:'border-box',transform:`translate(-50%,-50%) scale(${scale})`,background:'#fff',border:`10px solid ${ring??INK}`,borderRadius:48,boxShadow:ring?`0 0 0 8px ${ring},14px 14px 0 rgba(16,35,63,.5)`:'14px 14px 0 rgba(16,35,63,.5)',padding:'28px 18px 24px',textAlign:'center',zIndex:20}}>
  <div style={{position:'relative',display:'inline-block'}}><Row parts={parts} size={size}/>{strike&&<div style={{position:'absolute',left:'-4%',right:'-4%',top:'52%',height:14,background:CORAL,borderRadius:8,transform:'rotate(-3deg)'}}/>}</div>
  {fa&&<div style={{fontFamily:FONT,fontSize:56,fontWeight:800,color:INK,direction:'rtl',marginTop:8}}>{fa}</div>}
 </div>);
const Chip:React.FC<{text:string;y?:number;bg?:string}>=({text,y=430,bg=YELLOW})=>(<StickerChip x={540} y={y} text={text} bg={bg} color={INK} fontSize={58}/>);
const Prop:React.FC<{kind:string;x:number;y:number;frame:number;scale?:number}>=({kind,x,y,frame,scale=1})=>{
 const bob=Math.sin(frame*.09+x)*8;
 const face=(cx:number,cy:number,r:number,skin:string,hair:string)=>(<g><circle cx={cx} cy={cy} r={r} fill={skin} stroke={INK} strokeWidth={7}/><path d={`M ${cx-r} ${cy-r*.1} A ${r} ${r} 0 0 1 ${cx+r} ${cy-r*.1} Q ${cx} ${cy-r*.85} ${cx-r} ${cy-r*.1} Z`} fill={hair}/><circle cx={cx-r*.32} cy={cy+r*.08} r={6} fill={INK}/><circle cx={cx+r*.32} cy={cy+r*.08} r={6} fill={INK}/><path d={`M ${cx-r*.3} ${cy+r*.42} q ${r*.3} ${r*.28} ${r*.6} 0`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round"/></g>);
 return <Svg><g transform={`translate(${x} ${y+bob}) scale(${scale})`}>
 {kind==='computer'&&<><rect x={-95} y={-70} width={190} height={125} rx={18} fill={SKY} stroke={INK} strokeWidth={8}/><rect x={-72} y={-48} width={144} height={82} rx={10} fill="#DFF6FF"/><path d="M0 55v35M-55 100h110" stroke={INK} strokeWidth={12} strokeLinecap="round"/></>}
 {kind==='apple'&&<><path d="M0-45 C-70-95-125-20-95 55 C-70 115-20 105 0 82 C20 105 70 115 95 55 C125-20 70-95 0-45Z" fill={CORAL} stroke={INK} strokeWidth={8}/><path d="M0-48 Q8-92 42-105" fill="none" stroke="#6B3410" strokeWidth={11} strokeLinecap="round"/><ellipse cx={52} cy={-82} rx={42} ry={20} fill={GREEN} stroke={INK} strokeWidth={6} transform="rotate(-24 52 -82)"/></>}
 {kind==='eraser'&&<><rect x={-105} y={-48} width={210} height={96} rx={24} fill={PINK} stroke={INK} strokeWidth={8} transform="rotate(-8)"/><rect x={-105} y={-48} width={62} height={96} rx={20} fill="#fff" stroke={INK} strokeWidth={7} transform="rotate(-8)"/></>}
 {kind==='book'&&<><path d="M-85-65 Q-40-85 0-62 Q40-85 85-65 V75 Q40 55 0 78 Q-40 55-85 75Z" fill="#fff" stroke={INK} strokeWidth={8}/><line x1={0} y1={-62} x2={0} y2={78} stroke={INK} strokeWidth={6}/><path d="M-62-35q28-10 48 2M14-33q20-12 48-2" stroke={SKY} strokeWidth={7} fill="none"/></>}
 {kind==='box'&&<><path d="M-90-35 L0-85 L90-35 V70 L0 115 L-90 70Z" fill="#E8A33D" stroke={INK} strokeWidth={8}/><path d="M-90-35 L0 12 L90-35M0 12v103" fill="none" stroke={INK} strokeWidth={7}/></>}
 {kind==='watch'&&<><circle r={82} fill="#fff" stroke={INK} strokeWidth={9}/><path d="M0 0V-52M0 0l38 24" stroke={INK} strokeWidth={10} strokeLinecap="round"/><circle r={10} fill={CORAL}/></>}
 {kind==='city'&&<><rect x={-95} y={-20} width={58} height={125} fill={SKY} stroke={INK} strokeWidth={7}/><rect x={-28} y={-90} width={66} height={195} fill={YELLOW} stroke={INK} strokeWidth={7}/><rect x={48} y={-45} width={58} height={150} fill={PINK} stroke={INK} strokeWidth={7}/></>}
 {kind==='people'&&<>{face(-52,0,52,'#FFD9B3','#222')}{face(54,0,52,'#C68B59','#111')}</>}
 {kind==='child'&&face(0,0,68,'#FFD9B3','#5B3418')}
 </g></Svg>;
};
const Bg:React.FC<{frame:number;seed:number}>=({frame,seed})=>(<BrightBackdrop id={`p5-${seed}`} top="#00A651" bottom="#00A8FF" accent={YELLOW} frame={frame} seed={seed}/>);
const Title:React.FC<{text:string}>=({text})=>(<StickerTitle text={text} pop={1} fontSize={82} color={CORAL}/>);

export const ScenePart5:React.FC=()=>{
 const g=useCurrentFrame();
 const stage=(a:number,b:number)=>g>=a&&g<b;
 return <AbsoluteFill style={{overflow:'hidden',background:'#00A651'}}>
  <Bg frame={g} seed={5}/>
  {stage(B.hook1,B.noun)&&<><Title text="یک چیز، چند چیز"/><Prop kind="computer" x={540} y={520} frame={g}/>{g<B.hook2?<Card parts={[{t:'a',c:CORAL},{t:'computer'}]} fa="یک کامپیوتر" scale={pop(g,0)}/>:<><Prop kind="computer" x={330} y={520} frame={g} scale={.75}/><Prop kind="computer" x={750} y={520} frame={g} scale={.75}/><Card parts={[{t:'computer',join:true},{t:'s',c:CORAL,ring:g>B.hook2+55}]} fa="چند کامپیوتر" scale={pop(g,B.hook2+35)}/></>}<Mascot x={150} y={1420} frame={g} scale={.72}/></>}
  {stage(B.noun,B.a1)&&<><Title text="مفرد و جمع"/><Card parts={[{t:'computer'}]} fa="یک چیز = مفرد" y={700} scale={pop(g,B.noun+20)}/><Card parts={[{t:'computers'}]} fa="چند چیز = جمع" y={1030} scale={pop(g,B.noun+75)}/></>}
  {stage(B.a1,B.ruleA)&&<><Title text="a یا an؟"/>
    {stage(B.a1,B.an1)&&<><Prop kind="computer" x={540} y={520} frame={g}/><Card parts={[{t:'a',c:CORAL,ring:true},{t:'computer'}]} fa="یک کامپیوتر" scale={pop(g,B.a1+35)}/></>}
    {stage(B.an1,B.apple)&&<><Prop kind="eraser" x={540} y={520} frame={g}/><Card parts={g<B.an2+55?[{t:'eraser'}]:[{t:'a',c:CORAL,join:true},{t:'n',c:CORAL,join:true,ring:g<B.an2+95},{t:' eraser'}]} fa="یک پاک‌کن" scale={pop(g,B.an1+25)}/>{g>=B.an2&&<Chip text="صدای اول: اِ" y={1130}/>}</>}
    {stage(B.apple,B.ruleA)&&<><Prop kind="apple" x={540} y={520} frame={g}/><Card parts={[{t:'an',c:CORAL},{t:'apple'}]} fa="یک سیب" scale={pop(g,B.apple+55)}/><Chip text="صدای اول: اَ" y={1130}/></>}
  </>}
  {stage(B.ruleA,B.s1)&&<><Title text="قانون a و an"/><Card parts={[{t:'a',c:CORAL},{t:'computer'}]} fa="یک کامپیوتر" y={690} scale={pop(g,B.ruleA+90)}/><Card parts={[{t:'an',c:CORAL},{t:'apple'}]} fa="یک سیب" y={1020} scale={pop(g,B.ruleA+55)}/><Chip text="صدایی مثل اَ یا اِ ← an" y={1280}/></>}
  {stage(B.s1,B.es1)&&<><Title text="جمع با s"/>
    {stage(B.s1,B.s2)&&<><Prop kind="people" x={540} y={500} frame={g}/><Card parts={g<B.s1+65?[{t:'student'}]:[{t:'student',join:true},{t:'s',c:CORAL,ring:true}]} fa={g<B.s1+65?'دانش‌آموز':'چند دانش‌آموز'} scale={pop(g,B.s1+20)}/></>}
    {stage(B.s2,B.s3)&&<><Prop kind="book" x={540} y={500} frame={g}/><Card parts={g<B.s2+45?[{t:'book'}]:[{t:'book',join:true},{t:'s',c:CORAL,ring:true}]} fa={g<B.s2+45?'کتاب':'چند کتاب'} scale={pop(g,B.s2+15)}/></>}
    {stage(B.s3,B.es1)&&<><Card parts={[{t:'students'}]} fa="چند دانش‌آموز" y={690}/><Card parts={[{t:'books'}]} fa="چند کتاب" y={1020}/><Chip text="بدون a و an" y={1280}/></>}
  </>}
  {stage(B.es1,B.ies1)&&<><Title text="جمع با es"/>
    {stage(B.es1,B.es2)&&<><Prop kind="box" x={540} y={500} frame={g}/><Card parts={g<B.es1+45?[{t:'box'}]:[{t:'box',join:true},{t:'es',c:CORAL,ring:true}]} fa={g<B.es1+45?'جعبه':'چند جعبه'}/></>}
    {stage(B.es2,B.ies1)&&<><Prop kind="watch" x={540} y={500} frame={g}/><Card parts={g<B.es2+45?[{t:'watch'}]:[{t:'watch',join:true},{t:'es',c:CORAL,ring:true}]} fa={g<B.es2+45?'ساعت':'چند ساعت'}/></>}
  </>}
  {stage(B.ies1,B.irr1)&&<><Title text="city و day"/>
    {stage(B.ies1,B.days)&&<><Prop kind="city" x={540} y={500} frame={g}/><Card parts={g<B.ies2+35?[{t:'cit',join:true},{t:'y',c:CORAL,ring:g>=B.ies2}]:[{t:'cit',join:true},{t:'ies',c:CORAL,ring:g<B.ies2+95}]} fa={g<B.ies2+35?'شهر':'چند شهر'}/></>}
    {stage(B.days,B.irr1)&&<><Card parts={g<B.days+45?[{t:'day'}]:[{t:'day',join:true},{t:'s',c:CORAL,ring:true}]} fa={g<B.days+45?'روز':'چند روز'} y={760}/><Chip text="y سر جاش موند" y={1080}/></>}
  </>}
  {stage(B.irr1,B.trap1)&&<><Title text="شکل آماده جمع"/>
    {stage(B.irr1,B.irr2)&&<Card parts={[{t:'man'},{t:'→',c:INK},{t:'men',c:CORAL}]} fa="مرد = مردها" size={112}/>}
    {stage(B.irr2,B.irr3)&&<Card parts={[{t:'woman'},{t:'→',c:INK},{t:'women',c:CORAL}]} fa="زن = زن‌ها" size={104}/>}
    {stage(B.irr3,B.irr4)&&<><Prop kind="child" x={540} y={500} frame={g}/><Card parts={[{t:'child'},{t:'→',c:INK},{t:'children',c:CORAL}]} fa="بچه = بچه‌ها" size={92}/></>}
    {stage(B.irr4,B.trap1)&&<><Prop kind="people" x={540} y={500} frame={g}/><Card parts={[{t:'person'},{t:'→',c:INK},{t:'people',c:CORAL}]} fa="یک آدم = آدم‌ها" size={96}/><Chip text="آخر جمع s نیومده" y={1130}/></>}
  </>}
  {stage(B.trap1,B.ex1)&&<><Title text="دام امتحانی"/>
    {stage(B.trap1,B.trap2)&&<Card parts={g<B.trap1+150?[{t:'a',c:CORAL},{t:'students'}]:[{t:'students'}]} fa={g<B.trap1+150?'غلطه':'درستش اینه'} strike={g>=B.trap1+45&&g<B.trap1+150} ring={g>=B.trap1+150?GREEN:undefined}/>}
    {stage(B.trap2,B.ex1)&&<Card parts={g<B.trap2+55?[{t:'childs'}]:[{t:'children'}]} fa={g<B.trap2+55?'غلطه':'جمع child'} strike={g<B.trap2+55} ring={g>=B.trap2+55?GREEN:undefined}/>}
  </>}
  {stage(B.ex1,B.summary)&&<><Title text="حالا تو بگو"/><Mascot x={150} y={1420} frame={g} scale={.72}/>
    {stage(B.ex1,B.ex2)&&<>{g<B.ex1ans?<><Prop kind="watch" x={540} y={620} frame={g}/><Chip text="چند ساعت" y={950}/></>:<Card parts={[{t:'watches'}]} fa="چند ساعت" ring={GREEN}/>}</>}
    {stage(B.ex2,B.summary)&&<>{g<B.ex2ans?<><Prop kind="child" x={540} y={620} frame={g}/><Chip text="بچه‌ها" y={950}/></>:<Card parts={[{t:'children'}]} fa="بچه‌ها" ring={GREEN}/>}</>}
  </>}
  {stage(B.summary,B.comment)&&<><Title text="جمع‌بندی"/><Card parts={[{t:'a computer',c:AMBER},{t:'/',c:INK},{t:'an apple',c:AMBER}]} fa="یک چیز" y={620} size={76}/><Card parts={[{t:'students books'}]} fa="چند چیز، بدون a و an" y={930} size={84}/><Card parts={[{t:'cities children'}]} fa="شکل‌های جمع" y={1170} size={84}/></>}
  {stage(B.comment,B.closing1)&&<><Title text="سؤال کامنت"/><Prop kind="apple" x={540} y={520} frame={g}/><div style={{position:'absolute',left:540,top:850,transform:'translate(-50%,-50%)',background:'#fff',border:`10px solid ${INK}`,borderRadius:48,padding:'30px 42px',boxShadow:'14px 14px 0 rgba(16,35,63,.5)',zIndex:20}}><div dir="ltr" style={{fontFamily:EN,fontSize:112,fontWeight:700,color:AMBER,whiteSpace:'nowrap'}}><span style={{display:'inline-block',width:150,borderBottom:'12px solid #10233F',marginRight:24}}>&nbsp;</span>apple</div><div style={{fontFamily:FONT,fontSize:56,fontWeight:800,textAlign:'center'}}>یعنی یک سیب</div></div><Mascot x={150} y={1420} frame={g} scale={.72}/></>}
  {stage(B.closing1,4211)&&<><Title text="قسمت بعد"/><Card parts={[{t:'There is',c:SKY},{t:'/',c:INK},{t:'There are',c:SKY}]} fa="جمله می‌سازیم" y={700} size={92}/>
   {g>=B.closing2&&<div style={{position:'absolute',left:540,top:1080,transform:'translate(-50%,-50%)',display:'flex',gap:28,zIndex:30}}>{['Prospect.pro','Pixlod'].map(n=>(<div key={n} dir="ltr" style={{background:'#fff',color:INK,border:`8px solid ${INK}`,borderRadius:999,padding:'18px 38px',fontFamily:EN,fontSize:58,fontWeight:700,boxShadow:'10px 10px 0 rgba(16,35,63,.5)'}}>{n}</div>))}</div>}
   {g>=B.goodbye&&<Chip text="می‌بینمت!" y={1320} bg={PINK}/>}
  </>}
 </AbsoluteFill>;
};
