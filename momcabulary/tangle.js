// Mamitangle / Enredamá: every letter on the board belongs to a hidden word, and all the words share a theme.
const Tangle=(()=>{
const C=6,Rw=8,N=48;
const W={en:{name:'Momtangle',short:'Tangle',about:'Find the hidden words. They share a secret theme, and they use every letter.',clue:'The clue',count:(a,b)=>`${a} of ${b} words`,start:'Slide across letters that touch',gold:'Golden word!',good:['Found it!','Nice one!','There it is!','Sharp eyes!','Lovely!'],extra:n=>n?`Real word! ${n} more for a hint`:'Real word! You earned a hint',short_:'Too short. 4 letters or more',no:'Not a word I know',twice:'You already found that one',near:'That fits, but it’s not in here today',hint:'Hint',none:'Or find 3 other words and get one for free.',shown:'These letters make a word',order:'Follow the line',done:'All untangled!',lv:n=>`Level ${n} complete!`,hints:n=>n===0?'No hints used':n===1?'1 hint used':n+' hints used',
 end:['Every single letter. Show-off.','I tangled it for an hour. You took five minutes.','Not a knot left.','You’d find a needle in a haystack and then sew with it.','The alphabet called. It gives up.','Those words were hiding from me, too.']},
es:{name:'Enredamá',short:'Enredo',about:'Encuentra las palabras escondidas. Comparten un tema secreto y usan todas las letras.',clue:'La pista',count:(a,b)=>`${a} de ${b} palabras`,start:'Desliza el dedo por letras que se tocan',gold:'¡Palabra dorada!',good:['¡Ahí está!','¡Qué ojo!','¡Muy bien!','¡Bonita!','¡La encontraste!'],extra:n=>n?`¡Sí existe! ${n} más y ganas una pista`:'¡Sí existe! Ganaste una pista',short_:'Muy corta. 4 letras o más',no:'Esa no la conozco',twice:'Esa ya la encontraste',near:'Queda con el tema, pero hoy no está',hint:'Pista',none:'O encuentra otras 3 palabras y te doy una gratis.',shown:'Estas letras forman una palabra',order:'Sigue la línea',done:'¡Todo desenredado!',lv:n=>`¡Nivel ${n} completo!`,hints:n=>n===0?'Sin usar pistas':n===1?'1 pista':n+' pistas',
 end:['Todas las letras. Presumida.','Yo tardé una hora en enredarlo. Tú, cinco minutos.','No quedó ni un nudo.','Encuentras una aguja en un pajar y hasta coses con ella.','Habló el abecedario. Dice que se rinde.','A mí también se me escondían.']}};
const w=()=>W[s.lang];
const ICON='<svg viewBox="0 0 104 104" aria-hidden="true"><rect width="104" height="104" rx="22" fill="#5b3f9e"/><path d="M24 26L52 26L80 52L52 78L24 78" fill="none" stroke="#f6b02c" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/><g fill="#fff"><circle cx="24" cy="26" r="12"/><circle cx="52" cy="26" r="12"/><circle cx="80" cy="52" r="12"/><circle cx="52" cy="78" r="12"/><circle cx="24" cy="78" r="12"/></g><g fill="#b9a6ea"><circle cx="80" cy="26" r="7"/><circle cx="24" cy="52" r="7"/><circle cx="52" cy="52" r="7"/><circle cx="80" cy="78" r="7"/></g></svg>';

// ---------- Building a board. One winding line visits all 48 cells without crossing itself; the words are laid along it.
const near=[...Array(N)].map((_,a)=>{const o=[];for(let b=0;b<N;b++){const x=Math.abs(a%C-b%C),y=Math.abs((a/C|0)-(b/C|0));if(b!==a&&x<2&&y<2)o.push(b)}return o});
const ek=(a,b)=>a<b?a*N+b:b*N+a;
function wind(r){let p=[];for(let y=0;y<Rw;y++)for(let x=0;x<C;x++)p.push(y*C+(y%2?C-1-x:x));const E=new Set();for(let i=1;i<N;i++)E.add(ek(p[i-1],p[i]));
 const crosses=(a,b)=>{const ax=a%C,bx=b%C,ay=a/C|0,by_=b/C|0;return ax!==bx&&ay!==by_&&E.has(ek(ay*C+bx,by_*C+ax))};
 return{step(n){for(let k=0;k<n;k++){if(r()<.5)p.reverse();const e=p[N-1],v=near[e],b=v[Math.floor(r()*v.length)],i=p.indexOf(b);if(i>=N-2)continue;const cut=ek(p[i],p[i+1]);E.delete(cut);if(crosses(e,b)){E.add(cut);continue}E.add(ek(e,b));p=[...p.slice(0,i+1),...p.slice(i+1).reverse()]}return p}}}
const spans=c=>{const x=c.map(a=>a%C),y=c.map(a=>a/C|0);return x.includes(0)&&x.includes(C-1)||y.includes(0)&&y.includes(Rw-1)};
// Every way to spell a word on the board, as sets of cells
function ways(L,word,max=2){const out=new Set(),u=[];const go=(c,i)=>{if(out.size>=max||L[c]!==word[i])return;u.push(c);if(i===word.length-1)out.add([...u].sort((a,b)=>a-b).join());else for(const b of near[c])if(!u.includes(b))go(b,i+1);u.pop()};for(let c=0;c<N;c++)go(c,0);return out.size}
function pickWords(list,sum,r){for(let a=0;a<300;a++){const o=[];let left=sum;for(const x of mixed(list,r)){if(x.length<=left&&left-x.length!==1&&left-x.length!==2&&left-x.length!==3&&!o.some(y=>y.includes(x)||x.includes(y))){o.push(x);left-=x.length;if(!left)return o}}}return null}
function make(lang,ti,seed){const r=rng(seed),[name,clue,gold,ws]=themes_(lang,ti),G=plain(gold),list=ws.split(' ');
 for(let a=0;a<8;a++){const words=pickWords(list,N-G.length,r);if(!words)return null;const line=wind(r);line.step(900);
  for(let b=0;b<60;b++){const p=line.step(40);
   // where along the line would the golden word reach from side to side, with whole words before it?
   const at=[];for(let i=0;i+G.length<=N;i++)if(spans(p.slice(i,i+G.length)))at.push(i);if(!at.length)continue;
   let o=null;for(let k=0;k<24&&!o;k++){const m=mixed(words,r);let sum=0;for(let j=0;j<=m.length;j++){if(at.includes(sum)){o=[...m.slice(0,j),G,...m.slice(j)];break}sum+=m[j]?.length}}if(!o)continue;
   let i=0;const cells=o.map(x=>p.slice(i,i+=x.length)),L=[];o.forEach((x,k)=>{if(r()<.5)cells[k]=cells[k].reverse();[...x].forEach((ch,j)=>{L[cells[k][j]]=ch})});if(o.filter(x=>ways(L,x)>1).length>(b<20?1:b<40?2:4))continue;return{ti,clue,gold,name,L:L.join(''),w:o.map((x,k)=>[x,cells[k]]).sort((a,b)=>(b[0]===G)-(a[0]===G))}}}
 return null}
const themes_=(lang,ti)=>typeof ti==='string'?Fiesta.thread(ti,lang):THREADS[lang][ti];
const plain=x=>x.toLowerCase().normalize('NFD').replace(/(n)\u0303/g,'ñ').replace(/[\u0300-\u036f]/g,'').replace(/ /g,'');
// Which theme comes up when: a fresh shuffle every time all of them have been used. The dailies have a shuffle of their own.
function themeOf(lang,mode,n){const T=THREADS[lang].length,c=Math.floor(n/T),o=mixed([...Array(T).keys()],rng((mode==='d'?9001:77)+c*131+(lang==='es'?7:0)));return o[(n%T+T)%T]}
const puzzle=(lang,mode,n)=>{for(let k=0;k<40;k++){const p=make(lang,k<3?themeOf(lang,mode,n):(themeOf(lang,mode,n)+k)%THREADS[lang].length,n*2654435+(mode==='d'?1e6:5)+(lang==='es'?333:0)+k*97);if(p)return p}};

// ---------- Words that count as extra
const LONG={};function words(){if(!LONG[s.lang]){const o=new Set();let p='';for(const m of(s.lang==='es'?LONG_ES:LONG_EN).matchAll(/(\d)([a-zñ]*)/g)){p=p.slice(0,+m[1])+m[2];o.add(p)}LONG[s.lang]=o}return LONG[s.lang]}
const real=x=>words().has(x)||SHORT[s.lang].has(x)||OK[s.lang].has(x);

// ---------- Playing
let G=null,daily=false,special=null,sel=[],drag=false,moved=false,tok=0,cells=[],busy_=false;
const M=()=>Hub.mem('tangle'),keep=()=>{save()};
function start(how){daily=how==='d';special=how?.sp||null;const m=special?Fiesta.mem(special):M(),day=clock().day,old=daily?m.day:m.cur;tok++;
 if(special){if(!m.tangle){let p=null;for(let k=0;k<60&&!p;k++)p=make(s.lang,special.id,special.y*31+k*97);m.tangle={n:0,...p,got:[],extra:[],hints:3,used:0,lit:null,on:0}}G=m.tangle;keep()}else if(old&&(daily?old.n===day:old.n===how))G=old;else{const p=puzzle(s.lang,daily?'d':'e',daily?day:how);G={n:daily?day:how,...p,got:[],extra:[],hints:3,used:0,lit:null,on:0};if(daily)m.day=G;else m.cur=G;keep()}
 busy_=false;sel=[];show('tangle');$('name').textContent=special?special.n[s.lang==='es'?1:0]:daily?w().name:Hub.w().lv(G.n+1);key=[0,3,5,2,7][G.ti%5||0];build();play.deal()}
function build(){$('tgl').textContent=w().clue;$('tgt').textContent=G.clue;const b=$('tgb');b.innerHTML='<svg id="tgs" viewBox="0 0 60 80" aria-hidden="true"></svg>'+[...G.L].map((c,i)=>`<button type="button" class="tc" data-i="${i}"><i>${c}</i></button>`).join('');cells=[...b.querySelectorAll('.tc')];cells.forEach((e,i)=>anim(e,[{transform:'scale(0)',opacity:0},{transform:'scale(1.12)',opacity:1,offset:.7},{transform:'none'}],{duration:300,delay:(i%C+(i/C|0))*24,fill:'backwards'}));paint();say(G.got.length?'':w().start)}
const pt=i=>[(i%C)*10+5,(i/C|0)*10+5];
const lineOf=(c,cls)=>c.length?`<polyline class="${cls}" points="${c.map(i=>pt(i).join()).join(' ')}"/>`:'';
function paint(){const own={};G.w.forEach(([x,c],k)=>{if(G.got.includes(k))c.forEach(i=>{own[i]=k?'f':'g'})});const lit=G.lit!==null&&!G.got.includes(G.lit)?G.w[G.lit][1]:[];
 cells.forEach((e,i)=>{e.className='tc'+(own[i]?' '+own[i]:'')+(sel.includes(i)?' s':'')+(lit.includes(i)?' l':'')+(G.follow&&i===lit[0]?' a':'')});
 $('tgs').innerHTML=G.got.map(k=>lineOf(G.w[k][1],k?'f':'g')).join('')+(G.follow&&lit.length?lineOf(lit,'h'):'')+lineOf(sel,'s');
 $('tgc').textContent=w().count(G.got.length,G.w.length);$('tgd').innerHTML=G.w.map((_,k)=>`<i class="${G.got.includes(k)?k?'f':'g':''}"></i>`).join('');
 $('tgh').innerHTML=`<b>${w().hint}</b><u>${G.hints||'+'}</u>`;$('tgh').classList.toggle('none',!G.hints);$('tge').innerHTML=[0,1,2].map(i=>`<i class="${i<G.extra.length%3?'on':''}"></i>`).join('')}
let saying=0;function say(m,cls=''){const e=$('tgw');clearTimeout(saying);e.className=cls;e.textContent=m}
const typed_=()=>{const x=sel.map(i=>G.L[i]).join('');say(x,x?'big':'');if(!x)say(w().start)};
function hit(e){const r=$('tgb').getBoundingClientRect(),u=r.width/C,x=(e.clientX-r.left)/u,y=(e.clientY-r.top)/u,cx=Math.floor(x),cy=Math.floor(y);if(cx<0||cy<0||cx>=C||cy>=Rw)return-1;const tight=sel.length&&drag?.43:.5;return Math.hypot(x-cx-.5,y-cy-.5)<=tight||!sel.length?cy*C+cx:-1}
const free=i=>!G.got.some(k=>G.w[k][1].includes(i));
function add_(i){sel.push(i);play.pop(sel.length-1);typed_();paint();anim(cells[i].firstChild,[{transform:'none'},{transform:'scale(1.32)'},{transform:'none'}],{duration:190})}
function down(i){moved=false;if(busy_||i<0||!free(i))return;const at=sel.indexOf(i);if(sel.length&&at===sel.length-1){drag=false;submit();return}if(at>=0){sel=sel.slice(0,at+1);play.back();typed_();paint();drag=true;return}if(sel.length&&near[sel[sel.length-1]].includes(i)){add_(i);drag=true;return}sel=[];add_(i);drag=true}
function move(i){if(!drag||i<0||i===sel[sel.length-1]||!free(i))return;if(sel.length>1&&i===sel[sel.length-2]){sel.pop();moved=true;play.back();typed_();paint();return}if(sel.includes(i)||!near[sel[sel.length-1]].includes(i))return;moved=true;add_(i)}
function up(){if(!drag)return;drag=false;if(moved&&sel.length>1)submit()}
const B=$('tgb');B.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button)return;e.preventDefault();wake();try{B.setPointerCapture(e.pointerId)}catch{}down(hit(e))});
B.addEventListener('pointermove',e=>{if(!drag)return;for(const q of e.getCoalescedEvents?.()||[e])move(hit(q))});B.addEventListener('pointerup',up);B.addEventListener('pointercancel',()=>{drag=false;sel=[];if(G){paint();say('')}});
B.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;e.preventDefault();down(+e.target.dataset.i);drag=false});
function fail(m){const c=[...sel];play.wrong();say(m);c.forEach(i=>shiver(cells[i].firstChild));busy_=true;setTimeout(()=>{busy_=false;sel=[];paint()},300)}
function submit(){const x=sel.map(i=>G.L[i]).join(''),t=w();G.on=1;const k=G.w.findIndex(([a],i)=>a===x&&!G.got.includes(i));if(k>=0){found(k);return}
 if(x.length<4){if(x.length<2){sel=[];paint();say(t.start);return}fail(t.short_);return}if(G.extra.includes(x)){fail(t.twice);return}
 if(!real(x)&&!themes_(s.lang,G.ti)[3].split(' ').includes(x)){fail(t.no);return}
 G.extra.push(x);const n=G.extra.length%3,themed=themes_(s.lang,G.ti)[3].split(' ').includes(x);if(!n)G.hints++;keep();play.extra();say(themed&&n?t.near:t.extra(n?3-n:0));const c=[...sel];sel=[];paint();c.forEach((i,j)=>anim(cells[i].firstChild,[{transform:'none'},{transform:'translateY(-8px)'},{transform:'none'}],{duration:260,delay:j*30}));const d=$('tge').children[n?n-1:2];boing(d);burst(d,8);if(!n){boing($('tgh'));burst($('tgh'),14)}}
