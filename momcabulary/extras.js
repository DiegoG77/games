// Sounds, Diego's notes for special days, and the soups.
const X={
en:{streak:n=>n===1?'day in a row':'days in a row',both:'Both puzzles done today!',sound:['Sound'],thanks:'Thanks!',note:'A note from Diego',fresh:x=>'New soup: '+x},
es:{streak:n=>n===1?'día seguido':'días seguidos',both:'¡Los dos juegos listos hoy!',sound:['Sonido'],thanks:'¡Gracias!',note:'Una nota de Diego',fresh:x=>'Sopa nueva: '+x}};

// ---------- Sounds, made by the page itself: soft, low and warm, like a small marimba. Nothing sharp, nothing loud.
let ac=null,out=null,tune=null;
// Everything passes through a filter that takes off the sharp highs, and a limiter that evens out the volume.
function mixer(c){const g=c.createGain(),f=c.createBiquadFilter(),l=c.createDynamicsCompressor();g.gain.value=.9;f.type='lowpass';f.frequency.value=2200;f.Q.value=.3;l.threshold.value=-20;l.ratio.value=6;l.attack.value=.004;l.release.value=.2;g.connect(f).connect(l).connect(c.destination);return g}
const wake=()=>{if(s.mute)return;try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();out=mixer(ac)}if(ac.state!=='running')ac.resume();if(tune){const f=tune;tune=null;setTimeout(f,350)}}catch{}};
for(const e of['pointerup','click','keydown'])addEventListener(e,wake,true);
// n is a step in a five-note scale, so any two sounds go well together. Each soup plays in its own key.
let key=0;
const pitch=n=>262*2**((key+[0,2,4,7,9][((n%5)+5)%5]+12*Math.floor(n/5))/12);
function osc(f,t,len,vol,to){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len*.8);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.014);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g).connect(out);o.start(t);o.stop(t+len+.03)}
const ready=()=>!s.mute&&ac&&ac.state!=='closed';
// A wooden bar: a round tone with a faint, short knock on top.
function bar(f,at=0,len=.45,vol=.2){if(!ready())return;const t=ac.currentTime+at;osc(f,t,len,vol);osc(f*2,t,len*.45,vol*.16);osc(f*3.9,t,.06,vol*.07)}
const bubble=(f,at=0,vol=.13)=>{if(ready())osc(f,ac.currentTime+at,.11,vol,f*1.9)};
const run=(ns,gap,len,vol)=>ns.forEach((n,i)=>bar(pitch(n),i*gap,len,vol));
// Which version to play: any but the last one
const last_={};let wins=0;const other=(k,n)=>{let i;do i=Math.floor(Math.random()*n);while(n>1&&i===last_[k]);return last_[k]=i};
// Soft noise: for hands clapping, and for air
let fizz=null;function noise(){if(!fizz||fizz.sampleRate!==ac.sampleRate){fizz=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=fizz.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}const n=ac.createBufferSource();n.buffer=fizz;return n}
function clap(t,vol){const n=noise(),f=ac.createBiquadFilter(),g=ac.createGain();f.type='bandpass';f.frequency.value=750+Math.random()*900;f.Q.value=1.1;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+.07);n.connect(f).connect(g).connect(out);n.start(t,Math.random()*.8,.09)}
function hush(len,f0,f1,vol,at=0){const t=ac.currentTime+at,n=noise(),f=ac.createBiquadFilter(),g=ac.createGain();n.loop=true;f.type='bandpass';f.Q.value=.9;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+len*.55);f.frequency.exponentialRampToValueAtTime(f0,t+len);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+len*.45);g.gain.exponentialRampToValueAtTime(.0001,t+len);n.connect(f).connect(g).connect(out);n.start(t);n.stop(t+len+.05)}
// Applause: a few hands or a small room, and never too often
let clapped=-1e9;const ROOM={few:[.9,11,.34,45000],some:[1.5,26,.36,25000],crowd:[2.3,52,.38,8000]};
function applause(size,at=0){if(!ready())return;const[len,n,vol,rest]=ROOM[size],now=Date.now();if(now-clapped<rest)return;clapped=now;const t=ac.currentTime+at;for(let i=0;i<n;i++){const p=(i+Math.random())/n;clap(t+p*len,vol*(.35+.65*Math.sin(Math.PI*Math.min(1,p*.88+.12)))*(.55+Math.random()*.45))}}
// Old tunes for the notes: [half steps from middle C, beats]
const TUNES={
 birthday:[.36,[[7,.75],[7,.25],[9,1],[7,1],[12,1],[11,2],[7,.75],[7,.25],[9,1],[7,1],[14,1],[12,2],[7,.75],[7,.25],[19,1],[16,1],[12,1],[11,1],[9,2],[17,.75],[17,.25],[16,1],[12,1],[14,1],[12,3]]],
 christmas:[.27,[[16,1],[16,1],[16,2],[16,1],[16,1],[16,2],[16,1],[19,1],[12,1.5],[14,.5],[16,4]]],
 newyear:[.42,[[7,1],[12,1.5],[12,.5],[12,1],[16,1],[14,1.5],[12,.5],[14,1],[16,1],[12,1.5],[12,.5],[16,1],[19,1],[21,3]]],
 love:[.3,[[12,1],[16,1],[19,1],[16,1],[17,1],[14,1],[12,3]]]};
