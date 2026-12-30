// The front page: a good morning, today's games in one card with one clear button, and the rest sorted by kind.
const Home=(()=>{
const W={en:{hi:['Morning, Diego','Afternoon, Diego','Evening, Diego','Late session, Diego'],play:x=>'Play '+x,ring:(a,b)=>`${a} of ${b} done today`,togo:n=>n===1?'1 to go':n+' to go',gold:'Gold crate',seed:'Finish all 8 for a gold crate',done:['All eight. Clean sweep.','Dailies cleared. GG.','All done. Servers reset at midnight.'],words:'Words',table:'Cards, tiles & numbers',triv:'Trivia'}};
const DAY=['d1','d2','d_tangle','d_links','d_cross','d_mini','d_trivia','d_geo'],w=()=>W[s.lang];
const HOURS=()=>{const h=new Date().getHours();return h<4?3:h<12?0:h<19?1:2};
// A gold packet for the prize of the day
const GOLD='<svg viewBox="0 0 104 104" aria-hidden="true"><rect width="104" height="104" rx="12" fill="#f5b81c"/><path d="M0 12Q0 0 12 0H92Q104 0 104 12V28H0Z" fill="#ffe48a"/><path d="M14 98L34 42M90 98L70 42" stroke="#a87408" stroke-width="7"/><rect x="26" y="36" width="52" height="48" rx="7" fill="#12161c"/><path d="M57 42L38 63H50L46 79 66 57H54Z" fill="#ffe066"/></svg>';
$('hmgi').innerHTML=GOLD;$('hmg').onclick=()=>Garden.open();
// A rosette drawn in one thin line, turning very slowly behind the title
$('hmr').innerHTML='<svg viewBox="-200 -200 400 400" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linejoin="round">'+[[12,84,100],[24,128,146],[36,178,196]].map(([n,a,b])=>{const p=(r,t)=>(Math.sin(t)*r).toFixed(1)+' '+(-Math.cos(t)*r).toFixed(1),q=2*Math.PI/n;return'<path d="M'+[...Array(n)].map((_,i)=>[p(a,i*q),p(b,(i+.14)*q),p(b,(i+.44)*q),p(a,(i+.58)*q)].join('L')).join('L')+'Z"/><circle r="'+(a-12)+'"/>'}).join('')+[...Array(12)].map((_,i)=>'<path d="M0-24V-72" transform="rotate('+i*30+')"/>').join('')+'<circle r="24"/></svg>';
let was=-1,seen=false,tl='';
function paint(){const t=w(),done=DAY.filter(i=>$(i).classList.contains('ok')).length,n=DAY.length,next=DAY.find(i=>!$(i).classList.contains('ok'));
 $('hmhi').textContent=t.hi[HOURS()];$('hmd').textContent=new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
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
