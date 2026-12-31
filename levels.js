(function(g){
const M=x=>((x%12)+12)%12;
function rng(s){return()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=(t+Math.imul(t^t>>>7,61|t))^t;return((t^t>>>14)>>>0)/4294967296}}
const diff=L=>L<=50?0:L<=150?1:L<=250?2:L<=400?3:4;
function gen(L,seed){
 const r=rng(seed??L*7919+17),I=k=>Math.floor(r()*k),d=diff(L);
 const n=L<=3?1:L<=10?2:Math.min(7,d+1+I(3)+(L<=50?1:0)-(L<=50&&I(2)));
 const rings=[];
 for(let i=0;i<n;i++){
  const gaps=[0];if(L>100&&r()<.2)gaps.push(4+I(5));
  const c=[];for(let j=i+1;j<n;j++)if(L>15&&r()<.12+d*.08)c.push([j,r()<.5?1:-1]);
  rings.push({p:1+I(11),gaps,c,dir:L>150&&r()<.18,hide:L>250&&r()<.15,gold:L%25==0&&i==n-1});
 }
 return{L,rings};
}
const aligned=(R,p,i)=>R[i].gaps.some(x=>M(p[i]+x)==0);
function turn(R,p,i,s){p[i]=M(p[i]+s);for(const[j,k]of R[i].c)p[j]=M(p[j]+s*k)}
// Kopling hanya ke cincin lebih dalam, jadi selalu ada solusi. Semua pilihan celah dicoba.
function solve(R,p,i=0){
 if(i>=R.length)return{cost:0,moves:[]};
 let best;
 for(const x of R[i].gaps){
  let s=M(-(p[i]+x));if(!R[i].dir&&s>6)s-=12;
  const q=p.slice();turn(R,q,i,s);const t=solve(R,q,i+1),cost=t.cost+Math.abs(s);
  if(!best||cost<best.cost)best={cost,moves:s?[[i,s],...t.moves]:t.moves};
 }
 return best;
}
// Otak Master: semua celah harus sejajar bersamaan. BFS memberi target langkah yang pasti optimal.
function otak(L){
 const r=rng(L*104729+5),n=Math.min(6,3+Math.floor((L-1)/20)),N=6**n;
 for(;;){
  const rings=Array.from({length:n},(_,i)=>{const c=[[(i+1)%n,r()<.5?1:-1]];if(r()<.25+L/200)c.push([(i+2)%n,r()<.5?1:-1]);return{p:0,gaps:[0],c}});
  const dist=new Int8Array(N).fill(-1),q=[0];dist[0]=0;
  for(let h=0;h<q.length;h++)for(let i=0;i<n;i++)for(const s of[2,-2]){const p=dec(q[h],n);turn(rings,p,i,s);const k=enc(p);if(dist[k]<0){dist[k]=dist[q[h]]+1;q.push(k)}}
  const D=dist[q[q.length-1]];if(D<n+3)continue;
  const par=Math.ceil(D*Math.min(1,.7+L/250)),pool=q.filter(k=>dist[k]==par);
  dec(pool[Math.floor(r()*pool.length)],n).forEach((v,i)=>rings[i].p=v);
  return{L,rings,dist,par};
 }
}
const enc=p=>p.reduceRight((a,v)=>a*6+v/2,0),dec=(k,n)=>Array.from({length:n},()=>{const v=k%6*2;k=Math.floor(k/6);return v});
function path(lv,p,max=4){const out=[];let q=p.slice();while(out.length<max&&lv.dist[enc(q)]>0){const d=lv.dist[enc(q)];
 search:for(let i=0;i<q.length;i++)for(const s of[1,-1]){const t=q.slice();turn(lv.rings,t,i,s*2);if(lv.dist[enc(t)]==d-1){q=t;out.push([i,s]);break search}}}return out}
// Ekstrem: kopling bergantian tiap 3 langkah. BFS mundur atas (posisi, fase) memberi solusi terpendek.
function ekstrem(L){
 const r=rng(L*15485863+11),n=L<=10?5:6,N=6**n,set=t=>Math.floor(t%6/3);
 for(;;){
  const sets=[0,1].map(()=>Array.from({length:n},(_,i)=>{const o=[...Array(n).keys()].filter(j=>j!=i),c=[];for(let m=0;m<2;m++)c.push([o.splice(Math.floor(r()*o.length),1)[0],r()<.5?1:-1]);return c}));
  const tab=sets.map(cs=>{const rg=cs.map(c=>({c})),out=[];for(let i=0;i<n;i++)for(const s of[1,-1]){const a=new Int32Array(N);for(let k=0;k<N;k++){const p=dec(k,n);turn(rg,p,i,s*2);a[k]=enc(p)}out.push(a)}return out});
  const dist=new Int8Array(N*6).fill(-1),q=[0,1,2,3,4,5];q.forEach(x=>dist[x]=0);
  for(let h=0;h<q.length;h++){const k=Math.floor(q[h]/6),t=(q[h]%6+5)%6;for(let m=0;m<2*n;m++){const v=tab[set(t)][m^1][k]*6+t;if(dist[v]<0){dist[v]=dist[q[h]]+1;q.push(v)}}}
  let D=0;for(let k=0;k<N;k++)D=Math.max(D,dist[k*6]);
  if(D<8)continue;
  const par=Math.min(D,8+Math.floor(L/2)),pool=[];for(let k=0;k<N;k++)if(dist[k*6]==par)pool.push(k);
  const p=dec(pool[Math.floor(r()*pool.length)],n);
  return{L,sets,dist,par,rings:p.map((v,i)=>({p:v,gaps:[0],c:sets[0][i]}))};
 }
}
function xpath(lv,p,m){const out=[];let q=p.slice();for(;;m++){const t=m%6,d=lv.dist[enc(q)*6+t];if(!(d>0))return out;const rg=lv.sets[Math.floor(t/3)].map(c=>({c}));
 search:for(let i=0;i<q.length;i++)for(const s of[1,-1]){const u=q.slice();turn(rg,u,i,s*2);if(lv.dist[enc(u)*6+(t+1)%6]==d-1){q=u;out.push([i,s]);break search}}}}
g.K={gen,solve,turn,aligned,diff,otak,path,ekstrem,xpath};if(typeof module<'u')module.exports=g.K;
})(globalThis);
