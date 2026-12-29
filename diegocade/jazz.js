// A small band for the poker room, playing live: upright bass, brushes, finger snaps, a vibraphone and a shy saxophone.
// The tune is made up as it goes, so it never comes back the same way.
const Jazz=(()=>{
const BPM=112,B=60/BPM,SW=.64; // a slow walk, with the second half of each beat a little late
// The song, one chord for each bar: root (half steps from C) and kind
const A=[[0,'m6'],[0,'m6'],[8,'7'],[7,'7'],[0,'m6'],[5,'m7'],[2,'h'],[7,'7']],C=[[5,'m7'],[10,'7'],[3,'M7'],[8,'M7'],[2,'h'],[7,'7'],[0,'m6'],[7,'7']];
const SONG=[...A,...A.slice(0,7),[0,'m6'],...C,...A.slice(0,7),[0,'m6']];
const KIND={m6:[0,3,7,9],m7:[0,3,7,10],'7':[0,4,7,10],M7:[0,4,7,11],h:[0,3,6,10]};
// Little sentences for the melody: [beat, half steps from middle C, length]. They answer each other, with a lot of air between them
const SAY=[
 [[1.5,15,1.1],[2.7,14,.3],[3,13,.3],[3.5,12,.9]],[[.5,7,.25],[1,10,.25],[1.5,12,1.6]],[[2,19,.3],[2.5,17,.3],[3,15,.3],[3.5,12,.3],[4.5,10,1.4]],[[0,12,.2],[1,12,.2],[1.5,15,.3],[2,14,.3],[2.5,11,1.3]],
 [[1,8,.3],[1.5,12,.3],[2,15,.3],[2.5,18,.35],[3,17,1.3]],[[.5,17,.3],[1,15,.3],[1.5,14,.25],[2,12,.25],[2.5,8,.3],[3,7,1.4]],[[2.5,3,.25],[3,7,.25],[3.5,12,.25],[4,11,.25],[4.5,14,1]],[[1,19,.9],[2.5,18,.25],[3,17,.25],[3.5,14,.9]],
 [[0,15,.2],[.5,14,.2],[1,12,.2],[2.5,15,.2],[3,14,.2],[3.5,12,1.1]],[[1.5,20,1],[2.7,19,.3],[3,15,.3],[3.5,14,.3],[4.5,12,1.2]]];
const VIB=[[[.5,24,.4],[1,22,.4],[1.5,19,.8]],[[2,15,.3],[2.5,19,.3],[3,22,.3],[3.5,24,1]],[[0,19,.3],[.5,20,.3],[1,19,.3],[2.5,15,1]],[[1,27,.8],[2,26,.3],[2.5,24,.3],[3,20,.8]]];
let bus=null,wet=null,on=false,timer=0,at=0,bar_=0,chorus=0,low=0,hushed=1;const hz=n=>261.63*2**(n/12);
function setup(){if(bus&&bus.context===ac)return;const lp=ac.createBiquadFilter(),l=ac.createDynamicsCompressor();bus=ac.createGain();bus.gain.value=0;lp.type='lowpass';lp.frequency.value=5200;l.threshold.value=-18;l.ratio.value=4;bus.connect(lp).connect(l).connect(ac.destination);
 // the sound of a small club: a short, dark echo
 const n=ac.sampleRate*1.5|0,ir=ac.createBuffer(2,n,ac.sampleRate);for(let k=0;k<2;k++){const d=ir.getChannelData(k);let y=0;for(let i=0;i<n;i++){y=y*.72+(Math.random()*2-1)*.28;d[i]=y*Math.pow(1-i/n,3.2)}}const c=ac.createConvolver();c.buffer=ir;wet=ac.createGain();wet.gain.value=.5;wet.connect(c).connect(bus)}
const env=(t,a,v,len,rel=.05)=>{const g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.setValueAtTime(v,t+Math.max(a,len-rel));g.gain.exponentialRampToValueAtTime(.0001,t+len);return g};
function wire(node,send=.25){node.connect(bus);const w=ac.createGain();w.gain.value=send;node.connect(w).connect(wet)}
// Upright bass: a round tone that is plucked and dies away, with a hint of string
function bass(t,n,len,v=.3){const f=hz(n),g=ac.createGain(),lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(1500,t);lp.frequency.exponentialRampToValueAtTime(430,t+.3);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(v*.45,t+len*.6);g.gain.exponentialRampToValueAtTime(.0001,t+len);
 for(const[k,type,a]of[[1,'triangle',.62],[2,'sine',.55],[3,'triangle',.3],[4,'sine',.12]]){const o=ac.createOscillator(),q=ac.createGain();o.type=type;o.frequency.setValueAtTime(f*k*.985,t);o.frequency.exponentialRampToValueAtTime(f*k,t+.05);q.gain.value=a;o.connect(q).connect(lp);o.start(t);o.stop(t+len+.05)}lp.connect(g);wire(g,.06)}
function air(t,len,type,f,q,v,send=.15,a=.004){const n=noise(),b=ac.createBiquadFilter(),g=ac.createGain();b.type=type;b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+len);n.loop=true;n.connect(b).connect(g);wire(g,send);n.start(t,Math.random()*.7);n.stop(t+len+.03)}
const snap=(t,v=.2)=>{air(t,.05,'bandpass',2100,2.2,v,.5,.002);air(t+.004,.09,'bandpass',1150,4,v*.5,.4,.002)},ride=(t,v)=>{air(t,.2,'highpass',4600,.7,v,.1,.003)},brush=(t,len,v)=>air(t,len,'bandpass',2600,.6,v,.1,len*.45);
function vibe(t,n,len,v=.055){const f=hz(n),g=ac.createGain(),tr=ac.createGain(),lfo=ac.createOscillator(),d=ac.createGain();lfo.frequency.value=5.2;d.gain.value=.28;tr.gain.value=.72;lfo.connect(d).connect(tr.gain);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+len+.9);
 for(const[k,a]of[[1,1],[4,.16]]){const o=ac.createOscillator(),q=ac.createGain();o.frequency.value=f*k;q.gain.setValueAtTime(a,t);if(k>1)q.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(q).connect(g);o.start(t);o.stop(t+len+1)}g.connect(tr);wire(tr,.5);lfo.start(t);lfo.stop(t+len+1)}
