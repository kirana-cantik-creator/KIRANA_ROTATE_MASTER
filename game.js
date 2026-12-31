const VERSI='1.5.0',WA='085604987866';
const $=s=>document.querySelector(s),app=$('#app'),mod=$('#modal'),today=()=>new Date().toLocaleDateString('sv');
const themes=[['Pink Candy','#ff6fb5','#7a2ab8',320],['Rainbow','#ff5f6d','#2563eb',0],['Galaxy','#3b1d7a','#08051f',260],['Neon Cyber','#0f766e','#190033',170],['Crystal Blue','#38bdf8','#1e3a8a',195],['Golden Luxury','#b7860b','#2a1a02',42],['Purple Dream','#a855f7','#3b0764',280],['Emerald Forest','#10b981','#053b2c',140],['Dark Metal','#64748b','#0f172a',215],['Ocean','#0891b2','#082f49',185]];
const blank={last:1,open:1,stars:{},best:{},coins:100,theme:0,sfx:1,music:1,rings:0,wins:0,clean:0,daily:'',puzzle:'',save:null,otak:1,notes:'',greet:['Semangat, ya!','Kamu pintar!','Kamu hebat!','Ayo main bersama Kirana!'],voice:1,waktu:0,ingat:1,ekstrem:1};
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
function menu(){mod.hidden=true;view='menu';G=null;paint();h(`<img class="logo" src="assets/images/logo.png" alt="Logo"><div>🪙 ${S.coins}</div>${btn('play','▶ PLAY')}${S.save?btn('cont','Lanjutkan permainan'):''}${btn('otak','🧠 OTAK MASTER (sulit) Lv '+S.otak)}<div class="grid">${btn('note','📝 Catatan Kirana')}${btn('sync','☁ Sinkron Gist')}${btn('sapa','🎤 Sapaan Kirana')}${btn('ekstrem','💥 Gabungan Ekstrem Lv '+S.ekstrem)}${btn('waktu','⏱ Kejar Waktu')}${btn('ingat','🧩 Ingat Celah Lv '+S.ingat)}</div><div class="grid">${[['select','Level Select'],['modes','Mode'],['daily','Daily Reward'],['themes','Themes'],['ach','Achievements'],['stats','Statistics'],['set','Settings'],['about','About Developer']].map(x=>btn(...x)).join('')}</div><small>v${VERSI} dibuat oleh KIRANA CANTIK</small>`,{
 otak:()=>start(S.otak,'otak'),sapa:greetPage,waktu:startTime,ekstrem:()=>start(S.ekstrem,'ekstrem'),ingat:()=>start(S.ingat,'ingat'),note:notes,sync:gist,
 play:()=>start(S.last,'classic'),cont:()=>start(S.save.L,S.save.mode,S.save),select:()=>select(Math.floor((S.open-1)/50)),
 modes:()=>page('Mode',['classic','challenge','relax','daily','expert'].map(m=>btn('m:'+m,m.toUpperCase()+' MODE')).join(''),{m:m=>start(m=='expert'?401+Math.floor(Math.random()*100):m=='daily'?200:S.last,m)}),
 daily:()=>{const ok=S.daily!=today();if(ok){S.daily=today();S.coins+=50;store();sfx(523,659,784)}menu();pop(ok?'Hadiah hari ini: 🪙 50':'Sudah diambil. Kembali besok.')},
 themes:themePage,
 ach:()=>page('Achievements',[['Langkah pertama',S.wins,1],['Pembuka 100 cincin',S.rings,100],['Tanpa hint 10 kali',S.clean,10],['Rajin 50 level',S.wins,50],['Master 500 level',Object.keys(S.stars).length,500]].map(a=>`<p>${a[1]>=a[2]?'🏆':'🔒'} ${a[0]} (${Math.min(a[1],a[2])}/${a[2]})</p>`).join('')),
 stats:()=>page('Statistics',`<p>Level selesai: ${Object.keys(S.stars).length}</p><p>Total kemenangan: ${S.wins}</p><p>Cincin dibuka: ${S.rings}</p><p>Bintang: ${Object.values(S.stars).reduce((a,b)=>a+b,0)}</p>`),
 set:settings,about:()=>page('About','<p>KIRANA ROTATE MASTER</p><p>Developer: KIRANA CANTIK</p><p>Genre: Logic Puzzle Game</p><p>Platform: Android dan Web</p><p>Game puzzle logika memutar cincin, menyelaraskan celah, membuka pengunci, dan menyelesaikan berbagai tantangan.</p><p>Versi '+VERSI+'</p><p>Game dibuat oleh KIRANA CANTIK</p><p>Kritik dan saran WhatsApp: '+WA+'</p><p><a style="color:#ffe08a" href="https://wa.me/62'+WA.slice(1)+'" target="_blank">Kirim pesan WhatsApp</a></p>')})}
