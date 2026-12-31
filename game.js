const $=s=>document.querySelector(s),app=$('#app'),mod=$('#modal'),today=()=>new Date().toLocaleDateString('sv');
const themes=[['Pink Candy','#ff6fb5','#7a2ab8',320],['Rainbow','#ff5f6d','#2563eb',0],['Galaxy','#3b1d7a','#08051f',260],['Neon Cyber','#0f766e','#190033',170],['Crystal Blue','#38bdf8','#1e3a8a',195],['Golden Luxury','#b7860b','#2a1a02',42],['Purple Dream','#a855f7','#3b0764',280],['Emerald Forest','#10b981','#053b2c',140],['Dark Metal','#64748b','#0f172a',215],['Ocean','#0891b2','#082f49',185]];
const blank={last:1,open:1,stars:{},best:{},coins:100,theme:0,sfx:1,music:1,rings:0,wins:0,clean:0,daily:'',puzzle:'',save:null};
let S={...blank};try{S={...blank,...JSON.parse(localStorage.krm||'{}')}}catch{}
const store=()=>{try{localStorage.krm=JSON.stringify(S)}catch{}};
const paint=()=>{const t=themes[S.theme]||themes[0];document.body.style.setProperty('--a',t[1]);document.body.style.setProperty('--b',t[2])};
let ac,G,view='menu';
function tone(f,d=.08,v=.12,w='sine'){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=w;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}
const sfx=(...f)=>S.sfx&&f.forEach((x,i)=>setTimeout(()=>tone(x,.15),i*90));
let note=0;setInterval(()=>{if(S.music&&ac&&!document.hidden)tone([262,330,392,440,392,330][note++%6],.7,.035,'triangle')},650);
function h(html,acts={}){app.innerHTML=html;bind(app,acts)}
function bind(el,acts){el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{sfx(520);const[a,v]=b.dataset.a.split(':');acts[a](v)})}
const btn=(a,t,x='')=>`<button data-a="${a}" ${x}>${t}</button>`;
function pop(html,acts={}){mod.hidden=false;mod.innerHTML=`<div class="box">${html}${btn('x','Tutup')}</div>`;bind(mod,{x:()=>mod.hidden=true,...acts})}
const page=(title,body,acts)=>{view='page';G=null;h(`<div class="row">${btn('back','‹ Menu')}<h2>${title}</h2><span>🪙${S.coins}</span></div>${body}`,{back:menu,...acts})};
function menu(){view='menu';G=null;paint();h(`<img class="logo" src="assets/images/logo.png" alt="Logo"><div>🪙 ${S.coins}</div>${btn('play','▶ PLAY')}${S.save?btn('cont','Lanjutkan permainan'):''}<div class="grid">${[['select','Level Select'],['modes','Mode'],['daily','Daily Reward'],['themes','Themes'],['ach','Achievements'],['stats','Statistics'],['set','Settings'],['about','About Developer']].map(x=>btn(...x)).join('')}</div>`,{
 play:()=>start(S.last,'classic'),cont:()=>start(S.save.L,S.save.mode,S.save),select:()=>select(Math.floor((S.open-1)/50)),
 modes:()=>page('Mode',['classic','challenge','relax','daily','expert'].map(m=>btn('m:'+m,m.toUpperCase()+' MODE')).join(''),{m:m=>start(m=='expert'?401+Math.floor(Math.random()*100):m=='daily'?200:S.last,m)}),
 daily:()=>{const ok=S.daily!=today();if(ok){S.daily=today();S.coins+=50;store();sfx(523,659,784)}menu();pop(ok?'Hadiah hari ini: 🪙 50':'Sudah diambil. Kembali besok.')},
 themes:themePage,
 ach:()=>page('Achievements',[['Langkah pertama',S.wins,1],['Pembuka 100 cincin',S.rings,100],['Tanpa hint 10 kali',S.clean,10],['Rajin 50 level',S.wins,50],['Master 500 level',Object.keys(S.stars).length,500]].map(a=>`<p>${a[1]>=a[2]?'🏆':'🔒'} ${a[0]} (${Math.min(a[1],a[2])}/${a[2]})</p>`).join('')),
 stats:()=>page('Statistics',`<p>Level selesai: ${Object.keys(S.stars).length}</p><p>Total kemenangan: ${S.wins}</p><p>Cincin dibuka: ${S.rings}</p><p>Bintang: ${Object.values(S.stars).reduce((a,b)=>a+b,0)}</p>`),
 set:settings,about:()=>page('About','<p>KIRANA ROTATE MASTER</p><p>Developer: KIRANA CANTIK</p><p>Genre: Logic Puzzle Game</p><p>Platform: Android dan Web</p><p>Game puzzle logika memutar cincin, menyelaraskan celah, membuka pengunci, dan menyelesaikan berbagai tantangan.</p>')})}
