// The poker brain: the rules of no-limit Texas hold'em, how good a hand is, and how the others think.
// Nobody peeks: a player only ever looks at its own two cards, the table, and what everybody has done so far.
const Poker=(()=>{
const N=5; // seats: 0 is you, then clockwise
// Cards are numbers: suit * 13 + rank. Suits: clubs, diamonds, hearts, spades. Ranks: 0 is a two, 12 is an ace.
const rk=c=>c%13,su=c=>c/13|0,hi=x=>31-Math.clz32(x);
const STR=new Int8Array(8192).fill(-1);for(let m=0;m<8192;m++){for(let h=12;h>3;h--)if((m>>h-4&31)===31){STR[m]=h;break}if(STR[m]<0&&(m&0x100f)===0x100f)STR[m]=3}
const bits=x=>{let n=0;for(;x;x&=x-1)n++;return n},five=(m,k)=>{let v=0;for(let i=0;i<5;i++){v<<=4;if(i<k&&m){const h=hi(m);v|=h;m^=1<<h}}return v};
// Best five out of up to seven cards, as one number: bigger is better. v >> 20 is the kind of hand, 0 (nothing) to 8 (straight flush)
function best(a,n=a.length){let c0=0,c1=0,c2=0,c3=0;for(let i=0;i<n;i++){const c=a[i],b=1<<c%13;c<13?c0|=b:c<26?c1|=b:c<39?c2|=b:c3|=b}
 const any=c0|c1|c2|c3,two=c0&c1|c2&c3|(c0|c1)&(c2|c3);let fl=0;if(n>4)for(const m of[c0,c1,c2,c3])if(bits(m)>4)fl=m;
 if(fl&&STR[fl]>=0)return 8<<20|STR[fl]<<16;
 if(two){const q=c0&c1&c2&c3;if(q){const h=hi(q);return 7<<20|h<<16|(any^1<<h?hi(any^1<<h):0)<<12}
  const t=c0&c1&(c2|c3)|c2&c3&(c0|c1);if(t){const h=hi(t),r=two&~(1<<h);if(r)return 6<<20|h<<16|hi(r)<<12;if(fl)return 5<<20|five(fl,5);if(STR[any]>=0)return 4<<20|STR[any]<<16;return 3<<20|h<<16|five(any&~(1<<h),2)>>4}
  if(fl)return 5<<20|five(fl,5);if(STR[any]>=0)return 4<<20|STR[any]<<16;
  const h=hi(two),r=two&~(1<<h);if(r){const g=hi(r),k=any&~(1<<h)&~(1<<g);return 2<<20|h<<16|g<<12|(k?hi(k):0)<<8}
  return 1<<20|h<<16|five(any&~(1<<h),3)>>4}
 if(fl)return 5<<20|five(fl,5);if(STR[any]>=0)return 4<<20|STR[any]<<16;return five(any,5)}
const kind=v=>v>>20;
// Which five of the seven cards make the hand
function bestFive(a){if(a.length<=5)return a;const v=best(a);for(let i=0;i<a.length;i++){const b=a.filter((_,j)=>j!==i);if(best(b)===v)return bestFive(b)}return a}

// ---------- Two cards: all 1,326 pairs, and how each one ranks before the flop (0 is the best, 1 the worst)
const PA=[],PB=[],ID=[];for(let a=0;a<52;a++){ID[a]=[]}for(let a=0;a<52;a++)for(let b=a+1;b<52;b++){ID[a][b]=ID[b][a]=PA.length;PA.push(a);PB.push(b)}
const RANKED='AA KK QQ JJ AKs TT AQs 99 AKo AJs 88 AQo ATs 77 AJo A9s KQs 66 ATo A8s KJs A7s A6s 55 A5s KQo KTs A9o A4s QJs A3s A8o A2s 44 KJo QTs JTs KTo K9s A7o 33 K8s J9s A5o QJo A6o Q9s T9s K7s K6s A4o 22 J8s Q8s A3o QTo K5s JTo 98s T8s A2o Q7s K4s K9o T7s K3s Q6s 87s K2s Q5s J7s Q9o J9o 97s T9o K8o Q4s T6s 76s Q3s 86s J6s K7o 96s Q2s K6o J5s J8o K5o J4s Q8o 85s 98o 75s 65s T5s J3s T8o K4o J2s T4s 95s Q7o 54s 87o 97o J7o Q6o T3s K2o K3o T7o 64s Q5o 74s T2s 93s Q3o 84s 94s J5o Q4o 76o 96o 92s 86o T6o J6o 83s 65o J4o 43s 82s Q2o 73s 53s 63s J3o 75o T5o 72s 52s 85o J2o 62s 54o T4o 42s 95o T2o 32s T3o 64o 74o 93o 94o 84o 53o 92o 73o 83o 63o 43o 82o 52o 62o 72o 42o 32o'.split(' ');
const key=(a,b)=>{const x=rk(a),y=rk(b),h=Math.max(x,y),l=Math.min(x,y),s='23456789TJQKA';return s[h]+s[l]+(h===l?'':su(a)===su(b)?'s':'o')};
const PCT=new Float32Array(1326);{const at={};let n=0;for(const k of RANKED){const w=k.length<3?6:k[2]==='s'?4:12;at[k]=(n+w/2)/1326;n+=w}for(let i=0;i<1326;i++)PCT[i]=at[key(PA[i],PB[i])]??1}
const pct=(a,b)=>PCT[ID[a][b]];

// ---------- A hand of poker. Everything in it is plain data, so a hand can be saved and picked up again.
const shuffled=(r=Math.random)=>{const d=[...Array(52).keys()];for(let i=51;i>0;i--){const j=Math.floor(r()*(i+1));[d[i],d[j]]=[d[j],d[i]]}return d};
const after=(q,ok)=>{for(let i=1;i<=N;i++){const x=(q+i)%N;if(ok(x))return x}return-1};
function deal(stacks,btn,bb,deck=shuffled()){const H={bb,btn,deck,from:[...stacks],log:[]};return begin(H)}
function begin(H){H.st=[...H.from];H.inv=H.st.map(()=>0);H.bet=H.st.map(()=>0);H.out=H.st.map(()=>false);H.done=H.st.map(()=>false);H.board=[];H.street=0;H.cur=H.bb;H.step=H.bb;H.raises=0;H.last=-1;H.over=false;
 H.hole=H.st.map((_,q)=>{const i=(q-H.btn-1+N)%N;return[H.deck[i],H.deck[i+N]]});const put=(q,x)=>{x=Math.min(x,H.st[q]);H.st[q]-=x;H.bet[q]+=x;H.inv[q]+=x};H.sb=(H.btn+1)%N;H.big=(H.btn+2)%N;put(H.sb,H.bb/2);put(H.big,H.bb);H.turn=after(H.big,q=>H.st[q]>0);return H}
const live=H=>H.out.map((o,q)=>o?-1:q).filter(q=>q>=0),pot=H=>H.inv.reduce((a,b)=>a+b,0),owe=(H,q)=>Math.min(H.st[q],H.cur-H.bet[q]);
// The smallest and the biggest raise (as a total for this round), or null when raising is not possible
function room(H,q){const most=H.bet[q]+H.st[q];if(most<=H.cur||live(H).every(x=>x===q||!H.st[x]))return null;if(H.done[q]&&H.cur-H.bet[q]<H.step&&H.cur>H.bet[q])return null;return[Math.min(most,H.cur+H.step),most]}
// a: 'f' fold, 'c' check or call, or a number: raise to that much. Says whether the round of betting is over
function act(H,a){const q=H.turn;H.log.push(a);if(a==='f')H.out[q]=true;else if(a==='c'){const x=owe(H,q);H.st[q]-=x;H.bet[q]+=x;H.inv[q]+=x}
 else{const x=a-H.bet[q],up=a-H.cur;H.st[q]-=x;H.bet[q]+=x;H.inv[q]+=x;if(up>=H.step){H.step=up;H.done.fill(false)}H.cur=a;H.raises++;H.last=q;H.ag=q}
 H.done[q]=true;if(live(H).length===1){H.turn=-1;return true}
 const nx=after(q,x=>!H.out[x]&&H.st[x]>0&&(!H.done[x]||H.bet[x]<H.cur));H.turn=nx<0||nx===q?-1:nx;
 // nobody left to answer: everyone else is all in and paid
 if(H.turn>=0&&H.bet[H.turn]>=H.cur&&live(H).filter(x=>H.st[x]>0).length<2)H.turn=-1;return H.turn<0}
// The next cards. True when the hand is finished
function next(H){if(live(H).length===1||H.street===3){H.over=true;H.turn=-1;return true}H.street++;H.board=H.deck.slice(2*N,2*N+[0,3,4,5][H.street]);H.bet.fill(0);H.done.fill(false);H.cur=0;H.step=H.bb;H.raises=0;H.prev=H.ag;H.ag=-1;const can=live(H).filter(q=>H.st[q]>0);H.turn=can.length<2?-1:after(H.btn,q=>!H.out[q]&&H.st[q]>0);return false}
// Who gets what: chips nobody matched go back first, then the pot, and side pots when somebody is all in
function settle(H){const inv=[...H.inv],got=inv.map(()=>0),L=live(H);const top=Math.max(...inv),t=inv.indexOf(top),second=Math.max(...inv.filter((_,q)=>q!==t));let back=null;if(top>second){inv[t]-=top-second;got[t]+=top-second;back=[t,top-second]}
 const val=H.hole.map((h,q)=>L.includes(q)&&H.board.length===5?best([...h,...H.board]):0),pots=[];let level=0;const steps=[...new Set(L.map(q=>inv[q]))].sort((a,b)=>a-b);
 for(const x of steps){let p=0;inv.forEach(v=>p+=Math.max(0,Math.min(v,x)-level));const W0=L.filter(q=>inv[q]>=x),m=Math.max(...W0.map(q=>val[q])),W=W0.filter(q=>val[q]===m);if(p){const each=Math.floor(p/W.length);let odd=p-each*W.length;for(let i=1;i<=N;i++){const q=(H.btn+i)%N;if(W.includes(q)){got[q]+=each+(odd>0?1:0);odd--}}const z=pots[pots.length-1];if(z&&z.w.join()===W.join())z.p+=p;else pots.push({p,w:W})}level=x}
 return{got,pots,val,back,shown:L.length>1}}
const replay=S=>{const H=begin({bb:S.bb,btn:S.btn,deck:S.deck,from:[...S.from],log:[]});const R=reads();for(const a of S.log){while(H.turn<0&&!H.over)next(H);if(H.over)break;watch(R,H,H.turn,a);act(H,a)}return{H,R}};

// ---------- Reading the others. For each seat: how well every pair of cards fits what that player has done
const reads=()=>[...Array(N)].map(()=>new Float32Array(1326));
// How strong each pair is on this board: the share of hands it beats now, and the chance to improve
const seen_={k:'',v:null};
function strength(board){const k=board.join();if(seen_.k===k)return seen_.v;const n=board.length,dead=new Uint8Array(52);for(const c of board)dead[c]=1;const v=new Float64Array(1326),L=[],es=new Float32Array(1326),hs=new Float32Array(1326),dr=new Float32Array(1326),h=[...board,0,0];
 const sc=[0,0,0,0];for(const c of board)sc[su(c)]++;let bm=0;for(const c of board)bm|=1<<rk(c);
 for(let i=0;i<1326;i++){const a=PA[i],b=PB[i];if(dead[a]||dead[b]){v[i]=-1;continue}h[n]=a;h[n+1]=b;v[i]=best(h);L.push(v[i])}
 L.sort((a,b)=>a-b);const lo=x=>{let a=0,b=L.length;while(a<b){const m=a+b>>1;L[m]<x?a=m+1:b=m}return a},up=x=>{let a=0,b=L.length;while(a<b){const m=a+b>>1;L[m]<=x?a=m+1:b=m}return a};const memo=new Map();
 for(let i=0;i<1326;i++){if(v[i]<0){hs[i]=es[i]=-1;continue}let p=memo.get(v[i]);if(p===undefined){p=(lo(v[i])+up(v[i]))/2/L.length;memo.set(v[i],p)}hs[i]=p;let o=0;if(n<5&&kind(v[i])<4){const a=PA[i],b=PB[i];if(sc[su(a)]+(su(a)===su(b)?2:1)===4||sc[su(b)]+(su(a)===su(b)?2:1)===4)o=9;const m=bm|1<<rk(a)|1<<rk(b);let s=0;for(let r=0;r<13;r++)if(!(m>>r&1)&&STR[m|1<<r]>=0&&STR[bm|1<<r]<0)s+=4;o+=o&&s?s*.75:s}
  dr[i]=o;es[i]=p+(1-p)*(o?1-Math.pow(1-o/47,5-n):0)*.8}
 seen_.k=k;return seen_.v={v,hs,es,dr}}
const smooth=(x,a,b)=>x<=a?0:x>=b?1:(x=(x-a)/(b-a),x*x*(3-2*x));
// Where somebody sits: 0 the button, 1 small blind, 2 big blind, 3 first to speak, 4 the next one
const place=(H,q)=>(q-H.btn+N)%N,OPEN=[.44,.36,.16,.2,.28];
// Before a player acts: how likely would each pair do this? The answers add up in the reads (as logarithms)
function watch(R,H,q,a){const r=R[q],to=owe(H,q),raise=typeof a==='number';if(a==='f')return;
 if(!H.street){const op=OPEN[place(H,q)],n=H.raises,x=raise?0:Math.max(1,(H.cur)/H.bb);for(let i=0;i<1326;i++){const p=PCT[i];let k;
   if(raise)k=n===0?.05+.95*(1-smooth(p,op*.9,op*1.35)):n===1?.04+.96*(1-smooth(p,.055,.13))+.1*(p>.2&&p<.42?1:0):.02+.98*(1-smooth(p,.025,.065));
   else if(!to)k=.2+.8*smooth(p,.06,.2);
   else if(n===0)k=(.3+.7*smooth(p,.05,.18))*(.08+.92*(1-smooth(p,.45,.85)));
   else{const w=(n===1?.36:.13)*Math.pow(2.5/Math.max(1.5,Math.min(x,14)/(n===1?1:3.4)),.5)*(place(H,q)===2&&n===1?1.45:1);k=(.3+.7*smooth(p,.015,n===1?.07:.04))*(.05+.95*(1-smooth(p,w*.85,w*1.6)))}
   r[i]+=Math.log(k)}return}
 const{es,dr,hs}=strength(H.board),P=pot(H),size=raise?(a-H.cur)/(P+to):to/P,river=H.street===3;
 for(let i=0;i<1326;i++){const e=es[i];if(e<0)continue;let k;const d=dr[i]>7;
  if(raise)k=H.cur?.03+.97*smooth(e,.76,.93)+(d?.28:0):.16+.84*smooth(e,.5+Math.min(.18,size*.16),.8+Math.min(.1,size*.08))+(d&&!river?.35:0)+(hs[i]<.3?.1:0);
  else if(!to)k=1-.62*smooth(e,.66,.92);
  else{const need=to/(P+to);k=(.03+.97*smooth(e,need*.95+.04,need*.95+.42))*(1-.45*smooth(e,.9,.98))}
  r[i]+=Math.log(Math.max(.01,Math.min(1,k)))}}

// How often would this hand win from here, against what the others probably have? k: how much attention goes to what they did
function chance(H,q,R,k,runs,rand=Math.random,who=null){const me=H.hole[q],foes=who||live(H).filter(x=>x!==q),dead=new Uint8Array(52);for(const c of[...me,...H.board])dead[c]=1;if(!foes.length)return 1;
 const sums=foes.map(f=>{const s=new Float32Array(1326);let t=0;for(let i=0;i<1326;i++){if(!dead[PA[i]]&&!dead[PB[i]])t+=Math.exp(R[f][i]*k);s[i]=t}return s});
 const n=H.board.length,b=[...H.board,0,0,0,0,0].slice(0,5),mine=[...b,...me],his=[...b,0,0],used=new Uint8Array(52);let won=0;
 for(let g=0;g<runs;g++){used.set(dead);const got=[];for(const s of sums){let i=0;for(let t=0;t<12;t++){const x=rand()*s[1325];let a=0,z=1325;while(a<z){const m=a+z>>1;s[m]<x?a=m+1:z=m}i=a;if(!used[PA[i]]&&!used[PB[i]])break}used[PA[i]]=used[PB[i]]=1;got.push(i)}
  for(let j=n;j<5;j++){let c;do c=Math.floor(rand()*52);while(used[c]);used[c]=1;mine[j]=his[j]=c}
  const v=best(mine);let w=1;for(const i of got){his[5]=PA[i];his[6]=PB[i];const x=best(his);if(x>v){w=0;break}if(x===v)w++}if(w)won+=1/w}
 return won/runs}

// ---------- Making a decision
// How each level plays. belief: how much it reads into what others do. noise: how badly it misjudges. sticky: how hard it is to make it fold
const LEVEL=[{belief:.5,noise:.07,sticky:.045,push:.68,bluff:.5,loose:1.28,limp:.4},{belief:.68,noise:.052,sticky:.026,push:.84,bluff:.72,loose:1.14,limp:.18},{belief:.86,noise:.034,sticky:.011,push:.96,bluff:.92,loose:1.05,limp:.05},{belief:1,noise:.012,sticky:0,push:1.08,bluff:1.05,loose:1,limp:0}];
// And how each one is: 1 Rufo likes action and bluffs, 2 Dieguito is steady, 3 Lola waits for good cards, 4 Noche sets traps
const STYLE=[{},{loose:1.3,push:1.2,bluff:1.7},{},{loose:.78,bluff:.55,sticky:-.02},{loose:1.08,push:.72,sticky:.025,trap:.45}];
function player(level,q){const a=LEVEL[level],b=STYLE[q]||{};return{...a,loose:a.loose*(b.loose||1),push:a.push*(b.push||1),bluff:a.bluff*(b.bluff||1),sticky:a.sticky+(b.sticky||0),trap:b.trap||.12}}
const BEST={belief:1,noise:0,sticky:0,push:1,bluff:.9,loose:1,limp:0,trap:.1};
const tidy=(H,x)=>{const u=H.bb/2;return Math.round(x/u)*u};
// Decides for seat q. Gives back {a, why, eq: chance to win, need: chance the price asks for, ...}
function decide(H,q,R,P,{runs=260,rand=Math.random,mix=rand,foe=null}={}){const to=owe(H,q),all=pot(H),need=to/(all+to),L=live(H).filter(x=>x!==q),lim=room(H,q),big=H.bb,g=()=>(mix()+mix()+mix()-1.5)*1.6*P.noise;
 const raise=(x,o)=>{if(!lim)return{...o,a:'c'};x=tidy(H,Math.max(lim[0],Math.min(lim[1],x)));if(x>lim[1]*.72||x>lim[1])x=lim[1];x=Math.max(x,lim[0]);return{...o,a:x}},stay=o=>({...o,a:to?'c':'c'}),drop=o=>({...o,a:to?'f':'c'});
 if(!H.street){const p=pct(...H.hole[q]),pos=place(H,q),lim_=L.filter(x=>H.bet[x]===big&&x!==H.big).length,open=OPEN[pos]*P.loose,o={p,pos,need,open};
  const shove=L.some(x=>!H.st[x]&&H.bet[x]>big*8)||to>=H.st[q]*.6;
  if(H.raises===0){o.thr=open;if(p<open&&(pos!==2||p<.15*P.loose)){if(mix()<P.limp*.8&&p>.05&&to)return stay({...o,why:'limp'});return raise(big*(2.5+(pos===1?.5:0)+lim_),{...o,why:'open'})}
   if(!to)return stay({...o,why:'free'});if(P.limp&&p<open*1.7&&mix()<P.limp)return stay({...o,why:'limp'});if(pos===1&&P.limp&&p<.7&&mix()<P.limp)return stay({...o,why:'limp'});return drop({...o,why:'weak'})}
  if(H.raises===1&&!shove){const from=OPEN[place(H,H.last)],x=H.cur/big,c=from*(pos===2?1.05:pos===0||pos===4?.55:.42)*Math.pow(2.6/Math.max(2,x),.55)*P.loose*(1+P.sticky*3)*(1+.12*Math.max(0,L.filter(z=>H.bet[z]===H.cur).length-1)),v=from*.17*P.push;o.thr=c;o.v=v;
   if(p<v&&mix()>P.trap*.4)return raise(H.cur*(pos===0||pos===4?3:3.8),{...o,why:'three'});if(p<c)return stay({...o,why:'callpre'});if(p<c*1.7&&mix()<.09*P.bluff*P.push)return raise(H.cur*3.2,{...o,why:'light'});return drop({...o,why:'weakr'})}
  const eq=Math.max(0,Math.min(1,chance(H,q,R,P.belief,runs,rand)+g())),fair=1/(L.length+1);o.eq=eq;const cut=need+.035-P.sticky;o.thr=.1;
  if(eq>Math.max(.56,fair+.1)&&p<.045)return raise(H.cur*2.3,{...o,why:'four'});if(eq>cut&&(shove||p<.13*P.loose||to<all*.18))return stay({...o,why:'callbig'});return drop({...o,why:'foldbig'})}
 // After the flop: count, compare with the price, and mix in some courage
 const{hs,es,dr}=strength(H.board),me=ID[H.hole[q][0]][H.hole[q][1]],n=L.length,river=H.street===3,ip=L.every(x=>(x-H.btn+N-1)%N<(q-H.btn+N-1)%N),had=H.prev===q||H.ag===q;
 const true_=chance(H,q,R,P.belief,runs,rand),eq=Math.max(0,Math.min(1,true_+g())),draw=dr[me]>7,o={eq:true_,need,draw,outs:dr[me],hs:hs[me],ip,n};
 let wet=0;{const c=[0,0,0,0];for(const x of H.board)c[su(x)]++;const m=Math.max(...c);wet=(m>2?1:m>1&&!river?.5:0)+(()=>{let b=0;for(const x of H.board)b|=1<<rk(x);let t=0;for(let h=12;h>3;h--)t=Math.max(t,bits(b>>h-4&31));return t>2?.5:0})()}o.wet=wet;
 const fold_=foe?.fold??.5;
 if(!to){const thr=[0,.6,.5,.42,.36][n]+(river?.03:0);
  if(eq>thr){o.why='value';if(eq>.88&&!river&&mix()<P.trap)return stay({...o,why:'trap'});if(mix()<.88*P.push+(eq>.8?.15:0))return raise(all*(eq>.8?.75:wet>.4?.66:.45),o);return stay({...o,why:'control'})}
  if(draw&&!river&&mix()<.5*P.bluff*P.push)return raise(all*.6,{...o,why:'semi'});
  if(n===1){const f=.6+.8*fold_;if(had&&H.street===1&&mix()<.58*P.push*Math.sqrt(P.bluff)*f)return raise(all*(wet>.4?.5:.35),{...o,why:'cbet'});
   if(had&&H.street>1&&hs[me]<.42&&mix()<(river?.3:.32)*P.bluff*f)return raise(all*.7,{...o,why:'barrel'});if(!had&&ip&&H.street>1&&hs[me]<.5&&mix()<.26*P.bluff*f)return raise(all*.5,{...o,why:'stab'})}
  else if(n===2&&had&&H.street===1&&mix()<.26*P.push*P.bluff)return raise(all*.45,{...o,why:'cbet'});
  return stay({...o,why:eq>[0,.42,.3,.24,.2][n]?'control':'nothing'})}
 const deep=Math.min(H.st[q],Math.max(...L.map(x=>H.st[x]))),imp=draw&&!river?Math.min(.07,.02+.02*deep/(all+to)):0,use=eq*(ip||river?1:.95)+imp+P.sticky;o.imp=imp;
 if(eq>[0,.74,.64,.58,.55][n]&&lim&&mix()<(eq>.86?.85:.5)*P.push*(1-P.trap*(river?.3:.8)))return raise(H.cur+(all+to)*(eq>.86?.8:.65),{...o,why:'raise'});
 if(draw&&!river&&lim&&n===1&&mix()<.14*P.bluff*P.push)return raise(H.cur+(all+to)*.7,{...o,why:'semi'});
 if(use>need)return stay({...o,why:draw&&hs[me]<.6?'calldraw':'call'});
 if(lim&&n===1&&hs[me]<.4&&mix()<.035*P.bluff*(river?.7:1))return raise(H.cur+(all+to)*.8,{...o,why:'bluff'});
 return drop({...o,why:'fold'})}
return{N,rk,su,best,kind,bestFive,key,pct,PCT,ID,PA,PB,RANKED,shuffled,deal,begin,live,pot,owe,room,act,next,settle,replay,reads,watch,strength,chance,place,OPEN,LEVEL,STYLE,player,BEST,decide,after}})();
if(typeof module!=='undefined')module.exports=Poker;