function sing(name){const[beat,ns]=TUNES[name];let t=0;for(const[n,b]of ns){bar(262*2**(n/12),t,Math.max(.5,b*beat*1.3),.13);t+=b*beat}}
const play={
 tap:()=>bar(pitch(2),0,.16,.16),
 bid:()=>bar(pitch(3),0,.2,.17),
 card:()=>{bar(196,0,.09,.2);bubble(180,.01,.05)},
 deal:()=>[0,1,2,3,4,5,6,7].forEach(i=>bar(175+(i%2)*22,i*.075,.07,.12)),
 trick:()=>run([2,4],.1,.4,.13),
 page:()=>run([1,3],.08,.22,.12),
 pop:n=>bar(pitch(n),0,.26,.25),
 back:()=>bar(pitch(-1),0,.2,.19),
 tile:c=>bar(pitch({yes:7,near:4,no:0}[c]),0,.38,{yes:.23,near:.21,no:.17}[c]),
 land:n=>bar(pitch(n+2),0,.32,.21),
 word:n=>run([[2,4,5],[5,2,4],[2,5,7],[4,2,5]][other('word',4)].map(x=>x+Math.min(3,n||0)),.12,.55,.12),
 wrong:()=>{bar(pitch(1),0,.28,.12);bar(pitch(0),.14,.4,.11)},
 extra:()=>{run([3,5,7],.11,.45,.12);bubble(330,.3)},
 gift:()=>{bubble(262);bubble(330,.09);bar(pitch(5),.2,.5,.16)},
 hint:()=>run([3,5],.15,.6,.15),
 claps:(size,at=0)=>applause(size,at),
 whoosh:()=>{if(ready())hush(.55,300,1500,.16)},
 tray:n=>{bar(294+n*24,0,.1,.17);bubble(240+n*30,.02,.07)},
 warn:()=>run([2,1],.13,.25,.1),
 magnet:()=>{if(!ready())return;const t=ac.currentTime;osc(150,t,.6,.12,420);osc(152.5,t,.6,.09,424)},
 quad:()=>{bar(98,0,1.5,.12);bar(147,.01,1.2,.06);run([5,7,8,10],.07,.6,.055)},
 mix:()=>[300,240,350,270,390].forEach((f,i)=>bubble(f,i*.075,.1)),
 pour:()=>[220,290,250,340,300,400].forEach((f,i)=>bubble(f,.08+i*.085+(i%2)*.02,.085)),
 uhoh:()=>{[7,6,5].forEach((n,i)=>bar(262*2**(n/12),i*.26,.36,.12));bar(262*2**(2/12),.78,.8,.13)},
 miss:()=>run([4,3,2,0],.2,.6,.14),
 // Winning never sounds quite the same twice in a row, and now and then somebody claps
 win:(grand)=>{const c=(ns,t)=>ns.forEach(n=>bar(pitch(n),t,1.2,.055));[()=>{run([0,2,3,5],.15,.45,.12);c([3,5,7],.7)},()=>{run([3,2,3,5],.14,.4,.12);run([7],.62,.9,.1);c([2,5,7],.72)},()=>{run([0,3,2,5,4,7],.1,.4,.11);c([3,5,8],.72)},()=>{[0,0,0,3].forEach((n,i)=>bar(pitch(n),[0,.12,.24,.42][i],i>2?.9:.2,.13));c([3,5,7],.62)},()=>{run([5,3,5,7],.13,.45,.12);bubble(330,.6);bubble(420,.7);c([2,5,7],.75)}][other('win',5)]();wins++;if(grand||wins%3===0)play.claps(grand?'some':'few',.95)},
 big:()=>{const c=(ns,t)=>ns.forEach(n=>bar(pitch(n),t,1.5,.055));[()=>{run([0,2,3,5,3,5,7],.16,.45,.12);c([2,5,7],1.25)},()=>{run([0,3,5,0,3,5,8],.15,.45,.12);c([3,5,8],1.2)},()=>{[0,0,2,3,3,5,7].forEach((n,i)=>bar(pitch(n),[0,.12,.26,.42,.54,.7,.92][i],.5,.12));c([2,5,7,10],1.2)}][other('big',3)]();play.claps('crowd',1.35)},
 soup:()=>{play.big();[260,330,290,380].forEach((f,i)=>bubble(f,1.7+i*.11,.1))},
 streak:()=>{run([5,7],.13,.7,.13)}};
