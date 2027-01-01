// Remembers each player. Two people with the same link never touch each other's game.
//
// The save lives on this device, in localStorage, IndexedDB and cookies. On an iPhone, the Home Screen app keeps its own, apart from Safari.
//
// FOR EVERY UPDATE: people already have saved games. Never rename a KEY, a field of s, or the order of levels, lessons or opponents that a save points at.
// New things get new fields with a starting value (grow fills them in). If something must change shape, convert the old one when the page opens.
//
// On the device the game is written down in localStorage, IndexedDB and cookies, and there is a copy from the last good visit. If one is lost or
// damaged, the others bring it back. A save code carries it to another phone.
const Keep=(()=>{
let KEY='',blank=false,hold=false,stale=false,works=true,last=null,t=0,db=null;
const get=k=>{try{return localStorage.getItem(k)}catch{works=false;return null}},put=(k,v)=>{try{localStorage.setItem(k,v);return true}catch{return false}};
const read=x=>{try{const o=JSON.parse(x);return o&&typeof o==='object'&&!Array.isArray(o)?o:null}catch{return null}};
// ---------- The second place
const open=()=>db=db||new Promise(z=>{let q;try{q=indexedDB.open(KEY,1)}catch{return z(null)}q.onupgradeneeded=()=>q.result.createObjectStore('s');q.onsuccess=()=>z(q.result);q.onerror=q.onblocked=()=>z(null)});
const run=async(mode,f)=>{const d=await open();if(!d)return null;return new Promise(z=>{try{const x=d.transaction('s',mode),r=f(x.objectStore('s'));x.oncomplete=()=>z(r?.result??null);x.onerror=x.onabort=()=>z(null)}catch{z(null)}})};
const mirror=()=>{clearTimeout(t);t=0;if(last&&!hold&&!stale){bake();lift();return run('readwrite',o=>o.put(last,'now'))}};
// ---------- The third place: cookies that belong to this page inside Claude. Two at most, so they never weigh on anything
const PIECE=3700,CK='; Max-Age=34000000; Path=/; Secure; SameSite=None; Partitioned',jar=()=>{const o={};try{for(const c of document.cookie.split('; ')){const i=c.indexOf('=');if(i>0)o[c.slice(0,i)]=c.slice(i+1)}}catch{}return o},set=(k,v,x=CK)=>{try{document.cookie=k+'='+v+x}catch{}};
let baked='',bk=0;async function bake(){if(baked===last)return;const mine=last,n=++bk,c=await code();if(n!==bk||c.length>PIECE*2)return;baked=mine;const a=c.slice(0,PIECE),b=c.slice(PIECE);set(KEY+'-c','2.'+(b?1:0)+'.'+c.length+'.'+a);set(KEY+'-d',b||'0')}
async function eat(){const o=jar(),m=/^2\.([01])\.(\d+)\.(.+)$/.exec(o[KEY+'-c']||'');if(!m)return null;const c=m[3]+(m[1]==='1'?o[KEY+'-d']||'':'');return c.length===+m[2]?peek(c):null}
const crumbs=()=>{set(KEY+'-t','1');return jar()[KEY+'-t']==='1'};
// ---------- The fourth place: outside the browser, only for whoever may edit this artifact. Nothing is written before what is there has been read
let cloud=null,sent='',born=0,up=0;async function reach(){try{if(!window.claude?.use)return;const u=await claude.use('user');if(!u||!(await u.canEdit()))return;const d=await claude.use('db'),id=await u.id();if(!d||!id)return;const doc=d.doc('data/users/'+id+'/save'),q=await doc.get();if(q.exists){const x=q.data(),o=(x.at||0)>born+1500?await peek(x.code||''):null;if(o){hold=false;use(o);return}}else if(q.metadata?.fromCache)return;cloud=doc;told?.();lift(1)}catch(e){console.warn('saving outside the browser is off',e)}}
async function lift(now){if(!cloud||!last||last===sent||stale)return;const n=Date.now();if(!now&&n-up<6000){clearTimeout(lift.t);lift.t=setTimeout(()=>lift(1),6000);return}up=n;const x=last;try{const c=await code();await cloud.set({at:JSON.parse(x).at||n,code:c});sent=x}catch(e){console.warn(e)}}
let told=null;
// ---------- Opening. Whatever is readable comes back; a damaged save is set aside, never written over
function load(key){KEY=key;const raw=get(KEY),o=read(raw);if(o){if(get(KEY+'-ver')!=='0aa5c3dbe7'){put(KEY+'-was',raw);put(KEY+'-ver','0aa5c3dbe7')}for(const c of o.cats?.cats||[])delete c.ph_;born=o.at||0;last=JSON.stringify(o);put(KEY+'-b',last);setTimeout(reach,60);setTimeout(mirror,1500);ask();return o}
 if(raw)put(KEY+'-bad',raw);const b=read(get(KEY+'-b'));if(b){born=b.at||0;put(KEY,JSON.stringify(b));setTimeout(reach,60);return b}
 // Nothing here. Before starting from zero, look in the second place
 blank=hold=true;const go=x=>{if(!hold)return;const o=read(x);if(o&&put(KEY,x)&&get(KEY)===x){stale=true;location.reload();return}hold=false;if(last){put(KEY,last);mirror()}};
 (async()=>{const c=await eat().catch(()=>null);if(c)return go(JSON.stringify(c));go(await run('readonly',o=>o.get('now')))})();setTimeout(()=>go(null),2500);setTimeout(reach,60);return{}}
// Ask the browser not to clear this when it needs room
const ask=()=>{try{navigator.storage?.persist?.().catch(()=>{})}catch{}};
function save(s){if(stale)return;s.at=Date.now();last=JSON.stringify(s);if(hold)return;if(!put(KEY,last))works=false;if(!t)t=setTimeout(mirror,600)}
document.addEventListener('visibilitychange',()=>{if(document.hidden)mirror();else if(stale)location.reload()});addEventListener('pagehide',mirror);
// The same game open twice on one device: the one that was left behind steps aside and picks up where the other is
addEventListener('storage',e=>{if(e.key===KEY&&e.newValue&&e.newValue!==last)stale=true});
addEventListener('pointerdown',e=>{if(stale){e.stopImmediatePropagation();e.preventDefault();location.reload()}},true);
// Adds what is missing, keeps everything that is there
const plain=x=>x&&typeof x==='object'&&!Array.isArray(x);
function grow(o,base){for(const k in base){if(o[k]===undefined)o[k]=base[k];else if(plain(base[k])&&plain(o[k]))grow(o[k],base[k]);else if(Array.isArray(base[k])&&Array.isArray(o[k]))for(let i=o[k].length;i<base[k].length;i++)o[k].push(base[k][i])}return o}
// ---------- The save code: the whole game as text, squeezed
const b64=u=>{let x='';for(let i=0;i<u.length;i+=8192)x+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(x).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},un64=x=>Uint8Array.from(atob(x.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const pipe=async(u,S)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(S)).arrayBuffer());
const tag=()=>KEY.split('-')[0];
async function code(){const u=new TextEncoder().encode(last||get(KEY)||'{}');try{return tag()+'.1.'+b64(await pipe(u,new CompressionStream('deflate-raw')))}catch{return tag()+'.0.'+b64(u)}}
async function peek(x){try{const m=/([a-z]+)\.([01])\.([\w-]+)/.exec(x.replace(/\s+/g,''));if(!m||m[1]!==tag())return null;let u=un64(m[3]);if(m[2]==='1')u=await pipe(u,new DecompressionStream('deflate-raw'));const o=read(new TextDecoder().decode(u));return o&&o.daily&&o.soup?o:null}catch{return null}}
function use(o){const x=JSON.stringify(o),old=get(KEY);if(old)put(KEY+'-old',old);if(!put(KEY,x)||get(KEY)!==x)return false;put(KEY+'-b',x);stale=true;run('readwrite',d=>d.put(x,'now')).then(()=>location.reload());setTimeout(()=>location.reload(),1200);return true}
// Will this still be here after closing the browser? yes, week (cookies in Safari), or no
const APPLE=/AppleWebKit/.test(navigator.userAgent)&&!/Chrome|Chromium|Android/.test(navigator.userAgent),framed=(()=>{try{return window.top!==window.self}catch{return true}})();
const lasts=()=>!APPLE||navigator.standalone===true?'yes':'week';
return{lasts,cloud:()=>!!cloud,onCloud:f=>{told=f},load,save,grow,code,peek,use,ok:()=>{const k=KEY+'-t';return works&&put(k,'1')&&get(k)==='1'},flush:mirror}})();
