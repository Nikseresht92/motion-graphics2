import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { MascotCharacter, rangeMap } from '../../../engine';
import { G9P8_BEATS as B } from '../storyboard';

/* منطق فضایی ثابت قسمت ۸ (دور دوم اصلاح پس از ممیزی همتا):
   سؤال بالای قاب می‌ماند؛ بالای آن کارت مقایسه بزرگ «واقعیت ↔ سؤال» دلیل Yes/No را
   از مقایسه نشان می‌دهد، بدون تیک/ضربدر/رنگ درستی. زیر سؤال دو ردیف ثابت مثبت و منفی،
   هرکدام سه خانه هم‌تراز و ثابت. ضمیر و فعل از روی اصلشان در سؤال جدا می‌شوند (کپی متحرک،
   کاملاً مات از فریم اول؛ هیچ نسخه شبح/کم‌رنگ دوم نیست) و ترتیبی و بدون برخورد حرکت می‌کنند:
   اول Yes/No، بعد ضمیر، بعد فعل، بعد چسبیدن n't. مسیر ردیف منفی از کانال راست کارت‌ها می‌رود.
   رنگ نقش ثابت: ضمیر آبی، فعل و آپاستروف قرمز، n/t بنفش، متمم کهربایی.
   Yes فیروزه‌ای و No آلویی، بدون معنای درست/غلط؛ No قرمز نیست.
   در مکث پیش‌بینی خانه‌ها خالی و خنثی‌اند و زیرنویس جواب فقط با نشستن توکن‌ها می‌آید.
   فرمول یکدست: Yes/No + همان ضمیر + همان فعل to be سؤال (there در فرمول نیست).
   همه عناصر داخل safe zone اینستاگرام‌اند؛ لبه راست کارت‌ها ۷۹۰. */
const INK='#10233F', SUBJECT='#1565C0', TOBE='#E53935', NOT='#7B1FA2', COMP='#B26A00';
const YES='#007F73', NO='#8E24AA', YELLOW='#FFC400', GREEN='#00A651', SKY='#00A8FF', PINK='#FF4D7D';
const FONT="'Vazirmatn',system-ui,sans-serif", EN="'Andika','Vazirmatn',sans-serif";
const CX=430, SIGN_Y=432, QY=652, ROW1=932, ROW2=1202;
const SLOT_X=[230,440,665], SLOT_W=[160,200,230];
const LANE_P=765, LANE_V=806, MID_Y=1067;
const clamp01=(v:number)=>Math.max(0,Math.min(1,v));
const seg=(f:number,a:number,b:number)=>clamp01(rangeMap(f,a,b,0,1));
const ease=(t:number)=>1-Math.pow(1-t,3);
const easeIO=(t:number)=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const pop=(f:number,at:number)=>.9+.1*ease(seg(f,at,at+14));
const lerp=(a:number,b:number,t:number)=>a+(b-a)*t;
/* مسیر چندنقطه‌ای با پارامتر طول کمان: سرعت توکن در همه قطعه‌ها یکنواخت می‌ماند */
const path=(pts:[number,number][],t:number):[number,number]=>{
 const lens=pts.slice(1).map((p,i)=>Math.hypot(p[0]-pts[i][0],p[1]-pts[i][1]));
 const total=lens.reduce((a,b)=>a+b,0)||1; let d=clamp01(t)*total;
 for(let i=0;i<lens.length;i++){if(d<=lens[i]||i===lens.length-1){const u=lens[i]?d/lens[i]:0;return[lerp(pts[i][0],pts[i+1][0],u),lerp(pts[i][1],pts[i+1][1],u)];}d-=lens[i];}
 return pts[pts.length-1];
};

