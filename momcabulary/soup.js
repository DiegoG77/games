// The menu, and the soup game: slide across 5 letters to fill a small crossword.
const S={
en:{menu:'Menu',g1:['Guess the word','Find the secret 5-letter word'],g2:['Mom’s Soup','Connect letters to make words'],love:'Made for Mom.',dh:'Daily puzzles',d1:'Word of the day',d2:'Soup of the day',d1s:'Word',d2s:'Soup',today:'Play',did:'Done today',streak:n=>n===1?'1-day streak':n?n+'-day streak':'No streak yet',fresh:m=>`New one in ${m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':'')}`,daydone:'Soup of the day complete!',daycheer:'Done for today. No peeking at tomorrow’s.',week:n=>`${n} days in a row? Not bad, Mom.`,cont:n=>'Play level '+n,range:(a,b)=>`Levels ${a} to ${b}`,back:'Earlier levels',fwd:'Later levels',level:n=>'Level '+n,of:(a,b)=>`Level ${a} of ${b}`,all:'All levels done!',choose:'Choose a level',words:n=>n+' words',locked:'Locked',done:'Done',play:'Play',
 count:(a,b)=>`${a} of ${b} words`,start:'Slide across the letters to make a word',clue:(c,n)=>`Hint: ${c} (${n} letters)`,hint:'Hint',free:'Free letter',learn:(a,b)=>`New word! ${a[0].toUpperCase()+a.slice(1)}: ${b.replace('___',a)}`,gave:'Fine, here’s one.',none:'Or find an extra word and get one for free.',
 short:'Too short. 3 letters or more.',bad:'That’s not in the soup. Try another!',twice:'You already found that one',bonus:'Sneaky! That’s an extra word. Have a free letter.',good:['Yum.','Tasty.','Ooh, good one.','Chef Mom.','Soup’s almost ready.'],
 title:n=>`Level ${n} complete!`,cheer:['Soup’s ready.','Too easy for you.','Okay, I see you, Mom.','I would be stuck by now.','Did you practice for this?','Save some words for me.','Are you even trying?','Someone’s on a roll.','Don’t let this go to your head.'],ten:n=>`${n} levels? Go to bed, Mom.`,last:'All 500?! Okay, you win. Call me.',next:'Next level',list:'All levels',help:'How to play',mix:'Mix the letters',clear:'Clear',ok:'Enter word'},
es:{menu:'Menú',g1:['Adivina la palabra','Encuentra la palabra secreta de 5 letras'],g2:['La sopa de mamá','Une letras para formar palabras'],love:'Hecho para mamá.',dh:'Juegos del día',d1:'Palabra del día',d2:'Sopa del día',d1s:'Palabra',d2s:'Sopa',today:'Jugar',did:'Listo por hoy',streak:n=>n===1?'Racha: 1 día':n?`Racha: ${n} días`:'Sin racha aún',fresh:m=>`Nueva en ${m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':'')}`,daydone:'¡Sopa del día completa!',daycheer:'Listo por hoy. No espíes la de mañana.',week:n=>`¿${n} días seguidos? Nada mal, mamá.`,cont:n=>'Jugar nivel '+n,range:(a,b)=>`Niveles ${a} a ${b}`,back:'Niveles anteriores',fwd:'Niveles siguientes',level:n=>'Nivel '+n,of:(a,b)=>`Nivel ${a} de ${b}`,all:'¡Todos los niveles listos!',choose:'Elige un nivel',words:n=>n+' palabras',locked:'Cerrado',done:'Listo',play:'Jugar',
 count:(a,b)=>`${a} de ${b} palabras`,start:'Desliza el dedo por las letras para formar una palabra',clue:(c,n)=>`Pista: ${c} (${n} letras)`,hint:'Pista',free:'Letra gratis',learn:(a,b)=>`¡Palabra nueva! ${a[0].toUpperCase()+a.slice(1)}: ${b[0].toLowerCase()+b.slice(1)}.`,gave:'Bueno, ahí te va una.',none:'O encuentra una palabra extra y te doy una gratis.',
 short:'Muy cortita. 3 letras o más.',bad:'Esa no está en la sopa. ¡Prueba otra!',twice:'Esa ya la encontraste',bonus:'¡Qué lista! Palabra extra. Ten una letra gratis.',good:['Qué rico.','Sabroso.','Uy, esa estuvo buena.','Chef mamá.','Ya casi está la sopa.'],
 title:n=>`¡Nivel ${n} completo!`,cheer:['Ya está la sopa.','Muy fácil para ti.','Ya te vi, mamá.','Yo ya me habría atorado.','¿Estuviste practicando?','Déjame unas palabras.','Ni te esforzaste, ¿verdad?','Vas volando.','No te me vayas a creer mucho.'],ten:n=>`¿${n} niveles? Ya vete a dormir, mamá.`,last:'¿¡Los 500!? Ya, ganaste. Llámame.',next:'Siguiente nivel',list:'Todos los niveles',help:'Cómo se juega',mix:'Mezclar las letras',clear:'Borrar',ok:'Enviar palabra'}};
