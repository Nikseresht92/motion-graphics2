import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { MascotCharacter, rangeMap } from '../../../engine';
import { G9P8_BEATS as B } from '../storyboard';

/* منطق فضایی ثابت قسمت ۸ (نسخه اصلاح‌شده پس از ممیزی همتا):
   سؤال بالای قاب می‌ماند؛ زیر آن دو ردیف ثابت مثبت و منفی، هرکدام سه خانه هم‌تراز.
   ضمیر و فعل از سؤال «کپی متحرک» می‌شوند و اصلشان در سؤال می‌ماند.
   مسیرها در دو کریدور افقی جدا بین کارت‌ها حرکت می‌کنند (ضمیر کریدور بالا، فعل کریدور پایین)
   و برای ردیف منفی از کانال راست کارت‌ها پایین می‌روند؛ هیچ توکنی روی متن، شخصیت یا خانه دیگر نمی‌افتد.
   رنگ نقش ثابت است: ضمیر آبی، فعل و آپاستروف قرمز، n/t بنفش، متمم کهربایی.
   Yes فیروزه‌ای و No آلویی‌اند؛ هیچ‌کدام معنای درست/غلط ندارند و No قرمز نیست.
   نشانه معنایی (کوله‌پشتی/کتاب/تخته) از اول صحنه و پیش از مکث روی کارت هست تا دلیل Yes/No روشن باشد؛
   تیک یا رنگ درستی پیش از جواب نیست. در مکث خانه‌ها خالی و خنثی‌اند.
   همه عناصر داخل safe zone اینستاگرام‌اند: لبه راست کارت‌ها ۷۹۰ و کانال پرواز حداکثر تا ~۹۲۰. */
const INK='#10233F', SUBJECT='#1565C0', TOBE='#E53935', NOT='#7B1FA2', COMP='#B26A00';
const YES='#007F73', NO='#8E24AA', YELLOW='#FFC400', GREEN='#00A651', SKY='#00A8FF', PINK='#FF4D7D';
const FONT="'Vazirmatn',system-ui,sans-serif", EN="'Andika','Vazirmatn',sans-serif";
const CX=430, QY=600, ROW1=900, ROW2=1180;
const SLOT_X=[260,470,675], SLOT_W=[180,180,200];
const LANE_P1=712, LANE_V1=780, LANE_P2=1012, LANE_V2=1072, CHANNEL_X=852;
const clamp01=(v:number)=>Math.max(0,Math.min(1,v));
const seg=(f:number,a:number,b:number)=>clamp01(rangeMap(f,a,b,0,1));
const ease=(t:number)=>1-Math.pow(1-t,3);
const easeIO=(t:number)=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const pop=(f:number,at:number)=>.92+.08*ease(seg(f,at,at+14));
const lerp=(a:number,b:number,t:number)=>a+(b-a)*t;
/* مسیر چندنقطه‌ای با پارامتر طول کمان: سرعت توکن در همه قطعه‌ها یکنواخت می‌ماند */
const path=(pts:[number,number][],t:number):[number,number]=>{
 const lens=pts.slice(1).map((p,i)=>Math.hypot(p[0]-pts[i][0],p[1]-pts[i][1]));
 const total=lens.reduce((a,b)=>a+b,0)||1; let d=clamp01(t)*total;
 for(let i=0;i<lens.length;i++){if(d<=lens[i]||i===lens.length-1){const u=lens[i]?d/lens[i]:0;return[lerp(pts[i][0],pts[i+1][0],u),lerp(pts[i][1],pts[i+1][1],u)];}d-=lens[i];}
 return pts[pts.length-1];
};

