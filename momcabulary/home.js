// The front page: a good morning, today's games in one card with one clear button, and the rest sorted by kind.
const Home=(()=>{
const W={en:{hi:['Good morning, Mom','Good afternoon, Mom','Good evening, Mom','Mom, why are you still up?'],play:x=>'Play '+x,ring:(a,b)=>`${a} of ${b} done today`,togo:n=>n===1?'1 to go':n+' to go',gold:'Golden seed',seed:'Finish all 8 for a golden seed',done:['All eight. Now sit down for a minute, Mom.','That’s everything! And the house is still standing.','All done. New ones tomorrow. I even remembered.'],words:'Words',table:'Cards, tiles & numbers',triv:'Trivia'},
es:{hi:['Buenos días, mamá','Buenas tardes, mamá','Buenas noches, mamá','Mamá, ¿por qué sigues despierta?'],play:x=>'Jugar '+x,ring:(a,b)=>`${a} de ${b} listos hoy`,togo:n=>n===1?'Falta 1':'Faltan '+n,gold:'Semilla dorada',seed:'Con los 8 ganas una semilla dorada',done:['Los ocho. El resto del día es tuyo.','¡Es todo! Ahora sí, a descansar los ojos.','Todo listo. Mañana te tengo nuevos.'],words:'Palabras',table:'Cartas, fichas y números',triv:'Trivia'}};
const DAY=['d1','d2','d_tangle','d_links','d_cross','d_mini','d_trivia','d_geo'],w=()=>W[s.lang];
const HOURS=()=>{const h=new Date().getHours();return h<4?3:h<12?0:h<19?1:2};
// A gold packet for the prize of the day
const GOLD='<svg viewBox="0 0 104 104" aria-hidden="true"><rect width="104" height="104" rx="22" fill="#f3b52e"/><path d="M0 26Q52 44 104 26V22A22 22 0 0 0 82 0H22A22 22 0 0 0 0 22Z" fill="#ffd96b"/><g transform="translate(52 64)"><g fill="#fff4cf">'+[0,60,120,180,240,300].map(a=>`<ellipse cy="-15" rx="8.500" ry="13" transform="rotate(${a})"/>`).join('')+'</g><circle r="9" fill="#d98a12"/></g></svg>';
$('hmgi').innerHTML=GOLD;$('hmg').onclick=()=>Garden.open();
// A rosette drawn in one thin line, turning very slowly behind the title
$('hmr').innerHTML='<svg viewBox="-200 -200 400 400" fill="none" stroke="currentColor" stroke-width="1.200">'+[[16,60,118],[24,104,166],[32,150,196]].map(([n,a,b])=>[...Array(n)].map((_,i)=>`<path d="M0-${a}C${(b*3.1/n).toFixed(1)}-${(a+b)/2} ${(b*2/n).toFixed(1)}-${b} 0-${b}C-${(b*2/n).toFixed(1)}-${b}-${(b*3.1/n).toFixed(1)}-${(a+b)/2} 0-${a}Z" transform="rotate(${i*360/n})"/>`).join('')+`<circle r="${a-6}"/>`).join('')+'</svg>';
let was=-1,seen=false,tl='';
function paint(){const t=w(),done=DAY.filter(i=>$(i).classList.contains('ok')).length,n=DAY.length,next=DAY.find(i=>!$(i).classList.contains('ok'));
 $('hmhi').textContent=t.hi[HOURS()];$('hmd').textContent=new Date().toLocaleDateString(s.lang==='es'?'es-MX':'en-US',{weekday:'long',month:'long',day:'numeric'});
 $('hmn').innerHTML=`<b>${done}</b><small>/${n}</small>`;$('hmo').setAttribute('aria-label',t.ring(done,n));$('hma').style.strokeDashoffset=(1-done/n)*100;$('hma').style.opacity=done?1:0;
 $('hmgb').textContent=done===n?t.gold:t.togo(n-done);$('hmgl').textContent=done===n?t.gold:t.seed;$('hmg').setAttribute('aria-label',t.seed);$('hmg').classList.toggle('ok',done===n);
 const go=$('hmp');go.hidden=!next;$('hmx').hidden=!!next;if(next){go.lastElementChild.textContent=t.play($(next).querySelector('b').textContent);go.onclick=()=>$(next).click()}else $('hmx').textContent=by(t.done[clock().day%t.done.length]);
 for(const i of DAY)$(i).classList.toggle('nx',i===next);
 $('hmw').textContent=t.words;$('hmt').textContent=t.table;
 Geo.globe();const look=Trivia.art();if(look.id!==tl){tl=look.id;$('hmta').innerHTML=look.html;$('g_trivia').style.setProperty('--tb',look.b)}
 $('g6s').innerHTML=[...new Set([...(s.th.got||[]).slice(-3),s.th.on])].filter(Boolean).slice(-4).map(i=>Themes.LIST.find(x=>x.id===i)).filter(Boolean).map(x=>`<i style="background:linear-gradient(135deg,${x.c.split(' ')[0]} 50%,${x.c.split(' ')[8]||'#fff'} 50%)"></i>`).join('');
 if(done>was&&was>=0)boing($('hmo'));was=done;
 if(!seen){seen=true;enter()}}
// The first time it opens, things settle into place one after another
function enter(){[...document.querySelectorAll('#hm>*,.hms>button')].filter(e=>e.offsetParent&&!['hmr','bunt'].includes(e.id)&&!e.classList.contains('hms')).forEach((e,i)=>anim(e,[{transform:'translateY(22px)',opacity:0},{transform:'none',opacity:1}],{duration:460,delay:40+i*38,fill:'backwards',easing:'cubic-bezier(.2,.8,.3,1)'}))}
return{paint}})();
// The screen stays put under the finger. Only a list that is really longer than the screen moves up and down, and only a row that is really wider moves sideways
(()=>{let box=null,row=null,x=0,y=0;const free=e=>e.closest?.('input,textarea,select');
const wider=e=>{for(;e&&e.nodeType===1;e=e.parentElement)if(e.scrollWidth>e.clientWidth+4&&/auto|scroll/.test(getComputedStyle(e).overflowX))return e;return null};
const longer=e=>{for(;e&&e.nodeType===1;e=e.parentElement)if(e.scrollHeight>e.clientHeight+6&&/auto|scroll/.test(getComputedStyle(e).overflowY))return e;return null};
document.addEventListener('touchstart',e=>{const t=e.touches[0];x=t.clientX;y=t.clientY;box=longer(e.target);row=wider(e.target)},{passive:true});
document.addEventListener('touchmove',e=>{if(!e.cancelable||free(e.target))return;const t=e.touches[0],dx=t.clientX-x,dy=t.clientY-y;
 if(row&&e.touches.length===1&&Math.abs(dx)>Math.abs(dy)){if(dx>0&&row.scrollLeft<=0||dx<0&&row.scrollLeft+row.clientWidth>=row.scrollWidth-1)e.preventDefault();return}
 if(e.touches.length>1||!box||Math.abs(dx)>Math.abs(dy)||dy>0&&box.scrollTop<=0||dy<0&&box.scrollTop+box.clientHeight>=box.scrollHeight-1)e.preventDefault()},{passive:false});
// with a mouse, the wheel moves a row sideways
document.addEventListener('wheel',e=>{const q=Math.abs(e.deltaY)>Math.abs(e.deltaX)&&wider(e.target);if(q&&q.scrollHeight<=q.clientHeight+6)q.scrollLeft+=e.deltaY},{passive:true});
document.addEventListener('gesturestart',e=>e.preventDefault());})();
