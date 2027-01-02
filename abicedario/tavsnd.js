// The sound of the tavern, all made by the page: a tune for each of the four places, played on lute, flute, bass and a small drum, and the noises of the room.
const TavSnd=(()=>{
const N={C:0,D:2,E:4,F:5,G:7,A:9,B:11},hz=m=>440*2**((m-69)/12),note=x=>{const q=/^([A-G])([#b]?)(\d)$/.exec(x);return N[q[1]]+(q[2]==='#'?1:q[2]==='b'?-1:0)+12*(+q[3]+1)};
// ==== THE TUNES. u: seconds in an eighth note, n: eighths in a bar, c: the chords, a and b: the melody, one string a bar, note:length
const TUNES=[
 {u:.198,n:6,ca:'D D C C D G A D',cb:'D G D A D G A D',a:['D5:2 A4:1 F#4:1 A4:1 D5:1','E5:2 F#5:1 E5:2 D5:1','C5:2 G4:1 E4:1 G4:1 C5:1','D5:2 E5:1 D5:2 C5:1','D5:2 A4:1 F#4:1 A4:1 D5:1','G5:2 F#5:1 D5:2 B4:1','E5:1 D5:1 C#5:1 B4:1 A4:1 C#5:1','D5:4 A4:2'],b:['F#5:2 D5:1 F#5:2 A5:1','G5:2 F#5:1 G5:1 D5:1 B4:1','F#5:2 D5:1 A4:2 D5:1','E5:6','F#5:2 D5:1 F#5:2 A5:1','B5:2 A5:1 G5:2 D5:1','E5:2 C#5:1 A4:1 B4:1 C#5:1','D5:6']},
 {u:.25,n:6,ca:'Em D G Em Em A Bm Em',cb:'G D Em A G D Bm Em',a:['B4:4 E5:2','D5:4 A4:2','B4:2 D5:2 G5:2','F#5:1 G5:1 E5:4','E5:2 G5:2 F#5:2','E5:4 C#5:2','D5:2 B4:2 F#4:2','E4:6'],b:['G5:4 B5:2','A5:2 F#5:4','G5:2 E5:2 B4:2','C#5:2 E5:4','D5:2 G5:2 B5:2','A5:4 F#5:2','D5:2 C#5:2 B4:2','E5:6']},
 {u:.228,n:6,ca:'G Em C D G Em D G',cb:'C G Am Em C G D G',a:['D5:2 G5:2 B5:2','B5:3 A5:1 G5:2','E5:2 G5:2 C6:2','B5:2 A5:4','D5:2 G5:2 B5:2','B5:3 A5:1 G5:2','F#5:2 A5:2 D5:2','G5:6'],b:['C6:3 B5:1 G5:2','B5:4 G5:2','A5:3 G5:1 E5:2','G5:4 B4:2','E5:2 G5:2 C6:2','B5:2 D5:2 G5:2','A5:2 F#5:2 D5:2','G5:6']},
 {u:.232,n:8,ca:'Dm Dm Gm A Dm Bb A Dm',cb:'F C Gm Dm Bb F A Dm',a:['D4:1 F4:1 A4:2 D5:2 A4:2','F5:2 E5:1 D5:1 A4:4','G4:1 Bb4:1 D5:2 G5:2 D5:2','E5:2 C#5:2 A4:4','D4:1 F4:1 A4:2 D5:2 A4:2','F5:2 D5:2 Bb4:4','A4:1 C#5:1 E5:2 G5:2 E5:2','D5:6 A4:2'],b:['A5:3 G5:1 F5:2 C5:2','E5:3 F5:1 G5:4','G5:3 F5:1 D5:2 Bb4:2','A4:2 D5:2 F5:4','F5:3 D5:1 Bb4:2 D5:2','C5:2 F5:2 A5:4','G5:2 E5:2 C#5:2 E5:2','D5:8']}];
const chord=x=>{const q=/^([A-G])([#b]?)(m?)$/.exec(x),r=N[q[1]]+(q[2]==='b'?-1:q[2]==='#'?1:0),b=36+r+(r<4?0:0);return{b:b<40?b:b,t:[0,q[3]?3:4,7].map(i=>{let m=48+r+i;while(m<53)m+=12;while(m>64)m-=12;return m}).sort((a,b)=>a-b)}};
// A plucked string: a little burst of noise that goes round and round, losing its edge each time
const str={};function pluck(R,f,len,soft){const k=[R,f.toFixed(1),len,soft].join();if(str[k])return str[k];const n=R*len|0,P=R/f,p=Math.ceil(P-.5)-1,fr=p+1.5-P,d=new Float32Array(n),b=new Float32Array(p+1);let y=0,s0=0;for(let i=0;i<=p;i++){const z=Math.random()*2-1;y+=(z-y)*soft;b[i]=y;s0+=y}s0/=p+1;for(let i=0;i<=p;i++)b[i]-=s0;const loss=Math.pow(.001,1/(f*len*1.25));let j=0,pr=0,mx=0;for(let i=0;i<n;i++){const a=b[j],c=b[(j+1)%(p+1)],v=(a*(1-fr)+c*fr);d[i]=a;b[j]=(v*.5+pr*.5)*loss;pr=v;j=(j+1)%(p+1);mx=Math.max(mx,Math.abs(a))}for(let i=0;i<n;i++){d[i]/=mx||1;if(i>n-800)d[i]*=(n-i)/800;if(i<40)d[i]*=i/40}return str[k]=d}
// ==== ONE TUNE, written into a loop of sound. calm: the quiet version, lute alone, for when the tavern is closed
const ready_={};function song(i,calm){const key=i+(calm?'c':'');return ready_[key]=ready_[key]||make(i,calm).catch(e=>{delete ready_[key];throw e})}
async function make(i,calm){const T=TUNES[i],R=32000,u=T.u*(calm?1.22:1),bars=[...T.a,...T.a,...T.b,...T.b],ch=[T.ca,T.ca,T.cb,T.cb].join(' ').split(' ').map(chord),L=Math.round(bars.length*T.n*u*R),tail=R*2.5|0,O=window.OfflineAudioContext||window.webkitOfflineAudioContext,o=new O(2,L+tail,R);
 const mix=o.createGain(),wet=o.createGain(),cv=o.createConvolver(),lp=o.createBiquadFilter();lp.type='lowpass';lp.frequency.value=4200;lp.Q.value=.2;mix.connect(lp).connect(o.destination);{const n=R*1.3|0,b=o.createBuffer(2,n,R);for(let c=0;c<2;c++){const d=b.getChannelData(c);let y=0;for(let j=0;j<n;j++){y+=((Math.random()*2-1)-y)*.4;d[j]=y*Math.pow(1-j/n,3)}}cv.buffer=b}wet.gain.value=.55;wet.connect(cv).connect(lp);
 const bf={};const P=(t,m,v,pan,len=1.8,soft=.5)=>{const f=hz(m),k=m+'|'+len+soft;let b=bf[k];if(!b){const d=pluck(R,f,len,soft);b=bf[k]=o.createBuffer(1,d.length,R);b.copyToChannel(d,0)}const s=o.createBufferSource(),g=o.createGain(),p=o.createStereoPanner?o.createStereoPanner():o.createGain();s.buffer=b;g.gain.value=v;if(p.pan)p.pan.value=pan;s.connect(g).connect(p);p.connect(mix);p.connect(wet);s.start(Math.max(0,t))};
 const flute=(t,m,len,v)=>{const g=o.createGain(),f=hz(m),a=o.createOscillator(),b=o.createOscillator(),h=o.createGain(),l=o.createOscillator(),d=o.createGain();a.type='sine';b.type='triangle';a.frequency.value=f;b.frequency.value=f*2;h.gain.value=.11;l.frequency.value=5.1;d.gain.setValueAtTime(0,t);d.gain.linearRampToValueAtTime(len>.35?f*.0055:0,t+Math.min(.5,len));l.connect(d);d.connect(a.frequency);a.connect(g);b.connect(h).connect(g);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.055);g.gain.setValueAtTime(v*.92,t+Math.max(.06,len-.07));g.gain.linearRampToValueAtTime(0,t+len+.05);g.connect(mix);g.connect(wet);for(const x of[a,b,l]){x.start(t);x.stop(t+len+.1)}};
 const nb=o.createBuffer(1,R,R);{const d=nb.getChannelData(0);for(let j=0;j<R;j++)d[j]=Math.random()*2-1}
 const drum=(t,v,lo=78)=>{const a=o.createOscillator(),g=o.createGain();a.frequency.setValueAtTime(lo*1.7,t);a.frequency.exponentialRampToValueAtTime(lo,t+.06);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.28);a.connect(g);g.connect(mix);g.connect(wet);a.start(t);a.stop(t+.3)},shake=(t,v)=>{const s=o.createBufferSource(),f=o.createBiquadFilter(),g=o.createGain();s.buffer=nb;f.type='bandpass';f.frequency.value=3600;f.Q.value=.8;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+.075);s.connect(f).connect(g).connect(mix);s.start(t,(t*7.3)%.8,.09)},bell=(t,m,v)=>{for(const[q,z,d]of[[1,1,1.6],[3.01,.22,.7]]){const a=o.createOscillator(),g=o.createGain();a.frequency.value=hz(m)*q;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*z,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+d);a.connect(g);g.connect(mix);g.connect(wet);a.start(t);a.stop(t+d+.02)}};
 const late=()=>.004+Math.random()*.009;
 bars.forEach((x,bi)=>{const part=bi/8|0,t0=bi*T.n*u,c=ch[bi],last=bi%8===7;let e=0;
  // what goes underneath
  const roll=(t,v)=>c.t.forEach((m,j)=>P(t+j*.016+late(),m,v*(1-j*.08),-.28,1.4,.34));
  if(T.n===6&&i===0){P(t0,c.b,.5,0,1.6,.2);P(t0+3*u,c.b+7,.33,0,1.2,.2);if(!calm||bi%2===0){roll(t0+2*u,.13);roll(t0+5*u,.15)}}
  else if(T.n===6){P(t0,c.b,.48,0,2,.2);roll(t0+2*u,.14);roll(t0+4*u,.12)}
  else{P(t0,c.b,.5,0,1.5,.22);P(t0+4*u,c.b+7,.36,0,1.3,.22);roll(t0+2*u,.13);roll(t0+6*u,.13)}
  if(!calm){if(i===0){drum(t0,.32);drum(t0+3*u,.2);if(part)[2,5].forEach(k=>shake(t0+k*u,.05))}if(i===1){drum(t0,.2,66);if(part>1)shake(t0+4*u,.035)}if(i===2&&part)[0,2,4].forEach((k,j)=>shake(t0+k*u,j?.02:.04));if(i===3){drum(t0,.3,70);drum(t0+3*u,.14,70);drum(t0+4*u,.22,70);if(part)[2,6].forEach(k=>shake(t0+k*u,.05))}}
  // the melody: lute first, then the flute joins in
  for(const y of x.split(' ')){const[q,l]=y.split(':'),m=note(q),t=t0+e*u,len=l*u,ac_=e===0?1.08:.94;e+=+l;const wind=!calm&&(part===1||part===3);
   if(i===2&&!wind)bell(t+late(),m,.15*ac_);P(t+late(),m,(i===2&&!wind?.12:wind?.15:.34)*ac_,.2,2,.55);if(wind)flute(t,m,len*.94,i===2?.1:.125);
   // a second voice, a third or so below and inside the chord, the last time around
   if(part===3&&+l>1&&!calm){let h=m-3;const pc=c.t.map(z=>z%12);while(!pc.includes(h%12))h--;P(t+late()+.01,h,.14,-.05,1.6,.5)}}});
 const b=await new Promise((z,r)=>{o.oncomplete=e=>z(e.renderedBuffer);o.onerror=r;const p=o.startRendering();p?.then&&p.then(z,r)});
 // the end rings into the beginning, so the loop has no seam
 let mx=0;const out_=[0,1].map(k=>{const d=b.getChannelData(k),q=d.slice(0,L);for(let j=0;j<tail;j++)q[j]+=d[L+j];for(let j=0;j<L;j+=3)mx=Math.max(mx,Math.abs(q[j]));return q});for(const q of out_)for(let j=0;j<L;j++)q[j]*=.82/mx;return{R,L,d:out_}}
// ==== PLAYING IT
let bus=null,sfx=null,cur=null,want=null,tok=0;
function setup(){if(!ready())return false;if(bus&&bus.context===ac)return true;cur=null;const l=ac.createDynamicsCompressor(),f=ac.createBiquadFilter(),top=ac.createGain();top.gain.value=.9;bus=ac.createGain();bus.gain.value=1;sfx=ac.createGain();sfx.gain.value=1;f.type='lowpass';f.frequency.value=6400;l.threshold.value=-16;l.ratio.value=4;l.attack.value=.004;l.release.value=.2;sfx.connect(f).connect(l);bus.connect(l);l.connect(top).connect(ac.destination);return true}
const ramp=(g,v,t)=>{const n=ac.currentTime;g.gain.cancelScheduledValues(n);g.gain.setValueAtTime(g.gain.value,n);g.gain.linearRampToValueAtTime(v,n+t)};
function drop_(t=.6){const c=cur;cur=null;if(!c||c.g.context!==ac||ac.state==='closed')return;try{ramp(c.g,0,t);c.s.stop(ac.currentTime+t+.05)}catch{}}
// music(place, calm): plays that one and lets the other fade. music(null): silence
async function music(i,calm,vol=1){const k=i===null?null:i+(calm?'c':'');want=i===null?null:{i,calm,vol,k};const me=++tok;if(k===null)return drop_();if(!setup())return;if(cur&&cur.k===k&&cur.g.context===ac){level(vol);return}drop_(.9);let d;try{d=await song(i,calm)}catch(e){console.warn(e);return}if(me!==tok||!setup())return;if(cur)drop_(.3);
 const b=ac.createBuffer(2,d.L,d.R);d.d.forEach((q,c)=>b.copyToChannel(q,c));const s_=ac.createBufferSource(),g=ac.createGain();s_.buffer=b;s_.loop=true;g.gain.value=0;s_.connect(g).connect(bus);s_.start();cur={k,s:s_,g,v:calm?.2:.24};level(vol,1.4);for(const q of Object.keys(ready_))if(q!==k&&q!==i+'c'&&q!==''+i)delete ready_[q]}
function level(v,t=.35){if(want)want.vol=v;if(cur&&cur.g.context===ac)ramp(cur.g,cur.v*v,t)}
// if the sound was off, or the phone took it away, it comes back with the next tap
const again=()=>{if(want&&(!cur||cur.g.context!==ac))music(want.i,want.calm,want.vol)};
// ==== THE NOISES
const T_=(at=0)=>ac.currentTime+at;
const tone=(f,at,len,v,type='sine',to,atk=.005)=>{const t=T_(at),o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+atk);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g).connect(sfx);o.start(t);o.stop(t+len+.03)};
const air=(at,len,v,f0,f1=f0,q=1,atk=.01)=>{const t=T_(at),n=noise(),f=ac.createBiquadFilter(),g=ac.createGain();f.type='bandpass';f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+len);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+atk);g.gain.exponentialRampToValueAtTime(.0001,t+len);n.connect(f).connect(g).connect(sfx);n.loop=true;n.start(t,Math.random()*.7);n.stop(t+len+.03)};
const ding=(f,at,v,len=1)=>{for(const[m,a,l]of[[1,1,1],[2.76,.32,.55],[5.4,.12,.25]])tone(f*m,at,len*l,v*a,'sine',0,.002)},clink=(at,v,f=2300)=>{tone(f,at,.11,v,'sine',0,.001);tone(f*1.52,at,.07,v*.6,'sine',0,.001);tone(f*2.31,at,.04,v*.35,'sine',0,.001)},coin=(at,v,f=3100)=>{tone(f,at,.2,v,'sine',0,.001);tone(f*1.34,at+.012,.26,v*.7,'sine',0,.001)},thud=(at,v,f=110)=>{tone(f*1.6,at,.13,v,'sine',f*.7,.003);air(at,.05,v*.5,f*5,f*3,.8,.002)},lute=(at,m,v,len=1.3)=>{const d=pluck(32000,hz(m),len,.55),b=ac.createBuffer(1,d.length,32000);b.copyToChannel(d,0);const s_=ac.createBufferSource(),g=ac.createGain();s_.buffer=b;g.gain.value=v;s_.connect(g).connect(sfx);s_.start(T_(at))};
// Everybody has a voice: how deep it is, and the shape of the mouth
const VOICE={goblin:[330,950,2500],elf:[262,700,1900],wizard:[138,520,1300],dwarf:[122,600,1150],mush:[420,800,2700],hag:[235,1050,2300],orc:[84,480,980],fairy:[520,1100,3000],wolf:[150,650,1500],vamp:[118,430,1250],drake:[92,560,1400]};
function say(k,how,at=0,v=.16){if(k==='skel'){const n=how==='mad'?7:4;for(let i=0;i<n;i++){air(at+i*.055,.03,v*.9,how==='ask'?1500+i*180:1700-i*110,0|1200,5,.001);tone(560+((i*137)%240),at+i*.055,.035,v*.25,'triangle',0,.001)}return}
 const[f,a,b]=VOICE[k]||VOICE.elf,r=.95+Math.random()*.1,S=how==='ask'?[[0,.11,1,1.08],[.14,.2,1.12,1.42]]:how==='joy'?[[0,.1,1.2,1.35],[.12,.1,1.35,1.5],[.24,.2,1.5,1.25]]:how==='hi'?[[0,.17,1.18,1]]:[[0,.16,1,.9],[.2,.34,.95,.66]];
 for(const[s_,l,p,q]of S){const t=T_(at+s_),o=ac.createOscillator(),g=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(f*r*p,t);o.frequency.exponentialRampToValueAtTime(f*r*q,t+l);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.025);g.gain.setValueAtTime(v,t+l*.6);g.gain.exponentialRampToValueAtTime(.0001,t+l);for(const[z,w,Q]of[[a,1,4],[b,.35,6]]){const m=ac.createBiquadFilter(),y=ac.createGain();m.type='bandpass';m.frequency.value=z*(how==='mad'?.85:1);m.Q.value=Q;y.gain.value=w*1.700;o.connect(m).connect(y).connect(g)}
  if(how==='mad'){const l_=ac.createOscillator(),d=ac.createGain(),am=ac.createGain();l_.frequency.value=27;d.gain.value=.4;am.gain.value=.6;l_.connect(d).connect(am.gain);g.connect(am).connect(sfx);l_.start(t);l_.stop(t+l)}else g.connect(sfx);o.start(t);o.stop(t+l+.02)}}
