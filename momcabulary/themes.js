// Theme packs. Ten new looks for the whole game, earned with mahjong levels, mahjong stars and daily streaks.
const Themes=(()=>{
const W={en:{name:'Themes',sub:(a,b)=>`${a} of ${b} yours`,head:(a,b)=>`You have ${a} of ${b} themes`,on:'Using it',use:'Use it',lv:n=>`Finish ${n} mahjong levels`,st:n=>`Earn ${n} mahjong stars`,dy:n=>`Do a daily puzzle ${n} days in a row`,prog:(a,b)=>`${a} of ${b}`,one:'New theme!',many:n=>n+' new themes!',go:'Use it now',see:'See my themes',later:'Later',lock:'Locked',
 say:['Fresh paint for the place. You earned it.','Redecorating? I’ll hold the ladder.','New look, same unbeatable Mom.','This one goes with your curtains.','You won it fair and square. Show it off.']},
es:{name:'Temas',sub:(a,b)=>`Tienes ${a} de ${b}`,head:(a,b)=>`Tienes ${a} de ${b} temas`,on:'En uso',use:'Usar',lv:n=>`Termina ${n} niveles de mahjong`,st:n=>`Gana ${n} estrellas en mahjong`,dy:n=>`Haz un juego del día ${n} días seguidos`,prog:(a,b)=>`${a} de ${b}`,one:'¡Tema nuevo!',many:n=>`¡${n} temas nuevos!`,go:'Usarlo ya',see:'Ver mis temas',later:'Después',lock:'Cerrado',
 say:['Pintura nueva para la casa. Te la ganaste.','¿Vas a remodelar? Yo te detengo la escalera.','Nuevo look, la misma mamá invencible.','Este combina con tus cortinas.','Te lo ganaste a la buena. Presúmelo.']}};
const w=()=>W[s.lang];
// c: main, main at night, page, page at night, buttons, buttons at night, lines, right answer, daily cards, bridge table (2), mahjong table (2), tile backs
// slots: which three mahjong pictures this theme swaps for its own
const LIST=[
{id:'',n:['Classic','Clásico']},
{id:'rose',n:['Rose Garden','Jardín de rosas'],need:['lv',2],c:'#b03a5f #842845 #fff5f2 #24151a #f8dfe2 #4a2f37 #dfbcc2 #3f7a48 #ffd7b0 #4f8a5c #2a5839 #b9617c #6e2743 #4f8f56'},
{id:'lemon',n:['Lemon Grove','Limonar'],need:['dy',3],c:'#1d6a86 #144c61 #fffae0 #19211f #f5eabb #3d4329 #ddcf94 #3a7a35 #ffe070 #2c7f8f #164b5a #3b8fae #174d67 #dba312'},
{id:'tea',n:['Tea Time','Hora del té'],need:['lv',5],c:'#3a7871 #295852 #fdf5ec #1b1f1e #f3e2d8 #433532 #dcc5b8 #4d7734 #fbd0d8 #5a978f #2b5b55 #b7758a #6b3a4e #d98398'},
{id:'kitten',n:['Kittens','Gatitos'],need:['lv',10],c:'#ad5128 #7d391b #fff6ec #231a15 #fae2cd #4a3528 #e2c4a9 #3a7858 #ffd7a0 #6a7fa6 #35456b #c98253 #74401f #8f95a8'},
{id:'lavender',n:['Lavender Field','Campo de lavanda'],need:['dy',7],c:'#7150ad #523985 #f8f4ff #1c1726 #e8ddf8 #3d3151 #cdbfe6 #47793f #f9e08a #7d6bb8 #423472 #9280cf #44347e #6b9a5e'},
{id:'sea',n:['Seaside','A la orilla del mar'],need:['st',40],c:'#1f7396 #15546f #eefafc #132026 #d5ecf1 #27414b #aed3dc #1f7a68 #ffdf9e #2f93a0 #12505e #3d93af #155672 #ee8d74'},
{id:'yarn',n:['Knitting Basket','Canasta de tejido'],need:['lv',25],c:'#91581a #6b3f10 #fff8ea #221b13 #f5e3c4 #483823 #dfc79c #2f7572 #ffd98a #4c928d #224f4c #b26475 #632b3a #5aa9a3'},
{id:'bird',n:['Hummingbirds','Colibríes'],need:['dy',14],c:'#0e755b #0a5642 #f1fbf3 #121f1a #d8f0dd #26443a #aed8bb #2b7d33 #ffd98a #c4506b #701f38 #23967f #0b4a45 #ee4d6e'},
{id:'tile',n:['Talavera','Talavera'],need:['lv',40],c:'#1f4f9c #173b75 #fdfaf0 #141a26 #e1e9f6 #2b3a56 #bccbe3 #247a6f #ffd36b #2c6fb8 #153a74 #2c8f86 #124b47 #d8552b'},
{id:'night',n:['Sweet Dreams','Dulces sueños'],need:['dy',30],c:'#474390 #312e69 #f4f2ff #151428 #e1def6 #322f55 #c3bfe6 #2f7868 #ffe08a #4a559c #1b2052 #55519f #1b1b4b #8f6ea3'}];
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
 if(t.id){const c=t.c.split(' '),L=(a,b)=>`light-dark(${a},${b})`;const V={'--brand':L(c[0],c[1]),'--deep':c[1],'--bg':L(c[2],c[3]),'--key':L(c[4],c[5]),'--line':L(c[6],`color-mix(in srgb,${c[5]} 60%,#fff)`),'--yes':c[7],'--sun':c[8],'--felt1':c[9],'--felt2':c[10],'--sky1':c[11],'--sky2':c[12],'--back':c[13],'--wall':wall(t.id),'--veil':L(c[2]+(t.id==='tile'?'bc':'90'),c[3]+'d9'),'--veilm':L(c[0]+'c4',c[1]+'dc')};for(const k in V)R.style.setProperty(k,V[k]);COL.splice(0,COL.length,c[0],c[8],c[13],c[7],c[9],'#fff6dc','#f6b02c')}else COL.splice(0,COL.length,...PLAIN);
 $('orn').innerHTML=t.id?pic(t.id,0):'';$('orn2').innerHTML=t.id?pic(t.id,1):'';$('orn3').innerHTML=t.id?pic(t.id,2):'';paint_(t.id)}
// A small sample of a theme, for its card
const sample=t=>t.id?`<span class="tsw" style="background:linear-gradient(${t.c.split(' ')[2]}99,${t.c.split(' ')[2]}99),${wall(t.id).replaceAll('"',"'")},${t.c.split(' ')[2]};border-color:${t.c.split(' ')[0]}">${[0,1,2].map(k=>`<i style="box-shadow:0 0 0 2px ${t.c.split(' ')[0]}">${pic(t.id,k)}</i>`).join('')}</span>`:`<span class="tsw" style="background:#fbe3ed;border-color:#b5175e">${['A','B','C'].map((x,i)=>`<i style="background:${['#0b7a6f','#f6b02c','#746a72'][i]};color:${i===1?'#2a1522':'#fff'}">${x}</i>`).join('')}</span>`;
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
