// The cats. One soft body, shaped by a formula from a few round parts, so a kitten can grow a little at a time into a grown cat.
// Fur is a stack of thin see-through layers; the coat (stripes, patches, socks) is painted by the graphics card from the same numbers every time.
const Cat3D=(()=>{
const T=()=>THREE,lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),PI=Math.PI,RD=(a,b)=>a+Math.random()*(b-a),ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,bell=t=>Math.sin(clamp(t)*PI),st=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
// ==== THE BODY
// bones: 0 body (at the hips), 1 chest, 2 head, 3-4 ears, 5-8 legs, 9-12 paws, 13-17 tail
const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
function dims(g,b){const L=lerp(.2,.36,g),bl=lerp(.2,.335,g),rb=lerp(.178,.192,g)*(1+b.chub*.2),hB=L+rb*.78,hs=lerp(1,.94,g)*(1+b.chub*.04),hy=hB+lerp(.33,.37,g),hz=bl+lerp(.06,.13,g);return{g,b,L,bl,rb,hB,hs,hy,hz,S:lerp(.84,1.22,g),sx:lerp(.108,.122,g),leg:lerp(.066,.062,g),tail:lerp(.36,.62,g),tr:lerp(.05,.05,g)*(1+b.fluff*.75)}}
function parts(d){const{L,bl,rb,hB,hs,hy,hz,sx,leg,b,g}=d,p=[],ell=(bone,k,x,y,z,a,c,e)=>p.push({t:0,bone,k,c:[x,y,z],r:[a,c,e]}),cone=(bone,k,A,B,ra,r2)=>p.push({t:1,bone,k,a:A,b:B,ra,rb:r2});
 // body
 ell(0,.08,0,hB,-bl*.62,rb*1.04,rb*1.02,rb*1.12);ell(0,.09,0,hB-.012,-bl*.05,rb*.98,rb*.98,bl*.8);ell(1,.09,0,hB+.012,bl*.55,rb*.96,rb*1.02,rb*1.05);if(b.fluff)ell(1,.07,0,hB+.045,bl*.55+rb*.62,rb*.62,rb*.8,rb*.42*(1+b.fluff*.4));
 // neck and head
 cone(1,.08,[0,hB+.06,bl*.68],[0,hy-.1*hs,hz-.05*hs],rb*.66,rb*.62);
 ell(2,.06,0,hy,hz,.3*hs,.247*hs,.248*hs);ell(2,.06,0,hy+.075*hs,hz-.02,.25*hs,.19*hs,.21*hs);for(const s of[-1,1])ell(2,.055,s*.15*hs,hy-.085*hs,hz+.09*hs,(.12+b.fluff*.03)*hs,.1*hs,.115*hs);
 for(const s of[-1,1])ell(2,.03,s*.036*hs,hy-.088*hs,hz+.222*hs,.05*hs,.041*hs,.05*hs);ell(2,.035,0,hy-.128*hs,hz+.19*hs,.045*hs,.034*hs,.05*hs);ell(2,.05,0,hy-.045*hs,hz+.2*hs,.05*hs,.05*hs,.05*hs);
 // ears
 const e=b.ear*lerp(1,1.04,g);for(const s of[-1,1]){const A=[s*.158*hs,hy+.15*hs,hz-.01],B=[s*(.222+.024*e)*hs,hy+(.15+.262*e)*hs,hz-.004];p.push({t:2,bone:s<0?3:4,k:.03,a:A,b:B,ra:.118*hs*e**.5,rb:.02,fl:.5,s})}
 // legs and paws, front then back
 const fz=bl*.6,bz=-bl*.72;for(const[i,s,z]of[[5,-1,fz],[6,1,fz],[7,-1,bz],[8,1,bz]]){const h=i>6;if(h)ell(0,.05,s*sx*1.02,hB-.045,z+.01,rb*.56,rb*.78,rb*.8);cone(i,.045,[s*sx,L*.92,z],[s*sx,.075,z+(h?.0:.012)],leg*(h?1.16:1.05),leg*.96);ell(i+4,.028,s*sx,.05,z+.032,leg*1.2,.05,leg*1.52)}
 // tail, five links
 const n=5,dl=d.tail/n;for(let i=0;i<n;i++){const A=[0,hB+.055,-bl*.62-rb*.86-dl*i],B=[0,hB+.055,-bl*.62-rb*.86-dl*(i+1)],r=k=>d.tr*(lerp(1,.86,k/n)+b.fluff*.35*bell((k+.6)/(n+.8)));p.push({t:1,bone:13+i,k:i?.03:.05,a:A,b:B,ra:r(i),rb:r(i+1)})}
 return p}
function dist(p,x,y,z){if(p.t===0){const a=(x-p.c[0])/p.r[0],b=(y-p.c[1])/p.r[1],c=(z-p.c[2])/p.r[2],k0=Math.hypot(a,b,c),k1=Math.hypot(a/p.r[0],b/p.r[1],c/p.r[2]);return k1<1e-6?-Math.min(...p.r):k0*(k0-1)/k1}
 let dz=z;if(p.t===2)dz=p.a[2]+(z-p.a[2])/p.fl;const ax=x-p.a[0],ay=y-p.a[1],az=dz-p.a[2],bx=p.b[0]-p.a[0],by=p.b[1]-p.a[1],bz=p.b[2]-p.a[2],h=clamp((ax*bx+ay*by+az*bz)/(bx*bx+by*by+bz*bz));let d=Math.hypot(ax-bx*h,ay-by*h,az-bz*h)-lerp(p.ra,p.rb,h);
 if(p.t===2){d*=p.fl*1.25;// hollow in front
  const ix=ax-bx*h,iy=ay-by*h,iz=z-p.a[2]-.078,q=Math.hypot(ix,iy*.9,iz*1.05)-lerp(p.ra,p.rb,h)*.76;d=Math.max(d,-q*.8)}return d}
const field=(P,x,y,z)=>{let d=1e3;for(const p of P){const e=dist(p,x,y,z);d=d>900?e:smin(d,e,p.k)}return d};
const cache={};
// The skin: a grid of little cubes, one point in each cube the surface runs through, then every point is moved exactly onto the surface
function body(g,b){const key=[g.toFixed(2),b.fluff,b.ear,b.chub].join();if(cache[key])return cache[key];const d=dims(g,b),P=parts(d),h=.031,lo=[-.44,-.03,-d.bl*.62-d.rb*.86-d.tail-.09],hi=[.44,d.hy+.5,d.hz+.36],N=[0,1,2].map(i=>Math.ceil((hi[i]-lo[i])/h)+1),[nx,ny,nz]=N,V=new Float32Array(nx*ny*nz),id=(i,j,k)=>i+nx*(j+ny*k);
 for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<=(nx-1)/2;i++){const v=field(P,lo[0]+(hi[0]-lo[0])*i/(nx-1),lo[1]+h*j,lo[2]+h*k);V[id(i,j,k)]=v;V[id(nx-1-i,j,k)]=v}
 const hx=(hi[0]-lo[0])/(nx-1),pos=[],ix=new Int32Array(nx*ny*nz).fill(-1),idx=[];
 for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){let n=0,x=0,y=0,z=0,m=0;const c=[];for(let q=0;q<8;q++){c[q]=V[id(i+(q&1),j+(q>>1&1),k+(q>>2))];if(c[q]<0)m|=1<<q}if(!m||m===255)continue;for(const[a,e]of EDG){if((c[a]<0)===(c[e]<0))continue;const t=c[a]/(c[a]-c[e]);x+=lerp(a&1,e&1,t);y+=lerp(a>>1&1,e>>1&1,t);z+=lerp(a>>2,e>>2,t);n++}ix[id(i,j,k)]=pos.length/3;pos.push(lo[0]+hx*(i+x/n),lo[1]+h*(j+y/n),lo[2]+h*(k+z/n))}
 const quad=(a,b,c,e,f)=>{if(a<0||b<0||c<0||e<0)return;f?idx.push(a,b,c,a,c,e):idx.push(a,c,b,a,e,c)};
 for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const a=V[id(i,j,k)]<0;if(a!==V[id(i+1,j,k)]<0)quad(ix[id(i,j-1,k-1)],ix[id(i,j,k-1)],ix[id(i,j,k)],ix[id(i,j-1,k)],a);if(a!==V[id(i,j+1,k)]<0)quad(ix[id(i-1,j,k-1)],ix[id(i-1,j,k)],ix[id(i,j,k)],ix[id(i,j,k-1)],a);if(a!==V[id(i,j,k+1)]<0)quad(ix[id(i-1,j-1,k)],ix[id(i,j-1,k)],ix[id(i,j,k)],ix[id(i-1,j,k)],a)}
 const n=pos.length/3,nor=new Float32Array(n*3),si=new Uint16Array(n*4),sw=new Float32Array(n*4),fur=new Float32Array(n),zo=new Float32Array(n*4),E=.004,ey=eyes(d),{L,hB,hs,hy,hz}=d;
 for(let i=0;i<n;i++){let x=pos[i*3],y=pos[i*3+1],z=pos[i*3+2],a,b_,c,l;for(let r=0;r<3;r++){const f=field(P,x,y,z);a=field(P,x+E,y,z)-field(P,x-E,y,z);b_=field(P,x,y+E,z)-field(P,x,y-E,z);c=field(P,x,y,z+E)-field(P,x,y,z-E);l=Math.hypot(a,b_,c)||1;if(r<2){const m=clamp(f,-.02,.02);x-=a/l*m;y-=b_/l*m;z-=c/l*m}}pos[i*3]=x;pos[i*3+1]=y;pos[i*3+2]=z;nor[i*3]=a/l;nor[i*3+1]=b_/l;nor[i*3+2]=c/l;
  // which bones pull this point
  const w={};let tot=0,leg=0,tl=-1,inn=0;for(const p of P){const e=dist(p,x,y,z),v=Math.exp(-Math.max(0,e)/(p.bone===2||p.bone===1?.04:.026));w[p.bone]=(w[p.bone]||0)+v;if(p.t===2&&e<.02&&c/l>.2&&z>p.a[2]+.004){const u=clamp(((x-p.a[0])*(p.b[0]-p.a[0])+(y-p.a[1])*(p.b[1]-p.a[1]))/((p.b[0]-p.a[0])**2+(p.b[1]-p.a[1])**2));if(u>.02)inn=Math.max(inn,st(0,.06,u)*st(.2,.6,c/l)*(1-st(.72,.98,u)))}}
  if(w[2])w[1]=(w[1]||0)*(y>hy-.16*hs?.12:1);const top=Object.entries(w).sort((a,b)=>b[1]-a[1]).slice(0,4);for(const q of top)tot+=q[1];top.forEach(([q,v],j)=>{si[i*4+j]=+q;sw[i*4+j]=v/tot});
  const hw=((w[2]||0)+(w[3]||0)+(w[4]||0)),all=Object.values(w).reduce((a,b)=>a+b,0),lw=[5,6,7,8,9,10,11,12].reduce((a,q)=>a+(w[q]||0),0);leg=lw/all>.35?clamp(1-y/(L*1.05)):0;const tw=[13,14,15,16,17].reduce((a,q)=>a+(w[q]||0),0);if(tw/all>.4)tl=clamp((-d.bl*.62-d.rb*.86-z)/d.tail);
  zo[i*4]=hw/all;zo[i*4+1]=leg;zo[i*4+2]=tl;zo[i*4+3]=inn;
  // how long the fur is here
  let f=.8;if(hw/all>.5){f=.55+.45*st(.14,.27,Math.abs(x)/hs)*(y<hy?1:.6);if(z>hz+.1*hs)f=Math.min(f,.42);if(y>hy+.2*hs)f=.3}if(leg)f=lerp(.7,.22,leg);if(tl>=0)f=1.15;if(w[3]>.4||w[4]>.4)f=.3;if(inn>.25)f=.1;const ff=1+d.b.fluff*(hw/all>.5?(Math.abs(x)>.17*hs&&y<hy?1.5:.35):leg>.4?.3:1.5);f*=ff;
  for(const q of ey){const u=Math.hypot((x-q.x)/q.w,(y-q.y)/q.h);if(z>hz&&u<1.5)f*=st(.86,1.42,u)}const nn=Math.hypot(x/(.05*hs),(y-(hy-.062*hs))/(.036*hs));if(z>hz+.2*hs)f*=st(.7,1.5,nn);fur[i]=f}
 return cache[key]={d,P,pos:new Float32Array(pos),nor,si,sw,fur,zo,idx:new Uint32Array(idx),n}}
