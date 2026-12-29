// Mamidoku: endless sudoku. Every puzzle is made on the phone, and can be solved by simple logic, with no guessing.
const Sudoku=(()=>{
const W={
en:{name:'Momdoku',card:n=>n?`Sudoku, ${n} solved`:'Sudoku, any size',ask:'What size today?',size:{mini:'Tiny',small:'Small',easy:'Easy',medium:'Medium',hard:'Hard'},by:'by',go:'Keep going',won:'Sudoku complete!',total:n=>`${n} solved so far`,again:'Another one',other:'Pick a size',start:n=>`Every row, column and box needs the numbers 1 to ${n}`,pick:'Tap an empty square first',undo:'Undo',notes:'Notes',hint:'Hint',erase:'Erase',left:n=>n===1?'1 square to go':n+' squares to go',
 bad:['Nope, not that one.','Close. Well, not really.','The other numbers disagree.','That one’s already taken.'],fix:'This number isn’t right. Try another one here.',
 last:'Only one square is empty here. Which number is missing?',only:v=>`The ${v} has just one place left in here. Can you see it?`,naked:'Only one number fits this square. Check its row, column and box.',fill:'There you go.',
 cheer:['Numbers too? Show-off.','Every number in its place. Unlike my room, I know.','I would have used a calculator.','Okay, accountant.','That puzzle never had a chance.','Did you even blink?','Neat and tidy, just how you like it.','Someone call the math teacher.','I’m still stuck on the last one.'],ten:n=>`${n} sudokus? The numbers are scared of you.`,color:x=>'New colors: '+x,row:'Row',col:'column',empty:'empty'},
es:{name:'Mamidoku',card:n=>n?`Sudoku, ${n} ${n===1?'resuelto':'resueltos'}`:'Sudoku a tu gusto',ask:'¿De qué tamaño hoy?',size:{mini:'Mini',small:'Chico',easy:'Fácil',medium:'Medio',hard:'Difícil'},by:'por',go:'Sin terminar',won:'¡Sudoku completo!',total:n=>`Ya llevas ${n}`,again:'Otro más',other:'Elegir tamaño',start:n=>`Cada fila, columna y cuadro lleva los números del 1 al ${n}`,pick:'Primero toca un cuadrito vacío',undo:'Deshacer',notes:'Notas',hint:'Pista',erase:'Borrar',left:n=>n===1?'Falta 1 cuadrito':`Faltan ${n} cuadritos`,
 bad:['No, ese no.','Casi. Bueno, la verdad no.','Los otros números no están de acuerdo.','Ese ya está ocupado.'],fix:'Este número no va aquí. Prueba otro.',
 last:'Aquí solo queda un cuadrito vacío. ¿Qué número falta?',only:v=>`Al ${v} solo le queda un lugar aquí. ¿Lo ves?`,naked:'Solo un número cabe en este cuadrito. Revisa su fila, su columna y su cuadro.',fill:'Ahí está.',
 cheer:['¿También números? Presumida.','Cada número en su lugar. No como mi cuarto, ya sé.','Yo habría usado calculadora.','A ver, contadora.','Ese sudoku no tuvo oportunidad.','¿Ni parpadeaste?','Todo en orden, como te gusta.','Que alguien le avise al maestro de mate.','Yo sigo atorado en el anterior.'],ten:n=>`¿${n} sudokus? Los números te tienen miedo.`,color:x=>'Colores nuevos: '+x,row:'Fila',col:'columna',empty:'vacío'}};
// New colours every 10 sudokus: name, strong colour, tint by day, tint by night
const LOOKS=[[{en:'Raspberry',es:'Frambuesa'},'#b5175e','#fbe3ed','#4a1730'],[{en:'Ocean',es:'Mar'},'#1d5fa8','#dcebfb','#16324f'],[{en:'Papaya',es:'Papaya'},'#c2410c','#ffe4d3','#4d2010'],[{en:'Jade',es:'Jade'},'#0b7a6f','#d8f1ed','#0f3b37'],[{en:'Lavender',es:'Lavanda'},'#6b3fa0','#ebe0f8','#331f4c'],[{en:'Sunflower',es:'Girasol'},'#946000','#fff0c2','#4a3508'],[{en:'Lime',es:'Limón'},'#4a7a12','#e6f3cf','#283d10'],[{en:'Chocolate',es:'Chocolate'},'#7a4a2b','#f1e4da','#3b281b']];
const w=()=>W[s.lang],lookOf=n=>LOOKS[Math.floor((n-1)/10)%LOOKS.length];

// ---------- Making and solving
const SHAPE={4:[2,2],6:[2,3],9:[3,3]},memo={};
function units(N){if(memo[N])return memo[N];const[h,k]=SHAPE[N],U=[];
 for(let r=0;r<N;r+=h)for(let c=0;c<N;c+=k){const u=[];for(let i=0;i<h;i++)for(let j=0;j<k;j++)u.push((r+i)*N+c+j);U.push(u)}
 for(let r=0;r<N;r++)U.push([...Array(N)].map((_,c)=>r*N+c));for(let c=0;c<N;c++)U.push([...Array(N)].map((_,r)=>r*N+c));
 const near=[...Array(N*N)].map((_,i)=>[...new Set(U.filter(u=>u.includes(i)).flat())].filter(x=>x!==i));return memo[N]={U,near}}
const fits=(b,N,i,v)=>!b[i]&&units(N).near[i].every(p=>b[p]!==v);
// The next step that plain logic gives. easy: only the kinds of step that a beginner sees at once.
function step(b,N,easy){const{U}=units(N);
 for(const u of U){const e=u.filter(i=>!b[i]);if(e.length===1){const v=[...Array(N)].map((_,x)=>x+1).find(x=>!u.some(i=>b[i]===x));if(fits(b,N,e[0],v))return{i:e[0],v,u,kind:'last'}}}
 for(let q=0;q<(easy?N:U.length);q++){const u=U[q];for(let v=1;v<=N;v++){if(u.some(i=>b[i]===v))continue;const c=u.filter(i=>fits(b,N,i,v));if(c.length===1)return{i:c[0],v,u,kind:'only'}}}
 if(!easy)for(let i=0;i<b.length;i++)if(!b[i]){const c=[];for(let v=1;v<=N;v++)if(fits(b,N,i,v))c.push(v);if(c.length===1)return{i,v:c[0],u:[i],kind:'naked'}}
 return null}
function solves(b,N,easy){b=b.slice();let e=b.filter(x=>!x).length;while(e){const m=step(b,N,easy);if(!m)return false;b[m.i]=m.v;e--}return true}
// The sizes: squares on a side, how many numbers are given (from, to), and whether only beginner steps are needed.
// Even the hardest gives 33 numbers and never needs guessing. In each size, puzzles go from the first figure to the second over ten, then again.
const SIZES={mini:[4,8,6,true],small:[6,19,15,true],easy:[9,46,42,true],medium:[9,40,37,false],hard:[9,36,33,false]};
function plan(id,n){const[N,from,to,easy]=SIZES[id];return{N,given:Math.round(from-(n-1)%10*(from-to)/9),easy}}
function make(id,n){let seed=((Object.keys(SIZES).indexOf(id)+1)*7919003+n)*2654435761>>>0;const rnd=()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const{N,given,easy}=plan(id,n),[h,k]=SHAPE[N],seq=x=>[...Array(x).keys()];let best=null;
 for(let t=0;t<6;t++){
  const rows=mix(seq(N/h)).flatMap(a=>mix(seq(h)).map(b=>a*h+b)),cols=mix(seq(N/k)).flatMap(a=>mix(seq(k)).map(b=>a*k+b)),d=mix(seq(N));
  const full=rows.flatMap(r=>cols.map(c=>d[(k*(r%h)+Math.floor(r/h)+c)%N]+1)),b=full.slice();let left=N*N;
  for(const i of mix(seq(N*N))){if(left<=given)break;const o=N*N-1-i,pair=o!==i&&left-2>=given?[i,o]:[i];if(!b[i])continue;const was=pair.map(x=>b[x]);pair.forEach(x=>b[x]=0);if(solves(b,N,easy))left=b.filter(x=>x).length;else pair.forEach((x,q)=>b[x]=was[q])}
  if(!best||left<best.left)best={N,full,puzzle:b,left};if(left<=given)break}
 return best}

// ---------- Playing
let P=null,at=-1,noting=false,past=[],told=null,turnNo=0;
// Each size keeps its own unfinished puzzle. done: all solved so far. n: solved in each size.
if(!s.sudo.open)s.sudo={done:s.sudo.done||0,n:{},open:{},id:null};
const cur=()=>s.sudo.open[s.sudo.id],cells=()=>[...$('sq').children],val=i=>P.puzzle[i]||cur().v[i],right=i=>val(i)===P.full[i];
const say=m=>{$('stip').textContent=m};
function open(id){const n=(s.sudo.n[id]||0)+1;s.sudo.id=id;if(!cur())s.sudo.open[id]={v:{},notes:{}};
 P=make(id,n);at=-1;noting=false;past=[];told=null;turnNo++;save();show('sudoku');key=0;
 const L=lookOf(s.sudo.done+1),E=$('sudoku').style,[h,k]=SHAPE[P.N];E.setProperty('--n',P.N);E.setProperty('--a',L[1]);E.setProperty('--tint',`light-dark(${L[2]},${L[3]})`);
 $('name').textContent=w().name+', '+w().size[id].toLowerCase();
 $('sq').innerHTML=P.puzzle.map((_,i)=>{const r=Math.floor(i/P.N),c=i%P.N;return`<button type="button" data-i="${i}" class="${(c+1)%k===0&&c<P.N-1?'R ':''}${(r+1)%h===0&&r<P.N-1?'B':''}"></button>`}).join('');
 $('pad').className=P.N===6?'six':'';$('pad').innerHTML=[...Array(P.N)].map((_,i)=>`<button type="button" data-v="${i+1}">${i+1}</button>`).join('')+`<button type="button" data-v="0" aria-label="${w().erase}"><svg width="32" height="24" viewBox="0 0 32 24" aria-hidden="true"><path d="M10 2h18a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H10L2 12z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M15 8l8 8M23 8l-8 8" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></button>`;
 for(const x of['undo','notes','hint'])$('s'+x).lastChild.textContent=w()[x];
 say(w().start(P.N));paint();play.page();cells().forEach((e,i)=>anim(e,[{transform:'scale(0)'},{transform:'scale(1)'}],{duration:260,delay:(Math.floor(i/P.N)+i%P.N)*24,fill:'backwards'}));if(!s.met3)$('rules3').showModal()}
function paint(){const N=P.N,v=at>=0?val(at):0,near=at>=0?units(N).near[at]:[];
 cells().forEach((e,i)=>{const x=val(i),g=!!P.puzzle[i],note=cur().notes[i]||[];
  e.classList.toggle('given',g);e.classList.toggle('sel',i===at);e.classList.toggle('peer',near.includes(i));e.classList.toggle('same',!!v&&x===v&&i!==at);e.classList.toggle('bad',!!x&&!right(i));e.classList.toggle('aim',!!told&&told.show.includes(i));
  if(x)e.textContent=x;else if(note.length)e.innerHTML='<span>'+[...Array(N)].map((_,q)=>`<u>${note.includes(q+1)?q+1:''}</u>`).join('')+'</span>';else e.textContent='';
  e.setAttribute('aria-label',`${w().row} ${Math.floor(i/N)+1}, ${w().col} ${i%N+1}, ${x||w().empty}`)});
 for(const b of $('pad').children){const n=+b.dataset.v;b.disabled=n>0&&P.full.every((f,i)=>f!==n||right(i))}
 $('snotes').setAttribute('aria-pressed',noting);$('sundo').disabled=!past.length}
const keep=()=>past.push(JSON.stringify([cur().v,cur().notes]));
function forget(){told=null}
function put(n){if(!P||turnNo<0)return;const c=cur(),t=w();if(at<0){play.wrong();say(t.pick);return}
 if(right(at)){shiver(cells()[at]);play.back();return}
 if(!n){if(!c.v[at]&&!c.notes[at])return;keep();delete c.v[at];delete c.notes[at];play.back();save();paint();return}
 if(noting){if(c.v[at])return;keep();const a=c.notes[at]||[];c.notes[at]=a.includes(n)?a.filter(x=>x!==n):[...a,n];if(!c.notes[at].length)delete c.notes[at];play.tap();save();paint();return}
 if(c.v[at]===n)return;keep();c.v[at]=n;delete c.notes[at];
 if(!right(at)){save();paint();play.wrong();shiver(cells()[at]);say(by(t.bad[past.length%t.bad.length]));return}
 good(n)}
function good(n){const c=cur(),t=w(),i=at,{U,near}=units(P.N);for(const p of near[i])if(c.notes[p]){c.notes[p]=c.notes[p].filter(x=>x!==n);if(!c.notes[p].length)delete c.notes[p]}
 forget();const left=P.full.filter((_,x)=>!right(x)).length;save();paint();boing(cells()[i]);
 if(!left){finish();return}
 say(t.left(left));const whole=U.filter(u=>u.includes(i)&&u.every(right));
 if(!whole.length){play.pop(n-1);return}
 // a finished row, column or box ripples out from the last number
 play.word(whole.length);const N=P.N,far=x=>Math.abs(Math.floor(x/N)-Math.floor(i/N))+Math.abs(x%N-i%N);
 for(const x of new Set(whole.flat()))anim(cells()[x],[{transform:'none',background:'#ffd36b',color:'#2a1522'},{transform:'scale(1.16)',background:'#ffd36b',color:'#2a1522'},{transform:'none'}],{duration:520,delay:far(x)*55})}
function finish(){const id=s.sudo.id,n=++s.sudo.done,r=++turnNo,t=w(),N=P.N;s.sudo.n[id]=(s.sudo.n[id]||0)+1;delete s.sudo.open[id];save();Garden.drop();at=-1;say('');
 cells().forEach((e,i)=>{e.className=e.className.replace(/\b(sel|peer|same|aim)\b/g,'');anim(e,[{transform:'none'},{transform:'scale(1.25) rotate(8deg)',background:'var(--a)',color:'#fff'},{transform:'none'}],{duration:560,delay:150+(Math.floor(i/N)+i%N)*50})});
 for(const x of $('pad').children)x.disabled=true;
 if(sky()){cannons(n%10?70:110,.3);if(n%10===0){const W=innerWidth,H=innerHeight;bloom(W*.27,H*.24,30,.8);bloom(W*.74,H*.2,30,1.25);bloom(W*.5,H*.34,36,1.7)}}
 setTimeout(n%10?play.win:play.big,250);
 setTimeout(()=>{if(r!==turnNo||$('sudoku').hidden)return;doneBack=()=>{menu();choose()};face(true);$('dt').textContent=t.won;$('dp').textContent=by(n%10?t.cheer[(n-1)%t.cheer.length]:t.ten(n));
  $('ds').hidden=false;$('ds').textContent=n%10?t.total(n):t.color(lookOf(n+1)[0][s.lang]);$('more').hidden=false;$('more').textContent=t.again;$('more').onclick=()=>{$('done').close('x');open(id)};$('tolist').textContent=t.other;$('done').showModal();if(bits.length)top_($('sky'))},n%10?1700:2500)}
// Hint: first it says where to look. A second tap writes the number in.
function hint(){if(!cur())return;const t=w(),wrong=P.full.findIndex((_,i)=>cur().v[i]&&!right(i));noting=false;
 if(wrong>=0){at=wrong;forget();paint();play.hint();shiver(cells()[wrong]);say(t.fix);return}
 if(told&&!right(told.i)){at=told.i;const v=told.v;keep();cur().v[at]=v;delete cur().notes[at];good(v);if(cur())say(t.fill);return}
 const b=P.full.map((_,i)=>val(i)),m=step(b,P.N,false);if(!m)return;at=-1;told={...m,show:m.u};paint();play.hint();m.u.forEach((i,k)=>boing(cells()[i],k*35));say(m.kind==='only'?t.only(m.v):t[m.kind])}
function undo(){if(!past.length||!cur())return;const[v,n]=JSON.parse(past.pop());cur().v=v;cur().notes=n;forget();play.back();save();paint();say(w().left(P.full.filter((_,x)=>!right(x)).length))}
// The first question: how big a sudoku she feels like.
const grid=(N,h,k)=>{const q=48/N;let d='',D='';for(let i=1;i<N;i++){const x=2+i*q;if(i%k)d+=`M${x} 3V49`;else D+=`M${x} 3V49`;if(i%h)d+=`M3 ${x}H49`;else D+=`M3 ${x}H49`}return`<svg viewBox="0 0 52 52" aria-hidden="true"><rect x="2" y="2" width="48" height="48" rx="8" fill="#fff" stroke="#1d5fa8" stroke-width="4"/><path d="${d}" stroke="#9fc0e4" stroke-width="1.500"/><path d="${D}" stroke="#1d5fa8" stroke-width="2.500"/></svg>`};
function choose(){const t=w();$('sh').textContent=t.ask;$('sback').textContent=S[s.lang].menu;
 $('slist').innerHTML=Object.entries(SIZES).map(([id,[N]])=>`<button type="button" data-s="${id}">${grid(N,...SHAPE[N])}<span><b>${t.size[id]}</b><small>${N} ${t.by} ${N}</small></span>${s.sudo.open[id]&&Object.keys(s.sudo.open[id].v).length?`<em>${t.go}</em>`:'<i></i>'}</button>`).join('');$('sizes').showModal()}
$('slist').onclick=e=>{const b=e.target.closest('button');if(b){$('sizes').close();open(b.dataset.s)}};$('sback').onclick=()=>$('sizes').close();
$('sq').onclick=e=>{const b=e.target.closest('button');if(!b||!cur())return;const i=+b.dataset.i;if(told&&!told.show.includes(i))forget();at=at===i?-1:i;play.tap();paint();if(!told)say(w().left(P.full.filter((_,x)=>!right(x)).length))};
$('pad').onclick=e=>{const b=e.target.closest('button');if(b&&cur())put(+b.dataset.v)};
$('sundo').onclick=undo;$('snotes').onclick=()=>{noting=!noting;play.tap();paint()};$('shint').onclick=hint;
$('play3').onclick=()=>$('rules3').close();$('rules3').onclose=()=>{s.met3=true;save();document.activeElement?.blur?.()};
addEventListener('keydown',e=>{if($('sudoku').hidden||!cur()||e.ctrlKey||e.metaKey||e.altKey||document.querySelector('dialog[open]'))return;const N=P.N,go={ArrowUp:-N,ArrowDown:N,ArrowLeft:-1,ArrowRight:1}[e.key];
 if(go){e.preventDefault();const x=(at<0?0:at)+go;if(x>=0&&x<N*N)at=x;paint()}else if(+e.key>0&&+e.key<=N)put(+e.key);else if(e.key==='Backspace'||e.key==='Delete')put(0)});
return{open,choose,make,plan,solves,step,SIZES,card:()=>[w().name,w().card(s.sudo.done)],state:()=>({P,at,told})}})();