function found(k){const r=tok,[x,c]=G.w[k];G.got.push(k);if(G.lit===k){G.lit=null;G.follow=0}sel=[];const done=G.got.length===G.w.length;busy_=true;keep();paint();say(k?`${x.toUpperCase()}. ${w().good[Math.floor(Math.random()*5)]}`:`${G.gold}. ${w().gold}`,k?'yes':'gold');
 const l=$('tgs').querySelectorAll('polyline')[G.got.length-1],len=l.getTotalLength?.()||60;l.style.strokeDasharray=len;anim(l,[{strokeDashoffset:len},{strokeDashoffset:0}],{duration:90*c.length*(k?.6:.8)}).then(()=>{l.style.strokeDasharray=''});
 c.forEach((i,j)=>{anim(cells[i],[{transform:'none'},{transform:`scale(${k?1.22:1.38}) rotate(${j%2?-6:6}deg)`,offset:.4},{transform:'scale(.94)',offset:.75},{transform:'none'}],{duration:k?360:520,delay:j*(k?45:70)});setTimeout(()=>{if(r===tok&&!$('tangle').hidden)play.land(j%8)},j*(k?45:70))});
 setTimeout(()=>{if(r!==tok||$('tangle').hidden)return;busy_=false;if(!k){play.word(3);if(sky()){const q=B.getBoundingClientRect(),m=c.map(i=>cells[i].getBoundingClientRect());m.forEach((a,j)=>{if(j%2===0)bloom(a.left+a.width/2,a.top+a.height/2,10,j*.05)});void q}}else burst(cells[c[c.length>>1]],16);if(done)win()},c.length*(k?45:70)+160)}
