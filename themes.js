// The seven extra themes of the wedding site. The original theme lives in index.html, and works without this file.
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

// ---- Leo the cat at home, and the wedding house covered in lights ----
const LEOALT=['মেহেদির নকশা আঁকা লিওর থাবা','হলুদের বাটির পেছনে বিড়াল লিও'];
THEMES.push(
 {id:'leo',name:'লিওর বাড়ি',font:'Baloo Da 2',w:700,st:100,alt:LEOALT,
  p:{g:'#cbe6d2',ink:'#3b1a0d',hi:'#b83c0c',p:'#8fcfc4',s1:'#b9d9c2',s2:'#8a4a20',s3:'#6b3513',a:'#e8622a',b:'#2f7d5b',c:'#ffc23d',d:'#3c8f55',s:'#f0a860',k:'#5a2a10',nav:'#8a4a20',navi:'#ffffff',cb:'#fff8ea',ci:'#4a210c',e:[['#256045','#ffffff'],['#ffc23d','#3b1a0d'],['#b0222f','#ffffff'],['#3d2352','#ffffff']]}},
 {id:'tower',name:'আলোর বাড়ি',font:'Anek Bangla',w:800,st:75,
  p:{g:'#0b1230',sky:'linear-gradient(#070b20,#15224f)',ink:'#ffffff',hi:'#7dffc4',p:'#4668ea',s1:'#131d45',s2:'#0e1636',s3:'#22306b',a:'#ff5c7a',b:'#3f6fff',c:'#ffd56b',d:'#12a877',s:'#f2ba92',k:'#070b20',nav:'#12a877',navi:'#04120d',cb:'#eef3ff',ci:'#0b1230',e:[['#0a6b4d','#ffffff'],['#ffd05c','#0b1230'],['#a3153a','#ffffff'],['#1b2a78','#ffffff']]}}
);

// ----- Leo: pale ginger, cream chin and chest, amber eyes, fluffy tail -----
const FUR='#efa55c',FUR2='#dc8740',FUR3='#c46c2a',CREAM='#fff0da',PINK='#f0a59c',DK='#3a1a10';
const q_=(c,d,x='')=>`<path fill="${c}" d="${d}"${x?' '+x:''}/>`,ln_=(c,w,d,x='')=>`<path fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"${x?' '+x:''}/>`,ov=(c,x,y,rx,ry=rx,x2='')=>`<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${rx}" ry="${ry}" fill="${c}"${x2?' '+x2:''}/>`;
const at_=(x,y,s,b,r=0,m=1)=>`<g transform="translate(${n1(x)} ${n1(y)}) rotate(${r}) scale(${s*m} ${s})">${b}</g>`,both=f=>f(1)+f(-1),flip=b=>b+`<g transform="scale(-1 1)">${b}</g>`;
const mari=(x,y,r,c=0)=>{const[a,b,d]=[['#f5760a','#ff9f3a','#d95c00'],['#ffc21f','#ffe07a','#e89a00'],['#fff6e0','#ffffff','#f3dba8']][c%3];return `<g transform="translate(${n1(x)} ${n1(y)}) scale(${n1(r*5)/100})">${ring(10,t=>`<circle cy="-14" r="6.500" fill="${a}" transform="rotate(${t})"/>`)}<circle r="14" fill="${d}"/>${ring(8,t=>`<circle cy="-8" r="5.500" fill="${a}" transform="rotate(${t+20})"/>`)}${ring(5,t=>`<circle cy="-3.500" r="4" fill="${b}" transform="rotate(${t})"/>`)}</g>`};
// haldi = turmeric dabs on the forehead and cheeks
const leoHead=(haldi=0)=>flip(q_(FUR2,'M12-44L46-84C51-89 57-86 58-79L64-14Z')+q_(PINK,'M26-46L48-72C51-74 53-73 53-69L56-28Z')+q_(CREAM,'M27-46C36-44 42-36 44-28L30-36Z'))
 +q_(FUR,'M0-54C32-54 56-38 60-10C64-4 70 2 76 4L67 12L76 22L64 26L68 37L54 38C42 54 20 60 0 60C-20 60-42 54-54 38L-68 37L-64 26L-76 22L-67 12L-76 4C-70 2-64-4-60-10C-56-38-32-54 0-54Z')
 +flip(q_(CREAM,'M0 18C10 4 34 10 36 26C38 44 18 58 0 58Z')+q_('#f7c48c','M14-18C22-24 38-22 42-12C36-16 24-16 14-18Z')+ln_(FUR3,5,'M13-49L10-32M27-44L21-30')+ln_(FUR3,4.5,'M66 13L52 13M62 26L50 23'))+ln_(FUR3,5,'M0-52V-26')
 +q_('#fbdcb4','M-7-14C-4-20 4-20 7-14L9 12L-9 12Z')
 +flip(ov(DK,27,-1,14,14.5)+ov('#eda02c',27,-1,11.5,12)+ov(DK,26,-1,5.2,9.5)+ov('#fff',30,-6,3.2))
 +q_('#d9707a','M-8 13C-4 10 4 10 8 13C7 19 3 22 0 22C-3 22-7 19-8 13Z')+ln_('#8a3a2c',2.6,'M0 22V27C-2 34-12 34-15 28M0 27C2 34 12 34 15 28')
 +flip(ln_('#fffaf0',1.8,'M38 24C54 18 72 18 90 20M38 29C54 28 72 32 88 38M37 34C50 38 62 44 74 54')+['M22 24','M27 30','M20 32'].map(d=>ln_('#d9a878',2.6,d+'h.1')).join(''))
 +(haldi?q_('#ffcc1f','M-12-40C-4-46 8-44 12-38C10-30-10-30-12-40Z')+flip(q_('#ffcc1f','M40 14C50 10 58 14 57 22C52 30 40 26 40 14Z')):'');