type Seg={from:number;to:number;q:string[];pron:number;verb:number;pol:'yes'|'no'|'both'|'none';answerAt?:number;icon:string;role:string;phase:string;label:string};
const SEGS:Seg[]=[
 {from:B.guided,to:B.intro,q:['Is','she','a','student?'],pron:1,verb:0,pol:'both',answerAt:B.patternAnswer,icon:'girl',role:'student',phase:'الگو',label:'روش جواب کوتاه'},
 {from:B.intro,to:B.p1q,q:['Is','she','a','student?'],pron:1,verb:0,pol:'none',icon:'girl',role:'student',phase:'پیش‌بینی',label:'قبل از من بگو'},
 {from:B.p1q,to:B.p2q,q:['Is','he','a','student?'],pron:1,verb:0,pol:'yes',answerAt:B.p1a,icon:'boy',role:'student',phase:'مثبت',label:'پیش‌بینی کن'},
 {from:B.p2q,to:B.p3q,q:['Is','it','a','book?'],pron:1,verb:0,pol:'yes',answerAt:B.p2a,icon:'object',role:'book',phase:'مثبت',label:'پیش‌بینی کن'},
 {from:B.p3q,to:B.p4q,q:['Are','we','students?'],pron:1,verb:0,pol:'yes',answerAt:B.p3a,icon:'group',role:'student',phase:'مثبت',label:'پیش‌بینی کن'},
 {from:B.p4q,to:B.negLabel,q:['Are','they','students?'],pron:1,verb:0,pol:'yes',answerAt:B.p4a,icon:'group',role:'student',phase:'مثبت',label:'پیش‌بینی کن'},
 {from:B.negLabel,to:B.n1q,q:['Are','they','students?'],pron:1,verb:0,pol:'yes',answerAt:B.p4a,icon:'group',role:'student',phase:'منفی',label:'حالا منفی'},
 {from:B.n1q,to:B.n2q,q:['Is','he','a','teacher?'],pron:1,verb:0,pol:'no',answerAt:B.n1a,icon:'boy',role:'student',phase:'منفی',label:'پیش‌بینی کن'},
 {from:B.n2q,to:B.n3q,q:['Is','it','a','pen?'],pron:1,verb:0,pol:'no',answerAt:B.n2a,icon:'object',role:'book',phase:'منفی',label:'پیش‌بینی کن'},
 {from:B.n3q,to:B.n4q,q:['Are','we','teachers?'],pron:1,verb:0,pol:'no',answerAt:B.n3a,icon:'group',role:'student',phase:'منفی',label:'پیش‌بینی کن'},
 {from:B.n4q,to:B.summary,q:['Are','they','teachers?'],pron:1,verb:0,pol:'no',answerAt:B.n4a,icon:'group',role:'student',phase:'منفی',label:'پیش‌بینی کن'},
 {from:B.summary,to:B.comment,q:['Is','she','a','student?'],pron:1,verb:0,pol:'both',answerAt:B.summary,icon:'girl',role:'student',phase:'جمع‌بندی',label:'همان روش'},
 {from:B.comment,to:B.next,q:['Is','she','a','teacher?'],pron:1,verb:0,pol:'yes',icon:'girl',role:'teacher',phase:'کامنت',label:'تو بنویس'},
];
const tokenColor=(s:Seg,i:number)=>i===s.pron?SUBJECT:i===s.verb?TOBE:COMP;
const qLayout=(q:string[])=>{
 const widths=q.map(t=>Math.max(52,t.length*39)); const gap=30;
 const total=widths.reduce((a,b)=>a+b,0)+gap*(q.length-1); let x=CX-total/2;
 return q.map((t,i)=>{const cx=x+widths[i]/2;x+=widths[i]+gap;return{t,cx,w:widths[i]};});
};
const Svg:React.FC<{children:React.ReactNode}>=({children})=><svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute',inset:0}}>{children}</svg>;
const Bg:React.FC<{frame:number}>=({frame})=>{
 /* تغییر رنگ فقط در مرز فازهای معنادار و با انتقال نرم ۶۰ فریمی، نه ناگهانی وسط صحنه */
 const stops:[number,string,string][]=[[0,'#00A651','#0066D6'],[B.intro,'#0096C7','#00A651'],[B.negLabel,'#5E35B1','#1565C0'],[B.summary,'#0066D6','#00A651'],[B.next,'#00B84F','#0066D6']];
 let i=0;while(i<stops.length-2&&frame>=stops[i+1][0])i++;
 const t=easeIO(seg(frame,stops[i+1][0]-60,stops[i+1][0]));
 const mix=(a:string,b:string)=>{const pa=[1,3,5].map(j=>parseInt(a.slice(j,j+2),16));const pb=[1,3,5].map(j=>parseInt(b.slice(j,j+2),16));return`rgb(${pa.map((v,j)=>Math.round(v+(pb[j]-v)*t)).join(',')})`;};
 return <Svg><defs><linearGradient id="p8bg" x1="0" y1="0" x2=".7" y2="1"><stop offset="0%" stopColor={mix(stops[i][1],stops[i+1][1])}/><stop offset="100%" stopColor={mix(stops[i][2],stops[i+1][2])}/></linearGradient></defs>
 <rect width={1080} height={1920} fill="url(#p8bg)"/>
 <circle cx={CX} cy={880} r={455+Math.sin(frame*.08)*14} fill="#fff" opacity={.12}/>
 <circle cx={CX} cy={880} r={340} fill="none" stroke="#fff" strokeWidth={9} opacity={.22}/>
 <circle cx={CX} cy={880} r={250} fill="none" stroke={YELLOW} strokeWidth={7} strokeDasharray="26 20" opacity={.22} transform={`rotate(${frame*.25} ${CX} 880)`}/>
 {Array.from({length:18}).map((_,j)=><circle key={j} cx={70+(j%6)*145} cy={390+Math.floor(j/6)*390+((Math.floor(frame/45)+j)%3)*16} r={7+((j+Math.floor(frame/45))%3)*4} fill="#fff" opacity={.13}/>)}
 </Svg>;
};
const Person:React.FC<{x:number;y:number;girl?:boolean;scale?:number}>=({x,y,girl,scale=1})=>(
 <g transform={`translate(${x} ${y}) scale(${scale})`}>
  {girl&&<path d="M-42 8 Q-50 78 -28 92 L28 92 Q50 78 42 8 Q34 -42 0 -44 Q-34 -42 -42 8Z" fill="#222" stroke={INK} strokeWidth={5}/>}
  <path d="M-38 96 L-30 38 Q0 24 30 38 L38 96 Q0 108 -38 96Z" fill={girl?PINK:SKY} stroke={INK} strokeWidth={6}/>
  <circle r={38} fill="#FFD9B3" stroke={INK} strokeWidth={6}/>
  <path d={girl?"M-38 2 A38 38 0 0 1 38 2 Q18 -22 0 -18 Q-18 -22 -38 2Z":"M-38 -8 A38 38 0 0 1 38 -8 Q0 -34 -38 -8Z"} fill="#222"/>
  <circle cx={-13} cy={8} r={4.5} fill={INK}/><circle cx={13} cy={8} r={4.5} fill={INK}/>
  <path d="M-12 22 Q0 31 12 22" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round"/>
 </g>);
