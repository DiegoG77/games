// Chess school: fifteen short lessons with Diego on the real board, from "that one is the king" to setting a trap.
// t: what he says. f: the position. star: squares to visit. ok: the moves that count. go: mate, safe (no mate against you) or any. tap: the square to touch. quiz: answers, a: the right one.
// m: only this kind of piece moves. arr: arrows. mk: marked squares. no, yes: what he says after. foe: the answer from the other side, only to watch
const CSchool=(()=>{
const FEN0=Mate.FEN0,q=x=>Array.isArray(x)?x[0]:x;
const U={next:['Next'],lesson:(a,b)=>[`Lesson ${a} of ${b}`],done:['Lesson done!'],more:['Next lesson'],stop:['That’s enough for now'],play:['Let’s play a real game'],end:['You’re ready'],endt:['That’s all of it. Start with Pip. He hatched on Tuesday, so be nicer than you are to me.'],list:['All lessons'],again:['Again'],hint:['Show me'],
 stars:['Nice.'],got:['Got it. Now the next one.'],hm:['Not that one. Try again.'],stale:['Careful! They have no moves left, so that’s a draw. Try another way.'],doneL:['Lessons']};
const YES=[['That’s it.'],['Exactly.'],['There you go.'],['Perfect.']];
const LESSONS=[
{n:['The board'],i:6,s:[
 {t:['Welcome to class. I’m the teacher, so yes, you have to listen. Sixteen pieces each. White goes first, then you take turns, one move at a time.'],f:FEN0,drop:1},
 {t:['The tall one with the cross is your king. Tap him.'],f:FEN0,tap:'e1',no:['Look for the cross on his head.'],yes:['That’s him. The whole game is about trapping the other king and protecting yours.']},
 {t:['Every square has a name: a letter, then a number. Tap e4.'],f:FEN0,tap:'e4',no:['Find the e at the bottom and go up to the 4.'],yes:['Perfect. I had a joke ready for when you missed. What a waste.']}]},
{n:['The rook'],i:4,s:[
 {t:['The rook goes in straight lines, as far as it wants. Pick up the stars.'],f:'8/8/8/8/8/8/8/R7 w - - 0 1',star:'a6 f6 f2'},
 {t:['But it can’t jump over anybody. Find a way around your own pawn.'],f:'8/8/8/8/8/3P4/8/3R4 w - - 0 1',star:'d7',m:4}]},
{n:['The bishop'],i:3,s:[
 {t:['The bishop goes on the diagonals, as far as it wants. Get the stars.'],f:'8/8/8/8/8/8/8/5B2 w - - 0 1',star:'c4 f7 h5'},
 {t:['Think for a second. This bishop is on a light square. Can it ever get to a dark one?'],f:'8/8/8/8/4B3/8/8/8 w - - 0 1',quiz:[['Yes, with time'],['No, never']],a:1,no:['Try it in your head: every diagonal step stays on the same color.'],yes:['Never. That’s why you get two: one for each color.']}]},
{n:['The queen'],i:5,s:[
 {t:['The queen is a rook and a bishop in one. The strongest piece you have. Go.'],f:'8/8/8/8/8/8/8/3Q4 w - - 0 1',star:'d5 h5 e8 a4'},
 {t:['One tip: don’t bring her out too early. Everybody will chase her, and she’ll be dramatic about it.'],f:'rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq - 0 1',arr:['c3 d5 #ff5a4f']}]},
{n:['The king'],i:6,s:[
 {t:['The king takes one step, in any direction. Slow, and everybody works for him. So, me.'],f:'8/8/8/8/8/8/8/4K3 w - - 0 1',star:'d2 d3 e4'},
 {t:['He can never step into danger. That rook guards the whole red row. Get the stars without crossing it.'],f:'8/8/8/8/r7/8/8/4K3 w - - 0 1',star:'g3 c3',mk:'bad:b4 c4 d4 e4 f4 g4 h4',m:6}]},
{n:['The knight'],i:2,s:[
 {t:['The knight moves in an L: two squares one way and one to the side. Get the stars.'],f:'8/8/8/8/8/8/8/6N1 w - - 0 1',star:'f3 e5 c6'},
 {t:['And he’s the only one who can jump over the others. Try it.'],f:'8/8/8/8/8/8/PPPP4/RNBQ4 w - - 0 1',star:'c3 d5',m:2,yes:['That’s why he’s so annoying. Yes, like me. I heard you think it.']}]},
{n:['The pawn'],i:1,s:[
 {t:['A pawn walks one step forward. The first time, it can take two. Move it.'],f:'8/8/8/8/8/8/4P3/8 w - - 0 1',go:'any',yes:['Good. And remember: pawns never go back.']},
 {t:['It walks straight, but it takes diagonally. Take a piece with it.'],f:'8/8/8/3np3/4P3/8/8/8 w - - 0 1',ok:'e4d5',no:['Straight ahead is blocked. Look to the side.']},
 {t:['And if it gets all the way across, it turns into whatever you want. Take the last step.'],f:'8/6P1/8/8/8/8/8/8 w - - 0 1',go:'any',yes:['The little one gets all the way there and becomes the boss. Don’t get ideas.']}]},
{n:['What they’re worth'],i:5,s:[
 {t:['Pawn 1, knight 3, bishop 3, rook 5, queen 9. You don’t win by points, but they tell you which trades are good.'],f:'8/8/8/8/1P1N1B2/8/3R1Q2/8 w - - 0 1'},
 {t:['You can take two different things here. Take the best one.'],f:'3q2k1/8/8/7p/8/8/4BPPP/3R2K1 w - - 0 1',ok:'d1d8',no:['That’s 1 point. There’s one worth 9.'],yes:['A whole queen, for free. You didn’t even say thank you.']},
 {t:['Now careful. If your queen takes that pawn on d5, what happens?'],f:'6k1/5ppp/4p3/3p4/8/8/3Q1PPP/6K1 w - - 0 1',arr:['d2 d5'],quiz:[['I win a pawn'],['I lose my queen']],a:1,no:['Look at the pawn on e6. It’s guarding d5.'],yes:['Right. Before you take, see who’s guarding it.']}]},
{n:['Check!'],i:6,s:[
 {t:['When something attacks the king, that’s check, and you have to fix it right away. First way: move him.'],f:'4r1k1/8/8/8/8/8/5P2/4K3 w - - 0 1',go:'any'},
 {t:['Second way: put somebody in between.'],f:'4r1k1/8/8/8/8/8/3P1PPP/3RKB2 w - - 0 1',ok:'f1e2'},
 {t:['Third way, the best one: take the piece that’s bothering you.'],f:'4r1k1/8/8/8/B7/8/3P1PPP/3RKR2 w - - 0 1',ok:'a4e8',yes:['Problem solved. Permanently.']}]},
{n:['Checkmate'],i:5,s:[
 {t:['If the king is in check and has no way out, that’s checkmate, and you win. His own pawns are locking him in. Finish it.'],f:'6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1',go:'mate',show:1},
 {t:['Two rooks work like a staircase. One already guards the seventh row. What does the other one do?'],f:'7k/R7/8/8/8/8/8/1R4K1 w - - 0 1',go:'mate',show:1},
 {t:['The queen loves to do it up close, with a friend behind her. Where?'],f:'6k1/1Q6/5K2/8/8/8/8/8 w - - 0 1',go:'mate',show:1,yes:['The king can’t take her, because yours is guarding her. That’s called having backup. You’re welcome.']}]},
{n:['Secret moves'],i:4,s:[
 {t:['Castling: two pieces in one move. Move your king two squares toward the rook.'],f:'4k3/8/8/8/8/8/5PPP/4K2R w K - 0 1',ok:'e1g1',no:['Two squares to the right, all at once.'],yes:['The rook jumps over by itself. It only works if neither of them has moved yet, and nobody is attacking the way.']},
 {t:['A strange one: their pawn just jumped two squares and landed next to yours. You can take it as if it had moved only one.'],f:'4k3/3p4/8/4P3/8/8/8/4K3 b - - 0 1',foe:'d7d5',ok:'e5d6',no:['Diagonally, to the square it jumped over.'],yes:['It’s called en passant. Only right after the jump. It looks like cheating, so you’re going to love it.']}]},
{n:['When nobody wins'],i:1,s:[
 {t:['It’s black’s turn. The king isn’t in check, but he can’t move anywhere. Who wins?'],f:'7k/5Q2/6K1/8/8/8/8/8 b - - 0 1',quiz:[['White, of course'],['Nobody, it’s a draw']],a:1,no:['It feels like it, but no.'],yes:['A draw. It’s called stalemate. Like you and me fighting over the remote.']},
 {t:['So when you’re way ahead, always leave them a move, or give checkmate. Do it.'],f:'7k/8/6K1/8/8/8/8/5Q2 w - - 0 1',go:'mate',show:1}]},
{n:['How to start'],i:1,s:[
 {t:['First idea: take the middle. Move the pawn in front of your king or your queen two squares.'],f:FEN0,ok:'e2e4 d2d4',no:['The two pawns in the middle, two squares.'],yes:['Now your bishop and queen can breathe.']},
 {t:['Second idea: bring out your pieces. Knights first, toward the middle.'],f:'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',ok:'g1f3 b1c3',no:['A knight on the edge does half the work. Toward the middle.']},
 {t:['Now a bishop, somewhere it can see far.'],f:'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3',ok:'f1c4 f1b5',no:['The bishop next to your king. Send it past your pawns.']},
 {t:['Third idea: king to safety. You know how.'],f:'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4',ok:'e1g1',no:['Castle: the king, two squares to the right.'],yes:['Center, pieces out, king safe. If you only remember three things, remember those.']}]},
{n:['Dirty tricks'],i:2,s:[
 {t:['The fork: one piece attacks two at once. Find the square where your knight gives check and hits the queen too.'],f:'2q3k1/5ppp/8/3N4/8/8/5PPP/6K1 w - - 0 1',ok:'d5e7',yes:['The king has to move, and the queen stays there. Ruthless. I’m a little scared of you.']},
 {t:['The pin: their queen is right in front of their king. Attack her in a way that she can’t leave.'],f:'4k3/8/8/4q3/8/8/5PPP/R2R2K1 w - - 0 1',ok:'d1e1',no:['Same line as the queen and the king, and keep the rook protected.'],yes:['If she leaves the line, the king is in check, so she can’t. And if she takes you, the other rook takes her.']}]},
{n:['Before you move'],i:5,s:[
 {t:['The best habit in chess: ask what they want. Their queen and bishop are both looking at the same square. Which one?'],f:'r1b1k1nr/pppp1ppp/2n2q2/2b1p3/2B1P3/2NP4/PPP2PPP/R1BQK1NR w KQkq - 0 5',tap:'f2',no:['Follow the queen straight down, and the bishop on the diagonal.'],yes:['f2. If you don’t do anything, it’s checkmate.'],mk2:'risk'},
 {t:['So do something! There are several good ways to stop it.'],f:'r1b1k1nr/pppp1ppp/2n2q2/2b1p3/2B1P3/2NP4/PPP2PPP/R1BQK1NR w KQkq - 0 5',go:'safe',no:['They can still do it. Guard f2 or block the way.'],yes:['Saved. Before every move: what do they want, what can I take, what’s in danger. That’s it.']}]}];
let at=0,st=0,P=null,sel=null,mv=[],on=false,won=false,tok=0,left=[],lost=0;const sec=$('chess'),un=Mate.un,live=r=>r===tok&&!sec.hidden&&sec.dataset.v==='school',cur=()=>LESSONS[at].s[st],{fr,to,pr,kd,uci}=Mate,say=(...a)=>Chess.say(...a),B=()=>Chess.b();
const legal=()=>P.legal().filter(m=>!cur().m||(P.b[fr(m)]&7)===cur().m);
async function open(i){at=i;st=0;Chess.set('school');show('chess');sec.dataset.v='school';$('home').lastChild.textContent=Chess.W[s.lang].lobby;$('chpf').dataset.m='';$('chpf').style.setProperty('--b',Crew.BG[6]);$('chpb').hidden=true;$('chsl').innerHTML='';bar();say(Chess.W[s.lang].wait,'calm');const r=++tok;await Chess.board();if(!live(r))return;const b=B();b.size();b.look(s.chess.look);await b.side(false,true);step(true)}
function bar(){const l=LESSONS[at];$('name').textContent=q(l.n);$('chsl').innerHTML=`<span>${q(U.lesson(at+1,LESSONS.length))}</span><span>${l.s.map((_,k)=>`<i class="${k<st||k===st&&won?'ok':k===st?'on':''}"></i>`).join('')}</span><button type="button" class="own" id="chll">${q(U.list)}</button>`;$('chll').onclick=list;for(const[k,x]of[['chh',q(U.hint)],['chu',q(U.again)],['chv',Chess.W[s.lang].view]])$(k).lastElementChild.textContent=x;$('chu').classList.remove('dim')}
async function step(first){const p=cur(),r=++tok,b=B();on=false;won=false;sel=null;lost=0;bar();$('chq').innerHTML='';$('chq').hidden=true;b.stop();b.clear();b.arrows();P=new Mate.Pos(p.f);left=(p.star||'').split(' ').filter(Boolean).map(un);say(q(p.t),first?'happy':'calm');
 if(p.drop&&first){await b.set(p.f,true)}else b.set(p.f);if(!live(r))return;if(p.foe){await Chess.wait(700);if(!live(r))return;const m=P.find(p.foe);P.make(m);b.mark('last',[fr(m),to(m)]);await b.move({from:fr(m),to:to(m),cap:-1});if(!live(r))return}
 if(P.check())b.check(P.k[P.t]);if(left.length)b.mark('star',left);if(p.mk)b.mark(p.mk.split(':')[0],p.mk.split(':')[1].split(' ').map(un));if(p.arr)b.arrows(p.arr.map(x=>{const[a,c,z]=x.split(' ');return[un(a),un(c),z]}));
 if(p.quiz){$('chq').hidden=false;$('chq').innerHTML=p.quiz.map((x,i)=>`<button type="button" class="own" data-i="${i}">${q(x)}</button>`).join('')}else if(!task(p)){won=true;bar();nextB()}on=true}
const task=p=>p.star||p.ok||p.go||p.tap||p.quiz;
function nextB(){const h=$('chq'),last=st===LESSONS[at].s.length-1;h.hidden=false;h.innerHTML=`<button type="button" class="own mn">${q(U.next)}</button>`;h.firstChild.onclick=e=>{e.stopPropagation();Chess.snd('set',3,.8);last?finish():(st++,step())};anim(h.firstChild,[{transform:'scale(.9)'},{transform:'scale(1.04)'},{transform:'none'}],{duration:260})}
function good(txt){won=true;on=false;const p=cur();say(txt||q(p.yes||YES[(at+st)%4]),'happy');Chess.snd('good');bar();nextB()}
const bad=x=>{lost++;say(q(x||cur().no||U.hm),'worry');Chess.snd('no')};
$('chq').addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(!b||won)return;if(+b.dataset.i!==cur().a){bad();shiver(b);return}for(const x of $('chq').children)x.classList.add(x===b?'yes':'dim');B().arrows();setTimeout(()=>{if(sec.dataset.v==='school'&&cur().quiz)good()},420)});
// Fingers, sent on by the chess room
const can=()=>on&&!won&&(!!cur().tap||!cur().quiz),own=z=>{if(z<0)return false;const p=cur();if(p.tap)return true;return!!P.b[z]&&P.b[z]>>3===P.t},target=z=>sel!==null&&!cur().tap&&mv.some(m=>to(m)===z);
function pick(z){const p=cur(),b=B();if(p.tap){if(z===null)return;if(z===un(p.tap)){b.lift(null);b.mark(p.mk2||'good',[z]);b.star?.(z);good()}else{b.mark('bad',[z]);setTimeout(()=>b.mark('bad',[]),420);bad()}return}
 b.clear('go','take','sel');b.lift(z);if(z===null){sel=null;return}sel=z;mv=legal().filter(m=>fr(m)===z);b.mark('sel',[z]);const c=m=>P.b[to(m)]||kd(m)===2;b.mark('go',mv.filter(m=>!c(m)&&!left.includes(to(m))).map(to));b.mark('take',[...new Set(mv.filter(c).map(to))]);Chess.snd('lift')}
