// The five extra themes of the wedding site. The original theme lives in index.html, and works without this file.
// Drawings come from the ten-look preview page; couples.js draws the bride and groom.
{
const $=i=>document.getElementById(i), root=document.documentElement;

// a b c d s = drawing colors, p = panel behind drawings, k = outline, g/sky = page and opening,
// e = [background, text] for the four events, nav/navi = date strip, cb/ci = countdown bar
const THEMES=[
 {id:'mughal',name:'মোগল বাগান',font:'Noto Serif Bengali',w:600,st:100,// Rose dusk
  p:{g:'#4d1238',sky:'linear-gradient(#4d1238,#b8395f 70%,#f08a6c)',s1:'#c9506a',s2:'#8a2450',ink:'#fff3ee',hi:'#ffd08a',p:'#7a1f49',a:'#f0567a',b:'#c26bb0',c:'#ffd08a',d:'#7fb68a',s:'#ffcfae',k:'#ffd08a',nav:'#ffd08a',navi:'#4d1238',cb:'#fff3ee',ci:'#4d1238',e:[['#1f5a4a','#fff3ee'],['#ffd08a','#4d1238'],['#a32350','#ffffff'],['#35103a','#fff3ee']]}},
 {id:'rickshaw',name:'রিকশা আর্ট',font:'Alkatra',w:700,st:100,// Sunshine yellow
  p:{g:'#ffcb1c',g2:'#ffdb57',ink:'#4a0b3c',hi:'#c4124e',p:'#fff3c4',a:'#d9174f',b:'#0a7fc2',c:'#ff8f1f',d:'#1f8f4a',s:'#f3b183',k:'#4a0b3c',nav:'#c4124e',navi:'#ffffff',cb:'#4a0b3c',ci:'#ffffff',e:[['#a8d94a','#2f0a26'],['#ff9c2a','#3a0830'],['#c4124e','#ffffff'],['#0a5f96','#ffffff']]}},
 {id:'dhaka',name:'ঢাকা',font:'Anek Bangla',w:800,st:75,// City lights
  p:{g:'#2a1650',sky:'linear-gradient(#170a33,#5a2a80)',ink:'#ffffff',hi:'#ffb8d9',s1:'#4a2473',s2:'#341a5c',s3:'#a99ad0',p:'#ffb8d9',a:'#ff4f64',b:'#3f7fe8',c:'#ffd95a',d:'#20a87a',s:'#f2ba92',k:'#170a33',nav:'#ff9ac8',navi:'#170a33',cb:'#ffffff',ci:'#2a1650',e:[['#14655a','#ffffff'],['#ffd95a','#170a33'],['#b0204f','#ffffff'],['#170a33','#ffffff']]}},
 {id:'jamdani',name:'জামদানি',font:'Tiro Bangla',w:400,st:100,// Peacock
  p:{g:'#03525c',ink:'#effffb',hi:'#ffb27a',p:'#023a43',a:'#dff7ee',b:'#ffa463',c:'#ff6d8f',d:'#48c9a5',s:'#f7c9a2',k:'#023a43',nav:'#ffb27a',navi:'#05333a',cb:'#effffb',ci:'#023a43',e:[['#0a7a6a','#ffffff'],['#ffb27a','#05333a'],['#03525c','#effffb'],['#4a1a52','#ffeefa']]}},
 {id:'bollywood',name:'বলিউড',font:'Galada',w:400,st:100,// Premiere red
  p:{g:'#7a0716',ink:'#fff4dc',hi:'#ffc93c',s1:'#a80f24',s2:'#c9182f',s3:'#4c0310',p:'#ffc93c',a:'#d4145a',b:'#0e8f8a',c:'#ffe9a8',d:'#1d8a4c',s:'#e9a874',k:'#2b0510',nav:'#ffc93c',navi:'#4c0310',cb:'#fff4dc',ci:'#5a0512',e:[['#0b6e57','#ffffff'],['#ffc93c','#4c0310'],['#a80f24','#fff4dc'],['#3b0d4f','#fff4dc']]}}
];

// Path helpers. All shapes use only absolute M L C Z, so T can move, scale and mirror them.
const n1=v=>+v.toFixed(1);
const T=(d,x,y,s=1,m=1)=>d.replace(/(-?[\d.]+)(?:[ ,]|(?=-))(-?[\d.]+)/g,(_,a,b)=>' '+n1(x+a*s*m)+' '+n1(y+b*s));
const E=(x,y,rx,ry=rx,rev)=>{const k=.552,q=rev?-1:1;return `M${n1(x+rx)} ${n1(y)}C${n1(x+rx)} ${n1(y+q*ry*k)} ${n1(x+rx*k)} ${n1(y+q*ry)} ${n1(x)} ${n1(y+q*ry)}C${n1(x-rx*k)} ${n1(y+q*ry)} ${n1(x-rx)} ${n1(y+q*ry*k)} ${n1(x-rx)} ${n1(y)}C${n1(x-rx)} ${n1(y-q*ry*k)} ${n1(x-rx*k)} ${n1(y-q*ry)} ${n1(x)} ${n1(y-q*ry)}C${n1(x+rx*k)} ${n1(y-q*ry)} ${n1(x+rx)} ${n1(y-q*ry*k)} ${n1(x+rx)} ${n1(y)}Z`};
const pt=(x,y,t,u,v)=>`${n1(x+u*Math.cos(t)-v*Math.sin(t))} ${n1(y+u*Math.sin(t)+v*Math.cos(t))}`;
const cap=(x1,y1,x2,y2,r)=>{const t=Math.atan2(y2-y1,x2-x1),L=Math.hypot(x2-x1,y2-y1),p=(u,v)=>pt(x1,y1,t,u,v),q=r*1.33;return `M${p(0,-r)}L${p(L,-r)}C${p(L+q,-r)} ${p(L+q,r)} ${p(L,r)}L${p(0,r)}C${p(-q,r)} ${p(-q,-r)} ${p(0,-r)}Z`};
const pet=(x,y,deg,r0,r1,w)=>{const t=(deg-90)*Math.PI/180,p=(u,v)=>pt(x,y,t,u,v),l=r1-r0;return `M${p(r0,0)}C${p(r0+l*.25,-w)} ${p(r0+l*.7,-w)} ${p(r1,0)}C${p(r0+l*.7,w)} ${p(r0+l*.25,w)} ${p(r0,0)}Z`};
const ring=(n,f)=>Array.from({length:n},(_,i)=>f(i*360/n,i)).join('');
const flower=(x,y,r,o='a',i='c')=>[[o,ring(8,a=>pet(x,y,a,0,r,r*.42))],[i,E(x,y,r*.34)]];
const leaf=(x,y,a,l)=>['d',pet(x,y,a,0,l,l*.3)];
const KALKA='M0 90C-62 90-78 26-48-18C-24-52 22-56 6-96C64-76 82-6 62 44C50 76 26 90 0 90Z';

// Event drawings for Mehendi and Holud, as [color, path] layers
const lantern=(x,y,s,o,top=-230)=>[['c',`M${x-3} ${top}L${x+3} ${top}L${x+3} ${n1(y-60*s)}L${x-3} ${n1(y-60*s)}Z`],['c',T('M-34-40C-30-62-12-66 0-82C12-66 30-62 34-40Z',x,y,s)],[o,T('M-34-40L34-40L56 10L32 66L-32 66L-56 10Z',x,y,s)],['c',T('M0-26C-26 0-22 40 0 54C22 40 26 0 0-26Z',x,y,s)],['c',T('M-36 66L36 66L20 84L-20 84Z',x,y,s)],['c',T('M-4 84L4 84L4 112L-4 112Z',x,y,s)]];
const hand=[['s','M-60 96C-72 40-72 6-62-34L62-34C72 6 66 50 54 96Z'+cap(-46,-20,-66,-94,17)+cap(-16,-20,-22,-126,18)+cap(17,-20,20,-120,18)+cap(46,-20,60,-86,16)+cap(40,58,106,0,18)]];
const ART=[
 [...hand,['a',ring(8,a=>pet(0,32,a,13,40,9))+E(0,32,9)],['a',cap(-63,-84,-66,-95,13)+cap(-21,-114,-22,-127,14)+cap(20,-108,20,-121,14)+cap(58,-78,60,-86,12)+cap(98,7,106,0,14)],['a',[[-55,-54],[-19,-84],[19,-80],[53,-52],[-18,-56],[18,-54]].map(q=>E(...q,6)).join('')],['b','M-64 92L60 92L62 114L-66 114Z'],['c','M-66 114L62 114L64 132L-68 132Z'],['b','M-68 132L64 132L66 154L-70 154Z'],leaf(-96,150,-28,74),leaf(-96,150,30,60),leaf(110,150,-20,66),leaf(110,150,34,70),...flower(-100,146,30),...flower(114,146,30,'c','a')],
 [leaf(-122,122,-70,66),leaf(122,122,70,66),['b','M-136 6C-130 92-74 136 0 136C74 136 130 92 136 6Z'],['a','M-125 48C-70 86 70 86 125 48C120 66 112 80 102 90C60 112-60 112-102 90C-112 80-120 66-125 48Z'],['b',E(0,4,140,36)],['c','M-116 4C-96-46-54-36-30-72C-8-108 26-86 38-58C62-40 100-42 116 4C92 34-92 34-116 4Z'],...flower(-112,126,46),...flower(112,126,46),...flower(0,138,34,'c','a'),...flower(8,-128,30)],
];

// Weaving: sample the shapes on a grid and draw each run of squares
const cx=document.createElement('canvas').getContext('2d');
const weave=(layers,x0,y0,w,h,c,bg=()=>0)=>{const P=layers.map(([k,d])=>[k,new Path2D(d)]),o={};
 for(let j=0;j*c<h;j++){let run=0,k0=0;for(let i=0;i<=w/c;i++){let k=0;const x=x0+(i+.5)*c,y=y0+(j+.5)*c;
  if(i*c<w){for(let q=P.length;q--;)if(cx.isPointInPath(P[q][1],x,y)){k=P[q][0];break}k=k||bg(x,y,i,j)}
  if(k!==k0){if(k0)(o[k0]??=[]).push(`M${n1(x0+run*c)} ${n1(y0+j*c)}h${n1((i-run)*c)}v${c-.9}h${n1(-(i-run)*c)}z`);run=i;k0=k}}}
 return Object.entries(o).map(([k,d])=>`<path fill="var(--${k})" d="${d.join('')}"/>`).join('')};
const mod=(a,b)=>((a%b)+b)%b;
const paint=(L,w=9)=>typeof L=='string'?L:L.map(([k,d])=>`<path d="${d}" fill="var(--${k})" stroke="var(--k)" stroke-width="${w}" stroke-linejoin="round" paint-order="stroke"/>`).join('');
const NICHE='M-172 184L-172-40C-172-66-160-84-140-90C-140-112-116-130-92-128C-84-148-54-158-36-150C-28-168-10-176 0-186C10-176 28-168 36-150C54-158 84-148 92-128C116-130 140-112 140-90C160-84 172-66 172-40L172 184Z';
const star=(x,y,r)=>`M${Array.from({length:16},(_,i)=>{const a=i*Math.PI/8,q=i%2?r*.72:r;return n1(x+q*Math.cos(a))+' '+n1(y+q*Math.sin(a))}).join('L')}Z`;
const R=(x,y,w,h)=>`M${n1(x)} ${n1(y)}L${n1(x+w)} ${n1(y)}L${n1(x+w)} ${n1(y+h)}L${n1(x)} ${n1(y+h)}Z`;
const F=(d,c,x='')=>`<path d="${d}" fill="var(--${c})"${x?' '+x:''}/>`;
const flat=L=>typeof L=='string'?L:L.map(([k,d])=>F(d,k)).join('');
const spread=(from,step,W,f)=>{let o='';for(let x=from,i=0;x<W/2+step;x+=step,i++)o+=f(-x,i,1)+f(x,i,-1);return o};
const DRAW={
 jamdani:L=>`<rect x="-190" y="-190" width="380" height="380" fill="var(--p)"/>`+weave(L.map(([k,d])=>[k,T(d,0,0,.86)]),-190,-190,380,380,5,(x,y,i,j)=>{const u=Math.min(i,75-i),v=Math.min(j,75-j),m=Math.min(u,v),t=u<v?j:i;if(m==1||m==7)return'b';if(m>1&&m<7)return Math.abs(mod(t,8)-4)+Math.abs(m-4)<3?'a':0;return m>9&&mod(i+j,12)==0&&mod(i-j,12)==0?'b':0}),
 rickshaw:L=>`<circle r="184" fill="var(--k)"/>${ring(24,a=>`<circle cy="-171" r="11" fill="var(--a)" transform="rotate(${a})"/>`)}<circle r="160" fill="var(--p)"/>`+`<g transform="scale(.8)">${paint(L)}</g>`,
 mughal:L=>`<clipPath id="nc"><path d="${NICHE}"/></clipPath><path d="${NICHE}" fill="var(--p)" stroke="var(--c)" stroke-width="6"/><g clip-path="url(#nc)"><path d="${Array.from({length:49},(_,i)=>star((i%7-3)*56,(i/7|0)*56-168,27)).join('')}" fill="none" stroke="var(--c)" stroke-width="1.500" opacity=".35"/><g transform="translate(0 16) scale(.84)">${paint(L,4)}</g></g>`,
 bollywood:L=>`<rect x="-188" y="-172" width="376" height="344" rx="12" fill="var(--k)"/>${Array.from({length:8},(_,i)=>[-180,154].map(x=>`<rect x="${x}" y="${-158+i*41}" width="26" height="24" rx="5" fill="var(--p)"/>`).join('')).join('')}<rect x="-146" y="-160" width="292" height="320" rx="6" fill="var(--p)"/><clipPath id="bc"><rect x="-146" y="-160" width="292" height="320" rx="6"/></clipPath><g clip-path="url(#bc)"><path d="M-60-170L-150 170H40Z M60-170L-40 170H150Z" fill="var(--c)" opacity=".5"/><g transform="translate(0 4) scale(.76)">${paint(L,7)}</g></g>`,
 dhaka:L=>{const sh=m=>`<path d="${T('M126-178L186-160L186 176L126 166Z',0,0,1,m)}" fill="var(--d)" stroke="var(--k)" stroke-width="6" stroke-linejoin="round"/>${Array.from({length:15},(_,i)=>`<path d="M${m*136} ${-154+i*21}L${m*176} ${-143+i*21}" stroke="var(--k)" stroke-width="4"/>`).join('')}`;
  return sh(1)+sh(-1)+`<rect x="-126" y="-178" width="252" height="344" fill="var(--p)" stroke="var(--k)" stroke-width="7"/><clipPath id="dc"><rect x="-122" y="-174" width="244" height="336"/></clipPath><g clip-path="url(#dc)">${F(R(-122,90,60,80)+R(-70,50,44,120)+R(20,70,50,100)+R(66,34,60,130),'s3')}<g transform="translate(5 5) scale(.7)">${flat(L)}</g><g transform="scale(.7)" fill="none" stroke="var(--k)" stroke-width="5" stroke-linejoin="round">${typeof L=='string'?'':L.map(([,d])=>`<path d="${d}"/>`).join('')}</g></g><path d="M-142 166H142V184H-142Z" fill="var(--a)" stroke="var(--k)" stroke-width="6"/>`}
};

// Hero pictures: x runs -W/2..W/2, y runs -470..0, so wide screens show more
const peacock=(()=>{const f=(a,l)=>[['d',pet(-34,-66,a,20,l,26)],['c',E(-34+Math.sin(a*Math.PI/180)*(l-42),-66-Math.cos(a*Math.PI/180)*(l-42),17)],['b',E(-34+Math.sin(a*Math.PI/180)*(l-42),-66-Math.cos(a*Math.PI/180)*(l-42),9)]];
 return [...[-112,-92,-72,-52,-32,-12].flatMap((a,i)=>f(a,[215,240,255,262,258,240][i])),...[-102,-82,-62,-42,-22].flatMap(a=>f(a,175)),['c','M-14-6L-6-6L-6 40L-14 40Z'],['c','M10-6L18-6L18 40L10 40Z'],['c',cap(14,-206,2,-236,4)+cap(22,-206,22,-242,4)+cap(30,-206,42,-236,4)+E(2,-238,8)+E(22,-245,8)+E(42,-238,8)],['c','M44-196L74-180L42-174Z'],['b','M-10 0C-72-8-84-74-36-104C-10-122 2-142-2-170C-6-200 16-214 32-206C50-198 50-176 42-160C34-120 66-96 54-44C46-10 22 2-10 0Z'],['a','M-62-62C-40-100 10-92 26-56C4-24-40-22-62-62Z'],['c','M-40-60C-26-80 0-76 10-58C-6-42-28-42-40-60Z'],['p',E(24,-184,7)]]})();
const mir=(L,x,y,s,m)=>L.map(([k,d])=>[k,T(d,x,y,s,m)]);
const HERO={
 jamdani(W){const L=[],half=Math.ceil(W/2/150)+1;for(let i=-half;i<=half;i++){const x=i*150,m=i%2?-1:1;L.push(['b',T(KALKA,x,-190,1,m)],['p',T(KALKA,x+2*m,-184,.8,m)],['c',T(KALKA,x+4*m,-178,.6,m)],['a',T(KALKA,x+5*m,-172,.36,m)]);L.push(...flower(x+75,-116,24,'a','b'),...flower(x+75,-262,20,'c','a'))}
  const x0=-Math.ceil(W/2/5)*5;return `<rect x="${x0}" y="-310" width="${-2*x0}" height="310" fill="var(--p)"/>`+weave(L,x0,-470,-2*x0+5,470,5,(x,y,i,j)=>{const X=Math.round((x-2.5)/5);
   if(y>-85){const r=(y+85)/5|0;if(r==0||r==1||r==15||r==16)return'b';const q=Math.abs(mod(X,14)-7),v=Math.abs(r-8);return q+v<3?'c':q+v<5?'a':q+v==6?'b':0}
   if(y>-312&&y<-296)return'b';
   if(y<-312&&y>-352){const h=(-312-y)/5,q=Math.abs(mod(X,10)-5);return q<5-h*.62?(q<2-h*.3?'c':'p'):0}
   const bx=Math.abs(mod(X+(mod(Math.floor((y+470)/60),2)?10:0),20)-10),by=Math.abs(mod((y+470)/5|0,12)-6);return y<-356&&bx+by<3&&(bx*by==0||bx==by)?'hi':0})},
 rickshaw(W){let o='';const R=W;for(let i=0;i<36;i+=2){const a=i*10*Math.PI/180,b=a+.1745;o+=`M0-150L${n1(R*Math.cos(a))} ${n1(-150+R*Math.sin(a))}L${n1(R*Math.cos(b))} ${n1(-150+R*Math.sin(b))}Z`}
  let s=`<path d="${o}" fill="var(--g2)"/>`;const big=(x,y,r,o1,o2,c)=>[[o1,ring(12,a=>pet(x,y,a,0,r,r*.3))],[o2,ring(12,a=>pet(x,y,a+15,0,r*.74,r*.22))],[c,E(x,y,r*.26)]];
  const L=[];for(let x=560;x<W/2+200;x+=230)for(const m of[-1,1])L.push(leaf(m*x,-100,-50,150),leaf(m*x,-100,50,150),leaf(m*x,-100,0,170),...big(m*x,-120,96,x%460<230?'c':'a',x%460<230?'a':'p','c'));
  L.push(...mir(peacock,-168,-42,1.05,1),...mir(peacock,168,-42,1.05,-1));L.push(leaf(0,-40,-62,140),leaf(0,-40,62,140),...big(0,-92,92,'a','p','c'));
  s+=paint(L,8);let b='';for(let x=-Math.ceil(W/2/44)*44;x<W/2+44;x+=44)b+=`<path d="M${x-22} -22A22 22 0 0 1 ${x+22} -22V4H${x-22}Z" fill="var(--${mod(x/44,2)?'p':'b'})" stroke="var(--k)" stroke-width="5"/><circle cx="${x}" cy="-20" r="7" fill="var(--a)"/>`;return s+b},
 mughal(W){let s='';for(let i=0;i<70;i++){const x=(mod(i*379,997)/997-.5)*W,y=-470+mod(i*211,331)/331*250;s+=`<circle cx="${n1(x)}" cy="${n1(y)}" r="${i%4?1.6:2.6}" fill="var(--c)"/>`}
  const dome=(x,b,w,h,f)=>`<path fill="${f}" d="M${x-w} ${b}C${x-w*1.35} ${b-h*.5} ${x-w*.5} ${b-h*.72} ${x} ${b-h}C${x+w*.5} ${b-h*.72} ${x+w*1.35} ${b-h*.5} ${x+w} ${b}Z"/><path d="M${x} ${b-h+4}v-26" stroke="var(--c)" stroke-width="4"/><circle cx="${x}" cy="${b-h-22}" r="5" fill="var(--c)"/>`;
  const mosque=`<path d="${T('M20-46C-6-44-26-22-26 4C-26 32-4 54 24 54C38 54 50 49 58 40C24 46 0 26 0 0C0-20 8-36 20-46Z',88,-318,.62)}" fill="var(--c)"/>`+[-1,1].map(m=>`<path d="M${m*132-11}-40V-226H${m*132+11}V-40Z" fill="var(--s1)"/>`+dome(m*132,-226,13,34,'var(--s1)')+dome(m*74,-138,31,62,'var(--s1)')).join('')+`<path d="M-116-40V-140H116V-40Z" fill="var(--s1)"/>`+dome(0,-138,56,124,'var(--s1)')+[-74,0,74].map(x=>`<path d="M${x-20}-40V-88C${x-20}-106 ${x-6}-112 ${x}-122C${x+6}-112 ${x+20}-106 ${x+20}-88V-40Z" fill="var(--c)"/>`).join('')+`<rect x="-300" y="-44" width="600" height="44" fill="var(--s2)"/>`;
  s+=mosque;const n=Math.ceil(W/2/370)+1,A=NICHE.replace(/184/g,'225');let holes='',lines='',lamps='';
  for(let i=-n;i<=n;i++){const x=i*370,h=T(A,x,-226,.94);holes+=h;lines+=h;
   if(i)lamps+=`<g transform="translate(${x} -210)">${paint(lantern(-78,-30,.66,'b'),3)+paint(lantern(78,-30,.66,'b'),3)+paint(lantern(0,60,1.05,'a'),3)}</g>`}
  const X=Math.ceil(W/2)+10;s+=`<path d="M${-X}-470H${X}V10H${-X}Z" fill="none"/>`+[...Array(2*n+1)].map((_,q)=>q-n).filter(Boolean).map(i=>`<path d="${T(A,i*370,-226,.94)}" fill="var(--s2)"/>`).join('')+lamps;
  s+=`<path fill-rule="evenodd" d="M${-X}-424H${X}V10H${-X}Z${holes}" fill="var(--g)"/><path d="${lines}" fill="none" stroke="var(--c)" stroke-width="5"/>`;
  let st='';for(let x=-Math.ceil(X/46)*46;x<=X;x+=46)st+=star(x,-448,22);s+=`<path d="M${-X}-472H${X}V-424H${-X}Z" fill="var(--g)"/><path d="${st}" fill="none" stroke="var(--c)" stroke-width="2.500"/><path d="M${-X}-424H${X}M${-X}-471H${X}" stroke="var(--c)" stroke-width="3"/>`;
  for(let i=-n;i<n;i++){const x=i*370+185;s+=paint([leaf(x,-352,-90,40),leaf(x,-352,90,40),...flower(x,-352,24,'a','c')],2.500)}return s}
};


// Dancers for Bollywood
const HER=[['c','M-26-222C-90-214-140-236-196-176C-150-190-96-150-24-164Z'],['k',E(0,-262,25,26)+cap(14,-250,34,-190,8)],['s',cap(-28,-212,-66,-244,9)+cap(-66,-244,-38,-304,8)+cap(28,-212,74,-232,9)+cap(74,-232,92,-296,8)+R(-9,-240,18,24)],['s','M-24-180L24-180L28-146L-28-146Z'],['b','M-34-220C-14-230 14-230 34-220L25-174L-25-174Z'],['a','M-28-154C-60-112-124-50-144-8C-90 12 90 12 144-8C124-50 60-112 28-154Z'],['c','M-130-30C-80-10 80-10 130-30L144-8C90 12-90 12-144-8Z'],['b','M-96-74C-60-60 60-60 96-74L108-58C66-42-66-42-108-58Z'],['c','M-30-158L30-158L34-146L-34-146Z'],['s',E(0,-254,19,23)],['k','M-20-256C-20-290 20-290 20-256C10-274-10-274-20-256Z'],['c',E(0,-268,4.5)+E(-20,-244,4.5)+E(20,-244,4.5)],['c',[-46,-58].map(y=>E(y==-46?-46:-54,y==-46?-284:-270,0)).join('')||E(0,0,0)]].slice(0,-1);
const HIM=[['s',cap(-32,-212,-78,-236,10)+cap(-78,-236,-96,-298,9)+R(-9,-244,18,24)],['p',cap(-17,-90,-24,-14,14)+cap(17,-90,24,-14,14)],['k','M-44 4C-44-14-24-18-10-6L-10 4Z'+'M44 4C44-14 24-18 10-6L10 4Z'],['b','M-36-222C-14-234 14-234 36-222L50-74C20-62-20-62-50-74Z'],['b',cap(-30,-212,-62,-230,14)+cap(32,-210,62,-168,14)],['s',cap(62,-164,34,-138,9)],['c','M-36-222L-22-228L48-92L50-74L36-68Z'],['s',E(0,-256,19,23)],['a','M-28-262C-34-304 34-306 30-262C12-276-12-276-28-262Z'],['c',E(2,-280,7)+pet(2,-282,12,0,40,8)]];
// Rickshaw, side view
const RICK=[['a','M-96-150C-88-206-14-214 6-150L-4-146C-24-160-60-160-84-146Z'],['c','M-84-172C-60-196-26-194-6-168L0-156C-26-176-62-176-92-160Z'],['b','M-104-92L-30-92L-22-58L-96-58Z'],['c','M-104-140L-94-140L-88-92L-104-92Z'],['a','M-30-100L-20-100L-10-58L-24-58Z'],['d','M-108-64L-10-64L-10-52L-108-52Z']],
 rick=(x,s)=>`<g transform="translate(${x} 0) scale(${s})"><path d="M-14-58L46-34L74-92M46-34L36-88M112-34L82-104L96-112M36-86L80-94" fill="none" stroke="var(--k)" stroke-width="7" stroke-linecap="round"/><path d="M22-94h28" stroke="var(--k)" stroke-width="10" stroke-linecap="round"/>${paint(RICK,5)}${[-62,112].map(q=>`<circle cx="${q}" cy="-34" r="33" fill="none" stroke="var(--k)" stroke-width="6"/><path d="M${q-31}-34h62M${q}-65v62M${q-22}-56l44 44M${q+22}-56l-44 44" stroke="var(--k)" stroke-width="2"/><circle cx="${q}" cy="-34" r="6" fill="var(--c)"/>`).join('')}</g>`;

Object.assign(HERO,{
 bollywood(W){let s=`<path d="M-130-1000L-420 0H-60ZM130-1000L60 0H420Z" fill="var(--s2)" opacity=".55"/>`;for(let x=420;x<W/2+300;x+=330)for(const m of[-1,1])s+=`<path d="M${m*x}-1000L${m*x-150} 0H${m*x+150}Z" fill="var(--s2)" opacity=".45"/>`;
  s+=`<circle cy="-190" r="208" fill="var(--s3)"/><circle cy="-190" r="186" fill="var(--p)"/>`+ring(30,a=>`<circle cy="-387" r="7.500" fill="var(--c)" transform="translate(0 -190) rotate(${a}) translate(0 190)"/>`);
  s+=`<path d="M${-W}-46H${W}V20H${-W}Z" fill="var(--s3)"/>`;
  s+=spread(345,215,W,(x,i,m)=>paint(mir(i%2?HIM:HER,x,-26,.86,i%2?m:-m),6));
  s+=paint(mir(HIM,92,-22,1.08,-1),6)+paint(mir(HER,-66,-18,1.08,1),6);
  for(let x=-Math.ceil(W/2/60)*60;x<W/2+60;x+=60)s+=`<circle cx="${x}" cy="-8" r="8" fill="var(--c)"/>`;return s},
 dhaka(W){let s='';for(let x=-Math.ceil(W/2/58)*58,i=0;x<W/2+58;x+=58,i++){const h=170+mod(i*97,151);s+=F(R(x,-h,52,h),'s1');let w='';for(let y=-h+16;y<-150;y+=22)for(let q=0;q<3;q++)w+=R(x+8+q*14,y,8,11);s+=F(w,'s2');if(i%3==0)s+=`<path d="M${x+26}-${h}v-24" stroke="var(--s1)" stroke-width="4"/>`}
  // National Parliament
  const B=(x,y,w,h)=>F(R(x,y,w,h),'s3')+F(R(x+w-w*.28,y,w*.28,h),'k','opacity=".16"');
  s+=B(-190,-272,96,140)+B(94,-272,96,140)+B(-108,-326,76,190)+B(32,-326,76,190)+B(-46,-352,92,220);
  s+=F(E(0,-262,30)+'M-24-140L-24-200L24-200L24-140Z'+'M-70-296L-46-240L-94-240Z'+'M70-296L94-240L46-240Z'+R(-86,-210,34,70)+R(52,-210,34,70)+E(-142,-222,25)+E(142,-222,25)+R(-160,-174,36,36)+R(124,-174,36,36),'k');
  s+=[-190,-94,-46,46,94,190].map(x=>`<path d="M${x}-272V-134" stroke="var(--k)" stroke-width="2" opacity=".35"/>`).join('');
  // Ahsan Manzil and the Shaheed Minar
  const manz=x=>F(R(x-140,-250,280,130),'a')+F(R(x-52,-292,104,172),'a')+F(R(x-146,-256,292,9)+R(x-58,-298,116,9)+R(x-140,-190,280,7),'s3')+F(`M${x-44}-298C${x-52}-344 ${x-22}-372 ${x}-386C${x+22}-372 ${x+52}-344 ${x+44}-298Z`,'c')+`<path d="M${x}-384v-24" stroke="var(--k)" stroke-width="4"/>`+F([-116,-84,-28,0,28,84,116].map(q=>R(x+q-8,-236,16,34)+E(x+q,-236,8)+R(x+q-8,-172,16,40)+E(x+q,-172,8)).join('')+[-28,0,28].map(q=>R(x+q-8,-278,16,26)).join(''),'k');
  const minar=x=>`<circle cx="${x}" cy="-250" r="62" fill="var(--a)"/>`+[[-104,-232,24],[-60,-262,26],[60,-262,26],[104,-232,24]].map(([q,y,w])=>`<path d="M${x+q-w/2}-120V${y}H${x+q+w/2}V-120M${x+q}-120V${y}" fill="none" stroke="var(--k)" stroke-width="15"/><path d="M${x+q-w/2}-120V${y}H${x+q+w/2}V-120M${x+q}-120V${y}" fill="none" stroke="var(--s3)" stroke-width="8"/>`).join('')+`<path d="M${x-36}-120V-290L${x-26}-336H${x+26}L${x+36}-290V-120M${x-12}-120V-332M${x+12}-120V-332" fill="none" stroke="var(--k)" stroke-width="16"/><path d="M${x-36}-120V-290L${x-26}-336H${x+26}L${x+36}-290V-120M${x-12}-120V-332M${x+12}-120V-332" fill="none" stroke="var(--s3)" stroke-width="9"/>`;
  s+=manz(400)+minar(-370);if(W>1300)s+=minar(700)+manz(-690);
  // Metro
  s+=F(R(-W,-134,2*W,20),'k');for(let x=-Math.ceil(W/2/240)*240+120;x<W/2+240;x+=240)s+=F(`M${x-34}-116L${x+34}-116L${x+13}-92L${x+13} 0L${x-13} 0L${x-13}-92Z`,'k');
  const car=(x,e)=>`<path d="M${x-84}-138V-${e<0?172:190}${e<0?`Q${x-76}-190 ${x-56}-190`:''}H${e>0?x+56:x+84}${e>0?`Q${x+76}-190 ${x+84}-172`:''}V-138Z" fill="var(--s3)" stroke="var(--k)" stroke-width="5"/>`+F(R(x-82,-152,164,9),'d')+F(R(x-82,-143,164,4),'a')+F([-58,-22,14,50].map(q=>R(x+q-10,-180,24,20)).join(''),'b');
  s+=car(-176,-1)+car(-4,0)+car(168,1);
  s+=`<path d="M${-W}-26H${W}V10H${-W}Z" fill="var(--k)"/>`;let z='';for(let x=-Math.ceil(W/2/70)*70;x<W/2+70;x+=70)z+=R(x,-14,38,5);s+=F(z,'c');
  return s+`<g transform="translate(0 -20)">${spread(330,300,W,(x,i)=>rick(x,.74))+rick(-14,.92)}</g>`}
});

// Strip along the top of each event
const EDGE={
 jamdani:p=>[70,24,`<rect width="70" height="24" fill="${p.p}"/><path d="M0 1h70M0 23h70" stroke="${p.b}" stroke-width="2"/>`+[0,35,70].map(x=>`<path d="M${x-10} 10h5v-3h5v-2h0v2h5v3h5v4h-5v3h-5v3h0v-3h-5v-3h-5z" fill="${p.a}"/>`).join('')+[17.5,52.5].map(x=>`<path d="M${x-3} 9h6v6h-6z" fill="${p.c}"/>`).join('')],
 rickshaw:p=>[88,26,[0,44,88].map((x,i)=>`<path d="M${x-22} -2V4A22 19 0 0 0 ${x+22} 4V-2Z" fill="${i%2?p.a:p.c}" stroke="${p.k}" stroke-width="4"/>`).join('')],
 mughal:p=>[48,24,`<rect width="48" height="24" fill="${p.g}"/><path d="${star(24,12,11)}${star(0,12,11)}${star(48,12,11)}" fill="none" stroke="${p.flip?p.k:p.c}" stroke-width="1.500"/><path d="M0 1h48M0 23h48" stroke="${p.c}" stroke-width="2"/>`],
 bollywood:p=>[36,24,`<rect width="36" height="24" fill="${p.k}"/><rect x="9" y="5" width="18" height="14" rx="4" fill="${p.c}"/>`],
 dhaka:p=>[64,24,`<rect width="64" height="24" fill="${p.k}"/><rect x="12" y="9.500" width="40" height="5" fill="${p.c}"/>`],
};

// ---- The couple in the বিয়ে and বৌভাত sections, redrawn for each look ----
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),far=(a,b)=>{const[p,q]=[rgb(a),rgb(b)];return Math.hypot(...p.map((v,i)=>v-q[i]))};
// Panel color behind the couple: the first palette color that stands apart from their clothes
const behind=(P,C,keys,last)=>[P.p,P.hi,P.c,P.nav,P.b,P.sand,P.d].filter(Boolean).find(h=>keys.every(k=>far(h,C[k])>105))||last;
const inked=(s,k,w)=>s.replace(/<path fill="(#\w+)" d="/g,`<path stroke="${k}" stroke-width="${w}" stroke-linejoin="round" paint-order="stroke" fill="$1" d="`)
 .replace(/<ellipse cx="[-\d.]+" cy="[-\d.]+" rx="2\d/g,m=>m.replace('<ellipse',`<ellipse stroke="${k}" stroke-width="${w}" paint-order="stroke"`))
 .replace(/<path fill="none" stroke="#\w+" stroke-width="(1\d)"([^>]*)\/>/g,(m,q,r)=>`<path fill="none" stroke="${k}" stroke-width="${+q+w}"${r}/>`+m);
// Read a drawing back as a grid of colors, for the woven and the dotted looks
const grid=(svg,n)=>new Promise((ok,no)=>{const m=new Image(),z=4;m.onload=()=>{const q=document.createElement('canvas');q.width=q.height=n*z;const t=q.getContext('2d',{willReadFrequently:true});t.drawImage(m,0,0,n*z,n*z);const d=t.getImageData(0,0,n*z,n*z).data;
 ok((i,j)=>{let r=[0,0,0],a=0,dark=null;for(let y=0;y<z;y++)for(let x=0;x<z;x++){const o=((j*z+y)*n*z+i*z+x)*4;if(d[o+3]>128){a++;for(let k=0;k<3;k++)r[k]+=d[o+k];if(d[o]+d[o+1]+d[o+2]<95)dark=(dark||0)+1}}
  return a<z*z/2?null:dark>=5?[42,21,24]:r.map(v=>v/a)})};m.onerror=no;m.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${n*z}" height="${n*z}" viewBox="-190 -190 380 380">${svg}</svg>`)});