/* نشانه معنایی از اول صحنه هست: کوله‌پشتی یعنی دانش‌آموز است، کتاب یعنی کتاب است، تخته یعنی معلم است.
   دلیل Yes/No پیش از مکث روشن است، بدون تیک و بدون رنگ درستی. */
const Sign:React.FC<{frame:number;seg:Seg}>=({frame,seg:s})=>{
 const x=145,y=428+Math.sin(frame*.12)*4;
 const k=pop(frame,s.from);
 return <Svg><g transform={`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`}>
  <circle cx={x} cy={y} r={84} fill="#FFF9EC" stroke={INK} strokeWidth={8}/>
  {s.icon==='girl'&&<Person x={x} y={y-30} girl scale={.8}/>}
  {s.icon==='boy'&&<Person x={x} y={y-30} scale={.8}/>}
  {s.icon==='group'&&<><Person x={x-40} y={y-20} scale={.6}/><Person x={x+40} y={y-20} girl scale={.6}/><Person x={x} y={y-50} scale={.64}/></>}
  {s.icon==='object'&&<><path d={`M${x-56} ${y-46} Q${x-27} ${y-62} ${x} ${y-44} Q${x+27} ${y-62} ${x+56} ${y-46} V${y+52} Q${x+27} ${y+36} ${x} ${y+54} Q${x-27} ${y+36} ${x-56} ${y+52}Z`} fill="#fff" stroke={INK} strokeWidth={7}/><line x1={x} y1={y-44} x2={x} y2={y+54} stroke={INK} strokeWidth={5}/><path d={`M${x-38} ${y-16}q17-7 27 1M${x+11} ${y-15}q10-8 27-1M${x-38} ${y+10}q17-7 27 1M${x+11} ${y+11}q10-8 27-1`} stroke={SKY} strokeWidth={6} fill="none"/></>}
  {s.role==='student'&&s.icon!=='object'&&<g transform={`translate(${x+54} ${y+48})`}><rect x={-32} y={-27} width={64} height={60} rx={15} fill={YELLOW} stroke={INK} strokeWidth={6}/><path d="M-17-27 Q0-50 17-27" fill="none" stroke={INK} strokeWidth={7}/><rect x={-19} y={2} width={38} height={23} rx={8} fill="#fff" stroke={INK} strokeWidth={5}/></g>}
  {s.role==='teacher'&&<g transform={`translate(${x+54} ${y+48})`}><rect x={-40} y={-29} width={80} height={56} rx={10} fill="#175C3A" stroke="#8A5A2B" strokeWidth={8}/><path d="M-25-11h40M-25 6h29" stroke="#fff" strokeWidth={7} strokeLinecap="round"/></g>}
 </g></Svg>;
};
const CardFrame:React.FC<{y:number;h:number;active?:boolean;dim?:boolean;children:React.ReactNode}>=({y,h,active,dim,children})=>(
 <div style={{position:'absolute',left:CX,top:y,width:720,height:h,transform:'translate(-50%,-50%)',background:'#FFF9EC',border:`9px solid ${active?INK:'#D8E6F2'}`,borderRadius:42,boxShadow:active?'14px 14px 0 rgba(16,35,63,.45)':'8px 8px 0 rgba(16,35,63,.25)',opacity:dim?.42:1,boxSizing:'border-box',zIndex:20}}>{children}</div>);
