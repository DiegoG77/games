// The bridge brain: dealing, bidding, playing and scoring. It draws nothing.
// Seats: 0 South (Diego), 1 West, 2 North (her partner), 3 East. Cards: suit*13+rank, suits 0 clubs to 3 spades, rank 0 (a two) to 12 (an ace).
// Calls: 0 is 1 club, 1 is 1 diamond ... 34 is 7 no trump. -1 pass, -2 double, -3 redouble.
const Bridge=(()=>{
const P=-1,X=-2,XX=-3,NT=4,bidOf=(l,s)=>(l-1)*5+s,lvl=c=>Math.floor(c/5)+1,str=c=>c%5;
const suitOf=c=>c/13|0,rankOf=c=>c%13,side=s=>s%2;
const shuffle=(a,r=Math.random)=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const deal=r=>{const d=shuffle([...Array(52).keys()],r);return[0,1,2,3].map(i=>d.slice(i*13,i*13+13).sort((a,b)=>b-a))};

// ---------- What a hand is worth
function look(h){const len=[0,0,0,0],hs=[0,0,0,0],top=[0,0,0,0];let hcp=0,aces=0;
 for(const c of h){const s=suitOf(c),r=rankOf(c);len[s]++;if(r>8){hcp+=r-8;hs[s]+=r-8}if(r===12)aces++;if(r>7)top[s]++}
 const sorted=len.slice().sort((a,b)=>b-a);return{len,hcp,hs,top,aces,bal:sorted[3]>1&&sorted[2]>2&&sorted[0]<6,tp:hcp+len.reduce((a,l)=>a+Math.max(0,l-4),0)}}
// Points in support of a suit: short suits count
const sup=(e,s)=>e.hcp+e.len.reduce((a,l,i)=>a+(i===s||l>2?0:e.len[s]>3?[5,3,1][l]:e.len[s]>2?[3,2,1][l]:0),0);
const stopped=(e,s)=>e.hs[s]>3||e.hs[s]>2&&e.len[s]>1||e.hs[s]>1&&e.len[s]>2||e.hs[s]>0&&e.len[s]>3;

// ---------- The auction
function standing(auc,dealer){let bid=null,by=-1,dbl=0;auc.forEach((c,i)=>{if(c>=0){bid=c;by=(dealer+i)%4;dbl=0}else if(c===X)dbl=1;else if(c===XX)dbl=2});return{bid,by,dbl}}
function legal(auc,dealer,c){const st=standing(auc,dealer),me=(dealer+auc.length)%4;if(c===P)return true;if(c>=0)return c<35&&(st.bid===null||c>st.bid);if(st.bid===null)return false;return c===X?st.dbl===0&&side(st.by)!==side(me):st.dbl===1&&side(st.by)===side(me)}
const over=auc=>auc.length>3&&auc.slice(-3).every(c=>c===P);
function contract(auc,dealer){const st=standing(auc,dealer);if(st.bid===null)return null;const s=str(st.bid);let decl=st.by;for(let i=0;i<auc.length;i++){const q=(dealer+i)%4;if(auc[i]>=0&&str(auc[i])===s&&side(q)===side(st.by)){decl=q;break}}return{bid:st.bid,level:lvl(st.bid),trump:s,dbl:st.dbl,decl}}

// A rule: a call and the hands that make it. The first rule that fits a hand is the bid, and the first with that call says what it means.
// by: 'h' high cards, 't' high cards and long suits, or a suit number for support points.
const fits=(r,e)=>{const p=r.by==='h'?e.hcp:r.by==='t'?e.tp:sup(e,r.by);if(p<r.lo||p>r.hi)return false;for(const s in r.len)if(e.len[s]<r.len[s])return false;for(const s in r.max)if(e.len[s]>r.max[s])return false;return(!r.bal||e.bal)&&(!r.f||r.f(e))};
const memo=new Map();
// What each player has shown so far, and the kind of each call
function shown(auc,dealer){if(!auc.length)return{I:[0,1,2,3].map(()=>({lo:0,hi:37,len:[0,0,0,0]})),T:[]};const k=dealer+':'+auc.join();let m=memo.get(k);if(m)return m;
 const pre=auc.slice(0,-1),q=shown(pre,dealer),me=(dealer+pre.length)%4,c=auc[auc.length-1],all=rules(pre,dealer),r=all.find(r=>r.c===c)||{c,lo:0,hi:37,by:'h',len:c>=0&&str(c)<4?{[str(c)]:4}:{},tag:c===P?'pass':'nat'};
 const I=q.I.map(i=>({...i,len:i.len.slice()})),i=I[me];
 // several rules can share a call: only what they have in common is sure
 const same=all.filter(x=>x.c===c),lo=same.length?Math.min(...same.map(x=>x.lo)):r.lo,hi=same.length?Math.max(...same.map(x=>x.hi)):r.hi;
 if(c!==P||!q.T.some((_,j)=>(dealer+j)%4===me&&auc[j]!==P)){i.lo=Math.max(i.lo,Math.min(lo,i.hi));i.hi=Math.max(i.lo,Math.min(i.hi,hi))}
 for(let s=0;s<4;s++){const n=same.length?Math.min(...same.map(x=>x.len[s]||0)):r.len[s]||0;i.len[s]=Math.max(i.len[s],n)}
 m={I,T:[...q.T,r]};if(memo.size>4000)memo.clear();memo.set(k,m);return m}

function rules(auc,dealer){const out=[],me=(dealer+auc.length)%4,pa=(me+2)%4,st=standing(auc,dealer),{I,T}=shown(auc,dealer),seat=i=>(dealer+i)%4;
 const add=(c,o={})=>{if(c===null||c===undefined||!legal(auc,dealer,c))return;out.push({c,lo:0,hi:37,by:'h',len:{},max:{},tag:'nat',...o})};
 const acts=q=>auc.map((c,i)=>({c,i,r:T[i]})).filter(x=>seat(x.i)===q&&x.c!==P);
 const mine=acts(me),his=acts(pa),opp=[...acts((me+1)%4),...acts((me+3)%4)].sort((a,b)=>a.i-b.i),L=st.bid,pl=his[his.length-1],PI=I[pa],quiet=!opp.length;
 const low=s=>{const x=L===null?-1:L;for(let l=1;l<8;l++)if(bidOf(l,s)>x)return bidOf(l,s);return null},jump=s=>{const c=low(s);return c===null||c+5>34?null:c+5};
 const theirs=[...new Set(opp.filter(x=>x.c>=0&&str(x.c)<4&&!['stay','xfer','bw','bwr','strong','wait'].includes(x.r.tag)).map(x=>str(x.c)))],hold=e=>theirs.every(s=>stopped(e,s));
 const pass=(o={})=>add(P,{tag:'pass',...o});

 // --- Nobody has bid yet
 if(L===null){const fourth=auc.length===3,flat=e=>e.bal;
  add(bidOf(2,0),{lo:22,tag:'strong',force:1});add(bidOf(2,NT),{lo:20,hi:21,bal:1,tag:'nt'});add(bidOf(1,NT),{lo:15,hi:17,bal:1,tag:'nt'});
  const op={lo:12,hi:21,by:'t',tag:'open',f:e=>e.hcp>11||e.hcp>9&&e.tp>12};
  add(bidOf(1,3),{...op,len:{3:5},f:e=>op.f(e)&&e.len[3]>=e.len[2]&&e.len[3]>=Math.max(e.len[0],e.len[1])});add(bidOf(1,2),{...op,len:{2:5},f:e=>op.f(e)&&e.len[2]>e.len[3]&&e.len[2]>=Math.max(e.len[0],e.len[1])});
  add(bidOf(1,1),{...op,len:{1:3},f:e=>op.f(e)&&(e.len[1]>e.len[0]||e.len[1]===e.len[0]&&e.len[1]>3)&&flat!==0});add(bidOf(1,0),{...op,len:{0:3}});
  add(bidOf(1,3),{...op,len:{3:5}});add(bidOf(1,2),{...op,len:{2:5}});add(bidOf(1,1),{...op,len:{1:4}});
  if(!fourth){for(const s of[3,2])add(bidOf(4,s),{lo:5,hi:10,len:{[s]:8},tag:'pre'});for(const s of[3,2,1,0])add(bidOf(3,s),{lo:4,hi:10,len:{[s]:7},tag:'pre'});for(const s of[3,2,1])add(bidOf(2,s),{lo:5,hi:10,len:{[s]:6},tag:'weak',f:e=>e.hs[s]>2})}
  pass({hi:12});return out}

 // --- Blackwood answers and what follows
 const need=(tot,q=PI)=>Math.max(0,tot-q.lo);
 if(pl&&pl.r.tag==='bw'&&st.by===pa){[[0,4],[1],[2],[3]].forEach((n,i)=>add(bidOf(5,i),{tag:'bwr',f:e=>n.includes(e.aces),ace:n}));return out.length?out:(pass(),out)}
 if(pl&&pl.r.tag==='bwr'&&mine.length&&mine[mine.length-1].r.tag==='bw'){const s=mine[mine.length-1].r.suit,n=pl.r.ace;
  const got=e=>{const a=n.map(x=>x+e.aces).filter(x=>x<5);return Math.max(...a)};
  add(bidOf(7,s),{by:s<4?s:'h',lo:need(37),f:e=>got(e)===4,tag:'slam'});add(bidOf(6,s),{f:e=>got(e)>2,tag:'slam'});if(L!==bidOf(5,s))add(bidOf(5,s),{tag:'stop'});pass();add(bidOf(6,s),{tag:'slam'});return out}

 // --- Shared by many positions: finding the final contract when partner's strength is known
 const general=(o={})=>{const ours=L!==null&&side(st.by)===side(me),game=ours&&(L>=bidOf(4,2)||L===bidOf(3,NT)),MI=I[me],forced=pl&&pl.r.force&&st.by===pa&&!o.free;
  for(const s of[3,2]){if(PI.len[s]<2&&!o.any)continue;const n=Math.max(PI.len[s]>5?1:2,8-PI.len[s]);
   if(L<bidOf(4,NT))add(bidOf(4,NT),{by:s,lo:need(32),len:{[s]:n},tag:'bw',suit:s,force:1,f:e=>e.aces>0});
   if(!game||L===bidOf(3,NT)&&PI.len[s]>3)add(bidOf(4,s),{by:s,lo:need(25),len:{[s]:n},tag:'game'});
   if(!game&&L<bidOf(3,s)&&PI.hi-PI.lo>1)add(bidOf(3,s),{by:s,lo:need(23),hi:Math.max(need(25)-1,0),len:{[s]:n},tag:'inv'})}
  if(!game||L<bidOf(6,NT)&&ours){add(bidOf(6,NT),{lo:need(33),hi:37,tag:'slam',f:e=>e.aces>0&&e.len.every(l=>l>1)});}
  if(!game){for(const s of[1,0])if(PI.len[s]>3)add(bidOf(5,s),{by:s,lo:need(29),len:{[s]:Math.max(3,9-PI.len[s])},tag:'game',f:e=>e.len.some(l=>l<2)});
   add(bidOf(3,NT),{lo:need(25),tag:'game',f:e=>hold(e)&&![2,3].some(s=>e.len[s]+PI.len[s]>7)&&e.len.every((l,s)=>l>0||PI.len[s]>4)});
   add(bidOf(2,NT),{lo:need(23),hi:Math.max(need(25)-1,0),tag:'inv',f:e=>hold(e)&&e.len.every((l,s)=>l>1||PI.len[s]>3)});
   for(const s of[1,0])if(PI.len[s]>3)add(bidOf(5,s),{by:s,lo:need(28),len:{[s]:Math.max(3,8-PI.len[s])},tag:'game'});
   // a better part score than the one we are in
   for(const s of[3,2,1,0]){const c=low(s);if(c===null||lvl(c)>(PI.len[s]>4?3:2))continue;if(ours&&str(L)!==s&&PI.len[s]>3&&(str(L)===NT||PI.len[str(L)]<PI.len[s]||1))add(c,{len:{[s]:Math.max(2,8-PI.len[s])},tag:'pref',f:e=>str(L)===NT?e.len.some(l=>l<2):e.len[s]+PI.len[s]>e.len[str(L)]+PI.len[str(L)]})}
   if(ours&&st.by===pa)for(const s of[3,2,1,0]){const c=low(s);if(c!==null&&lvl(c)<4&&MI.len[s]>3)add(c,{len:{[s]:6},tag:'long',f:e=>str(L)===NT?e.len.some(l=>l<2):e.len[str(L)]<3})}}
  if(ours&&st.by===pa&&pl.r.tag==='second'&&lvl(L)===1&&!o.free){for(const s of[3,2])if(PI.len[s]>3&&low(s)!==null&&lvl(low(s))===2)add(low(s),{by:s,lo:6,len:{[s]:4},tag:'raise'});add(bidOf(1,NT),{lo:7,hi:12,tag:'rnt',f:hold})}
  if(!ours&&L!==null){// they have the last word
   const lv=lvl(L);for(const s of[3,2,1,0])if(PI.len[s]>3){const c=low(s);if(c!==null&&lvl(c)<4)add(c,{by:s,lo:Math.max(0,(lvl(c)===3?20:17)-PI.lo),len:{[s]:Math.max(3,6+lvl(c)-PI.len[s])},tag:'comp'})}
   if(str(L)<4)add(X,{lo:Math.max(8,(lv>3?24:26)-PI.lo),len:{[str(L)]:lv>3?2:4},tag:'pen'});else add(X,{lo:Math.max(10,24-PI.lo),tag:'pen'});}
  if(!forced)pass();else{for(const s of[3,2,1,0])if(MI.len[s]>3){const c=low(s);if(c!==null&&lvl(c)<4)add(c,{len:{[s]:Math.max(5,MI.len[s])},tag:'long'})}const c=low(NT);if(lvl(c)<4)add(c,{tag:'wait'});if(str(L)<4)add(low(str(L)),{tag:'pref'});pass()}
  return out};

 const slamTry=(s,lo)=>add(bidOf(4,NT),{by:s,lo,len:{[s]:3},tag:'bw',suit:s,force:1,f:e=>e.aces>0});

 // --- They opened, and our side has said nothing
 if(!mine.length&&!his.length){const s=str(L),lv=lvl(L),o=[3,2,1,0].filter(x=>x!==s);
  if(['strong','bw','stay','xfer','wait'].includes(opp[opp.length-1].r.tag)){pass();return out}
  if(opp.some((x,i)=>i&&x.c>=0)&&lv>1&&auc[auc.length-1]>=0||opp.filter(x=>x.c>=0).length>2){for(const q of o)if(low(q)!==null&&lvl(low(q))<4&&!theirs.includes(q))add(low(q),{lo:12,hi:17,by:'t',len:{[q]:6},tag:'overcall'});pass();return out}
  if(s===NT){add(X,{lo:lv===1?16:20,tag:'pen'});for(const q of o)if(low(q)!==null)add(low(q),{lo:lv===1?9:13,hi:15,len:{[q]:lv===1?5:6},tag:'overcall',f:e=>e.hs[q]>3&&(e.len[q]>5||e.len.filter(l=>l>4).length>1)});pass();return out}
  if(lv<4){add(lv===1?bidOf(1,NT):lv===2?bidOf(2,NT):bidOf(3,NT),{lo:lv===3?16:15,hi:lv===3?21:18,bal:lv<3?1:0,tag:'ntover',f:e=>stopped(e,s)});
   add(X,{lo:17,tag:'takeout',force:1});
   for(const q of o){const c=low(q);if(c===null)continue;const two=lvl(c);add(c,{lo:two===1?8:two===2?10:13,hi:16,len:{[q]:two>2?6:5},tag:'overcall',f:e=>e.hs[q]>(two===1?2:3)&&o.every(z=>e.len[z]<=e.len[q])})}
   add(X,{lo:lv===1?12:13,hi:16,tag:'takeout',force:1,max:{[s]:2},f:e=>o.filter(q=>q>1).every(q=>e.len[q]>2)&&o.every(q=>e.len[q]>1)&&o.filter(q=>e.len[q]>2).length>1});
   if(lv===1)for(const q of o){const c=jump(q);if(c!==null&&lvl(c)<4)add(c,{lo:5,hi:9,len:{[q]:lvl(c)===3?7:6},tag:'weakjump',f:e=>e.hs[q]>3})}}
  else add(X,{lo:15,tag:'pen'});
  pass();return out}

 // --- Partner has acted and it is my first turn to speak
 if(!mine.length&&his.length===1){const t=pl.r.tag,c0=pl.c,s=str(c0),lv=lvl(c0),R=auc[auc.length-1],clean=R===P;
  if(t==='nt'||t==='ntover'&&s===NT){const two=lv===2,b=PI.lo,n=x=>Math.max(0,x-b);
   if(clean){const l=lv+1;
    for(const q of[3,2])add(bidOf(l,q-1),{len:{[q]:5},tag:'xfer',suit:q,force:1,f:e=>e.len[q]>=e.len[5-q]});
    add(bidOf(l,0),{lo:n(two?24:23),len:{},tag:'stay',force:1,f:e=>e.len[3]===4||e.len[2]===4});
    add(bidOf(6,NT),{lo:n(33),tag:'slam'});add(bidOf(4,NT),{lo:n(31),hi:n(33)-1,tag:'quant'});add(bidOf(3,NT),{lo:n(two?24:25),hi:n(31)-1,tag:'game'});if(!two)add(bidOf(2,NT),{lo:n(23),hi:n(25)-1,tag:'inv'});pass({hi:n(two?24:23)-1});return out}
   add(X,{lo:n(24),tag:'pen'});return general()}
  if(t==='strong'){if(clean){for(const q of[3,2])add(bidOf(2,q),{lo:8,len:{[q]:5},tag:'pos',force:1});add(bidOf(2,1),{tag:'wait',force:1});return out}return general()}
  if(t==='weak'||t==='pre'||t==='weakjump'){const g=s>1?bidOf(4,s):bidOf(5,s),k=PI.len[s];if(s>1){slamTry(s,20);add(g,{by:s,lo:lv===2?15:14,len:{[s]:Math.max(1,8-k)},tag:'game'})}
   add(bidOf(3,NT),{lo:17,tag:'game',f:e=>e.len.every((l,q)=>q===s||l>1)&&(s>1||e.len[s]>1)});if(lv<4)add(low(s),{hi:14,len:{[s]:lv+7-k},tag:'preraise'});if(s<2)add(g,{by:s,lo:18,len:{[s]:3},tag:'game'});pass();return out}
  if(t==='takeout'){// partner asks me to choose a suit
   const o=[3,2,1,0].filter(q=>!theirs.includes(q)),L0=str(L);if(L0<4&&theirs.includes(L0))add(P,{lo:7,len:{[L0]:5},tag:'penpass',f:e=>e.hs[L0]>4});
   const must=clean;for(const q of o.filter(q=>q>1))add(bidOf(4,q),{lo:12,by:'t',len:{[q]:4},tag:'game'});
   add(bidOf(3,NT),{lo:13,tag:'game',f:hold});for(const q of o)if(jump(q)!==null&&lvl(jump(q))<4)add(jump(q),{lo:9,hi:11,by:'t',len:{[q]:4},tag:'advjump',f:e=>o.every(z=>e.len[z]<=e.len[q])||q>1});
   if(lvl(low(NT))===1)add(low(NT),{lo:7,hi:10,tag:'adv',f:e=>hold(e)&&!o.some(q=>q>1&&e.len[q]>3)});if(lvl(low(NT))===2)add(low(NT),{lo:10,hi:12,tag:'inv',f:hold});
   for(const q of o)if(low(q)!==null)add(low(q),{lo:must?0:6,hi:11,len:{[q]:4},tag:'adv',f:e=>o.every(z=>e.len[z]<=e.len[q]||z<2&&q>1)});if(must)for(const q of o)add(low(q),{hi:11,len:{[q]:3},tag:'adv',f:e=>o.every(z=>e.len[z]<=e.len[q])});pass();return out}
  if(t==='overcall'){const g=s>1?bidOf(4,s):null;if(g)add(g,{by:s,lo:14,len:{[s]:3},tag:'game'});
   if(low(s)!==null&&lvl(low(s))<4){if(jump(s)!==null&&lvl(jump(s))<=3){add(jump(s),{by:s,lo:11,hi:13,len:{[s]:3},tag:'inv'});add(low(s),{by:s,lo:6,hi:10,len:{[s]:3},tag:'raise'})}else add(low(s),{by:s,lo:lv===2?8:7,hi:13,len:{[s]:3},tag:'raise'})}
   add(bidOf(3,NT),{lo:15,tag:'game',f:hold});add(bidOf(2,NT),{lo:12,hi:14,tag:'inv',f:hold});if(lvl(low(NT))===1)add(low(NT),{lo:8,hi:11,tag:'adv',f:hold});
   for(const q of[3,2,1,0])if(q!==s&&!theirs.includes(q)&&low(q)!==null&&lvl(low(q))<4)add(low(q),{lo:lvl(low(q))===1?8:10,len:{[q]:lvl(low(q))===3?6:5},tag:'newsuit',f:e=>e.len[s]<3});pass();return out}
  if(t==='open'){const dbled=R===X,bidR=R>=0;
   if(dbled)add(XX,{lo:10,tag:'redouble',f:e=>s<2||e.len[s]<3});
   const M=s>1;
   if(M){slamTry(s,20);if(clean)add(bidOf(2,NT),{by:s,lo:13,len:{[s]:4},tag:'jac',suit:s,force:1});else add(bidOf(4,s),{by:s,lo:13,len:{[s]:3},tag:'game'});
    add(bidOf(4,s),{hi:9,len:{[s]:5},tag:'pregame',f:e=>e.len.some(l=>l<2)});add(bidOf(3,s),{by:s,lo:10,hi:12,len:{[s]:dbled?4:3},tag:'inv'});add(bidOf(2,s),{by:s,lo:6,hi:9,len:{[s]:3},tag:'raise'});
    if(bidR&&lvl(L)===2&&L>bidOf(2,s))add(bidOf(3,s),{by:s,lo:7,hi:12,len:{[s]:3},tag:'raise'})}
   const no=q=>theirs.includes(q)||q===s;
   if(bidR&&s<4&&lvl(L)<4){const om=[3,2].filter(q=>!no(q));if(om.length)add(X,{lo:lvl(L)===1?6:lvl(L)===2?8:10,tag:'negx',force:1,len:om.length===1?{[om[0]]:4}:{},f:e=>om.every(q=>e.len[q]>3)&&!om.some(q=>e.len[q]>4&&lvl(low(q))===1)})}
   // new suits at the one level: the longest, or the cheapest of two four-card suits
   const one=[1,2,3].filter(q=>!no(q)&&lvl(low(q))===1);
   for(const q of one.filter(q=>q>1))add(low(q),{lo:6,by:'t',len:{[q]:bidR&&q===3?5:4},tag:'newsuit',force:1,f:e=>one.every(z=>z===q||z===1&&e.len[1]<=Math.max(4,e.len[q])||z>1&&(e.len[z]<e.len[q]||e.len[z]===e.len[q]&&(e.len[q]>4?q>z:q<z))||e.hcp<11&&z===1)});
   if(one.includes(1))add(low(1),{lo:6,by:'t',len:{1:4},tag:'newsuit',force:1});
   if(clean||dbled)for(const q of[2,1,0])if(!no(q)&&bidOf(2,q)<bidOf(2,s)&&(q!==2||s===3))add(bidOf(2,q),{lo:11,by:'t',len:{[q]:q===2?5:4},tag:'two1',force:1,f:e=>(e.hcp>9)&&!(M&&e.len[s]>3)&&[0,1,2].every(z=>no(z)||bidOf(2,z)>=bidOf(2,s)||e.len[z]<e.len[q]||z===q||e.len[z]===e.len[q]&&z<q||z===2&&e.len[z]<5)});
   if(bidR)for(const q of[3,2,1,0])if(!no(q)&&lvl(low(q))>1&&lvl(low(q))<4)add(low(q),{lo:lvl(low(q))===2?10:12,len:{[q]:5},tag:'newsuit',force:1});
   if(M&&clean)for(const q of[1,0])add(bidOf(2,q),{lo:13,len:{[q]:3},tag:'two1',force:1,f:e=>e.len[s]===3});
   if(!M){slamTry;add(bidOf(3,NT),{lo:13,hi:18,tag:'game',f:e=>e.bal&&hold(e)});add(bidOf(2,NT),{lo:11,hi:12,tag:'inv',f:e=>e.bal&&hold(e)});const k=s?4:5;add(bidOf(3,s),{by:s,lo:10,hi:12,len:{[s]:k},tag:'inv'});add(bidOf(2,s),{by:s,lo:6,hi:9,len:{[s]:k},tag:'raise'});add(bidOf(3,NT),{lo:13,tag:'game',f:hold});add(bidOf(2,NT),{lo:11,hi:12,tag:'inv',f:hold})}
   else{add(bidOf(3,NT),{lo:13,hi:17,tag:'game',f:hold})}
   if(lvl(low(NT))===1)add(bidOf(1,NT),{lo:6,hi:M?11:10,tag:'onent',f:hold});else if(bidR&&lvl(low(NT))===2)add(bidOf(2,NT),{lo:11,hi:12,tag:'inv',f:hold});
   pass({hi:bidR?9:5});return out}
  return general()}

 // --- I have spoken before
 const my=mine[mine.length-1],mt=my.r.tag,first=mine[0],R=auc[auc.length-1];
 if(st.by===pa&&pl){const t=pl.r.tag;
  // answers to Stayman, a transfer, Jacoby's forcing raise
  if(t==='stay'){const l=lvl(pl.c);add(bidOf(l,2),{len:{2:4},tag:'stayyes'});add(bidOf(l,3),{len:{3:4},tag:'stayyes'});add(bidOf(l,1),{max:{2:3,3:3},tag:'stayno'});return out.length?out:general()}
  if(t==='xfer'){const q=pl.r.suit,l=lvl(pl.c);if(l===2)add(bidOf(3,q),{lo:17,len:{[q]:4},tag:'xsuper'});add(bidOf(l,q),{tag:'xdone'});return out.length?out:general()}
  if(t==='jac'){const q=pl.r.suit;slamTry(q,19);add(bidOf(3,q),{lo:16,tag:'extra',force:1});add(bidOf(4,q),{tag:'game'});return out}
  if(t==='quant'){add(bidOf(6,NT),{lo:I[me].hi,tag:'slam'});pass();return out}
  if(['game','stop','slam','pregame','penpass'].includes(t)){// partner has chosen the contract; only a big surprise changes it
   if(t!=='slam')for(const s of[3,2])if(PI.len[s]>3)add(bidOf(4,NT),{by:s,lo:need(33),len:{[s]:Math.max(3,8-PI.len[s])},tag:'bw',suit:s,force:1,f:e=>e.aces>1});
   if(L===bidOf(3,NT))for(const s of[3,2])if(PI.len[s]>4||mt==='stayyes'&&I[me].len[s]>3&&PI.tag4===s)add(bidOf(4,s),{len:{[s]:3},tag:'pref'});
   if(L===bidOf(3,NT)&&mt==='stayyes')add(bidOf(4,3),{len:{3:4,2:4},tag:'pref'});pass();return out}
  if(t==='inv'){const s=str(pl.c);if(s<4&&s>1){slamTry(s,need(33));add(bidOf(4,s),{by:s,lo:Math.max(0,25-PI.lo),tag:'game'});pass();return out}
   if(s===NT){for(const q of[3,2])if(PI.len[q]>4)add(bidOf(4,q),{lo:need(25),len:{[q]:3},tag:'game'});for(const q of[3,2])if(PI.len[q]>4&&low(q)!==null&&lvl(low(q))===3)add(low(q),{len:{[q]:3},tag:'pref'});add(bidOf(3,NT),{lo:need(25),tag:'game'});if(mt==='open'&&str(my.c)<4&&low(str(my.c))<bidOf(3,NT))add(low(str(my.c)),{len:{[str(my.c)]:6},tag:'long'});pass();return out}
   if(s<2){add(bidOf(3,NT),{lo:need(25),tag:'game',f:hold});add(bidOf(5,s),{by:s,lo:need(28),tag:'game'});pass();return out}}
  if(t==='extra'){slamTry(str(pl.c),need(32));add(bidOf(4,str(pl.c)),{tag:'game'});return out}
 }
 // after my own Stayman or transfer
 if(mt==='stay'&&pl&&st.by===pa){const q=pl.r.tag==='stayyes'?str(pl.c):-1,two=lvl(my.c)===3;if(q>=0){slamTry(q,need(32));add(bidOf(4,q),{by:q,lo:need(25),len:{[q]:4},tag:'game'});if(!two)add(bidOf(3,q),{by:q,lo:need(23),hi:need(25)-1,len:{[q]:4},tag:'inv'})}
  add(bidOf(6,NT),{lo:need(33),tag:'slam'});add(bidOf(4,NT),{lo:need(31),hi:need(33)-1,tag:'quant'});add(bidOf(3,NT),{lo:need(two?24:25),tag:'game'});if(!two)add(bidOf(2,NT),{tag:'inv'});add(bidOf(3,NT),{tag:'game'});return out}
 if(mt==='xfer'&&pl&&st.by===pa){const q=my.r.suit,two=lvl(my.c)===3;slamTry(q,need(33));add(bidOf(4,q),{by:'t',lo:need(two?24:25),len:{[q]:6},tag:'game'});if(!two)add(bidOf(3,q),{lo:need(23),hi:need(25)-1,len:{[q]:6},tag:'inv'});add(bidOf(3,NT),{lo:need(two?24:25),len:{[q]:5},tag:'game'});if(!two)add(bidOf(2,NT),{lo:need(23),hi:need(25)-1,len:{[q]:5},tag:'inv'});pass();return out}
 // the strong two clubs opener describes the hand
 if(mt==='strong'&&pl&&st.by===pa){if(t0(pl)==='wait'){add(bidOf(2,NT),{lo:22,hi:24,bal:1,tag:'nt'});add(bidOf(3,NT),{lo:25,bal:1,tag:'nt'})}const o=e=>q=>[0,1,2,3].every(z=>e.len[z]<e.len[q]||z===q||e.len[z]===e.len[q]&&z<q);for(const q of[3,2,1,0])if(low(q)!==null)add(low(q),{len:{[q]:4},tag:'strongsuit',force:1,f:e=>o(e)(q)});return out.length?out:general()}
 if(pl&&pl.r.tag==='nt'&&mt==='wait'&&st.by===pa&&R===P&&L===bidOf(2,NT)){for(const q of[3,2])add(bidOf(3,q-1),{len:{[q]:5},tag:'xfer',suit:q,force:1});add(bidOf(3,0),{lo:2,tag:'stay',force:1,f:e=>e.len[3]===4||e.len[2]===4});add(bidOf(6,NT),{lo:11,tag:'slam'});add(bidOf(3,NT),{lo:2,tag:'game'});pass({hi:1});return out}
 if(pl&&pl.r.tag==='strongsuit'&&st.by===pa){const s=str(pl.c);if(s>1){slamTry(s,9);if(L<bidOf(3,s))add(bidOf(3,s),{by:s,lo:5,len:{[s]:3},tag:'extra',force:1});add(bidOf(4,s),{len:{[s]:3},tag:'game'})}for(const q of[3,2])if(q!==s&&low(q)!==null&&lvl(low(q))<4)add(low(q),{len:{[q]:5},tag:'newsuit',force:1});if(low(NT)<=bidOf(3,NT))add(low(NT),{tag:lvl(low(NT))===3?'game':'wait',force:lvl(low(NT))<3});if(s<4&&low(s)<=bidOf(5,s))add(low(s),{tag:'raise'});pass();return out}

 // the opener's second bid
 if(mine.length===1&&mt==='open'&&pl){const s=str(my.c),t=pl.r.tag,r=str(pl.c),forced=pl.r.force&&R===P&&st.by===pa;
  if(t==='raise'&&str(pl.c)===s){if(s>1){slamTry(s,25);add(bidOf(4,s),{by:'t',lo:18,tag:'game'});if(L<bidOf(3,s))add(bidOf(3,s),{by:'t',lo:16,hi:17,tag:'inv'})}else{add(bidOf(3,NT),{lo:18,tag:'game',f:hold});add(bidOf(2,NT),{lo:16,hi:17,tag:'inv',f:hold})}if(side(st.by)!==side(me)&&low(s)!==null&&lvl(low(s))<4)add(low(s),{len:{[s]:s>1?6:5},tag:'comp'});pass();return out}
  if(t==='negx'){const o=[3,2].filter(q=>!theirs.includes(q)&&q!==s);for(const q of o){add(bidOf(4,q),{by:q,lo:18,len:{[q]:4},tag:'game'});if(jump(q)!==null&&lvl(jump(q))<4)add(jump(q),{by:q,lo:15,hi:17,len:{[q]:4},tag:'inv'});if(low(q)!==null&&lvl(low(q))<4)add(low(q),{len:{[q]:4},tag:'nat'})}add(bidOf(3,NT),{lo:18,tag:'game',f:hold});if(lvl(low(NT))<3)add(low(NT),{lo:12,hi:17,tag:'rnt',f:hold});for(const q of[1,0])if(q!==s&&!theirs.includes(q)&&low(q)!==null&&lvl(low(q))<4)add(low(q),{len:{[q]:4},tag:'second'});if(low(s)!==null)add(low(s),{len:{[s]:5},tag:'long'});add(low(s),{tag:'long'});pass();return out}
  if(['newsuit','onent','two1'].includes(t)&&pl.c>=0){const two=t==='two1'||lvl(pl.c)===2&&t==='newsuit',M=r===2||r===3;
   if(M&&t!=='onent'){const n=PI.len[r]>4?3:4;if(!two){add(bidOf(4,r),{by:r,lo:19,len:{[r]:n},tag:'game'});add(bidOf(3,r),{by:r,lo:16,hi:18,len:{[r]:n},tag:'inv'});if(L<bidOf(2,r))add(bidOf(2,r),{by:r,lo:0,hi:15,len:{[r]:n},tag:'raise'})}else{add(bidOf(4,r),{by:r,lo:14,len:{[r]:n},tag:'game'});add(bidOf(3,r),{by:r,len:{[r]:n},tag:'inv'})}}
   if(!two){if(L<bidOf(2,NT))add(bidOf(2,NT),{lo:18,hi:19,tag:'jumpnt',bal:1,f:hold,...(t==='onent'?{tag:'inv'}:{})});
    if(s>1){add(bidOf(4,s),{by:'t',lo:20,len:{[s]:6},tag:'game'})}
    if(L<bidOf(3,s))add(bidOf(3,s),{by:'t',lo:17,hi:19,len:{[s]:6},tag:'inv'});
    if(t!=='onent')for(const q of[2,3])if(q!==s&&q!==r&&!theirs.includes(q)&&low(q)!==null&&lvl(low(q))===1)add(low(q),{len:{[q]:4},tag:'second'});
    if(t!=='onent'&&lvl(low(NT))===1)add(low(NT),{lo:12,hi:14,bal:1,tag:'rnt',f:hold});
    for(const q of[3,2,1,0]){if(q===s||q===r||theirs.includes(q)||low(q)===null)continue;const c=low(q);if(lvl(c)===2&&c<bidOf(2,s)){if(jump(q)!==null)add(jump(q),{by:'t',lo:20,len:{[q]:4},tag:'jumpshift',force:1});add(c,{len:{[q]:4},tag:'second',f:e=>e.len[s]>4||e.len[q]>3&&!e.bal})}else if(lvl(c)===2)add(c,{lo:17,len:{[q]:4,[s]:5},tag:'reverse',force:1})}
    if(L<bidOf(2,s))add(bidOf(2,s),{len:{[s]:t==='onent'?6:5},tag:'long',f:e=>t!=='onent'||!e.bal});
    if(r<2&&t!=='onent'&&low(r)!==null&&lvl(low(r))===2)add(low(r),{len:{[r]:4},tag:'raise'});
    if(t==='onent'){if(low(s)!==null&&lvl(low(s))===2)add(low(s),{len:{[s]:6},tag:'long'});pass();return out}
    if(forced){if(lvl(low(NT))===1)add(low(NT),{tag:'rnt',hi:16});if(low(s)!==null)add(low(s),{tag:'long'});}pass();return out}
   // after two over one: partner has 11 or more, so we usually reach game
   if(s>1)add(bidOf(4,s),{by:'t',lo:17,len:{[s]:7},tag:'game'});add(bidOf(3,NT),{lo:15,tag:'game',f:e=>hold(e)&&e.len.every(l=>l>1)});
   if(s>1&&low(s)!==null&&lvl(low(s))===2)add(low(s),{len:{[s]:6},tag:'long',force:1});for(const q of[3,2,1,0])if(q!==s&&q!==r&&low(q)!==null&&lvl(low(q))<=2+(q<s?1:0)&&!theirs.includes(q))add(low(q),{lo:lvl(low(q))===3?14:0,len:{[q]:4},tag:'second',force:1});
   if(r<2&&low(r)!==null&&lvl(low(r))===3)add(low(r),{len:{[r]:4},tag:'raise',force:1});if(low(NT)!==null&&lvl(low(NT))===2)add(low(NT),{tag:'rnt',force:1,f:hold});if(low(s)!==null&&lvl(low(s))<4)add(low(s),{tag:'long',force:1});return general()}
 }
 // partner redoubled, doubled again, or anything else
 if(mt==='takeout'&&pl&&st.by===pa){const s=str(pl.c);if(s<4){if(s>1)add(bidOf(4,s),{by:s,lo:need(25),len:{[s]:3},tag:'game'});if(jump(s)!==null&&lvl(low(s))<4)add(low(s),{by:s,lo:16,hi:18,len:{[s]:4},tag:'inv'})}for(const q of[3,2,1,0])if(q!==s&&!theirs.includes(q)&&low(q)!==null&&lvl(low(q))<4)add(low(q),{lo:17,len:{[q]:5},tag:'strongover'});if(lvl(low(NT))<3)add(low(NT),{lo:18,hi:21,tag:'ntover',f:hold});pass();return out}
 return general()}
const t0=x=>x.r.tag;

// The call for a hand, by the rules above
function bid(hand,auc,dealer){const e=look(hand),r=rules(auc,dealer).find(r=>fits(r,e));return r||{c:P,lo:0,hi:37,by:'h',len:{},tag:'pass'}}
const meaning=(auc,dealer,i)=>shown(auc.slice(0,i+1),dealer).T[i];

// ---------- Playing the cards. Hands are kept as 16 numbers, one for each seat and suit, with a bit for each rank.
const masks=hands=>{const m=new Int32Array(16);hands.forEach((h,q)=>{for(const c of h)m[q*4+suitOf(c)]|=1<<rankOf(c)});return m};
const hi=x=>31-Math.clz32(x),lo=x=>31-Math.clz32(x&-x),pop=x=>{let n=0;while(x){x&=x-1;n++}return n};
const beats=(a,b,tr)=>suitOf(a)===suitOf(b)?a>b:suitOf(a)===tr;
function winner(trick,tr){let w=trick[0];for(const t of trick)if(beats(t.c,w.c,tr))w=t;return w.q}
const legalCards=(hand,led)=>{const f=led<0?[]:hand.filter(c=>suitOf(c)===led);return f.length?f:hand};

// Perfect play for the last few tricks, with all cards known. Returns the tricks that seats 0 and 2 take.
let nodes=0;
function solve(m,lead,tr,n,tt){
 const rec=(m,q,k,led,wc,wq,a,b,left)=>{// k cards on the table; wc best card, wq who played it; left: tricks still to play, with this one
  if(!left)return 0;nodes++;
  let key;if(!k){key=m[0]+','+m[1]+','+m[2]+','+m[3]+','+m[4]+','+m[5]+','+m[6]+','+m[7]+','+m[8]+','+m[9]+','+m[10]+','+m[11]+','+m[12]+','+m[13]+','+m[14]+','+m[15]+','+q;const h=tt.get(key);if(h){if(h[0]>=b)return h[0];if(h[1]<=a)return h[1];a=Math.max(a,h[0]);b=Math.min(b,h[1]);if(a>=b)return a}}
  const max=(q&1)===0,A=a,B=b;let best=max?-1:99;const base=q*4,must=k&&m[base+led];
  const go=c=>{const s=c/13|0,bit=1<<c%13;m[base+s]^=bit;let nw=wc,nq=wq;if(!k||(s===(wc/13|0)?c>wc:s===tr)){nw=c;nq=q}let v;
   if(k===3){const t=(nq&1)===0?1:0;v=t+rec(m,nq,0,-1,-1,-1,a-t,b-t,left-1)}else v=rec(m,(q+1)&3,k+1,k?led:s,nw,nq,a,b,left);
   m[base+s]^=bit;if(max){if(v>best)best=v;if(v>a)a=v}else{if(v<best)best=v;if(v<b)b=v}return a>=b};
  let done=false;
  for(let i=0;i<4&&!done;i++){const s=must?led:tr<4&&!k?(tr+4-i)%4:tr<4?(tr+i)%4:i;const h=m[base+s];if(!h){if(must)break;continue}
   // cards that touch, with nobody else holding one between them, are the same card
   const others=(m[s]|m[4+s]|m[8+s]|m[12+s])&~h;const list=[];let x=h,prev=-1;while(x){const r=hi(x);x^=1<<r;if(prev>=0&&!(others&((1<<prev)-1&~((2<<r)-1)))&&!(k&&s===(wc/13|0)&&wc%13>r&&wc%13<prev)){prev=r;list[list.length-1]=s*13+r;continue}prev=r;list.push(s*13+r)}
   // try likely winners first when they win, else low cards
   const wins=!k||(s===(wc/13|0)?list[0]>wc:s===tr);if(!wins||k===3&&s===(wc/13|0)){list.reverse()}
   if(k===3&&wins){list.sort((p,r)=>{const wp=s===(wc/13|0)?p>wc:true,wr=s===(wc/13|0)?r>wc:true;return wr-wp||p-r})}
   for(const c of list)if(go(c)){done=true;break}
   if(must)break}
  if(key!==undefined){const o=tt.get(key)||[0,left];if(best<=A)tt.set(key,[o[0],Math.min(o[1],best)]);else if(best>=B)tt.set(key,[Math.max(o[0],best),o[1]]);else tt.set(key,[best,best])}
  return best};
 return rec(m,lead,0,-1,-1,-1,-1,n+1,n)}

// A sensible card, fast. It is used thousands of times to play imagined deals to the end.
function quick(m,q,k,led,wc,wq,tr,decl){const b=q*4,mine=m[b+(led<0?0:led)],nx=(q+1)&3,pq=(q+2)&3,pr=(q+3)&3,U=s=>m[s]|m[4+s]|m[8+s]|m[12+s];
 const toss=()=>{let best=-1,v=1e9;for(let s=0;s<4;s++){const h=m[b+s];if(!h||s===tr)continue;const r=lo(h),n=pop(h),top=hi(U(s));let x=r*2-n*1.5+(r===top?14:0);if(n===2&&(h>>hi(h)&1)&&hi(h)===top-1)x+=8;if(x<v){v=x;best=s*13+r}}if(best<0&&tr<4&&m[b+tr])best=tr*13+lo(m[b+tr]);return best};
 if(k){const ws=wc/13|0,mate=(wq&1)===(q&1);
  if(mine){if(tr<4&&ws===tr&&led!==tr)return led*13+lo(mine);const over=mine&~((2<<wc%13)-1);if(k===3)return led*13+(mate||!over?lo(mine):lo(over));
   if(!over)return led*13+lo(mine);const nh=m[nx*4+led],ruff=tr<4&&!nh&&m[nx*4+tr]&&led!==tr,nb=nh?hi(nh):-1;
   if(k===2){if(mate&&wc%13>nb)return led*13+lo(mine);if(ruff)return led*13+lo(mine);const good=nb<0?over:over&~((2<<nb)-1);return led*13+(good?lo(good):mate?lo(mine):lo(mine))}
   // second to play: usually low, unless a high card is about to be lost or a trick can be won cheaply and partner cannot help
   const ph=m[pq*4+led],pb=ph?hi(ph):-1,need=Math.max(nb,wc%13),good=over&~(need<0?0:(2<<need)-1);if(good&&pb<need&&!ruff)return led*13+lo(good);return led*13+lo(mine)}
  const t=tr<4?m[b+tr]:0;if(t&&led!==tr){const oh=ws===tr?t&~((2<<wc%13)-1):t;const nh=m[nx*4+led],nb=k<3&&nh?hi(nh):-1;if(oh&&!(mate&&(k===3||ws===tr||wc%13>nb&&!(k<3&&!nh&&m[nx*4+tr]))))return tr*13+lo(oh)}
  return toss()}
 // leading
 const mineSide=(q&1)===(decl&1),o1=nx*4,o2=pr*4,ph=pq*4;
 if(tr<4&&mineSide&&(m[o1+tr]|m[o2+tr])&&m[b+tr]){const our=m[b+tr]|m[ph+tr],th=m[o1+tr]|m[o2+tr];if(hi(our)>hi(th)||pop(our)>pop(th)+2)return tr*13+(hi(m[b+tr])>hi(th)?hi(m[b+tr]):lo(m[b+tr]))}
 let best=-1,v=-1e9;for(let s=0;s<4;s++){const h=m[b+s];if(!h)continue;const op=m[o1+s]|m[o2+s],p=m[ph+s],top=hi(h),ob=op?hi(op):-1,pb=p?hi(p):-1,danger=tr<4&&s!==tr&&(!m[o1+s]&&m[o1+tr]||!m[o2+s]&&m[o2+tr]);let x,c;
  if(top>ob&&!danger){x=20+pop(h);c=s*13+top}else if(pb>ob&&!danger){x=19+pop(p);c=s*13+lo(h)}
  else{x=pop(h)+pop(p)-pop(op)*.4+(pb>8&&pb<ob?3:0)-(top===ob-1&&pop(h)<3?3:0)-(s===tr?3:0);if(!mineSide&&tr<4&&pop(h)===1&&m[b+tr])x+=5;c=s*13+(top>8&&h>>(top-1)&1?top:lo(h))}
  if(x>v){v=x;best=c}}
 return best}

// Plays an imagined deal to the end: quick play first, then perfect play for the last cards. Returns tricks for seats 0 and 2.
function playout(m,q,trick,tr,decl,end){let won=0,k=trick.length,led=k?suitOf(trick[0].c):-1,wc=-1,wq=-1;for(const t of trick)if(wc<0||beats(t.c,wc,tr)){wc=t.c;wq=t.q}
 for(;;){if(!k){let n=0;for(let s=0;s<4;s++)n+=pop(m[q*4+s]);if(n<=end)return won+(n?solve(m,q,tr,n,new Map()):0)}
  const c=quick(m,q,k,led,wc,wq,tr,decl),s=c/13|0;m[q*4+s]&=~(1<<c%13);if(!k){led=s;wc=c;wq=q}else if(beats(c,wc,tr)){wc=c;wq=q}
  if(++k===4){if((wq&1)===0)won++;q=wq;k=0;led=-1;wc=-1}else q=(q+1)&3}}

// ---------- Choosing a card without seeing the hidden hands
// g: {hands, dealer, auc, con, plays:[{q,c}], trick, turn, won:[ns,ew]}. Only what this seat may see is used.
function imagine(g,me,careful){const seen=new Set(g.plays.map(p=>p.c)),dummy=(g.con.decl+2)%4,open=new Set([me]);if(g.plays.length)open.add(dummy);if(me===dummy)open.add(g.con.decl);
 const pool=[],gone=[0,1,2,3].map(()=>[0,0,0,0]),voids=[0,1,2,3].map(()=>[false,false,false,false]);
 const deck=new Set([...g.hands.flat(),...seen]);for(const c of deck)if(!seen.has(c)&&![...open].some(q=>g.hands[q].includes(c)))pool.push(c);
 let led=-1;g.plays.forEach((p,i)=>{if(i%4===0)led=suitOf(p.c);gone[p.q][suitOf(p.c)]++;if(suitOf(p.c)!==led)voids[p.q][led]=true});
 const hidden=[0,1,2,3].filter(q=>!open.has(q)),I=careful?shown(g.auc,g.dealer).I:null,ptsGone=[0,0,0,0];for(const p of g.plays)ptsGone[p.q]+=Math.max(0,rankOf(p.c)-8);
 return()=>{let best=null,bv=1e9;for(let t=0;t<(careful?14:1);t++){const h=[[],[],[],[]],room=hidden.map(q=>g.hands[q].length);
   // cards with fewer possible homes are placed first
   const cards=shuffle(pool.slice()).sort((a,b)=>hidden.filter(q=>!voids[q][suitOf(a)]).length-hidden.filter(q=>!voids[q][suitOf(b)]).length);let ok=true;
   for(const c of cards){const can=hidden.map((q,i)=>i).filter(i=>room[i]>0&&!voids[hidden[i]][suitOf(c)]);if(!can.length){ok=false;break}let tot=can.reduce((a,i)=>a+room[i],0),r=Math.random()*tot,pick=can[0];for(const i of can){r-=room[i];if(r<0){pick=i;break}}h[hidden[pick]].push(c);room[pick]--}
   if(!ok)continue;let v=0;if(careful)for(const q of hidden){const i=I[q];let p=ptsGone[q];const n=gone[q].slice();for(const c of h[q]){p+=Math.max(0,rankOf(c)-8);n[suitOf(c)]++}v+=Math.max(0,i.lo-1-p)+Math.max(0,p-i.hi-1);for(let s=0;s<4;s++)v+=2*Math.max(0,i.len[s]-n[s])}
   if(v<bv){bv=v;best=h;if(!v)break}}
  if(!best){best=[[],[],[],[]];const c=shuffle(pool.slice());for(const q of hidden)best[q]=c.splice(0,g.hands[q].length)}
  for(const q of open)best[q]=g.hands[q];return best}}

// The usual opening leads: partner's suit, top of a sequence, a singleton, fourth best
function openingLead(g,me){const h=g.hands[me],tr=g.con.trump,I=shown(g.auc,g.dealer).I,by=[0,1,2,3].map(s=>h.filter(c=>suitOf(c)===s).sort((a,b)=>b-a)),pi=I[(me+2)%4],d=I[g.con.decl],y=I[(g.con.decl+2)%4];let best=null,v=-99;
 for(let s=0;s<4;s++){const c=by[s];if(!c.length)continue;const r=c.map(rankOf),seq=r.length>1&&r[0]>8&&r[1]===r[0]-1;let x,k;
  if(tr===NT){x=c.length*1.6+(seq?3:0)+r.filter(z=>z>8).length*.5;k=seq?c[0]:c.length>3?c[3]:c.length===3&&r[0]>8?c[2]:c[0]}
  else{x=s===tr?-1:seq?6+(r[0]===12?3:r[0]===11?2:0):c.length===1?(by[tr].length&&by[tr].length<4?6:3):c.length===2&&r[0]<10?3:r[0]===12?-3:r[0]===11?-1:2+(c.length>3?1:0);k=seq?c[0]:c.length<3?c[0]:r[0]===12?c[0]:c.length>3?c[3]:c[2]}
  x+=pi.len[s]>4?5:pi.len[s]>3?2:0;x-=(d.len[s]>3?2.5:0)+(y.len[s]>3?2:0);if(x>v){v=x;best=k}}
 return best}

// level 0 easy, 1 medium, 2 hard. ms: the longest it may think.
function card(g,level,ms=260){const me=g.turn,hand=g.hands[me],led=g.trick.length?suitOf(g.trick[0].c):-1,can=legalCards(hand,led),tr=g.con.trump,dummy=(g.con.decl+2)%4;if(can.length===1)return can[0];
 if(level<2&&Math.random()<(level?.05:.2)){const low=can.slice().sort((a,b)=>rankOf(a)-rankOf(b));return low[Math.floor(Math.random()*low.length)]}
 if(!g.plays.length)return openingLead(g,me);
 // the same card in different clothes: keep the lowest of touching ones
 const out=new Set(g.plays.map(p=>p.c));const uniq=can.slice().sort((a,b)=>a-b).filter((c,i,a)=>{if(!i)return true;const p=a[i-1];if(suitOf(p)!==suitOf(c))return true;for(let x=p+1;x<c;x++)if(!out.has(x)&&!hand.includes(x))return true;return false});
 if(uniq.length===1)return uniq[0];
 const n=hand.length,world=imagine(g,me,level>0),score=uniq.map(()=>0),end=n<=6?6:n<=8?5:4,max=level===2?90:level===1?5:2,t0=Date.now(),ours=side(me)===0?0:1,need=side(g.con.decl)===ours?g.con.level+6-g.won[ours]:(g.size||13)+1-(g.con.level+6)-g.won[ours];
 for(let t=0;t<max;t++){const w=masks(world());uniq.forEach((c,i)=>{const m=w.slice();m[me*4+suitOf(c)]&=~(1<<rankOf(c));const trick=[...g.trick,{q:me,c}];let q=(me+1)%4,got=0,tk=trick;if(trick.length===4){q=winner(trick,tr);if(side(q)===0)got=1;tk=[]}
   const left=n-(trick.length===4?1:0),ns=got+playout(m,q,tk,tr,g.con.decl,end),mineT=ours===0?ns:n-ns;score[i]+=mineT+(mineT>=need?2.2:0)-rankOf(c)*.004});
  if(Date.now()-t0>ms&&t>1)break}
 let b=0;score.forEach((x,i)=>{if(x>score[b]+1e-9)b=i});return uniq[b]}

// ---------- Scoring, as in duplicate bridge
function points(con,tricks,vul){const over_=tricks-con.level-6,m=con.dbl?con.dbl*2:1,minor=con.trump<2;
 if(over_<0){const d=-over_;if(!con.dbl)return-d*(vul?100:50);let x=0;for(let i=1;i<=d;i++)x+=vul?(i===1?200:300):i===1?100:i<4?200:300;return-x*con.dbl}
 const base=(con.trump===NT?10:0)+con.level*(minor?20:30),t=base*m;let x=t+(t>=100?(vul?500:300):50);if(con.level===6)x+=vul?750:500;if(con.level===7)x+=vul?1500:1000;if(con.dbl)x+=50*con.dbl;
 return x+over_*(con.dbl?(vul?200:100)*con.dbl:minor?20:30)}
// Four deals make a match. Who is vulnerable: nobody, then the dealer's side twice, then everyone.
const vulnerable=(n,dealer)=>n===0?[false,false]:n===3?[true,true]:[side(dealer)===0,side(dealer)===1];
return{P,X,XX,NT,bidOf,lvl,str,suitOf,rankOf,side,deal,look,standing,legal,over,contract,rules,shown,bid,meaning,winner,legalCards,card,points,vulnerable,masks,solve,playout,stats:()=>nodes}})();
