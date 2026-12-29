// What is on the mahjong tiles: the classic set, simple pictures, or Chinese characters for whoever wants the hard way.
(()=>{
const W={en:{names:['Classic','Pictures','Chinese'],pick:'Tiles',west:'W',pic:'cherries,umbrella,watermelon,strawberry,anchor,book,avocado,butterfly,cactus,airplane,palm tree,turtle,whale,rocket,clover,trophy,mountain,water,fire,tree,bell,world,sun,moon,sunflower,eye,flower,tulip,pineapple,leaf,snowflake,feather,soccer ball,carrot,star,rainbow,guitar,parrot,ladybug,horse,fish,owl,gift,hourglass,balloon,heart,sailboat,house,teapot,grapes,mushroom,diamond,light bulb,crab,car,top hat,crown,key,scissors,padlock,pizza,gloves,alarm clock,basketball',set:'one circle,two circles,three circles,four circles,five circles,six circles,seven circles,eight circles,nine circles,one bamboo,two bamboo,three bamboo,four bamboo,five bamboo,six bamboo,seven bamboo,eight bamboo,nine bamboo,north,east,south,west,red dragon,green dragon,white dragon,the eye,coin,yin and yang,blossom,tulip,sunflower,autumn leaf,winter,summer,moon,butterfly,lantern,teapot,fish,parrot,clover,owl'}};
const w=()=>W[s.lang],M=['set','pic','han'],mode=()=>M.includes(s.tiles)?s.tiles:'set',N=TILESET.length,at=k=>+k.slice(1),{art,name,of,pool}=Han,memo={},one=k=>{const m=mode(),i=s.lang+m;return(memo[i]=memo[i]||w()[m].split(','))[at(k)]||''};
const face=(k,m)=>m==='han'?art(k):m==='pic'?`<svg class="pic" viewBox="-1 -1 34 34" aria-hidden="true">${TILEART[at(k)]}</svg>`:`<svg class="set" viewBox="0 0 80 104" aria-hidden="true">${TILESET[at(k)%N].replace('{W}',w().west)}</svg>`;
const dress=()=>{document.documentElement.dataset.tiles=mode()};dress();
Object.assign(Han,{mode,
 art:k=>face(k,mode()),name:k=>mode()==='han'?name(k):one(k),label:k=>mode()==='han'?of(k)[0]+' '+name(k):one(k),
 say:(k,means)=>mode()==='han'?means(of(k)[0],name(k)):one(k)[0].toUpperCase()+one(k).slice(1),
 // Look-alikes are only for the characters. A classic deal is mostly circles, bamboo, winds and dragons, with some flowers in between
 pool:(n,r,tricky)=>{if(mode()==='han')return pool(n,r,tricky);if(mode()==='pic')return pool(n,r,0);const all=[...Array(N).keys()],a=mixed(all.slice(0,28),r),b=mixed(all.slice(28),r),k=Math.min(a.length,Math.max(n-b.length,Math.ceil(n*.7)));return mixed([...a.slice(0,k),...b,...a.slice(k)].slice(0,n),r).map(i=>'h'+i)},
 // A game that began with other tiles may hold faces the classic set doesn't have: they get free ones
 fix:ks=>{if(mode()!=='set'||!ks.some(k=>at(k)>=N))return ks;const u=new Set(ks),free=[...Array(N).keys()].map(i=>'h'+i).filter(k=>!u.has(k)),to={};return ks.map(k=>at(k)<N?k:to[k]=to[k]||free.shift()||k)},
 // the switch above the levels
 pick:()=>{const b=$('jface');b.setAttribute('aria-label',w().pick);b.innerHTML=M.map((m,i)=>`<button type="button" data-k="${m}" aria-pressed="${m===mode()}"><span aria-hidden="true">${(m==='set'?['h4','h14']:['h45','h19']).map(x=>`<i>${face(x,m)}</i>`).join('')}</span>${w().names[i]}</button>`).join('')}});
$('jface').onclick=e=>{const b=e.target.closest('button');if(!b)return;s.tiles=b.dataset.k;dress();save();Han.pick()};
})();