const t2=()=>S[s.lang],all=()=>LEVELS[s.lang],me=()=>s.soup[s.lang],bx=()=>onDaily?s.soupd[s.lang]:me(),lev=()=>onDaily?nth(DAILIES[s.lang],bx().cur.day):all()[bx().cur.i];
let onDaily=false;
const SHORT={en:new Set((window.SHORT_EN||'').split(' ')),es:new Set((window.SHORT_ES||'').split(' '))};
const extraWord=x=>lev().bonus?.includes(x)||SHORT[s.lang].has(x)||OK[s.lang].has(x);
const calm=matchMedia('(prefers-reduced-motion:reduce)');
// How much bigger things are on this screen, and whether a tablet lies on its side
const U_=()=>+getComputedStyle(document.documentElement).getPropertyValue('--u')||1,flat=()=>innerWidth>=900&&innerHeight>=560&&innerWidth>innerHeight;
const anim=(e,f,o)=>calm.matches||!e.animate?Promise.resolve():e.animate(f,{duration:300,easing:'ease-out',...o}).finished.catch(()=>{});
const boing=(e,d=0)=>anim(e,[{transform:'scale(1)'},{transform:'scale(1.25)'},{transform:'scale(.94)'},{transform:'scale(1)'}],{duration:380,delay:d});
const shiver=e=>anim(e,[0,-9,9,-7,7,-3,0].map(x=>({transform:`translateX(${x}px)`})),{duration:420});

function show(id){for(const x of['menu','guess','levels','soup','sudoku','bridge','learn','jong','jmap','themes','tangle','links','cross','spin','trivia','geo','poker','pschool','chess','cats','buzz','tav','garden'].filter($))$(x).hidden=x!==id;
 const t=t2();document.documentElement.lang=s.lang;$('bar').hidden=id==='menu';$('hint').hidden=id!=='guess';$('help').hidden=id==='levels'||id==='learn'||id==='jmap'||id==='themes';
 if(id!=='garden')$('gplots').innerHTML='';$('home').lastChild.textContent=t.menu;$('help').setAttribute('aria-label',t.help);$('name').textContent=id==='guess'?isDaily()?t.d1:t.g1[0]:id==='soup'&&onDaily?t.d2:t.g2[0]}