// A light tap for the ordinary buttons. Letters, hints and the like have sounds of their own.
addEventListener('click',e=>{const b=e.target.closest?.('button');if(!b||b.closest('#keys,#bowl,#slot,#sq,#pad,.tools,#bridge,#jb,#jtools,#spin,#tangle,#links,#cross,#trivia,#geo,#gmd,#poker,#pschool,#chess,#cats,#buzz,#bigd,#tav,#tvd,.own')||['clue','free','hint','snd','more','nb','lnext'].includes(b.id))return;b.closest('#pager')?play.page():play.tap()});
function soundLabel(){const b=$('snd');b.setAttribute('aria-pressed',!s.mute);b.setAttribute('aria-label',X[s.lang].sound[0]);b.querySelector('.w').style.display=s.mute?'none':'';b.querySelector('.x').style.display=s.mute?'':'none'}
$('snd').onclick=()=>{s.mute=!s.mute;save();soundLabel();if(s.mute){ac?.close();ac=null;tune=null}else{wake();setTimeout(play.word,120)}};

// ---------- Notes. day: month-day. word: the word of the day on that date, instead of the usual one.
const NOTES=[
{day:'12-27',tune:'birthday',cake:true,word:{en:'party',es:'feliz'},en:['Happy birthday, Mom!','You don’t look a day over 29. Go eat cake, the words can wait.'],es:['¡Feliz cumpleaños, mamá!','No te ves ni un día mayor de 29. Ve a comer pastel, las palabras esperan.']},
{day:'mothers',tune:'love',word:{en:'queen',es:'reina'},en:['Happy Mother’s Day, Mom!','I literally wouldn’t exist without you. So, thanks for that. And for the laundry.'],es:['¡Feliz Día de las Madres, mamá!','Sin ti, yo ni existo. Así que gracias por eso. Y por lavarme la ropa.']},
{day:'12-25',tune:'christmas',word:{en:'merry',es:'santa'},en:['Merry Christmas, Mom!','Put the phone down and save me a plate.'],es:['¡Feliz Navidad, mamá!','Suelta el teléfono y guárdame un plato.']},
{day:'1-1',tune:'newyear',word:{en:'toast',es:'enero'},en:['Happy New Year, Mom!','This year’s goal: finish all 500 levels. No pressure.'],es:['¡Feliz Año Nuevo, mamá!','Propósito de este año: terminar los 500 niveles. Sin presión.']},
{day:'2-14',tune:'love',word:{en:'heart',es:'besos'},en:['Happy Valentine’s Day, Mom!','You were my first Valentine. Nobody else stood a chance.'],es:['¡Feliz Día de San Valentín, mamá!','Fuiste mi primer San Valentín. Las demás no tenían oportunidad.']}];
// Mother's Day is the second Sunday of May, as in Canada and the US.
const noteOn=(y,m,d)=>NOTES.find(n=>n.day===m+'-'+d||n.day==='mothers'&&m===5&&d>7&&d<15&&new Date(Date.UTC(y,4,d)).getUTCDay()===0);
const noteToday=()=>{const d=new Date();return noteOn(d.getFullYear(),d.getMonth()+1,d.getDate())};
for(const n of NOTES)for(const l in n.word)OK[l].add(n.word[l]);
function dayWord(l,day){const d=new Date((DAY0+day)*864e5);return noteOn(d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate())?.word[l]||nth(DAYW[l],day)}
function openNote(n){$('nt').textContent=n[s.lang][0];$('np').textContent=by(n[s.lang][1]);$('nb').textContent=X[s.lang].thanks;$('cake').style.display=n.cake?'':'none';$('mail').style.display=n.cake?'none':'';$('letter').showModal();burst($('nt'),40);const f=()=>sing(n.tune);ac&&ac.state==='running'?setTimeout(f,300):tune=f}
$('nb').onclick=()=>$('letter').close();
// The note opens by itself once, and stays on the menu all day.
function noteCard(){const n=noteToday(),c=$('card');c.hidden=!n;if(!n)return;c.lastChild.textContent=X[s.lang].note;c.onclick=()=>openNote(n);
 const k=new Date().toDateString();if(s.noted!==k&&!document.querySelector('dialog[open]')){s.noted=k;save();openNote(n)}}