const EDG=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
const eyes=d=>[-1,1].map(s=>({s,x:s*.13*d.hs,y:d.hy-.008*d.hs,w:lerp(.083,.073,d.g)*d.hs,h:lerp(.09,.077,d.g)*d.hs}));
// A small sheet that lies exactly on the face, for the eyes and the mouth
function decal(d,P,cx,cy,w,h,up=.0055,n=12){const pos=[],uv=[],nor=[],idx=[];for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const u=i/n*2-1,v=j/n*2-1,x=cx+u*w,y=cy+v*h;let z=d.hz+.42*d.hs;for(let k=0;k<22;k++){const f=field(P,x,y,z);if(f<.0008)break;z-=f*.9;if(z<d.hz)break}pos.push(x,y,Math.max(z,d.hz)+up);uv.push((u+1)/2,(v+1)/2)}
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;idx.push(a,a+1,a+n+2,a,a+n+2,a+n+1)}const g=new(T().BufferGeometry)();g.setAttribute('position',new(T().Float32BufferAttribute)(pos,3));g.setAttribute('uv',new(T().Float32BufferAttribute)(uv,2));g.setIndex(idx);g.computeVertexNormals();return g}
// ==== THE FACE, drawn. Eight looks for the eyes, six for the mouth
const EYE=['open','half','shut','happy','wide','sad','slow','look'],MOU=['calm','smile','open','lick','small','grr'];
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return c},tex=(c,srgb=1)=>{const t=new(T().CanvasTexture)(c);if(srgb)t.colorSpace=T().SRGBColorSpace;t.anisotropy=4;return t};
const mix=(a,b,k)=>{const f=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),A=f(a),B=f(b);return'#'+A.map((x,i)=>Math.round(lerp(x,B[i],k)).toString(16).padStart(2,'0')).join('')};
function eyeTex(col,g){const Z=192,c=cv(Z*4,Z*2,x=>{EYE.forEach((k,i)=>{x.save();x.translate(i%4*Z+Z/2,(i>>2)*Z+Z/2);x.lineCap=x.lineJoin='round';const R=Z*.4,line=y=>{x.strokeStyle='#2b1720';x.lineWidth=Z*.062;x.beginPath();x.moveTo(-R*.86,0);x.quadraticCurveTo(0,y,R*.86,0);x.stroke()};
  if(k==='shut'||k==='slow')line(R*.72);else if(k==='happy'){x.translate(0,R*.2);line(-R*1.25)}else{const op=k==='half'?.52:k==='wide'?1.06:k==='sad'?.86:1;x.beginPath();x.ellipse(0,0,R*.98,R*1.02,0,0,2*PI);if(op<1){x.save();x.clip();x.beginPath();x.rect(-Z/2,R*(1-2*op),Z,Z);x.clip()}x.fillStyle='#24121a';x.beginPath();x.ellipse(0,0,R*.98,R*1.02,0,0,2*PI);x.fill();
   const q=x.createRadialGradient(0,R*.34,R*.1,0,0,R*.92);q.addColorStop(0,mix(col,'#ffffff',.62));q.addColorStop(.5,mix(col,'#ffffff',.14));q.addColorStop(1,mix(col,'#1b0d14',.38));x.fillStyle=q;x.beginPath();x.ellipse(0,R*.02,R*.86,R*.9,0,0,2*PI);x.fill();const pw=k==='wide'?.66:lerp(.52,.42,g);x.fillStyle='#170a10';x.beginPath();x.ellipse(0,0,R*pw,R*(k==='wide'?.72:lerp(.62,.6,g)),0,0,2*PI);x.fill();
   const s=x.createLinearGradient(0,-R,0,R);s.addColorStop(0,'#1a0b12aa');s.addColorStop(.45,'#1a0b1200');x.fillStyle=s;x.beginPath();x.ellipse(0,0,R*.94,R*.98,0,0,2*PI);x.fill();x.fillStyle='#fff';x.beginPath();x.ellipse(-R*.32,-R*.38+(op<.6?R*.42:0),R*.25,R*.29,-.3,0,2*PI);x.fill();x.beginPath();x.arc(R*.34,R*.36,R*.13,0,2*PI);x.fill();x.globalAlpha=.55;x.beginPath();x.arc(R*.5,-R*.22,R*.07,0,2*PI);x.fill();x.globalAlpha=1;
   if(op<1){x.restore();x.strokeStyle='#24121a';x.lineWidth=Z*.07;x.beginPath();const y=R*(1-2*op),e=Math.sqrt(Math.max(0,1-(y/R)**2))*R;x.moveTo(-e,y+2);x.quadraticCurveTo(0,y-R*.12,e,y+2);x.stroke()}}
  x.restore()})});return tex(c)}
