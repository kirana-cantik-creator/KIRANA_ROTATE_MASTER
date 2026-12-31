const K=require('./levels.js');let bad=0;
for(let L=1;L<=500;L++){const{rings:R}=K.gen(L),p=R.map(r=>r.p),s=K.solve(R,p);let done=0;const rel=()=>{while(done<R.length&&K.aligned(R,p,done))done++};rel();
 for(let g=0;done<R.length&&g<50;g++){const[i,n]=K.solve(R,p,done).moves[0];K.turn(R,p,i,Math.sign(n));rel()}
 if(done<R.length||!s.cost){bad++;console.log('gagal',L)}}
console.log('500 level diuji, gagal:',bad);