const paw=(x,y,s=1)=>at_(x,y,s,ov('#e9c79c',0,2,25,14)+ov(CREAM,0,0,25,14)+ln_('#d9a878',2.4,'M-8-3V8M8-3V8'));
// Lying down, paws in front, like on the cabinet at home. Ground is y=0
const leoLoaf=()=>q_(FUR,'M-158 0C-190-34-182-112-112-142C-58-164 12-154 52-112C84-80 96-30 92 0Z')+q_('#f6bd7f','M-20 0C-24-40 10-70 60-70L92-30L92 0Z')
 +ln_(FUR2,8,'M-104-138C-112-116-112-104-106-90M-72-150C-80-126-80-112-74-98M-38-153C-46-130-46-116-40-104','opacity=".75"')+ln_(FUR2,5,'M-60-18C-62-54-40-78-10-82','opacity=".8"')
 +q_(FUR3,'M-150-66L-172-58L-176-44L-194-40L-190-26L-206-16L-194-6L-196 6L-172 3L-150 9L-128 3L-104 8L-84 1L-62-2C-46-14-56-34-82-36C-116-34-136-46-150-66Z')+q_(FUR2,'M-150-50C-176-36-184-14-168-6C-130 4-90 0-68-12C-66-26-84-28-98-28C-124-28-140-36-150-50Z')
 +q_(CREAM,'M6-70L20-22L32-34L40-8L56-24L68-6L78-26L92-16L100-66Z')+paw(96,-11,1.05)+paw(56,-10,1.05)+at_(54,-104,1.02,leoHead());
// Sitting, front view. wear = drawn over the chest
const leoSit=({wear=''}={})=>q_(FUR3,'M52-8C100 10 160-6 166-60L180-68L172-84L180-100L164-106L158-122L146-110L134-112C146-84 140-52 112-44C92-38 74-44 60-52Z')+q_(FUR2,'M58-14C104 0 146-14 152-62C154-78 152-92 148-104C150-74 142-46 112-38C92-32 74-36 60-42Z')
 +q_(FUR,'M-74-2C-104-50-74-136-40-172L40-172C74-136 104-50 74-2C40 4-40 4-74-2Z')+flip(ov(FUR,58,-36,35,38)+ln_(FUR2,5,'M36-62C50-76 74-74 86-56M88-96L70-90M80-116L64-108'))
 +ln_('#f6bd7f',36,'M22-96V-14')+ln_('#f6bd7f',36,'M-22-96V-14')+ln_(FUR2,2.6,'M2-84V-8')+paw(26,-9)+paw(-26,-9)
 +q_(CREAM,'M-52-168L-46-138L-34-142L-32-110L-20-120L-14-88L0-104L14-88L20-120L32-110L34-142L46-138L52-168Z')+wear
 +at_(0,-206,1,leoHead());
