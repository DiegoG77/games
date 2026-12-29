// Fills crossword grids from the word list. The same number always gives the same puzzle, so the daily is the same everywhere.
const Grid=(()=>{
const MINI=['#...#|.....|.....|.....|#...#','#....|.....|.....|.....|....#','....#|.....|.....|.....|#....','##...|#....|.....|....#|...##','...##|....#|.....|#....|##...','...##|.....|.....|.....|##...','##...|.....|.....|.....|...##','....#|....#|.....|#....|#....','#....|#....|.....|....#|....#'];
const lists={};
function list(l){if(lists[l])return lists[l];const clue=new Map(CLUES[l].split('|').map(x=>{const i=x.indexOf('=');return[x.slice(0,i),x.slice(i+1)]})),by={};for(const x of clue.keys())(by[x.length]=by[x.length]||[]).push(x);
 const ix={};for(const n in by){const w=by[n],m=ix[n]=[...Array(+n)].map(()=>({}));w.forEach((x,k)=>{for(let p=0;p<n;p++){const s_=m[p][x[p]]=m[p][x[p]]||new Uint32Array((w.length>>5)+1);s_[k>>5]|=1<<(k&31)}})}
 return lists[l]={clue,by,ix}}
// Where the words go: every run of three or more open squares, across and down
function slots(rows){const H=rows.length,Wd=rows[0].length,o=[],on=(r,c)=>r>=0&&c>=0&&r<H&&c<Wd&&rows[r][c]!=='#';for(let r=0;r<H;r++)for(let c=0;c<Wd;c++){if(!on(r,c))continue;for(const d of[0,1]){const[a,b]=d?[1,0]:[0,1];if(on(r-a,c-b)||!on(r+a,c+b))continue;const cells=[];for(let y=r,x=c;on(y,x);y+=a,x+=b)cells.push(y*Wd+x);o.push({d,cells})}}return o}
function fill(l,rows,r,budget){const{by,ix}=list(l),S=slots(rows);if(S.some(x=>!by[x.cells.length]))return null;const L={},used=new Set(),word=S.map(()=>null);let left=budget;
 const cand=x=>{const n=x.cells.length;let acc=null;for(let p=0;p<n;p++){const ch=L[x.cells[p]];if(!ch)continue;const b=ix[n][p][ch];if(!b)return[];acc=acc?acc.map((v,i)=>v&b[i]):b}const w=by[n];if(!acc)return w;const o=[];for(let i=0;i<acc.length;i++){let v=acc[i];while(v){const k=31-Math.clz32(v&-v);o.push(w[i*32+k]);v&=v-1}}return o};
 const go=()=>{if(--left<0)return false;let best=-1,bc=null;for(let i=0;i<S.length;i++){if(word[i])continue;const c=cand(S[i]);if(!c.length)return false;if(!bc||c.length<bc.length||c.length===bc.length&&S[i].cells.length>S[best].cells.length){best=i;bc=c}}if(best<0)return true;
  const x=S[best],full=x.cells.every(k=>L[k]);for(const v of mixed(bc,r).slice(0,full?1:40)){if(used.has(v))continue;const put=[];x.cells.forEach((k,p)=>{if(!L[k]){L[k]=v[p];put.push(k)}});word[best]=v;used.add(v);if(go())return true;word[best]=null;used.delete(v);for(const k of put)delete L[k];if(left<0)return false}return false};
 if(!go())return null;return{L,words:S.map((x,i)=>({d:x.d,cells:x.cells,w:word[i]}))}}
return{list,slots,fill,MINI}})();