type Seg={from:number;to:number;q:string[];pron:number;verb:number;pol:'yes'|'no'|'both'|'none';answerAt?:number;actual:string;asked:string;phase:string;label:string};
const SEGS:Seg[]=[
 {from:B.decl,to:B.intro,q:['Is','she','a','student?'],pron:1,verb:0,pol:'both',answerAt:B.returnRule,actual:'girlStudent',asked:'student',phase:'الگو',label:'روش جواب کوتاه'},
 {from:B.intro,to:B.p1q,q:['Is','she','a','student?'],pron:1,verb:0,pol:'none',actual:'girlStudent',asked:'student',phase:'پیش‌بینی',label:'قبل از من بگو'},
 {from:B.p1q,to:B.p2q,q:['Is','he','a','student?'],pron:1,verb:0,pol:'yes',answerAt:B.p1a,actual:'boyStudent',asked:'student',phase:'مثبت',label:'پیش‌بینی کن'},
 {from:B.p2q,to:B.p3q,q:['Is','it','a','book?'],pron:1,verb:0,pol:'yes',answerAt:B.p2a,actual:'book',asked:'book',phase:'مثبت',label:'پیش‌بینی کن'},
 {from:B.p3q,to:B.p4q,q:['Are','we','students?'],pron:1,verb:0,pol:'yes',answerAt:B.p3a,actual:'groupStudents',asked:'students',phase:'مثبت',label:'پیش‌بینی کن'},
 {from:B.p4q,to:B.negLabel,q:['Are','they','students?'],pron:1,verb:0,pol:'yes',answerAt:B.p4a,actual:'groupStudents',asked:'students',phase:'مثبت',label:'پیش‌بینی کن'},
 {from:B.negLabel,to:B.n1q,q:['Are','they','students?'],pron:1,verb:0,pol:'none',actual:'groupStudents',asked:'students',phase:'منفی',label:'حالا منفی'},
 {from:B.n1q,to:B.n2q,q:['Is','he','a','teacher?'],pron:1,verb:0,pol:'no',answerAt:B.n1a,actual:'boyStudent',asked:'teacher',phase:'منفی',label:'پیش‌بینی کن'},
 {from:B.n2q,to:B.n3q,q:['Is','it','a','pen?'],pron:1,verb:0,pol:'no',answerAt:B.n2a,actual:'book',asked:'pen',phase:'منفی',label:'پیش‌بینی کن'},
 {from:B.n3q,to:B.n4q,q:['Are','we','teachers?'],pron:1,verb:0,pol:'no',answerAt:B.n3a,actual:'groupStudents',asked:'teachers',phase:'منفی',label:'پیش‌بینی کن'},
 {from:B.n4q,to:B.thereIntro,q:['Are','they','teachers?'],pron:1,verb:0,pol:'no',answerAt:B.n4a,actual:'groupStudents',asked:'teachers',phase:'منفی',label:'پیش‌بینی کن'},
 {from:B.thereIntro,to:B.tg1q,q:['Is','there','a','book?'],pron:1,verb:0,pol:'none',actual:'book',asked:'book',phase:'There',label:'حالا there'},
 {from:B.tg1q,to:B.tg2q,q:['Is','there','a','book?'],pron:1,verb:0,pol:'yes',answerAt:B.tg1a,actual:'book',asked:'book',phase:'There',label:'there مثل ضمیر'},
 {from:B.tg2q,to:B.therePred,q:['Is','there','a','pen?'],pron:1,verb:0,pol:'no',answerAt:B.tg2a,actual:'book',asked:'pen',phase:'There',label:'there مثل ضمیر'},
 {from:B.therePred,to:B.tp1q,q:['Are','there','books?'],pron:1,verb:0,pol:'none',actual:'books',asked:'books',phase:'There',label:'پیش‌بینی کن'},
 {from:B.tp1q,to:B.tp2q,q:['Are','there','books?'],pron:1,verb:0,pol:'yes',answerAt:B.tp1a,actual:'books',asked:'books',phase:'There',label:'پیش‌بینی کن'},
 {from:B.tp2q,to:B.summary,q:['Are','there','pens?'],pron:1,verb:0,pol:'no',answerAt:B.tp2a,actual:'books',asked:'pens',phase:'There',label:'پیش‌بینی کن'},
 {from:B.summary,to:B.comment,q:['Is','she','a','student?'],pron:1,verb:0,pol:'both',answerAt:B.summary,actual:'girlStudent',asked:'student',phase:'جمع‌بندی',label:'همان روش'},
 {from:B.comment,to:B.next,q:['Are','there','teachers?'],pron:1,verb:0,pol:'none',actual:'groupStudents',asked:'teachers',phase:'کامنت',label:'تو بنویس'},
];
const tokenColor=(s:Seg,i:number)=>i===s.pron?SUBJECT:i===s.verb?TOBE:COMP;
const qLayout=(q:string[])=>{
 const raw=q.map(t=>Math.max(54,t.length*44)); const gap=26;
 const rawTotal=raw.reduce((a,b)=>a+b,0)+gap*(q.length-1);
 const k=Math.min(1,660/rawTotal);
 const widths=raw.map(w=>w*k); const total=widths.reduce((a,b)=>a+b,0)+gap*k*(q.length-1); let x=CX-total/2;
 return q.map((t,i)=>{const cx=x+widths[i]/2;x+=widths[i]+gap*k;return{t,cx,w:widths[i],size:76*k};});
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
 <circle cx={CX} cy={900} r={455+Math.sin(frame*.08)*14} fill="#fff" opacity={.12}/>
 <circle cx={CX} cy={900} r={340} fill="none" stroke="#fff" strokeWidth={9} opacity={.22}/>
 <circle cx={CX} cy={900} r={250} fill="none" stroke={YELLOW} strokeWidth={7} strokeDasharray="26 20" opacity={.22} transform={`rotate(${frame*.25} ${CX} 900)`}/>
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
const Backpack:React.FC<{x:number;y:number;scale?:number}>=({x,y,scale=1})=>(
 <g transform={`translate(${x} ${y}) scale(${scale})`}><rect x={-32} y={-27} width={64} height={60} rx={15} fill={YELLOW} stroke={INK} strokeWidth={6}/><path d="M-17-27 Q0-50 17-27" fill="none" stroke={INK} strokeWidth={7}/><rect x={-19} y={2} width={38} height={23} rx={8} fill="#fff" stroke={INK} strokeWidth={5}/></g>);
const Board:React.FC<{x:number;y:number;scale?:number}>=({x,y,scale=1})=>(
 <g transform={`translate(${x} ${y}) scale(${scale})`}><rect x={-62} y={-46} width={124} height={86} rx={10} fill="#175C3A" stroke="#8A5A2B" strokeWidth={9}/><path d="M-40-18h58M-40 4h42M-40 26h50" stroke="#fff" strokeWidth={8} strokeLinecap="round"/></g>);
const BookIcon:React.FC<{x:number;y:number;scale?:number}>=({x,y,scale=1})=>(
 <g transform={`translate(${x} ${y}) scale(${scale})`}><path d="M-64-52 Q-31-70 0-50 Q31-70 64-52 V60 Q31 42 0 62 Q-31 42-64 60Z" fill="#fff" stroke={INK} strokeWidth={7}/><line x1={0} y1={-50} x2={0} y2={62} stroke={INK} strokeWidth={5}/><path d="M-44-18q20-8 31 1M13-17q11-9 31-1M-44 12q20-8 31 1M13 13q11-9 31-1" stroke={SKY} strokeWidth={7} fill="none"/></g>);
const PenIcon:React.FC<{x:number;y:number;scale?:number}>=({x,y,scale=1})=>(
 <g transform={`translate(${x} ${y}) rotate(38) scale(${scale})`}>
  <rect x={-17} y={-78} width={34} height={104} rx={12} fill={PINK} stroke={INK} strokeWidth={6}/>
  <rect x={-17} y={-78} width={34} height={30} rx={12} fill={YELLOW} stroke={INK} strokeWidth={6}/>
  <path d="M-17 26 L0 74 L17 26Z" fill="#FFE3B3" stroke={INK} strokeWidth={6}/>
  <circle cy={62} r={6} fill={INK}/>
 </g>);
/* آیکون بزرگ هر طرف مقایسه: واقعیت در برابر چیز پرسیده‌شده */
const SignIcon:React.FC<{kind:string;x:number;y:number}>=({kind,x,y})=>{
 switch(kind){
  case 'girlStudent': return <><Person x={x-18} y={y-34} girl scale={.92}/><Backpack x={x+58} y={y+34} scale={.95}/></>;
  case 'boyStudent': return <><Person x={x-18} y={y-34} scale={.92}/><Backpack x={x+58} y={y+34} scale={.95}/></>;
  case 'student': return <><Person x={x-18} y={y-34} scale={.92}/><Backpack x={x+58} y={y+34} scale={.95}/></>;
  case 'groupStudents': case 'students': return <><Person x={x-72} y={y-16} scale={.72}/><Person x={x+72} y={y-16} girl scale={.72}/><Person x={x} y={y-44} scale={.78}/><Backpack x={x+96} y={y+44} scale={.8}/></>;
  case 'book': return <BookIcon x={x} y={y-6} scale={1.05}/>;
  case 'pen': return <PenIcon x={x} y={y-4} scale={1.05}/>;
  case 'books': return <><BookIcon x={x-62} y={y+2} scale={.82}/><BookIcon x={x+62} y={y+2} scale={.82}/><BookIcon x={x} y={y-26} scale={.88}/></>;
  case 'pens': return <><PenIcon x={x-70} y={y} scale={.9}/><PenIcon x={x} y={y-8} scale={.95}/><PenIcon x={x+70} y={y} scale={.9}/></>;
  case 'teacher': return <><Board x={x+34} y={y-22} scale={.95}/><Person x={x-66} y={y-18} girl scale={.85}/></>;
  case 'teachers': return <><Board x={x+52} y={y-30} scale={.9}/><Person x={x-78} y={y-14} scale={.72}/><Person x={x-8} y={y-34} girl scale={.76}/></>;
  default: return null;
 }
};
/* کارت مقایسه بزرگ: واقعیت (چپ) ↔ سؤال (راست). دلیل Yes/No از خود مقایسه فهمیده می‌شود؛
   هیچ تیک، ضربدر یا رنگ درستی پیش از جواب نیست. */
const Sign:React.FC<{frame:number;s:Seg}>=({frame,s})=>{
 const enterA=ease(seg(frame,s.from,s.from+12));
 const enterB=ease(seg(frame,s.from+12,s.from+26));
 const bob=Math.sin(frame*.1)*3;
 const panel=(cx:number,enter:number,bg:string,kind:string,label:string)=>(
  <g transform={`translate(${cx} ${SIGN_Y+bob}) scale(${.86+.14*enter}) translate(${-cx} ${-(SIGN_Y+bob)})`} opacity={enter>0?1:0}>
   <rect x={cx-150} y={SIGN_Y-88} width={300} height={176} rx={30} fill={bg} stroke={INK} strokeWidth={7}/>
   <SignIcon kind={kind} x={cx} y={SIGN_Y-30}/>
   <rect x={cx-72} y={SIGN_Y+38} width={144} height={44} rx={22} fill="#fff" stroke={INK} strokeWidth={5}/>
   <text x={cx} y={SIGN_Y+70} textAnchor="middle" fontFamily={FONT} fontSize={32} fontWeight={900} fill={INK}>{label}</text>
  </g>);
 const pulse=1+.08*Math.sin(frame*.22);
 return <Svg>
  {panel(255,enterA,'#E3F2FD',s.actual,'واقعیت')}
  {panel(605,enterB,'#FFF3C4',s.asked,'سؤال')}
  <g transform={`translate(${CX} ${SIGN_Y+bob}) scale(${pulse})`} opacity={enterB}>
   <circle r={34} fill="#fff" stroke={INK} strokeWidth={6}/>
   <path d="M-16-8 H14 M6-16 L15-8 L6 0 M16 10 H-14 M-6 2 L-15 10 L-6 18" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
  </g>
 </Svg>;
};
const CardFrame:React.FC<{y:number;h:number;active?:boolean;dim?:boolean;children:React.ReactNode}>=({y,h,active,dim,children})=>(
 <div style={{position:'absolute',left:CX,top:y,width:720,height:h,transform:'translate(-50%,-50%)',background:'#FFF9EC',border:`9px solid ${active?INK:'#D8E6F2'}`,borderRadius:42,boxShadow:active?'14px 14px 0 rgba(16,35,63,.45)':'8px 8px 0 rgba(16,35,63,.25)',opacity:dim?.42:1,boxSizing:'border-box',zIndex:20}}>{children}</div>);
const Slot:React.FC<{x:number;y:number;w:number;active:boolean;highlight?:boolean}>=({x,y,w,active,highlight})=>(
 <div style={{position:'absolute',left:x,top:y,width:w,height:112,transform:'translate(-50%,-50%)',border:`${highlight?9:6}px dashed ${highlight?YELLOW:active?'#8AA0B5':'#C7D3DF'}`,borderRadius:28,background:highlight?'rgba(255,196,0,.28)':'rgba(255,255,255,.55)',boxSizing:'border-box',zIndex:21}}/>);
const Tok:React.FC<{x:number;y:number;t:string;c:string;size?:number;scale?:number;z?:number}>=({x,y,t,c,size=76,scale=1,z=60})=>(
 <div dir="ltr" style={{position:'absolute',left:x,top:y,transform:`translate(-50%,-50%) scale(${scale})`,fontFamily:EN,fontSize:size,fontWeight:700,lineHeight:1.1,color:c,whiteSpace:'nowrap',zIndex:z}}>{t}</div>);
/* فعل منفی یک توکن یکپارچه با املای درست isn't/aren't است: پایه و آپاستروف قرمز، n و t بنفش.
   n't با پاپِ چسبیده به فعل ظاهر می‌شود (کاملاً مات، بدون فید و بدون املای غلط میانی). */
const VerbTok:React.FC<{x:number;y:number;verb:string;neg:boolean;attach:number;scale?:number}>=({x,y,verb,neg,attach,scale=1})=>{
 const base=verb.toLowerCase();
 return <div dir="ltr" style={{position:'absolute',left:x,top:y,transform:`translate(-50%,-50%) scale(${scale})`,fontFamily:EN,fontSize:neg?62:76,fontWeight:700,lineHeight:1.1,whiteSpace:'nowrap',zIndex:60}}>
  <span style={{color:TOBE}}>{base}</span>
  {neg&&attach>0&&<span style={{display:'inline-block',transformOrigin:'left center',transform:`scale(${.55+.45*ease(attach)})`}}><span style={{color:NOT}}>n</span><span style={{color:TOBE}}>'</span><span style={{color:NOT}}>t</span></span>}
 </div>;
};
/* زمان‌بندی ساخت هر ردیف: شروع حرکت هر توکن و مدتش. حرکت‌ها آرام و پیوسته‌اند:
   Yes/No از پشت کارت بالا بیرون می‌آید، ضمیر و فعل از روی اصلشان در سؤال بلند می‌شوند و
   در مسیر نقطه‌چین تا خانه مقصد می‌روند، not سفر می‌کند و به فعل می‌چسبد و n't می‌شود. */
const schedule=(s:Seg,row:'yes'|'no')=>{
 if(s.from===B.decl&&row==='yes')return{yes:B.returnRule,yesD:22,pron:B.returnRule+16,pronD:36,verb:B.returnRule+46,verbD:36,not:B.returnRule,notD:1};
 if(s.from===B.decl&&row==='no')return{yes:B.noRule,yesD:22,pron:B.noRule+15,pronD:36,verb:B.noRule+45,verbD:36,not:B.noAttach,notD:50};
 if(s.from===B.tg1q)return{yes:B.tg1Fa,yesD:18,pron:B.tg1Fa+16,pronD:30,verb:B.tg1Fa+42,verbD:30,not:B.tg1Fa,notD:1};
 if(s.from===B.tg2q)return{yes:B.tg2Fa,yesD:18,pron:B.tg2Fa+16,pronD:30,verb:B.tg2Fa+42,verbD:30,not:B.tg2Fa+58,notD:26};
 if(s.from===B.summary&&row==='yes')return{yes:B.summary,yesD:20,pron:B.sumPron,pronD:30,verb:B.sumVerb,verbD:30,not:B.summary,notD:1};
 if(s.from===B.summary&&row==='no')return{yes:B.sumYes,yesD:18,pron:B.sumYes+20,pronD:26,verb:B.sumYes+40,verbD:26,not:B.sumYes+60,notD:20};
 const S=s.answerAt??s.from;
 return{yes:S,yesD:14,pron:S+10,pronD:22,verb:S+28,verbD:22,not:S+48,notD:20};
};

/* توکن متحرک پیوسته: مسیر نقطه‌چین مقصد را از اول نشان می‌دهد، توکن با سایه و بزرگ‌شدن
   ملایم از روی مبدأ بلند می‌شود و در تمام مسیر یک نسخه خواناست؛ هیچ فید/پاپ/شبحی نیست. */
const FlyTok:React.FC<{frame:number;pts:[number,number][];at:number;dur:number;t:string;c:string;guide?:boolean;size?:number}>=({frame,pts,at,dur,t,c,guide=true,size=76})=>{
 if(frame<at-8)return null;
 const u=easeIO(seg(frame,at,at+dur));
 const [x,y]=path(pts,u);
 const flying=frame>=at&&frame<at+dur;
 const lift=flying?Math.sin(Math.min(1,(frame-at)/dur)*Math.PI):0;
 return <>
  {guide&&frame<at+dur+8&&<Svg><polyline points={pts.map(q=>q.join(',')).join(' ')} fill="none" stroke={c} strokeWidth={6} strokeDasharray="4 18" strokeLinecap="round" opacity={.55}/></Svg>}
  {frame>=at&&<>
   {flying&&<div style={{position:'absolute',left:x,top:y+16,width:Math.max(70,t.length*42),height:66,transform:'translate(-50%,-50%)',background:'rgba(16,35,63,.28)',borderRadius:22,zIndex:55}}/>}
   <Tok x={x} y={y-lift*10} t={t} c={c} size={size} scale={1+lift*.1}/>
  </>}
 </>;
};
/* not سفر می‌کند، به فعل می‌چسبد و n't می‌شود: o پایین می‌افتد و آپاستروف جایش می‌نشیند */
const NotTok:React.FC<{frame:number;at:number;dur:number;rowY:number;verb:string}>=({frame,at,dur,rowY,verb})=>{
 if(frame<at||frame>=at+dur)return null;
 const travel=dur*.62;
 const u=easeIO(seg(frame,at,at+travel));
 const endX=SLOT_X[2]+56;
 const [x,y]=path([[-70,MID_Y],[SLOT_X[2]-60,MID_Y],[endX+24,rowY]],u);
 const m=seg(frame,at+travel,at+dur);
 const mx=lerp(x,endX,easeIO(m));
 return <div dir="ltr" style={{position:'absolute',left:mx,top:y,transform:'translate(-50%,-50%)',fontFamily:EN,fontSize:62,fontWeight:700,lineHeight:1.1,whiteSpace:'nowrap',zIndex:60}}>
  <span style={{color:NOT}}>n</span>
  {m<1&&<span style={{display:'inline-block',color:NOT,transform:`translateY(${m*44}px) scale(${1-m})`,transformOrigin:'center bottom'}}>o</span>}
  <span style={{display:'inline-block',color:TOBE,transform:`scale(${m})`,transformOrigin:'center bottom'}}>'</span>
  <span style={{color:NOT}}>t</span>
 </div>;
};
const AnswerRow:React.FC<{frame:number;s:Seg;row:'yes'|'no'}>=({frame,s,row})=>{
 const y=row==='yes'?ROW1:ROW2;
 const target=s.from===B.comment||s.pol==='both'||s.pol===row;
 const guided=s.from===B.decl;
 const hlCol=s.from===B.summary&&frame>=B.summary&&frame<B.sumYes?(frame<B.sumPron?0:frame<B.sumVerb?1:2)
  :s.answerAt&&s.pol!=='both'&&s.from>=B.intro&&frame>=s.answerAt-75&&frame<s.answerAt?Math.min(2,Math.floor((frame-(s.answerAt-75))/25))
  :-1;
 const sc=schedule(s,row);
 const show=target&&s.pol!=='none'&&!(s.from===B.comment)&&frame>=sc.yes-8;
 const q=qLayout(s.q); const pron=q[s.pron], verb=q[s.verb];
 const pronPts:[number,number][]=row==='yes'
   ?[[pron.cx,QY],[pron.cx,LANE_P],[SLOT_X[1],LANE_P],[SLOT_X[1],y]]
   :[[pron.cx,QY],[pron.cx,MID_Y-30],[SLOT_X[1],MID_Y-30],[SLOT_X[1],y]];
 const verbPts:[number,number][]=row==='yes'
   ?[[verb.cx,QY],[verb.cx,LANE_V],[SLOT_X[2],LANE_V],[SLOT_X[2],y]]
   :[[verb.cx,QY],[verb.cx,MID_Y+30],[SLOT_X[2],MID_Y+30],[SLOT_X[2],y]];
 const flyingCol=frame>=sc.pron-8&&frame<sc.pron+sc.pronD?1:frame>=sc.verb-8&&frame<sc.verb+sc.verbD?2:-1;
 return <>
  <CardFrame y={y} h={160} active={target} dim={!target}><div/></CardFrame>
  <div style={{position:'absolute',left:105,top:y,transform:`translate(-50%,-50%) scale(${pop(frame,s.from)})`,fontFamily:FONT,fontSize:37,fontWeight:900,color:INK,background:YELLOW,border:`5px solid ${INK}`,borderRadius:999,padding:'0 16px 4px',opacity:target?1:.45,zIndex:25,whiteSpace:'nowrap'}}>{row==='yes'?'مثبت':'منفی'}</div>
  {SLOT_X.map((x,i)=><Slot key={i} x={x} y={y} w={SLOT_W[i]} active={target} highlight={hlCol===i||flyingCol===i}/>)}
  {show&&<>
   {/* Yes/No از پشت کارت بالا بیرون می‌آید و پیوسته تا خانه‌اش پایین می‌رود */}
   {frame>=sc.yes&&(()=>{
    const u=easeIO(seg(frame,sc.yes,sc.yes+sc.yesD));
    const xx=lerp(-70,SLOT_X[0],u);
    return <Tok x={xx} y={y} t={row==='yes'?'Yes':'No'} c={row==='yes'?YES:NO} z={22}/>;
   })()}
   <FlyTok frame={frame} pts={pronPts} at={sc.pron} dur={sc.pronD} t={s.q[s.pron]} c={SUBJECT} size={s.q[s.pron].length>=5?66:76}/>
   {frame>=sc.verb&&frame<sc.verb+sc.verbD
     ?<FlyTok frame={frame} pts={verbPts} at={sc.verb} dur={sc.verbD} t={s.q[s.verb].toLowerCase()} c={TOBE} size={row==='no'?62:76}/>
     :frame>=sc.verb+sc.verbD&&<VerbTok x={SLOT_X[2]} y={y} verb={s.q[s.verb]} neg={row==='no'} attach={row==='no'&&frame>=sc.not+sc.notD?1:0}/>}
   {row==='no'&&<NotTok frame={frame} at={sc.not} dur={sc.notD} rowY={y} verb={s.q[s.verb]}/>}
   {row==='yes'&&guided&&frame>=B.yesRule&&frame<B.negIntro&&<div style={{position:'absolute',left:SLOT_X[2],top:y,width:190,height:104,transform:'translate(-50%,-50%)',border:`7px solid ${GREEN}`,borderRadius:28,zIndex:29}}/>}
   {row==='yes'&&guided&&frame>=B.yesNoContr&&frame<B.negIntro&&(()=>{
    const t=seg(frame,B.yesNoContr,B.negIntro-6);
    const x=t<.45?lerp(872,806,easeIO(t/.45)):lerp(806,884,easeIO((t-.45)/.55));
    const k=t<.45?1:1-.55*easeIO((t-.45)/.55);
    return <Tok x={x} y={y} t="n't" c={NOT} size={62} scale={k} z={58}/>;
   })()}
  </>}
 </>;
};
const Title:React.FC<{frame:number;s:Seg}>=({frame,s})=>(
 <div style={{position:'absolute',top:202,right:290,transform:`rotate(-2deg) scale(${pop(frame,s.from)})`,background:'#fff',border:`7px solid ${INK}`,borderRadius:30,padding:'2px 32px 8px',boxShadow:`10px 10px 0 ${PINK}`,fontFamily:FONT,fontSize:62,fontWeight:900,color:INK,direction:'rtl',zIndex:40,whiteSpace:'nowrap'}}>{s.label}</div>);
const PauseBar:React.FC<{frame:number;s:Seg}>=({frame,s})=>{
 if(!s.answerAt||s.pol==='both'||frame<s.answerAt-75||frame>=s.answerAt)return null;
 const p=seg(frame,s.answerAt-75,s.answerAt);
 return <div style={{position:'absolute',left:CX,top:1362,width:620,height:26,transform:'translateX(-50%)',background:'rgba(255,255,255,.35)',border:`5px solid ${INK}`,borderRadius:999,zIndex:35,overflow:'hidden'}}><div style={{width:`${p*100}%`,height:'100%',background:YELLOW}}/></div>;
};
/* نوار فرمول روش، یکدست با متن: Yes/No + همان ضمیر + همان فعل to be سؤال */
const FormulaStrip:React.FC<{frame:number}>=({frame})=>{
 const show=(frame>=B.answerIntro&&frame<B.intro)||(frame>=B.thereIntro&&frame<B.therePred)||(frame>=B.summary&&frame<B.comment);
 if(!show)return null;
 const thereSec=frame>=B.thereIntro&&frame<B.therePred;
 const summarySec=frame>=B.summary&&frame<B.comment;
 const chips=[{t:'Yes / No',en:true,c:INK},{t:thereSec?'there':summarySec?'همان ضمیر یا there':'همان ضمیر',en:thereSec,c:SUBJECT},{t:'همان فعل to be',en:false,c:TOBE}];
 const hl=thereSec?(frame<B.thereFormula?0:frame<B.thereVerb?1:2):frame>=B.summary&&frame<B.sumYes?(frame<B.sumPron?0:frame<B.sumVerb?1:2):-1;
 return <div dir="ltr" style={{position:'absolute',left:CX,top:1362,transform:'translate(-50%,-50%)',display:'flex',gap:8,alignItems:'center',zIndex:35}}>
  {chips.map((c,i)=><React.Fragment key={c.t}>
   {i>0&&<span style={{fontFamily:EN,fontSize:38,fontWeight:700,color:'#fff'}}>+</span>}
   <span dir={c.en?'ltr':'rtl'} style={{fontFamily:c.en?EN:FONT,fontSize:summarySec&&i===1?29:34,fontWeight:900,color:c.c,background:hl===i?YELLOW:'#FFF9EC',border:`6px solid ${INK}`,borderRadius:22,padding:'0 14px 4px',whiteSpace:'nowrap',transform:hl===i?'scale(1.08)':'scale(1)'}}>{c.t}</span>
  </React.Fragment>)}
 </div>;
};
const Ending:React.FC<{frame:number}>=({frame})=>{
 if(frame<B.next)return null;
 const bye=frame>=B.bye;
 const chips=[{t:'you',en:true,at:B.next},{t:'اسم‌ها',en:false,at:B.next+36}];
 return <>
  <CardFrame y={742+Math.sin(frame*.12)*7} h={470} active><div style={{position:'absolute',inset:0,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:24}}>
   {!bye?<>
    <div style={{fontFamily:FONT,fontSize:56,fontWeight:900,color:INK,direction:'rtl',transform:`scale(${pop(frame,B.next)})`}}>قسمت بعد</div>
    <div dir="ltr" style={{display:'flex',gap:14,alignItems:'center',justifyContent:'center'}}>
     {chips.map((c,i)=><React.Fragment key={c.t}>
      {i>0&&<span style={{fontFamily:EN,fontSize:52,fontWeight:700,color:COMP,opacity:frame>=c.at-8?1:0,transform:`scaleX(${ease(seg(frame,c.at-8,c.at+6))})`}}>→</span>}
      <span style={{position:'relative',fontFamily:c.en?EN:FONT,fontSize:54,fontWeight:800,color:INK,background:'#DFF6FF',border:`6px solid ${INK}`,borderRadius:24,padding:'2px 26px 8px',opacity:frame>=c.at?1:0,transform:`translateY(${(1-ease(seg(frame,c.at,c.at+16)))*-46+Math.sin(frame*.22+i*Math.PI)*7}px) scale(${pop(frame,c.at)*(1+.03*Math.sin(frame*.22+i*Math.PI))})`}} dir={c.en?'ltr':'rtl'}>
       <span style={{position:'absolute',top:-24,right:-18,width:46,height:46,borderRadius:'50%',background:YELLOW,border:`5px solid ${INK}`,fontFamily:FONT,fontSize:30,fontWeight:900,display:'flex',alignItems:'center',justifyContent:'center'}}>{['۱','۲','۳'][i]}</span>
       {c.t}
      </span>
     </React.Fragment>)}
    </div>
    <div style={{fontFamily:FONT,fontSize:44,fontWeight:900,color:INK,direction:'rtl',opacity:frame>=B.nextQ?1:0,transform:`scale(${pop(frame,B.nextQ)})`}}>تو جواب چی می‌شن؟</div>
    <div dir="ltr" style={{fontFamily:EN,fontSize:78,fontWeight:700,color:SUBJECT,background:YELLOW,border:`8px solid ${INK}`,borderRadius:34,padding:'4px 38px 12px',opacity:frame>=B.follow?1:0,transform:`scale(${pop(frame,B.follow)*(1+.035*Math.sin(frame*.3))}) rotate(${Math.sin(frame*.18)*1.6}deg)`}}>@Prospect.pro</div>
    <div style={{fontFamily:FONT,fontSize:48,fontWeight:900,color:INK,direction:'rtl',opacity:frame>=B.follow+8?1:0,transform:`translateY(${(1-ease(seg(frame,B.follow+8,B.follow+24)))*30}px)`}}>لایک و فالو یادت نره</div>
   </>:<div style={{fontFamily:FONT,fontSize:132,fontWeight:900,color:INK,direction:'rtl',transform:`scale(${pop(frame,B.bye)*(1+.04*Math.sin(frame*.35))}) rotate(${Math.sin(frame*.25)*2}deg)`}}>می‌بینمت!</div>}
  </div></CardFrame>
  {bye&&<Svg>{Array.from({length:16}).map((_,j)=>{
   const t=ease(seg(frame,B.bye,B.bye+22)); const ang=j/16*Math.PI*2;
   return <circle key={j} cx={CX+Math.cos(ang)*330*t} cy={742+Math.sin(ang)*250*t} r={10} fill={[YELLOW,PINK,SKY,GREEN][j%4]} opacity={1-t*.6}/>;
  })}</Svg>}
  <Svg>{Array.from({length:12}).map((_,j)=>{
   const ang=frame*.035+j/12*Math.PI*2;
   return <circle key={j} cx={CX+Math.cos(ang)*392} cy={742+Math.sin(ang)*292} r={7+((j+Math.floor(frame/9))%3)*3} fill={[YELLOW,PINK,SKY,'#fff'][j%4]} opacity={.9}/>;
  })}</Svg>
  {/* شخصیت کامل زیر کارت دیده می‌شود؛ سرش زیر کارت نمی‌رود */}
  <Svg><MascotCharacter x={bye?CX:190} y={bye?1442:1432+Math.sin(frame*.16)*6} scale={bye?.7:.62} frame={frame+40} emotion={'happy' as never} pose={(bye?'celebrate':'point') as never} look="center" hoodieColor="#243B6B"/></Svg>
 </>;
};

/* آموزش کامل راهنما: جمله خبری → جابه‌جایی واقعی فعل to be و ضمیر روی قوس‌های جدا →
   برگشتن ضمیر و همان فعل در جواب مثبت → جواب منفی با چسبیدن not. پیش‌بینی بعد از این می‌آید. */
const Guided:React.FC<{frame:number;s:Seg}>=({frame,s})=>{
 const decl=qLayout(['She','is','a','student.']);
 const ques=qLayout(s.q);
 const swapT=easeIO(seg(frame,B.swapMove+20,B.question)); const swapV=easeIO(seg(frame,B.swapMove,B.question-20));
 const sheX=lerp(decl[0].cx,ques[1].cx,swapT), isX=lerp(decl[1].cx,ques[0].cx,swapV);
 const arc=Math.sin(swapT*Math.PI); const arcV=Math.sin(swapV*Math.PI);
 const label=frame<B.swap?'جمله خبری':frame<B.answerIntro?'سؤال':frame<B.negIntro?'جواب کوتاه':'جواب منفی';
 const compOut=ease(seg(frame,B.negQ,B.negQ+24));
 const compIn=ease(seg(frame,B.negQ+12,B.negQ+36));
 return <>
  <Title frame={frame} s={{...s,label}}/>
  {frame<B.question
   ?<Svg><g transform={`translate(${CX} ${SIGN_Y}) scale(${pop(frame,10)}) translate(${-CX} ${-SIGN_Y})`}>
     <rect x={CX-190} y={SIGN_Y-88} width={380} height={176} rx={30} fill="#E3F2FD" stroke={INK} strokeWidth={7}/>
     <SignIcon kind="girlStudent" x={CX} y={SIGN_Y-30}/>
     <rect x={CX-72} y={SIGN_Y+38} width={144} height={44} rx={22} fill="#fff" stroke={INK} strokeWidth={5}/>
     <text x={CX} y={SIGN_Y+70} textAnchor="middle" fontFamily={FONT} fontSize={32} fontWeight={900} fill={INK}>واقعیت</text>
    </g></Svg>
   :<Sign frame={frame} s={{...s,from:B.question,actual:'girlStudent',asked:frame>=B.negQ?'teacher':'student'}}/>}
  <CardFrame y={QY} h={140} active><div/></CardFrame>
  {frame>=B.swap&&frame<B.question+10&&<Svg>
   <path d={`M${decl[1].cx} ${QY-44} Q${(decl[1].cx+ques[0].cx)/2} ${QY-128} ${ques[0].cx} ${QY-44}`} fill="none" stroke={TOBE} strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round" opacity={.6}/>
   <path d={`M${decl[0].cx} ${QY+44} Q${(decl[0].cx+ques[1].cx)/2} ${QY+128} ${ques[1].cx} ${QY+44}`} fill="none" stroke={SUBJECT} strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round" opacity={.6}/>
  </Svg>}
  {decl.map((tok,i)=>{
   if(i<2)return null;
   const enter=ease(seg(frame,i*4,i*4+12));
   if(enter<=0)return null;
   if(i===3&&frame>=B.negQ){
    return <React.Fragment key={i}>
     {compOut<1&&<Tok x={tok.cx+compOut*90} y={QY+compOut*86} t="student?" c={COMP} size={tok.size} scale={1-compOut*.45}/>}
     {compIn>0&&<Tok x={tok.cx} y={QY-(1-compIn)*86} t="teacher?" c={COMP} size={tok.size} scale={.65+.35*compIn}/>}
    </React.Fragment>;
   }
   return <Tok key={i} x={tok.cx} y={QY-(1-enter)*64} t={frame>=B.question&&i===3?'student?':tok.t} c={COMP} size={tok.size} scale={.9+.1*enter}/>;
  })}
  {!(frame>=B.returnRule+16&&frame<B.negQ)&&!(frame>=B.noRule+15)&&<Tok x={sheX} y={QY+arc*112} t={swapT<.5?'She':'she'} c={SUBJECT} size={ques[1].size} scale={1+arc*.1}/>}
  {!(frame>=B.returnRule+46&&frame<B.negQ)&&!(frame>=B.noRule+45)&&<Tok x={isX} y={QY-arcV*112} t={swapV<.5?'is':'Is'} c={TOBE} size={ques[0].size} scale={1+arcV*.1}/>}
  {(frame>=B.returnRule+16&&frame<B.negQ)||frame>=B.noRule+15?<div style={{position:'absolute',left:ques[1].cx,top:QY,width:ques[1].w+26,height:96,transform:'translate(-50%,-50%)',border:`6px dashed ${SUBJECT}`,borderRadius:24,zIndex:24}}/>:null}
  {(frame>=B.returnRule+46&&frame<B.negQ)||frame>=B.noRule+45?<div style={{position:'absolute',left:ques[0].cx,top:QY,width:ques[0].w+26,height:96,transform:'translate(-50%,-50%)',border:`6px dashed ${TOBE}`,borderRadius:24,zIndex:24}}/>:null}
  {(frame>=B.returnRule&&frame<B.guidedYes)||(frame>=B.noRule&&frame<B.guidedNo)?<>
   <div style={{position:'absolute',left:ques[1].cx,top:QY,width:150,height:104,transform:'translate(-50%,-50%)',border:`7px solid ${YELLOW}`,borderRadius:28,zIndex:29}}/>
   <div style={{position:'absolute',left:ques[0].cx,top:QY,width:120,height:104,transform:'translate(-50%,-50%)',border:`7px solid ${YELLOW}`,borderRadius:28,zIndex:29}}/>
  </>:null}
  <AnswerRow frame={frame} s={s} row="yes"/>
  <AnswerRow frame={frame} s={s} row="no"/>
  <FormulaStrip frame={frame}/>
 </>;
};
export const ScenePart8:React.FC=()=>{
 const frame=useCurrentFrame();
 const s=SEGS.find(x=>frame>=x.from&&frame<x.to)??SEGS[SEGS.length-1];
 const prev=SEGS[SEGS.indexOf(s)-1];
 const sameQ=prev&&prev.q.join(' ')===s.q.join(' ');
 const q=qLayout(s.q);
 /* حلقه روی ضمیر و فعل سؤال در ضرب نام‌بردنشان هنگام آموزش الگو و جمع‌بندی */
 const pulsePron=s.from===B.summary&&frame>=B.sumPron&&frame<B.sumYes;
 const pulseVerb=s.from===B.summary&&frame>=B.sumVerb&&frame<B.sumYes;
 return <AbsoluteFill style={{overflow:'hidden'}}>
  <Bg frame={frame}/>
  {frame<B.intro?<Guided frame={frame} s={SEGS[0]}/>:frame<B.next&&<>
   <Title frame={frame} s={s}/>
   <Sign frame={frame} s={s}/>
   <CardFrame y={QY} h={140} active><div/></CardFrame>
   {q.map((tok,i)=>{
    const at=s.from+i*7;
    const enter=sameQ?1:ease(seg(frame,at,at+12));
    if(enter<=0)return null;
    const pulse=(i===s.pron&&pulsePron)||(i===s.verb&&pulseVerb);
    const k=(.9+.1*enter)*(pulse?1+.07*Math.sin(frame*.45):1);
    const scYes=schedule(s,'yes'), scNo=schedule(s,'no');
    const flown=(i===s.pron&&((s.pol!=='no'&&s.pol!=='none'&&frame>=scYes.pron)||(s.pol==='no'&&frame>=scNo.pron)||(s.pol==='both'&&frame>=scYes.pron&&!(frame>=scNo.pron-30&&frame<scNo.pron))))
      ||(i===s.verb&&((s.pol!=='no'&&s.pol!=='none'&&frame>=scYes.verb)||(s.pol==='no'&&frame>=scNo.verb)||(s.pol==='both'&&frame>=scYes.verb&&!(frame>=scNo.verb-30&&frame<scNo.verb))));
    if(flown)return <div key={i} style={{position:'absolute',left:tok.cx,top:QY,width:tok.w+26,height:96,transform:'translate(-50%,-50%)',border:`6px dashed ${tokenColor(s,i)}`,borderRadius:24,zIndex:24}}/>;
    return <React.Fragment key={i}>
     {pulse&&<div style={{position:'absolute',left:tok.cx,top:QY,width:tok.w+18,height:104,transform:'translate(-50%,-50%)',border:`7px solid ${YELLOW}`,borderRadius:28,zIndex:29}}/>}
     <Tok x={tok.cx} y={QY-(1-enter)*64} t={tok.t} c={tokenColor(s,i)} size={tok.size} scale={k}/>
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
