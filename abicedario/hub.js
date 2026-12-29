// What the newer puzzle games share: a seeded dice, the daily-or-endless question, and the screen at the end.
const rng=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const mixed=(a,r)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const Hub=(()=>{
const W={en:{day:'Today’s puzzle',did:'Done today',see:'See it again',end:'Endless',play:n=>'Play level '+n,on:n=>'Keep playing level '+n,back:'Menu',next:'Next level',more:'Keep playing, level '+0,go:n=>'Play level '+n,menu:'Menu',lv:n=>'Level '+n,again:'Try it again'},
es:{day:'El juego de hoy',did:'Listo por hoy',see:'Verlo otra vez',end:'Sin fin',play:n=>'Jugar nivel '+n,on:n=>'Seguir con el nivel '+n,back:'Menú',next:'Siguiente nivel',go:n=>'Jugar nivel '+n,menu:'Menú',lv:n=>'Nivel '+n,again:'Intentar otra vez'}};
const w=()=>W[s.lang],games={};
if(!s.x)s.x={};
// Each game keeps, for each language: levels done, the level in progress and today's puzzle in progress
const mem=k=>{const g=s.x[k]=s.x[k]||{};return g[s.lang]=g[s.lang]||{n:0,cur:null,day:null}};
const key=k=>k+'-'+s.lang;
// A game says: its name, icon, screen, rules, start(mode) with 'd' or a level number
const add=(k,g)=>{games[k]=g;const c=$('g_'+k),d=$('d_'+k);c.insertAdjacentHTML('afterbegin',g.icon);d.insertAdjacentHTML('afterbegin',g.icon);c.onclick=()=>choose(k);d.onclick=()=>start(k,'d');const b=$(g.rules).querySelector('.playb');b.onclick=()=>$(g.rules).close();$(g.rules).onclose=()=>document.activeElement?.blur?.()};
// The two first dailies borrow the pictures of their games
for(const[a,b]of[['d1','g1'],['d2','g2']])$(a).prepend($(b).querySelector('svg').cloneNode(true));
let now=null;
function choose(k){now=k;const g=games[k],t=w(),m=mem(k),ok=doneToday(key(k)),n=m.n+1,going=m.cur&&m.cur.n===m.n&&m.cur.on;$('pkh').textContent=g.name();$('pki').innerHTML=g.icon;$('pks').textContent=g.about();
 const d=$('pkd');d.className=ok?'ok':'';d.querySelector('b').textContent=t.day;d.querySelector('small').textContent=ok?t.did+'. '+t2().fresh(clock().left):t2().streak(streak(key(k)));
 const e=$('pke');e.querySelector('b').textContent=going?t.on(n):t.play(n);e.querySelector('small').textContent=t.end;$('pkb').textContent=t.back;if(!$('pick').open)$('pick').showModal()}
const start=(k,how)=>{const g=games[k];if($('pick').open)$('pick').close();g.start(how);s.xm=s.xm||{};if(!s.xm[k]){s.xm[k]=true;save();$(g.rules).showModal()}};
$('pkd').onclick=()=>start(now,'d');$('pke').onclick=()=>start(now,mem(now).n);$('pkb').onclick=()=>$('pick').close();
// The end. o: title, line (gets signed), html (whatever the game shows), won, daily
let over=null;
function finish(k,o){over={k,...o};const t=w(),m=mem(k);$('fnh').textContent=o.title;$('fnx').innerHTML=o.html||'';$('fnp').textContent=by(o.line);$('fns').textContent=o.daily?t2().streak(streak(key(k)))+'. '+t2().fresh(clock().left)+'.':o.note||'';$('fns').hidden=!$('fns').textContent;
 $('fnn').hidden=!!o.sp&&!o.sp.next;$('fnn').textContent=o.sp?o.sp.next||'':o.won===false&&!o.daily?t.again:o.daily?t.go(m.n+1):t.next;$('fnm').textContent=t.menu;$('fin').showModal();const a=[...$('fnx').querySelectorAll('.pp')];a.forEach((e,i)=>anim(e,[{transform:'scale(.3)',opacity:0},{transform:'scale(1.12)',opacity:1},{transform:'none'}],{duration:320,delay:150+i*70,fill:'backwards'}))}
$('fnn').onclick=()=>{const o=over;$('fin').close();if(o.sp)return o.sp.go();o.won===false&&!o.daily?o.retry():start(o.k,mem(o.k).n)};$('fnm').onclick=()=>{$('fin').close();menu()};$('fin').addEventListener('cancel',e=>{e.preventDefault();$('fnm').click()});
// Counting it: the streak for a daily, the next level for the rest
const score_=(k,daily,day)=>{const m=mem(k);if(daily)keepStreak(key(k),day);else{m.n++;m.cur=null}save()};
return{add,mem,key,choose,start,finish,score:score_,w,games,rules:()=>{for(const k in games)if(!$(games[k].screen).hidden)return $(games[k].rules)},
 cards:()=>{for(const k in games){const g=games[k],c=$('g_'+k),d=$('d_'+k);c.querySelector('b').textContent=g.name();c.querySelector('small').textContent=g.sub?g.sub():w().lv(mem(k).n+1);const ok=doneToday(key(k));d.className=ok?'ok':'';d.querySelector('b').textContent=g.short();d.querySelector('u').textContent=streak(key(k))||'0';d.querySelector('em').textContent=ok?'✓':t2().today;d.setAttribute('aria-label',g.short()+', '+t2().streak(streak(key(k)))+', '+(ok?t2().did:t2().today))}}}})();