const chain=(w,d,r,n,cs=[0,1])=>Array.from({length:n+1},(_,i)=>{const t=Math.PI*i/n;return mari(-w*Math.cos(t),d*Math.sin(t),r,cs[i%cs.length])}).join('');
const leoMala=at_(0,-160,1,chain(46,78,10.5,14));
const leoSmall=()=>leoSit({wear:leoMala});
// Leo's version of the Mehendi and Holud drawings
const HENNA='#8c1c2c';
const leoPaw=()=>{const L=[leaf(-104,150,-34,80),leaf(-104,150,24,64),leaf(104,150,34,80),leaf(104,150,-24,64)];return flat(L)+q_(FUR,'M-56 190C-50 120-58 70-80 40L80 40C58 70 50 120 56 190Z')+ln_(FUR2,8,'M-52 122L-34 128M-54 98L-36 104M52 122L34 128M54 98L36 104')
 +[[-74,-52,30,38],[-28,-94,31,40],[28,-94,31,40],[74,-52,30,38]].map(q=>ov(CREAM,...q)).join('')+ov(CREAM,0,8,92,78)
 +[[-76,-58],[-29,-102],[29,-102],[76,-58]].map(([x,y])=>ov(PINK,x,y,16,20)+F(ring(6,a=>pet(x,y,a,2,12,3.4)),'k',`style="fill:${HENNA}"`)).join('')
 +q_(PINK,'M0-32C30-32 34-6 52 10C70 32 44 58 22 48C8 42-8 42-22 48C-44 58-70 32-52 10C-34-6-30-32 0-32Z')+q_(HENNA,ring(8,a=>pet(0,12,a,8,30,7))+E(0,12,6))+ring(16,a=>`<circle cx="0" cy="-26" r="2.600" fill="${HENNA}" transform="translate(0 12) rotate(${a})"/>`)
 +ln_(HENNA,4,'M-52 104C-30 112 30 112 52 104M-52 118C-30 126 30 126 52 118')+Array.from({length:7},(_,i)=>ov(HENNA,-39+i*13,134-Math.abs(i-3)*1.2,3.4)).join('')+mari(-106,150,34)+mari(106,150,34,1)};