// ---------- A soup for every 50 levels: name, rim, rim shadow, broth (light, dark), what floats near the edge and near the middle
const F={
 leaf:'<path d="M-9 2Q0-9 9-2 0 8-9 2z" fill="#0b7a6f"/>',
 drop:'<circle r="5" fill="#fff" opacity=".45"/>',
 carrot:'<circle r="9" fill="#f07f1f"/><circle r="4" fill="#f9a94f"/>',
 hominy:'<path d="M-8 1Q-8-8 1-8 9-8 8 1 7 8 0 7-8 8-8 1z" fill="#fff4d8"/><circle cx="1" cy="1" r="2.500" fill="#e2c891"/>',
 radish:'<circle r="9" fill="#d8295f"/><circle r="7" fill="#fff"/>',
 noodle:'<path d="M-12 3q4-9 8 0t8 0 6-3" fill="none" stroke="#ffe29a" stroke-width="4" stroke-linecap="round"/>',
 corn:'<path d="M-6-5q6-5 12 0l-2 10q-4 3-8 0z" fill="#fff0a3"/>',
 strip:'<rect x="-11" y="-3" width="22" height="6" rx="2" fill="#f0bd62"/>',
 avocado:'<path d="M-10 0a10 10 0 0 1 20 0z" fill="#4f8f2f"/><path d="M-7 0a7 7 0 0 1 14 0z" fill="#d4e58a"/>',
 bean:'<ellipse rx="8" ry="5" fill="#1d1013"/><path d="M-4-2q3-2 6-1" stroke="#7a5a60" stroke-width="1.500" fill="none"/>',
 cream:'<path d="M-9 2a7 7 0 1 1 11 5 4 4 0 1 1-3-7" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/>',
 broccoli:'<rect x="-2.500" y="0" width="5" height="9" rx="2" fill="#a9c96a"/><circle cx="-5" r="5" fill="#2f7d32"/><circle cx="5" r="5" fill="#2f7d32"/><circle cy="-5" r="6" fill="#3b9440"/>',
 shrimp:'<path d="M-7 5a8 8 0 1 1 13-1" fill="none" stroke="#ffb3a1" stroke-width="6" stroke-linecap="round"/><path d="M6 4l5 5M6 4l0 7" stroke="#ff8a73" stroke-width="3" stroke-linecap="round"/>',
 lime:'<circle r="9" fill="#5da130"/><circle r="7" fill="#d9efa0"/><path d="M0-6V6M-6 0H6M-4-4l8 8M4-4l-8 8" stroke="#5da130" stroke-width="1"/>',
 squash:'<circle r="8" fill="#e8962a"/><path d="M-4-4q4 4 0 8M4-4q-4 4 0 8" stroke="#b96a10" stroke-width="1.500" fill="none"/>',
 star:'<path d="M0-10l3 6.500 7 .8-5.200 4.700L6.200 9 0 5.500-6.200 9l1.400-7L-10-2.700l7-.8z" fill="#fff6c9"/>'};
