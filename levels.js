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
g.K={gen,solve,turn,aligned,diff};if(typeof module<'u')module.exports=g.K;
})(globalThis);