let gifts=0;
function menu(){show('menu');const t=t2(),n=me().done,N=all().length;
 for(const b of $('seg').children)b.setAttribute('aria-pressed',b.dataset.l===s.lang);
 [[$('g1'),t.g1,T[s.lang].wins+': '+s.wins],[$('g2'),t.g2,n<N?t.of(n+1,N):t.all]].forEach(([b,x,m])=>{b.querySelector('b').textContent=x[0];b.querySelector('small').textContent=m});{const[a,m]=Sudoku.card();$('g3').querySelector('b').textContent=a;$('g3').querySelector('small').textContent=m}{const[a,m]=Abridge.card();$('g4').querySelector('b').textContent=a;$('g4').querySelector('small').textContent=m}{const[a,m]=Jong.card();$('g5').querySelector('b').textContent=a;$('g5').querySelector('small').textContent=m}{const[a,m]=Spin.card();$('g7').querySelector('b').textContent=a;$('g7').querySelector('small').textContent=m}{const[a,m,n]=Themes.card();$('g6').querySelector('b').textContent=a;$('g6').querySelector('small').textContent=m;$('g6n').hidden=!n;$('g6n').textContent=n}clearTimeout(gifts);gifts=setTimeout(()=>{if(!$('menu').hidden&&!document.querySelector('dialog[open]'))Themes.reveal()},500);
 $('love').textContent=by(t.love);soundLabel();noteCard();$('dh').textContent=t.dh;$('dn').textContent=t.fresh(clock().left);
 [['d1','guess-'],['d2','soup-']].forEach(([i,k])=>{const b=$(i),ok=doneToday(k+s.lang);b.className=ok?'ok':'';b.querySelector('b').textContent=t[i+'s'];b.querySelector('u').textContent=streak(k+s.lang);b.querySelector('em').textContent=ok?'✓':t.today;b.setAttribute('aria-label',t[i]+', '+t.streak(streak(k+s.lang))+', '+(ok?t.did:t.today))});Hub.cards();Garden.card();Fiesta.card();Night.homeCard();Chess.homeCard();Cats.homeCard();Tavern.homeCard();Big.homeCard();Buzz.homeCard();Home.paint()}
// Keeps the countdown right, and brings in the new dailies while the menu is open.
const fresh=()=>{if(!$('menu').hidden&&!document.hidden)menu()};setInterval(fresh,20000);document.addEventListener('visibilitychange',fresh);
$('seg').onclick=e=>{const b=e.target.closest('button');if(b){s.lang=b.dataset.l;save();menu()}};
$('home').onclick=()=>{if(!busy){Abridge.stop();menu()}};
$('g1').onclick=()=>{go(s.lang);if(!s.met)rules.showModal()};
$('g2').onclick=()=>levels();$('g3').onclick=()=>Sudoku.choose();$('g4').onclick=()=>Abridge.choose();$('g5').onclick=()=>Jong.home();$('g7').onclick=()=>Spin.home();
$('d1').onclick=()=>{go(s.lang,true);if(!s.met)rules.showModal()};$('d2').onclick=()=>start('d');
$('help').onclick=()=>(Hub.rules()||(!$('jong').hidden?$('rules5'):!$('spin').hidden?$('rules9'):!$('garden').hidden?$('rules10'):!$('poker').hidden?$('rules13'):!$('bridge').hidden?$('rules4'):!$('sudoku').hidden?$('rules3'):$('soup').hidden?rules:$('rules2'))).showModal();
$('play2').onclick=()=>$('rules2').close();$('rules2').onclose=()=>{s.met2=true;save();document.activeElement?.blur?.()};

// The level screen shows 50 levels at a time and opens at the one to play next.
const PAGE=50;let page=0;
function levels(){onDaily=false;show('levels');const t=t2(),d=me().done,N=all().length;$('lh').textContent=t.g2[0];$('lp').textContent=d<N?t.of(d+1,N):t.all;
 $('cont').hidden=d>=N;$('cont').textContent=t.cont(d+1);turn(Math.floor(Math.min(d,N-1)/PAGE));
 $('levels').scrollTop=0;if(d%PAGE>14&&d<N)$('list').children[d%PAGE].scrollIntoView({block:'center'})}
function turn(p){const t=t2(),d=me().done,N=all().length,last=Math.ceil(N/PAGE)-1;page=Math.max(0,Math.min(last,p));const a=page*PAGE;
 $('range').textContent=t.range(a+1,Math.min(N,a+PAGE));$('range').append(Object.assign(document.createElement('small'),{textContent:SOUPS[Math.min(SOUPS.length-1,page)][0][s.lang]}));$('back').disabled=!page;$('fwd').disabled=page===last;$('back').setAttribute('aria-label',t.back);$('fwd').setAttribute('aria-label',t.fwd);
 $('list').innerHTML=all().slice(a,a+PAGE).map((_,k)=>{const i=a+k;return`<button type="button" data-i="${i}" class="${i<d?'ok':i===d?'now':''}" aria-label="${t.level(i+1)}, ${i<d?t.done:i===d?t.play:t.locked}" ${i>d?'disabled':''}>${i+1}</button>`}).join('')}