function themePage(){paint();page('Themes',themes.map((t,i)=>btn('t:'+i,(i==S.theme?'✓ ':'')+t[0])).join(''),{t:i=>{S.theme=+i;store();themePage()}})}
function settings(){page('Settings',btn('s','Efek suara: '+(S.sfx?'ON':'OFF'))+btn('m','Musik: '+(S.music?'ON':'OFF'))+btn('ex','Export Save')+btn('im','Import Save')+btn('rs','Reset Data'),{
 s:()=>{S.sfx^=1;store();settings()},m:()=>{S.music^=1;store();settings()},
 ex:()=>pop(`<p>Salin teks ini:</p><textarea readonly>${btoa(JSON.stringify(S))}</textarea>`),
 im:()=>pop(`<textarea id="in" placeholder="Tempel save di sini"></textarea>${btn('ok','Import')}`,{ok:()=>{try{const d=JSON.parse(atob($('#in').value.trim()));if(!(d.open>=1&&d.open<=500&&d.stars))throw 0;S={...blank,...d};store();mod.hidden=true;menu()}catch{$('#in').value='Save tidak valid'}}}),
 rs:()=>pop('<p>Hapus semua progres?</p>'+btn('ok','Ya, hapus'),{ok:()=>{S={...blank};store();mod.hidden=true;menu()}})})}
function select(pg){const names=['Beginner','Easy','Medium','Hard','Expert'],first=[0,1,3,5,8];
 page('Level',`<div class="row">${names.map((n,i)=>btn('p:'+first[i],n,'style="font-size:11px"')).join('')}</div><div class="grid g5">${Array.from({length:50},(_,i)=>{const L=pg*50+i+1;return btn('l:'+L,`${L>S.open?'🔒':L}<small>${'★'.repeat(S.stars[L]||0)||'&nbsp;'}</small>`,L>S.open?'disabled':'')}).join('')}</div><div class="row">${btn('p:'+Math.max(0,pg-1),'‹')}<span>${pg+1}/10</span>${btn('p:'+Math.min(9,pg+1),'›')}</div>`,{p:v=>select(+v),l:v=>start(+v,'classic')})}
function start(L,mode,save){
 const day=today(),lv=mode=='daily'?K.gen(200,+(save?.day||day).replace(/-/g,'')):K.gen(L),R=lv.rings,p=R.map(r=>r.p),par=K.solve(R,p).cost;
 G={L,mode,day:save?.day||day,R,par,p:save?save.p:p,done:save?save.done:0,moves:save?save.moves:0,hist:save?save.hist:[],hint:0,used:save?save.used:0,sel:0,show:p.map(x=>x*Math.PI/6),fx:[],over:0};
 view='game';mod.hidden=true;
 h(`<div class="row">${btn('back','‹')}<b>${mode=='daily'?'Daily Puzzle':'Level '+L}</b><span id="coin"></span>${btn('pause','⏸','style="flex:0;min-width:48px"')}</div><div class="row"><img src="assets/images/logo.png" alt="" width="40" height="40"><span id="info"></span></div><canvas></canvas><div id="tip">${L<=3&&mode=='classic'?'Geser cincin sampai celahnya berada di panah atas.':'&nbsp;'}</div><div class="row">${btn('undo','Undo')}${btn('hint','Hint')}${btn('rl','⟲')}${btn('rr','⟳')}${btn('reset','Reset')}</div>`,{
  back:menu,pause:()=>pop('<h2>Jeda</h2><p>Tekan Tutup untuk lanjut.</p>'),undo,hint,rl:()=>step(G.sel,-1),rr:()=>step(G.sel,1),reset:()=>{S.save=null;start(G.L,G.mode)}});
 input($('canvas'));hud()}
