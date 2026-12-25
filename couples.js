// Bride and groom drawings for the wedding site. Every scene is an SVG string for viewBox "0 0 400 340".
// Colors come in through c, so the same couple can be recolored for any look.
const COUPLES=(()=>{
const p=(f,d,x='')=>`<path fill="${f}" d="${d}"${x?' '+x:''}/>`;
const l=(s,w,d,x='')=>`<path fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"${x?' '+x:''}/>`;
const o=(f,x,y,r,q=r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${q}" fill="${f}"/>`;
const g=(x,y,s,b,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${b}</g>`;
const ring=(n,f)=>Array.from({length:n},(_,i)=>f(i*360/n,i)).join('');
const bloom=(x,y,r,a,b,d)=>`<g transform="translate(${x} ${y}) scale(${r/20})">${ring(9,t=>`<circle cy="-13" r="7" fill="${a}" transform="rotate(${t})"/>`)}<circle r="13" fill="${a}"/>${ring(7,t=>`<circle cy="-7" r="5" fill="${b}" transform="rotate(${t+20})"/>`)}<circle r="5" fill="${d}"/></g>`;
const BASE={skin:'#e9b186',skin2:'#d99a6c',hair:'#2a1518',gold:'#f7bd2f',gold2:'#c98410',lip:'#b3243c',white:'#fff8ec',cream:'#f3dfbb',cream2:'#dcc093'};
// a = petals on a strand of flowers along points
const flowers=(pts,r,c)=>pts.map(([x,y],i)=>i%3==0?bloom(x,y,r,c.f1,c.f1b,c.gold):i%3==1?bloom(x,y,r,c.f2,c.f2b,c.gold):bloom(x,y,r,c.f3,c.f3b,c.gold)).join('');
const curve=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));

// Head at 0,0. look: 1 looks right, -1 left, 0 straight
const face=(c,look=0)=>{const d=look*3;return o(c.skin,0,0,23,27)+p(c.skin2,'M-9 25C-3 28 3 28 9 25L9 30L-9 30Z','opacity=".5"')
 +l(c.hair,1.8,`M${-15+d} -8C${-12+d} -11 ${-8+d} -11 ${-5+d} -9M${15+d} -8C${12+d} -11 ${8+d} -11 ${5+d} -9`)
 +l(c.hair,2.2,`M${-15+d} 0C${-12+d} 4 ${-7+d} 4 ${-4+d} 0M${15+d} 0C${12+d} 4 ${7+d} 4 ${4+d} 0M${-15+d} 0l-2.500 1.500M${15+d} 0l2.500 1.500`)
 +l(c.skin2,1.8,`M${d*1.3} 3C${d*1.6+1} 7 ${d*1.6+1} 9 ${d*1.3-1} 9`)
 +`<g fill="#e2574c" opacity=".28"><circle cx="${-14+d}" cy="9" r="5"/><circle cx="${14+d}" cy="9" r="5"/></g>`};
const smile=(c,look,col,w=2.4)=>l(col,w,`M${-6+look*3} 14C${-3+look*3} 18 ${3+look*3} 18 ${6+look*3} 14`);

const brideHead=(c,look=0)=>p(c.hair,'M-26 2C-32-36 32-36 26 2C27 14 22 20 20 22L-20 22C-22 20-27 14-26 2Z')+face(c,look)
 +p(c.hair,'M0-28C-20-28-26-12-24 2C-19-10-10-18 0-21C10-18 19-10 24 2C26-12 20-28 0-28Z')
 +l(c.gold,2.4,'M0-29L0-15')+o(c.gold,0,-12,4.2)+o(c.lip,0,-12,1.700)+l(c.gold,2,'M-1-20C-12-18-20-10-23 0M1-20C12-18 20-10 23 0')
 +o(c.gold,-23,13,3)+o(c.gold,23,13,3)+p(c.gold,'M-28 16L-18 16L-20 25C-22 28-24 28-26 25Z')+p(c.gold,'M28 16L18 16L20 25C22 28 24 28 26 25Z')
 +smile(c,look,c.lip,3)+o(c.gold,look*3-4,9,1.600);
// Veil behind and over the hair; b = border color
const veilBack=(c,len,w)=>p(c.veil,`M0-40C-34-40-37-12-36 8C-36 40-${w} ${len*.5} -${w} ${len}L${w} ${len}C${w} ${len*.5} 36 40 36 8C37-12 34-40 0-40Z`);
const veilEdge=c=>p(c.veil,'M0-41C-36-41-38-10-36 14C-32 2-30-28 0-31C30-28 32 2 36 14C38-10 36-41 0-41Z')+l(c.gold,2.600,'M-35 14C-31 0-28-28 0-31C28-28 31 0 35 14');
const jewels=c=>l(c.gold,3.500,'M-13-3C-9 9 9 9 13-3')+l(c.gold,2.400,'M-19-2C-14 26 14 26 19-2')+[-12,-6,0,6,12].map(x=>o(c.gold,x,20-Math.abs(x)*.45,2.600)).join('')+o(c.lip,0,24,3);
const hand=(c,x,y,r=6.500)=>o(c.skin,x,y,r);
const arm=(col,w,d)=>l(col,w,d);
const bangle=(c,x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a})">${[-4,0,4].map((q,i)=>`<path d="M${q}-6.500V6.500" stroke="${i%2?c.lip:c.gold}" stroke-width="3" stroke-linecap="round"/>`).join('')}</g>`;

const groomHead=(c,look=0)=>o(c.skin,-23,3,4,6)+o(c.skin,23,3,4,6)+face(c,look)+p(c.hair,'M-23 3L-22-14L-19-12L-20 4ZM23 3L22-14L19-12L20 4Z')+smile(c,look,'#8c3a30');
// Pagri with a plume
const pagri=(c,plume=1)=>p(c.turban,'M-26-9C-38-34-14-49 4-46C30-44 36-24 26-9C12-17-12-17-26-9Z')+p(c.turban2,'M26-9C36-24 30-44 4-46C18-38 20-24 14-14C19-13 23-11 26-9Z')
 +l(c.gold,2.200,'M-29-20C-14-34 8-38 27-33M-31-28C-18-40-4-44 10-44M-25-12C-8-24 14-27 31-22')+(plume?p(c.white,'M-1-30C-12-46-7-62 3-70C8-58 8-44 3-30Z')+l(c.gold,1.600,'M1-32C-1-44 0-56 3-66'):'')+o(c.gold,1,-29,5.500)+o(c.lip,1,-29,2.600);
const suitHair=c=>p(c.hair,'M-24 2C-31-20-22-38-2-37C10-42 31-32 24 2C22-6 20-12 16-17C6-12-8-13-15-18C-20-12-22-6-24 2Z')+l('#ffffff',1.500,'M-12-29C-3-34 8-33 15-27','opacity=".18"');

// Garland around the neck, from -15,0 down to depth
const mala=(c,d,w=17)=>curve(12,t=>{const q=Math.PI*t;return[-w*Math.cos(q)*(1+.25*Math.sin(q)),d*Math.sin(q)-2]}).map(([x,y],i)=>bloom(x,y,5.600,i%2?c.f1:c.f2,i%2?c.f1b:c.f2b,c.gold)).join('');
const pleats=(col,x0,x1,y0,X0,X1,Y1,n,w=1.800,op=.5)=>l(col,w,Array.from({length:n},(_,i)=>{const t=(i+1)/(n+1);return`M${(x0+(x1-x0)*t).toFixed(1)} ${y0}L${(X0+(X1-X0)*t).toFixed(1)} ${Y1}`}).join(''),`opacity="${op}"`);
const buti=(col,a)=>a.map(([x,y,s=1])=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${col}"><circle r="1.700"/>${ring(4,t=>`<ellipse cy="-4" rx="1.500" ry="2.500" transform="rotate(${t})"/>`)}</g>`).join('');

// ---- Whole figures. Feet at y=0, neck near y=-196, head centre at y=-226.
const bodyNeck=c=>p(c.skin2,'M-9-206L9-206L10-190L-10-190Z')+p(c.skin,'M-10-198C-4-192 4-192 10-198L20-188C10-176-10-176-20-188Z');
const HEAD=-228;
// Bride in a sari. hold: where her hands meet
const sariStand=(c,look,front='')=>g(0,HEAD,1,veilBack(c,196,60))
 +p(c.sari,'M-30-134C-42-90-54-40-60-3C-30 5 30 5 60-3C54-40 42-90 30-134Z')+p(c.sari2,'M12-134C22-90 30-40 34 1C46 0 55-1 60-3C54-40 42-90 30-134Z')
 +buti(c.gold,[[-34,-70],[-24,-100],[-40,-36],[-22,-50],[38,-60],[44,-32],[28,-96]])+pleats(c.gold,-10,14,-128,-20,24,-18,5,1.600,.75)
 +p(c.gold,'M-57-19C-28-11 28-11 57-19L60-3C30 5-30 5-60-3Z')+l(c.sari,2,'M-55-11C-28-4 28-4 55-11')+l(c.gold2,1.500,'M-56-17C-28-9 28-9 56-17')
 +bodyNeck(c)+p(c.sari2,'M-34-186C-26-192-19-190-15-184C-8-172 8-172 15-184C19-190 26-192 34-186L31-132L-31-132Z')
 +p(c.sari,'M-31-134L-31-156C-10-160 12-172 24-190L37-184C36-160 10-134-31-126Z')+l(c.gold,4,'M-31-155C-10-159 11-171 23-189')+buti(c.gold,[[-14,-144],[4,-151],[20,-164]])
 +g(0,-190,1,jewels(c))+front+g(0,HEAD,1,brideHead(c,look)+veilEdge(c));
const foldArms=(c,sl)=>arm(sl,15,'M-32-178C-42-160-44-146-36-136')+arm(sl,15,'M32-178C42-160 44-146 36-136')+arm(c.skin,10,'M-35-134L-7-124')+arm(c.skin,10,'M35-134L7-124')+bangle(c,-22,-130,20)+bangle(c,22,-130,-20)+hand(c,-4,-123)+hand(c,5,-122)+p(c.lip,'M-8-119A2 2 0 0 0-4-117L-3-120ZM9-118A2 2 0 0 1 5-116L4-119Z');
const bouquet=(c,x,y)=>p('#3f8a4c',`M${x-20} ${y-4}L${x-30} ${y-18}L${x-10} ${y-12}ZM${x+20} ${y-4}L${x+30} ${y-18}L${x+10} ${y-12}ZM${x-4} ${y}L${x-9} ${y+20}L${x+9} ${y+20}L${x+4} ${y}Z`)+bloom(x-12,y-6,9,c.f1,c.f1b,c.gold)+bloom(x+12,y-6,9,c.f2,c.f2b,c.gold)+bloom(x,y-14,9,c.f3,c.f3b,c.gold)+bloom(x,y,10,c.f1,c.f1b,c.gold);
// Groom in a sherwani
const sherwani=(c,look,front='')=>[-1,1].map(m=>`<g transform="scale(${m} 1)">${p(c.white,'M4-70L25-70L19-8L7-8Z')}${p(c.turban,'M3-9L21-9C24-4 34-6 34 1L3 1Z')}${l(c.gold,1.500,'M6-4L24-3')}</g>`).join('')
 +p(c.skin2,'M-9-206L9-206L9-188L-9-188Z')+p(c.coat,'M-39-184C-28-194-14-196-9-196L9-196C14-196 28-194 39-184C38-140 44-96 48-54C20-46-20-46-48-54C-44-96-38-140-39-184Z')+p(c.coat2,'M10-196C14-196 28-194 39-184C38-140 44-96 48-54C38-51 26-49 16-48C20-100 18-150 10-196Z')
 +p(c.gold,'M-11-198L11-198L10-186L-10-186Z')+l(c.gold,5,'M0-186L0-51')+buti(c.gold,[[-20,-150],[-24,-110],[-28,-74],[20,-150],[24,-110],[28,-74],[-14,-92],[14,-92]].map(a=>[...a,.9]))+[-174,-160,-146,-132,-118].map(y=>o(c.lip,0,y,2.300)).join('')
 +l(c.gold,4,'M-46-59C-20-51 20-51 46-59')
 +p(c.turban,'M-39-184C-34-190-26-193-20-194C-14-140-18-90-22-38L-46-40C-42-90-36-140-39-184Z')+l(c.gold,3,'M-44-50L-24-48M-44-56L-23-54')+l(c.gold,1.600,'M-22-192C-17-140-20-90-24-42')
 +front+g(0,HEAD,1,groomHead(c,look)+pagri(c));
const sleeves=(c,L,Rr)=>[L,Rr].map(([d,hx,hy],i)=>arm(i?c.coat2:c.coat,17,d)+hand(c,hx,hy)).join('');
// Groom in a suit
const suit=(c,look,front='')=>[-1,1].map(m=>`<g transform="scale(${m} 1)">${p(m<0?c.suit:c.suit2,'M0-112L36-112C36-70 30-30 28-6L7-6C7-40 4-70 0-92Z')}${p('#20120f','M6-8L29-8C33-3 38-3 38 2L6 2Z')}</g>`).join('')
 +p(c.skin2,'M-9-206L9-206L9-188L-9-188Z')+p(c.white,'M-18-194L18-194L12-120L-12-120Z')+p(c.tie,'M-5-184L5-184L3-176L8-136L0-126L-8-136L-3-176Z')+p(c.tie2,'M-5-184L5-184L3-176L-3-176Z')
 +p(c.suit,'M-10-196C-24-193-34-190-40-183C-40-150-38-120-40-92C-26-87-12-88-2-92L-4-128Z')+p(c.suit2,'M10-196C24-193 34-190 40-183C40-150 38-120 40-92C26-87 12-88-2-92L-2-128Z')
 +p(c.lapel,'M-10-197L-24-190L-22-172L-28-168L-3-128Z')+p(c.lapel,'M10-197L24-190L22-172L28-168L-1-128Z')+p(c.white,'M-10-199L0-187L-9-180L-15-194ZM10-199L0-187L9-180L15-194Z')+o(c.gold,-1,-118,2.500)+o(c.gold,-1,-106,2.500)
 +p(c.f1,'M15-158L30-161L29-152L16-150Z')+bloom(-25,-163,6,c.f1,c.f1b,c.gold)+front+g(0,HEAD,1,groomHead(c,look)+suitHair(c));
// Bride in a lehenga, w = half width of the skirt
const lehengaSkirt=(c,w=88)=>p(c.leh,`M-27-134C-44-104-${w-8}-44-${w}-4C-${w*.5} 7 ${w*.5} 7 ${w}-4C${w-8}-44 44-104 27-134Z`)+p(c.leh2,`M8-134C20-90 ${w*.42}-40 ${w*.5} 3C${w*.7} 1 ${w*.88}-1 ${w}-4C${w-8}-44 44-104 27-134Z`)
 +pleats(c.gold,-27,27,-130,-w+4,w-4,-24,7,1.600,.6)+buti(c.gold,[-.62,-.36,-.12,.12,.36,.62].map((t,i)=>[t*w,-42+(i%2)*8,1.200]).concat([-.42,-.14,.14,.42].map(t=>[t*w*.75,-74,1])))
 +p(c.gold,`M${-w+3}-22C-${w*.5}-12 ${w*.5}-12 ${w-3}-22L${w}-4C${w*.5} 7-${w*.5} 7-${w}-4Z`)+l(c.leh,2.600,`M${-w+3}-13C-${w*.5}-3 ${w*.5}-3 ${w-3}-13`,'stroke-dasharray="1 7"')+l(c.gold2,1.500,`M${-w+3}-21C-${w*.5}-11 ${w*.5}-11 ${w-3}-21`);
const lehenga=(c,look,front='',w)=>g(0,HEAD,1,veilBack(c,176,50))+lehengaSkirt(c,w)+bodyNeck(c)
 +p(c.leh,'M-34-186C-26-192-19-190-15-184C-8-172 8-172 15-184C19-190 26-192 34-186L29-128C10-122-10-122-29-128Z')+p(c.leh2,'M15-184C19-190 26-192 34-186L29-128C22-126 16-125 10-124C16-144 17-164 15-184Z')+l(c.gold,3.500,'M-28-131C-10-125 10-125 28-131')+buti(c.gold,[[-18,-160],[18,-160],[0,-150],[-12,-142],[12,-142]].map(a=>[...a,.9]))
 +g(0,-190,1,jewels(c))+front+g(0,HEAD,1,brideHead(c,look)+veilEdge(c));

// ---- Seated figures: same upper bodies, moved down, with a lap
const upper=(id,body,y)=>`<clipPath id="${id}"><path d="M-90-330H90V-116H-90Z"/></clipPath><g transform="translate(0 ${y})"><g clip-path="url(#${id})">${body}</g></g>`;
const sofa=(c,w)=>p(c.sofa2,`M${200-w} 300C${200-w-6} 220 ${200-w+14} 176 ${200-w+40} 170C${200-w*.5} 150 ${200+w*.5} 150 ${200+w-40} 170C${200+w-14} 176 ${200+w+6} 220 ${200+w} 300Z`)+l(c.gold,5,`M${200-w} 296C${200-w-6} 220 ${200-w+14} 176 ${200-w+40} 170C${200-w*.5} 150 ${200+w*.5} 150 ${200+w-40} 170C${200+w-14} 176 ${200+w+6} 220 ${200+w} 296`)
 +p(c.sofa,`M${200-w+6} 262H${200+w-6}V304H${200-w+6}Z`)+p(c.gold,`M${200-w} 300H${200+w}V310H${200-w}ZM${200-w+10} 310h14l-3 16h-8ZM${200+w-24} 310h14l-3 16h-8Z`);
const arms=(c,w)=>[-1,1].map(m=>`<g transform="translate(200 0) scale(${m} 1)">${p(c.sofa,`M${w-20} 236C${w-20} 220 ${w+14} 220 ${w+12} 238L${w+6} 306H${w-18}Z`)}${l(c.gold,4,`M${w-19} 304L${w-20} 238C${w-20} 220 ${w+14} 220 ${w+12} 238L${w+6} 304`)}</g>`).join('');
const lapSkirt=(col,col2,c,w)=>p(col,`M-32 214C-${w} 218-${w+4} 250-${w} 318C-30 328 30 328 ${w} 318C${w+4} 250 ${w} 218 32 214Z`)+p(col2,`M14 214C34 240 40 280 36 324C46 323 58 321 ${w} 318C${w+4} 250 ${w} 218 32 214Z`)+pleats(c.gold,-18,18,232,-32,32,300,5,1.600,.65)+buti(c.gold,[[-44,262],[44,262],[-46,288],[46,288],[-32,244],[32,244]])+p(c.gold,`M${-w-1} 302C-30 312 30 312 ${w+1} 302L${w} 318C30 328-30 328-${w} 318Z`)+l(col,2,`M${-w+1} 310C-30 320 30 320 ${w-1} 310`);
const lapSherwani=c=>[-1,1].map(m=>`<g transform="scale(${m} 1)">${p(c.white,'M8 270L36 270L32 316L13 316Z')}${p(c.turban,'M10 314L34 314C40 318 48 318 48 324L10 324Z')}</g>`).join('')+p(c.coat,'M-34 208C-54 214-56 240-52 288C-30 296 30 296 52 288C56 240 54 214 34 208Z')+p(c.coat2,'M10 208C22 236 24 266 20 293C32 292 44 291 52 288C56 240 54 214 34 208Z')+l(c.gold,5,'M0 206L0 292')+l(c.gold,4,'M-50 283C-28 290 28 290 50 283')+buti(c.gold,[[-24,240],[24,240],[-30,264],[30,264]]);
const lapSuit=c=>[-1,1].map(m=>`<g transform="scale(${m} 1)">${p(m<0?c.suit:c.suit2,'M0 214L30 212C50 214 52 232 48 250L40 318L14 318L12 262L0 256Z')}${p('#20120f','M12 316L41 316C46 319 52 319 52 325L12 325Z')}</g>`).join('')+l(c.lapel,2,'M0 222L0 256');

// ---- Settings
const arch=(c,inner)=>c.bare?inner:p(c.arch,'M30 326V160C30 70 116 22 200 8C284 22 370 70 370 160V326Z')+p(c.back,'M58 326V164C58 92 132 52 200 38C268 52 342 92 342 164V326Z')+p(c.back2,'M200 38C268 52 342 92 342 164V326H306V168C306 104 256 64 200 38Z')+ring(1,()=>rays(c))+inner+p(c.floor,'M16 318H384V334H16Z')+flowers(archPts,13,c);
const rays=c=>l(c.rays,2,[72,104,136,168,200,232,264,296,328].map(x=>`M200 44L${x} 318`).join(''),'opacity=".4"');
const archPts=curve(26,t=>{if(t<.27)return[42,312-t/.27*150];if(t>.73)return[358,162+(t-.73)/.27*150];const q=Math.PI*(1-(t-.27)/.46);return[200+158*Math.cos(q),162-138*Math.sin(q)]});
const moon=(c,inner)=>c.bare?inner:`<circle cx="200" cy="168" r="160" fill="${c.arch}"/><circle cx="200" cy="168" r="142" fill="${c.back}"/><path d="M200 26A142 142 0 0 1 200 310A180 180 0 0 0 200 26Z" fill="${c.back2}"/>`
 +[[-108,54],[-72,34],[-36,74],[0,24],[36,74],[72,34],[108,54]].map(([x,y])=>l(c.gold,1.500,`M${200+x} ${168-Math.sqrt(142*142-x*x)}V${y+50}`)+o('#fff6d0',200+x,y+54,5.500)+`<circle cx="${200+x}" cy="${y+54}" r="12" fill="#fff6d0" opacity=".25"/>`).join('')
 +flowers(curve(8,t=>{const q=2.35+1.25*t;return[200+151*Math.cos(q),168+151*Math.sin(q)]}).concat(curve(9,t=>{const q=-1.45+1.3*t;return[200+151*Math.cos(q),168+151*Math.sin(q)]})),14,c)+inner+p(c.floor,'M16 318H384V334H16Z');
const petals=(c,n)=>Array.from({length:n},(_,i)=>{const x=60+(i*83)%284,y=52+(i*127)%180;return`<ellipse cx="${x}" cy="${y}" rx="5" ry="2.800" fill="${[c.f1,c.f2,c.f3b][i%3]}" transform="rotate(${i*47} ${x} ${y})"/>`}).join('');

const W={...BASE,sari:'#c8102e',sari2:'#960a24',veil:'#b00d28',coat:'#fff3dc',coat2:'#ecd6ae',turban:'#b8122f',turban2:'#8b0a22',arch:'#7d0a22',back:'#ffcf5c',back2:'#f7b63a',rays:'#fff1c0',floor:'#fff6e6',sofa:'#12705a',sofa2:'#0c5545',f1:'#f57a0a',f1b:'#ffa53a',f2:'#ffbf1f',f2b:'#fff0a8',f3:'#fff6e6',f3b:'#ffffff'};
const B={...BASE,leh:'#e0447c',leh2:'#b8295f',veil:'#f58aae',suit:'#1f3566',suit2:'#172850',lapel:'#101d3d',tie:'#e0447c',tie2:'#b8295f',arch:'#5b2a72',back:'#ffd9c7',back2:'#ffc4b0',floor:'#f3c6dc',sofa:'#fff3ea',sofa2:'#e9c9d8',f1:'#ff7fa6',f1b:'#ffc0d2',f2:'#fff3ea',f2b:'#ffffff',f3:'#f7a13d',f3b:'#ffd08a'};

const WINE={...B,leh:'#9b1742',leh2:'#6f0d2e',veil:'#e2708c',suit:'#22264a',suit2:'#171a36',lapel:'#0c0e20',tie:'#9b1742',tie2:'#6f0d2e'};
const scenes={
 // Wedding
 wedStand:(c=W)=>arch(c,g(251,318,.98,sherwani(c,-1,mala(c,62).replace(/^/,`<g transform="translate(0 -188)">`)+'</g>'+sleeves(c,['M-34-178C-46-150-46-132-40-116',-39,-108],['M34-178C48-150 48-132 44-112',44,-104])))+g(154,318,.98,sariStand(c,1,`<g transform="translate(0 -188)">${mala(c,50)}</g>`+foldArms(c,c.sari2)+bouquet(c,0,-122)))),
 wedSit:(c=W)=>arch(c,sofa(c,134)+g(258,0,1,lapSherwani(c)+upper('u1',sherwani(c,-1,`<g transform="translate(0 -188)">${mala(c,54)}</g>`),336)+sleeves(c,['M-34 158C-46 182-46 204-34 224',-26,230],['M34 158C46 182 46 204 34 224',26,230]))+g(144,0,1,g(0,108,1,veilBack(c,140,58))+lapSkirt(c.sari,c.sari2,c,62)+upper('u2',sariStand(c,1,`<g transform="translate(0 -188)">${mala(c,46)}</g>`),336)+g(0,346,1,foldArms(c,c.sari2)))+arms(c,134)),
 wedMirror:(c=W)=>{const him=g(270,0,1,lapFloor(c.coat,c.coat2,c)+upper('u3',sherwani(c,0,`<g transform="translate(0 -188)">${mala(c,50)}</g>`).replace(/<g transform="translate\(0 -228\)[\s\S]*$/,''),344)),her=g(130,0,1,lapFloor(c.sari,c.sari2,c)+upper('u4',sariStand(c,0,'').replace(/<g transform="translate\(0 -228\) rotate\(0\) scale\(1\)"><path fill="[^"]*" d="M-26 2[\s\S]*$/,''),344));
  return arch(c,p(c.sari2,'M66 214C58 120 116 62 200 62C284 62 342 120 334 214L306 210C304 150 262 104 200 104C138 104 96 150 94 210Z')+him+her
  +g(268,118,1,groomHead(c,-1)+pagri(c,0),-13)+g(132,118,1,brideHead(c,1)+veilEdge(c),13)
  +p(c.sari,'M62 196C62 104 120 46 200 46C280 46 338 104 338 196C318 150 304 66 200 72C96 66 82 150 62 196Z')+l(c.gold,4,'M62 196C82 150 96 66 200 72C304 66 318 150 338 196')+Array.from({length:9},(_,i)=>{const t=(i+1)/10,x=62+276*t,y=196-4*t*(1-t)*132;return o(c.gold,x,y+4,3.400)}).join('')
  +arm(c.sari2,15,'M100 170C96 196 110 216 134 222')+arm(c.skin,10,'M136 222L166 232')+bangle(c,150,227,16)+arm(c.coat2,16,'M302 170C306 196 290 218 262 224')+arm(c.skin,10,'M252 226L234 232')
  +ring(16,a=>`<circle cx="200" cy="199" r="6" fill="${c.gold}" transform="rotate(${a} 200 240)"/>`)+`<circle cx="200" cy="240" r="41" fill="${c.gold2}"/><circle cx="200" cy="240" r="36" fill="#cdeaf0"/><clipPath id="mr"><circle cx="200" cy="240" r="36"/></clipPath><g clip-path="url(#mr)">${g(184,248,.56,veilBack(c,60,50)+brideHead(c,1)+veilEdge(c),6)+g(217,248,.56,p(c.coat,'M-40 60C-40 34-20 28 0 28C20 28 40 34 40 60Z')+groomHead(c,-1)+pagri(c,0),-6)}<path d="M172 270L214 200L226 200L184 276Z" fill="#fff" opacity=".28"/></g>`+hand(c,166,236,7)+hand(c,234,236,7))},
 wedPortrait:(c=W)=>portrait('pw',c,g(260,424,1.300,sherwani(c,-1,`<g transform="translate(0 -188)">${mala(c,62)}</g>`+sleeves(c,['M-34-178C-46-150-46-132-40-116',-39,-108],['M34-178C48-150 48-132 44-112',44,-104])))+g(148,428,1.300,sariStand(c,1,`<g transform="translate(0 -188)">${mala(c,50)}</g>`+foldArms(c,c.sari2)))),
 // Reception
 recStand:(c=B)=>moon(c,g(262,318,.98,suit(c,-1,sleevesSuit(c,['M-35-178C-46-156-46-140-34-128',-28,-126],['M35-178C46-150 46-132 43-110',43,-102])))+g(158,318,.98,lehenga(c,1,foldArms(c,c.leh2)+bouquet(c,0,-122),84))),
 recSit:(c=B)=>moon(c,sofa(c,134)+g(258,0,1,lapSuit(c)+upper('u5',suit(c,-1),336)+sleevesSuit(c,['M-35 158C-48 182-46 206-32 226',-26,230],['M35 158C48 182 46 206 32 226',26,230]))+g(144,0,1,g(0,108,1,veilBack(c,140,58))+lapSkirt(c.leh,c.leh2,c,66)+upper('u6',lehenga(c,1),336)+g(0,346,1,foldArms(c,c.leh2)))+arms(c,134)),
 recWalk:(c=B)=>moon(c,petals(c,26)+g(270,318,.98,suit(c,-1,sleevesSuit(c,['M-35-178C-50-158-58-142-62-130',-65,-124],['M35-178C52-196 60-214 62-232',63,-240])))+g(146,318,.98,lehenga(c,1,arm(c.leh2,15,'M32-178C42-166 48-156 52-148')+arm(c.skin,10,'M52-148L64-126')+bangle(c,59,-137,62)+hand(c,65,-123)+arm(c.leh2,15,'M-32-178C-46-160-52-146-52-134')+arm(c.skin,10,'M-52-134L-58-106')+bangle(c,-55,-120,102)+hand(c,-59,-102)+p(c.veil,'M-60-102C-84-86-96-50-104-22C-88-30-72-50-54-98Z')+l(c.gold,2.400,'M-60-102C-84-86-96-50-104-22'),92))),
 recPortrait:(c=B)=>portrait('pr',c,g(260,424,1.300,suit(c,-1,sleevesSuit(c,['M-35-178C-46-156-46-140-40-120',-39,-110],['M35-178C46-150 46-132 43-110',43,-102])))+g(148,428,1.300,lehenga(c,1,foldArms(c,c.leh2))))
};
function lapFloor(a,b,c){return p(a,'M-34 222C-70 228-86 262-84 300C-80 322 80 322 84 300C86 262 70 228 34 222Z')+p(b,'M14 222C40 250 46 290 34 317C64 315 82 310 84 300C86 262 70 228 34 222Z')+l(c.gold,2,'M-66 262C-40 290 30 296 74 286M-76 284C-40 306 20 308 60 306','opacity=".7"')+buti(c.gold,[[-44,252],[-20,262],[24,256],[50,266],[-58,276],[0,284]])}
function sleevesSuit(c,L,Rr){return[L,Rr].map(([d,x,y],i)=>arm(i?c.suit2:c.suit,17,d)+o(c.white,x+(i?0:-1),y-5,7,5)+hand(c,x,y+1)).join('')}
function portrait(id,c,b){return c.bare?b:`<clipPath id="${id}"><ellipse cx="200" cy="170" rx="158" ry="150"/></clipPath><ellipse cx="200" cy="170" rx="172" ry="164" fill="${c.arch}"/><g clip-path="url(#${id})"><rect width="400" height="340" fill="${c.back}"/><g transform="translate(0 0)">${l(c.rays||c.back2,3,ring(1,()=>Array.from({length:24},(_,i)=>`M200 150L${(200+300*Math.cos(i*Math.PI/12)).toFixed(0)} ${(150+300*Math.sin(i*Math.PI/12)).toFixed(0)}`).join('')),'opacity=".5"')}</g>${b}</g><ellipse cx="200" cy="170" rx="158" ry="150" fill="none" stroke="${c.gold}" stroke-width="5"/>`+flowers(curve(11,t=>{const q=.25+(Math.PI-.5)*t;return[200+165*Math.cos(q),170+157*Math.sin(q)]}),15,c)}
return {scenes,W,B,WINE};
})();