$('tgh').onclick=()=>{if(busy_||!G)return;sel=[];if(G.lit!==null&&!G.got.includes(G.lit)&&G.follow){say(w().order);return}if(!G.hints){paint();Owe.ask(()=>{G.hints++;$('tgh').click()},w().none);return}
 if(G.lit!==null&&!G.got.includes(G.lit)){if(G.follow)return;G.follow=1;say(w().order)}else{const o=G.w.map((_,k)=>k).filter(k=>k&&!G.got.includes(k));G.lit=o.length?o.sort((a,b)=>G.w[a][0].length-G.w[b][0].length)[0]:0;G.follow=0;say(w().shown)}
 G.hints--;G.used++;G.on=1;keep();play.hint();paint();G.w[G.lit][1].forEach((i,j)=>anim(cells[i],[{transform:'none'},{transform:'scale(1.25)'},{transform:'none'}],{duration:320,delay:j*(G.follow?110:0)}))};
function win(){const r=tok,g=G,sp=special,day=daily;busy_=true;sp?Fiesta.done(sp,'tangle'):Hub.score('tangle',day,g.n);say(w().done,'gold');play[day||sp?'big':'win']();cells.forEach((e,i)=>anim(e,[{transform:'none'},{transform:'translateY(-14px) scale(1.12)',offset:.4},{transform:'none'}],{duration:480,delay:120+(i%C+(i/C|0))*45}));if(!day&&sky())cannons((g.n+1)%10?60:110,.2);
 const html=`<div class="wchips">${g.w.map(([x],k)=>`<span class="pp ${k?'':'gold'}">${(k?x:g.gold).toUpperCase()}</span>`).join('')}</div>`,go=()=>{if(r!==tok||$('tangle').hidden)return;if(sp)return Fiesta.finish(sp,'tangle',html);Hub.finish('tangle',{daily:day,title:day?w().done:w().lv(g.n+1),line:w().end[Math.floor(Math.random()*w().end.length)],html,note:w().hints(g.used)})};
 setTimeout(()=>{if(r!==tok||$('tangle').hidden)return;if(day)party(streak(Hub.key('tangle')),[...g.gold.replace(/ /g,'')]).then(go);else go()},1250)}
Hub.add('tangle',{name:()=>w().name,short:()=>w().short,about:()=>w().about,icon:ICON,screen:'tangle',rules:'rules6',start:h=>{start(h);if(G.got.length===G.w.length){busy_=true;say(w().done,'gold')}}});
return{start,make,puzzle,themeOf,ways,spans,state:()=>({G,sel,busy_,daily}),down,cells:()=>cells}})();
