// Out of hints? One more, for a price. It keeps count of the penalties.
// Owe.ask(give,tip): give() runs if she takes the deal. tip, if there is one, says how to earn a hint for free.
const Owe=(()=>{
const W={en:{title:'Really stuck?',yes:'Deal, help me',no:'I’ll keep trying',stamp:'Deal',owed:n=>`Penalty · No. ${n}`,
  lines:['Fine. That’s 10 push-ups. The honor system is watching.',
   'One hint. Go hydrate.',
   'You get a hint. The leaderboard gets an asterisk.',
   'Deal. Call your mom today.',
   'Costs one chore. You already know which one.',
   'Sure. The replay will say you did it alone.',
   'Deal. Tonight’s excuse: lag.',
   'Hint granted. Fix your posture.',
   'One hint, one closed browser tab. Fair trade.',
   'It’s not a cheat code if you wrote the code.',
   'The price is a 30-second plank.',
   'Pay-to-win, huh? Okay.',
   'You get the hint. The backlog gets one more ticket.',
   'Take it. Speedrun is ruined anyway.',
   'Creator discount applied. Still costs 5 squats.',
   'Logged. Added to the patch notes.',
   'This costs the last slice of pizza.',
   'Fine. Next bug you find is a feature.',
   'One hint. No refunds.',
   'Assist: the game. Goal: you.'],
  big:[n=>`Penalty number ${n}. Balance patch incoming.`,n=>`Number ${n}. The ref is reaching for a card.`]}};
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