const Slot:React.FC<{x:number;y:number;w:number;active:boolean;highlight?:boolean;label?:string}>=({x,y,w,active,highlight,label})=>(
 <div style={{position:'absolute',left:x,top:y,width:w,height:112,transform:'translate(-50%,-50%)',border:`${highlight?9:6}px dashed ${highlight?YELLOW:active?'#8AA0B5':'#C7D3DF'}`,borderRadius:28,background:highlight?'rgba(255,196,0,.28)':'rgba(255,255,255,.55)',boxSizing:'border-box',zIndex:21}}>
  {label&&<div style={{position:'absolute',left:'50%',bottom:-84,transform:'translateX(-50%)',fontFamily:FONT,fontSize:34,fontWeight:900,color:'#fff',whiteSpace:'nowrap',textShadow:'0 3px 0 rgba(16,35,63,.45)'}}>{label}</div>}
 </div>);
const Tok:React.FC<{x:number;y:number;t:string;c:string;size?:number;op?:number;scale?:number;z?:number}>=({x,y,t,c,size=76,op=1,scale=1,z=60})=>(
 <div dir="ltr" style={{position:'absolute',left:x,top:y,transform:`translate(-50%,-50%) scale(${scale})`,fontFamily:EN,fontSize:size,fontWeight:700,lineHeight:1.1,color:c,opacity:op,whiteSpace:'nowrap',zIndex:z}}>{t}</div>);
/* فعل منفی یک توکن یکپارچه با املای درست isn't/aren't است: پایه و آپاستروف قرمز، n و t بنفش.
   پسوند n't از راست سر می‌خورد و می‌چسبد؛ در هیچ فریم میانی املای غلط ساخته نمی‌شود. */