function mouthTex(){const Z=160,c=cv(Z*3,Z*2,x=>{MOU.forEach((k,i)=>{x.save();x.translate(i%3*Z+Z/2,(i>>1>>0,Math.floor(i/3))*Z+Z*.28);x.lineCap=x.lineJoin='round';x.strokeStyle='#4a2a35';x.lineWidth=Z*.04;const w=(a,b)=>{x.beginPath();x.moveTo(0,-Z*.06);x.lineTo(0,Z*.03);x.moveTo(-Z*a,Z*(.05-b*.4));x.quadraticCurveTo(-Z*a*.5,Z*(.05+b),0,Z*.04);x.quadraticCurveTo(Z*a*.5,Z*(.05+b),Z*a,Z*(.05-b*.4));x.stroke()};
  if(k==='open'||k==='grr'){const h=k==='open'?.36:.22;x.fillStyle='#7d1f38';x.beginPath();x.moveTo(-Z*.17,Z*.06);x.quadraticCurveTo(0,Z*.13,Z*.17,Z*.06);x.quadraticCurveTo(Z*.15,Z*(.08+h),0,Z*(.08+h));x.quadraticCurveTo(-Z*.15,Z*(.08+h),-Z*.17,Z*.06);x.fill();x.save();x.clip();x.fillStyle='#ff8fa6';x.beginPath();x.ellipse(0,Z*(.1+h),Z*.12,Z*.13,0,0,2*PI);x.fill();x.fillStyle='#fff';for(const s of[-1,1]){x.beginPath();x.moveTo(s*Z*.12,Z*.06);x.lineTo(s*Z*.07,Z*.08);x.lineTo(s*Z*.092,Z*.155);x.fill()}x.restore();w(.2,.1)}
  else if(k==='lick'){x.fillStyle='#ff8fa6';x.strokeStyle='#d95f7d';x.lineWidth=Z*.022;x.beginPath();x.moveTo(-Z*.075,Z*.08);x.quadraticCurveTo(-Z*.085,Z*.3,0,Z*.31);x.quadraticCurveTo(Z*.085,Z*.3,Z*.075,Z*.08);x.fill();x.stroke();x.beginPath();x.moveTo(0,Z*.12);x.lineTo(0,Z*.24);x.stroke();x.strokeStyle='#4a2a35';x.lineWidth=Z*.04;w(.2,.11)}else w(k==='small'?.11:k==='smile'?.25:.19,k==='smile'?.17:.1);x.restore()})});return tex(c)}
