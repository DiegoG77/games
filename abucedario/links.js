// Abulinks / Abuvínculos: sixteen words, four hidden groups of four. Seven tries.
const Links=(()=>{
const LIVES=7;
const W={en:{name:'Abulinks',short:'Links',about:'Sixteen words hide four groups of four. What do they have in common?',start:'Pick 4 words that go together',more:n=>n===1?'Pick 1 more':`Pick ${n} more`,ready:'Ready? Tap Check',check:'Check',mix:'Mix',clear:'Clear',hint:'Hint',away:'So close! 3 of the 4 go together',nope:'Not a group. Try again',tried:'You already tried those',good:['Got it!','Nice!','Yes!','Beautiful!'],look:x=>`One of the groups is “${x}”`,nohint:'No hints left',tries:n=>n===1?'1 try left':n+' tries left',won:'All four!',lost:'So close!',lv:n=>`Level ${n} complete!`,perfect:'Perfect, no mistakes',miss:n=>n===1?'1 mistake':n+' mistakes',
 end:['Everything’s connected. Especially you and winning.','I put traps in there. You stepped over all of them.','You think like the puzzle. Should I worry?','Four for four. Show-off.','That last group took me a whole day.'],
 sad:['That one was mean. Blame me, not you.','Even I get stuck on that one, and I have the answers.','The puzzle got lucky.']},
es:{name:'Abuvínculos',short:'Vínculos',about:'Dieciséis palabras esconden cuatro grupos de cuatro. ¿Qué tienen en común?',start:'Elige 4 palabras que vayan juntas',more:n=>n===1?'Elige 1 más':`Elige ${n} más`,ready:'¿Listo? Toca Revisar',check:'Revisar',mix:'Mezclar',clear:'Borrar',hint:'Pista',away:'¡Casi! 3 de las 4 van juntas',nope:'No es un grupo. Prueba otra vez',tried:'Esas ya las probaste',good:['¡Eso!','¡Muy bien!','¡Sí!','¡Qué bonito!'],look:x=>`Uno de los grupos es “${x}”`,nohint:'Ya no hay pistas',tries:n=>n===1?'Queda 1 intento':`Quedan ${n} intentos`,won:'¡Los cuatro!',lost:'¡Casi!',lv:n=>`¡Nivel ${n} completo!`,perfect:'Perfecto, sin errores',miss:n=>n===1?'1 error':n+' errores',
 end:['Todo está conectado. Sobre todo tú y ganar.','Puse trampas. Las brincaste todas.','Piensas igual que el juego. ¿Me preocupo?','Cuatro de cuatro. Presumido.','Ese último grupo me tomó un día entero.'],
 sad:['Ese estuvo malvado. Échame la culpa a mí.','Hasta yo me atoro en ese, y tengo las respuestas.','El juego tuvo suerte.']}};
const w=()=>W[s.lang];
const ICON='<svg viewBox="0 0 104 104" aria-hidden="true"><rect width="104" height="104" rx="22" fill="#e8734a"/><g><rect x="13" y="14" width="36" height="16" rx="6" fill="#ffe07a"/><rect x="55" y="14" width="36" height="16" rx="6" fill="#ffe07a"/><rect x="13" y="35" width="36" height="16" rx="6" fill="#fff"/><rect x="55" y="35" width="36" height="16" rx="6" fill="#cdb2f3"/><rect x="13" y="56" width="36" height="16" rx="6" fill="#cdb2f3"/><rect x="55" y="56" width="36" height="16" rx="6" fill="#fff"/><rect x="13" y="77" width="78" height="16" rx="6" fill="#9fdcc0"/></g></svg>';

// ---------- Making a puzzle
const data={};
function bank(l){if(data[l])return data[l];const c=GROUPS[l].c.map(([t,n,ws,al])=>({t,n,w:ws.split(' '),all:new Set((ws+' '+al).trim().split(' '))})),apart=new Set(GROUPS[l].x.split(' '));return data[l]={c,tier:[1,2,3,4].map(t=>c.map((_,i)=>i).filter(i=>c[i].t===t)),apart:(a,b)=>apart.has(a<b?a+'-'+b:b+'-'+a)}}
// In how many ways can these sixteen words be split over the four groups? We want exactly one.
function answers(words,cats){const m=words.map(x=>cats.map((c,i)=>c.all.has(x)?i:-1).filter(i=>i>=0)).sort((a,b)=>a.length-b.length),left=[4,4,4,4];let n=0;const go=i=>{if(n>1)return;if(i===m.length){n++;return}for(const k of m[i])if(left[k]){left[k]--;go(i+1);left[k]++}};go(0);return n}
function make(l,mode,n){const B=bank(l),r=rng(n*7919+(mode==='d'?5e6:11)+(l==='es'?77:0)),easy=mode==='e'&&n<4;
 // the two trickier groups go round in turn, so none comes back before the others have had their go
 const turn=(t,salt)=>{const T=B.tier[t-1],c=Math.floor(n/T.length);return mixed(T,rng(salt+c*31+(mode==='d'?400:0)+(l==='es'?9:0)))[(n%T.length+T.length)%T.length]};
 // and the other two come from a dozen or so that change with every puzzle
 const some={};for(const t of[1,2,3]){const T=mixed(B.tier[t-1],rng(300+t+(mode==='d'?50:0))),a=n*(t+2)%T.length;some[t]=[...T,...T].slice(a,a+(t===3?12:15))}
 let best=null,top=-1;const want=easy?1:1+Math.floor(r()*3);const hard=turn(easy?3:4,easy?51:17),third=turn(easy?2:3,29);
 for(let a=0;a<260;a++){const q=[hard];const add=t=>{for(let k=0;k<30;k++){const T=some[t],i=T[Math.floor(r()*T.length)];if(!q.includes(i)&&!q.some(j=>B.apart(i,j))){q.push(i);return true}}return false};
  if(a<200&&!B.apart(third,hard)&&third!==hard)q.push(third);else if(!add(easy?2:3))continue;if(!add(easy?1:2)||!add(1))continue;
  const cats=q.map(i=>B.c[i]),used=new Set(),g=[];const traps=x=>cats.filter(c=>c.all.has(x)).length;let ok=true;
  for(const c of cats){const p=mixed(c.w.filter(x=>!used.has(x)),r).sort((x,y)=>(traps(y)-traps(x))*(r()<.8?1:0));const four=[];for(const x of p){if(four.length<4&&!used.has(x)){four.push(x);used.add(x)}}if(four.length<4){ok=false;break}g.push(four)}
  if(!ok)continue;const words=g.flat();if(answers(words,cats)!==1)continue;const h=words.filter(x=>traps(x)>1).length,v=Math.min(h,want)+r()*.5;if(v>top){top=v;best=cats.map((c,i)=>({t:c.t,n:c.n,w:g[i]})).sort((x,y)=>x.t-y.t);best.traps=h}if(top>=want)break}
 return best}

// ---------- Playing
let G=null,daily=false,sel=[],tok=0,busy_=false;const M=()=>Hub.mem('links');
const cap=x=>x[0].toUpperCase()+x.slice(1).replace(/_/g,' ');
function start(how){daily=how==='d';const m=M(),day=clock().day,old=daily?m.day:m.cur;tok++;
 if(old&&(daily?old.n===day:old.n===how))G=old;else{const n=daily?day:how,p=make(s.lang,daily?'d':'e',n);G={n,g:p.map(x=>[x.n,x.w]),o:mixed(p.flatMap(x=>x.w),Math.random),got:[],miss:0,tried:[],hint:2,told:[],on:0};if(daily)m.day=G;else m.cur=G;save()}
 busy_=false;sel=[];show('links');$('name').textContent=daily?w().name:Hub.w().lv(G.n+1);key=[2,0,5,3][G.n%4];draw();play.deal();[...$('lkb').children].forEach((e,i)=>anim(e,[{transform:'translateY(26px) scale(.7)',opacity:0},{transform:'translateY(-3px) scale(1.03)',opacity:1,offset:.7},{transform:'none'}],{duration:320,delay:i*28,fill:'backwards'}))}
const left=()=>G.o.filter(x=>!G.got.some(k=>G.g[k][1].includes(x)));
const barHTML=(k,cls='')=>`<div class="lkg t${k} ${cls}"><b>${G.g[k][0]}</b><span>${G.g[k][1].map(cap).join(', ')}</span></div>`;
function draw(){const b=$('lkb');b.innerHTML=G.got.map(k=>barHTML(k)).join('')+left().map(x=>`<button type="button" class="lkt${sel.includes(x)?' s':''}" data-w="${x}" aria-pressed="${sel.includes(x)}"><i>${cap(x)}</i></button>`).join('');for(const e of b.querySelectorAll('.lkt i'))fit_(e);status()}
// Long words break in two, after a vowel near the middle, so they never have to be tiny
function halves(x){const V=c=>/[aeiouáéíóúü]/i.test(c);let best=0,d=99;for(let i=3;i<x.length-2;i++){const p=x[i-1],n=x[i],m=x[i+1],ok=V(p)&&!V(n)&&V(m)||!V(p)&&!V(n)&&!/^([csptw]h|ck|ll|rr|[bcdfgpt][rl])$/i.test(p+n);if(ok&&Math.abs(i-x.length/2)<d){d=Math.abs(i-x.length/2);best=i}}return best?x.slice(0,best)+'-<br>'+x.slice(best):x}
function fit_(e){const W_=e.parentNode.clientWidth,x=e.textContent,go=()=>{let z=Math.min(W_*.25,34);e.style.fontSize=z+'px';for(let i=0;i<14&&e.scrollWidth>W_-6;i++){z*=.95;e.style.fontSize=z+'px'}return z};if(go()<15.500*U_()&&x.length>7){e.innerHTML=halves(x);go()}}
function status(){const t=w(),n=LIVES-G.miss;$('lkh').innerHTML=[...Array(LIVES)].map((_,i)=>`<i class="${i<n?'':'x'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21C5 16 2 12.500 2 8.500A5.500 5.500 0 0 1 12 5.500 5.500 5.500 0 0 1 22 8.500C22 12.500 19 16 12 21z"/></svg></i>`).join('');$('lkh').setAttribute('aria-label',t.tries(n));$('lkc').textContent=t.check;$('lkc').disabled=sel.length!==4;$('lkm').textContent=t.mix;$('lkx').textContent=t.clear;$('lkx').disabled=!sel.length;$('lkq').innerHTML=`${t.hint} <u>${G.hint||'+'}</u>`;$('lkq').classList.toggle('none',!G.hint);
 if(!busy_)say(sel.length?sel.length===4?t.ready:t.more(4-sel.length):G.told.length&&!G.got.includes(G.told[G.told.length-1])?t.look(G.g[G.told[G.told.length-1]][0]):t.start)}
function say(m,cls=''){const e=$('lkw');if(e.textContent===m&&e.className===cls)return;e.className=cls;e.textContent=m;if(cls)boing(e)}
const tile=x=>$('lkb').querySelector(`[data-w="${CSS.escape(x)}"]`);
$('lkb').addEventListener('click',e=>{const b=e.target.closest('.lkt');if(!b||busy_)return;const x=b.dataset.w,i=sel.indexOf(x);if(i>=0){sel.splice(i,1);play.back()}else{if(sel.length===4){shiver(b);play.stuck();return}sel.push(x);play.pop(sel.length)}b.classList.toggle('s',i<0);b.setAttribute('aria-pressed',i<0);anim(b.firstChild,[{transform:'none'},{transform:i<0?'scale(1.14)':'scale(.9)'},{transform:'none'}],{duration:190});status()});
$('lkx').onclick=()=>{if(busy_||!sel.length)return;sel=[];play.back();draw()};
// Tiles slide to their new places
function glide(change,ms=420){const was=new Map([...$('lkb').querySelectorAll('.lkt')].map(e=>[e.dataset.w,e.getBoundingClientRect()]));change();draw();return Promise.all([...$('lkb').querySelectorAll('.lkt')].map(e=>{const a=was.get(e.dataset.w),b=e.getBoundingClientRect();if(!a)return;const dx=a.left-b.left,dy=a.top-b.top;return dx||dy?anim(e,[{transform:`translate(${dx}px,${dy}px)`},{transform:'none'}],{duration:ms,easing:'cubic-bezier(.3,1.25,.5,1)'}):0}))}
$('lkm').onclick=()=>{if(busy_)return;play.mix();glide(()=>{const f=G.o.filter(x=>!left().includes(x));G.o=[...f,...mixed(left(),Math.random)];save()})};
$('lkq').onclick=()=>{if(busy_)return;const k=[0,1,2,3].find(k=>!G.got.includes(k)&&!G.told.includes(k)),m=G.told.findLast(k=>!G.got.includes(k));if(k===undefined&&m===undefined)return;const pick=()=>{G.on=1;sel=G.g[m][1].slice(0,G.pick[m]);save();play.hint();draw();say(w().look(G.g[m][0]),'tip');sel.forEach((x,i)=>boing(tile(x),i*60))};if(k===undefined){G.pick=G.pick||{};if(G.pick[m]===3)return pick();Owe.ask(()=>{G.pick[m]=(G.pick[m]||1)+1;pick()});return}if(!G.hint){Owe.ask(()=>{G.hint++;$('lkq').click()});return}G.hint--;G.told.push(k);G.on=1;save();play.hint();sel=[];draw();say(w().look(G.g[k][0]),'tip');burst($('lkw'),10)};
$('lkc').onclick=()=>{if(busy_||sel.length!==4)return;const t=w(),r=tok,four=[...sel],id=[...four].sort().join();if(G.tried.includes(id)){play.wrong();say(t.tried);four.forEach(x=>shiver(tile(x)));return}
 busy_=true;G.on=1;const k=G.g.findIndex(g=>four.every(x=>g[1].includes(x)));
 // a little drum roll: the four hop one after the other
 four.sort((a,b)=>left().indexOf(a)-left().indexOf(b)).forEach((x,i)=>{anim(tile(x),[{transform:'none'},{transform:'translateY(-13px) scale(1.05)'},{transform:'none'}],{duration:240,delay:i*110});setTimeout(()=>{if(r===tok)play.pop(i)},i*110)});
 setTimeout(()=>{if(r!==tok||$('links').hidden)return;k>=0?hit(k,four):miss(four,id)},640)};
function miss(four,id){const t=w(),near=G.g.some(g=>four.filter(x=>g[1].includes(x)).length===3);G.tried.push(id);G.miss++;save();play.wrong();const i=LIVES-G.miss,h=$('lkh').children[i];four.forEach(x=>shiver(tile(x)));const r=tok;
 anim(h,[{transform:'none'},{transform:'scale(1.7)',offset:.3},{transform:'scale(.2) rotate(40deg)',opacity:0}],{duration:460}).then(()=>{if(r!==tok)return;busy_=false;status();say(near?t.away:t.nope,near?'close':'');if(G.miss>=LIVES)lose()});burst(h,10)}
async function gather(k){const r=tok,four=G.g[k][1],top=left().slice(0,4);
 // first the four swap into the top row...
 await glide(()=>{const L=left(),done=G.o.filter(x=>!L.includes(x));G.o=[...done,...four,...L.filter(x=>!four.includes(x))]},380);if(r!==tok)return;void top;
 // ...then they close up into one bar
 const a=four.map(tile),q=a.map(e=>e.getBoundingClientRect()),mid=(q[0].left+q[3].right)/2;a.forEach(e=>e.classList.add('t'+k));await Promise.all(a.map((e,i)=>anim(e,[{transform:'none'},{transform:`translateX(${(mid-(q[i].left+q[i].right)/2)*.5}px) scale(1.06)`}],{duration:170,easing:'ease-in'})));if(r!==tok)return;
 G.got.push(k);sel=[];save();draw();const bar_=$('lkb').children[G.got.length-1];play.clack(G.got.length+1);play.word(G.got.length-1);navigator.vibrate?.(12);
 anim(bar_,[{transform:'scale(.6,.8)',filter:'brightness(1.5)'},{transform:'scale(1.06,1.1)',offset:.45},{transform:'scale(.98)',offset:.75},{transform:'none'}],{duration:420});burst(bar_,26);anim($('lkb'),[0,4,-3,2,0].map(y=>({transform:`translateY(${y}px)`})),{duration:200});await new Promise(z=>setTimeout(z,calm.matches?0:420))}
async function hit(k,four){const r=tok;await gather(k);if(r!==tok||$('links').hidden)return;busy_=false;
 if(G.got.length===4){end_(true);return}say(w().good[G.got.length-1],'yes');setTimeout(()=>{if(r===tok&&!busy_&&!sel.length)status()},1500);if(G.got.length===3&&0)void four}
async function lose(){const r=tok;busy_=true;say(w().lost);play.miss();await new Promise(z=>setTimeout(z,900));for(const k of[0,1,2,3]){if(G.got.includes(k))continue;if(r!==tok||$('links').hidden)return;await gather(k)}if(r===tok)end_(false)}
function end_(won){const r=tok,g=G,day=daily,t=w();busy_=true;g.end=won?1:2;Hub.score('links',day,g.n);say(won?t.won:t.lost,won?'yes':'');if(won){play[day?'big':'win']();[...$('lkb').children].forEach((e,i)=>anim(e,[{transform:'none'},{transform:'translateY(-12px) scale(1.03)'},{transform:'none'}],{duration:380,delay:i*110}));if(!day&&sky())cannons(g.miss?60:100,.15)}
 const html=`<div class="lkend">${g.g.map((_,k)=>barHTML(k,'pp')).join('')}</div>`,L=won?t.end:t.sad,go=()=>{if(r!==tok||$('links').hidden)return;Hub.finish('links',{daily:day,title:won?day?t.won:t.lv(g.n+1):t.lost,line:L[Math.floor(Math.random()*L.length)],html,note:g.miss?t.miss(g.miss):t.perfect})};
 setTimeout(()=>{if(r!==tok||$('links').hidden)return;if(day&&won)party(streak(Hub.key('links')),[...'abu']).then(go);else go()},won?1300:900)}
addEventListener('resize',()=>{if(!$('links').hidden&&!busy_)draw()});
Hub.add('links',{name:()=>w().name,short:()=>w().short,about:()=>w().about,icon:ICON,screen:'links',rules:'rules7',start:h=>{start(h);if(G.got.length===4){busy_=true;say(G.end===2?w().lost:w().won,'yes')}else if(G.miss>=LIVES)lose()}});
return{start,make,bank,answers,LIVES,state:()=>({G,sel,busy_,daily})}})();