function notes(){page('Catatan Kirana','<textarea id="nt" style="height:55vh;font:inherit;padding:10px;flex:none" placeholder="Tulis catatanmu di sini (tersimpan otomatis)"></textarea>');const t=$('#nt');t.value=S.notes;t.oninput=()=>{S.notes=t.value;store()}}
function gist(){let c={};try{c=JSON.parse(localStorage.krmGist||'{}')}catch{}
 page('Sinkron Gist',`<p>Tempel GitHub token (izin gist saja). Token hanya disimpan di perangkat ini.</p><input id="tk" type="password" placeholder="Token" style="padding:10px"><input id="gid" placeholder="Gist ID (kosongkan untuk otomatis)" style="padding:10px">${btn('up','⬆ Kirim ke Gist')}${btn('down','⬇ Ambil dari Gist')}<p id="st"></p>`,{up:()=>run(true),down:()=>run(false)});
 $('#tk').value=c.token||'';$('#gid').value=c.id||'';
 const say=m=>{const e=$('#st');if(e)e.textContent=m},keep=()=>{try{localStorage.krmGist=JSON.stringify(c)}catch{}};
 async function api(path,method='GET',body){const r=await fetch('https://api.github.com/gists'+path,{method,cache:'no-store',headers:{Authorization:'Bearer '+c.token,Accept:'application/vnd.github+json'},body:body&&JSON.stringify(body)});if(!r.ok)throw Error('GitHub menolak ('+r.status+')');return r.json()}
 async function run(up){c={token:$('#tk').value.trim(),id:$('#gid').value.trim()};if(!c.token)return say('Isi token dulu.');say('Memproses...');
  try{if(!c.id)c.id=(await api('?per_page=100')).find(x=>x.files['kirana-save.json'])?.id||'';
   if(up){const b={description:'Save KIRANA ROTATE MASTER',files:{'kirana-save.json':{content:JSON.stringify(S)}}};if(!c.id)b.public=false;c.id=(await api(c.id?'/'+c.id:'',c.id?'PATCH':'POST',b)).id;keep();$('#gid').value=c.id;say('Berhasil dikirim.')}
   else{if(!c.id)return say('Belum ada save di Gist.');const file=(await api('/'+c.id)).files['kirana-save.json'],x=JSON.parse(file.content);if(!x.stars||!(x.open>=1))throw Error('Save tidak valid');keep();
    pop('<p>Ganti progres dan catatan di perangkat ini dengan data dari Gist?</p>'+btn('ok','Ya, ganti'),{ok:()=>{S={...blank,...x};store();mod.hidden=true;menu()}});say('')}
  }catch(e){say('Gagal: '+e.message)}}}