$('back').onclick=()=>turn(page-1);$('fwd').onclick=()=>turn(page+1);
$('list').onclick=e=>{const b=e.target.closest('button');if(b)start(+b.dataset.i)};$('cont').onclick=()=>start(me().done);

let sel=[],order=[],spots=[],letters=[],cell={},aim=null,round=0,tapping=false;
const wordCells=w=>[...w[0]].map((_,i)=>(w[1]+(w[3]==='d'?i:0))+','+(w[2]+(w[3]==='a'?i:0)));
const entry=x=>lev().words.find(w=>w[0]===x);
const text=()=>sel.map(i=>lev().letters[i]).join('');
const tip=m=>{$('tip').textContent=m};
const rest=()=>tip(aim?t2().clue(aim[4],aim[0].length):t2().start);

function start(i){onDaily=i==='d';const m=bx(),c0=m.cur,day=clock().day,L=onDaily?nth(DAILIES[s.lang],day):all()[i];
 if(!c0||c0.l!==L.letters||c0.found.some(x=>!L.words.some(w=>w[0]===x))||(c0.v||0)!==(L.v||0)||(onDaily?c0.day!==day:c0.i!==i||c0.found.length===L.words.length))m.cur={i,day,l:L.letters,v:L.v||0,found:[],shown:[],bonus:[],free:3};save();round++;show('soup');
 const l=lev(),t=t2(),c=$('cells');aim=null;sel=[];tapping=false;cell={};c.innerHTML='';c.style.setProperty('--r',l.rows);c.style.setProperty('--k',l.cols);
 for(const w of l.words)wordCells(w).forEach((k,n)=>{if(cell[k])return;const e=document.createElement('i'),[y,x]=k.split(',');e.style.gridArea=`${+y+1}/${+x+1}`;c.append(e);cell[k]={e,ch:w[0][n]}});
 for(const k of m.cur.shown)fill(k,'free');for(const x of m.cur.found)for(const k of wordCells(entry(x)))fill(k,'on');
 for(const b of letters)b.remove();
 letters=[...l.letters].map((ch,n)=>{const b=document.createElement('button');b.type='button';b.className='l';b.textContent=ch;b.onclick=e=>{if(!e.detail)tap(n)};$('bowl').append(b);return b});
 order=letters.map((_,n)=>n);$('bowl').className=order.length>5?'six':'';place();pour(soupOf());key=[0,2,-1,1,3,-2,0,2,-1,1][soupOf()];play.pour();if(!onDaily)$('name').textContent=SOUPS[soupOf()][0][s.lang];$('clue').lastChild.textContent=t.hint;$('free').lastChild.textContent=t.free;
 $('mix').setAttribute('aria-label',t.mix);$('now').setAttribute('aria-label',t.clear);$('okw').setAttribute('aria-label',t.ok);
 tally();showSel();Object.values(cell).forEach(({e},n)=>anim(e,[{transform:'scale(0)'},{transform:'scale(1.1)'},{transform:'scale(1)'}],{delay:n*22,fill:'backwards'}));
 if(onDaily&&m.cur.found.length===l.words.length)panel();else if(!s.met2)$('rules2').showModal()}
function fill(k,c){const x=cell[k];x.e.textContent=x.ch;if(c==='on'||!x.e.className.includes('on'))x.e.className=c}
function tally(){const c=bx().cur,t=t2();$('lv').textContent=onDaily?t.streak(streak('soup-'+s.lang)):t.level(c.i+1);$('count').textContent=t.count(c.found.length,lev().words.length);
 $('free').querySelector('u').textContent=c.free||'+';$('free').classList.toggle('none',!c.free);$('free').setAttribute('aria-label',t.free+': '+c.free);
 $('cells').setAttribute('aria-label',lev().words.map(w=>c.found.includes(w[0])?w[0]:wordCells(w).map(k=>cell[k].e.textContent||'_').join(' ')).join(', '))}