function go(z){const m=mv.filter(x=>to(x)===z);if(!m.length)return;m.length>1?Chess.promo(0,y=>move(m.find(x=>pr(x)===y))):move(m[0])}
async function move(m){const p=cur(),r=tok,b=B(),u=uci(m);const f=fr(m),z=to(m),k=kd(m),cap=k===2?z+(P.t?-16:16):P.b[z]?z:-1;on=false;sel=null;b.clear('go','take','sel','hint');b.arrows();
 if(p.ok&&!p.ok.split(' ').includes(u)){b.home(f);bad();on=true;return}
 const t=P.t;P.make(m);const over=P.over(),mate=P.check()&&!P.legal().length;let safe=true;if(p.go==='safe')for(const x of P.legal()){P.make(x);if(P.check()&&!P.legal().length)safe=false;P.undo()}if(p.go==='mate'&&!mate||!safe){const st_=!P.legal().length&&!P.check();P.undo();b.home(f);bad(st_?U.stale:p.no);on=true;return}
 b.mark('last',[f,z]);await b.move({from:f,to:z,cap,rook:k===3?[z>f?z+1:z-2,z>f?z-1:z+1]:null,becomes:pr(m)});if(!live(r))return;
 if(p.star){if(left.includes(z)){left=left.filter(x=>x!==z);b.star(z)}P.skip();if(!left.length){b.mark('bad',[]);return good()}on=true;return}
 if(mate){b.mark('check',[P.k[P.t]]);await b.mate(P.k[P.t],t);if(!live(r))return}else if(P.check())b.check(P.k[P.t]);good()}