let rec={};try{rec=JSON.parse(localStorage.krmRec||'{}')}catch{}
const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function speak(t){if(!S.voice)return;if(rec[t])new Audio(rec[t]).play().catch(()=>{});else if(window.speechSynthesis){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='id-ID';u.pitch=1.4;speechSynthesis.speak(u)}}
function greet(){const e=$('#greet'),t=S.greet[Math.floor(Math.random()*S.greet.length)];if(e&&t){e.textContent='🌸 Kirana: '+t;speak(t)}}
function help(){pop(`<h2>Bantuan</h2><p>Angka besar = nomor cincin. Geser cincin, atau sentuh lalu tekan ⟲ (kiri) / ⟳ (kanan).</p><p>${G.mode=='otak'?'Semua celah harus menghadap panah atas bersamaan.':'Bawa celah cincin terluar ke panah atas, lalu lanjut ke dalam.'}</p><p>"Searah" ikut berputar ke arah yang sama, "lawan" ke arah sebaliknya.</p><p>Hint: 10 koin.</p>`)}
let mr;
function keepRec(t,blob){if(blob.size>400000)return pop('Suara terlalu besar. Pakai rekaman pendek.');const fr=new FileReader();fr.onload=()=>{const next={...rec,[t]:fr.result};try{localStorage.krmRec=JSON.stringify(next);rec=next}catch{return pop('Penyimpanan penuh. Hapus rekaman lain.')}if(view=='page')greetPage()};fr.readAsDataURL(blob)}
async function record(i){const t=S.greet[i];if(mr?.state=='recording'){mr.stop();return}
 try{const st=await navigator.mediaDevices.getUserMedia({audio:true}),part=[];mr=new MediaRecorder(st);mr.ondataavailable=e=>part.push(e.data);mr.onstop=()=>{st.getTracks().forEach(x=>x.stop());keepRec(t,new Blob(part,{type:mr.mimeType}))};mr.start();const m=mr;setTimeout(()=>m.state=='recording'&&m.stop(),5000);
  pop('<h2>Sedang merekam...</h2><p>Maksimal 5 detik.</p>'+btn('s','⏹ Selesai'),{s:()=>{m.state=='recording'&&m.stop();mod.hidden=true},x:()=>{m.state=='recording'&&m.stop();mod.hidden=true}})}
 catch{pop('Mikrofon tidak bisa dipakai di sini. Gunakan tombol Pilih file suara, atau rekam di versi GitHub Pages.')}}
function greetPage(){page('Sapaan Kirana',`${btn('v','Suara sapaan: '+(S.voice?'ON':'OFF'))}<p>Edit (satu sapaan per baris), lalu Simpan.</p><textarea id="gt" style="height:130px;flex:none;font:inherit"></textarea>${btn('save','Simpan sapaan')}`+S.greet.map((t,i)=>`<p>${rec[t]?'🎙 ':''}${esc(t)}</p><div class="row">${btn('p:'+i,'▶')}${btn('r:'+i,'● Rekam')}<label class="pick">📁 Pilih file suara<input type="file" accept="audio/*" data-i="${i}" hidden></label>${btn('d:'+i,'Hapus suara')}</div>`).join(''),{
 v:()=>{S.voice^=1;store();greetPage()},save:()=>{const l=$('#gt').value.split('\n').map(x=>x.trim()).filter(Boolean);if(l.length){S.greet=l;store()}greetPage()},
 p:i=>speak(S.greet[i]),r:record,d:i=>{delete rec[S.greet[i]];try{localStorage.krmRec=JSON.stringify(rec)}catch{}greetPage()}});
 $('#gt').value=S.greet.join('\n');app.querySelectorAll('[data-i]').forEach(n=>n.onchange=()=>n.files[0]&&keepRec(S.greet[n.dataset.i],n.files[0]))}
