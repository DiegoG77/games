// Poker school: ten short lessons with Diego, from "what beats what" to reading people. Each step asks for one thing.
const PSchool=(()=>{
const L=()=>0,q=x=>x[L()],C=t=>'CDHS'.indexOf(t[1])*13+'23456789TJQKA'.indexOf(t[0]),cs=t=>t.split(' ').map(C);
const U={next:['Next'],lesson:(a,b)=>[`Lesson ${a} of ${b}`],done:['Lesson done!'],more:['Next lesson'],later:['That’s enough for tonight'],play:['Take me to the table'],end:['You’re ready'],endt:['That’s all I know, and it took me years. Now sit down. I’ll whisper to you during the game.'],you:['You'],table:['Table'],win:['win'],price:['price']};
// t: what he says. cards, board, vs: what is on the felt. quiz: answers, ok: the right one. no, yes: what he says after. bar: [chance, price]. seats: which one lights up
const LESSONS=[
{n:['What beats what'],s:[
 {t:['Welcome to the back room. Poker is simple: the best five cards take the pot. You have two of your own, and share five on the table.'],cards:'KS KH',board:'KD 9C 4S 7H 2D'},
 {t:['From small to big: a pair, two pair, three of a kind, a straight, a flush, a full house, four of a kind.'],ladder:1},
 {t:['A straight is five in a row. A flush is five of the same suit. Which one wins?'],duel:['5H 6C 7D 8S 9H','2S 6S 9S JS KS'],ok:1,no:['Close! Five of a suit are harder to get than five in a row.'],yes:['Right. Flush beats straight. Tattoo it somewhere.']},
 {t:['Both have a pair of queens. Who takes it?'],duel:['QH AD','QC 9D'],board:'QS 8H 5C 3D 2S',ok:0,no:['Same pair, so look at the next card, the kicker.'],yes:['The ace next to it decides. That card is called the kicker, and it wins a lot of money.']}]},
{n:['How a hand goes'],s:[
 {t:['Two people pay first, before seeing anything: the small blind and the big blind. That way there’s always something to win.'],seats:[1,2],lab:{1:['small blind'],2:['big blind'],0:['button']}},
 {t:['Everybody gets two cards, and there’s a round of betting. Then three cards land on the table: the flop.'],cards:'AS JS',board:'TS 6D 3S'},
 {t:['Bet again. One more card, the turn. Bet again. The last card, the river, and one last round.'],cards:'AS JS',board:'TS 6D 3S 8H 2S'},
 {t:['What do we have here at the end?'],cards:'AS JS',board:'TS 6D 3S 8H 2S',quiz:[['A straight'],['A flush'],['Ace high']],ok:1,no:['Count the spades.'],yes:['A flush, with the ace. The best one possible here.']}]},
{n:['Your four moves'],s:[
 {t:['If nobody bet, you can check: pass, for free. Or bet, and make the others decide.'],words:[['Check'],['Bet']]},
 {t:['If somebody bet: fold and wait for the next one, call and pay the same, or raise and make it more expensive.'],words:[['Fold'],['Call'],['Raise']]},
 {t:['There are two ways to win: have the best cards, or be the last one left. When you only call, you can win just one way.'],big:['2 > 1']},
 {t:['Nobody has raised yet and you like your hand. What’s usually best?'],quiz:[['Just call and see'],['Raise']],ok:1,no:['Calling lets everybody in cheap, and you can’t win right away.'],yes:['Raise or fold when you’re first. It’s the easiest way to get better overnight.']}]},
{n:['Which hands to play'],s:[
 {t:['Most hands are not worth it. Good players throw away about 3 out of 4 and don’t feel bad.'],big:['3 / 4']},
 {t:['The good ones: big pairs, two big cards, and suited cards in a row, in that order.'],trio:['AS AH','AD KD','8S 7S']},
 {t:['Which of these would you rather play?'],duel:['AC 6D','JH JS'],ok:1,no:['The ace is pretty, but its friend is weak. When the ace pairs up, a better ace may be waiting.'],yes:['Jacks. They’re already a pair before anything happens.']},
 {t:['And these? Someone already raised big.'],cards:'KC TD',quiz:[['Call, it’s a king'],['Fold']],ok:1,no:['King-ten often makes the second-best pair. That’s the most expensive hand in poker.'],yes:['Exactly. Pretty isn’t the same as good.']}]},
{n:['The best seat'],s:[
 {t:['See the D? That’s the button. That seat speaks last on the flop, the turn and the river. Then it moves one place.'],seats:[0],lab:{0:['button']}},
 {t:['Speaking last means you know what everybody did before you decide. It’s like answering a test after seeing the others’.'],face:'wink'},
 {t:['So the same hand can be good on the button and bad up front. Where would you play more hands?'],seats:[0,3],lab:{0:['A'],3:['B']},quiz:[['A, on the button'],['B, first to speak']],ok:0,no:['Up front, everybody can surprise you.'],yes:['The button. Play about twice as many hands from there.']}]},
{n:['Is it worth the price?'],s:[
 {t:['A bet is a price. If the pot has 100 with their bet, and you pay 25 more, you’re paying 25 to win 125 in total. That’s 20%.'],big:['25 / 125 = 20%']},
 {t:['So you only need to win 1 time in 5 to break even. If you win more often than the price, calling makes money.'],bar:[.32,.2]},
 {t:['There’s 60 in the pot, and someone bets 60. You’d pay 60 to win 180 in total. What’s the price?'],quiz:[['25%'],['33%'],['50%']],ok:1,no:['60 divided by 180.'],yes:['One third. A bet the size of the pot always costs 33%.']},
 {t:['You win about 20% of the time here. The price is 33%.'],bar:[.2,.33],quiz:[['Call'],['Fold']],ok:1,no:['Your chance has to be bigger than the price.'],yes:['Fold, no hard feelings. At the table I’ll show you both numbers.']}]},
{n:['Counting your cards'],s:[
 {t:['Sometimes you don’t have it yet, but some cards would give it to you. Those are your outs.'],cards:'AH 8H',board:'KH 6H 2C'},
 {t:['There are 13 hearts and you can see 4. How many are left?'],cards:'AH 8H',board:'KH 6H 2C',quiz:[['4'],['9'],['13']],ok:1,no:['13 minus 4.'],yes:['Nine. Remember it: a flush draw always has 9.']},
 {t:['The trick: outs times 4 with two cards to come, times 2 with one. So 9 outs is about 36%, then 18%.'],big:['9 × 4 = 36%']},
 {t:['Open straight draw: a 4 or a 9 finishes it. That’s 8 outs. One card to come. Your chance?'],cards:'7S 6D',board:'5H 8C KD 2S',quiz:[['16%'],['32%'],['8%']],ok:0,no:['Only one card to come, so times 2.'],yes:['About 16%. You just did poker math in your head.']}]},
{n:['Getting paid'],s:[
 {t:['When you have a good hand, bet. Not to scare people: to be paid by worse hands.'],cards:'AS KD',board:'KH 8C 3S'},
 {t:['How much? Between half the pot and three quarters is a good habit. Too small earns little, too big scares everybody.'],big:['½ - ¾']},
 {t:['Before betting, ask: which worse hands would call? Here you have a pair of nines. Bet big on the river?'],cards:'9S 8S',board:'AH KD 9C 4S QH',quiz:[['Yes, bet big'],['No, check']],ok:1,no:['Only better hands would pay that.'],yes:['Right. Hands in the middle like to see the end for cheap.']}]},
{n:['The art of the bluff'],s:[
 {t:['A bluff is a story. It works when everything you did before fits with the hand you pretend to have.'],face:'smug'},
 {t:['If you bet half the pot, it only has to work 1 time in 3 to pay for itself.'],big:['1 / 3']},
 {t:['The best bluffs have a plan B: cards that can still save you if somebody calls. Which one is better for a bluff?'],duel:['JS TS','7D 2C'],board:'9S 8H 3S',ok:0,no:['That one has no way out if they call.'],yes:['Straight and flush draws at once. If they fold, great. If they call, also fine.']},
 {t:['Who should you NOT bluff?'],quiz:[['Someone who never folds'],['Someone careful']],ok:0,no:['Careful people fold. That’s exactly who you want.'],yes:['Never bluff a person who loves to look. Just wait for a good hand and charge them.']}]},
{n:['Reading people'],s:[
 {t:['Don’t guess one hand. Think of all the hands somebody would play like that. Every bet makes the list shorter.'],face:'think'},
 {t:['At my table: Rufus bluffs, so you can call him more. Olive waits, so believe her. Onyx hides big hands. And me? I’m the handsome one in the family.'],gang:1},
 {t:['Olive has folded for half an hour. Now she raises twice. You have a pair of tens.'],cards:'TH TC',quiz:[['Go all in'],['Fold and wait']],ok:1,no:['Her list is very short: aces, kings, queens. Tens lose to all of them.'],yes:['That fold is worth more than most wins.']},
 {t:['Tap anybody at the table to see how they play. And remember: judge your choices, not your luck.'],face:'happy'}]}];
let at=0,st=0,won=false,tok=0;const small=(c,x='')=>Night.card(c,x);
function open(i){at=i;st=0;show('pschool');$('home').lastChild.textContent=['Lobby'][L()];draw(true)}
function face(m){const f=$('psf');f.innerHTML=Den.face(2,m);f.className='';void f.offsetWidth;f.className=m==='happy'?'hop':m==='shock'?'jolt':''}
function speak(t){const b=$('pss');b.textContent=t;anim(b,[{transform:'scale(.92)',opacity:.2},{transform:'none',opacity:1}],{duration:240})}
const dots=(n,i,all)=>`<span>${q(U.lesson(at+1,LESSONS.length))}</span><span>${[...Array(n)].map((_,k)=>`<i class="${all||k<i?'ok':k===i?'on':''}"></i>`).join('')}</span>`;
const row=(t,l,c='')=>`<div class="pcr ${c}">${l?`<small>${l}</small>`:''}<div>${cs(t).map(x=>small(x)).join('')}</div></div>`;
function seats(p){const X=[[50,88],[14,62],[26,16],[74,16],[86,62]];return`<div class="pst"><div></div>${X.map(([x,y],i)=>`<span class="${p.seats.includes(i)?'on':''}" style="left:${x}%;top:${y}%">${i===0?'<u>D</u>':''}${p.lab[i]?`<b>${q(p.lab[i])}</b>`:''}</span>`).join('')}</div>`}
function draw(first){const l=LESSONS[at],p=l.s[st];won=false;tok++;$('name').textContent=q(l.n);$('psd').innerHTML=dots(l.s.length,st);face(p.face||'calm');speak(q(p.t));let m='';
 if(p.board&&!p.duel)m+=row(p.board,q(U.table));if(p.cards)m+=row(p.cards,q(U.you),'me');if(p.duel){if(p.board)m+=row(p.board,q(U.table))}
 if(p.ladder)m=`<ol class="pld">${[7,6,5,4,3,2,1].map(i=>`<li style="--i:${i}">${q(Coach.KIND[i])}</li>`).join('')}</ol>`;if(p.trio)m=`<div class="ptr">${p.trio.map(x=>`<div>${cs(x).map(c=>small(c)).join('')}</div>`).join('')}</div>`;if(p.big)m+=`<div class="pbg">${q(p.big)}</div>`;if(p.words)m+=`<div class="pwd">${p.words.map(x=>`<span>${q(x)}</span>`).join('')}</div>`;if(p.seats)m+=seats(p);
 if(p.bar)m+=`<div class="pbr"><div><span>${q(U.win)} ${Math.round(p.bar[0]*100)}%</span><span>${q(U.price)} ${Math.round(p.bar[1]*100)}%</span></div><i><u class="${p.bar[0]>=p.bar[1]?'up':'dn'}" style="width:${p.bar[0]*100}%"></u><s style="left:${p.bar[1]*100}%"></s></i></div>`;if(p.gang)m+=`<div class="pga">${[1,3,4,2].map(i=>`<span>${Den.face(i,i===1||i===4?'smug':'calm')}<b>${Den.NAME[i]}</b></span>`).join('')}</div>`;
 $('psm').innerHTML=m;const cards=[...$('psm').querySelectorAll('.nc')];cards.forEach((e,i)=>{anim(e,[{transform:'translateY(-30px) rotate(-6deg)',opacity:0},{transform:'none',opacity:1}],{duration:280,delay:i*60,fill:'backwards'})});if(cards.length)Den.snd.deal();
 const need=p.quiz||p.duel;$('psq').className=p.duel?'duel':'';$('psq').innerHTML=p.duel?p.duel.map((x,i)=>`<button type="button" class="own" data-i="${i}">${cs(x).map(c=>small(c,cs(x).length>2?'sm':'')).join('')}</button>`).join(''):p.quiz?p.quiz.map((x,i)=>`<button type="button" class="own" data-i="${i}">${q(x)}</button>`).join(''):'';$('psx').hidden=!!need;$('psx').textContent=q(U.next);if(first)Den.snd.neon()}
$('psq').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.g){if(b.dataset.g==='stop')Night.lobby();else if(at===LESSONS.length-1)Night.lobby(true);else open(at+1);return}const p=LESSONS[at].s[st];if(won)return;if(+b.dataset.i!==p.ok){face('worry');speak(q(p.no));Den.snd.knock();shiver(b);return}
 won=true;b.classList.add('yes');for(const x of $('psq').children)if(x!==b)x.classList.add('dim');face('happy');speak(q(p.yes));Den.snd.win(false);burst($('psf'),12);$('psx').hidden=false;boing($('psx'))};
$('psx').onclick=()=>{Den.snd.chip();const l=LESSONS[at];if(st<l.s.length-1){st++;draw()}else finish()};
function finish(){const last=at===LESSONS.length-1;s.poker.learn=Math.max(s.poker.learn||0,at+1);save();tok++;won=true;face('happy');$('psd').innerHTML=dots(LESSONS.length,at,0).replace(/<i class="on">/,'<i class="ok">');speak(q(last?U.endt:U.done));$('psm').innerHTML=`<div class="pbg">${last?q(U.end):'♠'}</div>`;$('psq').className='end';$('psq').innerHTML=`<button type="button" class="own go" data-g="go">${q(last?U.play:U.more)}</button><button type="button" class="own" data-g="stop">${q(U.later)}</button>`;$('psx').hidden=true;Den.snd.win(true);if(sky())cannons(last?110:40)}
return{open,LESSONS,cs,state:()=>({at,st,won,step:LESSONS[at].s[st]})}})();
