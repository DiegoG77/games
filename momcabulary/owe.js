// Out of hints? Diego gives one more, for a price. He keeps count of what he is owed.
// Owe.ask(give,tip): give() runs if she takes the deal. tip, if there is one, says how to earn a hint for free.
const Owe=(()=>{
const W={en:{title:'Really stuck?',yes:'Deal, help me',no:'I’ll keep trying',stamp:'Deal',owed:n=>`You owe me · No. ${n}`,
  lines:['Fine. But now you owe me dinner. The one you make when I’ve been good.',
   'This one costs a hug. No fixing my hair during it.',
   'One hint for one story about when you were my age. Include the parts you usually skip.',
   'Okay, but the next time you call and I don’t pick up, you can’t be mad.',
   'I take cookies, hugs and clean laundry. Mostly laundry.',
   'Sure. You did it alone. Just like I cleaned my room.',
   'Deal, if I’m officially the favorite child now. I want it in writing.',
   'You owe me one morning of sleeping in. No vacuuming outside my door.',
   'You owe me one secret recipe. With actual amounts, not “until it looks right.”',
   'The next time I break something, we blame the wind.',
   'The price is one kiss on the cheek. Not in front of my friends.',
   'My silence costs one dessert. Before dinner.',
   'I’ll help you, but I pick what’s for dinner. All week.',
   'You get a hint. I get to skip one “we need to talk.”',
   'You raised me for free, so I’ll give you a discount. You still owe me.',
   'You taught me to share. You also taught me to keep receipts.',
   'This will cost you the leftovers you were hiding from me.',
   'Fine, but this cancels one time I forgot to do the dishes.',
   'I’ll take one “you were right” from you. Out loud.',
   'You owe me one selfie where your whole face fits.'],
  big:[n=>`That’s number ${n}. I think I own the house now.`,n=>`Number ${n}. I’m putting this on the fridge.`]},
es:{title:'¿De verdad no sale?',yes:'Trato hecho',no:'Sigo intentando',stamp:'Va',owed:n=>`Me debes · N.º ${n}`,
  lines:['Está bien. Pero ahora me debes una cena. De las tuyas, no de restaurante.',
   'Esta te cuesta un abrazo. De los largos.',
   'Una pista por una historia de cuando eras joven. Con las partes que siempre te saltas.',
   'Bueno, pero me debes una llamada. No una perdida. Una de verdad.',
   'Acepto galletas, abrazos y efectivo. Más que nada galletas.',
   'Claro. Les diré a todos que lo hiciste sola. Esa parte cuesta más.',
   'Trato hecho, si ahora soy el favorito oficial. Lo quiero por escrito.',
   'Me debes una siesta en tu sofá. Y que nadie me despierte.',
   'Me debes una receta secreta. La de verdad, no la que le das a la gente.',
   'La próxima vez que rompa algo, tú no viste nada.',
   'El precio es un beso en el cachete. Sí, ya sé que me quejo.',
   'Mi silencio cuesta un postre.',
   'Te ayudo, pero cuando vaya de visita yo elijo la comida.',
   'Tú recibes una pista. Yo cuento esto en la próxima fiesta familiar.',
   'Me diste de comer gratis tantos años que te hago un descuento. Pero me debes.',
   'Soy buena gente, pero también lo estoy anotando.',
   'Esto te va a costar el último pedazo de pastel. Tú sabes cuál.',
   'Bueno, pero la próxima vez que me regañen, tú estás de mi lado.',
   'Me conformo con un suéter. De cualquier color menos café.',
   'Me debes una foto tuya sonriendo. Nueva, no de 1985.'],
  big:[n=>`Ya van ${n}. Voy a necesitar un cuaderno más grande.`,n=>`La número ${n}. Mi abogado te manda saludos.`]}};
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
