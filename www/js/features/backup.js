/* Unduh file, backup dan restore. */
function dlFile(name,txt,mime){var C=window.Capacitor,P=C&&C.Plugins;
if(C&&C.isNativePlatform&&C.isNativePlatform()&&P&&P.Filesystem&&P.Share){return P.Filesystem.writeFile({path:name,data:txt,directory:'CACHE',encoding:'utf8'}).then(function(r){return P.Share.share({title:name,url:r.uri,dialogTitle:'Simpan atau bagikan'})}).catch(function(e){if(!/cancel/i.test((e&&e.message)||''))toast('Gagal menyimpan file')})}
var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:mime}));a.download=name;document.body.appendChild(a);a.click();a.remove()}
function backup(){dlFile('backup-reservasi-'+today()+'.json',JSON.stringify({app:'reservasi-ruangan',v:1,t:new Date().toISOString(),db:db}),'application/json');toast('Backup dibuat. Simpan di tempat aman, berisi data akun.')}
async function pushAll(){var o={lock:{}};COLS.forEach(function(c){o[c]={};db[c].forEach(function(x){o[c][x.id]=x})});db.rsv.forEach(function(x){if(ACT.indexOf(x.status)>-1)lockKeys(x).forEach(function(kk){o.lock[kk]=x.id})});Q=[];saveQ();for(var c of COLS.concat('lock')){var w=await api('/'+c,'PUT',o[c]);if(!w.ok)throw w.status}}
function restoreForm(){var i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=function(){var f=i.files[0];if(!f)return;var r=new FileReader();r.onload=async function(){
var d;try{d=JSON.parse(r.result);d=d.db||d}catch(e){return toast('File bukan backup yang valid')}
if(d&&typeof d==='object'&&!Array.isArray(d.kamar))d.kamar=[];if(d&&typeof d==='object'&&!Array.isArray(d.cfg))d.cfg=[];if(d&&!d.instansi&&Array.isArray(d.tamu))d.instansi=t2i(d.tamu);if(!d||!COLS.every(function(c){return Array.isArray(d[c])})||!d.u.some(function(x){return x.role==='admin'&&x.aktif!=='Tidak'}))return toast('File bukan backup yang valid');
if(!confirm('Semua data sekarang'+(SY?' (termasuk di server)':'')+' akan diganti dengan isi file ini. Lanjutkan?'))return;
COLS.forEach(function(c){db[c]=d[c].map(function(x){return nrm(c,x)})});db.u.forEach(function(x){delete x.pw;delete x.password});save();
if(SY){try{await pushAll()}catch(e){toast('Data dipulihkan di HP ini, tetapi gagal dikirim ke server');return render()}}
ME=item('u',ME.id)||null;if(!ME)localStorage.removeItem('rsvme');toast('Data dipulihkan');render()};r.readAsText(f)};i.click()}
function bkCard(){return'<div class="card"><b>Backup & Restore</b><div class="mu" style="margin:4px 0">Simpan data ke file JSON dan pulihkan di HP lain. Restore menimpa semua data'+(SY?' (juga di server)':'')+'.</div><button class="btn alt" onclick="backup()">Backup data</button><button class="btn alt" onclick="restoreForm()">Restore dari file</button></div>'}