function hint(){if(won||!on)return;const p=cur(),b=B();Chess.snd('ask');if(p.quiz){[...$('chq').children][p.a]&&boing([...$('chq').children][p.a]);return}if(p.tap){b.mark('hint',[un(p.tap)]);return}let u=p.ok&&p.ok.split(' ')[0];if(!u&&p.star){// the shortest way to the next star
  const L=legal();let m=L.find(x=>left.includes(to(x)));if(!m)for(const x of L){P.make(x);P.skip();if(legal().some(y=>fr(y)===to(x)&&left.includes(to(y))))m=x;P.unskip();P.undo();if(m)break}u=uci(m||L[0])}
 if(!u)u=uci(legal().find(m=>{P.make(m);const x=p.go==='mate'?P.check()&&!P.legal().length:p.go==='safe'?Tutor.threat&&!P.legal().some(y=>{P.make(y);const z=P.check()&&!P.legal().length;P.undo();return z}):true;P.undo();return x})||legal()[0]);const m=P.find(u);pick(null);b.mark('hint',[fr(m),to(m)]);b.arrows([[fr(m),to(m)]])}
function finish(){const c=s.chess,n=LESSONS.length,end=at===n-1;c.learn=Math.max(c.learn,at+1);save();Chess.snd('win');if(sky())cannons(end?100:40,.05);B().cheer();
 Chess.box({face:'happy',cls:'won',h:q(end?U.end:U.done),p:end?by(q(U.endt)):'',bs:end?[[q(U.play),()=>Chess.begin(0),1],[Chess.W[s.lang].leave,Chess.lobby]]:[[`${q(U.more)}: ${q(LESSONS[at+1].n)}`,()=>open(at+1),1],[q(U.stop),Chess.lobby]]})}
function list(){Chess.snd('lift');const d=s.chess.learn;Chess.box({face:'wink',h:q(U.doneL),cls:'lst',html:`<div class="chls">${LESSONS.map((l,i)=>`<button type="button" class="own${i===at?' on':''}" data-i="${i}">${Flat.icon(l.i,0)}<span>${q(l.n)}</span>${i<d?'<em>✓</em>':''}</button>`).join('')}</div>`,bs:[[Chess.W[s.lang].close,null]]});$('chdx').onclick=e=>{const b=e.target.closest('button');if(!b)return;$('chd').close();open(+b.dataset.i)}}
return{LESSONS,open,can,own,target,pick,go,hint,again:()=>{Chess.snd('slide',3);step()},state:()=>({at,st,P,left,won,on}),tap:z=>{if(target(z))go(z);else if(own(z))pick(z)}}})();
