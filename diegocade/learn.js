// Bridge school: nine tiny lessons with Bruno, from "what is a trick" to a first bid. Each step asks for one thing.
const School=(()=>{
const B=Bridge,L=()=>0;
const C=t=>({C:0,D:1,H:2,S:3})[t[1]]*13+'23456789TJQKA'.indexOf(t[0]),cs=t=>t.split(' ').map(C);
const U={next:['Next'],again:['Try another one'],lesson:(a,b)=>[`Lesson ${a} of ${b}`],done:['Lesson done!'],more:['Next lesson'],later:['That’s enough for today'],play:['Play my first game'],end:['You know bridge now!'],endt:['Let’s try a real game. No bidding yet, and I’ll help you with every card.'],you:['You']};
// t: what Bruno says. table: cards by seat. hand: her cards, ok: the right ones, no: help after a miss, yes: after a hit.
const LESSONS=[
{n:['Winning a trick'],steps:[
 {t:['Quick version: in bridge, everybody plays one card. The highest card wins. That’s called a trick.'],show:'7H 4H JH KH'},
 {t:['Now you. Tap the card that beats them all.'],table:{1:'7H',2:'4H',3:'JH'},hand:'KH 8H 2H',ok:'KH',no:['Olive played a jack. You need something higher.'],yes:['Yes! The king wins. That trick is ours.']},
 {t:['From high to low: ace, king, queen, jack, then 10 down to 2. The ace is the boss.'],show:'AS KS QS JS TS'},
 {t:['One more. Win this trick!'],table:{1:'9S',2:'2S',3:'QS'},hand:'AS JS 5S',ok:'AS',no:['Not enough. Olive has a queen.'],yes:['Nothing beats an ace!']}]},
{n:['Same suit, please'],steps:[
 {t:['The first card decides the suit. If you have that suit, you have to play it.'],show:'8D 5D 9D'},
 {t:['Rufus started with a diamond. Play one of your diamonds, and win if you can.'],table:{1:'8D',2:'5D',3:'9D'},hand:'AC KS TD 4D',ok:'TD',no:['It has to be a diamond that beats the 9.'],yes:['The 10 beats the 9. Nice!']},
 {t:['Now they start with clubs, and you don’t have any! Then you can throw away anything. Pick your smallest card.'],table:{1:'KC',2:'3C',3:'6C'},hand:'AS KH 2H',ok:'2H',no:['Don’t waste a big one! It can’t win here, because it’s not a club.'],yes:['Perfect. Save the big ones for later.']}]},
{n:['We’re a team'],steps:[
 {t:['You and I are partners. My tricks are your tricks. Rufus and Olive play against us.'],who:1},
 {t:['I already won this one with my ace. Which card should you play?'],table:{1:'6C',2:'AC',3:'8C'},hand:'KC 4C',ok:'4C',no:['Save your king! We’re already winning.'],yes:['Exactly. Now your king can win another one.']},
 {t:['Uh oh, Olive beat me. Can you fix it?'],table:{1:'5H',2:'QH',3:'KH'},hand:'AH 7H 3H',ok:'AH',no:['That one is lower than Olive’s king.'],yes:['That’s my partner!']}]},
{n:['The boss suit'],steps:[
 {t:['Often one suit is the boss of the game. It’s called trump. Any trump beats every other suit.'],show:'2S AD'},
 {t:['Spades are trump. They played diamonds and you have none. Steal the trick!'],table:{1:'AD',2:'7D',3:'3D'},hand:'KH 9C 2S',ok:'2S',no:['Look for a spade. Spades are the boss today.'],yes:['A little 2 beat an ace! That’s the magic of trumps.'],trump:3},
 {t:['Careful. You can only do that when you don’t have their suit. What do you have to play here?'],table:{1:'KD',2:'2D',3:'5D'},hand:'AS TS 8D',ok:'8D',no:['You have a diamond, so you have to play it.'],yes:['Right. You had a diamond, so no stealing this time.'],trump:3}]},
{n:['The promise'],steps:[
 {t:['There are 13 tricks in a game. Before playing, one team promises how many it will win.'],who:1},
 {t:['The promise starts counting after 6. So a promise of 1 means 7 tricks, and 2 means 8.'],big:'6 + 2 = 8'},
 {t:['If we promise 4, how many tricks do we need?'],quiz:['4','8','10'],right:2,no:['Add 6 to the promise.'],yes:['10! You’re a natural.']},
 {t:['A promise also says the trump. 4 with a heart means 10 tricks with hearts as the boss. NT means no trump at all.'],bid:[[4,2],[3,4]]}]},
{n:['Two hands for you'],steps:[
 {t:['When our team makes the promise, my cards go face up on the table and you play both hands. I just watch!'],who:1},
 {t:['Let’s try it with 5 cards each. Hearts are trump. We need 4 of the 5 tricks. I’ll help you.'],mini:['AH KH 7H AS 4C','9C 8C 6H 9S 3D','QH 8H KS 5S 2D','5H 3H JS TC KD'],need:4,trump:2}]},
{n:['How good is my hand?'],steps:[
 {t:['Big cards are worth points. Ace 4, king 3, queen 2, jack 1. The rest, nothing.'],show:'AS KS QS JS',pts:1},
 {t:['How many points are in this hand?'],cards:'AH KH 9H 4H QC 7C 2C',quiz:['7','9','12'],right:1,no:['Ace 4, king 3, queen 2. Add them up.'],yes:['4 + 3 + 2 = 9. Yes!']},
 {t:['With 12 points or more, your hand is good enough to speak first. With less, you usually say Pass. I’ll always count for you.'],big:'12+'}]},
{n:['Making a bid'],steps:[
 {t:['To choose the promise, we take turns bidding, like an auction. Each bid has to be higher than the last one.'],who:1},
 {t:['The suits go in this order, from lowest to highest. No trump is the highest.'],bid:[[1,0],[1,1],[1,2],[1,3],[1,4]]},
 {t:['Rufus said 1 heart. Which one can you say?'],bid:[[1,2]],qbid:[[1,0],[1,1],[1,3]],right:2,no:['That suit is lower than hearts.'],yes:['Spades are higher than hearts. Good!']},
 {t:['You have 14 points, so you can speak first. Say your longest suit.'],cards:'AS 6S KH QH JH 8H 3H AD 5D 7C 4C 3C 2C',qbid:[[1,0],[1,2],[1,3]],right:1,no:['Count again. Which suit do you have five of?'],yes:['1 heart tells me: “I have a good hand and lots of hearts.”']}]},
{n:['Answering me'],steps:[
 {t:['Bids are how we talk. If I say 1 heart, I’m asking: do you like hearts too?'],bid:[[1,2]]},
 {t:['You have 3 hearts and 8 points. Tell me you like them!'],cards:'KH 9H 4H QS 7S 3S 2S KD 8D 5D 9C 6C 2C',qbid:[[1,3],[2,2],[4,2]],right:1,no:['Say hearts, just one step higher than me.'],yes:['2 hearts means “I like it, but I don’t have much.” Perfect.']},
 {t:['And with fewer than 6 points, you just say Pass. That’s all you need for now!'],big:'0-5 = Pass'}]}];
let at=0,st=0,won=false,tok=0;
const q=x=>x[L()];
const pip=x=>Abridge.pip(x),small=(c,cl='')=>Abridge.cardHTML(c,'div',cl),bidHTML=([l,x])=>`<span class="bidc p${x}">${l}${pip(x)}</span>`;
function open(i){at=i;st=0;tok++;key=0;show('learn');$('name').textContent=q(LESSONS[at].n);draw()}
function face(m){$('lface').innerHTML=Cast.face(2,m);const f=$('lface');f.className='';void f.offsetWidth;f.className=m==='happy'?'hop':m==='shock'?'jolt':''}
function speak(t){const b=$('lsay');b.textContent=t;anim(b,[{transform:'scale(.85)',opacity:.3},{transform:'scale(1.03)',opacity:1},{transform:'none'}],{duration:260})}
function draw(){const l=LESSONS[at],p=l.steps[st];won=false;const r=++tok;$('ldots').innerHTML=`<span>${q(U.lesson(at+1,LESSONS.length))}</span><span>${l.steps.map((_,i)=>`<i class="${i<st?'ok':i===st?'on':''}"></i>`).join('')}</span>`;face('calm');speak(q(p.t));
 let m='';if(p.table)m=`<div class="ltable">${[1,2,3].map(k=>`<div class="tk q${k}">${small(C(p.table[k]))}<b>${Cast.NAME[k]}</b></div>`).join('')}<div class="tk q0" id="lslot"><span class="slot"></span><b>${q(U.you)}</b></div>${p.trump!==undefined?`<div class="boss">${pip(p.trump)}</div>`:''}</div>`;
 else if(p.who)m=`<div class="lteams"><div>${Cast.face(2,'happy')}<b>${q(U.you)} + ${Cast.NAME[2]}</b></div><i>vs</i><div class="two">${Cast.face(1,'smug')}${Cast.face(3,'calm')}<b>${Cast.NAME[1]} + ${Cast.NAME[3]}</b></div></div>`;
 else{if(p.show)m+=`<div class="lshow">${cs(p.show).map((c,i)=>`<div>${small(c)}${p.pts?`<b>${4-i}</b>`:''}</div>`).join(p.pts?'':'')}</div>`;if(p.big)m+=`<div class="lbig">${p.big}</div>`;if(p.bid)m+=`<div class="lbids">${p.bid.map(bidHTML).join('')}</div>`;if(p.cards)m+=`<div class="lcards">${Abridge.handHTML(cs(p.cards),cs(p.cards),{w:innerHeight>640?54:50,width:$('lbox').clientWidth-28*U_(),cls:()=>''}).replaceAll('<button type="button"','<div').replaceAll('</button>','</div>')}</div>`}
 $('lmid').innerHTML=m;[...$('lmid').querySelectorAll('.cd,.bidc')].forEach((e,i)=>anim(e,[{transform:'translateY(-26px) scale(.8)',opacity:0},{transform:'none',opacity:1}],{duration:280,delay:i*70,fill:'backwards'}));
 $('lhand').innerHTML=p.hand?cs(p.hand).map(c=>Abridge.cardHTML(c)).join(''):'';$('lquiz').innerHTML=p.quiz?p.quiz.map((x,i)=>`<button type="button" data-i="${i}">${x}</button>`).join(''):p.qbid?p.qbid.map((x,i)=>`<button type="button" data-i="${i}">${bidHTML(x)}</button>`).join(''):'';
 const need=p.hand||p.quiz||p.qbid;$('lnext').hidden=!!need;$('lnext').textContent=q(U.next);if(r!==tok)return}
function hit(p){won=true;face('happy');speak(q(p.yes));play.word(2);$('lnext').hidden=false;$('lnext').textContent=q(U.next);boing($('lnext'));burst($('lface'),12)}
function miss(p,e){face('worry');speak(q(p.no));play.wrong();shiver(e)}
$('lhand').onclick=e=>{const b=e.target.closest('.cd'),p=LESSONS[at].steps[st];if(!b||won)return;const c=+b.dataset.c;if(!cs(p.ok).includes(c)){miss(p,b);return}
 const from=b.getBoundingClientRect(),sl=$('lslot');b.style.visibility='hidden';sl.querySelector('.slot').outerHTML=small(c,'best');play.card();const x=sl.querySelector('.cd'),to=x.getBoundingClientRect();anim(x,[{transform:`translate(${from.left-to.left}px,${from.top-to.top}px)`},{transform:'none'}],{duration:280});setTimeout(()=>hit(p),260);won=true};
$('lquiz').onclick=e=>{const b=e.target.closest('button'),p=LESSONS[at].steps[st];if(!b||won)return;if(+b.dataset.i!==p.right){miss(p,b);return}b.classList.add('yes');hit(p)};
$('lnext').onclick=()=>{play.tap();const l=LESSONS[at],p=l.steps[st];if(p.mini){Abridge.mini(p.mini.map(cs),p.trump,p.need);return}if(st<l.steps.length-1){st++;draw()}else finish()};
// After the little five-card game of lesson six
function played(ok){if(ok)finish();else{open(at);st=LESSONS[at].steps.length-1;draw();speak(q(['So close! Let’s try it again. Follow the shiny card.']))}}
function finish(){const last=at===LESSONS.length-1;s.bridge.learn=Math.max(s.bridge.learn||0,at+1);save();if($('learn').hidden)show('learn');$('name').textContent=q(LESSONS[at].n);tok++;face('happy');$('ldots').innerHTML=`<span>${q(U.lesson(at+1,LESSONS.length))}</span><span>${LESSONS.map((_,i)=>`<i class="${i<=at?'ok':''}"></i>`).join('')}</span>`;speak(q(last?U.endt:U.done));
 $('lhand').innerHTML='';$('lmid').innerHTML=`<div class="lbig">${last?q(U.end):'<div class="lstar">★</div>'}</div>`;$('lquiz').innerHTML='';$('lnext').hidden=true;last?play.big():play.win();if(sky())cannons(last?110:50);
 $('lquiz').innerHTML=`<button type="button" class="go" data-g="go">${q(last?U.play:U.more)}</button><button type="button" data-g="stop">${q(U.later)}</button>`;won=true;$('lquiz').classList.add('end')}
$('lquiz').addEventListener('click',e=>{const g=e.target.closest('[data-g]');if(!g)return;$('lquiz').classList.remove('end');if(g.dataset.g==='stop'){menu();return}if(at===LESSONS.length-1){Abridge.newMatch(-1);Abridge.begin()}else open(at+1)});
addEventListener('resize',()=>setTimeout(()=>{const p=LESSONS[at].steps[st];if($('learn').hidden||won||!p.cards)return;draw()},150));
return{open,played,LESSONS,cs,next:()=>Math.min(LESSONS.length-1,s.bridge.learn||0),state:()=>({at,st,won,step:LESSONS[at].steps[st]})}})();
