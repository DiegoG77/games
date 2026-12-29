// Abubridge: the bridge table. The rules and the thinking are in bridge.js, the characters in cast.js.
const Abubridge=(()=>{
const B=Bridge,wait=ms=>new Promise(r=>setTimeout(r,ms));
const W={
en:{name:'Abubridge',learn:'Learn to play',learns:(a,b)=>`Lesson ${a} of ${b}, with Dieguito`,learnd:'All 9 lessons done. See them again',first:'First games',firsts:'No bidding yet. I help with every card',tips:on=>'Tips: '+(on?'on':'off'),ff:'Real games, with bidding',goal:(n,x)=>`Goal: ${n} tricks, ${x}`,istr:x=>x===4?'no trump':pip(x)+' is trump',
 start1:(p,n,x,k)=>`Together we have <b>${p} points</b>${x<4?` and <b>${n}${pip(x)}</b>, so ${pip(x)} is trump`:', and no trump today'}.<br><b>Goal: win ${k} tricks.</b>`,got:(a,b)=>`You won ${a} tricks. The goal was ${b}.`,wins:(c,us)=>us?`${c} wins. That one’s ours!`:`${c} wins. They take it.`,said:(n,c,m)=>`${n} said ${c}. ${m}`,
 count:(p,x)=>`You have <b>${p} points</b>. ${x}`,sayit:(c,m)=>`Say <b>${c}</b>. ${m}`,saypass:'Not enough this time. Say <b>Pass</b>.',saypass2:'Nothing more to add. Say <b>Pass</b>.',
 why:{draw:'Play trumps first, so they can’t steal your tricks.',top:'Nobody can beat this one. Take the trick!',low:'Play a low one. The big card is in the other hand.',long:'Start with your longest suit.',safe:'A safe card to start with.',win:'This one is enough to win. Keep the bigger ones.',high:'Play high and try to win it.',ours:'We’re already winning this one. Play your lowest.',lose:'You can’t win this one. Play your lowest.',ruff:'You have none of that suit. Steal it with a trump!',toss:'You have none of that suit. Throw away a small one.',only:'This is the only card you can play.'},card:n=>n?`Bridge, ${n} ${n===1?'match':'matches'} won`:'Learn to play bridge',ask:'How tough today?',lv:['Easy','Medium','Hard'],lvs:['They make plenty of mistakes','A fair fight','They rarely slip up'],go:'Keep going',goon:(n,l)=>`Deal ${n} of 4, ${l}`,
 you:'You',deal:n=>`Deal ${n} of 4`,us:'Us',them:'Them',vulus:'We are vulnerable',vulthem:'They are vulnerable',vulall:'Everyone is vulnerable',vulno:'Nobody is vulnerable',pass:'Pass',dbl:'Double',rdbl:'Redouble',bid:'Bid',back:'Back',hint:'Hint',lastT:'Last trick',auction:'Bidding',claim:'The rest are mine',
 yourbid:'Your turn to bid',tapbid:'Tap any bid to see what it means',turnbid:n=>`${n} is thinking`,lead:'You lead. Tap a card, then tap it again',play:'Your turn',playd:n=>`Play a card from ${n}’s hand`,yourhand:'Play a card from your hand',by:'by',tricks:(a,b)=>`Us ${a}, them ${b}`,needs:n=>`${n} tricks needed`,again:'Tap it again to play it',follow:s=>`You have to follow with ${s}`,try:'Try this one',iwould:'I would say',
 made:(c,x)=>`You made ${c}${x?` with ${x} extra`:''}!`,went:(c,n)=>`${c} went down ${n}`,theymade:(w,c)=>`${w} made ${c}`,theydown:(w,c,n)=>`${w} went down ${n} in ${c}`,passed:'Everyone passed',nopts:'No points this time',plus:(n,us)=>`${n} points for ${us?'us':'them'}`,next:'Next deal',seeall:'See all the cards',hide:'Hide the cards',matchwon:'You won the match!',matchlost:'They won this one',matchtie:'It’s a tie!',newm:'Play again',other:'Change difficulty',menu:'Menu',final:(a,b)=>`Us ${a}, them ${b}`,
 suits:['clubs','diamonds','hearts','spades','no trump'],pts:(a,b)=>b>30?a>0?`${a}+ points`:'':a<1?`up to ${b} points`:a===b?`${a} points`:`${a} to ${b} points`,cards:'+',aces:a=>a.length>1?'0 or 4 aces':a[0]===1?'1 ace':a[0]+' aces',
 win:['You beat a fox and an owl. What’s next, a shark?','Remind me never to play you for money.','They’re going to need therapy.','I’d ask for lessons but you’d beat me too.'],lose:['The fox cheats. I have no proof, but still.','Double or nothing?','It’s the cards. It’s always the cards.'],tie:['A tie? Nobody saw that coming.'],
 tag:{nt:'An even hand, no very long suit',open:'A good hand that likes this suit',strong:'Very strong hand. Partner must answer',weak:'Weak hand with a long suit',pre:'Weak hand with a very long suit',pass:'Nothing to say',pen:'Double: “you won’t make that”',takeout:'Double: “tell me your best suit”',overcall:'A good suit of their own',ntover:'An even hand, and strong in their suit',weakjump:'Weak hand with a long suit',stay:'Stayman: “do you have four hearts or spades?”',stayyes:'Yes, four of these',stayno:'No four hearts or spades',xfer:'Transfer: “please bid the next suit up”',xdone:'Accepting the transfer',xsuper:'Accepting with a great fit',bw:'Blackwood: “how many aces?”',bwr:'Answering Blackwood',raise:'Likes partner’s suit',preraise:'Likes partner’s suit, weak hand',pregame:'Lots of trumps, weak hand',jac:'Great support. Going to game at least',inv:'Inviting to game',game:'This should be enough for game',slam:'Going for the slam!',stop:'Stopping here',quant:'Inviting a slam',newsuit:'New suit',two1:'New suit, good hand',onent:'Some points, no fit',rnt:'An even hand, nothing extra',second:'A second suit',reverse:'Second suit, strong hand',jumpshift:'Second suit, very strong hand',jumpnt:'An even hand, and strong',long:'Extra length here',pref:'Prefers this suit',comp:'Competing for the contract',negx:'Double: “I have the other two suits”',redouble:'10 or more points',adv:'Answering partner',advjump:'Answering partner, with a good hand',penpass:'Happy to defend',pos:'Good suit and a good hand',wait:'Waiting. Says nothing about the hand yet',strongsuit:'Very strong, with this suit',strongover:'A very strong hand',extra:'Extra strength',nat:'Has this suit'}},
es:{name:'Abubridge',learn:'Aprender a jugar',learns:(a,b)=>`Lección ${a} de ${b}, con Dieguito`,learnd:'Las 9 lecciones listas. Verlas otra vez',first:'Primeras partidas',firsts:'Sin subasta. Te ayudo en cada carta',tips:on=>'Consejos: '+(on?'sí':'no'),ff:'Partidas completas, con subasta',goal:(n,x)=>`Meta: ${n} bazas, ${x}`,istr:x=>x===4?'sin triunfo':'manda '+pip(x),
 start1:(p,n,x,k)=>`Juntos tenemos <b>${p} puntos</b>${x<4?` y <b>${n}${pip(x)}</b>, así que manda ${pip(x)}`:', y hoy no hay triunfo'}.<br><b>Meta: ganar ${k} bazas.</b>`,got:(a,b)=>`Ganaste ${a} bazas. La meta era ${b}.`,wins:(c,us)=>us?`Gana ${c}. ¡Esa es nuestra!`:`Gana ${c}. Esa se la llevan.`,said:(n,c,m)=>`${n} dijo ${c}. ${m}`,
 count:(p,x)=>`Tienes <b>${p} puntos</b>. ${x}`,sayit:(c,m)=>`Di <b>${c}</b>. ${m}`,saypass:'Esta vez no alcanza. Di <b>Paso</b>.',saypass2:'No hay nada más que decir. Di <b>Paso</b>.',
 why:{draw:'Primero juega triunfos, para que no te roben bazas.',top:'Nadie le gana a esta. ¡Llévate la baza!',low:'Juega una baja. La grande está en la otra mano.',long:'Empieza con tu palo más largo.',safe:'Una carta segura para empezar.',win:'Con esta alcanza para ganar. Guarda las más grandes.',high:'Juega alto y trata de ganarla.',ours:'Esta ya la vamos ganando. Juega la más baja.',lose:'Esta no la puedes ganar. Juega la más baja.',ruff:'No tienes de ese palo. ¡Róbatela con un triunfo!',toss:'No tienes de ese palo. Tira una chica.',only:'Es la única carta que puedes jugar.'},card:n=>n?`Bridge, ${n} ${n===1?'partida ganada':'partidas ganadas'}`:'Aprende bridge',ask:'¿Qué tan difícil hoy?',lv:['Fácil','Medio','Difícil'],lvs:['Se equivocan bastante','Una pelea pareja','Casi nunca fallan'],go:'Seguir jugando',goon:(n,l)=>`Mano ${n} de 4, ${l}`,
 you:'Tú',deal:n=>`Mano ${n} de 4`,us:'Nosotros',them:'Ellos',vulus:'Somos vulnerables',vulthem:'Ellos son vulnerables',vulall:'Todos vulnerables',vulno:'Nadie es vulnerable',pass:'Paso',dbl:'Doblo',rdbl:'Redoblo',bid:'Decir',back:'Atrás',hint:'Pista',lastT:'Última baza',auction:'Subasta',claim:'El resto es mío',
 yourbid:'Te toca hablar',tapbid:'Toca una voz para ver qué significa',turnbid:n=>`${n} está pensando`,lead:'Sales tú. Toca una carta y luego tócala otra vez',play:'Te toca',playd:n=>`Juega una carta de ${n}`,yourhand:'Juega una carta tuya',by:'de',tricks:(a,b)=>`Nosotros ${a}, ellos ${b}`,needs:n=>`Se necesitan ${n} bazas`,again:'Tócala otra vez para jugarla',follow:s=>`Tienes que jugar ${s}`,try:'Prueba con esta',iwould:'Yo diría',
 made:(c,x)=>`¡Cumpliste ${c}${x?` y ${x} de más`:''}!`,went:(c,n)=>`${c}: ${n===1?'faltó 1 baza':`faltaron ${n} bazas`}`,theymade:(w,c)=>`${w} cumplió ${c}`,theydown:(w,c,n)=>`${w} falló ${c} por ${n}`,passed:'Todos pasaron',nopts:'Esta vez no hay puntos',plus:(n,us)=>`${n} puntos para ${us?'nosotros':'ellos'}`,next:'Siguiente mano',seeall:'Ver todas las cartas',hide:'Ocultar las cartas',matchwon:'¡Ganaste la partida!',matchlost:'Esta la ganaron ellos',matchtie:'¡Empate!',newm:'Jugar otra vez',other:'Cambiar dificultad',menu:'Menú',final:(a,b)=>`Nosotros ${a}, ellos ${b}`,
 suits:['tréboles','diamantes','corazones','picas','sin triunfo'],pts:(a,b)=>b>30?a>0?`${a} puntos o más`:'':a<1?`hasta ${b} puntos`:a===b?`${a} puntos`:`de ${a} a ${b} puntos`,cards:' o más',aces:a=>a.length>1?'0 o 4 ases':a[0]===1?'1 as':a[0]+' ases',
 win:['Les ganaste a un zorro y a un búho. ¿Qué sigue, un tiburón?','Recuérdame nunca apostar contra ti.','Van a necesitar terapia.','Te pediría clases, pero también me ganarías.'],lose:['El zorro hace trampa. No tengo pruebas, pero tampoco dudas.','¿Doble o nada?','Son las cartas. Siempre son las cartas.'],tie:['¿Empate? Nadie se lo esperaba.'],
 tag:{nt:'Mano pareja, sin un palo muy largo',open:'Buena mano, y le gusta este palo',strong:'Mano fortísima. El compañero debe contestar',weak:'Mano débil con un palo largo',pre:'Mano débil con un palo larguísimo',pass:'Nada que decir',pen:'Doblo: “no lo vas a cumplir”',takeout:'Doblo: “dime tu mejor palo”',overcall:'Tiene un buen palo propio',ntover:'Mano pareja, y fuerte en el palo de ellos',weakjump:'Mano débil con un palo largo',stay:'Stayman: “¿tienes cuatro corazones o picas?”',stayyes:'Sí, cuatro de estas',stayno:'No tiene cuatro corazones ni picas',xfer:'Transferencia: “di el palo que sigue”',xdone:'Acepta la transferencia',xsuper:'Acepta, y le encanta el palo',bw:'Blackwood: “¿cuántos ases tienes?”',bwr:'Contesta Blackwood',raise:'Le gusta el palo del compañero',preraise:'Le gusta el palo, mano débil',pregame:'Muchos triunfos, mano débil',jac:'Gran apoyo. Vamos al menos a manga',inv:'Invita a manga',game:'Debe alcanzar para manga',slam:'¡Va por el slam!',stop:'Hasta aquí',quant:'Invita a slam',newsuit:'Palo nuevo',two1:'Palo nuevo, buena mano',onent:'Algunos puntos, sin apoyo',rnt:'Mano pareja, sin extras',second:'Un segundo palo',reverse:'Segundo palo, mano fuerte',jumpshift:'Segundo palo, mano muy fuerte',jumpnt:'Mano pareja y fuerte',long:'Tiene más cartas de este palo',pref:'Prefiere este palo',comp:'Compite por el contrato',negx:'Doblo: “tengo los otros dos palos”',redouble:'10 puntos o más',adv:'Le contesta al compañero',advjump:'Le contesta al compañero, con buena mano',penpass:'Quiere defender',pos:'Buen palo y buena mano',wait:'Espera. Todavía no dice nada de su mano',strongsuit:'Muy fuerte, con este palo',strongover:'Una mano muy fuerte',extra:'Fuerza extra',nat:'Tiene este palo'}}};
const w=()=>W[s.lang];
if(!s.bridge)s.bridge={won:0,lost:0,level:1,m:null};
if(s.bridge.coach===undefined)s.bridge.coach=true;
const M=()=>s.bridge.m,easyM=()=>M().level<0,coach=()=>s.bridge.coach||M().level<0||!!M().lesson,ended=d=>!!d.con||B.over(d.auc),lvName=l=>l<0?w().first:w().lv[l];

// ---------- Drawing cards and bids
const pip=x=>x===4?`<b class="nt">${s.lang==='es'?'ST':'NT'}</b>`:`<svg class="pip p${x}" viewBox="0 0 20 20" aria-hidden="true"><use href="#suit${x}"/></svg>`;
const RK=['2','3','4','5','6','7','8','9','10','J','Q','K','A'];
const sayBid=c=>c===-1?w().pass:c===-2?'X':c===-3?'XX':B.lvl(c)+pip(B.str(c));
const sayCon=c=>c.level+pip(c.trump)+(c.dbl===1?' X':c.dbl===2?' XX':'');
const cardName=c=>RK[B.rankOf(c)]+' '+w().suits[B.suitOf(c)];
const cardHTML=(c,tag='button',cls='',st='')=>`<${tag} ${tag==='button'?'type="button"':''} class="cd s${B.suitOf(c)} ${cls}" data-c="${c}" style="${st}" ${tag==='button'?`aria-label="${cardName(c)}"`:''}><span>${RK[B.rankOf(c)]}${pip(B.suitOf(c))}</span><i>${pip(B.suitOf(c))}</i></${tag}>`;
// A hand in two rows of whole suits, so that the cards stay big. The rows are set by the full hand and never move.
const ORDER=[3,2,0,1];
function rowsOf(full){const n=ORDER.map(x=>full.filter(c=>B.suitOf(c)===x).length);let best=2,v=99;for(let k=1;k<4;k++){const a=n.slice(0,k).reduce((p,q)=>p+q,0),m=Math.max(a,13-a);if(m<v){v=m;best=k}}return[ORDER.slice(0,best),ORDER.slice(best)]}
function handHTML(cards,full,opt){const cw=opt.w*U_(),W0=Math.min(opt.width,flat()?1080:540*U_());return(flat()?[ORDER]:rowsOf(full)).map(su=>{const cs=su.flatMap(x=>cards.filter(c=>B.suitOf(c)===x).sort((a,b)=>b-a)),step=cs.length>1?Math.min(cw+(flat()?10:4),(W0-cw)/(cs.length-1)):0;return`<div class="row">${cs.map((c,i)=>cardHTML(c,'button',opt.cls(c),i?`margin-left:${(step-cw).toFixed(1)}px`:'')).join('')}</div>`}).join('')}

// ---------- The deal
let tipC=null,tipB=null,run=0,sitting=0,g=null,pickC=null,pickB=null,lvSel=1,view='',peek=null,mood={1:'calm',2:'calm',3:'calm'},streakW=0,slowT=0,busyT=false;
const D=()=>M().d,seatNow=()=>(D().dealer+D().auc.length)%4;
const human=q=>q===0||g&&q===2&&B.side(g.con.decl)===0;
function build(){const d=D();g=null;if(!ended(d))return;const con=d.con||B.contract(d.auc,d.dealer);if(!con)return;
 g={hands:d.hands.map(h=>h.slice()),dealer:d.dealer,auc:d.auc,con,size:d.hands[0].length,plays:[],trick:[],turn:(con.decl+1)%4,won:[0,0]};for(const c of d.plays)move(c)}
function move(c){const q=g.turn;g.hands[q]=g.hands[q].filter(x=>x!==c);const e={q,c};g.plays.push(e);g.trick.push(e);if(g.trick.length===4){const x=B.winner(g.trick,g.con.trump);g.won[B.side(x)]++;g.lastTrick=g.trick;g.trick=[];g.turn=x;return x}g.turn=(q+1)%4;return-1}
function newDeal(){const m=M();if(m.level<0){m.d=friendly();save();return}m.d={hands:B.deal(),dealer:(m.first+m.n)%4,auc:[],plays:[]};save()}
// First games: no bidding. Abu's side always has the better cards, and a goal it can reach.
function friendly(){for(;;){const hands=B.deal(),a=B.look(hands[0]),b=B.look(hands[2]),p=a.hcp+b.hcp;if(p<22||p>30)continue;const fit=[0,1,2,3].map(x=>a.len[x]+b.len[x]);let t=4,v=7;for(const x of[3,2,1,0])if(fit[x]>v){v=fit[x];t=x}const k=t<4?(p<24?8:p<27?9:10):(p<24?7:p<27?8:9);return{hands,dealer:0,auc:[],plays:[],pts:p,fit:t<4?fit[t]:0,con:{bid:B.bidOf(k-6,t),level:k-6,trump:t,dbl:0,decl:0}}}}
// The five-card game inside a lesson
function mini(hands,trump,need){s.bridge.keep=s.bridge.m&&!s.bridge.m.lesson?s.bridge.m:s.bridge.keep||null;s.bridge.m={level:-1,lesson:1,n:0,first:0,tot:[0,0],d:{hands,dealer:0,auc:[],plays:[],con:{bid:0,level:need-6,trump,dbl:0,decl:0}}};begin()}
function newMatch(level){s.bridge.level=level;s.bridge.m={level,n:0,first:Math.floor(Math.random()*4),tot:[0,0],d:null};newDeal()}
const vul=()=>B.vulnerable(M().n,D().dealer);

// ---------- The three friends
function feel(q,m,ev,ms=2600){if(q<1)return;mood[q]=m;const e=$('w'+q);if(!e)return;e.querySelector('.fc').innerHTML=Cast.face(q,m);const mv={happy:'hop',shock:'jolt',grumpy:'jolt',sad:'droop',worry:'jolt',wink:'hop',smug:'sway'}[m];const f=e.querySelector('.fc');f.className='fc';void f.offsetWidth;if(mv)f.classList.add(mv);
 clearTimeout(e.t);if(ev){for(const o of $('folk').querySelectorAll('.bub'))o.hidden=true;const b=e.querySelector('.bub');b.textContent=Cast.line(s.lang,q,ev);b.hidden=!b.textContent;ms=Math.max(ms,1600+b.textContent.length*55);anim(b,[{transform:'scale(.6)',opacity:0},{transform:'scale(1.05)',opacity:1},{transform:'none',opacity:1}],{duration:240})}
 const r=sitting;e.t=setTimeout(()=>{if(r!==sitting)return;e.querySelector('.bub').hidden=true;mood[q]='calm';e.querySelector('.fc').innerHTML=Cast.face(q,'calm');e.querySelector('.fc').className='fc'},ms)}
// Only one or two speak at a time, so it feels like a table and not a crowd
let talked=0;const chat=(q,m,ev,p=1)=>{const now=Date.now(),ok=Math.random()<p&&now-talked>2300;if(ok)talked=now;feel(q,m,ok?ev:null)};
const gaze=q=>{const to={0:[0,2.6],1:[-3,0],2:[0,-2.4],3:[3,0]}[q]||[0,0];$('folk').style.setProperty('--lx',to[0]+'px');$('folk').style.setProperty('--ly',to[1]+'px')};
function thinking(q){for(const x of[1,2,3])$('w'+x).classList.toggle('turn',x===q);$('mine').classList.toggle('turn',q===0);gaze(q)}
function slow(){clearTimeout(slowT);const r=run;slowT=setTimeout(()=>{if(r!==run||$('bridge').hidden)return;const q=[1,3,2][Math.floor(Math.random()*3)];talked=0;chat(q,q===2?'wink':'sleepy','slow')},28000)}

// ---------- Screen
const info=(t,h)=>{$('binfo').innerHTML=t};
function folk(){$('folk').innerHTML=[1,2,3].map(q=>`<div class="who q${q}" id="w${q}"><div class="fc">${Cast.face(q,mood[q])}</div><b>${Cast.NAME[q]}</b><div class="bub" hidden></div></div>`).join('')}
function meaning(r){const t=w(),a=[t.tag[r.tag]||t.tag.nat],p=r.tag==='bwr'?t.aces(r.ace):r.c===B.P&&r.hi>30?'':t.pts(r.lo,r.hi);if(p)a.push(p);for(let x=3;x>=0;x--)if(r.len&&r.len[x]&&r.tag!=='bw')a.push(r.len[x]+t.cards+pip(x));return a[0]+(a.length>1?'. '+a.slice(1).join(', '):'')}
function auctionHTML(){const d=D(),v=vul(),t=w(),order=[1,2,3,0],skip=order.indexOf(d.dealer),cells=[...Array(skip).fill('<i></i>'),...d.auc.map((c,i)=>`<button type="button" data-i="${i}" class="${c<0?c===-1?'ps':'dx':''}${peek===i?' on':''}">${sayBid(c)}</button>`)];if(!B.over(d.auc))cells.push('<i class="q">?</i>');
 return`<div class="auc">${order.map(q=>`<b class="${v[B.side(q)]?'vul':''}">${q?Cast.NAME[q]:t.you}</b>`).join('')}${cells.join('')}</div>`}
function paint(){const t=w(),m=M(),d=D(),bidding=!ended(d),v=vul();$('btop').innerHTML=easyM()&&g?`<span>${t.goal(g.con.level+6,t.istr(g.con.trump))}</span><span>${t.tricks(g.won[0],g.won[1])}</span>`:bidding||!g?`<span>${t.deal(m.n+1)}</span><span>${t.us} ${m.tot[0]}, ${t.them.toLowerCase()} ${m.tot[1]}</span>`:`<span>${sayCon(g.con)} ${t.by} ${g.con.decl?Cast.NAME[g.con.decl]:t.you}</span><span>${t.tricks(g.won[0],g.won[1])}</span>`;
 const width=$('bridge').clientWidth-20,led=g&&g.trick.length?B.suitOf(g.trick[0].c):-1,ours=g&&B.side(g.con.decl)===0,dum=g&&g.plays.length?ours?2:(g.con.decl+2)%4:-1,mineTurn=!busyT&&(bidding?seatNow()===0:g&&human(g.turn));
 const cls=q=>c=>{const act=g&&mineTurn&&g.turn===q,ok=act&&B.legalCards(g.hands[q],led).includes(c);return(pickC===c?'up ':'')+(tipC===c&&act&&pickC!==c?'tip ':'')+(act&&!ok?'dim':'')};
 $('mine').innerHTML=handHTML(g?g.hands[0]:d.hands[0],d.hands[0],{w:54,width,cls:cls(0)});
 const E=$('dum');E.hidden=dum<0;if(dum>0){E.className='hand small'+(g.turn===dum&&mineTurn?' turn':'');E.dataset.q=dum;E.innerHTML=handHTML(g.hands[dum],d.hands[dum],{w:44,width,cls:cls(dum)})}
 for(const q of[1,2,3])$('w'+q).classList.toggle('isdum',q===dum);
 // the middle: the bidding, or the cards of this trick
 const mid=$('mid'),show=view==='last'&&g&&g.lastTrick?g.lastTrick:view==='auc'?null:g?g.trick:null;mid.className=bidding||view==='auc'||!g?'a':'t';
 if(mid.className==='a'){mid.innerHTML=auctionHTML();mid.scrollTop=1e4}else mid.innerHTML=show.map(e=>`<div class="tk q${e.q}">${cardHTML(e.c,'div',view==='last'&&e.q===B.winner(g.lastTrick,g.con.trump)?'best':'')}</div>`).join('');
 $('bbox').hidden=!bidding;$('btools').hidden=bidding;if(bidding)box(mineTurn);else{$('blast').disabled=!g||!g.lastTrick;$('bhint').disabled=!mineTurn;const cl=g&&mineTurn&&canClaim();$('bclaim').hidden=!cl;$('blast').hidden=cl;$('bauc').hidden=easyM()}}
function box(on){const t=w(),d=D(),ok=c=>on&&B.legal(d.auc,d.dealer,c),st=B.standing(d.auc,d.dealer),min=st.bid===null?1:B.lvl(Math.min(34,st.bid+1));if(lvSel<min||!on)lvSel=min;
 $('bl').innerHTML=[1,2,3,4,5,6,7].map(l=>`<button type="button" data-l="${l}" class="${on&&l===lvSel?'on':''}" ${on&&ok(B.bidOf(l,4))?'':'disabled'}>${l}</button>`).join('');
 $('bs').innerHTML=[0,1,2,3,4].map(x=>`<button type="button" data-x="${x}" class="${pickB===B.bidOf(lvSel,x)?'on':tipB===B.bidOf(lvSel,x)?'tip':''}" ${ok(B.bidOf(lvSel,x))?'':'disabled'} aria-label="${lvSel} ${t.suits[x]}">${lvSel}${pip(x)}</button>`).join('');
 const X=ok(B.XX)?B.XX:B.X;$('bx').innerHTML=pickB!==null?`<button type="button" data-a="back">${t.back}</button><button type="button" data-a="ok" class="go">${pickB<0?pickB===-2?t.dbl:t.rdbl:t.bid+' '+sayBid(pickB)}</button>`:`<button type="button" data-a="pass" class="${on&&tipB===-1?'tip':''}" ${on?'':'disabled'}>${t.pass}</button><button type="button" data-a="x" class="${on&&tipB===X?'tip':''}" ${ok(X)?'':'disabled'}>${X===B.XX?t.rdbl:t.dbl}</button><button type="button" data-a="hint" ${on?'':'disabled'}>${t.hint}</button>`}

// ---------- Dieguito's tips: which card or bid, and why, in one short line
function why(c){const q=g.turn,tr=g.con.trump,x=B.suitOf(c),hand=g.hands[q],led=g.trick.length?B.suitOf(g.trick[0].c):-1,mate=(q+2)%4,seeMate=g.plays.length>0&&B.side(g.con.decl)===0||g.plays.length>0&&(g.con.decl+2)%4===mate,known=new Set([...g.plays.map(p=>p.c),...hand,...(seeMate?g.hands[mate]:[])]);
 const boss=k=>{for(let r=k+1;r<(B.suitOf(k)+1)*13;r++)if(!known.has(r))return false;return true};if(B.legalCards(hand,led).length===1)return'only';
 if(led<0){if(x===tr&&B.side(g.con.decl)===0)return'draw';if(boss(c)&&!(seeMate&&g.hands[mate].some(k=>B.suitOf(k)===x&&k>c&&hand.length<3)))return'top';if(seeMate&&g.hands[mate].some(k=>B.suitOf(k)===x&&B.rankOf(k)>8&&k>c))return'low';return hand.filter(k=>B.suitOf(k)===x).length>3?'long':'safe'}
 const wq=B.winner(g.trick,tr),wc=g.trick.find(e=>e.q===wq).c,ours=B.side(wq)===B.side(q),beat=B.suitOf(wc)===x?c>wc:x===tr;
 if(x===led)return beat?(g.trick.length===3||!hand.some(k=>B.suitOf(k)===x&&k>c)?g.trick.length===3?'win':'high':'high'):ours?'ours':'lose';return x===tr&&beat?'ruff':'toss'}
function tipCard(){const r=run;setTimeout(()=>{if(r!==run||!g||!human(g.turn)||busyT)return;tipC=B.card(g,2,160);paint();info(`<b>${w().why[why(tipC)]}</b>`)},60)}
function tipBid(){const d=D(),r=B.bid(d.hands[0],d.auc,d.dealer),e=B.look(d.hands[0]);tipB=r.c;if(r.c>=0)lvSel=B.lvl(r.c);paint();const spoke=d.auc.some((c,i)=>c!==-1&&(d.dealer+i)%4===0);info(w().count(e.hcp,r.c===-1?(spoke||e.hcp>11?w().saypass2:w().saypass):w().sayit(r.c===-2?w().dbl:r.c===-3?w().rdbl:sayBid(r.c),w().tag[r.tag]||w().tag.nat)))}

// ---------- The flow
async function step(){const r=run,d=D(),t=w();if($('bridge').hidden)return;pickC=tipC=tipB=null;
 if(!ended(d)){const q=seatNow();thinking(q);busyT=q!==0;paint();
  if(q===0){coach()?tipBid():info(`<b>${t.yourbid}</b><br>${d.auc.length?t.tapbid:vulText()}`);slow();return}
  if(!coach()||!d.auc.length)info(t.turnbid(Cast.NAME[q]));feel(q,'think',null,1500);await wait(coach()&&d.auc.length?1500:d.auc.length?950:1300);if(r!==run)return;call(B.bid(d.hands[q],d.auc,d.dealer).c);return}
 if(!g)build();if(!g){finish();return}
 if(g.plays.length===g.size*4){finish();return}
 const q=g.turn,mine=human(q);thinking(q);busyT=!mine;paint();
 if(mine){const hand=g.hands[q];if(hand.length===1){await wait(500);if(r===run)put(hand[0]);return}
  info(q===2?t.playd(Cast.NAME[2]):!g.plays.length?t.lead:B.side(g.con.decl)===0?t.yourhand:t.play);if(coach())tipCard();slow();return}
 if(!coach())info(t.turnbid(Cast.NAME[q]));if(Math.random()<.3)feel(q,'think',null,900);await wait(380);if(r!==run)return;
 // Dieguito always plays well. The level is for the other two.
 const T=Date.now(),lv=q===2||q===0?2:Math.max(0,M().level),c=g.hands[q].length===1?g.hands[q][0]:B.card(g,lv);await wait(Math.max(0,520-(Date.now()-T)));if(r===run)put(c)}
const vulText=()=>{const v=vul(),t=w();return v[0]&&v[1]?t.vulall:v[0]?t.vulus:v[1]?t.vulthem:t.vulno};
async function call(c){const r=++run,d=D(),t=w(),q=seatNow();clearTimeout(slowT);const game=c>=0&&(c>=B.bidOf(4,2)||c===B.bidOf(3,4)||c>=B.bidOf(5,0));d.auc.push(c);save();pickB=null;peek=null;busyT=true;play.bid();paint();anim($('mid').querySelector('.auc').children[4+[1,2,3,0].indexOf(d.dealer)+d.auc.length-1],[{transform:'scale(.3)'},{transform:'scale(1.25)'},{transform:'none'}],{duration:320});
 // reactions
 if(c===-2){if(q===0){const o=B.standing(d.auc,d.dealer).by;chat(o,'shock','dbl');setTimeout(()=>feel(2,'happy'),500)}else if(q===2)chat(B.standing(d.auc,d.dealer).by,'shock','dbl');else{chat(q,'smug','xdbl');feel(2,'worry')}}
 else if(game&&q%2===0){chat(Math.random()<.5?1:3,c>=B.bidOf(6,0)?'shock':'worry','fear',.8);if(q===0)setTimeout(()=>chat(2,'happy','game',.5),900)}
 else if(game){chat(q,'smug','game',.8);feel(2,'worry')}
 if(coach()){const x=B.meaning(d.auc,d.dealer,d.auc.length-1);info(q?t.said(Cast.NAME[q],`<b>${sayBid(c)}</b>`,c===-1?'':meaning(x)):'');if(q)await wait(c===-1?300:1500)}
 await wait(q===0?350:250);if(r!==run)return;
 if(B.over(d.auc)){build();if(g){thinking(g.con.decl);info(`<b class="big">${sayCon(g.con)}</b> ${t.by} ${g.con.decl?Cast.NAME[g.con.decl]:t.you}. ${t.needs(g.con.level+6)}`);play.word(2);if(g.con.decl)feel(g.con.decl,'happy');paint();view='auc';paint();await wait(2300);if(r!==run)return;view=''}}
 step()}
async function put(c){const r=++run;clearTimeout(slowT);tipC=null;const q=g.turn,from=document.querySelector(`#mine [data-c="${c}"],#dum [data-c="${c}"]`),box0=(from||$('w'+(q||2))).getBoundingClientRect(),first=!g.plays.length;pickC=null;view='';busyT=true;
 const before=g.trick.slice(),x=move(c);D().plays.push(c);save();
 const full=[...before,{q,c}];if(x>=0)g.trick=full;paint();if(x>=0)g.trick=[];play.card();
 const e=$('mid').querySelector('.tk.q'+q+' .cd');if(e){const b=e.getBoundingClientRect();anim(e,[{transform:`translate(${box0.left+box0.width/2-b.left-b.width/2}px,${box0.top+box0.height/2-b.top-b.height/2}px) scale(.8)`},{transform:'none'}],{duration:260})}
 if(first&&!$('dum').hidden)[...$('dum').querySelectorAll('.cd')].forEach((k,i)=>anim(k,[{transform:'translateY(-30px)',opacity:0},{transform:'none',opacity:1}],{duration:260,delay:200+i*28,fill:'backwards'}));
 if(x<0){await wait(140);if(r===run)step();return}
 after(full,x);thinking(-1);await wait(420);if(r!==run)return;const win=$('mid').querySelector('.tk.q'+x+' .cd');if(win)win.classList.add('best');play[B.side(x)?'back':'trick']();const slowly=easyM();if(coach()){const k=full.find(e=>e.q===x).c;info(w().wins(`<b>${RK[B.rankOf(k)]}${pip(B.suitOf(k))}</b>`,B.side(x)===0))}
 let skip;await Promise.race([wait(slowly?1900:coach()?1500:1050),new Promise(k=>{skip=k;$('mid').onclick=()=>k()})]);$('mid').onclick=midTap;if(r!==run)return;
 const to=(x?$('w'+x):$('mine')).getBoundingClientRect();await Promise.all([...$('mid').querySelectorAll('.cd')].map(k=>{const b=k.getBoundingClientRect();return anim(k,[{transform:'none',opacity:1},{transform:`translate(${to.left+to.width/2-b.left-b.width/2}px,${to.top+to.height/2-b.top-b.height/2}px) scale(.3)`,opacity:.2}],{duration:300,easing:'ease-in',fill:'forwards'})}));if(r===run)step()}
// How everyone takes a finished trick
function after(tk,x){const us=B.side(x)===0,tr=g.con.trump,led=B.suitOf(tk[0].c),big=tk.filter(e=>B.side(e.q)!==B.side(x)&&B.rankOf(e.c)>10),wc=tk.find(e=>e.q===x).c,ruff=tr<4&&led!==tr&&B.suitOf(wc)===tr,o=Math.random()<.5?1:3,need=g.con.level+6,ds=B.side(g.con.decl),justMade=ds===B.side(x)&&g.won[ds]===need,justSet=ds!==B.side(x)&&g.won[1-ds]===g.size+1-need;
 streakW=us?Math.max(1,streakW+1):0;
 if(justSet){if(us){chat(g.con.decl,'grumpy','ow',.9);setTimeout(()=>chat(2,'happy','down',.6),700)}else{chat(o,'smug','good',.9);feel(2,'sad')}return}
 if(justMade){if(us){feel(2,'happy');feel(o,'sad')}else chat(g.con.decl||1,'happy','good',.8);return}
 if(big.length){const v=big[0].q;if(us){chat(v,ruff?'shock':'grumpy','ow',.75);feel(2,'happy')}else{chat(x,'smug','good',.6);if(v===0||v===2)setTimeout(()=>chat(2,'sad','ow',.45),600)}return}
 if(us&&streakW>=4&&streakW%4===0){chat(o,'worry','run',.9);feel(2,'happy');return}
 if(us){if(ruff)chat(2,'happy','good',.4);else if(Math.random()<.35)feel(2,'happy')}else if(Math.random()<.4)chat(x,'happy','good',.3)}
function canClaim(){if(!g||M().lesson||B.side(g.con.decl)!==0||g.trick.length||!human(g.turn))return false;const n=g.hands[0].length;return n>1&&n<6&&B.solve(B.masks(g.hands),g.turn,g.con.trump,n,new Map())===n}

// ---------- The end of a deal, and of a match
async function finish(){const r=run,m=M(),d=D(),t=w();busyT=true;thinking(-1);view='';if(m.lesson){const ok=g.won[0]>=g.con.level+6;await wait(700);if(r!==run)return;run++;s.bridge.m=s.bridge.keep||null;s.bridge.keep=null;save();School.played(ok);return}
 let us=0,them=0,title,won=null;
 if(!g){title=t.passed}else{const v=vul(),ds=B.side(g.con.decl),tk=g.won[ds],p=B.points(g.con,tk,v[ds]),x=tk-g.con.level-6,c=sayCon(g.con),n=Cast.NAME[g.con.decl];if(ds===0){p>0?us=p:them=-p;title=x>=0?t.made(c,x):t.went(c,-x);won=x>=0}else{p>0?them=p:us=-p;title=x>=0?t.theymade(n,c):t.theydown(n,c,-x);won=x<0}}
 await wait(500);if(r!==run)return;m.tot[0]+=us;m.tot[1]+=them;m.n++;m.d.done=true;const end=m.n===4,A=m.tot[0],Z=m.tot[1],ours=g&&B.side(g.con.decl)===0,ev=!g?null:ours?won?'beat':'lost':won?'down':'made';
 if(end){if(A>Z)s.bridge.won++;else if(A<Z)s.bridge.lost++}
 const L={hands:d.hands,html:title,us,them,end};m.last={title,us,them};if(end)s.bridge.m=null;save();
 const F=(q,md,e)=>`<div class="who"><div class="fc ${md==='happy'?'hop':''}">${Cast.face(q,md)}</div><p>${e?Cast.line(s.lang,q,e):''}</p></div>`;
 const opp=won===null?'calm':won?['grumpy','shock']:['smug','happy'],who=g&&g.con.decl%2?g.con.decl:Math.random()<.5?1:3;
 $('bt').innerHTML=end?`${A>Z?t.matchwon:A<Z?t.matchlost:t.matchtie}`:title;$('bf').innerHTML=end?(A>Z?F(1,'shock','lose')+F(2,'happy','win')+F(3,'worry','lose'):A<Z?F(1,'smug','win')+F(2,'sad','lose')+F(3,'happy','win'):F(1,'think')+F(2,'wink')+F(3,'calm')):won===null?F(1,'sleepy')+F(2,'wink')+F(3,'calm'):[1,2,3].map(q=>q===2?F(2,won?'happy':'sad',ours||won?ev:'made'):F(q,won?q===1?'grumpy':'worry':q===1?'smug':'happy',q===who?(ours?won?'beat':'lost':won?'down':'made'):null)).join('');
 $('bp').innerHTML=(end?`<span>${title}</span>`:'')+(g&&coach()&&ours?`<span>${t.got(g.won[0],g.con.level+6)}</span>`:'')+`<span>${us||them?t.plus(us||them,us>0):t.nopts}</span><strong>${t.final(A,Z)}</strong>${end?`<em>${by(A>Z?pickLine(t.win):A<Z?pickLine(t.lose):t.tie[0])}</em>`:''}`;
 $('ball').hidden=true;$('ball').innerHTML=[2,1,3,0].map(q=>`<div><b>${q?Cast.NAME[q]:t.you}</b>${[3,2,1,0].map(x=>`<span>${pip(x)}${d.hands[q].filter(c=>B.suitOf(c)===x).sort((a,b)=>b-a).map(c=>RK[B.rankOf(c)]).join(' ')||'&#8211;'}</span>`).join('')}</div>`).join('');
 $('bnext').textContent=end?t.newm:t.next;$('bsee').textContent=t.seeall;$('bmenu').textContent=end?t.other:t.menu;Garden.drop();$('bend').showModal();$('bend').dataset.end=end?1:'';
 if(end&&A>Z){play.big();if(sky()){cannons(120,.1);const X=innerWidth,Y=innerHeight;bloom(X*.25,Y*.2,34,.7);bloom(X*.77,Y*.24,34,1.2);bloom(X*.5,Y*.14,40,1.8)}}else if(won){play.win();if(sky())cannons(us>=300?90:45)}else if(won===false)play.miss()}
const seen={};const pickLine=a=>{let i=Math.floor(Math.random()*a.length);if(seen[a[0]]===i)i=(i+1)%a.length;seen[a[0]]=i;return a[i]};

// ---------- Taps
function tapCard(e){const b=e.target.closest('.cd');if(!b||!g||busyT||!human(g.turn))return;const c=+b.dataset.c,q=g.turn,led=g.trick.length?B.suitOf(g.trick[0].c):-1;if(view){view='';}
 if(!g.hands[q].includes(c)){play.back();info(q===2?w().playd(Cast.NAME[2]):w().yourhand);return}
 if(!B.legalCards(g.hands[q],led).includes(c)){shiver(b);play.back();info(w().follow(w().suits[led]));return}
 if(pickC===c){put(c);return}pickC=c;play.tap();paint();info(w().again)}
$('mine').onclick=tapCard;$('dum').onclick=tapCard;
function midTap(e){const b=e.target.closest('[data-i]');if(b){const i=+b.dataset.i;peek=peek===i?null:i;play.tap();paint();if(peek!==null)info(sayBid(D().auc[i])+': '+meaning(B.meaning(D().auc,D().dealer,i)));else info(w().tapbid);return}if(view){view='';paint()}}
$('mid').onclick=midTap;
const preview=c=>{const d=D();return B.rules(d.auc,d.dealer).filter(r=>r.c===c)};
function choose1(c){pickB=c;play.tap();const r=preview(c),same=r[0];paint();const x=same?{...same,lo:Math.min(...r.map(z=>z.lo)),hi:Math.max(...r.map(z=>z.hi))}:{c,tag:'nat',lo:0,hi:37,len:c>=0&&B.str(c)<4?{[B.str(c)]:4}:{}};info(sayBid(c)+': '+meaning(x))}
$('bl').onclick=e=>{const b=e.target.closest('button');if(!b||busyT)return;lvSel=+b.dataset.l;pickB=null;play.tap();paint()};
$('bs').onclick=e=>{const b=e.target.closest('button');if(!b||busyT)return;const c=B.bidOf(lvSel,+b.dataset.x);if(pickB===c)call(c);else choose1(c)};
$('bx').onclick=e=>{const b=e.target.closest('button');if(!b||busyT)return;const a=b.dataset.a,d=D();if(a==='pass')call(-1);else if(a==='back'){pickB=null;play.back();paint();info(w().yourbid)}else if(a==='ok')call(pickB);else if(a==='x')choose1(B.legal(d.auc,d.dealer,-3)?-3:-2);else{const r=B.bid(d.hands[0],d.auc,d.dealer);talked=0;feel(2,'wink','hint');play.hint();if(r.c>=0){lvSel=B.lvl(r.c);pickB=r.c}else pickB=r.c===-1?null:r.c;paint();info(`${w().iwould} <b>${sayBid(r.c)}</b>. ${meaning(r)}`)}};
$('bhint').onclick=()=>{if(busyT||!g||!human(g.turn))return;view='';info('...');setTimeout(()=>{const c=B.card(g,2,450);pickC=c;talked=0;feel(2,'wink','hint');play.hint();paint();info(w().try)},30)};
$('blast').onclick=()=>{view=view==='last'?'':'last';play.tap();paint()};$('bauc').onclick=()=>{view=view==='auc'?'':'auc';peek=null;play.tap();paint();if(view)info(w().tapbid)};
$('bclaim').onclick=()=>{if(!canClaim())return;run++;const n=g.hands[0].length;g.won[0]+=n;play.word(3);feel(1,'grumpy');feel(3,'worry');paint();finish()};
$('bnext').onclick=()=>{const end=$('bend').dataset.end,l=s.bridge.level;tipC=tipB=null;$('bend').close();if(end)newMatch(l);else newDeal();begin()};
$('bsee').onclick=()=>{const h=$('ball').hidden;$('ball').hidden=!h;$('bsee').textContent=h?w().hide:w().seeall};
$('bmenu').onclick=()=>{const end=$('bend').dataset.end;$('bend').close();if(!end)newDeal();menu();if(end)choose()};
$('bend').oncancel=e=>e.preventDefault();
$('play4').onclick=()=>$('rules4').close();$('rules4').onclose=()=>{s.met4=true;save();document.activeElement?.blur?.()};
let turned=0;addEventListener('resize',()=>{clearTimeout(turned);const f=()=>{if($('bridge').hidden||!M()||!D())return;if(busyT){turned=setTimeout(f,200);return}paint()};turned=setTimeout(f,120)});

function begin(){run++;sitting++;g=null;pickC=pickB=tipC=tipB=null;peek=null;view='';lvSel=1;streakW=0;key=0;show('bridge');$('name').textContent=w().name;for(const x of['last','auc','hint','claim'])$('b'+x).textContent={last:w().lastT,auc:w().auction,hint:w().hint,claim:w().claim}[x];
 if(M().d.done)newDeal();mood={1:'calm',2:'calm',3:'calm'};folk();build();busyT=true;paint();if(!D().auc.length&&!D().plays.length){play.deal();[...$('mine').querySelectorAll('.cd')].forEach((e,i)=>anim(e,[{transform:'translateY(-160px) rotate(-12deg)',opacity:0},{transform:'none',opacity:1}],{duration:300,delay:i*45,fill:'backwards'}));if(M().n===0&&!easyM()){talked=0;const q=[1,3,2][Math.floor(Math.random()*3)];setTimeout(()=>{if(!$('bridge').hidden)chat(q,'happy','hi')},500)}}
 const r=run;if(D().con&&!D().plays.length){const c=D().con;info(M().lesson?`<b>${w().goal(c.level+6,w().istr(c.trump))}</b>`:w().start1(D().pts,D().fit,c.trump,c.level+6));let k;Promise.race([wait(M().lesson?2200:5200),new Promise(z=>{$('mid').onclick=()=>z()})]).then(()=>{$('mid').onclick=midTap;if(r===run)step()});return}
 if(!s.met4&&!easyM()){$('rules4').showModal();$('rules4').addEventListener('close',()=>{if(r===run)step()},{once:true})}else setTimeout(()=>{if(r===run)step()},D().auc.length?300:950)}
// The first question: a lesson, a first game with help, or a full game, and how good the others should be
function choose(){const t=w(),m=M()&&!M().lesson?M():null,k=s.bridge.learn||0,N=School.LESSONS.length,row=(v,f,b,x,c='')=>`<button type="button" data-v="${v}" class="${c}"><span class="fc">${f}</span><span><b>${b}</b><small>${x}</small></span></button>`;
 if(M()&&M().lesson){s.bridge.m=s.bridge.keep||null;s.bridge.keep=null}
 $('lh4').textContent=t.name;$('lback').textContent=t.menu;$('ltips').textContent=t.tips(s.bridge.coach);$('ltips').setAttribute('aria-pressed',s.bridge.coach);
 $('llist').innerHTML=(m?row('go',Cast.face(2,'happy'),t.go,t.goon(Math.min(4,m.n+1),lvName(m.level).toLowerCase()),'keep'):'')+(k<N?row('learn',Cast.face(2,'wink'),t.learn,t.learns(k+1,N),m?'':'keep'):'')+row(-1,Cast.face(2,'calm'),t.first,t.firsts,k>=N&&!m&&!s.bridge.won?'keep':'')+`<p>${t.ff}</p><div class="lv3">${[0,1,2].map(l=>`<button type="button" data-v="${l}"><span class="fc">${Cast.face([3,1,1][l],['sleepy','calm','smug'][l])}</span><b>${t.lv[l]}</b></button>`).join('')}</div>`+(k>=N?row('learn',Cast.face(2,'wink'),t.learn,t.learnd,'thin'):'');if(!$('levels4').open)$('levels4').showModal()}
$('llist').onclick=e=>{const b=e.target.closest('button');if(!b)return;$('levels4').close();const v=b.dataset.v;if(v==='learn'){School.open((s.bridge.learn||0)>=School.LESSONS.length?0:School.next());return}if(v!=='go')newMatch(+v);begin()};$('lback').onclick=()=>$('levels4').close();$('ltips').onclick=()=>{s.bridge.coach=!s.bridge.coach;save();choose()};
return{choose,begin,newMatch,mini,pip,cardHTML,handHTML,friendly,why,card:()=>[w().name,w().card(s.bridge.won)],stop:()=>{run++;sitting++;clearTimeout(slowT)},state:()=>({g,busyT,run,tipC,tipB,pickB,pickC,human:g?human(g.turn):seatNow()===0})}})();