const VerbTok:React.FC<{x:number;y:number;verb:string;neg:boolean;attach:number;op?:number;scale?:number}>=({x,y,verb,neg,attach,op=1,scale=1})=>{
 const base=verb.toLowerCase();
 return <div dir="ltr" style={{position:'absolute',left:x,top:y,transform:`translate(-50%,-50%) scale(${scale})`,fontFamily:EN,fontSize:76,fontWeight:700,lineHeight:1.1,opacity:op,whiteSpace:'nowrap',zIndex:60}}>
  <span style={{color:TOBE}}>{base}</span>
  {neg&&<span style={{display:'inline-block',transform:`translateX(${(1-attach)*30}px)`,opacity:Math.max(0,Math.min(1,(attach-.7)/.3))}}><span style={{color:NOT}}>n</span><span style={{color:TOBE}}>'</span><span style={{color:NOT}}>t</span></span>}
 </div>;
};
const AnswerRow:React.FC<{frame:number;s:Seg;row:'yes'|'no'}>=({frame,s,row})=>{
 const y=row==='yes'?ROW1:ROW2;
 const target=s.pol==='both'||s.pol===row;
 const guided=s.from===B.guided;
 const summary=s.from===B.summary;
 const start=row==='yes'?(guided?B.patternAnswer:s.answerAt):(guided?B.noAnswer:summary?B.summary+58:s.answerAt);
 const show=target&&start!==undefined&&frame>=start;
 const labels=false;
 /* ستون فعال در آموزش الگو روی ضرب گفتار روشن می‌شود: Yes/No، بعد ضمیر، بعد فعل */
 const hlCol=guided&&frame>=B.pattern&&frame<B.patternAnswer?(frame<197?0:frame<248?1:2):-1;
 return <>
  <CardFrame y={y} h={160} active={target} dim={!target}><div/></CardFrame>
  <div style={{position:'absolute',left:105,top:y,transform:'translate(-50%,-50%)',fontFamily:FONT,fontSize:37,fontWeight:900,color:INK,background:YELLOW,border:`5px solid ${INK}`,borderRadius:999,padding:'0 16px 4px',opacity:target?1:.45,zIndex:25,whiteSpace:'nowrap'}}>{row==='yes'?'مثبت':'منفی'}</div>
  {SLOT_X.map((x,i)=><Slot key={i} x={x} y={y} w={SLOT_W[i]} active={target} highlight={hlCol===i} label={labels?['Yes / No','ضمیر یا there','همان فعل'][i]:undefined}/>)}
  {show&&start!==undefined&&(()=>{
   const q=qLayout(s.q); const pron=q[s.pron], verb=q[s.verb];
   const D=guided||summary?54:Math.max(30,Math.min(46,s.to-start-3));
   const tYes=easeIO(seg(frame,start,start+D*.2));
   const tPron=easeIO(seg(frame,start+D*.14,start+D*.56));
   const tVerb=easeIO(seg(frame,start+D*.42,start+D*.9));
   const attach=easeIO(seg(frame,start+D*.84,start+D*1.08));
   const flyScale=(t:number)=>.78+.22*ease(seg(t,.82,1));
   const yesPos=path([[SLOT_X[0],row==='yes'?LANE_P1:LANE_P2],[SLOT_X[0],y]],tYes);
   const pronPos=row==='yes'
     ?path([[pron.cx,LANE_P1],[SLOT_X[1],LANE_P1],[SLOT_X[1],y]],tPron)
     :path([[pron.cx,LANE_P1],[CHANNEL_X,LANE_P1],[CHANNEL_X,LANE_P2],[SLOT_X[1],LANE_P2],[SLOT_X[1],y]],tPron);
   const verbPos=row==='yes'
     ?path([[verb.cx,LANE_V1],[SLOT_X[2],LANE_V1],[SLOT_X[2],y]],tVerb)
     :path([[verb.cx,LANE_V1],[CHANNEL_X,LANE_V1],[CHANNEL_X,LANE_V2],[SLOT_X[2],LANE_V2],[SLOT_X[2],y]],tVerb);
   return <>
    <Tok x={yesPos[0]} y={yesPos[1]} t={row==='yes'?'Yes':'No'} c={row==='yes'?YES:NO} scale={flyScale(tYes)}/>
    <Tok x={pronPos[0]} y={pronPos[1]} t={s.q[s.pron]} c={SUBJECT} scale={flyScale(tPron)} op={seg(frame,start+D*.14,start+D*.14+7)}/>
    <VerbTok x={verbPos[0]} y={verbPos[1]} verb={s.q[s.verb]} neg={row==='no'} attach={summary?1:attach} scale={flyScale(tVerb)} op={seg(frame,start+D*.42,start+D*.42+7)}/>
    {row==='yes'&&guided&&frame>=B.yesRule&&frame<B.noRule&&<div style={{position:'absolute',left:SLOT_X[2],top:y,width:190,height:104,transform:'translate(-50%,-50%)',border:`7px solid ${GREEN}`,borderRadius:28,zIndex:29}}/>}
   </>;
  })()}
 </>;
};
const Title:React.FC<{frame:number;s:Seg}>=({frame,s})=>(
 <div style={{position:'absolute',top:300,right:290,transform:`rotate(-2deg) scale(${pop(frame,s.from)})`,background:'#fff',border:`7px solid ${INK}`,borderRadius:30,padding:'2px 32px 8px',boxShadow:`10px 10px 0 ${PINK}`,fontFamily:FONT,fontSize:62,fontWeight:900,color:INK,direction:'rtl',zIndex:40,whiteSpace:'nowrap'}}>{s.label}</div>);
const PauseBar:React.FC<{frame:number;s:Seg}>=({frame,s})=>{
 if(!s.answerAt||s.pol==='both'||frame<s.from+18||frame>=s.answerAt)return null;
 const p=seg(frame,s.from+18,s.answerAt);
 return <div style={{position:'absolute',left:CX,top:1332,width:620,height:26,transform:'translateX(-50%)',background:'rgba(255,255,255,.35)',border:`5px solid ${INK}`,borderRadius:999,zIndex:35,overflow:'hidden'}}><div style={{width:`${p*100}%`,height:'100%',background:YELLOW}}/></div>;
};

/* نوار فرمول روش: همان سه خانه، قابل انتقال به هر سؤال to be بعدی بدون آموزش دوباره.
   در این قسمت فقط ضمیرها مثال زده می‌شوند؛ there فقط جای خانه میانی را از حالا مشخص می‌کند. */
const FormulaStrip:React.FC<{frame:number}>=({frame})=>{
 const show=(frame>=B.pattern&&frame<B.intro)||(frame>=B.summary&&frame<B.comment);
 if(!show)return null;
 const chips=[{t:'Yes / No',en:true,c:INK},{t:'ضمیر یا there',en:false,c:SUBJECT},{t:'همان فعل to be',en:false,c:TOBE}];
 return <div dir="ltr" style={{position:'absolute',left:CX,top:1348,transform:'translate(-50%,-50%)',display:'flex',gap:8,alignItems:'center',zIndex:35}}>
  {chips.map((c,i)=><React.Fragment key={c.t}>
   {i>0&&<span style={{fontFamily:EN,fontSize:38,fontWeight:700,color:'#fff'}}>+</span>}
   <span dir={c.en?'ltr':'rtl'} style={{fontFamily:c.en?EN:FONT,fontSize:34,fontWeight:900,color:c.c,background:(frame>=B.pattern&&frame<B.patternAnswer&&(frame<197?0:frame<248?1:2)===i)?YELLOW:'#FFF9EC',border:`6px solid ${INK}`,borderRadius:22,padding:'0 14px 4px',whiteSpace:'nowrap'}}>{c.t}</span>
  </React.Fragment>)}
 </div>;
};
const Ending:React.FC<{frame:number}>=({frame})=>{
 if(frame<B.next)return null;
 const bye=frame>=B.bye;
 const chips=[{t:'you',en:true},{t:'اسم‌ها',en:false},{t:'There',en:true}];
 return <>
  <CardFrame y={800} h={580} active><div style={{position:'absolute',inset:0,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:22}}>
   {!bye?<>
    <div style={{fontFamily:FONT,fontSize:56,fontWeight:900,color:INK,direction:'rtl'}}>قسمت بعد</div>
    <div dir="ltr" style={{display:'flex',gap:14,alignItems:'center',justifyContent:'center'}}>
     {chips.map((c,i)=><React.Fragment key={c.t}>
      {i>0&&<span style={{fontFamily:EN,fontSize:52,fontWeight:700,color:COMP}}>→</span>}
      <span style={{position:'relative',fontFamily:c.en?EN:FONT,fontSize:54,fontWeight:800,color:INK,background:'#DFF6FF',border:`6px solid ${INK}`,borderRadius:24,padding:'2px 26px 8px'}} dir={c.en?'ltr':'rtl'}>
       <span style={{position:'absolute',top:-24,right:-18,width:46,height:46,borderRadius:'50%',background:YELLOW,border:`5px solid ${INK}`,fontFamily:FONT,fontSize:30,fontWeight:900,display:'flex',alignItems:'center',justifyContent:'center'}}>{['۱','۲','۳'][i]}</span>
       {c.t}
      </span>
     </React.Fragment>)}
    </div>
    <div style={{fontFamily:FONT,fontSize:44,fontWeight:900,color:INK,direction:'rtl'}}>تو جواب چی می‌شن؟</div>
    <div dir="ltr" style={{fontFamily:EN,fontSize:78,fontWeight:700,color:SUBJECT,background:YELLOW,border:`8px solid ${INK}`,borderRadius:34,padding:'4px 38px 12px'}}>@Prospect.pro</div>
    <div style={{fontFamily:FONT,fontSize:48,fontWeight:900,color:INK,direction:'rtl'}}>لایک و فالو یادت نره</div>
   </>:<div style={{fontFamily:FONT,fontSize:132,fontWeight:900,color:INK,direction:'rtl',transform:`scale(${pop(frame,B.bye)})`}}>می‌بینمت!</div>}
  </div></CardFrame>
  <Svg><MascotCharacter x={bye?CX:175} y={bye?1405:1385+Math.sin(frame*.16)*6} scale={bye?.9:.68} frame={frame+40} emotion={'happy' as never} pose={'point' as never} look="center" hoodieColor="#243B6B"/></Svg>
 </>;
};
export const ScenePart8:React.FC=()=>{
 const frame=useCurrentFrame();
 const s=SEGS.find(x=>frame>=x.from&&frame<x.to)??SEGS[SEGS.length-1];
 const prev=SEGS[SEGS.indexOf(s)-1];
 const sameQ=prev&&prev.q.join(' ')===s.q.join(' ');
 const q=qLayout(s.q);
 /* حلقه پالس روی ضمیر و فعل سؤال در ضرب نام‌بردنشان هنگام آموزش الگو */
 const pulsePron=s.from===B.guided&&frame>=197&&frame<B.patternAnswer;
 const pulseVerb=s.from===B.guided&&frame>=248&&frame<B.patternAnswer;
 return <AbsoluteFill style={{overflow:'hidden'}}>
  <Bg frame={frame}/>
  {frame<B.next&&<>
   <Title frame={frame} s={s}/>
   <Sign frame={frame} seg={s}/>
   <CardFrame y={QY} h={150} active><div/></CardFrame>
   {q.map((tok,i)=>{
    const enter=sameQ?1:ease(seg(frame,s.from+i*8,s.from+i*8+14));
    const pulse=(i===s.pron&&pulsePron)||(i===s.verb&&pulseVerb);
    const k=(.9+.1*enter)*(pulse?1+.07*Math.sin(frame*.45):1);
    return <React.Fragment key={i}>
     {pulse&&<div style={{position:'absolute',left:tok.cx,top:QY,width:tok.w+44,height:104,transform:'translate(-50%,-50%)',border:`7px solid ${YELLOW}`,borderRadius:28,zIndex:29}}/>}
     <Tok x={tok.cx} y={QY-(1-enter)*36} t={tok.t} c={tokenColor(s,i)} op={.2+.8*enter} scale={k}/>
    </React.Fragment>;
   })}
   <AnswerRow frame={frame} s={s} row="yes"/>
   <AnswerRow frame={frame} s={s} row="no"/>
   <PauseBar frame={frame} s={s}/>
   <FormulaStrip frame={frame}/>
  </>}
  <Ending frame={frame}/>
 </AbsoluteFill>;
};
