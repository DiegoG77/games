// The robots of the Bot Lab, drawn by the page. Each one stands on the ground at (60,160) in a box of 120 by 170.
// This file belongs to Diegocade. make-diego.js puts it in place of Abicedario's flora.js, with the same keys, so the lab runs on the garden's code.
const Flora=(()=>{
const INK='#12161c',STEEL='#8c99a8',DARK='#3b4654';
const P=(d,c,o='')=>`<path d="${d}" fill="${c}" ${o}/>`,L=(d,c,w=4,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`,R=(x,y,w,h,r,c,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${o}/>`;
const dot=(x,y,r,c,o='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${o}/>`;
const part=(x,y,s)=>`<g transform="translate(${x} ${y})"><g class="pt">${s}</g></g>`;
// The happy face that the trivia friends share
const face=(x,y,k=1,c=INK,blush='#ff7f8f')=>`<g class="fc" transform="translate(${x} ${y}) scale(${k})"><g class="ey" fill="${c}"><ellipse cx="-6" cy="-1" rx="2.300" ry="2.900"/><ellipse cx="6" cy="-1" rx="2.300" ry="2.900"/><circle cx="-5.300" cy="-2.100" r=".9" fill="#fff"/><circle cx="6.700" cy="-2.100" r=".9" fill="#fff"/></g><path class="ez" d="M-8.500-1q2.500 2.800 5 0M3.500-1q2.500 2.800 5 0" fill="none" stroke="${c}" stroke-width="1.700" stroke-linecap="round"/><path d="M-3.500 3.500q3.500 4 7 0" fill="none" stroke="${c}" stroke-width="1.700" stroke-linecap="round"/></g>`;
// ---------- Parts. c: [main, light, glow, dark]
const LEGS={
 feet:c=>[-1,1].map(q=>R(q*14-5,-2,10,30,3,STEEL)+R(q*14-7,10,14,6,2,DARK)+P(`M${q*14-11} 40V32Q${q*14-11} 25 ${q*14} 25T${q*14+11} 32V40Z`,c[0])).join(''),
 wheel:c=>P('M-12-4H12L6 20H-6Z',STEEL)+dot(0,22,18,INK)+dot(0,22,10,c[0])+dot(0,22,4,'#fff')+[0,72,144,216,288].map(a=>`<path d="M0 10V6" stroke="${STEEL}" stroke-width="3" transform="rotate(${a} 0 22)"/>`).join(''),
 tread:c=>R(-12,-4,24,18,2,STEEL)+R(-34,12,68,28,14,INK)+R(-30,16,60,20,10,DARK)+[-20,-7,7,20].map(x=>dot(x,26,6.500,c[0])+dot(x,26,2.500,INK)).join(''),
 hover:c=>P('M-20-2H20L12 14H-12Z',DARK)+P('M-11 14H11L0 40Z',c[2],'opacity=".85" class="cfl"')+P('M-5 14H5L0 30Z','#fff')+`<ellipse cy="41" rx="24" ry="4" fill="${c[2]}" opacity=".3"/>`,
 spider:c=>[-1,1].map(q=>L(`M${q*8} 2L${q*30}-4L${q*38} 39M${q*6} 6L${q*20} 12L${q*20} 39`,STEEL,6)+dot(q*30,-4,5,c[0])+dot(q*20,12,4.500,c[0])).join(''),
 spring:c=>L('M-10 0L10 5-10 11 10 17-10 23 10 28',STEEL,5)+P('M-24 40Q-24 28 0 28T24 40Z',c[0])};
const BODY={
 box:c=>R(-26,-24,52,46,8,c[0])+R(-26,-24,52,12,8,c[1])+R(-15,-6,30,20,4,INK),
 round:c=>dot(0,-1,26,c[0])+P('M-24-10A26 26 0 0 1 24-10Q0-20-24-10Z',c[1])+dot(0,3,13,INK),
 vee:c=>P('M-32-24H32L18 22H-18Z',c[0])+P('M-32-24H32L29-13H-29Z',c[1])+P('M-14-6H14L9 12H-9Z',INK),
 barrel:c=>P('M-22-24H22Q32 0 22 22H-22Q-32 0-22-24Z',c[0])+L('M-26-12H26M-26 12H26',c[1],4)+R(-13,-7,26,14,3,INK),
 plate:c=>P('M-28-20L-14-26H14L28-20 24 10 0 24-24 10Z',c[0])+P('M0-26H14L28-20 24 10 0 24Z',c[3],'opacity=".35"')+P('M0-14L12-4 0 12-12-4Z',INK)};
// What glows on the chest
const CHEST={
 core:c=>dot(0,3,6.500,c[2])+dot(-1.500,1.500,2,'#fff'),bolt:c=>P('M3-7L-7 5H-1L-3 14 7 1H1Z',c[2]),bars:c=>R(-9,3,4,6,1,c[2])+R(-2,-1,4,10,1,c[2])+R(5,-4,4,13,1,c[2]),
 wave:c=>L('M-11 3H-5L-2-4 3 10 6 3H11',c[2],2.500),grid:c=>[-7,0,7].map(x=>[0,7].map(y=>dot(x,y,2.300,c[2])).join('')).join('')};
// Arms hang from (0,0). q is the side: -1 left, 1 right
const ARM={
 claw:(c,q)=>dot(0,0,7,c[1])+L(`M${q*2} 3L${q*8} 20`,STEEL,6)+L(`M${q*8} 20L${q*2} 30M${q*8} 20L${q*16} 29`,c[0],5),
 fist:(c,q)=>dot(0,0,8,c[1])+L(`M${q*2} 2L${q*7} 16`,STEEL,7)+R(q*8-10,15,20,18,5,c[0])+L(`M${q*8-4} 19v6M${q*8+3} 19v6`,c[3],2),
 gun:(c,q)=>dot(0,0,7,c[1])+R(q*6-8,4,16,18,4,c[0])+R(q*6-5,20,10,14,2,DARK)+dot(q*6,34,4,c[2]),
 drill:(c,q)=>dot(0,0,7,c[1])+R(q*6-7,4,14,12,3,c[0])+P(`M${q*6-9} 16H${q*6+9}L${q*6} 40Z`,STEEL)+L(`M${q*6-6} 22L${q*6+5} 19M${q*6-3} 30L${q*6+3} 27`,DARK,2.500),
 blade:(c,q)=>dot(0,0,7,c[1])+L(`M${q*2} 2L${q*9} 12`,STEEL,6)+L(`M${q*10} 14L${q*17}-32`,c[2],5)+L(`M${q*10} 14L${q*17}-32`,'#fff',1.800)+L(`M${q*8} 18L${q*10} 10`,DARK,6),
 shield:(c,q)=>dot(0,0,7,c[1])+P(`M${q*8-13}-2L${q*8} -8L${q*8+13}-2V16Q${q*8+10} 30 ${q*8} 35Q${q*8-10} 30 ${q*8-13} 16Z`,c[0])+P(`M${q*8-7} 3L${q*8} 0L${q*8+7} 3V15Q${q*8+5} 23 ${q*8} 26Q${q*8-5} 23 ${q*8-7} 15Z`,c[2])};
const eyes=(on,off)=>`<g class="ey">${on}</g><g class="ez">${off}</g>`;
const EYES={
 two:c=>eyes(dot(-9,0,5.500,c[2])+dot(9,0,5.500,c[2])+dot(-10.500,-1.500,1.700,'#fff')+dot(7.500,-1.500,1.700,'#fff'),L('M-13 0H-5M5 0H13',c[2],2.500)),
 visor:c=>eyes(R(-17,-4,34,8,4,c[2])+R(-13,-2.500,9,2.500,1,'#fff'),L('M-14 0H14',c[2],2)),
 mono:c=>eyes(dot(0,0,8.500,c[2])+dot(0,0,3.500,INK)+dot(-3,-3,2,'#fff'),L('M-8 0H8',c[2],2.500)),
 mean:c=>eyes(P('M-17-5L-3 1Q-8 6-15 3ZM17-5L3 1Q8 6 15 3Z',c[2]),L('M-14 1L-5 2M14 1L5 2',c[2],2.500))};
const HEAD={
 box:(c,e)=>R(-6,16,12,10,2,STEEL)+R(-25,-16,50,34,8,c[0])+R(-25,-16,50,9,6,c[1])+R(-20,-7,40,17,5,INK)+at2(0,1.500,e)+L('M-7 14H7',c[3],2.500),
 dome:(c,e)=>R(-6,16,12,10,2,STEEL)+P('M-25 16V2Q-25-22 0-22T25 2V16Z',c[0])+P('M-25 2Q-25-22 0-22T25 2Q0-10-25 2Z',c[1])+R(-20,-5,40,15,7,INK)+at2(0,2.500,e),
 tv:(c,e)=>R(-6,16,12,10,2,STEEL)+R(-28,-19,56,37,6,c[0])+R(-23,-14,38,27,5,INK)+at2(-4,-1,e)+dot(21,-8,2.800,c[2])+dot(21,1,2.800,c[1])+L('M-10 8H2',c[2],2),
 helm:(c,e)=>R(-6,14,12,12,2,STEEL)+P('M-24 6Q-24-22 0-22T24 6L14 20H-14Z',c[0])+P('M-4-22H4V-6H-4Z',c[2])+P('M-22-6H22L19 8H-19Z',INK)+at2(0,1,e)+L('M-6 14V17M0 14V17M6 14V17',c[3],2),
 wedge:(c,e)=>R(-6,14,12,12,2,STEEL)+P('M-29-10L-14-20H14L29-10 18 18H-18Z',c[0])+P('M-29-10L-14-20H14L29-10Z',c[1])+P('M-21-6H21L16 8H-16Z',INK)+at2(0,1,e)};
function at2(x,y,s){return`<g transform="translate(${x} ${y})">${s}</g>`}
const TOP={none:()=>'',
 ant:c=>L('M0-18V-32',STEEL,3)+dot(0,-35,4.500,c[2]),duo:c=>L('M-14-17L-22-32M14-17L22-32',STEEL,3)+dot(-22,-33,4,c[2])+dot(22,-33,4,c[2]),
 horns:c=>P('M-22-12Q-36-20-32-38Q-24-26-10-19ZM22-12Q36-20 32-38Q24-26 10-19Z','#f0e6d0'),
 fin:c=>P('M-6-16Q-8-40 18-42Q8-30 12-16Z',c[2]),dish:c=>L('M0-18V-26',STEEL,3)+P('M-16-38Q0-18 16-38Z',c[1])+dot(0,-38,3,c[2]),
 prop:c=>L('M0-18V-32',STEEL,3)+`<ellipse cx="-11" cy="-33" rx="11" ry="3.500" fill="${c[2]}"/><ellipse cx="11" cy="-33" rx="11" ry="3.500" fill="${c[2]}"/>`+dot(0,-33,3.500,INK),
 spikes:c=>P('M-20-13L-17-30-8-18 0-38 8-18 17-30 20-13Z',c[2]),
 hat:c=>R(-24,-20,48,6,3,INK)+R(-15,-42,30,24,3,INK)+R(-15,-26,30,6,0,c[2]),
 santa:()=>P('M-22-16Q-14-44 24-36Q12-30 20-16Z','#d3222f')+R(-25,-20,50,9,4.500,'#fff')+dot(26,-35,6,'#fff'),
 ears:()=>[-1,1].map(q=>`<g transform="rotate(${q*12} ${q*10} -16)">${R(q*10-6,-48,12,34,6,'#f4f6f8')}${R(q*10-3,-43,6,24,3,'#ff9ab8')}</g>`).join(''),
 stem:()=>P('M-5-18Q-6-34 8-36L12-29Q4-28 5-18Z','#5f8a34'),umb:c=>L('M0-18V-28',STEEL,3)+P('M-28-27Q-24-46 0-46T28-27Q19-33 9.500-27 0-33-9.500-27-19-33-28-27Z',c[2])};
const bot=(h,e,t,b,ch,al,ar,l)=>c=>part(60,120,LEGS[l](c))+part(34,90,ARM[al](c,-1))+part(86,90,ARM[ar](c,1))+part(60,98,BODY[b](c)+CHEST[ch](c))+`<g transform="translate(60 54)"><g class="ct">${TOP[t](c)}${HEAD[h](c,EYES[e](c))}</g></g>`;
// ---------- The kinds. n: its name. r: 1 common, 2 now and then, 3 rare, 0 only on a special day. c: color sets [main, light, glow, dark]
const O=['#ff5a2c','#ff8a5e','#ffe066','#a83210'],B=['#2f7fd8','#66a8ee','#8ff0ff','#1a4c88'],G=['#4a9b4f','#7cc47c','#d6ff5c','#2a5e30'],S=['#aeb9c6','#dbe2ea','#26c6f5','#6c7988'],Y=['#f2b01e','#ffd568','#ff5a2c','#a5700a'],K_=['#39424f','#5d6a7a','#c9f227','#1d242d'],V=['#7a55d8','#a68cf0','#ff7ad9','#472c90'],D=['#c42a2a','#e8605a','#ffd23f','#7a1414'],T=['#1f9a96','#5fcac4','#fff08a','#0e5a5a'];
const K={
daisy:{n:['Rivet'],r:1,c:[S,O,B],d:bot('box','two','ant','box','core','claw','claw','feet')},
tulip:{n:['Bolt'],r:1,c:[Y,B,K_],d:bot('dome','visor','none','round','bolt','fist','fist','wheel')},
sunflower:{n:['Piston'],r:1,c:[O,G,B],d:bot('box','visor','none','vee','bars','fist','fist','feet')},
poppy:{n:['Gasket'],r:1,c:[D,T,S],d:bot('dome','mono','ant','barrel','grid','claw','claw','spring')},
pansy:{n:['Torque'],r:1,c:[V,O,G],d:bot('wedge','mean','none','vee','core','claw','drill','wheel')},
cosmos:{n:['Sprocket'],r:1,c:[T,Y,V],d:bot('tv','two','duo','box','wave','claw','claw','feet')},
daffodil:{n:['Diesel'],r:1,c:[Y,G,K_],d:bot('box','mean','none','barrel','bars','fist','fist','tread')},
violet:{n:['Socket'],r:1,c:[B,D,S],d:bot('dome','two','prop','round','wave','claw','claw','hover')},
bell:{n:['Gizmo'],r:1,c:[G,V,O],d:bot('tv','mono','dish','round','grid','claw','claw','spring')},
lavender:{n:['Crank'],r:1,c:[S,Y,D],d:bot('wedge','visor','ant','plate','bolt','claw','fist','wheel')},
hydrangea:{n:['Bruiser'],r:2,c:[D,K_,G],d:bot('box','mean','horns','vee','core','fist','fist','feet')},
rose:{n:['Turbo'],r:2,c:[O,B,K_],d:bot('helm','visor','fin','plate','bolt','fist','fist','wheel')},
lily:{n:['Blaster'],r:2,c:[B,V,S],d:bot('helm','visor','none','vee','core','gun','gun','feet')},
dahlia:{n:['Drillbit'],r:2,c:[Y,O,T],d:bot('dome','mean','none','barrel','grid','drill','drill','tread')},
hibiscus:{n:['Sawtooth'],r:2,c:[G,D,V],d:bot('wedge','mean','spikes','plate','wave','claw','drill','spider')},
cactus:{n:['Crusher'],r:2,c:[K_,D,Y],d:bot('wedge','mono','horns','barrel','bars','fist','fist','tread')},
dandelion:{n:['Static'],r:2,c:[['#dbe2ea','#ffffff','#26c6f5','#8c99a8']],d:bot('dome','visor','duo','round','bolt','claw','claw','hover')},
peony:{n:['Hammerhead'],r:2,c:[T,B,O],d:bot('wedge','two','fin','vee','wave','fist','shield','feet')},
lotus:{n:['Overdrive'],r:2,c:[V,Y,D],d:bot('helm','mean','duo','plate','bars','gun','fist','hover')},
clover:{n:['Lucky 7'],r:3,c:[['#2f9a4e','#7fe08f','#ffe066','#165a2a']],d:bot('tv','two','hat','box','bars','claw','shield','wheel')},
orchid:{n:['Phantom'],r:3,c:[['#2a2440','#5a4c86','#c77aff','#120e1e'],['#1c2f3a','#3d6378','#5effe0','#0c171d']],d:bot('helm','mean','horns','plate','core','blade','blade','hover')},
paradise:{n:['Ronin'],r:3,c:[['#b8261c','#e85a44','#fff0b0','#5e0f0a']],d:bot('helm','mean','spikes','vee','core','blade','shield','feet')},
mushroom:{n:['Juggernaut'],r:3,c:[['#4c5866','#7f8c9b','#ff5a2c','#252d36']],d:bot('box','mean','horns','vee','core','gun','gun','tread')},
berry:{n:['Overheat'],r:3,c:[['#1f1a1a','#4a2a20','#ff7a1f','#0e0a0a']],d:bot('wedge','mean','spikes','barrel','bolt','gun','drill','spider')},
moon:{n:['Moonwalker'],r:3,c:[['#e6ebf2','#ffffff','#7fb4ff','#9fadc0']],d:bot('dome','visor','dish','round','wave','claw','claw','hover')},
rainbow:{n:['Titan'],r:3,c:[['#26c6f5','#c9f227','#ff5a2c','#5a2cc4']],d:bot('helm','visor','fin','vee','bolt','blade','gun','feet')},
// ---------- Only on special days
newyear:{n:['Countdown'],r:0,c:[['#2a2f6a','#ffcf3d','#ffe066','#14173a']],d:bot('dome','visor','hat','box','bars','claw','claw','spring')},
valentine:{n:['Heartbreaker'],r:0,c:[['#d8264f','#ff7f9c','#ffd6de','#7a0f28']],d:bot('dome','mono','ant','round','wave','fist','fist','wheel')},
spring:{n:['Rainmaker'],r:0,c:[['#3a8fd0','#8fd0f5','#c9f227','#1f5480']],d:bot('box','two','umb','barrel','wave','claw','claw','feet')},
easter:{n:['Egg Hunter'],r:0,c:[['#f4f6f8','#ffffff','#ff9ab8','#b9c3ce']],d:bot('dome','two','ears','round','core','claw','claw','spring')},
gameday:{n:['Player One'],r:0,c:[['#5a4fd0','#8f86f5','#c9f227','#2f2a78']],d:bot('tv','two','duo','box','grid','gun','claw','tread')},
summer:{n:['Heatwave'],r:0,c:[['#ff9a1f','#ffd34d','#26c6f5','#b85a08']],d:bot('wedge','visor','umb','barrel','core','claw','claw','wheel')},
halloween:{n:['Jack-O-Bot'],r:0,c:[['#f07810','#ffa24a','#ffe066','#7a3a06']],d:bot('dome','mean','stem','round','core','claw','claw','spider')},
christmas:{n:['Nutcracker'],r:0,c:[['#2f8a45','#68bd74','#ffd34d','#174a24']],d:bot('box','two','santa','box','grid','fist','fist','feet')}};
const KEYS=Object.keys(K);
// ---------- From a crate to a robot
const pad=on=>`<ellipse cx="60" cy="162" rx="44" ry="7.500" fill="#0d1116"/><ellipse cx="60" cy="159.500" rx="42" ry="7" fill="#4a5563"/><ellipse cx="60" cy="159" rx="34" ry="4.800" fill="#262e38"/><ellipse cx="60" cy="159" rx="34" ry="4.800" fill="none" stroke="${on?'#c9f227':'#ff5a2c'}" stroke-width="1.800"/>`;
const GOLD=()=>['#f5b81c','#ffe48a','#fff6d0','#a87408'],GREY=['#8c99a8','#b7c2ce','#5d6a7a','#5d6a7a'];
const colors=(k,c)=>K[k].c[c%K[k].c.length]||K[k].c[0];
// st: 0 in its crate, 1 legs on, 2 in grey primer, 3 finished
function draw(k,c=0,st=3,gold=0,bare=0){const col=gold?GOLD():colors(k,c),kid=K[k];let g='';
 if(st===0)g=pad(0)+R(34,114,52,44,4,'#b5713a')+R(34,114,52,9,3,'#d08c50')+L('M38 154L82 127M38 127L82 154','#8a5226',5)+R(34,150,52,8,2,'#d08c50')+R(50,131,20,15,3,INK)+P('M61 132l-6 8h4l-1 6 6-8h-4z',gold?'#ffd34d':'#c9f227');
 else if(st===1)g=pad(1)+`<clipPath id="lg"><rect y="108" width="120" height="62"/></clipPath><g clip-path="url(#lg)">${kid.d(GREY).split('<g transform="translate(34')[0]}</g>`+L('M60 120V92M46 92H74','#5d6a7a',5)+L('M46 92l-5 9M74 92l5 9','#e0301e',2.500)+dot(60,90,4,'#c9f227');
 else if(st===2)g=pad(1)+`<g opacity=".96">${kid.d(GREY).replace(/class="ey"/g,'style="display:none"').replace(/class="ez"/g,'')}</g>`+dot(60,98,5,col[2]);
 else g=(bare?'':pad(1))+kid.d(col);
 return`<svg viewBox="0 0 120 170" aria-hidden="true">${g}</svg>`}
const hue=(k,c,gold)=>gold?['#ffd84d','#fff0a0','#ffc21f']:colors(k,c).slice(0,3);
return{K,KEYS,draw,hue,face,dot,name:k=>K[k].n[0],by:r=>KEYS.filter(k=>K[k].r===r),wild:KEYS.filter(k=>K[k].r),special:KEYS.filter(k=>!K[k].r)}})();
