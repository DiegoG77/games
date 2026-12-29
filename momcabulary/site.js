// Only on the games' own web pages: installing on the Home Screen, playing with no internet, and picking up new versions.
(()=>{
const NAME='Momcabulary',W={en:{h:'Put Momcabulary on your Home Screen',p:'It opens like an app, full screen, and your progress stays put.',
 ios:['Tap the share button. If you don’t see it, tap ··· first','Choose “Add to Home Screen”','Tap “Add”, then open it from there'],and:['Tap the three dots at the top','Choose “Add to Home screen” or “Install”','Open it from there'],go:'Add it now',ok:'Got it',later:'Play here for now',line:'Add to Home Screen'},
es:{h:'Pon Momcabulary en tu pantalla de inicio',p:'Se abre como una app, en pantalla completa, y tu avance no se pierde.',
 ios:['Toca el botón de compartir. Si no lo ves, toca primero ···','Escoge “Agregar a inicio”','Toca “Agregar” y ábrelo desde ahí'],and:['Toca los tres puntitos de arriba','Escoge “Agregar a pantalla principal” o “Instalar”','Ábrelo desde ahí'],go:'Agregarlo ahora',ok:'Listo',later:'Jugar aquí por ahora',line:'Agregar a la pantalla de inicio'}};
const w=()=>W[s.lang],APPLE=/AppleWebKit/.test(navigator.userAgent)&&!/Chrome|Chromium|Android/.test(navigator.userAgent)||/CriOS|FxiOS|EdgiOS/.test(navigator.userAgent),app=()=>navigator.standalone===true||matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches,d=$('ins'),phone=matchMedia('(pointer:coarse)').matches;
const fresh=()=>!Object.keys(s.daily||{}).length&&!(s.cats?.cats||[]).length&&!s.wins&&!(s.jong?.done)&&!Object.values(s.soup||{}).some(x=>x&&x.done);
// ---------- A save that comes in the address: from the old link, or from Safari on the way to the Home Screen. Only for somebody with no progress here
const here=location.pathname+location.search,wipe=()=>{try{history.replaceState(null,'',here)}catch{}};
(async()=>{const m=/^#c=([\w.-]+)$/.exec(location.hash);if(!m)return;if(!app())wipe();if(!fresh())return;const o=await Keep.peek(m[1]);if(o&&fresh())Keep.use(o)})();
// ---------- The invitation
let ask=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;paint()});addEventListener('appinstalled',()=>{ask=null;if(d.open)d.close();paint()});
const SHARE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.500v12M7.500 7L12 2.500 16.500 7M8 10.500H5.500v11h13v-11H16" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>',PLUS='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2.200"/><path d="M12 7.500v9M7.500 12h9" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/></svg>',DOTS='<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor"><circle cx="12" cy="5" r="2.200"/><circle cx="12" cy="12" r="2.200"/><circle cx="12" cy="19" r="2.200"/></g></svg>',ICO='<img src="icon-192.png" alt="">';
async function invite(){const t=w(),pic=APPLE?[SHARE,PLUS,ICO]:[DOTS,PLUS,ICO];d.innerHTML=`<img class="insi" src="icon-192.png" alt=""><h2 id="insh">${t.h}</h2><p>${t.p}</p>${ask?'':`<ol>${(APPLE?t.ios:t.and).map((x,i)=>`<li><i>${pic[i]}</i><span>${x}</span></li>`).join('')}</ol>`}<button type="button" class="mn">${ask?t.go:t.ok}</button>${ask?`<button type="button" class="sc">${t.later}</button>`:''}`;
 d.querySelector('.mn').onclick=async()=>{if(ask){const q=ask;ask=null;d.close();q.prompt();try{await q.userChoice}catch{}paint()}else d.close()};const c=d.querySelector('.sc');if(c)c.onclick=()=>d.close();
 // While this is open the address carries the save, so the new icon can start where Safari was
 if(APPLE&&!fresh())try{history.replaceState(null,'',here+'#c='+await Keep.code())}catch{}
 if(!d.open)d.showModal();document.activeElement?.blur?.()}
d.addEventListener('close',()=>{wipe();s.ins=(s.ins||0)+1;save()});
const line=document.createElement('button');line.type='button';line.id='insl';line.onclick=invite;$('kpb').before(line);
function paint(){line.hidden=app()||!phone&&!ask;line.textContent=w().line}
const show1=show;show=id=>{show1(id);if(id==='menu'){paint();if(next)swap()}};const menu1=menu;menu=(...a)=>{const r=menu1(...a);paint();return r};paint();
// Once, by itself, when nothing else is on the screen
const first=setInterval(()=>{if(!phone||app()||s.ins)return clearInterval(first);if(!$('menu').hidden&&!document.querySelector('dialog[open]')&&!/^#c=/.test(location.hash)){clearInterval(first);invite()}},1800);
// ---------- New versions wait until nobody is in the middle of a game
let next=null,done=false;const swap=()=>{if(!next||done||document.querySelector('dialog[open]'))return;done=true;Keep.flush?.();next.postMessage('go');setTimeout(()=>location.reload(),2500)};
if('serviceWorker'in navigator&&location.protocol==='https:'||location.hostname==='localhost'){const had=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&done)location.reload()});
 navigator.serviceWorker.register('sw.js').then(r=>{const got=x=>{if(x&&navigator.serviceWorker.controller){next=x;if(!$('menu').hidden)swap()}};got(r.waiting);r.addEventListener('updatefound',()=>{const x=r.installing;x?.addEventListener('statechange',()=>{if(x.state==='installed')got(x)})});document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})}).catch(e=>console.warn(e))}
})();