// The saxophone stays far from the microphone: soft, breathy, with a late vibrato and a little slide into each note
function sax(t,n,len,v=.085){const f=hz(n),o=ac.createOscillator(),o2=ac.createOscillator(),lp=ac.createBiquadFilter(),g=env(t,.045,v,len+.06,.09),lfo=ac.createOscillator(),d=ac.createGain();o.type='sawtooth';o2.type='triangle';for(const x of[o,o2]){x.frequency.setValueAtTime(f*.965,t);x.frequency.exponentialRampToValueAtTime(f,t+.07)}
 lfo.frequency.value=5.1;d.gain.setValueAtTime(0,t);d.gain.linearRampToValueAtTime(len>.5?f*.009:0,t+Math.max(.2,len*.7));lfo.connect(d);d.connect(o.frequency);d.connect(o2.frequency);lp.type='lowpass';lp.Q.value=1.4;lp.frequency.setValueAtTime(700,t);lp.frequency.linearRampToValueAtTime(1500,t+.1);lp.frequency.linearRampToValueAtTime(850,t+len);
 const q=ac.createGain();q.gain.value=.55;o.connect(q).connect(lp);o2.connect(lp);lp.connect(g);wire(g,.55);for(const x of[o,o2,lfo]){x.start(t);x.stop(t+len+.12)}air(t,Math.min(.16,len),'bandpass',1700,1,v*.12,.4,.03)}