function giveUp(){const g=G;if(!g||(g.over&&!g.stuck))return;g.over=1;g.blind=false;if(g.mode!='ingat')S.save=null;store();$('#cek')?.remove();
 const p0=g.p.slice(),done0=g.done,moves=[];
 if(g.mode=='ekstrem')moves.push(...K.xpath(g.lv,p0,g.moves));else if(g.mode=='otak')moves.push(...K.path(g.lv,p0,999));else for(const[i,s]of K.solve(g.R,p0,done0).moves)for(let k=0;k<Math.abs(s);k++)moves.push([i,Math.sign(s)]);
 const name=([i,s])=>`cincin ${i+1} ${s>0?'⟳ kanan':'⟲ kiri'}`;let run=0;
 const free=()=>{if(g.mode=='otak'||g.mode=='ekstrem'){if(g.R.every((_,i)=>K.aligned(g.R,g.p,i)))g.done=g.R.length}else while(g.done<g.R.length&&K.aligned(g.R,g.p,g.done))g.done++};
 function play(){const me=++run;let k=0;g.p=p0.slice();g.done=done0;g.mark=null;g.ph=0;hud();$('#tip').textContent=`Perhatikan: ${moves.length} langkah`;
  const next=()=>{if(G!=g||me!=run)return;if(k==moves.length){g.mark=null;$('#tip').textContent='Selesai! Tekan Replay untuk melihat lagi.';return}
   const[i,s]=moves[k++];g.mark=i;if(g.mode=='ekstrem'){g.R.forEach((r,j)=>r.c=g.lv.sets[Math.floor((g.moves+k-1)%6/3)][j]);g.ph=k}K.turn(g.R,g.p,i,s*g.unit);free();hud();sfx(240+i*40);$('#tip').textContent=`Langkah ${k}/${moves.length}: putar ${name(moves[k-1])}`;setTimeout(next,1300)};
  setTimeout(next,1200)}
 $('#ctl').innerHTML=btn('re','🔁 Replay')+btn('all','Daftar langkah')+btn('again','Coba sendiri');
 bind($('#ctl'),{re:play,all:()=>pop('<h2>Urutan solusi</h2><div class="list">'+moves.map((m,i)=>`<p>${i+1}. Putar ${name(m)}</p>`).join('')+'</div>'),again:()=>start(g.L,g.mode)});
 play()}
let T={left:0,score:0};
function startTime(){T={left:60000,score:0};start(1+Math.floor(Math.random()*40),'waktu')}
const mem=L=>({rings:Array.from({length:Math.min(5,2+Math.floor((L-1)/3))},()=>({p:1+Math.floor(Math.random()*11),gaps:[0],c:[]}))});
const timeText=()=>{$('#info').textContent=`⏱ ${Math.ceil(Math.max(0,T.left)/1000)} dtk | Skor ${T.score} | Rekor ${S.waktu}`};
setInterval(()=>{const g=G;if(view!='game'||!g||g.mode!='waktu'||g.over||!mod.hidden||document.hidden)return;T.left-=250;timeText();
 if(T.left<=0){g.over=1;S.waktu=Math.max(S.waktu,T.score);store();sfx(200,150);pop(`<h2>Waktu habis!</h2><p>Skor ${T.score} | Rekor ${S.waktu}</p>`+btn('a','Main lagi'),{a:()=>{mod.hidden=true;startTime()},x:menu})}},250);
function extra(){const g=G;
 if(g.mode=='ekstrem'){$('[data-a=undo]').remove();$('[data-a=hint]').remove()}
 if(g.mode=='waktu'){$('[data-a=giveup]').remove();timeText()}
 if(g.mode!='ingat')return;
 g.over=1;const sec=2+g.R.length;$('#tip').textContent=`Hafalkan posisi celah! ${sec} detik...`;
 setTimeout(()=>{if(G!=g)return;g.blind=true;g.over=0;$('#tip').textContent='Putar sampai menurutmu semua celah di panah atas, lalu Cek.';
  $('#ctl').insertAdjacentHTML('beforebegin','<button id="cek" style="flex:none">✅ Cek</button>');
  $('#cek').onclick=()=>{if(g.over)return;g.over=1;g.blind=false;$('#cek').remove();const ok=g.R.every((_,i)=>K.aligned(g.R,g.p,i));
   if(ok){if(g.L>=S.ingat){S.ingat=g.L+1;S.coins+=20}S.wins++;store();greet();sfx(523,659,784)}else sfx(200,150);
   setTimeout(()=>G==g&&pop(`<h2>${ok?'Ingatanmu hebat!':'Belum pas'}</h2>`+btn('a',ok?'Level berikutnya':'Coba lagi'),{a:()=>{mod.hidden=true;start(ok?g.L+1:g.L,'ingat')},x:menu}),900)}},sec*1000)}
