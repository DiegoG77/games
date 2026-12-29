// How the cats stand, sit, sleep and move. A pose only says where the body, the head and the paws want to be; every joint glides there by itself.
(()=>{const{Cat,lerp,clamp,ease,bell,RD}=Cat3D,PI=Math.PI;
// h height of the hips, p nose up (-) or down (+), r roll, cp and cy bend of the chest, hd head [down, side, tilt], f the four paws [x,y,z,tilt], tl tail [lift, curl, side], er ears [back, out], z slide forward
const S=d=>{const fz=d.bl*.6,bz=-d.bl*.72,x=d.sx;return[[-x,0,fz,0],[x,0,fz,0],[-x,0,bz,0],[x,0,bz,0]]};
const P={
stand:(d,t)=>({h:d.hB-.02,p:0,f:S(d),tl:[1.05,.16,0]}),
sit:(d,t)=>{const f=S(d),b=d.bl;return{h:d.rb*.86,p:-.86,z:-b*.12,cp:.28,f:[[-d.sx*.62,0,b*.42,0],[d.sx*.62,0,b*.42,0],[-d.sx*1.5,0,-b*.12,0],[d.sx*1.5,0,-b*.12,0]],tl:[-.52,.1,.62]}},
loaf:(d,t)=>({h:d.rb*.84,p:.02,f:[[-d.sx*.5,0,d.bl*.92,0],[d.sx*.5,0,d.bl*.92,0],[-d.sx*1.3,0,-d.bl*.3,0],[d.sx*1.3,0,-d.bl*.3,0]],hdy:-.03,tl:[-.3,.06,.75]}),
nap:(d,t)=>({h:d.rb*.8,p:.08,r:.24,cy:.62,cp:.12,f:[[.1,0,d.bl*.72,0],[.3,0,d.bl*.6,0],[.02,0,-d.bl*.2,0],[.26,0,-d.bl*.28,0]],hd:[.34,.5,.3],hdy:-.1,tl:[-.36,.02,-.95],e:'shut',er:[.12,.14]}),
flop:(d,t)=>({h:d.rb*.9,p:0,r:1.42,f:[[.34,.1,d.bl*.72,.6],[.36,.26,d.bl*.95,.6],[.34,.08,-d.bl*.62,.6],[.36,.24,-d.bl*.4,.6]],hd:[-.05,.15,.75],hdy:-.05,tl:[.1,.1,.5]}),
belly:(d,t)=>{const w=Math.sin(t*5.2)*.03;return{h:d.rb*.94,p:0,r:2.78,f:[[-.13,d.rb*1.9+w,d.bl*.5,1.9],[.1,d.rb*1.95-w,d.bl*.56,1.9],[-.17,d.rb*1.75-w,-d.bl*.72,1.5],[.13,d.rb*1.75+w,-d.bl*.72,1.5]],hd:[-.2,.25,2.25],hdy:.02,tl:[.1,.1,.4],e:'happy',m:'smile'}},
beg:(d,t)=>({h:d.rb*.95,p:-1.32,z:-d.bl*.1,cp:.12,f:[[-d.sx*.72,d.hB+.18,d.bl*.42,1.1],[d.sx*.72,d.hB+.18,d.bl*.42,1.1],[-d.sx*1.35,0,-d.bl*.22,0],[d.sx*1.35,0,-d.bl*.22,0]],tl:[-.4,.1,.35]}),
crouch:(d,t)=>({h:d.hB*.78,p:.26,r:Math.sin(t*15)*.07,sx:Math.sin(t*15)*.018,f:[[-d.sx*1.05,0,d.bl*1.05,0],[d.sx*1.05,0,d.bl*1.05,0],[-d.sx,0,-d.bl*.5,0],[d.sx,0,-d.bl*.5,0]],hdy:-.06,tl:[.35,-.05,Math.sin(t*9)*.3],er:[0,-.1]}),
stretch:(d,t)=>({h:d.hB*1.08,p:.5,f:[[-d.sx*1.1,0,d.bl*1.55,0],[d.sx*1.1,0,d.bl*1.55,0],[-d.sx,0,-d.bl*.8,0],[d.sx,0,-d.bl*.8,0]],hd:[-.28,0,0],hdy:-.07,tl:[1.25,.12,0],e:'happy'}),
eat:(d,t)=>({h:d.hB-.03,p:.3,f:S(d).map((q,i)=>i<2?[q[0]*1.15,0,q[2]+.03,0]:q),hd:[.72+Math.sin(t*9)*.09,0,0],hdy:-.17,tl:[.5,.16,Math.sin(t*1.7)*.25]}),
hold:(d,t)=>({h:.02,p:-1.05,f:[[-.1,d.hB*.9,d.bl*.9,.9],[.1,d.hB*.9,d.bl*.9,.9],[-.12,-.02,.14,.7],[.12,-.02,.14,.7]],tl:[-1,.1,.1]})};
Cat3D.P=P;const D=(a,b,k,dt)=>a+(b-a)*(1-Math.exp(-k*dt));
const q1=()=>new THREE.Quaternion();let Q=null;const tmp=()=>Q=Q||{a:q1(),b:q1(),c:q1(),e:new THREE.Euler(),v:new THREE.Vector3(),w:new THREE.Vector3(),dn:new THREE.Vector3(0,-1,0),m:new THREE.Matrix4()};
// Short actions laid over a pose. Each gets k from 0 to 1 and changes the goal
const A={
hop:{t:.5,f:(k,o)=>{o.up=bell(k)*.34;o.sq=k<.14||k>.88?-.1:.06;for(const q of o.f)q[1]+=bell(k)*.05}},
pounce:{t:.62,f:(k,o,c)=>{o.up=bell(k)*.42;o.p=lerp(-.55,.45,k);o.f[0][2]+=.16;o.f[1][2]+=.16;o.f[0][1]+=bell(k)*.12;o.f[1][1]+=bell(k)*.12;o.f[2][2]-=.12*bell(k);o.f[3][2]-=.12*bell(k);o.e='wide'}},
spin:{t:.95,f:(k,o,c)=>{o.yaw=ease(k)*2*PI;o.up=bell(k)*.1;o.tl=[1.2,.1,.5]}},
roll:{t:1.25,f:(k,o,c)=>{const d=c.d;o.h=d.rb*.95+bell(k)*.05;o.r=ease(k)*2*PI;o.sx=0;o.f=o.f.map((q,i)=>[q[0],d.rb*.9+(i<2?.02:0),q[2],.6]);o.raw=1;o.e='happy'}},
paw:{t:1.15,f:(k,o,c)=>{const a=ease(clamp(k*4))*ease(clamp((1-k)*4)),q=o.f[1];q[0]=lerp(q[0],c.d.sx*1.1,a);q[1]=lerp(q[1],c.d.hB+.12+Math.sin(k*30)*.012,a);q[2]=lerp(q[2],c.d.bl*.62+.3,a);q[3]=-1.15*a;o.hd=[-.1,0,-.16*a];o.e='happy';o.m='smile'}},
wave:{t:1.3,f:(k,o,c)=>{const a=ease(clamp(k*4))*ease(clamp((1-k)*4)),q=o.f[1];q[0]=lerp(q[0],c.d.sx*1.5+Math.sin(k*26)*.06,a);q[1]=lerp(q[1],c.d.hB+.3,a);q[2]=lerp(q[2],c.d.bl*.62+.16,a);q[3]=-1.2*a;o.m='smile'}},
bat:{t:.36,f:(k,o,c)=>{const a=bell(k),q=o.f[(c.t*7|0)%2];q[1]+=a*.24;q[2]+=a*.2;q[3]=-.7*a;o.e='wide'}},
reach:{t:.7,f:(k,o,c)=>{const a=bell(k);o.p-=.42*a;o.up=.06*a;for(const i of[0,1]){o.f[i][1]+=a*(c.d.hB+.3);o.f[i][2]+=a*.12;o.f[i][3]=-.9*a}o.hd=[-.55*a,0,0];o.e='wide'}},
meow:{t:.62,f:(k,o)=>{const a=bell(k);o.m=k>.12&&k<.85?'open':'calm';o.hd=[(o.hd?.[0]||0)-.16*a,o.hd?.[1]||0,o.hd?.[2]||0]}},
yawn:{t:1.7,f:(k,o)=>{const a=bell(k);o.m=k>.2&&k<.8?'open':'calm';o.e='shut';o.hd=[-.34*a,0,.08*a];o.er=[.5*a,.2*a]}},
shake:{t:.85,f:(k,o)=>{const a=bell(k)*Math.sin(k*58);o.r=(o.r||0)+a*.16;o.hd=[.12,a*.2,a*.42];o.e='shut';o.er=[.2,.3*Math.abs(a)]}},
lick:{t:1.9,f:(k,o,c)=>{const a=ease(clamp(k*5))*ease(clamp((1-k)*5)),q=o.f[1];q[1]=lerp(q[1],c.d.hB*1.02+.06,a);q[2]=lerp(q[2],c.d.bl*.62+.16,a);q[0]=lerp(q[0],.05,a);q[3]=-1.5*a;o.hd=[(.42+Math.sin(k*32)*.13)*a,.16*a,.12*a];o.e='slow';o.m=Math.sin(k*32)>-.2?'lick':'calm'}},
scratch:{t:1.2,f:(k,o,c)=>{const a=ease(clamp(k*5))*ease(clamp((1-k)*5)),q=o.f[3];q[0]=lerp(q[0],.26,a);q[1]=lerp(q[1],c.d.hB+.2+Math.sin(k*60)*.05,a);q[2]=lerp(q[2],c.d.bl*.55,a);o.hd=[.12,-.25*a,.5*a];o.e='shut'}},
startle:{t:.55,f:(k,o)=>{o.up=bell(clamp(k*1.6))*.3;o.e='wide';o.tl=[1.5,0,0];o.er=[.8,.4];o.sq=.05}},
nuzzle:{t:1.1,f:(k,o)=>{const a=bell(k);o.hd=[.1,Math.sin(k*9)*.22*a,.42*a*Math.sin(k*6)];o.e='happy'}},
bounce:{t:.9,f:(k,o)=>{o.up=Math.abs(Math.sin(k*PI*3))*.13;o.e='happy';o.m='smile';o.sq=Math.cos(k*PI*6)*.05}},
leap:{t:.5,f:(k,o,c)=>{o.p=lerp(-.6,.5,k);const b=bell(k);o.f[0][2]+=.2*b;o.f[1][2]+=.2*b;o.f[0][1]+=b*.16;o.f[1][1]+=b*.16;o.f[2][2]-=.16*b;o.f[3][2]-=.16*b;o.e='wide'}},
nod:{t:.7,f:(k,o)=>{o.hd=[Math.sin(k*PI*4)*.2,0,0]}},no:{t:.7,f:(k,o)=>{o.hd=[.05,Math.sin(k*PI*4)*.35,0]}},
dead:{t:2.1,f:(k,o,c)=>{const a=ease(clamp(k*4))*ease(clamp((1-k)*5));Object.assign(o,{h:lerp(o.h,c.d.rb*.94,a),r:lerp(o.r||0,1.5,a),p:lerp(o.p,0,a)});if(a>.5){o.f=[[.34,.1,c.d.bl*.7,.6],[.36,.27,c.d.bl*.9,.6],[.34,.08,-c.d.bl*.7,.6],[.36,.25,-c.d.bl*.55,.6]];o.hd=[0,0,1.1];o.hdy=-.08;o.e='shut';o.m=k>.35&&k<.75?'lick':'calm'}}}};
Cat3D.A=A;
Object.assign(Cat.prototype,{
 act(n,speed=1){return new Promise(z=>this.acts.push({n,k:0,s:speed/A[n].t,z}))},busy(){return this.acts.length>0},
 // feelings on the face for a while
 mood(e,m='calm',s=1.5){this.face={e,m,until:this.t+s}},
 update(dt){dt=Math.min(dt,.05);this.t+=dt;const t=this.t,d=this.d,q=tmp(),o={p:0,r:0,cp:0,cy:0,z:0,sx:0,up:0,sq:0,yaw:0,hdy:0,hd:[0,0,0],tl:[1,.15,0],er:[0,0],...P[this.pose](d,t)};o.hd=[...o.hd];o.f=o.f.map(x=>[...x]);o.tl=[...o.tl];o.er=[...o.er];
  const asleep=this.pose==='nap',v=this.vel,run=v>1.15;
  // walking: each paw swings and plants, the body bobs with it
  if(v>.04&&this.pose==='stand'){const st_=run?.62:.3+d.bl*.2,F=v/st_;this.phase+=dt*F;const w=this.phase*2*PI,off=run?[0,.12,.55,.67]:[0,.5,.75,.25],amp=st_*(run?.36:.27),lift=run?.13:.07;o.f.forEach((f,i)=>{const a=(this.phase+off[i])%1,sw=a<.4;const u=sw?a/.4:(a-.4)/.6;f[2]+=sw?lerp(-amp,amp,ease(u)):lerp(amp,-amp,u);f[1]+=sw?bell(u)*lift:0;f[3]=sw?.5*Math.sin(u*PI*1.4):0});o.up=run?Math.max(0,Math.sin(w))*.075:Math.abs(Math.sin(w))*.014;o.p+=run?Math.sin(w+.6)*.14:Math.sin(w*2)*.018;o.r+=run?0:Math.sin(w)*.035;o.tl=run?[.5,.05,0]:[1.15,.14,Math.sin(w)*.12]}
  // breath, tail and ears are never still
  const br=Math.sin(t*(asleep?1.5:2.3));o.sq+=br*(asleep?.02:.009);if(!asleep&&v<.04){o.tl[2]+=Math.sin(t*1.25)*.17+Math.sin(t*2.9)*.05}o.er[0]+=.05*br;if(t>this.tw){this.tw=t+RD(1.8,6);this.ear=[RD(0,1)<.5?0:1,.3]}if(this.ear){this.ear[1]-=dt;if(this.ear[1]<=0)this.ear=null}
  // looking at something
  if(this.look&&!asleep&&!o.noLook){q.v.copy(this.look);this.root.worldToLocal(q.v);const hx=0,hy=d.hy,hz=d.hz,dx=q.v.x-hx,dy=q.v.y-hy,dz=q.v.z-hz,y=Math.atan2(dx,dz),p=-Math.atan2(dy,Math.hypot(dx,dz));if(Math.abs(y)<2.3){o.hd[1]+=clamp(y,-1.05,1.05);o.hd[0]+=clamp(p,-.8,.55)}}else if(!asleep){o.hd[1]+=Math.sin(t*.37+this.heading)*.18;o.hd[0]+=Math.sin(t*.53)*.05}
  let e=o.e||'open',m=o.m||'calm';if(this.face.until>t){e=this.face.e;m=this.face.m}
  const a=this.acts[0];let snap=0;if(a){a.k=Math.min(1,a.k+dt*a.s);o.e=o.m=null;const e0=o.e;A[a.n].f(a.k,o,this);if(o.e)e=o.e;if(o.m)m=o.m;snap=1;if(a.k>=1){this.acts.shift();if(a.n==='spin'||a.n==='roll'){this.cur.yaw=0;this.cur.r-=a.n==='roll'?2*PI:0}a.z()}}
  if(!asleep&&e!=='shut'&&e!=='happy'&&e!=='slow'){this.blink-=dt;if(this.blink<0){e='shut';if(this.blink<-.12)this.blink=RD(1.6,5.5)}}this.setFace(e,m);
  // glide
  const c=this.cur=this.cur||{h:o.h,p:o.p,r:o.r,cp:o.cp,cy:o.cy,z:o.z,sx:0,up:0,sq:0,yaw:0,hdy:o.hdy,hd:[...o.hd],tl:[...o.tl],er:[...o.er],f:o.f.map(x=>[...x])},K=snap?22:v>.04?20:8;if(a&&(a.n==='spin'||a.n==='roll')){c.yaw=o.yaw;if(a.n==='roll')c.r=o.r}else c.yaw=D(c.yaw,0,10,dt);
  for(const k of['h','p','cp','cy','z','hdy'])c[k]=D(c[k],o[k],K*.9,dt);if(!(a&&a.n==='roll'))c.r=D(c.r,o.r,K,dt);c.sx=D(c.sx,o.sx,24,dt);c.up=D(c.up,o.up,26,dt);c.sq=D(c.sq,o.sq,16,dt);for(let i=0;i<3;i++){c.hd[i]=D(c.hd[i],o.hd[i],snap?18:7,dt);c.tl[i]=D(c.tl[i],o.tl[i],6,dt)}for(let i=0;i<2;i++)c.er[i]=D(c.er[i],o.er[i],10,dt);for(let i=0;i<4;i++)for(let j=0;j<4;j++)c.f[i][j]=D(c.f[i][j],o.f[i][j],v>.04?34:K*1.25,dt);
  this.apply(c)},
 apply(c){const d=this.d,B=this.B,q=tmp(),R=this.rest,V=q.v;
  this.root.position.y=c.up*d.S;this.root.rotation.y=c.yaw;
  B[0].position.set(R[0][0]+c.sx,c.h,R[0][2]+c.z);q.e.set(c.p,0,c.r,'ZXY');// roll around the length of the body, about its middle
  B[0].quaternion.setFromEuler(q.e);if(Math.abs(c.r)>.3){B[0].position.y=c.h}B[0].scale.set(1-c.sq*.5,1+c.sq,1-c.sq*.4);
  q.e.set(c.cp,c.cy,0,'YXZ');B[1].quaternion.setFromEuler(q.e);
  // the head keeps its own balance, whatever the body does
  q.a.copy(B[0].quaternion).multiply(B[1].quaternion).invert();q.e.set(c.hd[0],c.hd[1],c.hd[2],'YXZ');q.b.setFromEuler(q.e);B[2].quaternion.copy(q.a).multiply(q.b);B[2].position.set(R[2][0]-R[1][0],R[2][1]-R[1][1],R[2][2]-R[1][2]);if(c.hdy){V.set(0,c.hdy,0).applyQuaternion(q.a);B[2].position.add(V)}
  // never through the floor: how low the middle of the head may go depends on how it is turned
  {q.m.compose(B[0].position,B[0].quaternion,B[0].scale);B[1].updateMatrix();q.m.multiply(B[1].matrix);V.copy(B[2].position).applyMatrix4(q.m);const up=q.w.set(0,.15*d.hs,.09*d.hs).applyQuaternion(q.b),low=lerp(.235,.285,Math.abs(Math.sin(c.hd[2])))*d.hs-c.up,y=V.y+up.y;if(y<low){V.set(0,low-y,0).applyQuaternion(q.a);B[2].position.add(V)}}
  for(const[i,s]of[[3,-1],[4,1]]){const tw=this.ear&&this.ear[0]===i-3?Math.sin(this.ear[1]*42)*.2:0;q.e.set(-c.er[0]*.7,s*-c.er[0]*.35,-s*c.er[1]+tw);B[i].quaternion.setFromEuler(q.e)}
  // paws, then a leg from the shoulder to each paw
  for(let i=0;i<4;i++){const f=c.f[i],p=B[9+i];p.position.set(f[0],f[1]+.05,f[2]+.012);q.e.set(f[3],0,0);p.quaternion.setFromEuler(q.e)}
  B[0].updateMatrix();B[1].updateMatrix();for(let i=0;i<4;i++){const l=B[5+i],par=i<2?1:0;q.m.copy(B[0].matrix);if(par)q.m.multiply(B[1].matrix);q.m.invert();V.copy(B[9+i].position).applyMatrix4(q.m).sub(l.position);const len=V.length(),rl=R[5+i][1]-.05;q.w.copy(V).normalize();l.quaternion.setFromUnitVectors(q.dn,q.w);const k=clamp(len/rl,.3,1.9);l.scale.set(1/Math.sqrt(Math.max(k,.62)),k,1/Math.sqrt(Math.max(k,.62)))}
  // tail
  for(let i=0;i<5;i++){q.e.set(i?c.tl[1]+(i>2?.05:0):c.tl[0]-c.p*.6,(i?.9:.7)*c.tl[2]*(i?.55:1),0,'YXZ');if(i)q.e.y+=Math.sin(this.t*1.6-i*.7)*.07;B[13+i].quaternion.setFromEuler(q.e)}
 }});
})();