const when=(t,b)=>t+(Math.floor(b)+(b%1>.4&&b%1<.6?SW:b%1))*B,R=()=>Math.random(),pick=a=>a[Math.floor(R()*a.length)];
// One bar of music
function play_(t,i,n){const[r,k]=SONG[i],[r2]=SONG[(i+1)%32],K=KIND[k],form=n%4,last=i%8===7;
 // the bass walks: home, a step or two, and then it creeps up on the next chord
 const home=x=>{while(x>-15)x-=12;while(x<-28)x+=12;return x},b0=home(r),to=home(r2),up=R()<.5;let line=[b0,b0+(up?K[1]:K[2]-12<-8?K[2]-12+0:K[2]),b0+(up?K[2]:K[1]),to+(R()<.6?-1:1)];line=line.map(x=>{while(x<-29)x+=12;while(x>-10)x-=12;return x});
 if(form===3&&i%4<2&&i<16){bass(when(t,0),b0,B*1.6);bass(when(t,2.5),b0+K[2]-12<-29?b0+K[2]:b0+K[2]-12,B*.8,.28)}else line.forEach((x,j)=>{bass(when(t,j),x,B*.98,j%2?.3:.35);if(R()<.07)bass(when(t,j+.5),x,B*.3,.18)});
 snap(when(t,1),.95);snap(when(t,3),1.1);for(const x of[0,1,1.5,2,3,3.5])ride(when(t,x),x%2?.12:.075);for(const x of[0,2])brush(when(t,x),B*1.25,.11);if(last&&R()<.6){air(when(t,3.5),.12,'bandpass',420,1.5,.3);air(when(t,3.75),.14,'bandpass',300,1.5,.34)}
 // quiet chords, a little off the beat
 if(form!==3||i>15)for(const x of pick([[1.5],[.5,2.5],[3.5],[1.5,3],[2.5]])){const top=[K[1],K[3],K[1]+12+(R()<.3?2:0)];for(const y of top){let z=r+y;while(z>14)z-=12;while(z<1)z+=12;vibe(when(t,x),z,B*(R()<.4?1.1:.35),.045)}}
 // the melody: the saxophone tells it, the vibraphone answers, and sometimes nobody says anything
 if(form<3||i>23){const turn=i%4,fit=l=>l.map(([b,x,d])=>[b,settle_(x,r,K),d]);if(turn===0||turn===2&&R()<.55)for(const[b,x,d]of fit(pick(SAY)))(form===1?vibe:sax)(when(t,b),x-(form===1?0:12)*(R()<0?1:0),d*B,form===1?.11:.125);else if(turn===3&&R()<.6)for(const[b,x,d]of fit(pick(VIB)))vibe(when(t,b),x,d*B,.085)}}
// A long note has to belong to the chord, so it slides to the nearest one that does
let was=0;function settle_(x,r,K){was=x;const ok=y=>K.includes(((y-r)%12+12)%12),scale=[0,2,3,5,7,8,10,11,6];if(ok(x))return x;for(const d of[-1,1,-2,2])if(ok(x+d))return x+d;return scale.includes(((x%12)+12)%12)?x:x-1}
function pump(){if(!on||!ready())return;setup();if(at<ac.currentTime-.2)at=ac.currentTime+.12;while(at<ac.currentTime+1.1){play_(at,bar_,chorus);at+=4*B;if(++bar_===32){bar_=0;chorus++}}}
const level=()=>.5*hushed;
function start(){if(on||!s.poker?.mus||s.mute)return;on=true;const go=()=>{if(!on||!ready())return;setup();at=ac.currentTime+.15;bus.gain.cancelScheduledValues(ac.currentTime);bus.gain.setValueAtTime(Math.max(.0001,bus.gain.value),ac.currentTime);bus.gain.linearRampToValueAtTime(level(),ac.currentTime+1.6);pump()};clearInterval(timer);timer=setInterval(()=>{if(!bus||bus.context!==ac){if(ready()&&ac.state==='running')go();return}pump()},220);go()}
function stop(){if(!on)return;on=false;clearInterval(timer);if(bus&&ac&&bus.context===ac){const t=ac.currentTime,g=bus;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(0,t+.5);bus=null;setTimeout(()=>{try{g.disconnect()}catch{}},2500)}}
// Quieter for a moment, when something big happens at the table
function duck(ms){if(!bus||!on||!ready())return;const t=ac.currentTime;bus.gain.cancelScheduledValues(t);bus.gain.setValueAtTime(bus.gain.value,t);bus.gain.linearRampToValueAtTime(.16,t+.25);bus.gain.setValueAtTime(.16,t+ms/1000);bus.gain.linearRampToValueAtTime(level(),t+ms/1000+1.4)}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(on){stop();low=1}}else if(low){low=0;start()}});
return{start,stop,duck,get on(){return on},bar:play_,setup,SONG,B,render:(t,n,c)=>{for(let i=0;i<n;i++)play_(t+i*4*B,i%32,c+Math.floor(i/32))},vol:v=>{bus.gain.value=v}}})();
