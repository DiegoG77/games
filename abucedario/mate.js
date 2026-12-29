// The chess rules and the thinking. Runs on the page for the rules, and as a worker for the thinking.
// Pieces: 1 pawn, 2 knight, 3 bishop, 4 rook, 5 queen, 6 king; black has 8 added. Squares are 0x88: a8 is 0, h1 is 119.
const Mate=(()=>{
const FEN0='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',CH=' PNBRQK  pnbrqk',VAL=[0,100,320,330,500,900,0];
const DN=[-33,-31,-18,-14,14,18,31,33],DB=[-17,-15,15,17],DR=[-16,-1,1,16],DK=[...DB,...DR],DIR=[0,0,DN,DB,DR,DK,DK];
const sq=n=>'abcdefgh'[n&7]+(8-(n>>4)),un=x=>(8-+x[1])*16+'abcdefgh'.indexOf(x[0]);
// A move is one number: from, to, what it becomes, and what kind it is (1 two steps, 2 en passant, 3 castling)
const mv=(f,t,p=0,k=0)=>f|t<<7|p<<14|k<<17,fr=m=>m&127,to=m=>m>>7&127,pr=m=>m>>14&7,kd=m=>m>>17&3,uci=m=>sq(fr(m))+sq(to(m))+(pr(m)?' nbrq'[pr(m)-1]:'');
let seed=20260604;const rnd=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed|0};
const ZA=Array.from({length:15},()=>Int32Array.from({length:128},rnd)),ZB=Array.from({length:15},()=>Int32Array.from({length:128},rnd)),ZC=Array.from({length:32},rnd),ZE=Array.from({length:128},rnd),ZT=rnd(),ZT2=rnd();
class Pos{
 constructor(fen=FEN0){this.load(fen)}
 load(fen){const[b,t,c,e,h,n]=fen.split(' ');this.b=new Int8Array(128);this.k=[-1,-1];let i=0;for(const x of b){if(x==='/')i+=8;else if(x>'0'&&x<'9')i+=+x;else{const p=CH.indexOf(x);this.b[i]=p;if((p&7)===6)this.k[p>>3]=i;i++}}
  this.t=t==='b'?1:0;this.c=0;for(const x of c||'-')this.c|={K:1,Q:2,k:4,q:8}[x]||0;this.e=e&&e!=='-'?un(e):-1;this.h=+h||0;this.n=+n||1;this.st=[];this.rehash();return this}
 rehash(){let a=0,b=0;for(let i=0;i<120;i++){if(i&0x88){i+=7;continue}const p=this.b[i];if(p){a^=ZA[p][i];b^=ZB[p][i]}}a^=ZC[this.c];if(this.e>=0)a^=ZE[this.e];if(this.t){a^=ZT;b^=ZT2}this.a=a;this.a2=b}
 fen(){let o='';for(let r=0;r<8;r++){let z=0;for(let f=0;f<8;f++){const p=this.b[r*16+f];if(!p)z++;else{if(z)o+=z;z=0;o+=CH[p]}}if(z)o+=z;if(r<7)o+='/'}const c=['K','Q','k','q'].filter((_,i)=>this.c>>i&1).join('')||'-';return`${o} ${this.t?'b':'w'} ${c} ${this.e<0?'-':sq(this.e)} ${this.h} ${this.n}`}
 // Is square s hit by side c?
 hit(s,c){const b=this.b,o=c<<3,d=c?-16:16;let q=s+d-1;if(!(q&0x88)&&b[q]===(1|o))return true;q=s+d+1;if(!(q&0x88)&&b[q]===(1|o))return true;for(const x of DN){q=s+x;if(!(q&0x88)&&b[q]===(2|o))return true}
  for(let i=0;i<8;i++){const x=DK[i];q=s+x;if(q&0x88)continue;if(b[q]===(6|o))return true;while(!(q&0x88)){const p=b[q];if(p){if((p>>3)===c&&((p&7)===5||(p&7)===(i<4?3:4)))return true;break}q+=x}}return false}
 check(c=this.t){return this.k[c]>=0&&this.hit(this.k[c],c^1)}
 gen(caps){const b=this.b,t=this.t,o=[],d=t?16:-16,home=t?1:6,last=t?7:0;for(let i=0;i<120;i++){if(i&0x88){i+=7;continue}const p=b[i];if(!p||p>>3!==t)continue;const y=p&7;
  if(y===1){let q=i+d;const pro=(q>>4)===last;if(!(q&0x88)&&!b[q]&&(!caps||pro)){if(pro)for(const z of[5,2,4,3])o.push(mv(i,q,z));else{o.push(mv(i,q));if((i>>4)===home&&!b[q+d])o.push(mv(i,q+d,0,1))}}
   for(const s of[-1,1]){q=i+d+s;if(q&0x88)continue;if(b[q]&&b[q]>>3!==t){if(pro)for(const z of[5,2,4,3])o.push(mv(i,q,z));else o.push(mv(i,q))}else if(q===this.e)o.push(mv(i,q,0,2))}}
  else{const far=y>2&&y<6;for(const x of DIR[y]){let q=i+x;while(!(q&0x88)){const z=b[q];if(!z){if(!caps)o.push(mv(i,q))}else{if(z>>3!==t)o.push(mv(i,q));break}if(!far)break;q+=x}}
   if(y===6&&!caps&&this.c>>(t*2)&3){if(this.c>>(t*2)&1&&!b[i+1]&&!b[i+2]&&!this.hit(i,t^1)&&!this.hit(i+1,t^1)&&!this.hit(i+2,t^1))o.push(mv(i,i+2,0,3));if(this.c>>(t*2)&2&&!b[i-1]&&!b[i-2]&&!b[i-3]&&!this.hit(i,t^1)&&!this.hit(i-1,t^1)&&!this.hit(i-2,t^1))o.push(mv(i,i-2,0,3))}}}return o}
 put(p,s){this.b[s]=p;this.a^=ZA[p][s];this.a2^=ZB[p][s]}
 cut(s){const p=this.b[s];this.b[s]=0;this.a^=ZA[p][s];this.a2^=ZB[p][s];return p}
 make(m){const f=fr(m),q=to(m),t=this.t,K=kd(m),b=this.b,cs=K===2?q+(t?-16:16):q,cp=b[cs];this.st.push([m,cp,this.c,this.e,this.h,this.a,this.a2]);if(this.e>=0)this.a^=ZE[this.e];this.e=-1;this.a^=ZC[this.c];if(cp)this.cut(cs);const p=this.cut(f);this.put(pr(m)?pr(m)|t<<3:p,q);
  if((p&7)===6){this.k[t]=q;this.c&=~(3<<t*2);if(K===3){const r=q>f?q+1:q-2,z=q>f?q-1:q+1;this.put(this.cut(r),z)}}for(const s of[f,q]){if(s===119)this.c&=~1;else if(s===112)this.c&=~2;else if(s===7)this.c&=~4;else if(s===0)this.c&=~8}
  if(K===1){this.e=(f+q)/2;this.a^=ZE[this.e]}this.a^=ZC[this.c]^ZT;this.a2^=ZT2;this.h=cp||(p&7)===1?0:this.h+1;if(t)this.n++;this.t=t^1;return cp}
 undo(){const[m,cp,c,e,h,a,a2]=this.st.pop(),f=fr(m),q=to(m),t=this.t^1,K=kd(m),b=this.b;this.t=t;if(t)this.n--;let p=b[q];b[q]=0;if(pr(m))p=1|t<<3;b[f]=p;if(cp)b[K===2?q+(t?-16:16):q]=cp;if((p&7)===6){this.k[t]=f;if(K===3){const r=q>f?q+1:q-2,z=q>f?q-1:q+1;b[r]=b[z];b[z]=0}}this.c=c;this.e=e;this.h=h;this.a=a;this.a2=a2;return m}
 skip(){this.st.push([0,0,this.c,this.e,this.h,this.a,this.a2]);if(this.e>=0)this.a^=ZE[this.e];this.e=-1;this.a^=ZT;this.a2^=ZT2;this.t^=1;this.h++}
 unskip(){const x=this.st.pop();this.t^=1;[,,this.c,this.e,this.h,this.a,this.a2]=x}
 legal(){return this.gen().filter(m=>{this.make(m);const ok=!this.check(this.t^1);this.undo();return ok})}
 find(u){return this.legal().find(m=>uci(m)===u)}
 same(){let n=1;for(let i=this.st.length-2;i>=0&&i>=this.st.length-this.h;i-=2)if(this.st[i][5]===this.a&&this.st[i][6]===this.a2)n++;return n}
 bare(){let n=[0,0],big=false;for(let i=0;i<120;i++){if(i&0x88){i+=7;continue}const y=this.b[i]&7;if(!y||y===6)continue;if(y===1||y>3)big=true;n[this.b[i]>>3]++}return!big&&n[0]+n[1]<=1}
 // '' while the game goes on
 over(){if(!this.legal().length)return this.check()?'mate':'stale';if(this.bare())return'bare';if(this.h>=100)return'fifty';if(this.same()>=3)return'three';return''}
 san(m){const p=this.b[fr(m)]&7,cap=this.b[to(m)]||kd(m)===2;let o;if(kd(m)===3)o=to(m)>fr(m)?'O-O':'O-O-O';else if(p===1)o=(cap?sq(fr(m))[0]+'x':'')+sq(to(m))+(pr(m)?'='+CH[pr(m)]:'');else{const r=this.legal().filter(x=>x!==m&&to(x)===to(m)&&(this.b[fr(x)]&7)===p);let d='';if(r.length)d=!r.some(x=>(fr(x)&7)===(fr(m)&7))?sq(fr(m))[0]:!r.some(x=>fr(x)>>4===fr(m)>>4)?sq(fr(m))[1]:sq(fr(m));o=CH[p]+d+(cap?'x':'')+sq(to(m))}
  this.make(m);if(this.check())o+=this.legal().length?'+':'#';this.undo();return o}
 // Who hits this square, cheapest first
 from(s,c){const b=this.b,o=[],d=c?-16:16;for(const x of[-1,1]){const q=s+d+x;if(!(q&0x88)&&b[q]===(1|c<<3))o.push(q)}for(const x of DN){const q=s+x;if(!(q&0x88)&&b[q]===(2|c<<3))o.push(q)}for(let i=0;i<8;i++){let q=s+DK[i],n=0;while(!(q&0x88)){const p=b[q];n++;if(p){const y=p&7;if(p>>3===c&&(y===5||y===(i<4?3:4)||y===6&&n===1))o.push(q);break}q+=DK[i]}}return o.sort((x,y)=>((b[x]&7)===6?99:b[x]&7)-((b[y]&7)===6?99:b[y]&7))}
 // What the side to move really wins by taking on s, when both keep taking
 gain(s){const f=this.from(s,this.t),cp=this.b[s];if(!cp||!f.length)return 0;for(const x of f){const y=this.b[x]&7,m=mv(x,s,y===1&&((s>>4)===0||(s>>4)===7)?5:0);this.make(m);if(this.check(this.t^1)){this.undo();continue}const v=((cp&7)===6?20000:VAL[cp&7])+(pr(m)?800:0)-Math.max(0,this.gain(s));this.undo();return Math.max(0,v)}return 0}
}
// ---------- What a position is worth
const T=(s)=>Int16Array.from(s.trim().split(/\s+/).map(Number)),PS=[0,
T(`0 0 0 0 0 0 0 0 50 50 50 50 50 50 50 50 12 12 22 32 32 22 12 12 6 6 12 27 27 12 6 6 0 0 4 24 24 4 0 0 5 -4 -8 2 2 -8 -4 5 5 10 10 -22 -22 10 10 5 0 0 0 0 0 0 0 0`),
T(`-50 -40 -30 -30 -30 -30 -40 -50 -40 -20 0 0 0 0 -20 -40 -30 0 12 16 16 12 0 -30 -30 5 16 22 22 16 5 -30 -30 0 16 20 20 16 0 -30 -30 5 11 14 14 11 5 -30 -40 -20 0 5 5 0 -20 -40 -50 -36 -30 -30 -30 -30 -36 -50`),
T(`-20 -10 -10 -10 -10 -10 -10 -20 -10 0 0 0 0 0 0 -10 -10 0 5 10 10 5 0 -10 -10 5 6 12 12 6 5 -10 -10 2 12 12 12 12 2 -10 -10 10 10 10 10 10 10 -10 -10 8 0 4 4 0 8 -10 -20 -10 -14 -10 -10 -14 -10 -20`),
T(`0 0 0 0 0 0 0 0 10 16 16 16 16 16 16 10 -5 0 0 0 0 0 0 -5 -5 0 0 0 0 0 0 -5 -5 0 0 0 0 0 0 -5 -5 0 0 0 0 0 0 -5 -5 0 0 0 0 0 0 -5 -2 0 2 8 8 4 0 -2`),
T(`-20 -10 -10 -5 -5 -10 -10 -20 -10 0 0 0 0 0 0 -10 -10 0 5 5 5 5 0 -10 -5 0 5 5 5 5 0 -5 0 0 5 5 5 5 0 -5 -10 5 5 5 5 5 0 -10 -10 0 5 0 0 0 0 -10 -20 -10 -10 -2 -5 -10 -10 -20`),
T(`-30 -40 -40 -50 -50 -40 -40 -30 -30 -40 -40 -50 -50 -40 -40 -30 -30 -40 -40 -50 -50 -40 -40 -30 -30 -40 -40 -50 -50 -40 -40 -30 -20 -30 -30 -40 -40 -30 -30 -20 -10 -20 -20 -24 -24 -20 -20 -10 18 18 -4 -12 -12 -6 18 18 18 32 12 -4 0 8 34 20`)],
KE=T(`-50 -40 -30 -20 -20 -30 -40 -50 -30 -20 -10 0 0 -10 -20 -30 -30 -10 20 30 30 20 -10 -30 -30 -10 30 40 40 30 -10 -30 -30 -10 30 40 40 30 -10 -30 -30 -10 20 30 30 20 -10 -30 -30 -30 0 0 0 0 -30 -30 -50 -30 -30 -30 -30 -30 -30 -50`),
PASS=[0,8,14,26,48,82,130,0],PH=[0,0,1,1,2,4,0],MOB=[0,0,4,4,2,1,0];
const pc=[new Int8Array(10),new Int8Array(10)],pmin=[new Int8Array(10),new Int8Array(10)];
function worth(P){const b=P.b;let mg=0,eg=0,ph=0,bp=[0,0],mat=[0,0];for(const c of[0,1]){pc[c].fill(0);pmin[c].fill(c?9:-1)}
 // pawn columns: how many, and the one furthest back
 for(let i=0;i<120;i++){if(i&0x88){i+=7;continue}const p=b[i];if((p&7)===1){const c=p>>3,f=(i&7)+1,r=i>>4;pc[c][f]++;pmin[c][f]=c?Math.min(pmin[c][f],r):Math.max(pmin[c][f],r)}}
 for(let i=0;i<120;i++){if(i&0x88){i+=7;continue}const p=b[i];if(!p)continue;const c=p>>3,y=p&7,S=c?-1:1,r=i>>4,f=i&7,x=(c?7-r:r)*8+f;let m=VAL[y],e=VAL[y];ph+=PH[y];
  if(y===6){m+=PS[6][x];e+=KE[x];// the pawns in front of the king
   for(let k=f;k<=f+2;k++)if(k>0&&k<9&&!pc[c][k])m-=k===f+1?26:16}
  else{const v=PS[y][x];m+=v;e+=v;mat[c]+=VAL[y];
   if(y===1){const R=c?r:7-r;e+=8;if(pc[c][f+1]>1){m-=6;e-=14}if(!pc[c][f]&&!pc[c][f+2]){m-=10;e-=14}const o=c^1;let free=true;for(let k=f;k<=f+2;k++)if(pc[o][k]&&(c?hi(o,k)>r:lo(o,k)<r))free=false;if(free){m+=PASS[R]*.5;e+=PASS[R]*1.25;if(b[i+(c?16:-16)])e-=PASS[R]*.35}}
   else{if(y===3)bp[c]++;if(y===4){if(!pc[c][f+1])m+=pc[c^1][f+1]?9:20}let n=0;const far=y>2;for(const d of DIR[y]){let q=i+d;while(!(q&0x88)){if(!b[q])n++;else{if(b[q]>>3!==c)n++;break}if(!far)break;q+=d}}m+=(n-(y===5?10:y===4?6:5))*MOB[y];e+=(n-(y===5?10:y===4?6:5))*MOB[y];
    const ek=P.k[c^1];if(ek>=0){const D=Math.max(Math.abs((ek>>4)-r),Math.abs((ek&7)-f));if(D<4)m+=(4-D)*(y===5?6:3)}}}
  mg+=S*m;eg+=S*e}
 if(bp[0]>1){mg+=28;eg+=42}if(bp[1]>1){mg-=28;eg-=42}ph=Math.min(24,ph);let v=(mg*ph+eg*(24-ph))/24;
 // Far ahead with few pieces left: push the lonely king to the edge and bring the other king close
 const d=mat[0]-mat[1];if(ph<9&&Math.abs(d)>380&&P.k[0]>=0&&P.k[1]>=0){const l=P.k[d>0?1:0],k=P.k[d>0?0:1],cd=Math.max(Math.abs((l&7)*2-7),Math.abs((l>>4)*2-7)),nr=14-Math.abs((l&7)-(k&7))-Math.abs((l>>4)-(k>>4));v+=(d>0?1:-1)*(cd*9+nr*5)}
 return(P.t?-v:v)+9|0}
// The enemy pawn furthest from home on a column, looked up on the fly
let B_=null;const lo=(o,k)=>{for(let r=1;r<7;r++)if(B_[r*16+k-1]===(1|o<<3))return r;return 9},hi=(o,k)=>{for(let r=6;r>0;r--)if(B_[r*16+k-1]===(1|o<<3))return r;return-1};
const score=P=>{B_=P.b;return worth(P)};
// ---------- Looking ahead
const TN=1<<18;let tk=new Int32Array(TN),tm=new Int32Array(TN),ts=new Int16Array(TN),td=new Int8Array(TN),tf=new Uint8Array(TN),kill=[],hist=new Int32Array(16*128),nodes=0,stop=0,halt=false;const INF=30000,WIN=29000,now=()=>performance.now();
const order=(P,ms,h,ply)=>{const b=P.b,k=kill[ply]||[];return ms.map(m=>{const c=b[to(m)]&7||(kd(m)===2?1:0);let v=m===h?1e9:c?1e7+c*1000-(b[fr(m)]&7):pr(m)===5?9e6:m===k[0]?8e6:m===k[1]?7e6:hist[b[fr(m)]*128+to(m)];return[v,m]}).sort((x,y)=>y[0]-x[0])};
const tick=()=>{if((++nodes&1023)===0&&now()>stop)halt=true};
function calm(P,a,z,ply,d=0){tick();if(halt)return 0;const ck=d<3&&P.check();let best=-INF;if(!ck){best=score(P);if(best>=z)return best;if(best>a)a=best}if(ply>50)return best>-INF?best:score(P);let any=false;
 for(const[,m]of order(P,P.gen(!ck),0,ply)){const c=P.b[to(m)]&7;if(!ck&&!pr(m)&&c){if(best+VAL[c]+180<a)continue;const y=P.b[fr(m)]&7;if(VAL[y]>VAL[c]+50&&y<6&&P.hit(to(m),P.t^1)&&P.gain(to(m))<=0)continue}
  P.make(m);if(P.check(P.t^1)){P.undo();continue}any=true;const v=-calm(P,-z,-a,ply+1,d+1);P.undo();if(halt)return 0;if(v>best){best=v;if(v>a){a=v;if(a>=z)break}}}
 return ck&&!any?-INF+ply:best}
function look(P,d,a,z,ply,nul=true){if(ply&&(P.h>=100||P.same()>=2||P.bare()))return 0;const ck=P.check();if(ck)d++;if(d<=0)return calm(P,a,z,ply);tick();if(halt)return 0;
 const i=(P.a>>>0)%TN;let h=0;if(tk[i]===P.a2&&td[i]>-1){h=tm[i];if(ply&&td[i]>=d){let v=ts[i];if(v>WIN)v-=ply;else if(v<-WIN)v+=ply;if(tf[i]===0||tf[i]===1&&v>=z||tf[i]===2&&v<=a)return v}}
 const pv=z-a>1;if(!pv&&!ck&&nul&&d>2&&ply&&big(P)){const e=score(P);if(e>=z){P.skip();const v=-look(P,d-3-(d>6?1:0),-z,-z+1,ply+1,false);P.undo_();if(halt)return 0;if(v>=z)return v>WIN?z:v}}
 let best=-INF,bm=0,n=0;const a0=a;for(const[o,m]of order(P,P.gen(),h,ply)){const quiet=o<7e6;P.make(m);if(P.check(P.t^1)){P.undo();continue}n++;let v;
  if(n===1)v=-look(P,d-1,-z,-a,ply+1);else{let r=quiet&&!ck&&d>2&&n>3?1+(n>10?1:0)+(d>5&&n>6?1:0):0;if(r&&P.check())r=0;v=-look(P,d-1-r,-a-1,-a,ply+1);if(v>a&&r)v=-look(P,d-1,-a-1,-a,ply+1);if(v>a&&v<z)v=-look(P,d-1,-z,-a,ply+1)}
  P.undo();if(halt)return 0;if(v>best){best=v;bm=m;if(v>a){a=v;if(a>=z){if(quiet||o===8e6||o===7e6){const k=kill[ply]=kill[ply]||[0,0];if(k[0]!==m){k[1]=k[0];k[0]=m}hist[P.b[fr(m)]*128+to(m)]+=d*d}break}}}}
 if(!n)return ck?-INF+ply:0;let v=best;if(v>WIN)v+=ply;else if(v<-WIN)v-=ply;tk[i]=P.a2;tm[i]=bm;ts[i]=v;td[i]=d;tf[i]=best>=z?1:best<=a0?2:0;return best}
Pos.prototype.undo_=Pos.prototype.unskip;
const big=P=>{for(let i=0;i<120;i++){if(i&0x88){i+=7;continue}const p=P.b[i];if(p&&p>>3===P.t&&(p&7)>1&&(p&7)<6)return true}return false};
const start=ms=>{halt=false;nodes=0;stop=now()+ms;kill=[];hist.fill(0)};
// The moves that follow the best one, out of the table
function line(P,m,n=6){const o=[];let k=0;while(m&&k<n){const x=P.legal().find(y=>y===m);if(!x)break;o.push(x);P.make(x);k++;const i=(P.a>>>0)%TN;m=tk[i]===P.a2&&P.same()<2?tm[i]:0}while(k--)P.undo();return o}
// Best move within a time. Each round looks one step further
function think(P,ms=800,deep=40){start(ms);const L=P.legal();let best=L[0],val=0,got=0;for(let d=1;d<=deep;d++){let v;if(d>3){v=look(P,d,val-45,val+45,0);if(!halt&&(v<=val-45||v>=val+45))v=look(P,d,-INF,INF,0)}else v=look(P,d,-INF,INF,0);if(halt)break;const i=(P.a>>>0)%TN;if(tk[i]===P.a2&&L.includes(tm[i]))best=tm[i];val=v;got=d;if(Math.abs(v)>WIN&&d>4||L.length===1&&d>2||now()>stop-ms*.45)break}
 return{m:best,v:val,d:got,n:nodes,pv:line(P,best)}}
// Every move with its own value, best first. Deeper rounds as time allows
function all(P,ms=500,deep=4){start(ms);let L=P.legal().map(m=>({m,v:0})),got=0;for(let d=1;d<=deep;d++){const N=[];for(const x of L){P.make(x.m);const v=-look(P,d-1,-INF,INF,1);P.undo();if(halt)break;N.push({m:x.m,v})}if(halt)break;L=N.sort((x,y)=>y.v-x.v);got=d}for(const x of L.slice(0,3)){P.make(x.m);const i=(P.a>>>0)%TN;x.pv=[x.m,...(tk[i]===P.a2?line(P,tm[i],5):[])];P.undo()}return{L,d:got}}
// ---------- The opponents. wild: chance of not really looking; fuzz: how blurry they see; d: how far they look
const LV=[{d:1,fuzz:210,wild:.36},{d:1,fuzz:150,wild:.2},{d:2,fuzz:135,wild:.13},{d:2,fuzz:75,wild:.06},{d:3,fuzz:62,wild:.03},{d:3,fuzz:30,wild:0},{d:4,fuzz:16,wild:0},{t:600,d:6},{t:1700,d:40}];
const bell=()=>(Math.random()+Math.random()+Math.random()-1.5)*1.15;
const BOOK='e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7|e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6|e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5|e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6|e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6|e4 c5 Nc3 Nc6 g3 g6|e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7|e4 e6 d4 d5 e5 c5 c3 Nc6|e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5|e4 c6 d4 d5 e5 Bf5|e4 d5 exd5 Qxd5 Nc3 Qa5|e4 g6 d4 Bg7 Nc3 d6|d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O|d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4|d4 d5 Nf3 Nf6 Bf4 e6 e3 Bd6|d4 d5 Bf4 Nf6 e3 c5 c3 Nc6|d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6|d4 Nf6 Nf3 d5 c4 e6|c4 e5 Nc3 Nf6 Nf3 Nc6|Nf3 d5 g3 Nf6 Bg2 e6 O-O Be7|Nf3 Nf6 c4 g6 Nc3 Bg7'.split('|').map(x=>x.split(' '));
const book=P=>{if(P.st.length>9)return 0;const Q=new Pos(),h=[];for(const x of P.st){const m=Q.legal().find(y=>y===x[0]);if(!m)return 0;h.push(Q.san(m).replace(/[+#]/,''));Q.make(m)}if(Q.fen()!==P.fen())return 0;const c=BOOK.filter(l=>l.length>h.length&&h.every((x,i)=>l[i]===x)).map(l=>l[h.length]);if(!c.length)return 0;const g=c[Math.floor(Math.random()*c.length)];return P.legal().find(m=>P.san(m).replace(/[+#]/,'')===g)||0};
function play(P,lv){const o=LV[lv],L=P.legal();if(L.length===1)return L[0];if(lv>1&&Math.random()<[0,0,.4,.6,.8,.9,1,1,1][lv]){const m=book(P);if(m)return m}if(o.t){return think(P,o.t,o.d).m}
 if(Math.random()<o.wild){const c=L.filter(m=>(P.b[fr(m)]&7)!==6||kd(m)===3);return(c.length?c:L)[Math.floor(Math.random()*(c.length||L.length))]}
 const r=all(P,1500,o.d).L;let b=null,bv=-1e9;for(const x of r){let v=Math.max(-3000,Math.min(3000,x.v));v+=bell()*o.fuzz*2;if(v>bv){bv=v;b=x.m}}return b}
const setup=(fen,ms)=>{const P=new Pos(fen||FEN0);for(const u of ms||[]){const m=P.find(u);if(m===undefined)break;P.make(m)}return P};
const api={Pos,FEN0,CH,VAL,sq,un,fr,to,pr,kd,uci,think,all,play,setup,score,LV,WIN,INF,forget:()=>{tk.fill(0);td.fill(-1)}};
// As a worker: {id, job, fen, ms, ...} in, {id, ...} out
api.job=q=>{const P=setup(q.fen,q.ms);if(q.job==='play')return{u:uci(play(P,q.lv))};const r=all(P,q.t||420,q.d||5);return{d:r.d,L:r.L.map(x=>({u:uci(x.m),v:x.v,pv:x.pv&&x.pv.map(uci)}))}};
if(typeof document==='undefined'&&typeof self!=='undefined'&&typeof importScripts==='function')self.onmessage=e=>{const q=e.data;let r;try{r=api.job(q)}catch(x){r={err:String(x)}}self.postMessage({id:q.id,...r})};
td.fill(-1);return api})();
if(typeof module!=='undefined')module.exports=Mate;
