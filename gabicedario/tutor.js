// What Diego sees on the board, in plain words. He gets the numbers from mate.js and says why a move is good or bad.
const Tutor=(()=>{
const P_={en:['','pawn','knight','bishop','rook','queen','king']},FEM=[0,0,0,0,1,1,0],V=[0,1,3,3,5,9,0];
const es=()=>s.lang!=='en',nm=y=>P_[s.lang][y],my=y=>es()?'tu '+nm(y):'your '+nm(y),the=y=>es()?(FEM[y]?'la ':'el ')+nm(y):'the '+nm(y),del=y=>es()?(FEM[y]?'de la ':'del ')+nm(y):'the '+nm(y),al=y=>es()?(FEM[y]?'a la ':'al ')+nm(y):'the '+nm(y),up=x=>x[0].toUpperCase()+x.slice(1);
const W={en:{
 check:'You’re in check. Three ways out: move the king, put something in between, or take the piece.',
 risk:(y,q)=>`Careful with ${my(y)} on ${q}. They can take it.`,risks:n=>`They’re after ${n} of your pieces. Look at the orange rings.`,
 danger:q=>`Careful. They want to checkmate you on ${q}. Stop that first.`,free:['They left something for free. Can you find it?','I see a gift on the board. Look for a piece nobody is guarding.'],mate1:['I’m not saying anything, but you can end this right now. I’m basically saying it.','Look very closely at their king.'],
 openB:'Put a pawn in the middle too. Don’t let them have it all.',open:['Start in the middle. Pawns on e4 and d4 give everybody room.','Bring out a knight or a bishop. They’re bored back there.','Try not to move the same piece twice yet. Others are waiting.','Get your king to safety soon: castle.','Your rooks like open roads. Clear one for them.'],
 quiet:['Before you move, ask what they want to do next.','Which of your pieces is doing the least? Give it a job.','Look at every check and every capture first. Then the rest.','No hurry. I’m used to waiting for you.','If you’re not sure, make your worst piece a little better.','A pawn that moves can’t go back. The rest can.'],
 ahead:['You’re ahead. Trade pieces when you can, and keep the pawns.','You’re winning. Nice and calm. So, the opposite of you.'],behind:['You’re behind, so don’t trade. Make it messy.','It’s not over. They have to prove it.'],end:['Few pieces left. Now the king comes out to help.','Look for a pawn that can run to the other side.'],
 great:['That was the best one on the board.','Okay, that was a move.','I had to look twice. Who’s helping you?'],good:['Solid.','I like it. Don’t let it go to your head.','Good one.'],ok:['Fine. There was a little more there.','Okay. Not bad at all.'],bad:['Hmm. That gives something away.','Careful, that one hurts a bit.'],
 look:y=>`Look at ${my(y)}. Tap Hint again and I’ll show you where.`,
 wMate:'It’s checkmate.',wMateIn:n=>`It leads to checkmate in ${n}.`,wCap:(y)=>`It takes ${the(y)}, and nobody can take back.`,wWin:(a,b)=>`You give ${my(a)} and get ${the(b)}. Good trade.`,wEven:y=>`A fair trade, and it helps you.`,wFork:(a,b)=>`It attacks ${the(a)} and ${the(b)} at once. They can only save one.`,wHit:y=>`It attacks ${the(y)}. They’ll have to move it.`,wCheck:'It gives check, and they have to answer.',wSave:y=>`It saves ${my(y)}, which was in danger.`,wCastle:'Your king gets safe and the rook wakes up. Two for one.',wQueen:'Your pawn becomes a queen!',wPass:'This pawn can run all the way.',wDev:y=>`It brings out ${my(y)}. More pieces, more ideas.`,wCenter:'It takes space in the middle, where everything happens.',wMin:'It gives your pieces more room.',wGuard:y=>`Now ${my(y)} has somebody watching its back.`,
 hold:'Wait.',bMate:'That lets them checkmate you.',bTake:(y,q)=>`After that, they can take ${my(y)} on ${q}.`,bMiss:(y)=>`You could take ${the(y)} instead. It’s free.`,bMissMate:'There’s something much better: you can checkmate.',bLess:'There’s something better here, and this gives them the game.'}};
const w=()=>W[s.lang],pick=(()=>{const l={};return(k,a)=>{let i=Math.floor(Math.random()*a.length);if(a.length>1&&l[k]===i)i=(i+1)%a.length;l[k]=i;return a[i]}})();
const {fr,to,pr,kd,sq,VAL}=Mate,each=(P,f)=>{for(let i=0;i<120;i++){if(i&0x88){i+=7;continue}if(P.b[i])f(i,P.b[i]&7,P.b[i]>>3)}};
// The pieces of side c that the other side can win something from
function risk(P,c){const o=[];const flip=P.t===c;if(flip){if(P.check())return o;P.skip()}each(P,(i,y,k)=>{if(k===c&&y!==6){const g=P.gain(i);if(g>=90)o.push([i,y,g])}});if(flip)P.unskip();return o.sort((a,b)=>b[2]-a[2])}
const mateIn=v=>v>Mate.WIN?Math.ceil((Mate.INF-v)/2):0;
// Why is this a good move? One reason, the most important
function why(P,m,v=0){const t=w(),c=P.t,y=P.b[fr(m)]&7,cp=kd(m)===2?1:P.b[to(m)]&7,n=mateIn(v),was=risk(P,c),pre=P.gain&&cp?P.gain(to(m)):0;if(n===1)return t.wMate;if(pr(m)===5)return t.wQueen;if(n&&n<5)return t.wMateIn(n);if(kd(m)===3)return t.wCastle;
 P.make(m);const back=P.gain(to(m)),ck=P.check(),hits=[];const z=P.b[to(m)]&7;if(!back){each(P,(i,k,q)=>{if(q===c||k===1)return;if(P.from(i,c).includes(to(m))&&(k===6||VAL[k]>VAL[z]+40||!P.from(i,c^1).length))hits.push(k)})}const now=risk(P,c);P.undo();hits.sort((a,b)=>(b===6?99:b)-(a===6?99:a));
 if(cp&&!back&&VAL[cp]>=100)return t.wCap(cp);if(hits.length>1)return t.wFork(hits[0],hits[1]);if(cp&&VAL[cp]>VAL[y]+50)return t.wWin(y,cp);const sv=was.find(([i,k])=>!now.some(x=>x[0]===i)||i===fr(m));if(sv&&!back)return sv[0]===fr(m)||!now.length?t.wSave(sv[1]):t.wGuard(sv[1]);if(ck)return t.wCheck;if(cp)return t.wEven(cp);if(hits.length)return t.wHit(hits[0]);
 const r=c?to(m)>>4:7-(to(m)>>4),f=to(m)&7;if(y===1&&r>=4&&free(P,to(m),c))return t.wPass;if((y===2||y===3)&&(fr(m)>>4)===(c?0:7))return t.wDev(y);if((y===1||y===2)&&f>1&&f<6&&r>1)return t.wCenter;return t.wMin}
const free=(P,q,c)=>{for(let r=(q>>4)+(c?1:-1);r>=0&&r<8;r+=c?1:-1)for(const d of[-1,0,1]){const x=r*16+(q&7)+d;if(!(x&0x88)&&P.b[x]===(1|(c^1)<<3))return false}return true};
// Why is this a bad one? u is what she wants to play, L all moves with their values, best first
function wrong(P,m,L){const t=w(),b=L[0],x=L.find(q=>q.u===Mate.uci(m)),bm=P.find(b.u),c=P.t;if(mateIn(b.v)===1)return[t.bMissMate,null];P.make(m);let re=null,o='',W0=[];for(const r of P.legal()){P.make(r);if(P.over()==='mate')re=r;P.undo();if(re)break}if(re)o=t.bMate;else{W0=risk(P,c);// the biggest thing they can take
  if(W0.length&&W0[0][2]>=180){const q=W0[0];re=P.legal().filter(r=>to(r)===q[0]).sort((a,b)=>(P.b[fr(a)]&7)-(P.b[fr(b)]&7))[0]||null;o=t.bTake(q[1],sq(q[0]))}}P.undo();
 if(!o){const cp=kd(bm)===2?1:P.b[to(bm)]&7;if(cp>1&&P.gain(to(bm))>=180)o=t.bMiss(cp);else if(x&&x.pv&&x.pv[1]){P.make(m);re=P.find(x.pv[1])||null;P.undo()}}return[o||t.bLess,re?[fr(re),to(re)]:null]}
// Could they checkmate if it were their turn right now?
function threat(P){let o=-1;P.skip();for(const m of P.legal()){P.make(m);const x=P.check()&&!P.legal().length;P.undo();if(x){o=to(m);break}}P.unskip();return o}
const mat=P=>{const o=[0,0];each(P,(i,y,c)=>o[c]+=V[y]);return o};
// What to say when it is her turn. L comes a moment later, from the thinking
function turn(P,L){const t=w(),c=P.t;if(P.check())return[t.check,[]];const th=threat(P);if(th>=0)return[t.danger(sq(th)),[th]];const r=risk(P,c);if(r.length>1&&r[0][2]>150)return[t.risks(r.length),r.map(x=>x[0])];if(r.length&&(r[0][2]>150||P.n>3))return[t.risk(r[0][1],sq(r[0][0])),[r[0][0]]];
 if(L&&L.length){if(mateIn(L[0].v)===1)return[pick('m1',t.mate1),[]];const m=P.find(L[0].u);if(m&&P.b[to(m)]&&P.gain(to(m))>=280)return[pick('free',t.free),[]]}
 const M_=mat(P),d=M_[c]-M_[c^1];if(P.n<3&&c)return[t.openB,[]];if(P.n<8)return[t.open[Math.min(4,[0,0,1,1,2,3,3,4][P.n])],[]];if(M_[0]+M_[1]<26)return[pick('end',t.end),[]];if(d>=4)return[pick('ah',t.ahead),[]];if(d<=-4)return[pick('be',t.behind),[]];return[pick('q',t.quiet),[]]}
const grade=(loss,best,second)=>loss<=12?(best-second>90?'great':'good'):loss<70?'ok':'bad',praise=g=>pick(g,w()[g]);
return{risk,threat,why,wrong,turn,mat,grade,praise,mateIn,look:y=>w().look(y),nm,the,my,up,V,W,hold:()=>w().hold}})();