const leoBowl=()=>at_(0,-52,1.32,leoHead(1))+both(m=>at_(m*98,2,1.25,ov(CREAM,0,0,25,17)+ln_('#d9a878',2.4,'M-8-3V10M8-3V10')))+at_(0,60,.86,flat([['b','M-136 6C-130 92-74 136 0 136C74 136 130 92 136 6Z'],['a','M-125 48C-70 86 70 86 125 48C120 66 112 80 102 90C60 112-60 112-102 90C-112 80-120 66-125 48Z'],['b',E(0,4,140,34)]])+q_('#f2a900',E(0,4,122,24))+q_('#ffcc1f','M-112 4C-90-28-40-26 0-34C40-26 90-28 112 4C80 24-80 24-112 4Z'))+mari(-128,150,38)+mari(128,150,38)+mari(-84,164,28,1)+mari(84,164,28,1);
const leoArt=L=>L===ART[0]?leoPaw():L===ART[1]?leoBowl():null;
const inLeo=(id,L,s,cl,dy=0)=>`<clipPath id="lc-${id}"><path d="${cl}"/></clipPath><g clip-path="url(#lc-${id})">${typeof L=='string'?L+at_(-108,176,.5,leoSmall()):`<g transform="translate(0 ${dy}) scale(${s})">${leoArt(L)}</g>`}</g>`;
Object.assign(DRAW,{
 leo:L=>{const o=R(-172,-172,344,344);return F(R(-186,-186,372,372),'s2')+F(R(-178,-178,356,356),'s3')+F(o,'p')+inLeo('leo',L,.84,o,8)+both(m=>at_(m*172,-172,1,mari(0,0,26)+mari(-m*30,-4,20,1)+mari(m*2,32,20,1)))}
});
const swag=(x0,x1,y,d,r,n)=>Array.from({length:n+1},(_,i)=>{const t=i/n;return mari(x0+(x1-x0)*t,y+4*t*(1-t)*d,r,i%2)}).join('');
Object.assign(HERO,{
 leo(W){const X=W/2+20;let s=`<path d="M${-X}-56H${X}V4H${-X}Z" fill="var(--s1)"/><path d="M${-X}-62H${X}V-54H${-X}Z" fill="#fff" opacity=".6"/>`;
  // Garlands on the wall
  const n=Math.ceil(W/2/260)+1;for(let i=-n;i<n;i++)s+=swag(i*260,i*260+260,-444,58,13,15);for(let i=-n;i<=n;i++)s+=[0,1,2,3].map(q=>mari(i*260,-432+q*20,q==3?16:12,q==3?2:q%2)).join('');
  // Bamboo plant
  const bamboo=x=>{let t=ln_('#7a4a26',9,`M${x-10}-70C${x-14}-160 ${x-6}-230 ${x-24}-320M${x+10}-70C${x+14}-150 ${x+6}-240 ${x+28}-300`);for(let i=0;i<64;i++){const y=-128-i*3.3,m=i%2?1:-1,a=m*(28+mod(i*41,74)),q=x+m*(4+mod(i*7,22));t+=q_(['#2c6b41','#3c8f55','#24573a'][i%3],pet(q,y,a,0,58+mod(i*17,34),8))}return t+q_('#c2602a',`M${x-46}-96H${x+46}L${x+36}-8H${x-36}Z`)+q_('#9c471a',`M${x-52}-104H${x+52}V-84H${x-52}Z`)};
  // Window with a curtain, table with flower cloth, gifts
  const win=x=>q_('#8a4a20',R(x-86,-350,172,210))+q_('#8fd0e6',R(x-74,-338,148,186))+q_('#ffe9a8',E(x+30,-290,20))+ln_('#8a4a20',8,`M${x}-340V-150M${x-76}-245H${x+76}`)+q_('#e8622a',`M${x-104}-364H${x-30}C${x-36}-290 ${x-66}-250 ${x-100}-236C${x-88}-200 ${x-92}-160 ${x-96}-128H${x-116}Z`)+q_('#e8622a',`M${x+104}-364H${x+30}C${x+36}-290 ${x+66}-250 ${x+100}-236C${x+88}-200 ${x+92}-160 ${x+96}-128H${x+116}Z`)+q_('#6b3513',R(x-124,-374,248,12));
  const table=x=>q_('#f7f4ec',`M${x-104}-128C${x-60}-140 ${x+60}-140 ${x+104}-128L${x+122}-22C${x+96}-10 ${x+84}-26 ${x+60}-14C${x+34}-6 ${x+20}-22 ${x}-12C${x-20}-4 ${x-36}-22 ${x-60}-14C${x-84}-6 ${x-98}-24 ${x-122}-20Z`)+[[-70,-92],[0,-78],[66,-96],[-38,-44],[40,-44],[96,-50],[-96,-44]].map(([a,b],i)=>q_('#3559a8',ring(6,t=>pet(x+a,b,t+i*9,2,20,6)))+ov('#f7f4ec',x+a,b,4)).join('')+ov('#c98410',x,-136,62,13)+ov('#f7bd2f',x,-140,62,12)+[[-34,-150],[-12,-152],[12,-152],[34,-150],[-22,-166],[0,-169],[22,-166],[0,-184]].map(([a,b],i)=>ov(i%2?'#fff0da':'#f5913a',x+a,b,12.5)).join('');
  const gift=(x,y,w,h,a,b)=>q_(a,R(x-w/2,y-h,w,h))+q_(b,R(x-w*.09,y-h,w*.18,h)+R(x-w/2-4,y-h,w+8,h*.2))+q_(b,pet(x,y-h,-58,0,34,11)+pet(x,y-h,58,0,34,11));
  for(let x=368,i=0;x<X+120;x+=250,i++){for(const m of[-1,1]){const k=(i+(m>0?1:0))%2;s+=k?table(m*x):i%4<2?bamboo(m*x):win(m*x)}}
  s+=gift(-476,-8,84,58,'#b0222f','#ffc23d')+gift(-470,-66,56,38,'#2f7d5b','#fff0da');
  // Cabinet with its arched doors
  const C1='#a8622c',C2='#8a4a20',C3='#6b3513';
  s+=q_(C2,R(-230,-132,460,128))+both(m=>{const D=(x)=>q_(C1,R(m*x-52,-116,104,106))+q_('#dcefe2',`M${m*x-40}-18V-74C${m*x-40}-112 ${m*x+40}-112 ${m*x+40}-74V-18Z`)+ln_(C1,9,`M${m*x-22}-18V-66C${m*x-22}-94 ${m*x+22}-94 ${m*x+22}-66V-18M${m*x-40}-46H${m*x-22}M${m*x+22}-46H${m*x+40}M${m*x}-104V-88`);return D(58)+D(168)+ov('#f7bd2f',m*8,-62,4)})+q_(C3,R(-244,-136,488,8))+q_(C1,R(-250,-150,500,16))+q_('#c47c40',R(-250,-150,500,4));
  // Little tree in a pot
  s+=at_(172,-150,.8,ln_('#4a2a18',9,'M0-40C-14-66 16-84 4-124M4-84C20-92 30-92 40-96M0-70C-14-80-26-80-34-84')+[[2,-138,42,22],[46,-104,34,18],[-40,-92,32,17]].map(([x,y,w,h])=>q_('#2f7d3f',E(x,y,w,h))+q_('#4fa850',ring(9,a=>{const t=a*Math.PI/180;return pet(x+Math.cos(t)*w*.5,y+Math.sin(t)*h*.4,a+90,0,24,6)}))).join('')+q_('#2a1c1a','M-32-42H32L25 0H-25Z')+ln_('#4a3835',2,'M-18-36L-15-4M-6-36V-4M6-36V-4M18-36L15-4'));
  return s+at_(-40,-150,1,leoLoaf())}
});
// The cat's paw print, for the strip over each event
const PRINT=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><path d="M0-3C5-3 6 1 8 4C10 9 5 10 0 8C-5 10-10 9-8 4C-6 1-5-3 0-3Z"/><ellipse cx="-9" cy="-4" rx="2.800" ry="3.800"/><ellipse cx="-3.500" cy="-9" rx="2.800" ry="3.800"/><ellipse cx="3.500" cy="-9" rx="2.800" ry="3.800"/><ellipse cx="9" cy="-4" rx="2.800" ry="3.800"/></g>`;
const dots=(p,cs,w)=>[w,24,`<rect width="${w}" height="24" fill="${p.k}"/>`+cs.map((c,i)=>{const x=(i+.5)*w/cs.length;return `<circle cx="${x}" cy="12" r="8" fill="${c}" opacity=".28"/><circle cx="${x}" cy="12" r="4" fill="${c}"/>`}).join('')];
Object.assign(EDGE,{
 leo:p=>[72,24,`<rect width="72" height="24" fill="${p.s2}"/>${PRINT(18,13,.8,'#fff3dc')}${PRINT(54,13,.8,p.c)}`],
 tower:p=>dots(p,['#9db8ff','#7dffc4','#ffd56b'],84)
});

// ----- Wedding lights. Bulbs are collected by color and by turn, so only a few shapes are animated -----
const Bulbs=(turns=6)=>{const o={};return{add(c,t,x,y,r=2.6){(o[c+'|'+mod(t,turns)+'|'+r]??=[]).push(`M${n1(x)} ${n1(y)}h.1`)},
 draw:kind=>Object.entries(o).map(([k,d])=>{const[c,t,r]=k.split('|');d=d.join('');return `<g class="${kind}" style="--t:${n1(t/turns)}" fill="none" stroke-linecap="round" stroke="${c}"><path d="${d}" stroke-width="${n1(r*5.2)}" opacity=".2"/><path d="${d}" stroke-width="${n1(r*2)}"/></g>`}).join('')}};
const BLU='#b9c8ff',GRN='#66ffba',GLD='#ffd98a';
Object.assign(HERO,{
 // The building in the photo: a corner seen from the street, blue and white on one side, green and gold on the other
 tower(W){const X=W/2+30,B=Bulbs(8);let s='';
  for(let i=0;i<40;i++)s+=ov('#fff',(mod(i*379,997)/997-.5)*W,-470+mod(i*211,331)/331*200,i%4?1:1.6,i%4?1:1.6,'opacity=".6"');
  // Neighbours
  const nb=(x,w,h,i)=>{let t=F(R(x-w/2,-h,w,h),i%2?'s1':'s2'),a='',b='';for(let y=-h+22,j=0;y<-50;y+=34,j++)for(let q=0;q<4;q++){const r=R(x-w/2+14+q*(w-20)/4,y,(w-20)/4-10,17);if(mod(q*7+j*5+i*3,9)<2)b+=r;else a+=r}t+=F(a,'s3','opacity=".45"')+F(b,'c','opacity=".75"');
   for(const e of[-1,1])for(let y=-h+6,j=0;y<-34;y+=11,j++)B.add(i%3==0?GLD:i%3==1?BLU:GRN,(-j>>1)+i,x+e*(w/2-6),y,2.1);return t};
  for(let x=282,i=0;x<X+90;x+=138,i++)s+=nb(-x,120,[250,330,210,290,240,320][i%6],i)+nb(x,120,[300,220,320,250,280,230][i%6],i+1);
  // Corner of the building, drawn in perspective
  const H=412,P=(m,u,v)=>{const z=1+.95*u;return[m*400*u/z,-34-v/z]},Q=(m,u0,u1,v0,v1)=>`M${[[u0,v0],[u1,v0],[u1,v1],[u0,v1]].map(q=>P(m,...q).map(n1).join(' ')).join('L')}Z`;
  s+=`<linearGradient id="tl"><stop stop-color="#2743b8"/><stop offset=".3" stop-color="#3653cf"/><stop offset=".72" stop-color="#8d9be6"/><stop offset="1" stop-color="#17805f"/></linearGradient><linearGradient id="tr"><stop stop-color="#0f8f66"/><stop offset=".5" stop-color="#1c5f5b"/><stop offset="1" stop-color="#8a6f3c"/></linearGradient><linearGradient id="td" x2="0" y2="1"><stop stop-color="#0b1230" stop-opacity="0"/><stop offset="1" stop-color="#0b1230" stop-opacity=".5"/></linearGradient>`;
  s+=q_('url(#tl)',Q(-1,0,1,0,H))+q_('url(#tr)',Q(1,0,1,0,H));
  let win='',lit='',slab='',rail='';const fl=8,fh=H/fl;
  for(let f=0;f<fl;f++){const v=f*fh;slab+=Q(-1,0,1,v+fh-5,v+fh)+Q(1,0,1,v+fh-7,v+fh);
   for(const[u0,u1]of[[.1,.24],[.36,.5],[.64,.8]]){const d=Q(-1,u0,u1,v+13,v+40);mod(f*5+u0*50,7)<2?lit+=d:win+=d}
   for(const[u0,u1]of[[.08,.44],[.56,.94]]){const d=Q(1,u0,u1,v+7,v+43);mod(f*3+u0*30,7)<2.5?lit+=d:win+=d;for(let r=0;r<4;r++){const a=P(1,u0-.02,v+8+r*5),b=P(1,u1+.02,v+8+r*5);rail+=`M${n1(a[0])} ${n1(a[1])}L${n1(b[0])} ${n1(b[1])}`}}}
  s+=q_('#0c1538',win)+q_('#ffcf7a',lit)+q_('#dfe6ff',slab,'opacity=".32"')+ln_('#cfe9dd',1.6,rail,'opacity=".7"');
  const z0=P(0,0,H)[1];s+=q_('url(#td)',Q(-1,0,1,0,H)+Q(1,0,1,0,H))+ln_('#bfffe4',2.5,`M0-34V${z0}`,'opacity=".5"');
  // Hanging strings of light
  const string=(m,u,c,n,len=1)=>{for(let i=0;i<n*len;i++){const[x,y]=P(m,u,H-3-i*(H-8)/n);B.add(c,(-i>>1)+Math.round(u*9),x+Math.sin(i*1.7)*1.3,y,u<.3?3.2:u<.7?2.6:2.1)}};
  [.97,.9,.58,.53,.31,.27].forEach((u,i)=>string(-1,u,BLU,34,i%2?.86:1));[.05,.015].forEach((u,i)=>string(-1,u,GRN,36,i?1:.8));
  [.03,.06,.24,.48].forEach((u,i)=>string(1,u,GRN,36,[1,.9,.7,.86][i]));[.52,.66,.78,.88,.97].forEach((u,i)=>string(1,u,GLD,32,i%2?.8:1));
  // The walls glow in step with the strings: blue, then green, then gold
  s+=[['#7f9bff',Q(-1,.2,1,0,H),0],['#3dffb0',Q(-1,0,.2,0,H)+Q(1,0,.42,0,H),.33],['#ffcf6a',Q(1,.42,1,0,H),.66]].map(([c,d,t])=>`<path class="wash" style="--t:${t}" fill="${c}" d="${d}"/>`).join('');
  // Lit entrance, street, wires and leaves
  s+=B.draw('glow');
  s+=q_('#070b20',`M${-X}-40H${X}V6H${-X}Z`)+q_('#1b8a66',E(70,-18,170,14),'opacity=".28"')+q_('#4a63d8',E(-90,-18,170,14),'opacity=".28"');
  s+=ln_('#04061a',2.4,`M${-X}-352C-300-300-60-214 ${X}-268M${-X}-338C-300-280-60-190 ${X}-254M${-X}-300C-240-260-40-160 ${X}-228`,'opacity=".85"');
  let lv=ln_('#0a1f1a',5,`M${X}-40C300-50 200-84 96-70M${X}-96C330-100 250-132 160-118`);for(let i=0;i<34;i++){const t=i/34,x=104+t*(Math.min(X,520)-104),y=-70+Math.sin(t*7)*12-(i%2?0:t*38);lv+=q_(i%4==0?'#14614a':'#0c3a30',pet(x,y,mod(i*83,240)-120,0,24,9))}
  return s+lv+both(m=>m>0?'':`<g transform="translate(-122 -8) scale(-1 1)">${rick(0,.72)}</g>`)}
});
// Frames for the event drawings, each with its own lights
const inLight=(L,s,y)=>`<g transform="translate(0 ${y}) scale(${s})">${typeof L=='string'?'':paint(L,7)}</g>`;
Object.assign(DRAW,{
 tower:L=>{const B=Bulbs(8),o=R(-150,-172,300,332);for(const[x,c,n]of[[-176,BLU,24],[-161,BLU,20],[161,GRN,24],[176,GLD,20]])for(let i=0;i<n;i++)B.add(c,(-i>>1)+(x>0?3:0),x+Math.sin(i*1.7)*1.5,-178+i*15,4);
  const A=Bulbs(8);for(let i=0;i<20;i++)A.add([BLU,GRN,GLD][i%3],i,-143+i*15,-164+4*(i/19)*(1-i/19)*24,3.4);return F(R(-188,-188,376,376),'k')+F(o,'p')+A.draw('glow')+`<clipPath id="ltc"><path d="${o}"/></clipPath><g clip-path="url(#ltc)">${typeof L=='string'?L:inLight(L,.78,8)}</g>`+B.draw('glow')+F(R(-188,160,376,10)+R(-188,180,376,8),'s3')}
});
Object.assign(FIT,{leo:{s:[1.1,1.22],y:[24,22]},tower:{s:[1.12,1.3],y:[18,8],w:3}});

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
  e.style.backgroundColor=pal.e[q][0];e.style.color=pal.e[q][1];v.setAttribute('viewBox','-190 -190 380 380');v.setAttribute('aria-label',(look.alt||ALT)[q]||alt);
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
