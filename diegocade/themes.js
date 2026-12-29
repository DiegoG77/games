// Theme packs. Ten new looks for the whole game, earned with mahjong levels, mahjong stars and daily streaks.
const Themes=(()=>{
const W={en:{name:'Skins',sub:(a,b)=>`${a} of ${b} yours`,head:(a,b)=>`You have ${a} of ${b} skins`,on:'Using it',use:'Use it',lv:n=>`Finish ${n} mahjong levels`,st:n=>`Earn ${n} mahjong stars`,dy:n=>`Do a daily puzzle ${n} days in a row`,prog:(a,b)=>`${a} of ${b}`,one:'New skin!',many:n=>n+' new skins!',go:'Use it now',see:'See my skins',later:'Later',lock:'Locked',
 say:['Fresh paint job. You earned it.','Legendary drop.','New skin, same main.','Cosmetic only. No stat boost.','You won it fair and square. Show it off.']}};
const w=()=>W[s.lang];
// c: main, main at night, page, page at night, buttons, buttons at night, lines, right answer, daily cards, bridge table (2), mahjong table (2), tile backs
// slots: which three mahjong pictures this theme swaps for its own
const LIST=[
{id:'',n:['Diegocade']},
{id:'rose',n:['Race Day'],need:['lv',2],c:'#cf2e14 #8c1c0a #16191f #16191f #2c323c #2c323c #4a5260 #1f7d3c #ffd23f #3b4654 #1a2029 #4a5563 #1c232c #e63a1e'},
{id:'lemon',n:['Burger Joint'],need:['dy',3],c:'#b8341a #7a1f0c #1d1612 #1d1612 #3a2c22 #3a2c22 #5f4a3a #2f7d32 #ffc42e #8a3a1a #45190a #a8501f #4f200c #e0301e'},
{id:'tea',n:['Iron Gym'],need:['lv',5],c:'#4a5a10 #333f08 #14171b #14171b #2a2f36 #2a2f36 #4a525c #1f7d3c #c9f227 #434d59 #1c2229 #4d5866 #1f262e #ff5a2c'},
{id:'kitten',n:['Dino Park'],need:['lv',10],c:'#2f6f34 #1d4a21 #131a14 #131a14 #26332a #26332a #45584a #2f7d32 #ffb31f #3f7a3a #1a3a1a #5a7a3a #24381a #c8743a'},
{id:'lavender',n:['Arcade'],need:['dy',7],c:'#5a45c8 #3a2b8c #14122a #14122a #2a2650 #2a2650 #4d4788 #1f7d3c #c9f227 #4a3fae #1c1750 #5a4fd0 #1f1a58 #ff3d2e'},
{id:'sea',n:['Shark Bay'],need:['st',40],c:'#13678a #0b445e #0f1a22 #0f1a22 #1f323f #1f323f #3b5668 #1f7d5a #ffb31f #1b7fa6 #0a3448 #2a8fb5 #0c3f58 #ff7a2c'},
{id:'yarn',n:['Workshop'],need:['lv',25],c:'#b04a08 #743004 #1a1714 #1a1714 #332d27 #332d27 #574d42 #2f7d4a #ffc42e #6a5138 #2c2016 #7a6248 #33271b #ff8a2c'},
{id:'bird',n:['Deep Space'],need:['dy',14],c:'#3a3f9c #23265f #0c0e1c #0c0e1c #1f2340 #1f2340 #40466e #1f7d5a #ffd23f #2c3478 #0e1130 #3a4596 #11153a #ff8a2c'},
{id:'tile',n:['Match Day'],need:['lv',40],c:'#1d6b38 #114522 #101a14 #101a14 #203329 #203329 #3f5a4a #2f8f4e #f4f6f8 #2f8f4e #14502a #2f8f4e #14502a #ff5a2c'},
{id:'night',n:['Night Ninja'],need:['dy',30],c:'#a8231a #6b120c #11131a #11131a #252935 #252935 #444a5c #1f7d3c #ffc42e #3a4056 #12141e #434a63 #151823 #e63a1e'}];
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
 if(t.id){const c=t.c.split(' '),L=(a,b)=>`light-dark(${a},${b})`;const V={'--brand':L(c[0],c[1]),'--deep':c[1],'--bg':L(c[2],c[3]),'--key':L(c[4],c[5]),'--line':L(c[6],`color-mix(in srgb,${c[5]} 60%,#fff)`),'--yes':c[7],'--sun':c[8],'--felt1':c[9],'--felt2':c[10],'--sky1':c[11],'--sky2':c[12],'--back':c[13],'--wall':wall(t.id),'--veil':L(c[2]+(t.id==='tile'?'bc':'90'),c[3]+'d9'),'--veilm':L(c[0]+'c4',c[1]+'dc')};for(const k in V)R.style.setProperty(k,V[k]);COL.splice(0,COL.length,c[0],c[8],c[13],c[7],c[9],'#f4f6f0','#f6b02c')}else COL.splice(0,COL.length,...PLAIN);
 $('orn').innerHTML=t.id?pic(t.id,0):'';$('orn2').innerHTML=t.id?pic(t.id,1):'';$('orn3').innerHTML=t.id?pic(t.id,2):'';paint_(t.id)}
// A small sample of a theme, for its card
const sample=t=>t.id?`<span class="tsw" style="background:linear-gradient(${t.c.split(' ')[2]}99,${t.c.split(' ')[2]}99),${wall(t.id).replaceAll('"',"'")},${t.c.split(' ')[2]};border-color:${t.c.split(' ')[0]}">${[0,1,2].map(k=>`<i style="box-shadow:0 0 0 2px ${t.c.split(' ')[0]}">${pic(t.id,k)}</i>`).join('')}</span>`:`<span class="tsw" style="background:#12161c;border-color:#ff5a1f">${['A','B','C'].map((x,i)=>`<i style="background:${['#15803d','#ffb31f','#39434f'][i]};color:${i===1?'#12161c':'#fff'}">${x}</i>`).join('')}</span>`;
const LOCK='<svg class="tlk" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="3"/><rect x="4" y="10.500" width="16" height="11.500" rx="3" fill="currentColor"/></svg>';
function open(){show('themes');const t=w(),k=0;$('name').textContent=t.name;$('thh').textContent=t.head(LIST.filter(x=>has(x.id)).length,LIST.length);s.th.fresh=[];save();
 $('thl').innerHTML=LIST.map(x=>{const ok=has(x.id),on=s.th.on===x.id,[r,n]=x.need||[],a=ok?0:Math.min(n,now_[r]());return`<button type="button" class="tcard${on?' on':''}${ok?'':' lk'}" data-t="${x.id}" ${on?'aria-pressed="true"':''}>${sample(x)}<b>${x.n[k]}</b>${ok?`<em>${on?t.on:t.use}</em>`:`<small>${LOCK}${t[r](n)}</small><span class="tbar"><i style="width:${a/n*100}%"></i></span><small>${t.prog(a,n)}</small>`}</button>`}).join('')}
$('thl').onclick=e=>{const b=e.target.closest('.tcard');if(!b)return;const id=b.dataset.t;if(!has(id)){shiver(b);play.stuck();return}if(s.th.on===id)return;s.th.on=id;save();const y=$('themes').scrollTop;wear(id);open();$('themes').scrollTop=y;const c=$('thl').querySelector('.on');boing(c);id?sign(id,true):play.gift();if(sky()){const r=c.getBoundingClientRect();bloom(r.left+r.width/2,r.top+r.height/2,26)}};

// ---------- Winning one
let wait_=[];
function check(){const fresh=LIST.filter(t=>t.need&&!has(t.id)&&now_[t.need[0]]()>=t.need[1]).map(t=>t.id);if(fresh.length){s.th.got.push(...fresh);s.th.fresh=[...(s.th.fresh||[]),...fresh];wait_.push(...fresh);save()}return wait_.length}
function reveal(){if(!check()||$('newth').open||!$('letter').hidden&&$('letter').open)return;const t=w(),k=0,ids=wait_;wait_=[];const one=ids.length===1,d=$('newth');d.dataset.t=one?ids[0]:'';
 $('nwh').textContent=one?t.one:t.many(ids.length);$('nws').innerHTML=ids.slice(0,4).map(i=>sample(by_(i))).join('');$('nws').className=one?'one':'';$('nwn').textContent=one?by_(ids[0]).n[k]:ids.slice(0,4).map(i=>by_(i).n[k]).join(', ');$('nwp').textContent=by(t.say[Math.floor(Math.random()*t.say.length)]);$('nwgo').textContent=one?t.go:t.see;$('nwno').textContent=t.later;d.showModal();play.big();
 anim($('nws'),[{transform:'scale(.2) rotate(-14deg)',opacity:0},{transform:'scale(1.12) rotate(4deg)',opacity:1,offset:.6},{transform:'none'}],{duration:620,fill:'backwards'});if(sky()){cannons(80,.15);const r=$('nws').getBoundingClientRect();bloom(r.left+r.width/2,r.top+r.height/2,36,.35)}}
$('nwno').onclick=()=>$('newth').close();$('nwgo').onclick=()=>{const id=$('newth').dataset.t;$('newth').close();if(id){s.th.on=id;s.th.fresh=(s.th.fresh||[]).filter(x=>x!==id);save();wear(id);sign(id,true);if(!$('menu').hidden)menu()}else open()};$('g6').onclick=()=>open();
return{open,wear,reveal,check,LIST,wall,pic,start:()=>{if(!has(s.th.on))s.th.on='';wear(s.th.on)},card:()=>[w().name,w().sub(LIST.filter(t=>has(t.id)).length,LIST.length),(s.th.fresh||[]).length],
 bits:()=>pictures[s.th.on]&&pictures[s.th.on].every(i=>i.complete)?pictures[s.th.on]:null}})();
