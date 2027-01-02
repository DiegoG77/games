// Gabby-Go-Round: mahjong on the move. Tiles ride a belt past a pile and off the screen; miss one and it
// is gone until the belt brings it back. A tray holds four.
const Spin=(()=>{
const HOLD=4,N=200,B=Jong.W;
const W={en:{...B.en,name:'Gabby-Go-Round',card:n=>n?`Spinning mahjong, level ${n+1}`:'Spinning mahjong',tip:'Grab them before they roll away!',soon:'Its match is coming back around',pair:'Tray’s full! Find one that matches',back:'Use Undo to put it back',jam:'The tray is full!',jamp:'Four different tiles and no match in sight. It costs a star, but you can keep going.',empty:'Empty it and mix',undo1:'Undo the last one',over:'Start over',tools:['Undo','Hint','Magnet','Mix'],no:['No more undos','No more hints','No more magnets','No more mixes'],pull:'Come here, you two!',
 end:[['Done! The belt needs a nap.','Round and round, and you still got off first.','You win. The tiles are dizzy.'],['Two stars, no motion sickness. Good trade.','That tray had one job. You had two hands.','Very nice. The third star is still going around.'],['Three stars. The belt asked for your autograph.','You should run an airport.','Not one jam. So you can drive. Interesting.','Those tiles never had a chance to run.','Perfect. I got dizzy just watching, and I blame you.']]}};
const w=()=>W[s.lang];if(!s.spin)s.spin={done:0,st:{},best:{}};const J=()=>s.spin;

// ---------- Making a level: a kind of belt, a pile in the middle, and faces that take some thought
const TYPES=['loop','shelf','wheel'],PILES={loop:['r4x3 r3x2','r4x3 r3x3 r2x1','r4x3 r3x3 r2x2','r4x4 r3x3 r2x2'],shelf:['r6x2 r4x2','r6x3 r4x2','r6x3 r5x2 r3x2','r6x3 r5x3 r4x2'],wheel:['r3x3 r2x2 r1x2','r4x3 r2x2','r4x3 r3x2 r1x1','r4x3 r3x3 r2x1']},SLOTS={loop:[15,16,17,18],shelf:[11,12,13,14],wheel:[15,16,17,18]};
const stage=i=>Math.min(3,Math.floor(i/6));
// home of a tile: [belt, slot] on a belt (later ones ride on top), or [-1, index in the pile]
const stacks=(g,on)=>{const m={};for(const id of on){const h=g.home[id];if(h[0]>=0)(m[h[0]+','+h[1]]=m[h[0]+','+h[1]]||[]).push(id)}for(const k in m)m[k].sort((a,b)=>a-b);return m};
function ready_(g,on){const o=[],st=stacks(g,on);for(const k in st)o.push(st[k][st[k].length-1]);const P=on.filter(id=>g.home[id][0]<0),T=P.map(id=>g.pile[g.home[id][1]]);P.forEach((id,i)=>{if(Jong.isFree(T[i],T))o.push(id)});return o}
// Somebody plays it: careful, or grabbing at random. Did the tray fill up?
function trial(g,on,hold,smart){on=[...on];hold=[...hold];let open=0,n=0;const K=g.k,out=id=>on.splice(on.indexOf(id),1);while(on.length){const a=ready_(g,on),m={};for(const id of a)(m[K[id]]=m[K[id]]||[]).push(id);const ps=Object.values(m).filter(x=>x.length>1);n++;open+=ps.length+hold.filter(h=>m[K[h]]).length;const h=hold.find(h=>m[K[h]]);
  if(!smart&&Math.random()<.5&&hold.length<HOLD){const id=a[Math.floor(Math.random()*a.length)],q=hold.findIndex(x=>K[x]===K[id]);out(id);if(q>=0)hold.splice(q,1);else hold.push(id)}
  else if(h!==undefined){out(m[K[h]][0]);hold.splice(hold.indexOf(h),1)}else if(ps.length){const p=ps[Math.floor(Math.random()*ps.length)];out(p[0]);out(p[1])}
  else{if(hold.length>=HOLD-1&&smart||hold.length>=HOLD)return{jam:true,open:open/n};let best=a[0],bv=-1;for(const id of a){const M=on.filter(x=>x!==id),nu=ready_(g,M).filter(x=>!a.includes(x)),v=nu.filter(x=>K[x]===K[id]||hold.some(y=>K[y]===K[x])||a.some(y=>y!==id&&K[y]===K[x])).length*3+Math.random();if(v>bv){bv=v;best=id}}out(best);hold.push(best)}
  if(hold.length>=HOLD&&!ready_(g,on).some(id=>hold.some(x=>K[x]===K[id])))return{jam:true,open:open/n}}return{jam:false,open:open/Math.max(1,n)}}
function deal(i){const type=TYPES[i%3],q=stage(i),pile=Jong.tiles(PILES[type][q]),belts=type==='shelf'?2:1,S_=SLOTS[type][q],home=[],slots=[];for(let b=0;b<belts;b++)for(let c=0;c<S_;c++)slots.push([b,c]);
 for(const x of slots)home.push(x);slots.forEach((x,j)=>{if(type!=='shelf'||j%2===0)home.push(x)});if(q>1&&type!=='shelf')slots.forEach((x,j)=>{if(j%3===0)home.push(x)});pile.forEach((_,j)=>home.push([-1,j]));if(home.length%2)home.splice(slots.length,1);
 const n=home.length,p=n/2,kinds=Math.min(Han.n,Math.ceil(p*(i<3?.8:.86))),g={i,type,S:S_,home,pile};let best=null,top=-1e9;
 for(let a=0;a<14;a++){const pool=Han.pool(kinds,Math.random,Math.min(.7,.25+i*.03)),f=mixed([...Array(p)].flatMap((_,j)=>[pool[j%kinds],pool[j%kinds]]),Math.random);g.k=f;const on=[...Array(n).keys()],t=[0,1,2].map(()=>trial(g,on,[],true)),good=t.filter(x=>!x.jam).length;if(!good&&best)continue;const wild=[0,1,2,3].filter(()=>trial(g,on,[],false).jam).length,v=(good?20:0)+good*2-t.reduce((x,y)=>x+y.open,0)/3*1.2+wild;if(v>top){top=v;best=f}}
 return{...g,k:best}}

// ---------- One game
let G=null,el={},token=0,comboT=0,talk=0,U={w:50,h:63},P=[],svg_=null,raf=0,then_=0,boost=1,lv={},free_=new Set(),busy_=false,shown={},idle_=false;
const WINDOW=12000,keep=()=>{G.off=P.map(p=>Math.round(p.off));J().cur=G;save()},stars=()=>Math.max(1,3-G.jam);
function start(i,again){const c=J().cur;token++;comboT=0;talk=0;busy_=false;boost=1;if(!again&&c&&c.i===i){G=c;G.k=Han.fix(G.k)}else{const g=deal(i);G={...g,on:[...g.k.keys()],hold:[],snaps:[],score:0,jam:0,n:[5,5,2,2],off:[0,0]}}G.combo=0;G.last=null;key=[4,0,2,7,5][i%5];show('spin');$('name').textContent=w().level(i+1);lay();P.forEach((p,b)=>{p.off=G.off?.[b]||0});draw(true);say(i||G.on.length<G.k.length?'':w().tip);keep();play.deal();cancelAnimationFrame(raf);then_=0;raf=requestAnimationFrame(turn);if(Themes.check())setTimeout(()=>Themes.reveal(),700);if(!s.met9)$('rules9').showModal();if(G.hold.length>=HOLD&&!mates().length)jam(true)}
// A closed road from a list of points: where is the spot d along it?
function road(pts,closed=true){const L=[0];for(let i=1;i<=pts.length-(closed?0:1);i++){const a=pts[i-1],b=pts[i%pts.length];L.push(L[i-1]+Math.hypot(a[0]-b[0],a[1]-b[1]))}const len=L[L.length-1];let k=0;return{len,at(d){d=((d%len)+len)%len;if(L[k]>d||L[k+1]<d){let lo=0,hi=L.length-2;while(lo<hi){const m=(lo+hi+1)>>1;if(L[m]<=d)lo=m;else hi=m-1}k=lo}const a=pts[k],b=pts[(k+1)%pts.length],t=(d-L[k])/(L[k+1]-L[k]||1);return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]}}}
// The road each belt takes over the board. Both ends lie off the screen
const ROADS={
 // in at the left, around the right side and out at the left again
 loop:(v,h,d,BW,BH)=>{const y0=d*2.4+h*.54,y1=BH-h*.54-d*1.4,x=BW-v*.64,r=Math.min(v*1.05,(y1-y0)/2),p=[[-v*1.5,y0]];for(let k=0;k<=10;k++){const g=(k*9-90)*Math.PI/180;p.push([x-r+Math.cos(g)*r,y0+r+Math.sin(g)*r])}for(let k=0;k<=10;k++){const g=k*9*Math.PI/180;p.push([x-r+Math.cos(g)*r,y1-r+Math.sin(g)*r])}p.push([-v*1.5,y1]);return{p:[p],cx:(BW-v*1.28)/2,cy:(y0+y1)/2}},
 // two that run in opposite directions
 shelf:(v,h,d,BW,BH)=>{const f=y=>[[-v*1.5,y],[BW+v*1.5,y]];return{p:[f(h*.61+d*2.2),f(BH-h*.61-d*1.2)],cx:BW/2,cy:BH/2+d*.5}},
 // up out of the floor, over the top and down again
 wheel:(v,h,d,BW,BH)=>{const y0=d*2.4+h*.54,rx=(BW-v*1.28)/2,c=BW/2,ry=Math.min(rx,(BH-y0)*.5),p=[[c-rx,BH+h*1.1]];for(let k=0;k<=36;k++){const g=Math.PI-k*5*Math.PI/180,C=Math.cos(g),S=Math.sin(g),e=2/2.5;p.push([c+Math.sign(C)*Math.abs(C)**e*rx,y0+ry-S**e*ry])}p.push([c+rx,BH+h*1.1]);return{p:[p],cx:c,cy:(y0+h*.62+BH)/2}}};
let E_={l:0,r:0,b:0};
function lay(){const b=$('spb'),BW=b.clientWidth,BH=b.clientHeight,X=G.pile.map(t=>t.x),Y=G.pile.map(t=>t.y),cols=(Math.max(...X)-Math.min(...X))/2+1,rows=(Math.max(...Y)-Math.min(...Y))/2+1,Z=Math.max(...G.pile.map(t=>t.z)),off=P.map(p=>p.len?p.off/p.len:0),bx=b.getBoundingClientRect();let v=Math.min(80*U_(),BW/5),q,R_,ok;
 for(;;v-=.5){const h=v*1.27,d=v*.12;q=ROADS[G.type](v,h,d,BW,BH);const x0=q.cx-cols*v/2,x1=q.cx+cols*v/2+Z*v*.05,cy=q.cy+Z*d/2-d*.4,y0=cy-rows*h/2-Z*d,y1=cy+rows*h/2+d;R_=q.p.map(p=>road(p,false));ok=x0>=2&&x1<=BW-2&&y0>=0&&y1<=BH;
  for(const r of R_)for(let s_=0;ok&&s_<=r.len;s_+=v/3){const[x,y]=r.at(Math.min(s_,r.len-.01));if(x+v*.56>x0&&x-v*.54<x1&&y+h*.56+d*.6>y0&&y-h*.54-d<y1)ok=false}q.y=cy;if(ok||v<22)break}
 const h=v*1.27;U={w:v,h,dx:v*.05,dy:v*.12,cx:q.cx,cy:q.y,BW,BH,x0:(Math.max(...X)+Math.min(...X))/2,y0:(Math.max(...Y)+Math.min(...Y))/2,Z};
 // The belt is longer than what shows: the rest of the way is behind the scenes
 P=R_.map((r,i)=>{const gap=Math.max(v*1.3,r.len*1.26/G.S);return{at:r.at,vis:r.len,len:gap*G.S,gap,off:(off[i]||0)*gap*G.S,dir:(G.i%2?-1:1)*(i?-1:1)}});
 // Where the tiles go out of sight: at the edge of the screen when it is close, else through a slot
 const near=(g,e)=>g<40*U_()?g:e;E_={l:-near(bx.left,4),r:BW+near(innerWidth-bx.right,6),b:BH+near(innerHeight-bx.bottom,2)};
 b.style.setProperty('--w',v+'px');b.style.setProperty('--h',h+'px');b.style.setProperty('--d',U.dy+'px');belt(q.p)}
function belt(rs){const side=G.type!=='wheel',k=U_(),n=x=>x.toFixed(1);$('spv').innerHTML=`<clipPath id="spcl"><rect x="${n(E_.l)}" y="-60" width="${n(E_.r-E_.l)}" height="${n(E_.b+60)}"/></clipPath><g clip-path="url(#spcl)">`+rs.map(pt=>{const d='M'+pt.map(q=>q.map(n).join(' ')).join('L'),t=G.type==='shelf'?U.h*1.12:U.w*1.16;return`<path d="${d}" class="b0" stroke-width="${n(t+12*k)}"/><path d="${d}" class="b1" stroke-width="${n(t)}"/><path d="${d}" class="b2" stroke-width="${n(t)}" stroke-dasharray="${n(U.w*.09)} ${n(U.w*.36)}"/>`}).join('')+'</g>';$('spv').setAttribute('viewBox',`0 0 ${U.BW} ${U.BH}`);svg_=[...$('spv').querySelectorAll('.b2')];
 // the slots, over the tiles
 const y=[];for(const pt of rs)for(const[x,z]of[pt[0],pt[pt.length-1]]){if(side){const right=x>0;const bx=$('spb').getBoundingClientRect();if((right?innerWidth-bx.right:bx.left)<40*k)continue;y.push([(right?E_.r:E_.l)-6*k,z-U.h*.72,12*k,U.h*1.4])}else y.push([x-U.w*.74,E_.b-9*k,U.w*1.48,12*k])}
 $('spw').innerHTML=y.map(a=>`<rect x="${n(a[0])}" y="${n(a[1])}" width="${n(a[2])}" height="${n(a[3])}" rx="${n(6*k)}"/>`).join('');$('spw').setAttribute('viewBox',`0 0 ${U.BW} ${U.BH}`)}
const pos=id=>{const[b,c]=G.home[id];if(b<0){const t=G.pile[c];return[U.cx+(t.x-U.x0)/2*U.w+t.z*U.dx,U.cy+(t.y-U.y0)/2*U.h-t.z*U.dy]}const p=P[b],s_=(((p.off+c*p.gap)%p.len)+p.len)%p.len,[x,y]=s_<p.vis?p.at(s_):p.at(s_-p.vis<(p.len-p.vis)/2?p.vis-.01:0),l=lv[id]||0;return[x+l*U.dx,y-l*U.dy]};
// How much of a belt tile shows, and cutting off what is past the edge
function edge(id,x,y){const e=el[id],a=Math.max(0,E_.l-(x-U.w/2)),b=Math.max(0,x+U.w/2-E_.r),c=Math.max(0,y+U.h/2-E_.b),o=Math.max(0,1-(a+b)/U.w-c/U.h);shown[id]=o;const k=o<=0?'x':a||b||c?`inset(${c?0:-30}px ${b?b.toFixed(1):-30}px ${c?c.toFixed(1):-30}px ${a?a.toFixed(1):-30}px)`:'';if(e.c_===k)return;e.c_=k;e.style.visibility=k==='x'?'hidden':'';e.style.clipPath=k==='x'?'':k}
const whole=e=>{e.c_='';e.style.visibility=e.style.clipPath=''};
const spot=id=>{const k=G.hold.indexOf(id);if(k>=0)return Mah.dock($('sptray'),$('spb'),k);const[x,y]=pos(id);return{x,y,w:U.w}};
function put(id,from){const e=el[id],p=spot(id),h=G.hold.includes(id),b=G.home[id];e.classList.toggle('held',h);e.classList.remove('glow');e.style.setProperty('--w',p.w+'px');e.style.setProperty('--h',p.w*1.27+'px');e.style.left=e.style.top=0;e.style.translate=`${p.x-p.w/2}px ${p.y-p.w*1.27/2}px`;if(h||b[0]<0){whole(e);shown[id]=1}else edge(id,p.x,p.y);if(h)e.style.zIndex=8000;else if(b[0]<0){const t=G.pile[b[1]];e.style.zIndex=Math.round(2000+t.z*1000+(t.y+20)*20-t.x)}else zed(id,p.y);if(from)Mah.hop(e,from,p)}
const zed=(id,y)=>{const l=lv[id]||0,z=20+Math.round((y+l*U.dy)/3)*6+l;if(el[id].z_!==z)el[id].style.zIndex=el[id].z_=z};
function make(id){const e=document.createElement('button');e.type='button';e.className='jt';e.dataset.id=id;e.innerHTML=`<i>${Han.art(G.k[id])}</i>`;$('spb').append(e);el[id]=e;return e}
function draw(drop){$('spb').querySelectorAll('.jt:not(.fly)').forEach(e=>e.remove());el={};ranks();for(const id of[...G.on,...G.hold]){make(id);put(id);if(drop)anim(el[id],[{transform:'translateY(-46px) scale(1.2)',opacity:0},{transform:'translateY(3px)',opacity:1,offset:.75},{transform:'none',opacity:1}],{duration:330,delay:G.home[id][0]<0?420+(id%13)*24:G.home[id][1]*32+(lv[id]||0)*90,fill:'backwards'})}status()}
function ranks(){lv={};const m=stacks(G,G.on);for(const k in m)m[k].forEach((id,i)=>{lv[id]=i});free_=new Set(ready_(G,G.on))}
function status(){for(const id of G.on){const f=free_.has(id),e=el[id];e.classList.toggle('no2',!f);e.setAttribute('aria-label',name_(id));e.setAttribute('aria-disabled',!f)}for(const id of G.hold){el[id].classList.remove('no2');el[id].setAttribute('aria-label',name_(id))}
 const t=w();$('sptray').classList.toggle('hot',G.hold.length>2);$('spleft').textContent=t.left((G.on.length+G.hold.length)/2);$('spscore').textContent=G.score;[...$('spstars').children].forEach((e,i)=>e.classList.toggle('on',i<stars()));
 ['spundo','sphint','spmag','spmix'].forEach((x,i)=>{const b=$(x);b.querySelector('b').textContent=t.tools[i];b.querySelector('u').textContent=G.n[i]||'+';b.classList.toggle('none',!G.n[i]);b.classList.toggle('dim',!i&&!G.snaps.length)})}
const name_=id=>Han.label(G.k[id]);
// The belt turns. Everything on it glides; taps and hops play on top of that
function turn(now){if($('spin').hidden||!G)return;const dt=Math.min(.05,then_?(now-then_)/1000:0);then_=now;raf=requestAnimationFrame(turn);boost+=((busy_==='spin'?16:idle_?4:1)-boost)*Math.min(1,dt*6);const v=U.w*(.66+Math.min(.24,G.i*.01))*(calm.matches?.6:1)*boost;
 P.forEach((p,b)=>{p.off+=p.dir*v*dt;const q=svg_[b];if(q)q.style.strokeDashoffset=-p.off});
 let out=0,on_=0;for(const id of G.on){if(G.home[id][0]<0)continue;const e=el[id];if(!e)continue;const[x,y]=pos(id);e.style.translate=`${(x-U.w/2).toFixed(2)}px ${(y-U.h/2).toFixed(2)}px`;edge(id,x,y);out+=shown[id]>.5;on_++;zed(id,y)}
 // Nothing to grab on the belt, or only a match that is still out of sight: hurry it along
 idle_=!busy_&&on_>0&&(!out||G.hold.length>=HOLD&&!mates().some(id=>shown[id]>.3))}
const say=m=>{$('sptip').textContent=m},unglow=()=>$('spb').querySelectorAll('.glow').forEach(e=>e.classList.remove('glow'));
const seen=id=>G.home[id][0]<0||shown[id]>.6;
const mates=()=>[...free_].filter(id=>G.hold.some(h=>G.k[h]===G.k[id]));
function pairs(){const m={};for(const id of[...G.hold,...free_])(m[G.k[id]]=m[G.k[id]]||[]).push(id);return Object.values(m).filter(a=>a.length>1)}
const spots=()=>{const o={};for(const i in el)o[i]=spot(+i);return o};
function settle(from){ranks();for(const i in el){const id=+i,b=from[i],p=spot(id),mv=b&&(Math.abs(b.x-p.x)>1.5||Math.abs(b.y-p.y)>1.5);put(id,mv?b:null)}status()}
const snap=()=>{G.snaps.push([[...G.on],[...G.hold],G.score]);if(G.snaps.length>14)G.snaps.shift()};
function pick(id){if(busy_||!el[id])return;if(G.hold.includes(id)){play.back();shiver(el[id]);say(w().back);return}if(!free_.has(id)){play.stuck();shiver(el[id].firstChild);if(talk++<3)say(w().stuck);return}
 const mate=G.hold.find(h=>G.k[h]===G.k[id]);if(mate!==undefined){snap();match(mate,id);return}if(G.hold.length>=HOLD){play.warn();shiver($('sptray'));say(w().pair);return}
 snap();const f=spots();G.on=G.on.filter(x=>x!==id);G.hold.push(id);settle(f);keep();play.tray(G.hold.length);say('');after()}
function after(){if(G.hold.length<HOLD)return;const r=token;if(mates().length){play.warn();say(mates().some(seen)?w().pair:w().soon);return}busy_=true;setTimeout(()=>{if(r===token&&!$('spin').hidden)jam()},420)}
function match(a,b,pulled){const now=Date.now(),r=token,A=el[a],B_=el[b],k=G.k[b],hinted=B_.classList.contains('glow')||pulled,from=spots(),pa=from[a],pb=from[b];whole(A);whole(B_);unglow();G.combo=now<comboT?G.combo+1:1;comboT=now+WINDOW;const c=G.combo,quad=G.last===k,pts=(hinted?50:100+Math.min(5,c-1)*10)+(quad?100:0);G.last=quad?null:k;
 G.on=G.on.filter(x=>x!==a&&x!==b);G.hold=G.hold.filter(x=>x!==a&&x!==b);G.score+=pts;delete el[a];delete el[b];settle(from);keep();say(Han.say(k,w().means));
 const bd=$('spb');let mx=pulled?U.cx:(pa.x+pb.x)/2,my=pulled?U.cy:pa.y<0||pa.x>E_.r?pb.y*.75+U.cy*.25:(pa.y+pb.y)/2;mx=Math.max(U.w*1.3,Math.min(U.BW-U.w*1.3,mx));my=Math.max(U.h*.8,Math.min(U.BH-U.h*.7,my));const done=!G.on.length&&!G.hold.length;if(done)busy_=true;
 return Mah.slam({e:A,...pa},{e:B_,...pb},mx,my,U.w,U.h).then(()=>{if(r!==token||$('spin').hidden){A.remove();B_.remove();return}Mah.smash({board:bd,shake:$('spbin'),score:$('spscore'),x:mx,y:my,pts,c,two:[A,B_],H_:U.h,combo:w().combo,nice:w().nice,quad:quad?w().quad:''});if(done){busy_='spin';play.whoosh();setTimeout(()=>{if(r===token)win()},950)}else if(G.hold.length>=HOLD&&!mates().length)after()})}
function win(){const i=G.i,n=stars(),old=J().best[i]||0,rec=G.score>old&&old>0;J().st[i]=Math.max(J().st[i]||0,n);J().best[i]=Math.max(old,G.score);J().done=Math.max(J().done,i+1);J().cur=null;save();Mah.finale({i,n,score:G.score,best:J().best[i],rec,t:w(),last:i+1>=N,next:()=>start(i+1,true),again:()=>start(i,true),list:home})}
function home(){token++;const c=J().cur;Mah.map({name:w().name,N,done:J().done,st:J().st,mid:c&&c.on.length<c.k.length?c.i:-1,t:w(),start})}
// The tray is full of four different tiles
function jam(old){busy_=true;const t=w();if(!old){const e=$('spstars').children[stars()-1];G.jam++;G.combo=0;keep();if(G.jam<3){anim(e,[{transform:'none'},{transform:'scale(1.7) rotate(20deg)',offset:.35},{transform:'translateY(30px) scale(.4) rotate(120deg)',opacity:0}],{duration:520}).then(status);burst(e,10)}}play.miss();shiver($('sptray'));$('spjh').textContent=t.jam;$('spjp').textContent=t.jamp;$('spj1').textContent=t.empty;$('spj2').textContent=t.undo1;$('spj2').hidden=!G.snaps.length;$('spj3').textContent=t.over;$('spj').showModal()}
$('spj1').onclick=()=>{$('spj').close();busy_=false;mix(true)};$('spj2').onclick=()=>{const f=()=>{$('spj').close();busy_=false;undo()};G.n[0]?f():Owe.ask(()=>{G.n[0]++;f()})};$('spj3').onclick=()=>{$('spj').close();start(G.i,true)};$('spj').addEventListener('cancel',e=>{e.preventDefault();$('spj1').click()});
// ---------- Helpers
const spent=(i,b)=>{if(busy_)return true;if(!i&&!G.snaps.length){shiver(b);return true}if(G.n[i])return false;Owe.ask(()=>{G.n[i]++;b.click()});return true};
function undo(){const q=G.snaps.pop();if(!q)return;const f=spots();G.n[0]--;[G.on,G.hold,G.score]=q;G.combo=0;comboT=0;G.last=null;ranks();for(const id of[...G.on,...G.hold])if(!el[id]){make(id);anim(el[id],[{transform:'scale(1.6)',opacity:0},{transform:'none',opacity:1}],{duration:260})}settle(f);keep();play.back();say('')}
$('spundo').onclick=()=>{if(!spent(0,$('spundo')))undo()};
$('sphint').onclick=()=>{if(spent(1,$('sphint')))return;unglow();const p=pairs().sort((a,b)=>b.filter(seen).length-a.filter(seen).length)[0];let g=p&&p.slice(0,2);if(!g){let bv=-1;for(const id of free_){const M=G.on.filter(x=>x!==id),nu=ready_(G,M).filter(x=>!free_.has(x)),v=nu.filter(x=>G.k[x]===G.k[id]||[...G.hold,...free_].some(y=>y!==id&&G.k[y]===G.k[x])).length*3+(seen(id)?1:0);if(v>bv){bv=v;g=[id]}}}if(!g)return;G.n[1]--;G.combo=0;keep();status();play.hint();for(const id of g){el[id].classList.add('glow');boing(el[id].firstChild)}if(g.some(id=>!G.hold.includes(id)&&!seen(id)))say(w().soon)};
// The magnet pulls out a pair, even from under other tiles. It starts with what is in the tray
$('spmag').onclick=()=>{if(spent(2,$('spmag')))return;const by_={};for(const id of G.on)(by_[G.k[id]]=by_[G.k[id]]||[]).push(id);const ease=id=>free_.has(id)?0:G.home[id][0]>=0?1:2;for(const k in by_)by_[k].sort((a,b)=>ease(a)-ease(b));let two=null;for(const h of G.hold)if(by_[G.k[h]]){const b=by_[G.k[h]][0];if(!two||ease(b)<ease(two[1]))two=[h,b]}if(!two){const c=Object.values(by_).filter(a=>a.length>1).sort((a,b)=>ease(a[0])+ease(a[1])-ease(b[0])-ease(b[1]));two=c[0]&&c[0].slice(0,2)}if(!two)return;
 snap();G.n[2]--;busy_=true;play.magnet();say(w().pull);const r=token,m=$('spmg');m.hidden=false;m.style.left=U.cx+'px';m.style.top=U.cy+'px';for(const id of two){el[id].style.zIndex=8500;anim(el[id].firstChild,[0,-4,4,-4,4,0].map(x=>({transform:`translateX(${x}px)`})),{duration:420})}
 anim(m,[{transform:'translate(-50%,-190%) scale(.5)',opacity:0},{transform:'translate(-50%,-50%) scale(1.2)',opacity:1,offset:.45},{transform:'translate(-50%,-50%) scale(1)',opacity:1}],{duration:430}).then(async()=>{if(calm.matches)await Mah.wait(200);if(r!==token)return;busy_=false;const p=match(two[0],two[1],true);anim(m,[{transform:'translate(-50%,-50%) scale(1)'},{transform:'translate(-50%,-50%) scale(1.25)',offset:.8},{transform:'translate(-50%,-50%) scale(.2)',opacity:0}],{duration:460}).then(()=>{m.hidden=true});await p})};
// Mix: the belt races and every tile turns over. From a full tray, those four go back first
function mix(emptied){const f=spots();if(!emptied)G.n[3]--;busy_='spin';unglow();G.combo=0;G.last=null;G.snaps=[];if(emptied){G.on=[...G.on,...G.hold].sort((a,b)=>a-b);G.hold=[];settle(f)}
 const ids=[...G.on],faces=ids.map(id=>G.k[id]);let best=null,bv=-1e9;for(let a=0;a<24;a++){const x=mixed(faces,Math.random);ids.forEach((id,i)=>{G.k[id]=x[i]});const t=[0,1].map(()=>trial(G,G.on,G.hold,true)),v=t.filter(q=>!q.jam).length*10-(G.hold.length&&!ready_(G,G.on).some(id=>G.hold.some(h=>G.k[h]===G.k[id]))?8:0)-t[0].open*.4;if(v>bv){bv=v;best=x}if(bv>17&&a>7)break}ids.forEach((id,i)=>{G.k[id]=best[i]});
 play.whoosh();play.mix();say(w().mixed);keep();const r=token;ids.forEach((id,i)=>{const e=el[id].firstChild;anim(e,[{transform:'none'},{transform:'scaleX(.05)'}],{duration:170,delay:120+(i%12)*28,fill:'forwards'}).then(()=>{if(r!==token||!el[id])return;e.innerHTML=Han.art(G.k[id]);e.getAnimations?.().forEach(a=>a.cancel());anim(e,[{transform:'scaleX(.05)'},{transform:'scaleX(1.08)',offset:.7},{transform:'none'}],{duration:220})})});setTimeout(()=>{if(r===token){busy_=false;status()}},900)}
$('spmix').onclick=()=>{if(!spent(3,$('spmix')))mix(false)};
$('sptray').innerHTML='<i></i>'.repeat(HOLD);$('spstars').innerHTML=`<span>${Mah.STAR}</span>`.repeat(3);Mah.touch($('spb'),pick);
$('play9').onclick=()=>$('rules9').close();$('rules9').onclose=()=>{s.met9=true;save();document.activeElement?.blur?.()};
let turned=0;addEventListener('resize',()=>{clearTimeout(turned);const f=()=>{if(!$('spin').hidden&&G&&G.on.length){lay();draw()}};f();turned=setTimeout(f,350)});
document.addEventListener('visibilitychange',()=>{then_=0;if(!document.hidden&&!$('spin').hidden){cancelAnimationFrame(raf);raf=requestAnimationFrame(turn)}else if(G&&J().cur===G)keep()});
return{home,start,card:()=>[w().name,w().card(J().done)],N,deal,trial,TYPES,state:()=>({G,U,busy_,free:[...free_],pairs:G?pairs():[],seen:G?G.on.filter(seen):[]})}})();