const limit=()=>G.mode=='challenge'?G.par+3:Infinity;
function hud(){G.sel=Math.max(G.sel,G.done);$('#coin').textContent='🪙'+S.coins;$('#info').textContent=`Cincin ${G.done}/${G.R.length} | Langkah ${G.moves}${G.mode=='relax'?'':G.mode=='challenge'?'/'+limit():' | Target '+G.par}`}
function persist(){const{L,mode,day,p,done,moves,hist,used}=G;S.last=mode=='classic'?L:S.last;S.save={L,mode,day,p,done,moves,hist,used};store()}
function step(i,s){const g=G;if(!g||g.over||i<g.done)return;if(g.R[i].dir&&s<0){$('#tip').textContent='Cincin satu arah: hanya bisa ⟳';return}
 g.hist.push([g.p.slice(),g.done]);if(g.hist.length>200)g.hist.shift();K.turn(g.R,g.p,i,s);g.moves++;g.hint=0;sfx(240+i*40);release();persist();hud();
 if(g.done==g.R.length)win();else if(g.moves>=limit()){g.over=1;S.save=null;store();sfx(200,150);pop('<h2>Langkah habis</h2>'+btn('a','Coba lagi'),{a:()=>start(g.L,g.mode),x:menu})}}
function release(){while(G.done<G.R.length&&K.aligned(G.R,G.p,G.done)){const i=G.done++;S.rings++;sfx(660,880);navigator.vibrate?.(30);for(let k=0;k<40;k++)G.fx.push({i,a:k/40*6.283,d:0,v:1+Math.random()*4,t:1})}}
function undo(){const x=G.hist.pop();if(!x||G.over)return;[G.p,G.done]=x;G.moves++;G.sel=G.done;persist();hud()}
function hint(){const g=G;if(g.over)return;const m=K.solve(g.R,g.p,g.done).moves;if(!m.length)return;if(g.hint<3){if(S.coins<10){pop('Koin tidak cukup.');return}S.coins-=10;g.hint++;g.used=1}
 const[i,s]=m[0],n=x=>`cincin ${x+1}`;g.sel=i;$('#tip').textContent=g.hint==1?`Putar ${n(i)} (dari luar)`:g.hint==2?`Putar ${n(i)} ${s>0?'⟳':'⟲'}`:m.slice(0,4).map(([j,k])=>`${n(j)} ${k>0?'⟳':'⟲'}${Math.abs(k)}`).join(', ');persist();hud()}
function win(){const g=G;g.over=1;S.save=null;const stars=g.mode=='relax'||g.moves<=g.par?3:g.moves<=g.par+4?2:1;let c=0;
 if(g.mode=='daily'){if(S.puzzle!=g.day){S.puzzle=g.day;c=60}}else if(!S.stars[g.L]){c=15+(g.used?0:5)+(g.moves<=g.par?10:0)}
 if(g.mode!='daily'&&g.mode!='relax'){S.stars[g.L]=Math.max(stars,S.stars[g.L]||0);S.best[g.L]=Math.min(g.moves,S.best[g.L]||1e9);if(g.mode=='classic'){S.open=Math.max(S.open,Math.min(500,g.L+1));S.last=Math.min(500,g.L+1)}}
 S.coins+=c;S.wins++;if(!g.used)S.clean++;store();sfx(523,659,784,1047);
 setTimeout(()=>{if(G!=g)return;pop(`<h2>Level berhasil!</h2><h1>${'⭐'.repeat(stars)}</h1><p>Skor ${Math.max(100,1000-(g.moves-g.par)*50)} | 🪙 +${c}</p>${g.mode=='daily'?'':btn('n','Level berikutnya')}`,{n:()=>start(g.mode=='expert'?401+Math.floor(Math.random()*100):Math.min(500,g.L+1),g.mode),x:menu})},700)}
function geo(c){const W=c.clientWidth,H=c.clientHeight,R=Math.min(W,H)*.46,w=R*.86/Math.max(G.R.length,3);return{W,H,x:W/2,y:H/2,R,w,r:i=>R-w*(i+.5)}}
function input(c){let last,acc=0,ring;const ang=e=>{const b=c.getBoundingClientRect(),o=geo(c),x=e.clientX-b.left-o.x,y=e.clientY-b.top-o.y;return[Math.atan2(y,x),Math.hypot(x,y),o]};
 c.onpointerdown=e=>{const[a,d,o]=ang(e),i=Math.floor((o.R-d)/o.w);ring=i>=G.done&&i<G.R.length?i:null;if(ring!=null){G.sel=ring;last=a;acc=0;c.setPointerCapture(e.pointerId)}};
 c.onpointermove=e=>{if(ring==null)return;const[a]=ang(e);acc+=Math.atan2(Math.sin(a-last),Math.cos(a-last));last=a;while(ring!=null&&Math.abs(acc)>Math.PI/6){const s=Math.sign(acc),d=G.done;acc-=s*Math.PI/6;step(ring,s);if(G.done!=d||G.over)ring=null}};
 c.onpointerup=c.onpointercancel=()=>ring=null}
