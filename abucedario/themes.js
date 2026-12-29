// Theme packs. Ten new looks for the whole game, earned with mahjong levels, mahjong stars and daily streaks.
const Themes=(()=>{
const W={en:{name:'Themes',sub:(a,b)=>`${a} of ${b} yours`,head:(a,b)=>`You have ${a} of ${b} themes`,on:'Using it',use:'Use it',lv:n=>`Finish ${n} mahjong levels`,st:n=>`Earn ${n} mahjong stars`,dy:n=>`Do a daily puzzle ${n} days in a row`,prog:(a,b)=>`${a} of ${b}`,one:'New theme!',many:n=>n+' new themes!',go:'Use it now',see:'See my themes',later:'Later',lock:'Locked',
 say:['Fresh paint for the place. You earned it.','Redecorating? I’ll hold the ladder.','New look, same unbeatable Abu.','This one goes with your favorite chair.','You won it fair and square. Show it off.']},
es:{name:'Temas',sub:(a,b)=>`Tienes ${a} de ${b}`,head:(a,b)=>`Tienes ${a} de ${b} temas`,on:'En uso',use:'Usar',lv:n=>`Termina ${n} niveles de mahjong`,st:n=>`Gana ${n} estrellas en mahjong`,dy:n=>`Haz un juego del día ${n} días seguidos`,prog:(a,b)=>`${a} de ${b}`,one:'¡Tema nuevo!',many:n=>`¡${n} temas nuevos!`,go:'Usarlo ya',see:'Ver mis temas',later:'Después',lock:'Cerrado',
 say:['Pintura nueva para la casa. Te la ganaste.','¿Vas a remodelar? Yo te detengo la escalera.','Nuevo look, el mismo Abu invencible.','Este combina con tu sillón favorito.','Te lo ganaste a la buena. Presúmelo.']}};
const w=()=>W[s.lang];
// c: main, main at night, page, page at night, buttons, buttons at night, lines, right answer, daily cards, bridge table (2), mahjong table (2), tile backs
// slots: which three mahjong pictures this theme swaps for its own
const LIST=[
{id:'',n:['Classic','Clásico']},
{id:'rose',n:['The Library','La biblioteca'],need:['lv',2],c:'#7a2f22 #571f16 #faf5e9 #1c1613 #ece1c9 #3d2e26 #d2c3a2 #2f6b45 #ecd09a #2c6148 #173527 #7d5233 #472a17 #1f4468'},
{id:'lemon',n:['Coffee House','El café'],need:['dy',3],c:'#6b4226 #48290f #fbf5ea #1c1511 #ecdfcb #3d2f26 #d3bf9f #3d7247 #edcf95 #8a5a38 #4a2c18 #a8794a #5c3b20 #1f4468'},
{id:'tea',n:['Gone Fishing','De pesca'],need:['lv',5],c:'#2f6152 #1f453a #f4f7ef #131b18 #dfe8d9 #2a3a34 #b9cbb7 #2f7a4a #ecd09a #3d7f86 #1b474e #5b9099 #265057 #c0392b'},
{id:'kitten',n:['Classic Cars','Autos clásicos'],need:['lv',10],c:'#8f2f22 #651e14 #f8f5ee #1a1716 #e8e0d2 #383130 #cdc2ae #2f6b45 #e8c98a #55626d #2a343d #7d8a94 #3c4852 #7a2f22'},
{id:'lavender',n:['Jazz Club','Club de jazz'],need:['dy',7],c:'#3d3563 #2b2549 #f7f4ee #17151f #e5dfe8 #312d42 #c6bdcf #35704f #e8c46e #4a4275 #221d3d #6a5f94 #342c58 #b5822c'},
{id:'sea',n:['The Lighthouse','El faro'],need:['st',40],c:'#1d5f80 #154760 #f3f9fa #121c23 #dbe9ee #263945 #b3cbd4 #2b7350 #f0d193 #2f86a0 #12485c #4695b0 #18566f #b8402f'},
{id:'yarn',n:['The Workshop','El taller'],need:['lv',25],c:'#7d5220 #583812 #fbf6ea #1d1813 #eee2c8 #3f3427 #d6c39d #35704f #edca82 #6b7a80 #333f45 #94713f #503a1b #55626d'},
{id:'bird',n:['The Mountains','La sierra'],need:['dy',14],c:'#33583c #223f2a #f6f7ee #141a15 #e2e6d3 #2d382e #bfc8ac #2f7a4a #ecc98a #4d7a8a #22424e #6d8f6a #34513a #8a5a34'},
{id:'tile',n:['Dominoes','Dominó'],need:['lv',40],c:'#1f4d3c #153629 #faf7ec #131a17 #e8e4d1 #2b3833 #cbc5aa #2b7350 #ecd09a #2a6650 #133629 #36755d #194435 #1c2430'},
{id:'night',n:['Night Train','Tren nocturno'],need:['dy',30],c:'#26375c #1a2745 #f3f3f0 #10151f #dde1ea #273045 #b7bfd0 #2f7358 #f0d58a #33466f #141d38 #43578a #1a2547 #b8402f'}];
if(!s.th)s.th={on:'',got:[]};
const by_=id=>LIST.find(t=>t.id===id),has=id=>!id||s.th.got.includes(id);
const best=()=>Math.max(0,...Object.values(s.daily).map(d=>d.best||d.streak||0));
const now_={lv:()=>s.jong.done+s.spin.done,st:()=>[...Object.values(s.jong.st),...Object.values(s.spin.st)].reduce((a,b)=>a+b,0),dy:best};

// ---------- The wallpaper: the three pictures, scattered and slightly turned, repeated without a seam
const walls={};
function wall(id){if(walls[id])return walls[id];const A=Art[id],c=by_(id).c.split(' ');let g='',W0=230,H0=345;
 if(id==='tile'){W0=H0=152;g=[[0,0,0],[76,0,1],[0,76,1],[76,76,0]].map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(.76)">${A[k]}</g>`).join('')}
 else{const put=(x,y,k,r)=>`<g transform="translate(${x} ${y}) rotate(${r} 36 36) scale(.72)">${A[k]}</g>`;[[18,20,0,-9],[20,135,1,8],[18,250,2,-6],[133,78,2,9],[134,193,0,10],[133,308,1,-9]].forEach(([x,y,k,r])=>{g+=put(x,y,k,r);if(y>270)g+=put(x,y-H0,k,r)});
  [[115,40],[112,150],[116,262],[0,118],[0,232],[230,118],[230,232],[2,4],[228,4],[2,349],[228,349]].forEach(([x,y],i)=>g+=`<circle cx="${x}" cy="${y}" r="5" fill="${c[[8,0,13][i%3===0?0:i%2+1]]}" opacity=".75"/>`)}
 return walls[id]=`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W0}" height="${H0}" viewBox="0 0 ${W0} ${H0}">${g}</svg>`)}")`}
const PLAIN=[...COL],pic=(id,k)=>`<svg viewBox="0 0 100 100" aria-hidden="true">${Art[id][k]}</svg>`;
const VARS=['--brand','--deep','--bg','--key','--line','--yes','--sun','--felt1','--felt2','--sky1','--sky2','--back','--wall','--veil','--veilm'];
// The same pictures, ready to fly about as confetti
const pictures={};function paint_(id){if(!id||pictures[id])return;pictures[id]=Art[id].map(a=>{const i=new Image();i.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 100 100">${a}</svg>`);return i})}
function wear(id){const t=by_(id)||LIST[0],R=document.documentElement;R.classList.toggle('th',!!t.id);R.dataset.look=t.id;for(const v of VARS)R.style.removeProperty(v);
 if(t.id){const c=t.c.split(' '),L=(a,b)=>`light-dark(${a},${b})`;const V={'--brand':L(c[0],c[1]),'--deep':c[1],'--bg':L(c[2],c[3]),'--key':L(c[4],c[5]),'--line':L(c[6],`color-mix(in srgb,${c[5]} 60%,#fff)`),'--yes':c[7],'--sun':c[8],'--felt1':c[9],'--felt2':c[10],'--sky1':c[11],'--sky2':c[12],'--back':c[13],'--wall':wall(t.id),'--veil':L(c[2]+(t.id==='tile'?'bc':'90'),c[3]+'d9'),'--veilm':L(c[0]+'c4',c[1]+'dc')};for(const k in V)R.style.setProperty(k,V[k]);COL.splice(0,COL.length,c[0],c[8],c[13],c[7],c[9],'#fff6dc','#e3a62f')}else COL.splice(0,COL.length,...PLAIN);
 $('orn').innerHTML=t.id?pic(t.id,0):'';$('orn2').innerHTML=t.id?pic(t.id,1):'';$('orn3').innerHTML=t.id?pic(t.id,2):'';paint_(t.id)}
// A small sample of a theme, for its card
const sample=t=>t.id?`<span class="tsw" style="background:linear-gradient(${t.c.split(' ')[2]}99,${t.c.split(' ')[2]}99),${wall(t.id).replaceAll('"',"'")},${t.c.split(' ')[2]};border-color:${t.c.split(' ')[0]}">${[0,1,2].map(k=>`<i style="box-shadow:0 0 0 2px ${t.c.split(' ')[0]}">${pic(t.id,k)}</i>`).join('')}</span>`:`<span class="tsw" style="background:#e3e9ee;border-color:#1f4468">${['A','B','C'].map((x,i)=>`<i style="background:${['#2b7350','#e3a62f','#6b7078'][i]};color:${i===1?'#1c2430':'#fff'}">${x}</i>`).join('')}</span>`;
const LOCK='<svg class="tlk" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="3"/><rect x="4" y="10.500" width="16" height="11.500" rx="3" fill="currentColor"/></svg>';
function open(){show('themes');const t=w(),k=s.lang==='es'?1:0;$('name').textContent=t.name;$('thh').textContent=t.head(LIST.filter(x=>has(x.id)).length,LIST.length);s.th.fresh=[];save();
 $('thl').innerHTML=LIST.map(x=>{const ok=has(x.id),on=s.th.on===x.id,[r,n]=x.need||[],a=ok?0:Math.min(n,now_[r]());return`<button type="button" class="tcard${on?' on':''}${ok?'':' lk'}" data-t="${x.id}" ${on?'aria-pressed="true"':''}>${sample(x)}<b>${x.n[k]}</b>${ok?`<em>${on?t.on:t.use}</em>`:`<small>${LOCK}${t[r](n)}</small><span class="tbar"><i style="width:${a/n*100}%"></i></span><small>${t.prog(a,n)}</small>`}</button>`}).join('')}
$('thl').onclick=e=>{const b=e.target.closest('.tcard');if(!b)return;const id=b.dataset.t;if(!has(id)){shiver(b);play.stuck();return}if(s.th.on===id)return;s.th.on=id;save();const y=$('themes').scrollTop;wear(id);open();$('themes').scrollTop=y;const c=$('thl').querySelector('.on');boing(c);id?sign(id,true):play.gift();if(sky()){const r=c.getBoundingClientRect();bloom(r.left+r.width/2,r.top+r.height/2,26)}};

// ---------- Winning one
let wait_=[];
function check(){const fresh=LIST.filter(t=>t.need&&!has(t.id)&&now_[t.need[0]]()>=t.need[1]).map(t=>t.id);if(fresh.length){s.th.got.push(...fresh);s.th.fresh=[...(s.th.fresh||[]),...fresh];wait_.push(...fresh);save()}return wait_.length}
function reveal(){if(!check()||$('newth').open||!$('letter').hidden&&$('letter').open)return;const t=w(),k=s.lang==='es'?1:0,ids=wait_;wait_=[];const one=ids.length===1,d=$('newth');d.dataset.t=one?ids[0]:'';
 $('nwh').textContent=one?t.one:t.many(ids.length);$('nws').innerHTML=ids.slice(0,4).map(i=>sample(by_(i))).join('');$('nws').className=one?'one':'';$('nwn').textContent=one?by_(ids[0]).n[k]:ids.slice(0,4).map(i=>by_(i).n[k]).join(', ');$('nwp').textContent=by(t.say[Math.floor(Math.random()*t.say.length)]);$('nwgo').textContent=one?t.go:t.see;$('nwno').textContent=t.later;d.showModal();play.big();
 anim($('nws'),[{transform:'scale(.2) rotate(-14deg)',opacity:0},{transform:'scale(1.12) rotate(4deg)',opacity:1,offset:.6},{transform:'none'}],{duration:620,fill:'backwards'});if(sky()){cannons(80,.15);const r=$('nws').getBoundingClientRect();bloom(r.left+r.width/2,r.top+r.height/2,36,.35)}}
$('nwno').onclick=()=>$('newth').close();$('nwgo').onclick=()=>{const id=$('newth').dataset.t;$('newth').close();if(id){s.th.on=id;s.th.fresh=(s.th.fresh||[]).filter(x=>x!==id);save();wear(id);sign(id,true);if(!$('menu').hidden)menu()}else open()};$('g6').onclick=()=>open();
return{open,wear,reveal,check,LIST,wall,pic,start:()=>{if(!has(s.th.on))s.th.on='';wear(s.th.on)},card:()=>[w().name,w().sub(LIST.filter(t=>has(t.id)).length,LIST.length),(s.th.fresh||[]).length],
 bits:()=>pictures[s.th.on]&&pictures[s.th.on].every(i=>i.complete)?pictures[s.th.on]:null}})();