const SOUPS=[
[{en:'Alphabet soup',es:'Sopa de letras'},'#0b7a6f','#075b53','#f58a45','#e4581f','leaf','drop'],
[{en:'Chicken soup',es:'Caldo de pollo'},'#2f6fb5','#1f4f86','#f2bd4a','#d9931f','carrot','leaf'],
[{en:'Pozole',es:'Pozole'},'#2e7d4f','#1d5935','#d8452f','#a82417','hominy','radish'],
[{en:'Noodle soup',es:'Sopa de fideo'},'#7a4bb0','#563083','#f0803a','#cf5219','noodle','leaf'],
[{en:'Corn chowder',es:'Crema de elote'},'#c2512c','#8f3517','#f0c63f','#d79f14','corn','leaf'],
[{en:'Tortilla soup',es:'Sopa de tortilla'},'#16808f','#0c5964','#b8391f','#852011','strip','avocado'],
[{en:'Black bean soup',es:'Sopa de frijol negro'},'#d08a1d','#9a6209','#6b3b41','#43212a','bean','cream'],
[{en:'Broccoli soup',es:'Crema de brócoli'},'#b5175e','#7f0c40','#86b04a','#5c8a2a','broccoli','cream'],
[{en:'Shrimp soup',es:'Caldo de camarón'},'#23508f','#153562','#ea5a45','#bd3426','shrimp','lime'],
[{en:'Golden soup',es:'Sopa de oro'},'#8a1f4f','#5e0f33','#f3b51f','#c77f08','star','squash']];
const soupOf=()=>onDaily?((bx().cur.day-1)%SOUPS.length+SOUPS.length)%SOUPS.length:Math.min(SOUPS.length-1,Math.floor(bx().cur.i/50));
function pour(k){const[,rim,shade,a,b,far,near]=SOUPS[k],R=document.documentElement.style;R.setProperty('--rim',rim);R.setProperty('--shade',shade);R.setProperty('--soup1',a);R.setProperty('--soup2',b);
 const n=letters.length,at=(p,r,x,z)=>{const t=-Math.PI/2+(p+.5)*Math.PI*2/n;return`<g transform="translate(${116+Math.cos(t)*r} ${116+Math.sin(t)*r}) rotate(${p*67+z}) scale(${z?.85:1.05})">${F[x]}</g>`};
 $('bits').innerHTML=[...Array(n)].map((_,p)=>at(p,87,p%2&&n%2===0?near:far,0)+at(p,42,near,40)).join('')}