function draw(){requestAnimationFrame(draw);const c=$('canvas');if(view!='game'||!G||!c||document.hidden)return;
 const o=geo(c),k=Math.min(devicePixelRatio,2);if(c.width!=Math.round(o.W*k)||c.height!=Math.round(o.H*k)){c.width=Math.round(o.W*k);c.height=Math.round(o.H*k)}
 const x=c.getContext('2d');x.setTransform(k,0,0,k,0,0);x.clearRect(0,0,o.W,o.H);x.lineCap='butt';
 x.fillStyle='#ffd54a';x.beginPath();x.moveTo(o.x,o.y-o.R+2);x.lineTo(o.x-10,o.y-o.R-14);x.lineTo(o.x+10,o.y-o.R-14);x.fill();
 G.R.forEach((r,i)=>{const t=G.p[i]*Math.PI/6;G.show[i]+=Math.atan2(Math.sin(t-G.show[i]),Math.cos(t-G.show[i]))*.25;if(i<G.done)return;
  const hue=r.gold?45:(themes[S.theme][3]+i*67)%360,rad=o.r(i),lw=o.w*.72;
  const gaps=r.gaps.map(g=>((G.show[i]+g*Math.PI/6-Math.PI/2)%6.2832+6.2832)%6.2832).sort((a,b)=>a-b);
  const arcs=()=>gaps.forEach((a,j)=>{x.beginPath();x.arc(o.x,o.y,rad,a+.22,(gaps[j+1]??gaps[0]+6.2832)-.22);x.stroke()});
  x.lineWidth=lw;x.strokeStyle=`hsl(${hue} 80% 25%)`;x.save();x.translate(0,6);arcs();x.restore();
  const gr=x.createLinearGradient(o.x-rad,o.y-rad,o.x+rad,o.y+rad);gr.addColorStop(0,`hsl(${hue} 95% 78%)`);gr.addColorStop(.45,`hsl(${hue} 90% 52%)`);gr.addColorStop(.6,`hsl(${hue} 95% 70%)`);gr.addColorStop(1,`hsl(${hue} 85% 42%)`);
  x.strokeStyle=gr;if(i==G.done){x.shadowColor='#fff';x.shadowBlur=Math.abs(Math.sin(G.show[i]/2))<.3?22:6}arcs();x.shadowBlur=0;
  x.fillStyle='#fff';x.font='bold 12px sans-serif';x.textAlign='center';x.textBaseline='middle';
  const lab=gaps[0]+3.14/gaps.length;x.fillText((i+1)+(r.dir?' ⟳':'')+(r.c.length?' 🔗'+r.c.map(z=>(z[0]+1)+(z[1]>0?'+':'−')).join(' '):''),o.x+Math.cos(lab)*rad,o.y+Math.sin(lab)*rad);
  if(r.hide&&Math.min(G.p[i],12-G.p[i])>2){x.strokeStyle=`hsl(${hue} 90% 55%)`;gaps.forEach(a=>{x.beginPath();x.arc(o.x,o.y,rad,a-.23,a+.23);x.stroke()})}});
 G.fx=G.fx.filter(f=>(f.t-=.02)>0);for(const f of G.fx){f.d+=f.v;const d=o.r(f.i)+f.d;x.globalAlpha=f.t;x.fillStyle=`hsl(${f.i*67+40} 100% 70%)`;x.fillRect(o.x+Math.cos(f.a)*d,o.y+Math.sin(f.a)*d,5,5)}x.globalAlpha=1}
$('#splash').onclick=()=>{ac=new(window.AudioContext||window.webkitAudioContext)();$('#splash').hidden=true};
window.Capacitor?.Plugins?.App?.addListener('backButton',()=>{if(!mod.hidden)mod.hidden=true;else if(view!='menu')menu();else Capacitor.Plugins.App.exitApp()});
if('serviceWorker'in navigator&&!window.Capacitor)navigator.serviceWorker.register('service-worker.js');
menu();draw();
