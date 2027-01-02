// Out of hints? Diego gives one more, for a price. He keeps count of what he is owed.
// Owe.ask(give,tip): give() runs if she takes the deal. tip, if there is one, says how to earn a hint for free.
const Owe=(()=>{
const W={en:{title:'Really stuck?',yes:'Deal, help me',no:'I’ll keep trying',stamp:'Deal',owed:n=>`You owe me · No. ${n}`,
  lines:['Fine. But now you owe me dinner. And I’m ordering dessert.',
   'This one costs you the front seat for a month.',
   'One hint for one story you never told Mom. I’m listening.',
   'Okay, but next time I call, you pick up. No “sorry, just saw this.”',
   'I take snacks, rides and cash. Mostly snacks. Yours, specifically.',
   'Sure. I’ll say you did it alone. I’ve covered for worse.',
   'Deal, if you say out loud that I’m the favorite. I’m recording.',
   'You owe me control of the music on the next road trip. No complaining.',
   'You owe me one secret. I already have a few, so make it good.',
   'The next time something breaks, it was you. Agreed?',
   'The price is one compliment. A real one. Take your time, I know it hurts.',
   'My silence costs half of whatever you’re eating.',
   'I’ll help you, but I pick the movie. And you don’t get to sigh.',
   'You get a hint. I get to tell the story. You know which story.',
   'Family discount: zero percent. You still owe me.',
   'I’m a nice brother, but I’m also taking a screenshot.',
   'This will cost you the last slice. Of anything. For a year.',
   'Fine, but the next time Mom asks, I was with you.',
   'I’ll take back whatever you borrowed from me. All of it. I have a list.',
   'You owe me one baby photo. I’ll be choosing it. I’ll be posting it.'],
  big:[n=>`That’s number ${n}. I’m starting a spreadsheet.`,n=>`Number ${n}. I’m adding you to my taxes.`]}};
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
