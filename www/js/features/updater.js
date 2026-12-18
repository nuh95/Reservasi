/* Pembaruan aplikasi dari GitHub. */
var UPD_REPO='nuh95/Reservasi',UPD_SEEN=0;
function LP(n){var C=window.Capacitor,P=C&&C.Plugins;return C&&C.isNativePlatform&&C.isNativePlatform()&&P&&P[n]||null}
function updRepo(){var r=String(UPD_REPO||'').trim();return/^[\w.-]+\/[\w.-]+$/.test(r)&&r.charAt(0)!=='_'?r:''}
function vnum(v){return String(v||'').replace(/^v/i,'').split('.').map(function(x){return parseInt(x,10)||0})}
function vcmp(a,b){a=vnum(a);b=vnum(b);for(var i=0;i<Math.max(a.length,b.length);i++){var d=(a[i]||0)-(b[i]||0);if(d)return d>0?1:-1}return 0}
async function curVer(){var A=LP('App');if(!A||!A.getInfo)return'';try{return(await A.getInfo()).version||''}catch(e){return''}}
function updCard(){if(!on('update'))return'';setTimeout(function(){curVer().then(function(v){var e=$('uv');if(e)e.textContent=v?'Versi terpasang: '+v:'Pembaruan hanya tersedia di aplikasi Android.'})},0);return'<div class="card"><b>Pembaruan Aplikasi</b><div class="mu" id="uv" style="margin:4px 0">Memeriksa versi...</div><button class="btn alt" onclick="updCheck(1)">Cek pembaruan</button></div>'}
async function updCheck(manual){var repo=updRepo();
if(!repo){if(manual)toast('Sumber pembaruan belum diatur. Hubungi Admin.');return}
var cv=await curVer();if(!cv){if(manual)toast('Pembaruan hanya tersedia di aplikasi Android');return}
if(manual)toast('Memeriksa pembaruan...');
try{var r=await fetch('https://api.github.com/repos/'+repo+'/releases/latest',{headers:{Accept:'application/vnd.github+json'}});
if(r.status===404){if(manual)toast('Belum ada rilis di GitHub');return}
if(!r.ok)throw r.status;var d=await r.json(),apk=(d.assets||[]).find(function(a){return/\.apk$/i.test(a.name)}),nv=String(d.tag_name||'').replace(/^v/i,'');
if(!apk||!nv)throw 0;
if(apk.browser_download_url.indexOf('https://github.com/'+repo+'/releases/download/')!==0)throw 0;
if(vcmp(nv,cv)<=0){if(manual)toast('Sudah versi terbaru ('+cv+')');return}
updAsk(nv,cv,d.body||'',apk.browser_download_url,apk.name)}catch(e){if(manual)toast('Gagal memeriksa pembaruan. Periksa internet.')}}
function updAsk(nv,cv,body,url,name){if(document.querySelector('.mo.upd'))return;var wj=/\[wajib\]/i.test(body),note=body.replace(/\[wajib\]/ig,'').trim().slice(0,600),m=document.createElement('div');m.className='mo upd'+(wj?' upw':'');
if(!wj)m.onclick=function(e){if(e.target===m)m.remove()};
m.innerHTML='<div><b style="font-size:17px">Pembaruan tersedia</b><div class="mu" style="margin-top:4px">Versi '+esc(cv)+' menjadi '+esc(nv)+(wj?' (wajib)':'')+'</div>'+(note?'<div class="mu" style="white-space:pre-wrap;max-height:30vh;overflow:auto;margin-top:8px">'+esc(note)+'</div>':'')+'<button class="btn" id="ud">Perbarui sekarang</button>'+(wj?'':'<button class="btn alt" id="un">Nanti</button>')+'<div class="mu" id="us" style="margin-top:8px">Setelah diunduh, ketuk Instal pada layar Android. Bila diminta, izinkan pemasangan dari sumber ini.</div></div>';
document.body.appendChild(m);if($('un'))$('un').onclick=function(){m.remove()};$('ud').onclick=function(){updDo(url,name,function(t){$('us').textContent=t},$('ud'))}}
async function updDo(url,name,say,btn){btn.disabled=true;var F=LP('Filesystem'),O=LP('FileOpener');
try{if(!F||!O)throw 0;say('Mengunduh pembaruan...');var r=await F.downloadFile({url:url,path:'update/'+name,directory:'CACHE',recursive:true});say('Membuka pemasang...');await O.open({filePath:r.path,contentType:'application/vnd.android.package-archive',openWithDefault:true});say('Ikuti layar pemasangan Android. Bila tidak muncul, tekan Perbarui sekarang lagi.')}
catch(e){say('Pengunduhan langsung gagal. Membuka lewat browser, lalu buka file APK yang terunduh.');window.open(url,'_system')}
btn.disabled=false}
function updAuto(){if(UPD_SEEN||!ME||ME.wajibGanti||!on('update')||!on('upd_auto'))return;UPD_SEEN=1;setTimeout(function(){updCheck(0)},2500)}