function themePage(){paint();page('Themes',themes.map((t,i)=>btn('t:'+i,(i==S.theme?'✓ ':'')+t[0])).join(''),{t:i=>{S.theme=+i;store();themePage()}})}
function settings(){page('Settings',btn('s','Efek suara: '+(S.sfx?'ON':'OFF'))+btn('m','Musik: '+(S.music?'ON':'OFF'))+btn('ex','Export Save')+btn('im','Import Save')+btn('rs','Reset Data'),{
 s:()=>{S.sfx^=1;store();settings()},m:()=>{S.music^=1;store();settings()},
 ex:()=>pop(`<p>Salin teks ini:</p><textarea readonly>${btoa(JSON.stringify(S))}</textarea>`),
 im:()=>pop(`<textarea id="in" placeholder="Tempel save di sini"></textarea>${btn('ok','Import')}`,{ok:()=>{try{const d=JSON.parse(atob($('#in').value.trim()));if(!(d.open>=1&&d.open<=500&&d.stars))throw 0;S={...blank,...d};store();mod.hidden=true;menu()}catch{$('#in').value='Save tidak valid'}}}),
 rs:()=>pop('<p>Hapus semua progres?</p>'+btn('ok','Ya, hapus'),{ok:()=>{S={...blank};store();mod.hidden=true;menu()}})})}
function select(pg){const names=['Beginner','Easy','Medium','Hard','Expert'],first=[0,1,3,5,8];
 page('Level',`<div class="row">${names.map((n,i)=>btn('p:'+first[i],n,'style="font-size:11px"')).join('')}</div><div class="grid g5">${Array.from({length:50},(_,i)=>{const L=pg*50+i+1;return btn('l:'+L,`${L>S.open?'🔒':L}<small>${'★'.repeat(S.stars[L]||0)||'&nbsp;'}</small>`,L>S.open?'disabled':'')}).join('')}</div><div class="row">${btn('p:'+Math.max(0,pg-1),'‹')}<span>${pg+1}/10</span>${btn('p:'+Math.min(9,pg+1),'›')}</div>`,{p:v=>select(+v),l:v=>start(+v,'classic')})}
function start(L,mode,save){
 const day=today(),lv=mode=='ekstrem'?K.ekstrem(L):mode=='ingat'?mem(L):mode=='otak'?K.otak(L):mode=='daily'?K.gen(200,+(save?.day||day).replace(/-/g,'')):K.gen(L),R=lv.rings,p=R.map(r=>r.p),par=lv.par??K.solve(R,p).cost;
 G={log:save?.log||[],lv,unit:mode=='otak'||mode=='ekstrem'?2:1,L,mode,day:save?.day||day,R,par,p:save?save.p:p,done:save?save.done:0,moves:save?save.moves:0,hist:save?save.hist:[],hint:0,used:save?save.used:0,sel:0,show:p.map(x=>x*Math.PI/6),fx:[],over:0};
 view='game';mod.hidden=true;
 h(`<div class="row">${btn('back','‹')}<b>${mode=='daily'?'Daily Puzzle':mode=='ekstrem'?'Ekstrem '+L:mode=='waktu'?'Kejar Waktu':mode=='ingat'?'Ingat Celah '+L:(mode=='otak'?'Otak Master ':'Level ')+L}</b><span id="coin"></span>${btn('pause','⏸','style="flex:0;min-width:48px"')}</div><div class="row"><img src="assets/images/logo.png" alt="" width="40" height="40"><span id="info"></span></div><div id="links"></div><canvas></canvas><div id="greet"></div><div class="row"><button data-a="log" id="log"></button><button data-a="giveup">🏳 Menyerah</button></div><div id="tip">${mode=='otak'?'Sejajarkan SEMUA celah bersamaan. 🔗 = ikut berputar.':L<=3&&mode=='classic'?'Geser cincin sampai celahnya berada di panah atas.':'&nbsp;'}</div><div class="row" id="ctl">${btn('undo','Undo')}${btn('hint','Hint')}${btn('rl','⟲')}${btn('rr','⟳')}${btn('reset','Reset')}${btn('help','?')}</div>`,{
  giveup:()=>pop('<p>Menyerah dan lihat caranya? Level ini tidak dihitung menang.</p>'+btn('ok','Ya, tunjukkan'),{ok:()=>{mod.hidden=true;giveUp()}}),
  help,log:()=>pop('<h2>Log putaran</h2><div class="list">'+(G.log.map((t,i)=>`<p>${i+1}. ${t}</p>`).join('')||'<p>Belum ada putaran.</p>')+'</div>'),
  back:menu,pause:()=>pop('<h2>Jeda</h2><p>Tekan Tutup untuk lanjut.</p>'),undo,hint,rl:()=>step(G.sel,-1),rr:()=>step(G.sel,1),reset:()=>{if(!['waktu','ingat'].includes(G.mode))S.save=null;start(G.L,G.mode)}});
 input($('canvas'));hud();greet();extra()}
