/* Sinkronisasi Firebase: auth, antrean, kunci jadwal, stream, boot. */
var SY=null,ON=false,ES=null,ESL=[],GEN=0,WSTART='',WDAYS=30,ESN=0,RT,RF,FQ=0,Q=[],COLS=['u','ruangan','instansi','kat','tipe','paket','kamar','rsv','cfg'];
try{SY=JSON.parse(localStorage.getItem('rsvsy'));Q=JSON.parse(localStorage.getItem('rsvq'))||[]}catch(e){}
var DEF={u:'https://reservasi-ballroom-default-rtdb.asia-southeast1.firebasedatabase.app',k:'reservasi_2026'};
function b2h(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return('0'+x.toString(16)).slice(-2)}).join('')}
function h2b(h){var a=new Uint8Array(h.length/2);for(var i=0;i<a.length;i++)a[i]=parseInt(h.substr(i*2,2),16);return a}
var FBKEY='AIzaSyCyQHVUaFt8qh7HfrWydE2NysPlwYel9e0',AU=null;try{AU=JSON.parse(localStorage.getItem('rsvau'))}catch(e){}
function aem(n,v){return String(n).toLowerCase()+(v?'.v'+v:'')+'@ballroom.app'}
async function idp(a,b){var r=await fetch('https://identitytoolkit.googleapis.com/v1/accounts:'+a+'?key='+FBKEY,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}),d=await r.json();if(!r.ok)throw String((d.error&&d.error.message)||'ERR').split(' ')[0];return d}
function aset(d){AU={r:d.refreshToken,i:d.idToken,e:Date.now()+(+d.expiresIn-120)*1000,l:d.localId};localStorage.setItem('rsvau',JSON.stringify(AU))}
async function tok(){if(!AU)return null;if(Date.now()<AU.e)return AU.i;
var r=await fetch('https://securetoken.googleapis.com/v1/token?key='+FBKEY,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(AU.r)}),d=await r.json();
if(!r.ok){if(/TOKEN_EXPIRED|USER_DISABLED|USER_NOT_FOUND|INVALID_REFRESH_TOKEN/.test((d.error&&d.error.message)||''))lout();throw 0}
aset({refreshToken:d.refresh_token,idToken:d.id_token,expiresIn:d.expires_in,localId:d.user_id});return AU.i}
async function chPw0(ia,ib){var op=$(ia).value,v=$(ib).value;if(v.length<8)return toast('Minimal 8 karakter');if(v===op)return toast('Pilih sandi baru yang berbeda');
try{var d=await idp('signInWithPassword',{email:aem(ME.username,ME.av),password:op,returnSecureToken:true});aset(await idp('update',{idToken:d.idToken,password:v,returnSecureToken:true}))}catch(e){return toast(e==='INVALID_LOGIN_CREDENTIALS'||e==='INVALID_PASSWORD'?'Sandi lama salah':'Gagal mengganti sandi. Periksa internet.')}
delete ME.wajibGanti;delete ME.pw;save();put('u',ME);$(ia).value='';$(ib).value='';unlockPw();toast('Sandi diganti');render()}
function lockPw(){if(document.querySelector('.mo.lock'))return;var m=document.createElement('div');m.className='mo lock';m.innerHTML='<div><b>Ganti sandi dulu</b><div class="mu">Sandi bawaan atau sandi dari admin harus diganti sebelum memakai aplikasi.</div><label>Sandi lama</label><input id="fo" type="password"><label>Sandi baru</label><input id="fn" type="password"><button class="btn" onclick="chPw(\'fo\',\'fn\')">Ganti sandi</button><button class="btn alt" onclick="lout()">Keluar</button></div>';document.body.appendChild(m)}
function unlockPw(){var m=document.querySelector('.mo.lock');if(m)m.remove()}
function base(){return SY.u+'/'+SY.k}
async function api(p,m,b,h){var t=await tok();if(!t)throw 0;return fetch(base()+p+'.json?auth='+encodeURIComponent(t),{method:m||'GET',headers:Object.assign({'Content-Type':'application/json'},h||{}),body:b===undefined?undefined:JSON.stringify(b)})}
function saveQ(){localStorage.setItem('rsvq',JSON.stringify(Q))}
function send(m,p,b,g){if(!SY)return;Q.push({m:m,p:p,b:b,g:g});saveQ();flushQ()}
/* Perubahan status reservasi diantre sebagai operasi bersyarat (dari -> ke), bukan PUT penuh. */
function stat(r,s0,n0,sel,au){if(!SY)return'';var g=uid();Q.push({m:'OP',p:'/rsv/'+r.id,g:g,b:{dari:s0,ke:r.status,sel:sel||'',au:au?1:0,riw:(r.riw||[]).slice(n0)}});saveQ();flushQ();return g}
function edt(o,ed,rb){if(!SY)return'';var g=uid(),f={};['ruangan','tgl','mulai','selesai','tipe','kat','inst','judul','ket','peserta','tamu','kons','total','kmr','totalKmr','status'].forEach(function(k){if(o[k]!==undefined)f[k]=o[k]});
Q.push({m:'OP',p:'/rsv/'+o.id,g:g,b:{k:'edit',n:(ed.riw||[]).length,f:f,riw:o.riw.slice((ed.riw||[]).length),rb:rb||[]}});saveQ();flushQ();return g}
async function runOp(q){var b=q.b;
for(var i=0;i<4;i++){var r=await api(q.p,'GET',undefined,{'X-Firebase-ETag':'true'});
if(r.status===403){toast('Perubahan ditolak server (tidak punya izin)');return'drop'}
if(!r.ok)throw 0;var et=r.headers.get('ETag'),s=await r.json();
if(!s){applyEv('put',q.p,null);return'drop'}
nrm('rsv',s);
var has=function(e){return s.riw.some(function(x){return x.t===e.t&&x.oleh===e.oleh&&x.ket===e.ket})};
if(b.k==='edit'){
if((b.riw||[]).length&&b.riw.every(has))return'ok';
if(s.riw.length!==b.n){await Promise.all((b.rb||[]).map(function(k){return api('/lock/'+k,'DELETE').catch(function(){})}));applyEv('put',q.p,s);toast('Perubahan jadwal dibatalkan: reservasi sudah diubah pengguna lain. Buka lagi lalu ulangi.');return'drop'}
Object.keys(b.f).forEach(function(k){s[k]=b.f[k]})}
else{
if(s.status===b.ke)return'ok';
if(s.status!==b.dari){applyEv('put',q.p,s);if(!b.au)toast('Perubahan ke "'+b.ke+'" dibatalkan: status reservasi sudah diubah pengguna lain ('+s.status+')');return'drop'}
s.status=b.ke;if(b.sel)s.selesai=b.sel}
(b.riw||[]).forEach(function(e){if(!has(e))s.riw.push(e)});
var w=await api(q.p,'PUT',s,et?{'if-match':et}:undefined);
if(w.status===412)continue;
if(w.status===403){toast('Perubahan ditolak server (tidak punya izin)');return'drop'}
if(!w.ok)throw 0;return'ok'}
throw 0}
var FQT;
async function flushQ(){if(FQ||!SY)return;FQ=1;try{while(Q.length){var q=Q[0];
if(q.m==='OP'){var o=await runOp(q);Q.shift();if(o==='drop')Q=Q.filter(function(x){return x.g!==q.g});saveQ();continue}
var r=await api(q.p,q.m,q.b);if(r.status===403){Q.shift();saveQ();toast('Perubahan ditolak server (tidak punya izin)');continue}if(r.status===400){Q.shift();saveQ();continue}if(!r.ok&&r.status!==404)throw 0;Q.shift();saveQ()}}catch(e){if(e!==0)setOn(false);clearTimeout(FQT);FQT=setTimeout(function(){if(AU)flushQ()},15000)}FQ=0}
function put(k,o){send('PUT','/'+k+'/'+o.id,o)}
function lockKeys(r,from){var j=+(item('ruangan',r.ruangan)||{}).jeda||0,a=[],i=Math.max(Math.floor(tm(r.mulai)/30),from||0),e=Math.ceil((tm(r.selesai)+j)/30);for(;i<e;i++)a.push(r.ruangan+'_'+r.tgl+'_'+i);return a}
function unlock(r,from,g){unlockKeys(lockKeys(r,from),g)}
function unlockKeys(ks,g){ks.forEach(function(k){send('DELETE','/lock/'+k,undefined,g)})}
async function lockAll(o){if(!SY)return 1;var got=[],res=1;
try{for(var k of lockKeys(o)){var r=await api('/lock/'+k,'PUT',o.id,{'if-match':'null_etag'});
if(r.status===412){var h=await(await api('/lock/'+k)).json(),hr=item('rsv',h);if(h===o.id)continue;if(hr&&REL.indexOf(hr.status)>-1){r=await api('/lock/'+k,'PUT',o.id)}else{res=0;break}}
if(!r.ok){res=-1;break}got.push(k)}}catch(e){res=-1}
if(res!==1)got.forEach(function(k){api('/lock/'+k,'DELETE').catch(function(){})});return res}
function nrm(c,x){if(c==='rsv'){['tamu','kons','kmr','riw'].forEach(function(f){var v=x[f];x[f]=!v?[]:Array.isArray(v)?v:Object.keys(v).map(function(i){return v[i]})});if(!x.inst&&x.tamu.length)x.inst=x.tamu[0]}return x}
function toArr(c,d){return d?Object.keys(d).map(function(i){return nrm(c,d[i])}):[]}
function notify(c,o,n){if(c!=='rsv'||!n||!ME)return;if(!o&&n.status==='Diajukan'&&can('apv')&&n.pemesan!==ME.id)toast('Pengajuan baru: '+jd(n));else if(o&&o.status!==n.status&&n.pemesan===ME.id)toast(jd(n)+': '+n.status)}
function applyEv(t,p,d,sc){if(t==='patch'){Object.keys(d||{}).forEach(function(k){applyEv('put',p.replace(/\/$/,'')+'/'+k,d[k],sc)});return}
var a=p.split('/').filter(Boolean),c=a[0];
if(!a.length){if(sc&&sc.win){db.rsv=db.rsv.filter(function(x){return x.tgl<WSTART}).concat(toArr('rsv',d))}else{((sc&&sc.keys)||COLS).forEach(function(k){db[k]=toArr(k,d&&d[k])});if(d&&!d.instansi&&d.tamu&&!db.instansi.length)db.instansi=t2i(toArr('tamu',d.tamu))}}
else if(COLS.indexOf(c)<0)return;
else if(a.length===1)db[c]=toArr(c,d);
else{var ix=db[c].findIndex(function(x){return x.id===a[1]});
if(a.length===2){if(d==null){if(ix>-1)db[c].splice(ix,1)}else{var n=nrm(c,d);notify(c,ix>-1?db[c][ix]:null,n);if(ix>-1)db[c][ix]=n;else db[c].push(n)}}
else if(ix>-1){var r=db[c][ix],j=2;for(;j<a.length-1;j++)r=r[a[j]]=r[a[j]]||{};r[a[j]]=d;nrm(c,db[c][ix])}}
save();if(ME&&!item('u',ME.id)){ME=null;localStorage.removeItem('rsvme')}else if(ME)ME=item('u',ME.id);refresh()}
function typing(){var a=document.activeElement;return!!a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)}
function refresh(){clearTimeout(RF);RF=setTimeout(function(){if(document.querySelector('.mo')||typing())return;if(ME&&(S.v==='baru'||S.e||S.v==='akun'||S.v==='cfg'))return;render()},250)}
function setOn(v){if(ON!==v){ON=v;refresh()}}
function stopStream(){ESL.forEach(function(e){try{e.close()}catch(x){}});ESL=[];ES=null}
function ds(n){var d=new Date(Date.now()+n*864e5);return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function rsvEv(t,p,d){if(p==='/'){if(t==='patch')Object.keys(d||{}).forEach(function(k){applyEv('put','/rsv/'+k,d[k])});else applyEv('put','/',d,{win:1})}else applyEv(t,'/rsv'+p,d)}
function openES(url,fn){var first=ESL.length===0,e=new EventSource(url);ESL.push(e);
e.addEventListener('auth_revoked',function(){stopStream();startStream()});
e.addEventListener('open',function(){setOn(true);flushQ();if(first){syncClock();setTimeout(cleanLocks,6000)}});
['put','patch'].forEach(function(t){e.addEventListener(t,function(ev){try{var m=JSON.parse(ev.data);fn(t,m.path,m.data)}catch(x){}})});
e.onerror=function(){setOn(false);stopStream();clearTimeout(RT);RT=setTimeout(startStream,4000)}}
var MCOLS=['cfg','instansi','kamar','kat','paket','ruangan','tipe','u'],ET={},ETOK=null,MS=0,OLD={};try{ET=JSON.parse(localStorage.getItem('rsvet'))||{}}catch(e){}
async function masterSync(){if(MS||ETOK===false)return ETOK!==false;MS=1;
try{var t=await tok();if(!t){MS=0;return true}var ch=0;
for(var i=0;i<MCOLS.length;i++){var c=MCOLS[i],h={'X-Firebase-ETag':'true'};if(ET[c])h['If-None-Match']=ET[c];
var r=await fetch(base()+'/'+c+'.json?auth='+encodeURIComponent(t),{headers:h});
if(r.status===304){ETOK=true;continue}
if(!r.ok)continue;
var et=r.headers.get('ETag');
if(!et){ETOK=false;MS=0;return false}
ETOK=true;
if(FQ||Q.length)continue;
var d=await r.json();ET[c]=et;applyEv('put','/'+c,d);ch++}
if(ch)localStorage.setItem('rsvet',JSON.stringify(ET))}catch(e){}
MS=0;return ETOK!==false}
function dayB(x){var d=new Date(x+'T00:00:00');d.setDate(d.getDate()-1);return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
async function loadOld(key,qs){if(!SY||!AU||!WSTART||(OLD[key]&&Date.now()-OLD[key]<600000)||FQ||Q.length)return;OLD[key]=Date.now();toast('Memuat data lama...');
try{var t=await tok(),r=await fetch(base()+'/rsv.json?auth='+encodeURIComponent(t)+qs);
if(r.status===400){delete OLD[key];if(!window.__idxW2){window.__idxW2=1;toast('Tambahkan indexOn tgl dan inst untuk rsv di Rules')}return}
if(!r.ok)throw 0;var d=await r.json();toArr('rsv',d).forEach(function(x){var k=db.rsv.findIndex(function(y){return y.id===x.id});if(k<0)db.rsv.push(x);else db.rsv[k]=x});save();refresh()}catch(e){delete OLD[key]}}
function oldRng(T,pr){if(!WSTART)return;var f=T?pr+'-01-01':pr+'-01';if(f>=WSTART)return;var e=T?pr+'-12-31':pr+'-31';if(e>=WSTART)e=dayB(WSTART);loadOld('r'+f+e,'&orderBy=%22tgl%22&startAt=%22'+f+'%22&endAt=%22'+e+'%22')}
function oldInst(id){if(WSTART)loadOld('i'+id,'&orderBy=%22inst%22&equalTo=%22'+encodeURIComponent(id)+'%22')}
async function startStream(){if(!SY||!AU)return;stopStream();var g=++GEN,t;try{t=await tok()}catch(e){clearTimeout(RT);RT=setTimeout(startStream,8000);return}if(g!==GEN)return;
var em=await masterSync();if(g!==GEN)return;
var tk='auth='+encodeURIComponent(t),q=function(a,b){return'&orderBy=%22%24key%22&startAt=%22'+a+'%22&endAt=%22'+b+'%22'},ws=ds(-WDAYS),win=1;
try{var pr=await fetch(base()+'/rsv.json?'+tk+'&orderBy=%22tgl%22&startAt=%22'+ws+'%22&limitToFirst=1');if(pr.status===400){win=0;if(!window.__idxWarn){window.__idxWarn=1;toast('Tambahkan indexOn tgl untuk rsv di Rules agar hemat kuota')}}}catch(e){clearTimeout(RT);RT=setTimeout(startStream,8000);return}
if(g!==GEN)return;WSTART=win?ws:'';
try{
if(!em){var K=function(keys){return function(tp,p,d){applyEv(tp,p,d,{keys:keys})}};
openES(base()+'.json?'+tk+q('cfg','kat'),K(['cfg','instansi','kamar','kat']));
openES(base()+'.json?'+tk+q('paket','paket'),K(['paket']));
openES(base()+'.json?'+tk+q('ruangan','u'),K(['ruangan','tipe','u']))}
openES(base()+'/rsv.json?'+tk+(win?'&orderBy=%22tgl%22&startAt=%22'+ws+'%22':''),rsvEv)}catch(e){stopStream()}}
async function cleanLocks(){if(!SY||!AU||!ME||!can('adm'))return;var k='rsvlc',t=today();if(localStorage.getItem(k)===t)return;
try{var tk=await tok(),r=await fetch(base()+'/lock.json?shallow=true&auth='+encodeURIComponent(tk));if(!r.ok)return;var o=await r.json()||{},cut=ds(-3),ks=Object.keys(o).filter(function(x){var m=/_(\d{4}-\d{2}-\d{2})_\d+$/.exec(x);return m&&m[1]<cut});
for(var i=0;i<ks.length;i+=400){var del={};ks.slice(i,i+400).forEach(function(x){del[x]=null});var rr=await api('/lock','PATCH',del);if(!rr.ok)return}
localStorage.setItem(k,t)}catch(e){}}
function syncCard(){return'<div class="card"><b>Sinkronisasi</b><div class="mu">'+(SY?(ON?'Online':'Offline')+' — data dipakai bersama':'Belum terhubung.')+'</div></div>'}
async function boot(){db.u.forEach(function(u){delete u.password;delete u.pw});if(!AU){ME=null;localStorage.removeItem('rsvme')}save();if(MIG){db.instansi.forEach(function(x){put('instansi',x)});db.rsv.forEach(function(r){if(r.inst)put('rsv',r)})}if(SY&&AU)startStream();render();setInterval(function(){if(ME&&!typing()&&!document.querySelector('.mo')&&!/^(baru|m:)/.test(S.v)&&!S.e&&S.v!=='akun')render()},30000)}
document.addEventListener('visibilitychange',function(){if(!document.hidden&&SY){if(!ON)startStream();else if(ETOK)masterSync()}});setInterval(function(){if(ETOK&&!document.hidden&&SY&&AU)masterSync()},180000);
