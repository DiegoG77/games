// The adviser at the poker table: names every hand, points things out, says what it would do and why, and looks back at your choices.
const Coach=(()=>{
const P=Poker,L=()=>0,q_=x=>x[L()],pc=x=>Math.round(x*100)+'%',F=x=>Math.round(x).toLocaleString('en-US');
const ONE=[['two','three','four','five','six','seven','eight','nine','ten','jack','queen','king','ace']],MANY=[['twos','threes','fours','fives','sixes','sevens','eights','nines','tens','jacks','queens','kings','aces']];
const one=r=>ONE[L()][r],many=r=>MANY[L()][r],big=x=>x[0].toUpperCase()+x.slice(1),nib=(v,i)=>v>>16-4*i&15;
const KIND=[['High card'],['Pair'],['Two pair'],['Three of a kind'],['Straight'],['Flush'],['Full house'],['Four of a kind'],['Straight flush']];
// The name of a hand, from its number
function title(v){const k=P.kind(v),a=nib(v,0),b=nib(v,1),es=L();if(k===8)return a===12?'Royal flush':`Straight flush to the ${one(a)}`;return[()=>`${big(one(a))} high`,()=>`Pair of ${many(a)}`,()=>`Two pair: ${many(a)} and ${many(b)}`,()=>`Three ${many(a)}`,()=>`Straight to the ${one(a)}`,()=>`Flush, ${one(a)} high`,()=>`Full house: ${many(a)} full of ${many(b)}`,()=>`Four ${many(a)}`][k]()}
// What your two cards add to the table: over, top, mid, low, board (the pair is everybody's), set, trips, two, or the kind
function shape(h,b){const v=P.best([...h,...b]),k=P.kind(v),R=b.map(P.rk).sort((x,y)=>y-x),[x,y]=h.map(P.rk),tb=b.length>2&&b.length<=5?P.kind(P.best(b)):0;if(k===0)return'air';if(k===tb&&k>0&&k!==5&&(k!==1||x!==y&&!R.includes(x)&&!R.includes(y)))return'board';if(k===1){if(x===y)return x>R[0]?'over':x>R[1]?'mid':'low';const r=nib(v,0);if(![x,y].includes(r))return'board';return r===R[0]?'top':r===[...new Set(R)][1]?'mid':'low'}if(k===2)return tb===1?(x===y?x>R[0]?'over':'mid':[x,y].includes(R[0])?'top':'mid'):'two';if(k===3)return x===y?'set':'trips';return['','','','','straight','flush','full','quads','sf'][k]}
function draws(h,b){if(b.length<3||b.length>4)return null;const st=P.strength(b),o=st.dr[P.ID[h[0]][h[1]]];if(o<4)return null;const su=[0,0,0,0];for(const c of[...h,...b])su[P.su(c)]++;const fl=su.some((n,i)=>n===4&&h.some(c=>P.su(c)===i));return{o:Math.round(o),fl,st:o>9||!fl&&o>3,open:!fl&&o>=8}}
const T={
name:x=>['Bruno whispers'][L()],
// The bar
win:e=>[`You win about ${pc(e)}`],price:n=>[`Price: ${pc(n)}`],free:['No bet to pay'],topp:p=>[`Top ${Math.max(1,Math.round(p*100))}% of hands`],seat:o=>[`From here: top ${Math.round(o*100)}%`],
ask:['Ask me']};
const seatWord=[['on the button'],['in the small blind'],['in the big blind'],['first to speak'],['one before the button']];
// One pointer for the moment. It says what to think about, never exactly what to do
const seen={};const pick=(k,a)=>{const i=seen[k]=((seen[k]??Math.floor(Math.random()*a.length)-1)+1)%a.length;return q_(a[i])};
function pointer(H,adv){const h=H.hole[0],[a,b]=h.map(P.rk).sort((x,y)=>y-x),suited=P.su(h[0])===P.su(h[1]),pos=P.place(H,0),to=P.owe(H,0),pot=P.pot(H),foes=P.live(H).filter(x=>x!==0),nm=q=>Den.NAME[q];
 if(!H.street){const p=adv.p,out=[];
  if(H.raises>1)return pick('p3',[['A raise and then a re-raise. That usually means a very big hand. This is where good players fold hands that look pretty.'],['The pot is getting big before anybody sees a card. Only your very best hands want that.']]);
  if(H.raises===1){const r=H.last,st={1:['Rufus raises with a lot of hands, so you can answer with a few more.'],2:['Bruno raises good hands from the front and more hands from the button.'],3:['Olive waits for good cards. When she raises, she has them.'],4:['Onyx almost never raises first. When she does, be suspicious.']}[r];
   if(Math.random()<.5)out.push(st);out.push(['Calling a raise takes a better hand than raising first. The raiser already told you they like theirs.']);if(pos===2)out.push(['You’re in the big blind, so part of the price is already paid. You can defend with more hands here than anywhere else.']);if(pos===0)out.push(['You’re on the button. If you stay in, you get to speak last on every card. That’s worth a lot.'])}
  if(a===b)out.push(a>8?['A big pair. It wins most often against one or two people, so make the others pay to stay.']:a>5?['A middle pair. It’s ahead right now, but any bigger card on the table can change that.']:['A small pair turns into three of a kind about 1 time in 8. When it does, nobody sees it coming.']);
  else if(a===12&&b>9)out.push(['Ace and a big friend. It misses the table 2 times out of 3, but when it hits, it hits the best pair.']);
  else if(a===12&&suited)out.push(['An ace with a friend of the same suit. If you make a flush, it’s the best flush there is.']);
  else if(a===12)out.push(['Careful with a weak ace. When another ace comes, somebody often has one with a bigger friend.']);
  else if(suited&&a-b<3&&b>1)out.push(['Same suit and in a row. It rarely wins with one pair. It wants straights and flushes, and a good seat.']);
  else if(a>8&&b>7)out.push(['Two high cards look great, but this one often makes the second-best pair. Fine to raise first, risky to call with.']);
  else if(suited)out.push(['Same suit helps less than it seems: only about 3 more wins in every 100.']);
  else out.push(['Most hands are folds, and that’s not boring, it’s winning. Good players skip about 3 out of 4.']);
  if(!H.raises)out.push([['You’re on the button, the best seat. You’ll speak last on every card, so you can play a lot more hands here.'],['Small blind: you’ll speak first for the rest of the hand. That’s hard, so be a little picky.'],['Big blind and nobody raised. You can see the next cards for free.'],['You speak first and four people are still waiting. Only your better hands from here.'],['Only the button speaks after you. You can open up a little.']][pos]);
  return pick('pre'+pos+H.raises+(a===b?'p':suited?'s':'o')+(a>8),out)}
 const sh=shape(h,H.board),d=draws(h,H.board),river=H.street===3,out=[],n=foes.length,wet=adv.wet;
 if(to){const need=adv.need,size=to/(pot-to);out.push([`It costs ${F(to)} to win ${F(pot)}. You break even if you win ${pc(need)} of the time.`]);
  if(d)out.push([`You have ${d.o} cards that help. Quick math: times ${H.street===1?4:2}, so about ${Math.min(60,d.o*(H.street===1?4:2))}% ${H.street===1?'with two cards to come':'with one card to come'}.`]);
  if(size>.85)out.push(['That’s a big bet. Big bets are usually very good hands or nothing at all. Which story makes sense here?']);
  if(size<.4)out.push(['A small bet gives you a good price. Don’t throw away hands that can still win.']);
  if(H.ag===1)out.push(['Rufus bluffs more than most. You need a little less to look him up.']);if(H.ag===3)out.push(['Olive doesn’t bet for fun. One pair is often not enough against her.']);if(H.ag===4)out.push(['Onyx was quiet and now she isn’t. Traps look exactly like this.']);
  if(sh==='top'||sh==='over')out.push(['One good pair is a hand for a medium pot. The bigger the pot gets, the more you should worry.']);
  if(sh==='board')out.push(['That pair is on the table, so everybody has it. Your own two cards are what counts.']);
  if(river&&sh!=='air')out.push(['Last card. No more luck, only a question: how many worse hands would bet like this?'])}
 else{if(['top','over','two','set','trips','straight','flush','full','quads','sf'].includes(sh))out.push(['You’re probably ahead. Bets make money when worse hands say yes. Who would say yes here?']);
  if(sh==='mid'||sh==='low')out.push(['A middling pair often just wants to get to the end cheaply. If you bet, who pays with something worse?']);
  if(d)out.push(['You’re not there yet, but betting now can win two ways: they fold, or your card comes.']);
  if(sh==='air'&&!d)out.push(['Nothing yet. That happens 2 times out of 3. Checking is fine, and so is one small bet if you raised before.']);
  if(wet>.4&&!river)out.push(['Look at the table: cards that go together. Somebody could be one card away, so don’t give free cards with a good hand.']);else if(!river)out.push(['A dry table: hard for anyone to have much here. Small bets do the same job as big ones.']);
  if(n>2)out.push([`${n} people are still in. With a crowd, bluffs rarely work and you need a better hand.`]);
  if(adv.ip)out.push(['You speak last, so you already saw what everyone did. Use it.']);
  if(river)out.push(['Last card. Bet the hands that worse ones will pay, or a hand that can only win by bluffing. The ones in between just check.'])}
 return pick('post'+H.street+(to?'b':'c')+sh+(d?'d':''),out)}
// The straight answer, with the reason. adv comes from the poker brain
function advice(H,adv){const x=adv.a,to=P.owe(H,0),pot=P.pot(H),e=pc(adv.eq??0),n=pc(adv.need),bet=typeof x==='number'?F(x):'',all=typeof x==='number'&&x>=H.bet[0]+H.st[0],r=all?['go <b>all in</b>']:H.cur?[`<b>raise to ${bet}</b>`]:[`<b>bet ${bet}</b>`],ck=['<b>check</b>'],cl=['<b>call</b>'],fo=['<b>fold</b>'],I=([a,b],m)=>q_([`I’d ${a}. ${m[0]}`]);
 const pre=adv.p!==undefined?Math.max(1,Math.round(adv.p*100)):0,sw=seatWord[P.place(H,0)];
 switch(adv.why){
 case'open':return I(r,[`This hand is in the best ${pre}%, and ${sw[0]} you can open about ${Math.round(adv.open*100)}%. Raising can win right now.`]);
 case'weak':return I(fo,[`${sw[0][0].toUpperCase()+sw[0].slice(1)}, about ${Math.round(adv.open*100)}% of hands are worth it. This one isn’t.`]);
 case'free':case'limp':return I(to?fo:ck,['It’s free. Never fold when you can look for nothing.']);
 case'three':return I(r,['It’s strong enough to raise the raiser. Bigger pot with the better hand, and fewer people around.']);
 case'callpre':case'light':return I(to?cl:ck,['Good enough to see the next cards at this price, not good enough to build a big pot yet.']);
 case'weakr':return I(fo,['Against a raise you need more than against nobody. Save the chips for a better spot.']);
 case'four':return I(r,[`One of the very best hands there is. You win about ${e}.`]);
 case'callbig':return I(cl,[`You win about ${e} and the price asks for ${n}.`]);
 case'foldbig':return I(fo,[`You win about ${e} against what they show, and the price asks for ${n}.`]);
 case'value':return I(r,[`You win about ${e}. Worse hands can pay you, so charge them.`]);
 case'trap':return I(ck,[`You win about ${e}. So strong that it’s fine to let them catch up a little.`]);
 case'control':return I(ck,[`You win about ${e}. Decent, but a bet would scare the worse hands and wake up the better ones.`]);
 case'nothing':return I(ck,[`Only about ${e}. Take the free card and save the chips.`]);
 case'semi':return I(r,[`With ${adv.outs} cards that help you, a bet wins two ways: they fold now, or you hit later.`]);
 case'cbet':return I(r,['You raised first, so they expect you to have it. A small bet often ends it here.']);
 case'barrel':case'bluff':case'stab':return I(r,['Your cards can’t win if you wait, but the story you’re telling makes sense.']);
 case'raise':return I(r,[`You win about ${e}. Make the pot bigger while you’re ahead.`]);
 case'calldraw':return I(cl,[`About ${e} with your ${adv.outs} helpful cards, and the price asks for ${n}. When you hit, you’ll win even more.`]);
 case'call':return I(cl,[`You win about ${e} and the price only asks for ${n}. That makes money over time.`]);
 default:return I(to?fo:ck,[`You win about ${e} and the price asks for ${n}. Not this time.`])}}
// What it thinks of what you did. g: 2 good, 1 fine, 0 a mistake. k: the kind of mistake. w: how much it matters
function judge(H,adv,x){const j=judge_(H,adv,x),same=x===adv.a||typeof x==='number'&&typeof adv.a==='number';return j.g===0&&same?{g:1,w:.6,t:['A close one. I’d have done the same.']}:j}
function judge_(H,adv,x){const to=P.owe(H,0),raise=typeof x==='number',pot=P.pot(H),size=raise?(x-H.cur)/(pot+to):0,be=pc(size/(1+size));
 if(!H.street){const p=adv.p,thr=adv.thr;if(adv.why==='four'||adv.why==='callbig'||adv.why==='foldbig'){const m=(adv.eq??0)-adv.need;if(x==='f')return m>.07?{g:0,k:'tight',w:2,t:[`That one was worth staying. You had about ${pc(adv.eq)} and the price asked for ${pc(adv.need)}.`]}:{g:2,w:2,t:['Good fold. Two raises usually mean trouble, and you saw it coming.']};
   return m<-.05?{g:0,k:'loose',w:2.5,t:[`Too expensive. Against two raises you had about ${pc(adv.eq)} and needed ${pc(adv.need)}.`]}:{g:2,w:1.5,t:['Strong hand, strong play.']}}
  if(x==='f')return p<thr*.62?{g:0,k:'tight',w:1.5,t:[`You can play that one from there. It’s in the best ${Math.max(1,Math.round(p*100))}% of hands.`]}:{g:2,w:.4,t:['Good fold. Patience is most of this game.']};
  if(!to&&!raise)return{g:1,w:0,t:['Free cards are the best cards.']};
  if(!H.raises&&!raise&&to)return p<adv.open?{g:0,k:'limp',w:1.2,t:['Good hand, but raise it. Just calling first can’t win right away, and it lets everybody in cheap.']}:{g:0,k:'loose',w:1.2,t:['Paying just to look adds up. If it’s not worth a raise there, it’s usually a fold.']};
  return p>thr*1.9&&p>.2?{g:0,k:'loose',w:1.4,t:['That hand is a little too weak for that seat. It’ll make second-best hands, and those are the expensive ones.']}:{g:2,w:.7,t:raise?['Nice raise. You’re the one asking the questions now.']:['Reasonable. Now hit the table, or let it go.']}}
 const e=adv.eq,m=e+(adv.imp||0)-adv.need,n=adv.n;
 if(to){if(x==='f')return m>.08?{g:0,k:'tight',w:2+e,t:[`You could stay there. You had about ${pc(e)} and the price asked for only ${pc(adv.need)}.`]}:m<-.03?{g:2,w:1.8,t:[`Good fold. You had about ${pc(e)} and needed ${pc(adv.need)}. Chips you save count the same as chips you win.`]}:{g:1,w:.6,t:['A close one. Folding was fine.']};
  if(!raise)return m<-.06?{g:0,k:'loose',w:2.4,t:[`Expensive curiosity. You had about ${pc(e)} and the price asked for ${pc(adv.need)}.`]}:e>[0,.86,.8,.74,.7][n]&&P.room(H,0)?{g:0,k:'passive',w:1.3,t:[`A call wins, a raise wins more. You had about ${pc(e)}.`]}:{g:2,w:1.4,t:[`Good call. About ${pc(e)} for a price of ${pc(adv.need)}.`]};
  return e>.55||adv.draw?{g:2,w:1.6,t:['Strong move. They have to be scared now.']}:{g:1,w:1.2,t:[`A bluff! It has to work about ${be} of the time to pay off. Use it when your story makes sense.`]}}
 if(!raise)return e>[0,.76,.68,.6,.55][n]&&H.street>1?{g:0,k:'passive',w:1.6,t:[`You had about ${pc(e)} and nobody paid for it. Bet next time, worse hands do call.`]}:{g:1,w:.2,t:['Checking is fine here.']};
 if(e>[0,.55,.45,.38,.33][n])return size>1.6?{g:1,w:1,t:['Good hand, but that size scares away everyone you beat. Half the pot to the whole pot is plenty.']}:{g:2,w:1.4,t:['Good bet. Worse hands can pay you.']};
 if(adv.draw)return{g:2,w:1.2,t:['Nice. If they fold you win, and if they don’t, your card can still come.']};
 return n>1&&e<.25?{g:0,k:'loose',w:1.2,t:[`Bluffing ${n} people rarely works. Somebody always has something.`]}:{g:1,w:1,t:[`A bluff. With that size it has to work about ${be} of the time.`]}}
// What to work on, for the page about your game
const LEAK={loose:[['You pay to see too much.','When the price asks for more than your chance to win, let it go. Look at the two numbers on the bar before you call.']],tight:[['You let go of good hands.','If your chance is higher than the price, staying makes money, even if you lose some of them.']],passive:[['You let them off the hook.','With a strong hand on the last two cards, bet. The money comes from worse hands that pay.']],limp:[['You sneak in instead of walking in.','When nobody has raised yet: raise or fold. Raising can win right away.']]};
// Little pointers for the quiet moments
const TIPS=[
['Decide before you look at your chips. The cards don’t know how you’re doing tonight.'],
['You don’t have to win the most pots. You have to win the biggest ones.'],
['Watch the hands you’re not in. That’s when people tell you how they play.'],
['If you can’t name a worse hand that would call, you’re not betting for value.'],
['Same bet size with good hands and bluffs. Otherwise your chips tell on you.'],
['A set, a small pair that hits the table, is the best-hidden big hand there is.'],
['Being tired costs more than bad cards. The table will be here tomorrow.'],
['Rule of 4 and 2: helpful cards times 4 with two to come, times 2 with one to come.'],
['A flush draw on the flop gets there about 1 time in 3. Not half, even if it feels like it.'],
['The seat matters as much as the cards. The same hand can be a raise on the button and a fold up front.'],
['When a quiet player suddenly bets big, believe them.'],
['Losing with aces is normal. Against four people they lose almost half the time.'],
['Think in groups of hands, not in one. Ask what they could have, not what they have.'],
['Bluff the people who can fold. Never the ones who love to look.'],
['A good fold feels like nothing. That’s why so few people do it.'],
['Three people saw the table with you? One pair just got a lot smaller.'],
['Bet more when the table has straights and flushes around. Bet less when it doesn’t.'],
['Judge your choices, not your results. A good call can lose, and it’s still a good call.'],
['Ace-king is a great hand that still has nothing. It becomes a pair by the end about half the time.'],
['If they check twice, they’re probably not in love with their hand. A bet often wins it.'],
['Don’t chase what you already put in. It isn’t yours anymore, it belongs to the pot.'],
['The best bluffs have a plan B: a card that can still save you.'],
['Move up when you’re ready, and move down without shame. Good players do both.'],
['Half the pot is a good everyday bet. They need to win 1 time in 4 to pay it.']];
let ti=Math.floor(Math.random()*TIPS.length);const tip=()=>q_(TIPS[ti=(ti+1)%TIPS.length]);
return{title,shape,draws,pointer,advice,judge,LEAK,KIND,TIPS,tip,T,pc,F,q:q_,big,one,many}})();