const who=p=>p?.m[0].t;let stepN=0;
const FX={
 come:p=>{air(0,.22,.05,420,700,3,.06);ding(1568,.1,.055,.7);ding(2093,.2,.04,.8);say(who(p),'hi',.42,.075)},
 pick:p=>{thud(0,.05,180);say(who(p),'hi',.02,.1)},drop:()=>thud(0,.06,140),ok:()=>{tone(620,0,.06,.05,'triangle',780,.002)},
 seat:()=>{air(0,.1,.06,900,600,2)},sit:()=>{air(0,.13,.09,520,330,2.500);thud(.1,.16,120)},
 call:p=>say(who(p),'ask',0,.17),
 order:()=>{for(let i=0;i<4;i++)air(i*.075,.05+.02*(i%2),.085,2600+(i%2)*900,3400-(i%2)*900,2.200,.012);clink(.34,.03,1700)},
 fire:()=>{thud(0,.08,150);air(.05,.55,.05,3800,2600,.7,.05)},
 bell:()=>{ding(2217,0,.1,1.3);ding(2217,.13,.07,1.1)},
 take:()=>{clink(0,.075);thud(.01,.05,200)},
 serve:n=>{thud(0,.12,160);clink(.03,.06,2000);for(let i=0;i<(n||1);i++){lute(.1+i*.09,74+i*3,.16);lute(.17+i*.09,78+i*3,.13)}},
 wipe:()=>{air(0,.15,.2,900,1700,1.400,.05);air(.17,.16,.19,1600,850,1.400,.05)},
 clean:tip=>{clink(0,.05,1500);const n=Math.min(8,2+(tip/9|0));for(let i=0;i<n;i++)coin(.06+i*.052+Math.random()*.018,.06*(1-i*.05),2700+((i*523)%900))},
 love:()=>[62,66,69,74,78,81,86].forEach((m,i)=>lute(i*.06,m,.13,1.500)),
 munch:()=>{air(0,.05,.07,1400,900,1.500,.004);air(.13,.05,.06,1200,800,1.500,.004)},
 mad:p=>{say(who(p),'mad',0,.24);thud(.5,.13,95);thud(.68,.13,88)},slam:()=>{thud(0,.22,70);air(0,.16,.1,300,160,.8,.002)},
 low:p=>say(who(p),'mad',0,.07),full:()=>{clink(0,.05,1300);clink(.09,.05,1150)},empty:()=>tone(300,0,.09,.05,'triangle',240),cooking:()=>air(0,.3,.05,3600,2600,.7,.03),there:()=>ding(2217,0,.07,.8),wrong:()=>{tone(300,0,.12,.07,'triangle',250);tone(240,.13,.2,.07,'triangle',190)},
 hit:()=>{[62,66,69,74].forEach((m,i)=>lute(i*.07,m,.2));[74,78,81,86].forEach(m=>lute(.36,m,.14,1.800));ding(1760,.36,.05,1.500)},
 closed:()=>{for(const i of[0,1,2]){ding(392,i*.62,.15,1.700);ding(588,i*.62,.05,1.200)}},
 bin:()=>{thud(0,.14,90);for(let i=0;i<3;i++)clink(.03+i*.06,.045,900+i*230)},poof:()=>air(0,.3,.07,900,2400,.9,.03),
 buy:()=>{for(let i=0;i<4;i++)coin(i*.05,.06,2600+i*190);ding(1319,.22,.08,1.200);[67,71,74,79].forEach((m,i)=>lute(.26+i*.05,m,.15))},
 wear:()=>{air(0,.28,.07,1200,3200,.9,.1);[79,83,86,91].forEach((m,i)=>ding(hz(m),.12+i*.07,.035,.7))},
 doors:()=>{air(0,.35,.06,260,520,4,.1);thud(.3,.16,80);ding(1568,.36,.06,.9);ding(2093,.46,.045,1)},
 cast:k=>{if(k==='calm'){[74,78,81,86,90].forEach((m,i)=>{lute(i*.07,m,.15,1.600);ding(hz(m+12),i*.07,.018,.9)});air(0,.7,.035,900,2600,.8,.25)}if(k==='flare'){air(0,.7,.17,300,2400,.7,.12);thud(.02,.16,80);ding(2217,.35,.07,1);ding(2489,.48,.06,1)}if(k==='dash'){air(0,.5,.12,500,4200,1.200,.2);[69,74,78,81,86].forEach((m,i)=>lute(i*.045,m,.14,.9))}},
 nospell:()=>tone(300,0,.1,.05,'triangle',240),vip:()=>{[[62,0],[62,.13],[62,.22],[69,.34],[74,.34],[78,.34]].forEach(([m,t])=>lute(t,m,.2,1.600));ding(1760,.34,.05,1.400)},broke:()=>{tone(392,0,.14,.05,'triangle',330);tone(311,.12,.22,.05,'triangle',262)},lucky:()=>[2600,2900,3200,3500,3900].forEach((f,i)=>coin(.1+i*.07,.06,f)),chain:n=>{ding(hz(79+Math.min(9,n)),0,.045,.6);ding(hz(83+Math.min(9,n)),.06,.03,.6)},
 star:i=>{lute(0,[74,78,81][i],.24);ding(hz([86,90,93][i]),.01,.06,1)},
 win:()=>{[[50,57,62,66],[55,59,62,67],[57,61,64,69],[50,57,62,66,69,74]].forEach((c,i)=>c.forEach((m,j)=>lute([0,.3,.6,.95][i]+j*.018,m,.17,1.900)));[[74,0],[76,.15],[79,.3],[78,.6],[81,.95]].forEach(([m,t])=>lute(t,m,.2,1.600))},
 lose:()=>[[69,0],[67,.28],[65,.56],[62,.9]].forEach(([m,t])=>{lute(t,m,.2,1.600);lute(t+.01,m-12,.16,1.600)}),
 step:()=>{stepN++;thud(0,stepN%2?.03:.024,stepN%2?190:165)}};
// Not two of the same at the same instant
const lastAt={};function fx(k,...a){if(!FX[k]||!setup())return;const n=performance.now();if(n-(lastAt[k]||-1e9)<45)return;lastAt[k]=n;try{FX[k](...a)}catch(e){console.warn(e)}}
return{music,level,again,fx,song,pluck,FX,TUNES,chord,note,say:(k,h)=>setup()&&say(k,h),get on(){return!!cur},get ctx(){return[bus,sfx]}}})();