// ==== THE COAT
const GLSL=`uniform vec3 cA,cB,cC,cW;uniform vec4 uM;uniform vec4 uN;uniform vec4 uO;uniform vec4 uH;uniform float uSeed;
varying vec3 vB;varying vec4 vZ;varying float vS;varying float vF;varying vec3 vBN;
float h1(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return ns(p)*.62+ns(p*2.3+7.)*.27+ns(p*5.1+3.)*.11;}
/*SPELL*/vec3 coat(){vec3 p=vB;float hs=uH.w;vec3 q=(p-uH.xyz)/hs;float hd=smoothstep(.35,.65,vZ.x),lg=vZ.y,tl=vZ.z;float w=fb(p*7.+uSeed);vec3 c=cA*mix(1.08,.95,smoothstep(-.5,.9,vBN.y));
 // patches
 float s=uSeed;float n1=fb(p*vec3(4.2,3.6,3.4)+s),n2=fb(p*vec3(3.8,3.4,3.6)+s*2.1+9.);c=mix(c,cC,smoothstep(-.015,.015,n1-(1.-uM.y)));c=mix(c,cB,smoothstep(-.015,.015,n2-(1.-uM.z)));
 // stripes
 if(uM.x>0.){float side=abs(vBN.x)*.6+max(vBN.y,0.);float b=sin(p.z*46.+(w-.5)*9.+abs(p.x)*9.);float body=smoothstep(.1,.62,b)*smoothstep(-.55,.12,vBN.y);body=max(body,smoothstep(.055,.02,abs(p.x))*step(.2,vBN.y));
  float fore=smoothstep(.12,.7,sin(abs(q.x)*62.+1.7+(w-.5)*2.))*smoothstep(.055,.1,q.y)*smoothstep(.19,.12,abs(q.x));float back=smoothstep(.2,.7,sin(q.z*36.+(w-.5)*5.))*smoothstep(-.02,-.09,q.z);float chk=smoothstep(.25,.75,sin((q.y+abs(q.x)*.32)*58.+(w-.5)*3.))*smoothstep(.17,.225,abs(q.x))*smoothstep(.1,.02,q.y);float head=max(max(fore,back),chk);
  float leg=smoothstep(.05,.6,sin(lg*19.+(w-.5)*3.))*smoothstep(.1,.25,lg);float tail=smoothstep(-.1,.5,sin(tl*27.));float k=mix(mix(body,head,hd),leg,step(.08,lg)*(1.-hd));k=tl>=0.?tail:k;c=mix(c,cB,k*uM.x);}
 // darker ends: face, ears, legs and tail
 if(uM.w>0.){float m=hd*max(smoothstep(.235,.07,length(vec2(q.x*.95,q.y+.05))) *smoothstep(.02,.12,q.z),smoothstep(.15,.27,q.y));m=max(m,smoothstep(.42,.86,lg));m=max(m,tl>=0.?smoothstep(.05,.4,tl):0.);c=mix(c,cB,m*uM.w);}
/*CAST*/ // white: muzzle and blaze, chest and belly, socks, tip of the tail
 float ed=(w-.5)*.09;float mz=smoothstep(.012,-.012,length(vec2(q.x*.8,(q.y+.105)*1.12))-.115*uN.y-ed*.5);float bz=smoothstep(.01,-.01,abs(q.x)-(.02+max(0.,.1-q.y)*.24)*uN.y-ed*.3)*step(q.y,.21);float W=hd*max(mz,bz*uN.x)*step(0.,q.z)*step(.01,uN.y);
 float be=smoothstep(.03,-.03,vBN.y+.36-uN.z*.7+ed*3.)*(1.-hd)*step(.01,uN.z);be=max(be,(1.-hd)*smoothstep(.02,-.02,abs(p.x)-.085*uN.z-ed)*smoothstep(.35,.75,vBN.z)*step(.01,uN.z)*step(tl,-.5));W=max(W,tl>=0.?0.:be);W=max(W,smoothstep(-.02,.02,lg-(1.-uN.w)-ed)*step(.01,uN.w)*step(.08,lg));W=max(W,tl>=0.?smoothstep(-.02,.02,tl-(1.-uO.x)-ed)*step(.01,uO.x):0.);
 c=mix(c,cW,W);c=mix(c,vec3(.93,.52,.56),vZ.w*.92);
 // single hairs, a little lighter or darker
 float hr=h1(floor(p*95.)+3.);c*=.91+.18*hr;return c;}`;