const limit=()=>G.mode=='ekstrem'?G.par:G.mode=='challenge'?G.par+3:G.mode=='otak'?G.par+Math.max(2,6-Math.floor(G.L/15)):Infinity;
function hud(){G.sel=Math.max(G.sel,G.done);
 if(G.mode=='ekstrem'){const t=(G.moves+(G.ph||0))%6;G.R.forEach((r,i)=>r.c=G.lv.sets[Math.floor(t/3)][i]);$('#tip').textContent=`⚠ Pola ${t<3?'A':'B'}: berubah setelah ${3-t%3} langkah lagi.`}
 $('#links').innerHTML=G.R.map((r,i)=>r.c.length&&i>=G.done?`<span><b>${i+1}</b> ikut: ${r.c.map(([j,k])=>`${j+1} ${k>0?'searah':'lawan'}`).join(', ')}</span>`:'').join('');
 $('#log').textContent=G.log.length?'Log: '+G.log.slice(-3).map((t,i)=>`${G.log.length-Math.min(3,G.log.length)+i+1}) ${t}`).join('  '):'Log putaran: belum ada';
$('#coin').textContent='🪙'+S.coins;$('#info').textContent=`Cincin ${G.done}/${G.R.length} | Langkah ${G.moves}${G.mode=='relax'?'':G.mode=='otak'||G.mode=='ekstrem'?'/'+limit()+' | Target '+G.par:G.mode=='challenge'?'/'+limit():' | Target '+G.par}`}
function persist(){if(['waktu','ingat'].includes(G.mode))return store();const{L,mode,day,p,done,moves,hist,used,log}=G;S.last=mode=='classic'?L:S.last;S.save={L,mode,day,p,done,moves,hist,used,log};store()}
function step(i,s){const g=G;if(!g||g.over||i<g.done)return;if(g.R[i].dir&&s<0){$('#tip').textContent='Cincin satu arah: hanya bisa ⟳';return}
 g.hist.push([g.p.slice(),g.done]);if(g.hist.length>200)g.hist.shift();K.turn(g.R,g.p,i,s*g.unit);g.moves++;g.hint=0;g.log.push(`Cincin ${i+1} ${s>0?'⟳ kanan':'⟲ kiri'}`);sfx(240+i*40);release();persist();hud();
 if(g.done==g.R.length)win();else if(g.moves>=limit()){g.over=1;S.save=null;store();sfx(200,150);g.stuck=1;pop('<h2>Langkah habis</h2>'+btn('a','Coba lagi')+btn('b','Lihat caranya'),{a:()=>start(g.L,g.mode),b:()=>{mod.hidden=true;giveUp()},x:menu})}}