const near=(v,list)=>{let b=list[0],e=1e9;for(const h of list){const q=rgb(h),x=(q[0]-v[0])**2+(q[1]-v[1])**2+(q[2]-v[2])**2;if(x<e){e=x;b=h}}return b};

// s = size, y = shift, clip = opening of the frame, w = outline
const disc=r=>E(0,0,r),FIT={
 bollywood:{s:[1.18,1.32],y:[14,12],w:4},dhaka:{s:[1.1,1.42],y:[22,14],w:4},jamdani:{s:[.94,1],y:[4,6],clip:R(-150,-150,300,300)},
 rickshaw:{s:[1.12,1.18],y:[8,8],clip:disc(198),w:6},mughal:{s:[1.2,1.24],y:[14,24],w:2.5}};
let turn=0;
const couple=(el,which)=>{const id=look.id,q=FIT[id],my=turn,C={...(which?COUPLES.WINE:COUPLES.W),bare:1},keys=which?['leh','veil','suit']:['sari','sari2','coat'];
 const back=behind(pal,C,keys,which?'#ffd9c7':'#ffcf5c'),floor=far(back,pal.s2||pal.nav)>70?pal.s2||pal.nav:pal.nav;
 let s=COUPLES.scenes[which?'recStand':'wedMirror'](C);
 if(q.w)s=inked(s,id=='mughal'?'#4d1808':DARK(pal.k),q.w);
 s=`<rect x="-300" y="${(q.y[which]+(which?129:128)*q.s[which]).toFixed(1)}" width="600" height="400" fill="${floor}"/><g transform="translate(0 ${q.y[which]}) scale(${q.s[which]}) translate(${which?-207:-200} -184)">${s}</g>`;
 if(q.clip)s=`<clipPath id="fit${which}"><path d="${q.clip}"/></clipPath><g clip-path="url(#fit${which})">${s}</g>`;
 if(id!='jamdani'){el.style.setProperty('--p',back);el.innerHTML=DRAW[id](s);return}
 // Jamdani: weave the couple from rows of colored thread
 s=`<path d="${q.clip}" fill="${back}"/>`+s;el.innerHTML=DRAW[id]([])+`<g opacity=".62">${s}</g>`;
 const step=2.5,n=152,list=[...new Set(Object.values(C).filter(v=>/^#\w{6}$/.test(v)).concat(floor,back,'#cdeaf0'))];
 grid(s,n).then(at=>{if(my!=turn)return;const o={};
  for(let j=0;j<n;j++){let run=0,k0=null;for(let i=0;i<=n;i++){const v=i<n?at(i,j):null,k=v&&near(v,list);if(k!==k0){if(k0)(o[k0]??=[]).push(`M${n1(-190+run*step)} ${n1(-190+j*step)}h${n1((i-run)*step)}v2h${n1(-(i-run)*step)}z`);run=i;k0=k}}}
  el.insertAdjacentHTML('beforeend',Object.entries(o).map(([k,d])=>`<path fill="${k}" d="${d.join('')}"/>`).join(''))}).catch(()=>{el.innerHTML=DRAW[id](s)})};
const DARK=k=>{const[r,g,b]=rgb(k);return r+g+b<260?k:'#2a1518'};

// ---- Switching themes ----
let look=null,pal=null;
const VARS=['g','g2','s1','s2','s3','ink','hi','p','a','b','c','d','s','k','nav','navi','cb','ci'];
const vars=(el,p)=>{for(const k of VARS)el.style.setProperty('--'+k,p[k]||p.g);el.style.setProperty('--sky',p.sky||p.g)};
const events=[...document.querySelectorAll('.event')].map(e=>{const v=e.querySelector('svg');return{e,v,box:v.getAttribute('viewBox'),svg:v.innerHTML,alt:v.getAttribute('aria-label')}});
const ALT=['মেহেদি রাঙা হাত','হলুদ বাটার বাটি আর ফুল'];
const hero=()=>{if(!look)return;const a=$('art'),r=a.getBoundingClientRect();if(!r.height)return;const W=Math.max(620,r.width/r.height*470);a.setAttribute('viewBox',`${n1(-W/2)} -470 ${n1(W)} 470`);a.innerHTML=HERO[look.id](W)};
const apply=id=>{look=THEMES.find(t=>t.id==id)||null;pal=look&&look.p;turn++;
 if(look){root.dataset.look=look.id;vars(root,pal);
  root.style.setProperty('--title',`"${look.font}"`);root.style.setProperty('--tw',look.w);root.style.setProperty('--ts',look.st+'%');
  const[w,h,s]=EDGE[look.id](pal);root.style.setProperty('--edge',`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${s}</svg>`)}")`);
 }else{delete root.dataset.look;root.removeAttribute('style')}
 events.forEach(({e,v,box,svg,alt},q)=>{v.removeAttribute('style');
  if(!look){e.style.background=e.style.color='';v.setAttribute('viewBox',box);v.setAttribute('aria-label',alt);v.innerHTML=svg;return}
  e.style.backgroundColor=pal.e[q][0];e.style.color=pal.e[q][1];v.setAttribute('viewBox','-190 -190 380 380');v.setAttribute('aria-label',ALT[q]||alt);
  if(q>1)couple(v,q-2);else v.innerHTML=DRAW[look.id](ART[q])});
 for(const b of $('choices').children)b.setAttribute('aria-pressed',b.dataset.t==(look?look.id:'original'));
 hero()};

// The picker slides up from the bottom when the footer button is pressed. Each choice is a small picture of each theme's opening
$('choices').innerHTML=[{id:'original',name:'মূল থিম'},...THEMES].map(t=>`<button type="button" data-t="${t.id}"><svg viewBox="-330 -470 660 470" preserveAspectRatio="xMidYMax slice" aria-hidden="true"></svg><span>${t.name}</span></button>`).join('');
[...$('choices').children].forEach((b,i)=>{const v=b.firstChild,t=THEMES[i-1];
 if(t){vars(v,t.p);v.style.background='var(--sky)';v.innerHTML=HERO[t.id](660)}
 else{v.style.background='#a5102b';v.setAttribute('viewBox','-480 -640 960 640');v.innerHTML=$('alpona').innerHTML}});
const calm=matchMedia('(prefers-reduced-motion:reduce)');
let busy=false;
$('choices').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||busy)return;busy=true;$('themes').close();
 try{localStorage.setItem('wedding-theme',b.dataset.t)}catch{}
 const cover=$('cover');cover.classList.add('on');
 // Fade out, change the theme, fade in, then slide up to the first screen
 setTimeout(()=>{apply(b.dataset.t);requestAnimationFrame(()=>requestAnimationFrame(()=>{cover.classList.remove('on');scrollTo({top:0,behavior:calm.matches?'instant':'smooth'});busy=false}))},calm.matches?0:320)});
const asked=()=>{const h=location.hash.slice(1);if(h=='original'||THEMES.some(t=>t.id==h))return h;try{return localStorage.getItem('wedding-theme')}catch{return null}};
apply(asked());
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h=='original'||THEMES.some(t=>t.id==h)){apply(h);scrollTo(0,0)}});
let lw=0;const seen=new ResizeObserver(()=>{const w=$('art').clientWidth;if(w!=lw){lw=w;hero()}});seen.observe($('art'));
$('openThemes').addEventListener('click',()=>$('themes').showModal());
$('closeThemes').addEventListener('click',()=>$('themes').close());
$('themes').addEventListener('click',e=>{if(e.target==e.currentTarget){const r=e.target.getBoundingClientRect();if(e.clientY<r.top||e.clientX<r.left||e.clientX>r.right)e.target.close()}});
$('openThemes').hidden=false;
root.classList.remove('wait');
}
