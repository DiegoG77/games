// Puts the boards together: categories written for this show, and others made out of the trivia questions, turned around so the clue is the answer.
const Boards=(()=>{
// how a trivia question is asked | its subject, if two are asked alike | title | how the clue reads | kind of answer (t thing, w person, r as it is)
const ri=n=>Math.floor(Math.random()*n),mix_=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=ri(i+1);[a[i],a[j]]=[a[j],a[i]]}return a},up=x=>x.replace(/^[“¿¡]?./,c=>c.toUpperCase());
// Every category as [name, kind, clues [clue, answer, wrong ones or nothing, level], answers that only confuse]
const made={};function all(l){if(made[l])return made[l];const o=BOARDS[l].map(b=>{const L=b.split('\n'),[t,k]=L[0].split('|'),x=L.pop().slice(1).split('|');return{t,k,own:1,q:L.slice(1).map((q,i)=>[...q.split('|'),null,i]),x}});
 for(const[q,sub,t,how,k]of BZT[l].turn){const G=TRIV[l].filter(g=>g[2]===q&&(!sub||String(g[0])===sub||sub==='1'&&g[0]===3)),Q=[];for(const g of G)for(const r of g[3].split('\n')){const[a,b,...w]=r.split('|');if(b&&how.length+a.length<118){const z=x=>BZT[l].fix(q,x);Q.push([up(how.replace('{}',a)).replace(/ \((as|como) ([^)]*)\)”/,'” ($1 $2)'),z(b),w.length>2?w.map(z):null,g[1]])}}if(Q.length>7)o.push({t,k:k||'t',q:Q,x:[]})}return made[l]=o}
// A clue about a “she” shouldn’t offer a “he”
const sex=t=>typeof t!=='string'?0:/^(He|His|Him)\b/.test(t)?1:/^(She|Her)\b/.test(t)?-1:0;
// Five clues for one column, easy ones first, each with four ways to answer
function column(c,seen){let q;if(c.own){const skip=ri(6);q=c.q.filter((_,i)=>i!==skip)}else{const fresh=c.q.filter(x=>!seen.has(x[0])),src=mix_(fresh.length>9?fresh:c.q),got=[],an=new Set();const lv=[1,2,3].map(n=>src.filter(x=>x[3]===n)),want=[1,1,2,2,3];for(const n of want){let x=null;for(const m of[n,n-1,n+1,1,2,3]){x=(lv[m-1]||[]).find(z=>!got.includes(z)&&!an.has(z[1]));if(x)break}if(x){got.push(x);an.add(x[1])}}q=got}
 if(q.length<5)return null;const pool=[...new Set([...c.x,...c.q.map(x=>x[1])])];return{t:c.t,k:c.k,q:q.map(([clue,a,w])=>{const he=sex(clue),near=w||mix_(pool.filter(x=>!(he&&(c.q.find(z=>z[1]===x)||[he])[0]!==he&&sex((c.q.find(z=>z[1]===x)||[he])[0])===-he)&&x!==a&&!/^@/.test(a)===!/^@/.test(x)&&x.toLowerCase()!==a.toLowerCase()));return[clue,a,...mix_([a,...near.slice(0,3)])]})}}
// n columns that have rested the longest. Half and half: written for the show, and turned around
function board(l,n,used,taken){const A=all(l),age=c=>used[l+c.t]||0,sort=L=>L.filter(c=>!taken.includes(c.t)).map(c=>[age(c)+Math.random()*.9,c]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);const O=sort(A.filter(c=>c.own)),T=sort(A.filter(c=>!c.own)),want=Math.ceil(n*.6),out=[],seen=new Set();for(const[L,k]of[[O,want],[T,n-want]])for(const c of L){if(out.filter(x=>!!x.own===!!c.own).length>=k)break;const y=column(c,seen);if(y)out.push({...y,own:c.own})}return mix_(out).map(({own,...x})=>x)}
const last=(l,done)=>{const F=FINALS[l];let i=mix_(F.map((_,i)=>i)).find(i=>!done.includes(i));if(i===undefined){done.length=0;i=ri(F.length)}const[t,k,c,a,...w]=F[i].split('|');return{i,t,k,c,a,o:mix_([a,...w])}};
// “What is the Nile?”
const ask=(k,a,l)=>k==='r'?'“...'+a+'”':BZT[l].ask(k,a);
return{all,board,last,ask,mix:mix_,ri}})();
