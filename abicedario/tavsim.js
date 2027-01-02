// The tavern, without any picture: who comes in, what they want, how long they wait and what they pay. tavern.js draws it.
// The same rules as the classic diner games: seat them, take the order, carry two plates, clear the table to get the tip, and hit the day's goal.
const TavSim=(()=>{
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v;
// dishes: [the cook who knows it, what it adds to the tip, seconds on the fire]
const DISH=[[0,1,3.2],[0,2,4.6],[0,1,3.8],[1,3,5.2],[1,2.5,4.2],[2,4,5.8],[2,3.5,5],[3,5.5,6.4],[3,5,5.6]];
// guests: patience, seconds with the menu, seconds eating, how well they tip, the tavern where they first show up
const FOLK={goblin:[.82,2.2,4,.9,0],elf:[1,3.4,5.5,1.15,0],wizard:[1.3,4.6,6.5,1,0],dwarf:[1.05,2.6,5,1.05,0],mush:[1.35,3.2,6,.9,0],hag:[.95,3,5,1.1,1],orc:[.85,2.4,4,1.1,1],fairy:[.9,2.4,4.5,1.2,1],skel:[1.25,3,4.2,.95,2],wolf:[.78,2.2,3.6,1.25,2],vamp:[1,3.8,6,1.45,3],drake:[.85,2.8,5,1.5,3]};
const KIND=Object.keys(FOLK);
// what can be bought for the work: prices by level
const UP={broom:[145,300,500],tables:[190,420],seats:[290,480,1030],cook:[245,450,700],fire:[180,360,620],show:[165,310,520],flowers:[130,280],tray:[460],helper:[260,420,640],bench:[120,240,380],board:[135,270],luck:[200,390,620],s_calm:[220,380,560],s_flare:[240,400,580],s_dash:[210,360,540],d_rug:[110],d_candle:[125],d_art:[140],d_drape:[150],d_plant:[165],d_lamp:[190]};
const DECO=['d_rug','d_candle','d_art','d_drape','d_plant','d_lamp'];
const SPEED=[172,212,258,318],COOK=[1,.84,.68,.54],SEAT=[1,1.1,1.2,1.32],SHOW=[1,1.16,1.34,1.55],BENCH=[1,1.25,1.5,1.8],BOARD=[1,.72,.5],LUCK=[0,.07,.13,.2],SPELL=['calm','flare','dash'];
// some nights are special: always the same ones, so the goal can be fair
const CROWD=['goblin','hag','wolf','vamp'],EV=[0,0,0,'pairs',0,'rush','vip','crowd',0,'feast'],event=n=>n<3?0:n<40?EV[n%10]:['pairs','rush','vip','crowd','feast',0][(n*7+3)%6];
// forty nights: ten in each tavern
const GOAL=[60,70,80,90,100,110,120,130,140,150,160,170,185,200,215,230,245,260,275,290,305,320,340,360,380,400,420,440,460,480,500,525,550,575,600,625,650,675,700,725];
const night=n=>{const ev=event(n),d=Math.min(39,n),p=d/39,q=(d%10)/9;return{goal:GOAL[d]??Math.round(GOAL[39]*(1+.06*(n-39))/5)*5,len:95+p*50,ev,parties:Math.round((9.5+p*16+q*1.6)*(ev==='rush'?1.22:ev==='feast'?1.12:1)),pair:n<1?0:(.24+p*.16)+(ev==='pairs'?.4:0),hard:.74+.72*Math.pow(p,.9),place:Math.min(3,d/10|0)}};
const easier=(g,e)=>Math.round(g*(1-.07*Math.min(4,e))/5)*5;
function layout(W,H,n){const land=W>H*1.12,cols=land&&n>4?3:2,rows=Math.ceil(n/cols),cY=land?132:150,top=cY+(land?30:34),bot=H-(land?86:98),ph=(bot-top)/rows,T=[],ax=[],lanes=[cY+24];
 const pad=land?30:0,cw=(W-pad*2)/cols;for(let i=0;i<n;i++){const c=i%cols,r=i/cols|0,last=r===rows-1&&n%cols?n%cols:cols;T.push({x:Math.round(pad+cw*(c+.5)),y:Math.round(top+ph*(r+.56)),c,r})}
 for(let c=1;c<cols;c++)ax.push(pad+cw*c);for(let r=0;r<rows;r++)lanes.push(Math.round(top+ph*(r+1)+(r===rows-1?6:0)));
 const qs=[],step=land?78:66,q0=land?104:84,nq=Math.min(6,Math.floor((W-q0-22)/step)+1);for(let i=0;i<nq;i++)qs.push([q0+i*step,H-30]);
 const dn=6,dw=land?54:43,dx=land?W*.5-dw*2.5:W*.44-dw*2.5;return{k:land?clamp(W/720,1,1.45):clamp(W/390,1,1.4),W,H,land,cols,rows,cY,T,ax,lanes,qs,door:[-34,H-34],dish:Array.from({length:dn},(_,i)=>[dx+i*dw,cY-22]),bin:[land?W*.5-dw*2.5-66:27,cY+4],stage:[W-(land?74:46),cY+12],home:[W/2,cY+24]}}
function create({n,up,W,H,rnd=Math.random,guide,pet=-1,ease=0}){
 const lv=k=>up[k]|0,N=night(n),cook=lv('cook'),menu=DISH.map((d,i)=>i).filter(i=>DISH[i][0]<=cook),cap=2+lv('tray'),burn=1+lv('fire'),deco=DECO.filter(k=>lv(k)).length,rom=1+lv('flowers'),folk=KIND.filter(k=>FOLK[k][4]<=N.place),pick=a=>a[Math.floor(rnd()*a.length)];
 // after a couple of bad nights in a row the place goes easier on her
 if(ease){N.goal0=N.goal;N.goal=easier(N.goal,ease);N.hard*=1-.09*ease}
 const G={n,N,t:0,L:null,menu,cap,parties:[],dishes:[],money:0,tips:0,mad:0,served:0,ev:[],open:true,over:false,sel:null,queued:0,guide,chain:0,best:0,who:{},lucky:0,magic:{}};for(const k of SPELL)G.magic[k]=lv('s_'+k);let uid=1;
 const say=(k,o={})=>G.ev.push({k,...o});
 const TN=4+lv('tables');G.tables=Array.from({length:TN},(_,i)=>({i,rom:0,party:null,dirty:0,tip:0}));
 // the romantic tables: spread over the room
 [1,TN>4?4:2,TN>5?3:0].slice(0,rom).forEach(i=>{if(G.tables[i])G.tables[i].rom=1});
 const w=G.w={x:0,y:0,carry:[],tasks:[],path:[],busy:0,dir:1,mov:0,spd:SPEED[lv('broom')]*(pet===2?1.05:1),dash:0};
 // a little helper who clears tables on his own, slower than she does
 const h=G.h=lv('helper')?{x:0,y:0,path:[],t:null,busy:0,dir:1,mov:0,spd:[0,62,88,122][lv('helper')]}:null,nook=()=>[G.L.bin[0]-(G.L.land?34:-34),G.L.lanes[0]];
 G.fit=(W,H)=>{const first=!G.L,L=G.L=layout(W,H,TN);for(const t of G.tables)Object.assign(t,{x:L.T[t.i].x,y:L.T[t.i].y,c:L.T[t.i].c,r:L.T[t.i].r});if(h){[h.x,h.y]=nook();h.path=[];h.t=null;h.busy=0}if(first){w.x=L.home[0];w.y=L.home[1];return}w.path=[];if(w.tasks[0])w.tasks[0].go=0;const a=aisle(G.tables[0]);w.x=clamp(w.x,20,W-20);w.y=clamp(w.y,L.lanes[0],L.lanes.at(-1));
  G.parties.forEach(p=>{p.path=[];if(p.st==='queue'||p.st==='come'){p.st='queue';[p.x,p.y]=L.qs[Math.min(p.q,L.qs.length-1)]}else if(p.table){if(p.st==='walk'){p.st='read';p.t=0}p.x=p.table.x;p.y=p.table.y}else if(p.st==='leave'){p.path=[L.door]}})};
 const aisle=t=>{const a=G.L.ax;return a[Math.min(t.c,a.length-1)]},side=t=>t.c<=G.L.ax.length-1?-1:1;
 // where she stands to look after a table, and the way there: straight down an aisle, or through the nearest lane
 // right up against it: at the empty chair, or beside the second guest of a couple
 const near=t=>t.c<=G.L.ax.length-1?1:-1,spot=(t,cl)=>[t.x+near(t)*(cl?42:t.party?.m.length>1?76:50),t.y+(cl?13:9)];G.near=near;
 const route=(a,b,tb)=>{const L=G.L,P=[];let[x,y]=a;const go=(X,Y)=>{if(Math.abs(X-x)+Math.abs(Y-y)>3){P.push([X,Y]);x=X;y=Y}},lane=()=>L.lanes.find(l=>Math.abs(y-l)<5),onAx=()=>L.ax.some(q=>Math.abs(q-x)<4);
  if(tb){const ax=aisle(tb),n=near(tb);
   // the next table over, or the same one: straight across
   if(Math.abs(y-b[1])<12&&(x-tb.x)*n>0&&Math.abs(x-tb.x)<=Math.abs(ax-tb.x)*2){P.push(b);return P}
   if(lane()===undefined&&!onAx())go(L.ax.reduce((p,q)=>Math.abs(q-x)<Math.abs(p-x)?q:p),y);
   if(Math.abs(x-ax)>4){if(lane()===undefined)go(x,L.lanes.reduce((p,q)=>Math.abs(q-y)+Math.abs(q-b[1])<Math.abs(p-y)+Math.abs(p-b[1])?q:p));go(ax,y)}
   go(ax,b[1]);P.push(b);return P}
  if(Math.abs(y-b[1])>5){if(!onAx()&&lane()===undefined)go(L.ax.reduce((p,q)=>Math.abs(q-x)<Math.abs(p-x)?q:p),y);else if(!onAx())go(L.ax.reduce((p,q)=>Math.abs(q-x)<Math.abs(p-x)?q:p),y);go(x,b[1])}P.push(b);return P};
 const freeQ=()=>{for(let i=0;i<G.L.qs.length;i++)if(!G.parties.some(p=>p.q===i&&(p.st==='come'||p.st==='queue')))return i;return-1};
 // ---- who comes, and when
 const plan=[];{const P=N.parties,span=N.len-6;for(let i=0;i<P;i++)plan.push({crowd:N.ev==='crowd'&&rnd()<.68,at:1+span*(i/P)+(i?(rnd()-.5)*span/P*.7:0),pair:rnd()<N.pair})}if(guide){plan.length=Math.min(plan.length,8);plan.forEach((p,i)=>{p.at=i<2?1+i*17:20+i*11;p.pair=i===3||i===6})}
 if(!guide&&n>0&&!plan.some(p=>p.pair))plan[2].pair=true;if(N.ev==='vip'||N.ev==='feast'){const q=plan[Math.floor(plan.length*.45)];q.vip=1;q.pair=false;q.crowd=false}
 let last='';const arrive=(o)=>{const q=freeQ();if(q<0)return false;let a=pick(folk),k=0;while(a===last&&k++<4)a=pick(folk);if(o.crowd)a=CROWD[N.place];last=a;const v=rnd()<.5?0:1,m=[{t:a,v}];if(o.pair){const b=rnd()<.55?a:pick(folk);m.push({t:b,v:1-v})}
  const f=m.map(x=>FOLK[x.t]),av=i=>f.reduce((s,x)=>s+x[i],0)/f.length;const p={id:uid++,m,pair:o.pair,st:'come',q,mood:1,pat:av(0),menuT:av(1),eatT:av(2),gen:av(3),x:G.L.door[0],y:G.L.door[1]-16,path:[[G.L.qs[q][0],G.L.qs[q][1]]],t:0,ord:[],got:[],table:null,low:0};G.parties.push(p);if(o.vip){p.vip=1;p.pat*=.8;p.gen*=2.6}say(o.vip?'vip':'come',{p});return true};
 const show=SHOW[lv('show')],drain=(p,sec,dt)=>{if(guide&&G.parties.length<3)sec*=2.2;if(p.st==='queue')sec*=BENCH[lv('bench')]*(pet===0?1.12:1);p.mood-=dt/(sec*p.pat*show/N.hard);if(p.mood<.3&&!p.low){p.low=1;say('low',{p})}if(p.mood>.4)p.low=0;if(p.mood<=0){p.mood=0;storm(p)}};
 const exit=p=>{const L=G.L,t=p.table;p.path=t?[[t.x,L.lanes[t.r+1]],[L.ax[0]<t.x?aisle(t):t.x,L.lanes[t.r+1]],[L.ax[0]<t.x?aisle(t):t.x,L.lanes.at(-1)],[20,L.lanes.at(-1)],L.door]:[[p.x,G.L.H-62],[G.L.door[0],G.L.H-62]];if(t&&!(L.ax[0]<t.x))p.path=[[t.x,L.lanes[t.r+1]],[aisle(t),L.lanes[t.r+1]],[aisle(t),L.lanes.at(-1)],[20,L.lanes.at(-1)],L.door];p.st='leave';p.table=null};
 const storm=p=>{G.mad++;if(G.chain>2)say('broke');G.chain=0;const t=p.table;if(G.sel===p)G.sel=null;p.angry=1;say('mad',{p,x:p.x,y:p.y});for(const d of[...G.dishes])if(d.p===p){if(d.st==='wait'||d.st==='cook')G.dishes.splice(G.dishes.indexOf(d),1);else{d.p=null;d.old=0}}w.tasks=w.tasks.filter((q,i)=>q.p!==p||(i===0?(w.path=[],w.busy=0,false):false));if(t){t.party=null;if(p.got.some(Boolean)){t.dirty=1;t.tip=0;t.at=G.t}}exit(p)};
 // ---- the kitchen: one pot at first, and the cook takes the orders as they come
 const need=(p,k)=>p.ord.findIndex((o,i)=>o===k&&!p.got[i]);
 const kitchen=dt=>{const on=G.dishes.filter(d=>d.st==='cook');for(const d of on){d.t+=dt/(DISH[d.k][2]*COOK[cook]*(pet===5?.92:1));if(d.t>=1){const s=[0,1,2,3,4,5].find(i=>!G.dishes.some(q=>q.st==='ready'&&q.slot===i));if(s===undefined){d.t=1;continue}d.st='ready';d.slot=s;d.old=0;say('bell',{d})}}
  let fr=burn-G.dishes.filter(d=>d.st==='cook').length;for(const d of G.dishes)if(fr>0&&d.st==='wait'){d.st='cook';d.t=0;fr--;say('fire',{d})}
  for(const d of[...G.dishes])if(d.st==='ready'&&!d.p){const q=G.parties.find(p=>p.st==='wait'&&need(p,d.k)>=0&&G.dishes.some(z=>z.p===p&&z.k===d.k&&z.st==='wait'));if(q){const z=G.dishes.find(z=>z.p===q&&z.k===d.k&&z.st==='wait');G.dishes.splice(G.dishes.indexOf(z),1);d.p=q}else if((d.old+=dt)>7){G.dishes.splice(G.dishes.indexOf(d),1);w.tasks=w.tasks.filter((q,i)=>q.d!==d||(i===0?(w.path=[],w.busy=0,false):false));say('poof',{d})}}};
 // ---- what she can be asked to do
 const has=(k,f)=>w.tasks.some(q=>q.k===k&&f(q)),add=q=>{if(w.tasks.length>=8)return false;w.tasks.push(q);say('ok',{q});return true};
 const load=()=>{let c=w.carry.length;for(const q of w.tasks){if(q.k==='pick')c++;if(q.k==='serve'){const can=[...w.carry,...w.tasks.slice(0,w.tasks.indexOf(q)).filter(z=>z.k==='pick').map(z=>z.d)].filter(d=>d.p===q.p).length;c-=Math.min(c,can)}if(q.k==='bin')c=0}return c};
 const seat=(p,t)=>{if(!t||t.party||t.dirty||p.st!=='queue'&&p.st!=='come')return false;const L=G.L;t.party=p;p.table=t;p.st='walk';p.q=-1;const a=aisle(t);p.path=[[p.x,L.lanes.at(-1)],[a,L.lanes.at(-1)],[a,L.lanes[t.r+1]],[t.x,L.lanes[t.r+1]],[t.x,t.y]];if(t.r===L.rows-1)p.path=[[p.x,L.lanes.at(-1)],[t.x,L.lanes.at(-1)],[t.x,t.y]];p.mood=Math.min(1,p.mood+.22);p.love=p.pair&&t.rom?1:0;G.sel=null;say('seat',{p,t});return true};
 G.tapParty=p=>{if(p.st==='queue'||p.st==='come'){G.sel=G.sel===p?null:p;say(G.sel?'pick':'drop',{p});return true}
  if(p.st==='call'){if(has('order',q=>q.p===p))return false;return add({k:'order',p})}
  if(p.st==='wait'){const mine=[...w.carry,...w.tasks.filter(q=>q.k==='pick').map(q=>q.d)].filter(d=>need(p,d.k)>=0);if(mine.length&&!has('serve',q=>q.p===p&&w.tasks.slice(w.tasks.indexOf(q)).every(z=>z.k!=='pick')))return add({k:'serve',p});const r=G.dishes.find(d=>d.st==='ready'&&d.p===p&&!has('pick',q=>q.d===d));if(!r){say('cooking',{p});return false}if(load()>=cap){say('full');return false}add({k:'pick',d:r});for(const d of G.dishes)if(d!==r&&d.st==='ready'&&d.p===p&&load()<cap&&!has('pick',q=>q.d===d))add({k:'pick',d});return add({k:'serve',p})}
  return false};
 G.tapTable=t=>{if(t.dirty){if(has('clean',q=>q.t===t))return false;return add({k:'clean',t})}if(t.party)return G.tapParty(t.party);const fit_=p=>p.mood-(p.mood<.35?1:0)-(!!p.pair===!!t.rom?.5:0),p=G.sel||G.parties.filter(p=>p.st==='queue').sort((a,b)=>fit_(a)-fit_(b))[0];return p?seat(p,t):false};
 G.tapDish=d=>{if(d.st!=='ready'||has('pick',q=>q.d===d))return false;if(load()>=cap){say('full');return false}return add({k:'pick',d})};
 G.tapBin=()=>{if(!w.carry.length){say('empty');return false}return add({k:'bin'})};
 G.seat=seat;G.need=need;G.load=load;
 // ---- her magic, a few times a night
 G.cast=k=>{if(!G.magic[k]||G.over)return false;if(k==='flare'&&!G.dishes.some(d=>d.st==='wait'||d.st==='cook')){say('nospell',{s:k});return false}if(k==='calm'&&!G.parties.some(p=>p.mood<.95&&['queue','call','wait'].includes(p.st))){say('nospell',{s:k});return false}if(k==='dash'&&w.dash>0)return false;G.magic[k]--;
  if(k==='calm')for(const p of G.parties)if(!p.angry)p.mood=Math.min(1,p.mood+.5);if(k==='flare')for(const d of G.dishes)if(d.st==='wait'||d.st==='cook'){d.st='cook';d.t=1}if(k==='dash')w.dash=11;say('cast',{s:k});return true};
 const helper=dt=>{if(!h)return;if(h.t&&(!h.t.dirty||w.busy>0&&w.tasks[0]?.t===h.t)){h.t=null;h.busy=0;h.path=route([h.x,h.y],nook())}if(h.busy>0){h.mov=0;h.busy-=dt;if(h.busy<=0){const t=h.t;h.t=null;h.busy=0;wipe(t,1);w.tasks=w.tasks.filter((q,i)=>q.t!==t||(i===0?(w.path=[],w.busy=0,false):false));h.path=route([h.x,h.y],nook())}return}
  if(!h.t){const t=G.tables.filter(t=>t.dirty&&G.t-t.at>1.2&&!has('clean',q=>q.t===t)).sort((a,b)=>a.at-b.at)[0];if(t){h.t=t;h.path=route([h.x,h.y],spot(t,1),t)}}if(move(h,h.spd*G.L.k,dt)&&h.t){h.busy=[0,1.3,.95,.6][lv('helper')];h.dir=h.t.x<h.x?-1:1}};
 const wipe=(t,by)=>{G.money+=t.tip;say('clean',{t,tip:t.tip,love:t.love,lucky:t.lucky,by});t.dirty=0;t.tip=0;t.love=0;t.lucky=0};
 const where=q=>q.k==='pick'?[G.L.dish[q.d.slot][0],G.L.lanes[0]]:q.k==='bin'?[G.L.bin[0]+16,G.L.lanes[0]]:spot(q.k==='clean'?q.t:q.p.table,q.k==='clean');
 const act=q=>{if(q.k==='order'){const p=q.p;if(p.st!=='call')return;p.st='wait';p.ord=p.m.map(()=>pick(menu));if(guide&&n===0&&G.served<1)p.ord=p.m.map(()=>1);p.got=p.m.map(()=>0);p.mood=Math.min(1,p.mood+.2);p.ord.forEach(k=>G.dishes.push({id:uid++,k,p,st:'wait',t:0,slot:-1}));say('order',{p})}
  if(q.k==='pick'){const d=q.d;if(d.st!=='ready'||w.carry.length>=cap)return;d.st='carry';d.slot=-1;w.carry.push(d);say('take',{d})}
  if(q.k==='serve'){const p=q.p;if(p.st!=='wait')return;let n=0;for(const d of[...w.carry].sort((a,b)=>(b.p===p)-(a.p===p))){const i=need(p,d.k);if(i<0)continue;p.got[i]=1;n++;w.carry.splice(w.carry.indexOf(d),1);G.dishes.splice(G.dishes.indexOf(d),1);if(d.p!==p){const z=G.dishes.find(z=>z.p===p&&z.k===d.k);if(z)z.p=d.p&&need(d.p,d.k)>=0?d.p:null}}if(!n)return say('wrong',{p});p.mood=Math.min(1,p.mood+.12);say('serve',{p,n});if(p.got.every(Boolean)){p.st='eat';p.t=0}}
  if(q.k==='clean'){const t=q.t;if(!t.dirty)return;wipe(t)}
  if(q.k==='bin'){for(const d of w.carry){if(d.p&&need(d.p,d.k)>=0&&d.p.st==='wait'){d.st='wait';d.t=0;d.slot=-1}else G.dishes.splice(G.dishes.indexOf(d),1)}w.carry=[];say('bin')}};
 const move=(o,spd,dt)=>{let s=spd*dt;o.mov=0;while(s>0&&o.path.length){const[x,y]=o.path[0],dx=x-o.x,dy=y-o.y,d=Math.hypot(dx,dy);if(Math.abs(dx)>1)o.dir=Math.sign(dx);if(d<=s){o.x=x;o.y=y;o.path.shift();s-=d;o.mov=1}else{o.x+=dx/d*s;o.y+=dy/d*s;o.mov=1;s=0}}return!o.path.length};
 G.update=dt=>{if(G.over)return;G.t+=dt;
  if(plan.length&&G.t>=plan[0].at){if(arrive(plan[0]))plan.shift();else plan[0].at=G.t+.6}if(G.open&&G.t>=N.len&&(!guide||!plan.length)){G.open=false;plan.length=0;say('closed')}
  if(w.busy>0){w.busy-=dt;w.mov=0;if(w.busy<=0){w.busy=0;const q=w.tasks.shift();if(q)act(q)}}else if(w.tasks.length){const q=w.tasks[0];if(q.k==='pick'&&q.d.st!=='ready'||q.k==='order'&&q.p.st!=='call'||q.k==='serve'&&q.p.st!=='wait'||q.k==='clean'&&!q.t.dirty){w.tasks.shift();w.path=[]}else{if(!q.go){q.go=1;w.path=route([w.x,w.y],where(q),q.k==='clean'?q.t:q.p?.table)}if(move(w,w.spd*G.L.k*(w.dash>0?1.8:1),dt)){w.busy=(w.dash>0?.5:1)*(q.k==='clean'&&pet===4?.6:1)*(q.k==='clean'?.42:q.k==='order'?.38:.2);if(q.k!=='pick'&&q.k!=='bin'){const t=q.k==='clean'?q.t:q.p.table;w.dir=t.x<w.x?-1:1}w.act=q.k}}}else w.mov=0;
  if(w.dash>0)w.dash-=dt;kitchen(dt);helper(dt);
  for(const p of[...G.parties]){p.t+=dt;if(p.st==='come'){if(move(p,96*G.L.k,dt)){p.st='queue';p.t=0}}else if(p.st==='queue')drain(p,38,dt);else if(p.st==='walk'){if(move(p,128*G.L.k,dt)){p.st='read';p.t=0;p.mov=0;say('sit',{p});if(p.love){p.mood=1;say('love',{p})}}}else if(p.st==='read'){if(p.t>p.menuT*BOARD[lv('board')]*(pet===1?.88:1)){p.st='call';p.t=0;say('call',{p})}}else if(p.st==='call')drain(p,27,dt);else if(p.st==='wait')drain(p,44,dt);
   else if(p.st==='eat'){if(p.t>p.eatT){const t=p.table;let tip=0;for(const k of p.ord)tip+=(5.6+DISH[k][1])*(.45+.85*p.mood);tip*=1.17*p.gen*SEAT[lv('seats')]*(1+deco*.02)*(p.love?1.5+.1*lv('flowers'):1)*(p.pair&&pet===3?1.08:1);if(p.mood>=.55){G.chain++;G.best=Math.max(G.best,G.chain)}else{if(G.chain>2)say('broke');G.chain=0}tip*=1+Math.min(.3,.03*Math.max(0,G.chain-1));t.lucky=rnd()<LUCK[lv('luck')]?1:0;if(t.lucky){tip*=2;G.lucky++}for(const x of p.m)G.who[x.t]=(G.who[x.t]|0)+1;t.at=G.t;t.tip=Math.max(1,Math.round(tip));t.love=p.love;t.dirty=1;t.party=null;G.served+=p.m.length;G.tips+=t.tip;say('done',{p,t});exit(p)}}
   else if(p.st==='leave'){if(move(p,p.angry?150:104,dt))G.parties.splice(G.parties.indexOf(p),1)}}
  if(!G.open&&!G.parties.some(p=>p.st!=='leave')&&!G.tables.some(t=>t.dirty)&&!w.tasks.length&&!w.busy&&!(h&&h.busy)){G.over=true;say('over')}};
 G.left=()=>plan.length;G.fit(W,H);return G}
return{DISH,FOLK,KIND,UP,DECO,GOAL,SPELL,CROWD,event,night,easier,layout,create,clamp}})();
if(typeof module!=='undefined')module.exports=TavSim;
