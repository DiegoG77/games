// Mamijong: tap two matching tiles that are free. Free means nothing on top and an open left or right side.
const Jong=(()=>{
const W={
en:{name:'Mamajong',card:(n,a)=>n?`Mahjong, level ${n+1}`:'Play mahjong',play:n=>'Play level '+n,on:n=>'Keep playing level '+n,stars:(a,b)=>`${a} of ${b} stars`,range:(a,b)=>`Levels ${a} to ${b}`,level:n=>'Level '+n,left:n=>n===1?'1 pair left':n+' pairs left',tip:'Tap a tile to hold it. The tray fits 4',full:'Tray’s full. Put one back',look:'No pairs here. Hold a tile',means:(c,m)=>`${c} means ${m}`,quad:'All four!',stuck:'Stuck! Free one side or the top',undo:'Undo',hint:'Hint',mix:'Mix',mixed:'Mixed!',none:'No pairs left! I mixed them for you',nice:['Nice!','Great!','Lovely!','Wow!','Amazing!','Unstoppable!'],combo:n=>'Combo x'+n,best:n=>'Your best: '+n,rec:'New best score!',title:n=>`Level ${n} complete!`,next:'Next level',again:'Play it again',list:'All levels',
 end:[['Tiles gone. You win.','Slow and steady. The tiles never saw it coming.','Done! Now try it for three stars.'],['So close to three stars. Not that I’m counting.','Two stars, zero tiles. Good trade.','Very nice. The third star is scared of you.'],['Three stars. Leave some for the sky.','Those tiles had a mother, Mom.','Perfect. I’m taking lessons from you.','Okay, who taught you this?','Three stars again? Save me one.']]},
es:{name:'Mamijong',card:(n,a)=>n?`Mahjong, nivel ${n+1}`:'Juega mahjong',play:n=>'Jugar nivel '+n,on:n=>'Seguir con el nivel '+n,stars:(a,b)=>`${a} de ${b} estrellas`,range:(a,b)=>`Niveles ${a} a ${b}`,level:n=>'Nivel '+n,left:n=>n===1?'Falta 1 par':`Faltan ${n} pares`,tip:'Toca una ficha para guardarla. Caben 4',full:'Bandeja llena. Regresa una',look:'No hay pares. Guarda una ficha',means:(c,m)=>`${c} quiere decir ${m}`,quad:'¡Las cuatro!',stuck:'¡Atorada! Libera un lado o arriba',undo:'Deshacer',hint:'Pista',mix:'Mezclar',mixed:'¡Mezcladas!',none:'Ya no había pares, así que te las mezclé',nice:['¡Bien!','¡Genial!','¡Qué bonito!','¡Guau!','¡Increíble!','¡Imparable!'],combo:n=>'Combo x'+n,best:n=>'Tu récord: '+n,rec:'¡Nuevo récord!',title:n=>`¡Nivel ${n} completo!`,next:'Siguiente nivel',again:'Jugarlo otra vez',list:'Todos los niveles',
 end:[['Adiós fichas. Ganaste.','Despacito pero segura. Ni la vieron venir.','¡Listo! Ahora a buscar las tres estrellas.'],['Casi tres estrellas. No es que las esté contando.','Dos estrellas, cero fichas. Buen negocio.','Muy bien. La tercera estrella te tiene miedo.'],['Tres estrellas. Déjale algunas al cielo.','Esas fichas tenían mamá, mamá.','Perfecto. Voy a tomar clases contigo.','A ver, ¿quién te enseñó?','¿Tres estrellas otra vez? Guárdame una.']]}};
const w=()=>W[s.lang],N=200;
if(!s.jong)s.jong={done:0,st:{},best:{}};if(s.jong.cur&&s.jong.cur.t.length<44)s.jong.cur=null;const J=()=>s.jong;

// ---------- The tile faces
const KINDS=Han.keys,art=Han.art,nameOf=k=>Han.label(k);

// ---------- Boards. A layer is a shape and a size; layers sit centered on each other, so odd and even sizes overlap by half a tile.
function shape(z){const m=/^([a-z])(\d)x(\d)$/.exec(z),t=m[1],c=+m[2],r=+m[3],a=[],mx=(c-1)/2,my=(r-1)/2;for(let y=0;y<r;y++)for(let x=0;x<c;x++){const dx=Math.abs(x-mx),dy=Math.abs(y-my),nx=dx/(mx||1),ny=dy/(my||1);
 if(t==='r'||t==='d'&&nx+ny<=1.25||t==='e'&&nx+ny<1.9||t==='c'&&(dx<=mx*.4||dy<=my*.4)||t==='o'&&(nx===1||ny===1)||t==='h'&&nx>=(1-ny)*.7-.01&&(ny>.3||nx<=1)||t==='v'&&nx<=Math.max(ny,.35)+.01||t==='b'&&ny<=Math.max(nx,.35)+.01||t==='t'&&nx<=(y+1.3)/r)a.push([2*(x-mx),2*(y-my)])}return a}
const SET=['r6x5 r4x3 r2x2','c7x7 r3x5 r2x3 r1x1','e6x6 r4x4 r2x2','r5x6 r4x4 r3x3 r1x1','b6x6 e5x4 r4x2 r2x1','v6x7 r4x5 r2x4 r2x2','d7x7 r5x3 r3x3 r2x2','r6x6 r4x4 r3x2 r1x1','e6x7 r4x5 r2x4 r1x2','o6x7 r5x4 r4x3 r2x2','t7x7 r4x5 r3x3 r2x1','e7x7 d5x5 r4x3 r2x2','r6x7 r4x5 r3x3 r1x1','c7x7 e5x5 r4x3 r2x2','r6x6 r5x5 r4x3 r2x2','e7x7 r5x5 r3x3 r2x2'];
const seeded=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let sorted=null;
function specOf(i){if(i<SET.length){sorted=sorted||[...SET].sort((a,b)=>tiles(a).length+3*a.split(' ').length-tiles(b).length-3*b.split(' ').length);return sorted[i]}for(let a=0;;a++){const z=made(i,a),n=tiles(z).length;const lo=i%5===4?48:Math.min(78,60+i*.18);if(n>=lo&&n<=lo+(i%5===4?16:20)||a>400&&n>=44)return z}}
function made(i,a){const r=seeded(i*7919+3+a*104729),p=a=>a[Math.floor(r()*a.length)],rest=i%5===4;const c=rest?p([5,6]):p([6,6,7]),h=rest?p([5,6]):p([6,7,7]),l=[p(['r','e','d','c','b','v','t','o','h'])+c+'x'+h];let e=c,b=h;const L=rest?3:i<60?p([3,4]):p([3,4,5]);for(let k=1;k<L;k++){e=Math.max(1,e-p([1,2,2]));b=Math.max(1,b-p([1,2,2]));l.push((e>3&&b>3?p(['r','e','d','c']):'r')+e+'x'+b)}return l.join(' ')}
const under=(a,b)=>Math.abs(a.x-b.x)<2&&Math.abs(a.y-b.y)<2;
const board=i=>tiles(specOf(i));
function tiles(spec){const T=[];spec.split(' ').forEach((z,k)=>{for(const[x,y]of shape(z)){const t={x,y,z:0};if(k){const o=T.filter(o=>under(o,t));if(o.length)t.z=Math.max(...o.map(o=>o.z))+1}T.push(t)}});
 if(T.length%2){const top=T.filter(t=>!T.some(o=>o.z>t.z&&under(o,t))).sort((a,b)=>b.z-a.z||Math.abs(a.x)+Math.abs(a.y)-Math.abs(b.x)-Math.abs(b.y))[0];T.splice(T.indexOf(top),1)}return T}
const isFree=(t,T)=>{let l=false,r=false;for(const o of T){if(o===t)continue;if(o.z===t.z+1&&under(o,t)||o.z>t.z&&under(o,t))return false;if(o.z===t.z&&Math.abs(o.y-t.y)<2){if(o.x===t.x-2||o.x<t.x&&o.x>t.x-2)l=true;if(o.x===t.x+2||o.x>t.x&&o.x<t.x+2)r=true}}return!(l&&r)};
// Take the full board apart two free tiles at a time, and give each two the same face: so there is always a way through.
function fill(T,pairs){for(let a=0;a<150;a++){let L=[...T];const k=[...pairs].sort(()=>Math.random()-.5),out=[];while(L.length){const f=L.filter(t=>isFree(t,L));if(f.length<2)break;const z=Math.max(...f.map(t=>t.z));f.sort((p,q)=>(q.z-p.z)*.45+Math.random()-.5);const A=f[0],B=f[1+Math.floor(Math.random()*Math.min(f.length-1,5))];out.push([A,B,k[out.length]]);L=L.filter(t=>t!==A&&t!==B)}if(!L.length){for(const[A,B,x]of out)A.k=B.k=x;return true}}return false}
// How many different faces a level uses. Few faces means a match is always close by.
// Mostly four of a kind: then it matters which two she takes first.
const kindsOf=(i,p)=>Math.min(KINDS.length,Math.ceil(p*(i%5===4?.62:.54)));
// How tricky is a deal? Play it blindly a few times and see how often that gets stuck, and how few pairs are open.
function tricky(T,runs){const n=T.length,id=new Map(T.map((t,j)=>[t,j])),up=[],lf=[],rt=[];T.forEach((t,j)=>{up[j]=[];lf[j]=[];rt[j]=[];for(const o of T){if(o===t)continue;if(o.z>t.z&&under(o,t))up[j].push(id.get(o));if(o.z===t.z&&Math.abs(o.y-t.y)<2){if(o.x<t.x&&o.x>=t.x-2)lf[j].push(id.get(o));if(o.x>t.x&&o.x<=t.x+2)rt[j].push(id.get(o))}}});
 let stuck=0,open=0,seen=0;for(let r=0;r<runs;r++){const on=Array(n).fill(true);let left=n;while(left){const m={},ps=[];for(let j=0;j<n;j++){if(!on[j]||up[j].some(k=>on[k])||lf[j].some(k=>on[k])&&rt[j].some(k=>on[k]))continue;const a=m[T[j].k]=m[T[j].k]||[];for(const k of a)ps.push([k,j]);a.push(j)}if(!ps.length){stuck++;break}open+=ps.length;seen++;const[a,b]=ps[Math.floor(Math.random()*ps.length)];on[a]=on[b]=false;left-=2}}return stuck/runs*10-open/seen}
function deal(i){const T=board(i),p=T.length/2,n=kindsOf(i,p),tries=i%5===4?3:i<10?5:8;let best=null,top=-99;
 for(let a=0;a<tries;a++){const pool=Han.pool(n,Math.random,Math.min(.75,.3+i*.03)),pairs=[...Array(p)].map((_,j)=>pool[j%n]),C=T.map(t=>({...t}));if(!fill(C,pairs))continue;const v=tricky(C,12);if(v>top){top=v;best=C}}
 if(!best){best=T;T.forEach((t,j)=>{t.z=0;t.x=(j%6)*2-5;t.y=Math.floor(j/6)*2-6});fill(T,[...Array(p)].map((_,j)=>KINDS[j%n]))}
 return best.map((t,j)=>({...t,id:j}))}


// ---------- One game. Tapped tiles wait in a tray with room for four; two that match crack together.
let G=null,el={},token=0,comboT=0,talk=0,U={w:50,h:64,dx:3,dy:7,ox:0,oy:0};
const WINDOW=12000,HOLD=4,live=()=>G.t.filter(t=>!G.gone.includes(t.id)&&!G.hold.includes(t.id)),byId=i=>G.t.find(t=>t.id===i);
const goal=()=>G.t.length/2*100,marks=()=>[0,goal()*.8,goal()],starsFor=()=>{const m=marks();return G.score>=m[2]?3:G.score>=m[1]?2:1};
const keep=()=>{J().cur=G;save()};
// Games saved before the tiles became characters, or before the tray
function fresh_(g){{const k=Han.fix(g.t.map(t=>t.k));g.t.forEach((t,i)=>{t.k=k[i]})}if(!g.hold){g.hold=[];g.undo=[]}if(g.t.some(t=>t.k[0]!=='h')){const old=[...new Set(g.t.map(t=>t.k))],nu=Han.pool(old.length,Math.random,.4);for(const t of g.t)t.k=nu[old.indexOf(t.k)]}return g}
function start(i,fresh){const c=J().cur;token++;comboT=0;talk=0;if(!fresh&&c&&c.i===i&&c.gone.length<c.t.length)G=fresh_(c);else G={i,t:deal(i),gone:[],hold:[],undo:[],score:0,helps:0};G.combo=0;G.last=null;keep();key=[0,2,4,5,7][i%5];show('jong');$('name').textContent=w().level(i+1);lay();draw(true);tipNow();play.deal();if(Themes.check())setTimeout(()=>Themes.reveal(),700)}
function lay(){const b=$('jb'),T=G.t,X=T.map(t=>t.x),Y=T.map(t=>t.y),Z=Math.max(...T.map(t=>t.z)),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y),c=(x1-x0)/2+1,r=(y1-y0)/2+1;const bw=b.clientWidth-10,bh=b.clientHeight-10;let v=Math.min(80*U_(),(bw-Z*2-4)/c);v=Math.min(v,(bh-(Z+1)*v*.12)/(r*1.27));U.w=v;U.h=v*1.27;U.dx=v*.05;U.dy=v*.12;const W_=c*U.w+Z*U.dx,H=r*U.h+(Z+1)*U.dy;U.ox=(b.clientWidth-W_)/2-x0/2*U.w;U.oy=(b.clientHeight-H)/2-y0/2*U.h+Z*U.dy;b.style.setProperty('--w',U.w+'px');b.style.setProperty('--h',U.h+'px');b.style.setProperty('--d',U.dy+'px')}
const at=t=>[U.ox+t.x/2*U.w+t.z*U.dx,U.oy+t.y/2*U.h-t.z*U.dy];
// Where a tile is right now: center and width
const spot=id=>{const k=G.hold.indexOf(id);if(k>=0)return Mah.dock($('jtray'),$('jb'),k);const[x,y]=at(byId(id));return{x:x+U.w/2,y:y+U.h/2,w:U.w}};
function put(id,from){const e=el[id],p=spot(id),h=G.hold.includes(id),t=byId(id);e.classList.toggle('held',h);e.classList.remove('glow');e.style.setProperty('--w',p.w+'px');e.style.setProperty('--h',p.w*1.27+'px');e.style.left=p.x-p.w/2+'px';e.style.top=p.y-p.w*1.27/2+'px';e.style.zIndex=h?8000:Math.round(t.z*1000+(t.y+20)*20-t.x);if(from)Mah.hop(e,from,p)}
function draw(drop){const b=$('jb');b.querySelectorAll('.jt:not(.fly)').forEach(e=>e.remove());el={};for(const t of G.t){if(G.gone.includes(t.id))continue;const e=document.createElement('button');e.type='button';e.className='jt';e.dataset.id=t.id;e.innerHTML=`<i>${art(t.k)}</i>`;b.append(e);el[t.id]=e;put(t.id);
  if(drop)anim(e,[{transform:'translateY(-40px) scale(1.15)',opacity:0},{transform:'translateY(3px)',opacity:1,offset:.75},{transform:'none',opacity:1}],{duration:320,delay:t.z*140+(t.y+8)*14+(t.x+8)*8,fill:'backwards'})}status()}
function status(){const L=live(),n=L.length+G.hold.length;for(const t of L){const f=isFree(t,L),e=el[t.id];e.classList.toggle('no2',!f);e.setAttribute('aria-label',nameOf(t.k));e.setAttribute('aria-disabled',!f)}for(const i of G.hold){el[i].classList.remove('no2');el[i].setAttribute('aria-label',nameOf(byId(i).k))}
 $('jtray').classList.toggle('hot',G.hold.length>2);$('jleft').textContent=w().left(n/2);$('jscore').textContent=G.score;const m=marks(),full=m[2]*1.04;$('jfill').style.width=Math.min(100,G.score/full*100)+'%';
 m.forEach((v,i)=>{const e=$('jbar').children[i+1],on=G.score>=v&&G.score>0;e.style.left=[0,m[1]/full*100,m[2]/full*100][i]+'%';if(on&&!e.classList.contains('on')&&i&&G.gone.length)setTimeout(()=>{boing(e);play.streak()},420);e.classList.toggle('on',on)});
 $('jundo').disabled=!G.undo.length;$('jundo').textContent=w().undo;$('jhint').textContent=w().hint;$('jmix').textContent=w().mix}
const say=m=>{$('jtip').textContent=m};
function tipNow(){say(G.i||G.gone.length||G.hold.length?'':w().tip)}
const open_=()=>[...G.hold.map(byId),...live().filter((t,_,L)=>isFree(t,L))];
function pairs(){const m={};for(const t of open_())(m[t.k]=m[t.k]||[]).push(t);return Object.values(m).filter(a=>a.length>1)}
const unglow=()=>$('jb').querySelectorAll('.glow').forEach(e=>e.classList.remove('glow'));
function pick(id){const t=byId(id),e=el[id];if(!e||G.gone.includes(id))return;const h=G.hold.indexOf(id);
 if(h>=0){const f=spots();G.hold.splice(h,1);G.undo=G.undo.filter(u=>u.h!==id);keep();play.back();settle(f);return}
 if(!isFree(t,live())){play.stuck();shiver(e);if(talk++<3)say(w().stuck);return}
 const mate=G.hold.find(x=>byId(x).k===t.k);if(mate!==undefined){match(mate,id);return}
 if(G.hold.length>=HOLD){play.warn();shiver($('jtray'));shiver(e);say(w().full);return}
 const f=spots();G.hold.push(id);G.undo.push({h:id});keep();play.tray(G.hold.length);settle(f);say('');after()}
const spots=()=>{const o={};for(const i in el)o[i]=spot(+i);return o};
function settle(from){for(const i in el)put(+i,from[i]);status()}
// Nothing matches? Say what to do next; the tray or a mix always finds a way on
function after(){if(!live().length&&!G.hold.length||pairs().length)return;if(G.hold.length>=HOLD){say(w().full);play.warn();boing($('jmix'))}else say(w().look)}
function match(a,b){const now=Date.now(),r=token,A=el[a],B=el[b],k=byId(b).k,hinted=B.classList.contains('glow'),pa=spot(a),pb=spot(b),from=spots();unglow();G.combo=now<comboT?G.combo+1:1;comboT=now+WINDOW;const c=G.combo,quad=G.last===k,pts=(hinted?50:100+Math.min(5,c-1)*10)+(quad?100:0);G.last=quad?null:k;
 G.hold=G.hold.filter(x=>x!==a&&x!==b);G.undo=G.undo.filter(u=>u.h!==a&&u.h!==b);G.gone.push(a,b);G.undo.push({m:[a,b],pts});G.score+=pts;delete el[a];delete el[b];keep();
 const bd=$('jb');let mx=(pa.x+pb.x)/2,my=Math.max(pb.y*.7,U.h*.8);mx=Math.max(U.w*1.25,Math.min(bd.clientWidth-U.w*1.25,mx));my=Math.min(bd.clientHeight-U.h*.7,my);
 const done=!live().length&&!G.hold.length;settle(from);say(Han.say(k,w().means));
 Mah.slam({e:A,...pa},{e:B,...pb},mx,my,U.w,U.h).then(()=>{if(r!==token||$('jong').hidden){A.remove();B.remove();return}Mah.smash({board:bd,shake:$('jbin'),score:$('jscore'),x:mx,y:my,pts,c,two:[A,B],H_:U.h,combo:w().combo,nice:w().nice,quad:quad?w().quad:''});if(done)setTimeout(()=>{if(r===token)win()},720);else setTimeout(()=>{if(r===token&&!pairs().length)after()},650)})}
function mix(){if(live().length+G.hold.length<2)return;unglow();G.combo=0;comboT=0;G.last=null;G.undo=[];G.score=Math.max(0,G.score-50);say(w().mixed);G.helps++;
 const away=i=>{const p=spot(+i);return`translate(${$('jb').clientWidth/2-p.x}px,${$('jb').clientHeight/2-p.y}px) scale(.7) rotate(${R(-40,40)}deg)`},old=Object.entries(el).map(([i,e])=>anim(e,[{transform:'none'},{transform:away(i)}],{duration:230,fill:'forwards'}));G.hold=[];const L=live(),p=[],m={};for(const t of L){m[t.k]=(m[t.k]||0)+1;if(m[t.k]%2===0)p.push(t.k)}
 if(!fill(L,p)){const c=Math.min(6,Math.ceil(Math.sqrt(L.length)*1.1)),rows=Math.ceil(L.length/c);L.forEach((t,j)=>{t.z=0;t.x=(j%c)*2-c+1;t.y=Math.floor(j/c)*2-rows+1});fill(L,p)}
 keep();play.mix();const r=token;Promise.all(old).then(()=>{if(r!==token||$('jong').hidden)return;draw();for(const[i,e]of Object.entries(el))anim(e,[{transform:away(i)},{transform:'none'}],{duration:330,easing:'cubic-bezier(.2,1.3,.4,1)'})})}
function win(){const i=G.i,n=starsFor(),old=J().best[i]||0,rec=G.score>old&&old>0;J().st[i]=Math.max(J().st[i]||0,n);J().best[i]=Math.max(old,G.score);J().done=Math.max(J().done,i+1);J().cur=null;save();
 Mah.finale({i,n,score:G.score,best:J().best[i],rec,t:w(),last:i+1>=N,next:()=>start(i+1,true),again:()=>start(i,true),list:home})}
function home(){token++;const c=J().cur;Mah.map({name:w().name,N,done:J().done,st:J().st,mid:c&&(c.gone.length||c.hold?.length)&&c.gone.length<c.t.length?c.i:-1,t:w(),start})}
$('jbar').insertAdjacentHTML('beforeend',[0,1,2].map(()=>`<span>${Mah.STAR}</span>`).join(''));$('jtray').innerHTML='<i></i>'.repeat(HOLD);
Mah.touch($('jb'),pick);
// A hint: a pair, or else the tile that would open one
$('jhint').onclick=()=>{unglow();G.combo=0;comboT=0;const p=pairs().sort((a,b)=>b[0].z+b[1].z-a[0].z-a[1].z)[0];let s_=p?p.slice(0,2):null;
 if(!s_&&G.hold.length<HOLD){const L=live(),o=open_();let best=null;for(const t of L.filter(t=>isFree(t,L))){const M=L.filter(x=>x!==t),nu=M.filter(x=>!isFree(x,L)&&isFree(x,M)),v=nu.filter(x=>o.some(y=>y!==t&&y.k===x.k)||x.k===t.k).length*10+nu.length;if(!best||v>best[1])best=[t,v]}s_=best&&[best[0]]}
 if(!s_){play.warn();say(w().full);boing($('jmix'));return}G.helps++;play.hint();for(const t of s_){el[t.id].classList.add('glow');boing(el[t.id].firstChild)}};
$('jmix').onclick=()=>mix();
$('jundo').onclick=()=>{const u=G.undo.pop();if(!u)return;const f=spots();G.combo=0;comboT=0;G.last=null;say('');play.back();if(u.h!==undefined){G.hold=G.hold.filter(x=>x!==u.h);keep();settle(f);return}G.gone=G.gone.filter(x=>!u.m.includes(x));G.score=Math.max(0,G.score-u.pts);keep();draw();for(const i of u.m)anim(el[i],[{transform:'scale(1.6)',opacity:0},{transform:'none',opacity:1}],{duration:240})};
$('play5').onclick=()=>$('rules5').close();$('rules5').onclose=()=>document.activeElement?.blur?.();
let turned=0;addEventListener('resize',()=>{clearTimeout(turned);const f=()=>{if(!$('jong').hidden&&G&&live().length){lay();draw()}};f();turned=setTimeout(f,350)});
return{home,start,card:()=>[w().name,w().card(J().done)],N,W,specOf,tiles,board,deal,isFree,under,kindsOf,state:()=>({G,pairs:G?pairs().map(p=>p.map(t=>t.id)):[]})}})();