// ---------- Celebrations. One canvas, above everything, that takes no taps.
const COL=['#f6b02c','#0b7a6f','#b5175e','#ee6c2f','#ffd36b','#3fb5a6','#ff86b5'];
let bits=[],flying=0,then=0;
const top_=e=>{e.hidden=false;try{if(e.matches(':popover-open'))e.hidePopover();e.showPopover()}catch{}},gone=e=>{try{e.hidePopover()}catch{}e.hidden=true};
function sky(){if(calm.matches)return false;const c=$('sky'),d=Math.min(2,devicePixelRatio||1);top_(c);c.width=innerWidth*d;c.height=innerHeight*d;c.getContext('2d').setTransform(d,0,0,d,0,0);if(!flying){then=performance.now();flying=requestAnimationFrame(fall)}return true}
function fall(now){const g=$('sky').getContext('2d'),dt=Math.min(.034,(now-then)/1000);then=now;g.clearRect(0,0,innerWidth,innerHeight);
 bits=bits.filter(p=>(p.age+=dt)<p.life&&p.y<innerHeight+40);
 for(const p of bits){if(p.age<0)continue;p.vx*=1-p.drag*dt;p.vy=p.vy*(1-p.drag*dt)+p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.spin*dt;
  g.save();g.translate(p.x,p.y);g.rotate(p.a);g.globalAlpha=Math.min(1,(p.life-p.age)*2.5);g.fillStyle=p.c;
  if(p.img){try{g.drawImage(p.img,-p.z,-p.z,p.z*2,p.z*2)}catch{}}
  else if(p.ch){g.beginPath();g.arc(0,0,p.z,0,7);g.fillStyle='#fff6dc';g.fill();g.fillStyle='#2a1522';g.font=`600 ${p.z*1.25}px Fredoka,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(p.ch,0,p.z*.08)}
  else if(p.round){g.beginPath();g.arc(0,0,p.z*.5,0,7);g.fill()}else{g.scale(1,Math.cos(p.age*p.flip));g.fillRect(-p.z*.6,-p.z*.35,p.z*1.2,p.z*.7)}
  g.restore()}
 if(bits.length)flying=requestAnimationFrame(fall);else{flying=0;gone($('sky'))}}
const R=(a,b)=>a+Math.random()*(b-a);
// With a theme on, some of the confetti is little roses, lemons, kittens...
const pics=o=>{const a=o.ch||o.round===true||o.img!==undefined?null:Themes.bits();return a&&Math.random()<.34?{img:a[Math.floor(R(0,a.length))],z:R(12,18)*U_()}:null};
const bitOf=o=>bits.push({age:0,life:3,drag:.9,g:520,a:R(0,6),spin:R(-6,6),flip:R(4,10),z:R(8,14),round:Math.random()<.3,c:COL[Math.floor(R(0,COL.length))],...pics(o),...o});
// Confetti shot up from the two bottom corners.
function cannons(n,wait=0){const w=innerWidth,h=innerHeight,v=Math.sqrt(h)*38;for(let i=0;i<n;i++){const left=i%2,a=R(1.05,1.42),q=R(.55,1)*v;bitOf({x:left?-5:w+5,y:h*.98,vx:(left?1:-1)*Math.cos(a)*q*Math.max(1,w/500),vy:-Math.sin(a)*q,life:R(2.4,3.6),age:-wait-R(0,.25)})}}
// A round, slow firework.
function bloom(x,y,n,wait=0){const c=COL[Math.floor(R(0,COL.length))],r=Math.min(innerWidth,520)*.62;for(let i=0;i<n;i++){const a=i/n*6.283,q=r*(i%2?1:.6)*R(.92,1.08);bitOf({x,y,vx:Math.cos(a)*q,vy:Math.sin(a)*q,g:90,drag:1.7,life:1.7,age:-wait,round:true,z:i%2?9:7,c:i%2?c:'#ffd36b'})}}
// Soup letters that tumble down the screen.
function letterRain(n,abc){for(let i=0;i<n;i++)bitOf({x:(i%2?R(.03,.2):R(.8,.97))*innerWidth,y:-30,vx:R(-9,9),vy:R(20,110),g:170,drag:.35,spin:R(-2,2),life:6,z:R(15,21),ch:abc[i%abc.length].toUpperCase(),age:-R(0,1.7)})}
// Finishing a level: the bowl hops, the letters jump and confetti flies. Every 10th level adds fireworks.
function cheer(i){const n=i+1;anim($('bowl'),[{transform:'none'},{transform:'translateY(6px) scale(1.04,.94)',offset:.15},{transform:'translateY(-34px) rotate(-5deg)',offset:.42},{transform:'translateY(4px) scale(1.05,.95)',offset:.68},{transform:'translateY(-10px) rotate(3deg)',offset:.84},{transform:'none'}],{duration:950,delay:150});
 letters.forEach((b,k)=>{const x=b.style.getPropertyValue('--x'),y=b.style.getPropertyValue('--y'),t=e=>`translate(${x},${y}) ${e}`;anim(b,[{transform:t('')},{transform:t('scale(1.28) rotate(-12deg)')},{transform:t('scale(1.1) rotate(12deg)')},{transform:t('')}],{duration:620,delay:300+k*80})});
 if(!sky())return;cannons(n%10?70:110,.25);if(n%10===0){const w=innerWidth,h=innerHeight;bloom(w*.27,h*.24,30,.7);bloom(w*.74,h*.2,30,1.15);bloom(w*.5,h*.34,36,1.6)}}
// Finishing a daily: a whole screen for the streak. It goes away by itself, or with a tap.
function party(k,abc){return new Promise(done=>{const p=$('party'),t=X[s.lang],num=$('pn'),w=innerWidth,h=innerHeight,both=doneToday('guess-'+s.lang)&&doneToday('soup-'+s.lang);let over=false;
 num.textContent=Math.max(0,k-1);$('pt').textContent=t.streak(k);$('pb').textContent=both?t.both:'';top_(p);
 anim(p,[{opacity:0},{opacity:1}],{duration:220});anim($('pf'),[{transform:'scale(0) rotate(-20deg)'},{transform:'scale(1.18) rotate(5deg)'},{transform:'scale(.95)'},{transform:'none'}],{duration:750,delay:100,fill:'backwards'});
 for(const[e,d]of[['pt',850],['pb',1150]])anim($(e),[{transform:'translateY(24px)',opacity:0},{transform:'none',opacity:1}],{duration:400,delay:d,fill:'backwards'});
 play.big();if(sky()){cannons(120,.15);letterRain(20,abc);bloom(w*.25,h*.2,34,1);bloom(w*.77,h*.24,34,1.5);bloom(w*.5,h*.14,40,2.1)}
 const tick=setTimeout(()=>{num.textContent=k;boing($('pf'));play.streak()},1250);
 const end=()=>{if(over)return;over=true;clearTimeout(tick);clearTimeout(auto);num.textContent=k;p.onclick=null;anim(p,[{opacity:1},{opacity:0}],{duration:260}).then(()=>{gone(p);done()})},auto=setTimeout(end,4000);setTimeout(()=>{if(!over)p.onclick=end},700)})}

// Every theme has a tiny sound of its own, heard when she picks it and once in a while after a win
const SIGNS={rose:()=>[0,2,3,5,7,8].forEach((n,i)=>bar(pitch(n),i*.055,.7,.07)),lemon:()=>[7,5,8].forEach((n,i)=>bar(pitch(n),i*.14,.2,.12)),tea:()=>[1050,1320,1050].forEach((f,i)=>bar(f,i*.17,.5,.07)),kitten:()=>{if(ready()){const t=ac.currentTime;osc(520,t,.16,.09,760);osc(740,t+.15,.3,.09,470)}},lavender:()=>[8,7,5,3,5,7].forEach((n,i)=>bar(pitch(n),i*.09,.8,.06)),sea:()=>{if(ready()){hush(1.7,250,900,.2);hush(1.5,220,700,.13,1.1)}},yarn:()=>[0,.1,.3,.4].forEach((t,i)=>bar(620+(i%2)*90,t,.06,.12)),bird:()=>{if(ready()){const t=ac.currentTime;[0,.13,.26,.5].forEach((d,i)=>osc(1250+i*70,t+d,.1,.06,1750+i*60))}},tile:()=>[196,247,294,392,494].forEach((f,i)=>bar(f,i*.032,1.1,.1)),night:()=>[7,5,8,7,3].forEach((n,i)=>bar(pitch(n),i*.24,1.1,.075))};
let signed=0;const sign=(id,always)=>{const now=Date.now();if(SIGNS[id]&&(always||now-signed>240000)){signed=now;SIGNS[id]()}};