function place(){order.forEach((n,p)=>{const a=-Math.PI/2+p*Math.PI*2/order.length,R=order.length>5?72:68,x=Math.cos(a)*R,y=Math.sin(a)*R;spots[n]=[116+x,116+y];letters[n].style.setProperty('--x',x+'px');letters[n].style.setProperty('--y',y+'px')})}
$('mix').onclick=()=>{play.mix();const was=order.join();do order=order.map(n=>[Math.random(),n]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);while(order.join()===was);place();rope();anim($('mix').firstChild,[{transform:'none'},{transform:'rotate(360deg)'}],{duration:450})};

// The letters picked so far, as a line in the bowl and a word above it.
function rope(p){$('rope').setAttribute('points',sel.map(i=>spots[i]).concat(p?[p]:[]).map(q=>q.join()).join(' '))}
let clearing=0;
function showSel(){clearTimeout(clearing);const P=$('pill'),n=sel.length,had=P.className?0:P.children.length;P.className='';P.hidden=!n;$('tip').hidden=!!n;$('now').hidden=$('okw').hidden=!(n&&tapping);
 P.replaceChildren(...[...text()].map(c=>{const e=document.createElement('span');e.textContent=c;return e}));
 letters.forEach((b,i)=>b.classList.toggle('in',sel.includes(i)));rope();if(!n)rest();else if(n>had){boing(P.lastChild);play.pop(n)}}
function drop(){sel=[];tapping=false;showSel()}
// A finished try stays above the bowl for a moment, while the letters are free again.
function leave(cls,m,wait,stay=2200){sel=[];tapping=false;const P=$('pill');P.className=cls;letters.forEach(b=>b.classList.remove('in'));rope();$('now').hidden=$('okw').hidden=true;
 clearTimeout(clearing);clearing=setTimeout(()=>{showSel();tip(m);clearing=setTimeout(rest,stay)},wait)}
const hit=e=>{const b=$('bowl').getBoundingClientRect(),k=232/b.width,x=(e.clientX-b.left)*k,y=(e.clientY-b.top)*k;return[letters.findIndex((_,i)=>Math.hypot(spots[i][0]-x,spots[i][1]-y)<36),[x,y]]};
function tap(i){tapping=true;if(sel.at(-1)===i)sel.pop();else if(!sel.includes(i))sel.push(i);if(!sel.length)tapping=false;showSel();if(sel.length===letters.length)tryWord()}
let drag=false,moved=false,lastHit=-1,first=-1;
$('bowl').onpointerdown=e=>{if(e.target.closest('#mix'))return;const[i]=hit(e);if(i<0)return;e.preventDefault();try{$('bowl').setPointerCapture(e.pointerId)}catch{}
 drag=true;moved=false;first=lastHit=i;if(!tapping){sel=[i];showSel()}};
$('bowl').onpointermove=e=>{if(!drag)return;const[i,p]=hit(e);
 if(i>=0&&i!==lastHit){lastHit=i;if(!moved){moved=true;if(tapping){tapping=false;sel=[first]}}
  if(sel.at(-2)===i)sel.pop();else if(!sel.includes(i))sel.push(i);showSel()}
 if(!tapping)rope(p)};
$('bowl').onpointerup=()=>{if(!drag)return;drag=false;if(moved){sel.length>1?tryWord():drop()}else if(tapping)tap(first);else{tapping=true;showSel()}};
$('bowl').onpointercancel=()=>{drag=false;drop()};
$('now').onclick=drop;$('okw').onclick=()=>tryWord();

function tryWord(){const x=text(),t=t2(),c=bx().cur,w=entry(x),P=$('pill');
 if(w&&!c.found.includes(x))return found(w,[...P.children].map(e=>e.getBoundingClientRect()));
 if(w){play.back();leave('',t.twice,500);wordCells(w).forEach((k,i)=>boing(cell[k].e,i*50));return}
 if(x.length>2&&extraWord(x)){if(c.bonus.includes(x)){play.back();leave('star',t.twice,500);shiver(P);return}
  c.bonus.push(x);c.free++;save();play.extra();const a=P.getBoundingClientRect();leave('star',by(t.bonus),650);boing(P);
  const r=round;fly('★',a,$('free').firstChild.getBoundingClientRect(),250,'var(--near)').then(()=>{if(r===round){tally();boing($('free').firstChild);burst($('free').firstChild,10)}});return}
 play.wrong();leave('bad',by(x.length<3?t.short:t.bad),620);shiver(P).then(()=>{if(P.className==='bad')[...P.children].forEach((e,i)=>anim(e,[{transform:'none',opacity:1},{transform:`translateY(40px) rotate(${i%2?25:-25}deg)`,opacity:0}],{duration:200,delay:i*15,fill:'forwards',easing:'ease-in'}))})}