const SOFT={value:1};
// ==== THE MYSTICAL ONES: 1 hearts, 2 galaxy, 3 rainbow, 4 embers, 5 forest. Only they pay for this part
const calm_=matchMedia('(prefers-reduced-motion:reduce)').matches,TIME={get value(){return calm_?1:performance.now()/1000%900}};
const SPELL=`uniform float uTime;vec3 gGlow=vec3(0.);
float cell(vec2 i){return h1(vec3(i,3.7+uSeed));}
float heart(vec2 u){u.y=u.y*1.05+.12;float a=dot(u,u)-1.;return smoothstep(.06,-.06,a*a*a-u.x*u.x*u.y*u.y*u.y);}
float leaf(vec2 u){return smoothstep(.06,-.04,length(vec2(abs(u.x)+.75,u.y))-1.2)*(1.-.45*smoothstep(.07,.02,abs(u.x)));}
// the body laid flat: its sides, or its back seen from above
vec2 flat2(vec3 p,out float ok){float s=abs(vBN.x);ok=max(smoothstep(.55,.7,s),smoothstep(.5,.32,s)*step(.15,vBN.y));return s>.52?vec2(p.z,p.y):vec2(p.x,p.z);}
vec3 rain(float t){return vec3(.60,.50,.64)+vec3(.40,.36,.36)*cos(6.2832*(t+vec3(0.,.36,.66)));}
// little lights that come and go
float lights(vec3 p,float n,float many,float sp){vec3 g=p*n,i=floor(g),o=fract(g)-.5;float r=h1(i+uSeed);o+=(vec3(h1(i+1.3),h1(i+5.1),h1(i+8.7))-.5)*.5;return step(1.-many,r)*smoothstep(.24,.05,length(o))*(.45+.55*sin(uTime*sp*(.6+r)+r*90.));}
vec3 spell(vec3 c,vec3 p,vec3 q,float hd,float lg,float tl,float w){float ok;vec2 u=flat2(p,ok);float bd=(1.-hd)*step(tl,-.5)*(1.-step(.3,lg));
#if MAGIC==1
 vec2 g=u/.125;float row=floor(g.y);g.x+=mod(row,2.)*.5;vec2 i=floor(g),o=fract(g)-.5;float r=cell(i);float hh=heart((o+(vec2(r,cell(i+4.))-.5)*.16)/(.27+.13*cell(i+9.)))*ok*bd*step(.16,r);c=mix(c,mix(cB,cC,step(.62,cell(i+2.))),hh);
 c=mix(c,cB,hd*step(0.,q.z)*heart((q.xy-vec2(0.,.155))/.052));c=mix(c,cC,hd*step(0.,q.z)*smoothstep(.06,.0,length(vec2(abs(q.x)-.19,q.y+.055)))*.8);
 if(tl>=0.)c=mix(c,cB,smoothstep(.35,.95,tl+(w-.5)*.2));c=mix(c,cC,hd*smoothstep(.2,.3,q.y)*.8);
#elif MAGIC==2
 float n=fb(p*3.4+uSeed+vec3(0.,uTime*.02,0.)),m=fb(p*4.6+uSeed*1.7+5.-vec3(uTime*.015,0.,0.));c=mix(c,cB,smoothstep(.46,.68,n));c=mix(c,cC,smoothstep(.55,.72,m)*.8);c=mix(c,vec3(.95,.35,.75),smoothstep(.62,.74,n*.6+m*.45)*.7);
 float st=max(lights(p,17.,.22,2.4),lights(p+3.,30.,.14,3.4));gGlow+=vec3(.85,.9,1.)*st*1.15+cB*smoothstep(.5,.75,n)*.3+cC*smoothstep(.58,.75,m)*.22;
 vec2 k=abs(q.xy-vec2(0.,.15));float s4=hd*step(0.,q.z)*smoothstep(.016,.006,k.x*k.y*9.+max(k.x,k.y)*.16)*step(max(k.x,k.y),.075);c=mix(c,vec3(1.,.95,.75),s4);gGlow+=vec3(1.,.9,.6)*s4*(.5+.2*sin(uTime*2.));
 if(tl>=0.)gGlow+=mix(cB,cC,tl)*smoothstep(.3,1.,tl)*.4;
#elif MAGIC==3
 float t=p.z*1.15-p.y*.55+(w-.5)*.16+uTime*.02;float on=smoothstep(-.18,.12,vBN.y+(w-.5)*.9)*(1.-hd)*(1.-step(.3,lg));float hk=hd*smoothstep(.13,.19,q.y+(w-.5)*.08);
 if(tl>=0.){t=tl*1.05+uTime*.02;on=1.;}vec3 rb=rain(t);c=mix(c,rb,on*.95);c=mix(c,rain(q.x*1.5+.45+uTime*.02),hk*.95);c=mix(c,rain(.05),hd*step(0.,q.z)*smoothstep(.055,.0,length(vec2(abs(q.x)-.19,q.y+.055)))*.7);
 c=mix(c,rain(lg*.9),smoothstep(.66,.74,lg));gGlow+=rb*on*.06+vec3(1.)*lights(p,15.,.1,2.)*.35*max(on,hk);
#elif MAGIC==4
 float pu=.72+.28*sin(uTime*1.3+p.z*5.);float a=abs(fb(p*5.2+uSeed)-.5),b2=abs(ns(p*9.+uSeed*2.)-.5);float cr=smoothstep(.032,.006,a)+.55*smoothstep(.03,.0,b2)*smoothstep(.09,.03,a);cr=clamp(cr,0.,1.)*mix(1.,.45*smoothstep(.02,.12,q.y),hd);
 float fl=max(smoothstep(.62,.95,lg+(w-.5)*.3),hd*smoothstep(.2,.3,q.y+(w-.5)*.05));if(tl>=0.)fl=smoothstep(.3,.9,tl+(w-.5)*.35);
 vec3 hot=mix(cB,cC,clamp(cr*.6+fl*.5+(w-.5),0.,1.));float k=max(cr,fl);c=mix(c,hot,k);gGlow+=hot*(cr*.75+fl*.42)*pu;
 float fm=hd*step(0.,q.z)*smoothstep(.008,-.008,length(vec2(q.x*1.9,(q.y-.145)*(q.y<.145?1.:.62)))-.036);c=mix(c,cC,fm);gGlow+=mix(cC,cB,smoothstep(.13,.2,q.y))*fm*.6*pu;
#elif MAGIC==5
 float mo=smoothstep(.42,.62,fb(p*6.+uSeed)+vBN.y*.22);c=mix(c,mix(cA,cB,.42),mo*(1.-hd*.6));
 vec2 g=u/.12;g.x+=mod(floor(g.y),2.)*.5;vec2 i=floor(g),o=fract(g)-.5;float r=cell(i),an=r*6.28;o=mat2(cos(an),-sin(an),sin(an),cos(an))*o;
 if(r>.38)c=mix(c,cB,leaf(o/.36)*ok*bd);else if(r>.12){float R=length(o),T=atan(o.y,o.x),pe=smoothstep(.03,-.03,R-.24-.11*cos(T*5.));c=mix(c,cC,pe*ok*bd);c=mix(c,vec3(1.,.62,.1),smoothstep(.1,.06,R)*ok*bd);}
 vec2 l=q.xy-vec2(0.,.15);float lf=max(leaf(vec2(l.x,l.y-.012)/.05),max(leaf(mat2(.6,-.8,.8,.6)*(l+vec2(.036,.012))/.036),leaf(mat2(.6,.8,-.8,.6)*(l+vec2(-.036,.012))/.036)));c=mix(c,cB,hd*step(0.,q.z)*lf);
 c=mix(c,cB,max(hd*smoothstep(.19,.29,q.y)*.75,tl>=0.?smoothstep(.35,.9,tl):smoothstep(.6,.9,lg)*.7));float ff=lights(p,11.,.2,1.5);c=mix(c,vec3(1.,.85,.2),ff*.8);gGlow+=vec3(1.,.8,.2)*ff*.8;
#endif
 return c;}
`;
const coatSrc=k=>GLSL.replace('/*SPELL*/',k?'#define MAGIC '+k+'\n'+SPELL:'').replace('/*CAST*/',k?'c=spell(c,p,q,hd,lg,tl,w);':'');
function coatMat(d,c,shell,layers){const m=new(T().MeshStandardMaterial)({roughness:.86,metalness:0,alphaToCoverage:!!shell,...(shell?{blending:5,blendSrc:201,blendDst:200,blendSrcAlpha:201,blendDstAlpha:201}:{})}),C=x=>({value:new(T().Color)(x)}),V=(...a)=>({value:a});const mg=c.magic||0,U={uTime:TIME,cA:C(c.a),cB:C(c.b||c.a),cC:C(c.c||c.a),cW:C(c.w||'#fffaf4'),uM:V(c.stripe||0,c.patch||0,c.patch2||0,c.points||0),uN:V(c.blaze||0,c.muzzle||0,c.belly||0,c.socks||0),uO:V(c.tip||0,0,0,0),uH:V(0,d.hy,d.hz,d.hs),uSeed:{value:c.seed||1.7},uL:{value:.034*(1+d.b.fluff*.42)*lerp(1.05,1,d.g)},uRim:C(c.rim||'#fff2e6'),uSoft:SOFT,uCell:{value:108-d.b.fluff*26}};m.userData.U=U;
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
attribute float fur;attribute vec4 zo;attribute float sh;uniform float uL;varying vec3 vB;varying vec4 vZ;varying float vS;varying float vF;varying vec3 vBN;`).replace('#include <begin_vertex>',`#include <begin_vertex>
vB=position;vZ=zo;vS=sh;vF=fur;vBN=normal;transformed+=normalize(normal+vec3(0.,-.35*sh,-.42*sh))*uL*fur*sh;`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uRim;uniform float uSoft,uCell;\n'+coatSrc(mg)).replace('#include <color_fragment>',`#include <color_fragment>
${shell?`vec3 fc=vB*uCell;vec3 fi=floor(fc);vec3 fj=fract(fc)-.5;float hh=h1(fi+11.);float fq=length(fj),fe=.72*(1.-vS*vS*.86)*(.55+.75*hh);if(vF<.03||hh<vS*.5)discard;if(uSoft>.5){float fa=clamp((fe-fq)/max(length(fwidth(fc))*.8,.02)+.5,0.,1.);if(fa<.06)discard;diffuseColor.a=fa;}else if(fq>fe)discard;`:''}
diffuseColor.rgb=coat()*${shell?'mix(.8,1.13,vS)':'.86'};`).replace('#include <opaque_fragment>',`float fr=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.6);outgoingLight+=uRim*diffuseColor.rgb*fr*.42;outgoingLight+=diffuseColor.rgb*.05;${mg?'outgoingLight+=gGlow'+(shell?'*mix(.55,1.1,vS);':'*.55;'):''}
#include <opaque_fragment>`)};m.customProgramCacheKey=()=>'cat'+shell+'m'+mg;return m}
let mouthT=null;
// ==== ONE CAT
// o: {coat, build:{fluff,ear,chub}, g: 0 kitten to 1 grown, eye: color}
class Cat{
 constructor(o){this.o=o;this.g=new(T().Group)();this.root=new(T().Group)();this.g.add(this.root);this.t=RD(0,9);this.make();this.pose='stand';this.cur=null;this.want={};this.face={e:'open',m:'calm',until:0};this.blink=RD(1,4);this.heading=0;this.phase=0;this.vel=0;this.look=null;this.acts=[];this.tw=RD(2,6);this.fidget=0;this.wet=0}
 make(){const o=this.o,D=body(clamp(Math.round(o.g*12)/12),o.build),d=this.d=D.d,TT=T();for(const m of this.parts||[]){this.root.remove(m);m.geometry?.dispose();m.material?.dispose()}this.parts=[];
  // bones
  const mk=(x,y,z)=>{const b=new TT.Bone();b.position.set(x,y,z);return b},{hB,bl,rb,hy,hz,hs,sx,L}=d,hip=[0,hB-.02,-bl*.62],nk=[0,hy-.15*hs,hz-.09*hs],B=this.B=[],rest=this.rest=[];const R=(i,p)=>{rest[i]=p};
  R(0,hip);R(1,[0,hB,bl*.12]);R(2,nk);const e=o.build.ear;R(3,[-.166*hs,hy+.17*hs,hz-.01]);R(4,[.166*hs,hy+.17*hs,hz-.01]);const fz=bl*.6,bz=-bl*.72;[[5,-1,fz],[6,1,fz],[7,-1,bz],[8,1,bz]].forEach(([i,s,z])=>{R(i,[s*sx,L*.98,z]);R(i+4,[s*sx,.05,z+.012])});for(let i=0;i<5;i++)R(13+i,[0,hB+.055,-bl*.62-rb*.86-d.tail/5*i+(i?0:.03)]);
  const par=[-1,0,1,2,2,1,1,0,0,-1,-1,-1,-1,0,13,14,15,16];this.par=par;for(let i=0;i<18;i++){const p=par[i]<0?[0,0,0]:rest[par[i]];B[i]=mk(rest[i][0]-p[0],rest[i][1]-p[1],rest[i][2]-p[2])}for(let i=0;i<18;i++)par[i]<0?this.root.add(B[i]):B[par[i]].add(B[i]);this.parts.push(B[0],B[9],B[10],B[11],B[12]);this.root.updateMatrixWorld(true);
  const inv=rest.map(p=>new TT.Matrix4().makeTranslation(-p[0],-p[1],-p[2]));this.sk=new TT.Skeleton(B,inv);
  // skin and fur
  const attr=(g,n,a,k)=>g.setAttribute(n,new TT.BufferAttribute(a,k)),base=new TT.BufferGeometry();attr(base,'position',D.pos,3);attr(base,'normal',D.nor,3);attr(base,'skinIndex',D.si,4);attr(base,'skinWeight',D.sw,4);attr(base,'fur',D.fur,1);attr(base,'zo',D.zo,4);attr(base,'sh',new Float32Array(D.n),1);base.setIndex(new TT.BufferAttribute(D.idx,1));
  const add=(g,m,cast)=>{const k=new TT.SkinnedMesh(g,m);k.frustumCulled=false;k.castShadow=cast;k.receiveShadow=true;k.bind(this.sk,new TT.Matrix4());this.root.add(k);this.parts.push(k);return k};this.skin=add(base,coatMat(d,o.coat,0),true);
  const NL=this.NL=o.layers||9,F=D.shell=D.shell&&D.shell.NL===NL?D.shell:shells(D,NL);this.fur=add(F.geo.clone(),coatMat(d,o.coat,1),false);this.fur.geometry.boundingSphere=new TT.Sphere(new TT.Vector3(),9);this.per=D.idx.length;this.layers(NL);
  // face
  const head=(m)=>{m.position.set(-nk[0],-nk[1],-nk[2]);const g=new TT.Group();g.add(m);B[2].add(m);return m};this.et=eyeTex(o.eye||'#6fbf73',o.g);this.et.repeat.set(.25,.5);const em=x=>new TT.MeshStandardMaterial({map:x,transparent:true,roughness:.12,metalness:0,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-40,depthWrite:false,envMapIntensity:.7});
  const G=THREE.mergeGeometries(eyes(d).map(q=>decal(d,D.P,q.x,q.y,q.w*1.25,q.h*1.25)));this.eyeM=head(new TT.Mesh(G,em(this.et)));if(o.eye2){this.eyeM.geometry.dispose();const[a,b]=eyes(d);this.eyeM.geometry=decal(d,D.P,a.x,a.y,a.w*1.25,a.h*1.25);this.et2=eyeTex(o.eye2,o.g);this.et2.repeat.set(.25,.5);this.eyeN=head(new TT.Mesh(decal(d,D.P,b.x,b.y,b.w*1.25,b.h*1.25),em(this.et2)))}
  mouthT=mouthT||mouthTex();this.mt=mouthT.clone();this.mt.needsUpdate=true;this.mt.repeat.set(1/3,.5);this.mouM=head(new TT.Mesh(decal(d,D.P,0,hy-.128*hs,.088*hs,.075*hs,.0125),em(this.mt)));this.mouM.material.roughness=.6;this.mouM.material.polygonOffsetFactor=-6;this.mouM.material.polygonOffsetUnits=-60;
  const nz=(()=>{let z=hz+.42*hs;for(let k=0;k<30;k++){const f=field(D.P,0,hy-.06*hs,z);if(f<.001)break;z-=f}return z})();const nose=new TT.SphereGeometry(.027*hs,18,14);{const p=nose.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i)/(.027*hs);p.setX(i,p.getX(i)*(1.15+.35*y));p.setY(i,p.getY(i)*.72);p.setZ(i,p.getZ(i)*.7)}nose.computeVertexNormals()}nose.translate(0,hy-.06*hs,nz+.002);head(new TT.Mesh(nose,new TT.MeshStandardMaterial({color:o.coat.nose||'#ef8fa0',roughness:.32})));
  // whiskers
  const wp=[];for(const s of[-1,1])for(let i=0;i<3;i++){const a=(i-1)*.24,x0=s*.06*hs,y0=hy-(.082+i*.016)*hs,z0=hz+.245*hs,len=.235*hs,c=new TT.CatmullRomCurve3([new TT.Vector3(x0,y0,z0),new TT.Vector3(x0+s*len*.55,y0-a*len*.35+.012,z0+.012),new TT.Vector3(x0+s*len,y0-a*len-.012,z0-.035)]);wp.push(new TT.TubeGeometry(c,8,.0021,4))}const wm=head(new TT.Mesh(THREE.mergeGeometries(wp),new TT.MeshBasicMaterial({color:o.coat.whisk||'#ffffff',transparent:true,opacity:.75})));this.whisk=wm;
  this.root.scale.setScalar(d.S);this.wearing=[];this.cur=null;this.faceNow=''}
 layers(n){this.fur.geometry.setDrawRange(0,Math.min(n,this.NL)*this.per);this.fur.visible=n>0}
 setFace(e,m){const k=e+m;if(k===this.faceNow)return;this.faceNow=k;const i=EYE.indexOf(e);for(const t of[this.et,this.et2])if(t)t.offset.set(i%4*.25,i>3?0:.5);const j=MOU.indexOf(m);this.mt.offset.set(j%3/3,j>2?0:.5)}
 free(){for(const m of this.parts){m.geometry?.dispose();m.material?.dispose()}this.et.dispose()}
}
const ORD=(l,n)=>{const a=[1,.56,.78,.34,.9,.67,.45,.22,.11];return n===9?a[l]:(l+1)/n};
function shells(D,NL){const TT=T(),n=D.n,g=new TT.BufferGeometry(),rep=(a,k)=>{const o=new a.constructor(a.length*NL);for(let i=0;i<NL;i++)o.set(a,i*a.length);return o},ix=new Uint32Array(D.idx.length*NL),sh=new Float32Array(n*NL);for(let l=0;l<NL;l++){// spread out, so a few layers alone still look like fur
  for(let i=0;i<D.idx.length;i++)ix[l*D.idx.length+i]=D.idx[i]+n*l;sh.fill(ORD(l,NL),n*l,n*(l+1))}
 for(const[k,a,z]of[['position',D.pos,3],['normal',D.nor,3],['skinIndex',D.si,4],['skinWeight',D.sw,4],['fur',D.fur,1],['zo',D.zo,4]])g.setAttribute(k,new TT.BufferAttribute(rep(a),z));g.setAttribute('sh',new TT.BufferAttribute(sh,1));g.setIndex(new TT.BufferAttribute(ix,1));return{NL,geo:g}}
return{SOFT,Cat,eyesOf:eyes,body,EYE,MOU,dims,lerp,clamp,ease,bell,st,RD,cv,tex,mix}})();
