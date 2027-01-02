// The newspaper-size crossword: fifteen by fifteen, tricky clues, and nothing that gives an answer away. The playing itself is in cross.js.
const Big=(()=>{
const W={en:{name:'Gabbycross XL',sub:'The hard one. I’m not helping.',on:(n,p)=>`Puzzle ${n}, ${p}% filled in`,all:(a,b)=>`${a} of ${b} solved`,about:'Fifteen by fifteen, with clues that like to mislead you, like an older cousin. Take all day if you want. Everything saves as you go.',no:n=>'Puzzle '+n,solved:'solved',go:n=>'Keep going with number '+n,pick:n=>'Start number '+n,back:'Menu',again:['Solve it again?','You finished this one. Starting over keeps your old time.','Start over','Never mind'],next:'Pick another one',done:'The whole thing!',clean:'Not one letter of help',checks:n=>n===1?'Checked once':`Checked ${n} times`,zoom:'Zoom',best:(m,x)=>`Your best was ${m}:${String(x).padStart(2,'0')}`,
 end:['That one fights back. So do you, I remember.','Frame it. Hang it over my photo.','Seventy-something clues and you got every one. Who are you and where’s my sister?','I need a new way to annoy you. This one’s not working.','You just beat the hard one. Act natural. You can’t, but try.'],
 help:['How the big one works',['Clues are sneaky. “Runner in the snow” could be a sled','A question mark means wordplay. Don’t trust it','“___” is a blank to fill in','Words don’t turn green here. You find out when the whole grid is full','Stuck? Skip around. Every letter belongs to two words','Letter gives you one, and Check marks the wrong ones. Both get counted','The magnifying glass makes the squares bigger'],'Let’s go']}};
const w=()=>W[s.lang],L=()=>BIG[s.lang]||BIG.en,N=15;
// s.big: for each language, d: the finished ones (time, letters of help, checks), r: the ones in progress, l: the last one played. z: zoom
const S=()=>{if(!s.big)s.big={};return s.big},mem=()=>{const g=S(),m=g[s.lang]=g[s.lang]||{};m.d=m.d||{};m.r=m.r||{};return m};
const got=new Map();
// The grid and its words. This never goes into the save: only the letters do
function puzzle(n){const k=s.lang+n;if(got.has(k))return got.get(k);const[t,c]=L()[n],rows=[...Array(N)].map((_,i)=>t.slice(i*N,i*N+N)),q=c.split('|'),w=[],clue=new Map();let i=0;for(const d of[0,1])for(let a=0;a<N;a++)for(let b=0;b<N;b++){const at=(x,y)=>x<0||y<0||x>=N||y>=N?'#':rows[y][x],X=d?a:b,Y=d?b:a,pre=d?at(X,Y-1):at(X-1,Y);if(at(X,Y)==='#'||pre!=='#')continue;let z='';for(let j=0;;j++){const ch=d?at(X,Y+j):at(X+j,Y);if(ch==='#')break;z+=ch}w.push([d,Y*N+X,z]);clue.set(z,q[i++])}
 w.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const o={C:N,R:N,rows:rows.join('|'),w,clue,big:1};got.set(k,o);return o}
// What cross.js plays with: the saved letters, standing on the puzzle
function open(n){const m=mem(),p=puzzle(n);let r=m.r[n];if(!r)r=m.r[n]={n,l:s.lang,a:Array(N*N).fill(''),help:[],ms:0,on:0,ck:0};m.l=n;Object.setPrototypeOf(r,p);save();return r}
const pct=r=>{const p=puzzle(r.n),k=p.rows.replace(/[|#]/g,'').length;return Math.floor(r.a.filter(Boolean).length/k*100)};
const min=x=>Math.floor(x/60000)+':'+String(Math.floor(x/1000)%60).padStart(2,'0');
const ICON='<svg viewBox="0 0 150 150" aria-hidden="true"><rect width="150" height="150" rx="8" fill="#17120f"/>'+(()=>{const g='....#.....#....|....#.....#....|....#..........|...........#...|###...#...##...|......##.......|.....#...#.....|....#.....#....'.split('|'),all=[...g,...g.slice(0,7).reverse().map(x=>[...x].reverse().join(''))];return all.flatMap((r,y)=>[...r].map((c,x)=>c==='#'?'':`<rect x="${4+x*9.5}" y="${4+y*9.5}" width="8.700" height="8.700" fill="${y===7&&x>4&&x<10?'#f6b02c':'#fffaf0'}"/>`)).join('')})()+'</svg>';
// ---------- Choosing one
const dlg=$('bigd');
function home(){const t=w(),m=mem(),A=L(),last=m.r[m.l]?m.l:Object.keys(m.r).map(Number)[0],next=A.findIndex((_,i)=>!m.d[i]&&!m.r[i]),main=last??(next<0?undefined:next);
 dlg.innerHTML=`<h2 id="bigh">${t.name}</h2><p>${t.about}</p>${main===undefined?'':`<button type="button" class="mn" data-n="${main}">${last===undefined?t.pick(main+1):t.go(main+1)}</button>`}<div class="bigg">${A.map((_,i)=>{const d=m.d[i],r=m.r[i],k=r?pct(r):0;return`<button type="button" data-n="${i}" class="${d?'dn':r?'on':''}" style="--k:${k}%" aria-label="${t.no(i+1)}${d?', '+t.solved:''}"><b>${i+1}</b><small>${r?k+'%':d?min(d.ms):''}</small></button>`}).join('')}</div><p class="bigc">${t.all(Object.keys(m.d).length,A.length)}</p><button type="button" class="sc" data-x="1">${t.back}</button>`;
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0;document.activeElement?.blur?.()}
function again(n){const[a,b,c,d]=w().again,o=mem().d[n],x=Math.floor(o.ms/1000);dlg.innerHTML=`<h2 id="bigh">${a}</h2><p>${b} ${w().best(Math.floor(x/60),x%60)}.</p><button type="button" class="mn" data-go="${n}">${c}</button><button type="button" class="sc" data-h="1">${d}</button>`}
function rules(then){const[h,l,g]=w().help;dlg.innerHTML=`<h2 id="bigh">${h}</h2><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul><button type="button" class="mn" data-ok="1">${g}</button>`;rules.then=then;if(!dlg.open)dlg.showModal();dlg.scrollTop=0;document.activeElement?.blur?.()}
function start(n){dlg.close();const go=()=>Cross.big(n);if(!S().met){S().met=1;save();rules(go)}else go()}
dlg.onclick=e=>{const b=e.target.closest('button');if(!b)return;play.tap();const q=b.dataset;if(q.x)dlg.close();else if(q.h)home();else if(q.ok){const f=rules.then;rules.then=null;dlg.close();f?.()}else if(q.go!==undefined)start(+q.go);else if(q.n!==undefined)mem().d[q.n]&&!mem().r[q.n]?again(+q.n):start(+q.n)};
// Escaping the rules the first time still opens the puzzle
dlg.addEventListener('close',()=>{const f=rules.then;rules.then=null;f?.()});
// ---------- Finished
function done(g){const m=mem(),o=m.d[g.n],x={ms:g.ms,h:g.help.length,ck:g.ck||0};if(!o||x.ms<o.ms)m.d[g.n]=x;delete m.r[g.n];save();Garden.drop(o?1:3);homeCard()}
const line=()=>w().end[Math.floor(Math.random()*5)];
function homeCard(){const t=w(),m=mem(),c=$('g12'),r=m.r[m.l],k=Object.keys(m.d).length;c.querySelector('i').innerHTML=ICON;c.querySelector('b').textContent=t.name;c.querySelector('small').textContent=r&&r.on?t.on(m.l+1,pct(r)):k?t.all(k,L().length):t.sub}
$('g12').onclick=home;
const rules0=Hub.rules;Hub.rules=()=>!$('cross').hidden&&Cross.state().kind==='big'?{showModal:()=>rules()}:rules0();
return{home,open,puzzle,done,line,homeCard,w,S,mem,count:()=>L().length}})();