function release(){if(G.mode=='ingat')return;if((G.mode=='otak'||G.mode=='ekstrem')&&!G.R.every((_,i)=>K.aligned(G.R,G.p,i)))return;while(G.done<G.R.length&&K.aligned(G.R,G.p,G.done)){const i=G.done++;S.rings++;sfx(660,880);navigator.vibrate?.(30);for(let k=0;k<40;k++)G.fx.push({i,a:k/40*6.283,d:0,v:1+Math.random()*4,t:1})}}
function undo(){const x=G.hist.pop();if(!x||G.over)return;[G.p,G.done]=x;G.moves++;G.sel=G.done;G.log.push('↩ Undo');persist();hud()}
function hint(){const g=G;if(g.over)return;const m=g.mode=='otak'?K.path(g.lv,g.p):K.solve(g.R,g.p,g.done).moves;if(!m.length)return;if(g.hint<3){if(S.coins<10){pop('Koin tidak cukup.');return}S.coins-=10;g.hint++;g.used=1}
 const[i,s]=m[0],n=x=>`cincin ${x+1}`;g.sel=i;$('#tip').textContent=g.hint==1?`Putar ${n(i)} (dari luar)`:g.hint==2?`Putar ${n(i)} ${s>0?'⟳':'⟲'}`:m.slice(0,4).map(([j,k])=>`${n(j)} ${k>0?'⟳':'⟲'}${Math.abs(k)}`).join(', ');persist();hud()}
function win(){const g=G;g.over=1;if(g.mode=='waktu'){T.score++;T.left+=8000;S.wins++;store();sfx(660,880);setTimeout(()=>G==g&&start(1+Math.floor(Math.random()*40),'waktu'),700);return}S.save=null;const stars=g.mode=='relax'||g.moves<=g.par?3:g.moves<=g.par+4?2:1;let c=0;
 if(g.mode=='daily'){if(S.puzzle!=g.day){S.puzzle=g.day;c=60}}else if(g.mode=='otak'){if(g.L>=S.otak){c=30;S.otak=g.L+1}}
 else if(g.mode=='ekstrem'){if(g.L>=S.ekstrem){c=50;S.ekstrem=g.L+1}}
 else if(!S.stars[g.L]){c=15+(g.used?0:5)+(g.moves<=g.par?10:0)}
 if(!['daily','relax','otak','ekstrem'].includes(g.mode)){S.stars[g.L]=Math.max(stars,S.stars[g.L]||0);S.best[g.L]=Math.min(g.moves,S.best[g.L]||1e9);if(g.mode=='classic'){S.open=Math.max(S.open,Math.min(500,g.L+1));S.last=Math.min(500,g.L+1)}}
 greet();S.coins+=c;S.wins++;if(!g.used)S.clean++;store();sfx(523,659,784,1047);
 setTimeout(()=>{if(G!=g)return;pop(`<h2>Level berhasil!</h2><h1>${'⭐'.repeat(stars)}</h1><p>Skor ${Math.max(100,1000-(g.moves-g.par)*50)} | 🪙 +${c}</p>${g.mode=='daily'?'':btn('n','Level berikutnya')}`,{n:()=>start(g.mode=='expert'?401+Math.floor(Math.random()*100):g.mode=='otak'||g.mode=='ekstrem'?g.L+1:Math.min(500,g.L+1),g.mode),x:menu})},700)}
function geo(c){const W=c.clientWidth,H=c.clientHeight,R=Math.min(W,H)*.46,w=R*.86/Math.max(G.R.length,3);return{W,H,x:W/2,y:H/2,R,w,r:i=>R-w*(i+.5)}}
function input(c){let last,acc=0,ring;const ang=e=>{const b=c.getBoundingClientRect(),o=geo(c),x=e.clientX-b.left-o.x,y=e.clientY-b.top-o.y;return[Math.atan2(y,x),Math.hypot(x,y),o]};
 c.onpointerdown=e=>{const[a,d,o]=ang(e),i=Math.floor((o.R-d)/o.w);ring=i>=G.done&&i<G.R.length?i:null;if(ring!=null){G.sel=ring;last=a;acc=0;c.setPointerCapture(e.pointerId)}};
 c.onpointermove=e=>{if(ring==null)return;const[a]=ang(e);acc+=Math.atan2(Math.sin(a-last),Math.cos(a-last));last=a;while(ring!=null&&Math.abs(acc)>G.unit*Math.PI/6){const s=Math.sign(acc),d=G.done;acc-=s*G.unit*Math.PI/6;step(ring,s);if(G.done!=d||G.over)ring=null}};
 c.onpointerup=c.onpointercancel=()=>ring=null}
