// Out of hints? Diego gives one more, for a price. He keeps count of what he is owed.
// Owe.ask(give,tip): give() runs if she takes the deal. tip, if there is one, says how to earn a hint for free.
const Owe=(()=>{
const W={en:{title:'Really stuck?',yes:'Deal, help me',no:'I’ll keep trying',stamp:'Deal',owed:n=>`You owe me · No. ${n}`,
  lines:['Fine. But now you owe me dinner. Dress nice.',
   'This one costs a kiss. Not a quick one.',
   'One hint for one thing you’ve never told me. I’ll wait.',
   'Okay, but you owe me a phone call. The kind where nobody wants to hang up first.',
   'I take kisses, snacks and compliments. Mostly kisses.',
   'Sure. I’ll say you did it alone. That costs one back rub.',
   'Deal, if I get to be the big spoon tonight. No, wait. The little spoon.',
   'You owe me one nap together. We both know nobody will sleep.',
   'You owe me a bite of whatever you order next. A big one.',
   'The next time I say something dumb, you already forgave me.',
   'The price is one kiss on the neck. You pick the side.',
   'My silence costs one dessert, and I don’t mean cake.',
   'I’ll help you, but I pick the movie. And you can’t fall asleep.',
   'You get a hint. I get my hoodie back. For one day.',
   'You’re cute, so I’ll give you a discount. You still owe me.',
   'I’m in love, not broke. I’m writing this down.',
   'This will cost you the last fries. Yes, the ones you said you didn’t want.',
   'Fine, but the next time we argue, I win. One time. I’ve never tried it.',
   'I’ll take one “you were right, Diego.” Out loud. I’m recording.',
   'You owe me one selfie. Right now is fine.'],
  big:[n=>`That’s number ${n}. At this rate you’re stuck with me.`,n=>`Number ${n}. I also accept payment in cuddles.`]}};
const w=()=>W[s.lang],d=$('iou');let give=null,busy=false;
// Lines come in a mixed order, and none comes back until all of them have been used
function next(){const o=s.owe=s.owe||{n:0,bag:[]},t=w(),n=o.n+1;if(n%10===0)return t.big[(n/10-1)%t.big.length](n);if(!o.bag.length||o.bag.some(i=>!(i<t.lines.length))){const last=o.last;o.bag=mixed(t.lines.map((_,i)=>i).filter(i=>i!==last),Math.random)}return t.lines[o.bag[0]]}
function ask(f,tip=''){if(d.open)return;give=f;busy=false;const t=w();$('iouh').textContent=t.title;$('ioul').textContent=by(next());$('ioun').textContent=t.owed(s.owe.n+1);$('iout').textContent=tip;$('iout').hidden=!tip;$('iouy').textContent=t.yes;$('ioux').textContent=t.no;$('ious').textContent=t.stamp;$('ious').hidden=true;
 d.showModal();document.activeElement?.blur?.();play.gift();if(!calm.matches)anim($('ioup'),[{transform:'translateY(26px) rotate(5deg)',opacity:0},{transform:'translateY(-4px) rotate(-3deg)',opacity:1,offset:.7},{transform:'rotate(-1.500deg)'}],{duration:380})}
$('iouy').onclick=()=>{if(busy)return;busy=true;const o=s.owe,f=give;o.n++;if(o.n%10)o.last=o.bag.shift();save();play.land(1);$('ious').hidden=false;if(!calm.matches)anim($('ious'),[{transform:'rotate(-14deg) scale(2.200)',opacity:0},{transform:'rotate(-14deg) scale(.92)',opacity:1,offset:.7},{transform:'rotate(-14deg)'}],{duration:260});
 setTimeout(()=>{d.close();give=null;f&&f()},680)};
$('ioux').onclick=()=>{if(!busy){d.close();play.back()}};
d.addEventListener('cancel',e=>{if(busy)e.preventDefault()});
return{ask,W}})();