function bit(cls,x,y,w,h){const e=document.createElement('div');e.className='bit '+cls;e.style.cssText=`width:${w}px;height:${h}px`;document.body.append(e);e.at=(dx,dy,z=1,o=1,q=0)=>({transform:`translate(${x+dx}px,${y+dy}px) scale(${z}) rotate(${q}deg)`,opacity:o});return e}
// One letter flies in a small arc from box a to box b.
function fly(ch,a,b,delay,bg){const w=34,e=bit('fly',a.left+a.width/2-w/2,a.top+a.height/2-w/2,w,w),dx=b.left+b.width/2-a.left-a.width/2,dy=b.top+b.height/2-a.top-a.height/2;e.textContent=ch;if(bg){e.style.background=bg;e.style.color='#2a1522'}
 return anim(e,[e.at(0,0),{...e.at(dx*.4,dy*.55-34,1.3),offset:.5},e.at(dx,dy,Math.max(.7,b.width/w))],{duration:480,delay,fill:'both',easing:'ease-in-out'}).then(()=>e.remove())}
function burst(el,n){if(calm.matches)return;const r=el.getBoundingClientRect(),C=['#f6b02c','#0b7a6f','#b5175e','#ee6c2f'];
 for(let i=0;i<n;i++){const z=6+Math.random()*7,e=bit('',r.left+r.width/2,r.top+r.height/2,z,z),a=Math.random()*6.28,d=30+Math.random()*(n>20?190:55);e.style.background=C[i%4];e.style.borderRadius=i%2?'50%':'2px';
  anim(e,[e.at(0,0),e.at(Math.cos(a)*d,Math.sin(a)*d-20,1,1,200),e.at(Math.cos(a)*d*1.1,Math.sin(a)*d+(n>20?240:40),.6,0,500)],{duration:n>20?1500:650}).then(()=>e.remove())}}

// Words whose letters are all on the board count as found, also when free letters or crossings finished them.
function sweep(){const c=bx().cur,open=new Set(c.shown);for(const x of c.found)for(const k of wordCells(entry(x)))open.add(k);
 return lev().words.filter(w=>!c.found.includes(w[0])&&wordCells(w).every(k=>open.has(k))).map(w=>(c.found.push(w[0]),w))}
function settle(ws,r){if(r!==round)return;for(const w of ws)wordCells(w).forEach((k,i)=>{fill(k,'on');boing(cell[k].e,i*45)});tally()}
function record(){const m=me(),c=bx().cur;if(c.found.length<lev().words.length)return null;if(onDaily)keepStreak('soup-'+s.lang,c.day);else m.done=Math.max(m.done,c.i+1);save();return c.i}
function found(w,from){const c=bx().cur,t=t2(),r=round;c.found.push(w[0]);const extra=sweep();if(aim&&c.found.includes(aim[0]))unaim();
 const end=record();save();w[5]?leave('',t.learn(w[0],w[4]),0,6000):leave('',by(t.good[Math.min(4,c.found.length-1)]),0);$('aloud').textContent=w[0];
 const ks=wordCells(w);Promise.all(ks.map((k,i)=>fly(w[0][i],from[i],cell[k].e.getBoundingClientRect(),i*70).then(()=>{if(r===round){fill(k,'on');boing(cell[k].e);play.land(i)}}))).then(()=>{if(r!==round)return;play.word(bx().cur?.found.length-1);burst(cell[ks[ks.length>>1]].e,14);settle(extra,r);tally();if(end!==null)finale(end,r)})}