function draw(){requestAnimationFrame(draw);const c=$('canvas');if(view!='game'||!G||!c||document.hidden)return;
 const o=geo(c),k=Math.min(devicePixelRatio,2);if(c.width!=Math.round(o.W*k)||c.height!=Math.round(o.H*k)){c.width=Math.round(o.W*k);c.height=Math.round(o.H*k)}
 const x=c.getContext('2d');x.setTransform(k,0,0,k,0,0);x.clearRect(0,0,o.W,o.H);x.lineCap='butt';
 x.fillStyle='#ffd54a';x.beginPath();x.moveTo(o.x,o.y-o.R+2);x.lineTo(o.x-10,o.y-o.R-14);x.lineTo(o.x+10,o.y-o.R-14);x.fill();
 G.R.forEach((r,i)=>{const t=G.p[i]*Math.PI/6;G.show[i]+=Math.atan2(Math.sin(t-G.show[i]),Math.cos(t-G.show[i]))*.25;if(i<G.done)return;
  const hue=r.gold?45:(themes[S.theme][3]+i*67)%360,rad=o.r(i),lw=o.w*.72;
  const gaps=r.gaps.map(g=>((G.show[i]+g*Math.PI/6-Math.PI/2)%6.2832+6.2832)%6.2832).sort((a,b)=>a-b);
  const arcs=()=>G.blind?(x.beginPath(),x.arc(o.x,o.y,rad,0,6.2832),x.stroke()):gaps.forEach((a,j)=>{x.beginPath();x.arc(o.x,o.y,rad,a+.22,(gaps[j+1]??gaps[0]+6.2832)-.22);x.stroke()});
  x.lineWidth=lw;x.strokeStyle=`hsl(${hue} 80% 25%)`;x.save();x.translate(0,6);arcs();x.restore();
  const gr=x.createLinearGradient(o.x-rad,o.y-rad,o.x+rad,o.y+rad);gr.addColorStop(0,`hsl(${hue} 95% 78%)`);gr.addColorStop(.45,`hsl(${hue} 90% 52%)`);gr.addColorStop(.6,`hsl(${hue} 95% 70%)`);gr.addColorStop(1,`hsl(${hue} 85% 42%)`);
  x.strokeStyle=gr;if(!G.blind&&(G.mark!=null?i==G.mark:G.mode=='otak'||G.mode=='ekstrem'?K.aligned(G.R,G.p,i):i==G.done)){x.shadowColor='#fff';x.shadowBlur=Math.abs(Math.sin(G.show[i]/2))<.3?22:6}arcs();x.shadowBlur=0;
  const lab=G.blind?1+i*1.3:gaps[0]+3.14/gaps.length,bx=o.x+Math.cos(lab)*rad,by=o.y+Math.sin(lab)*rad,br=Math.max(13,Math.min(20,o.w*.42));
  x.fillStyle='#fff';x.beginPath();x.arc(bx,by,br,0,6.2832);x.fill();x.fillStyle='#2b1260';x.font=`900 ${Math.round(br*1.4)}px sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(i+1,bx,by+1);
  if(r.hide&&Math.min(G.p[i],12-G.p[i])>2){x.strokeStyle=`hsl(${hue} 90% 55%)`;gaps.forEach(a=>{x.beginPath();x.arc(o.x,o.y,rad,a-.23,a+.23);x.stroke()})}});
 G.fx=G.fx.filter(f=>(f.t-=.02)>0);for(const f of G.fx){f.d+=f.v;const d=o.r(f.i)+f.d;x.globalAlpha=f.t;x.fillStyle=`hsl(${f.i*67+40} 100% 70%)`;x.fillRect(o.x+Math.cos(f.a)*d,o.y+Math.sin(f.a)*d,5,5)}x.globalAlpha=1}
$('#splash').onclick=()=>{ac=new(window.AudioContext||window.webkitAudioContext)();$('#splash').hidden=true};
window.Capacitor?.Plugins?.App?.addListener('backButton',()=>{if(!mod.hidden)mod.hidden=true;else if(view!='menu')menu();else Capacitor.Plugins.App.exitApp()});
if('serviceWorker'in navigator&&!window.Capacitor)navigator.serviceWorker.register('service-worker.js');
menu();draw();