function finale(i,r){Object.values(cell).forEach(({e},n)=>anim(e,[{transform:'none'},{transform:'translateY(-14px)'},{transform:'none'}],{duration:420,delay:300+n*35}));
 if(onDaily){setTimeout(()=>{if(r===round&&!$('soup').hidden)party(streak('soup-'+s.lang),lev().letters).then(()=>panel(i))},900);return}
 cheer(i);const n=i+1;setTimeout(n%50===0?play.soup:n%10===0?play.big:play.win,250);
 setTimeout(()=>{if(r!==round||$('soup').hidden)return;me().cur=null;save();panel(i);if(bits.length)top_($('sky'))},n%10?1500:2300)}
let doneBack=menu;
const face=tile=>{for(const e of $('done').querySelectorAll('.bowl'))e.style.display=e.classList.contains('tile')===tile?'':'none'};
function panel(i){doneBack=onDaily?menu:levels;face(false);const t=t2(),n=i+1,N=all().length,k=streak('soup-'+s.lang);
 $('dt').textContent=onDaily?t.daydone:t.title(n);$('dp').textContent=by(onDaily?k&&k%7===0?t.week(k):t.daycheer:n===N?t.last:n%10===0?t.ten(n):t.cheer[i%t.cheer.length]);
 const pot=!onDaily&&n%50===0&&n<N?SOUPS[n/50]:null;$('ds').hidden=!onDaily&&!pot;$('ds').textContent=pot?X[s.lang].fresh(pot[0][s.lang]):t.streak(k)+'. '+t.fresh(clock().left)+'.';
 $('more').hidden=onDaily||n===N;$('more').textContent=t.next;$('more').onclick=()=>{$('done').close('x');start(n)};$('tolist').textContent=onDaily?t.menu:t.list;$('done').showModal()}
$('tolist').onclick=()=>$('done').close();
$('done').onclose=()=>{if($('done').returnValue!=='x')doneBack();$('done').returnValue=''};

function unaim(){for(const k in cell)cell[k].e.classList.remove('aim');aim=null}
// Hint: what a missing word means. Another tap moves on to the next missing word.
$('clue').onclick=()=>{const ws=lev().words.filter(w=>!bx().cur.found.includes(w[0])).sort((a,b)=>a[0].length-b[0].length);if(!ws.length)return;
 const n=ws[(ws.indexOf(aim)+1)%ws.length];unaim();aim=n;play.hint();drop();wordCells(aim).forEach((k,i)=>{cell[k].e.classList.add('aim');boing(cell[k].e,i*60)});boing($('clue').firstChild)};
// Free letter: one random letter that is still missing.
$('free').onclick=()=>{const c=bx().cur,t=t2(),r=round;if(c.found.length===lev().words.length)return;
 if(!c.free){drop();Owe.ask(()=>{c.free++;$('free').click()},t.none);return}
 const open=new Set(c.shown);for(const x of c.found)for(const k of wordCells(entry(x)))open.add(k);
 const left=Object.keys(cell).filter(k=>!open.has(k)),k=left[Math.floor(Math.random()*left.length)];if(!k)return;
 c.free--;c.shown.push(k);const extra=sweep();if(aim&&c.found.includes(aim[0]))unaim();const end=record();save();tally();drop();tip(by(t.gave));play.gift();clearing=setTimeout(rest,2200);
 fly(cell[k].ch,$('free').firstChild.getBoundingClientRect(),cell[k].e.getBoundingClientRect(),0,'var(--near)').then(()=>{if(r!==round)return;fill(k,'free');boing(cell[k].e);burst(cell[k].e,10);settle(extra,r);if(end!==null)finale(end,r)})};

addEventListener('keydown',e=>{if($('soup').hidden||e.ctrlKey||e.metaKey||e.altKey||document.querySelector('dialog[open]'))return;
 if(e.key==='Enter'){if(sel.length&&!e.target.closest?.('button'))tryWord()}
 else if(e.key==='Backspace'){sel.pop();tapping=!!sel.length;showSel()}
 else if(e.key.length===1){const i=[...lev().letters].findIndex((c,n)=>c===e.key.toLowerCase()&&!sel.includes(n));if(i>=0)tap(i)}});
