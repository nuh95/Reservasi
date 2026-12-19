/* Navigasi, menu, header, loading, FAB, dan render utama. */
function can(x){var R=ME.role;return x==='adm'?R==='admin':x==='apv'?R==='admin'||R==='approver':x==='buat'?R!=='manajer':1}
function go(v,p){if(v!=='cfg'){CF=null;CA=null}S.q='';if(v!=='rwt')S.rq='';readD();if(v==='baru'&&p!=='edit'&&D&&D.edit)D=null;S.v=v;S.p=p||null;S.e=null;render();window.scrollTo(0,0)}
var MC={ruangan:['Ruangan',[['nama','Nama ruangan'],['lantai','Lantai'],['kap','Kapasitas','number'],['fas','Fasilitas'],['buka','Jam buka','time'],['tutup','Jam tutup','time'],['jeda','Jeda antar kegiatan (menit)','number'],['status','Status','select',['Aktif','Perawatan','Nonaktif']]]],
instansi:['Perusahaan/Instansi',[['nama','Nama Perusahaan/Instansi'],['bidang','Bidang (opsional)'],['pic','Nama PIC'],['prov','Provinsi','prov'],['kota','Kota/Kabupaten','kota'],['telp','Telepon','tel']]],
kat:['Kategori',[['nama','Nama kategori']]],tipe:['Tipe Kegiatan',[['nama','Nama tipe'],['durasi','Durasi default (menit)','number']]],
paket:['Paket Konsumsi & Harga',[['nama','Nama paket'],['hrg','Harga per pack (Rp)','number']]],
kamar:['Kamar',[['nama','Nama / tipe kamar'],['hrg','Harga per malam (Rp)','number']]],
u:['User',[['nama','Nama lengkap'],['username','Username'],['password','Kata sandi (kosongkan bila tidak diubah)'],['role','Role','select',['admin','staf','approver','manajer']]]]};
var MENU=[['Reservasi','#2563eb',[['cek','cal','Cek Ruangan'],['baru','plus','Reservasi Baru','buat'],['saya','clip','Reservasi Saya'],['ajuan','check','Persetujuan','apv'],['m:instansi','people','Perusahaan/Instansi','buat']]],
['Data Master','#16a34a',[['m:ruangan','door','Ruangan','adm'],['m:u','user','User','adm'],['m:kat','tag','Kategori','adm'],['m:tipe','target','Tipe Kegiatan','adm'],['m:paket','cup','Paket & Harga','adm'],['m:kamar','bed','Kamar & Harga','adm']]],
['Riwayat & Laporan','#ea580c',[['rwt','clock','Riwayat Instansi','buat'],['rekap','chart','Laporan Rekap','rep']]]];
function nav(){return'<div class="nav"><div>'+[['home','home','Beranda'],['cek','cal','Cek'],['baru','plus','Pesan'],['saya','clip','Reservasi'],['akun','user','Akun']].filter(function(a){return on(a[0])}).map(function(a){return'<button class="'+(S.v===a[0]?'on':'')+'" onclick="go(\''+a[0]+'\')"><i>'+I(a[1],24)+'</i>'+a[2]+'</button>'}).join('')+'</div></div>'}
function hd(t,back,x){return'<div class="hd">'+(back?'<button onclick="go(\''+(back===1?'home':back)+'\')">'+I('back',22)+'</button>':'')+'<b>'+t+'</b>'+(x||'')+(SY?'<span class="dot" style="background:'+(ON?'#4ade80':'#fbbf24')+'"></span><span style="font-size:12px;opacity:.85">'+(ON?'Online':'Offline')+'</span>':'')+'</div>'}
var LB=0;
function loadShow(t){if($('ld'))return;var d=document.createElement('div');d.id='ld';d.className='ldo';d.setAttribute('role','status');d.setAttribute('aria-live','polite');d.innerHTML='<div class="spn"></div><span>'+t+'</span>';document.body.appendChild(d)}
function loadHide(){var d=$('ld');if(d)d.remove()}
async function drainQ(){if(!SY||!ON)return;var t=Date.now();try{await flushQ();while(FQ&&Date.now()-t<20000)await new Promise(function(r){setTimeout(r,100)})}catch(e){}}
async function withLoad(fn,lb){if(LB)return;LB=1;var tm=setTimeout(function(){loadShow(lb)},1000);try{var r=await fn();await drainQ();return r}finally{clearTimeout(tm);loadHide();LB=0}}
function kirim(){var e=D&&D.edit;konf(e?'Simpan perubahan?':'Simpan reservasi?',e?'Perubahan pada reservasi ini akan disimpan.':'Reservasi baru akan disimpan.',function(){withLoad(kirim0,e?'Menyimpan perubahan...':'Menyimpan...')},'Ya, simpan')}
function msave(k){var nw=S.e==='new';konf(nw?'Simpan data baru?':'Simpan perubahan?',nw?'Data baru akan ditambahkan.':'Perubahan data akan disimpan.',function(){withLoad(function(){return msave0(k)},nw?'Menyimpan...':'Menyimpan perubahan...')},'Ya, simpan')}
function chPw(ia,ib){konf('Ganti kata sandi?','Kata sandi akun Anda akan diganti.',function(){withLoad(function(){return chPw0(ia,ib)},'Mengganti sandi...')},'Ya, ganti')}
function fabDial(){if(['home','cek','saya'].indexOf(S.v)<0)return'';var it=[];
if(can('buat')&&on('baru'))it.push(['r','Reservasi Baru','cal']);
if(allowed('m:instansi'))it.push(['i','Tambah Perusahaan/Instansi','people']);
if(!it.length)return'';
return'<div style="height:76px"></div><div class="fd" id="fd"><div class="fdb" onclick="fabT()"></div>'+it.map(function(x,i){return'<button class="fab mi" style="--n:'+(i+1)+'" aria-label="'+x[1]+'" title="'+x[1]+'" onclick="fabGo(\''+x[0]+'\')"><span class="fi">'+I(x[2],24)+'<b>+</b></span></button>'}).join('')+'<button class="fab mn" id="fdm" aria-label="Tambah" aria-expanded="false" onclick="fabT()"><i>'+I('add',28)+'</i></button></div>'}
function fabT(){var f=$('fd');if(!f)return;var o=f.classList.toggle('open');$('fdm').setAttribute('aria-expanded',o?'true':'false')}
function fabGo(k){if(k==='r'){go('baru');return}go('m:instansi');S.e='new';render()}
function render(){var a=$('app');if(!ME){unlockPw();a.innerHTML='<div class="lgn"><div class="lgb">'+I('cal',34)+'</div><h1 class="lgt">Ballroom</h1><div class="mu" style="margin-bottom:16px">Reservasi ruangan</div><div class="card"><h2 style="margin-top:0">Masuk</h2><label>Username</label><input id="lu" autocapitalize="none"><label>Kata sandi</label><input id="lp" type="password"><button class="btn" onclick="login()">Masuk</button>'+(SY?'<div class="mu" style="margin-top:12px">Server: '+(ON?'online':'offline')+'</div>':'')+'</div></div>';Motion.after(a,'login');return}
if(!allowed(S.v))S.v='home';
var V=({home:vHome,cek:vCek,baru:vBaru,saya:function(){return vList(0)},ajuan:function(){return vList(1)},rwt:vRwt,rekap:vRekap,akun:vAkun,cfg:vCfg})[S.v];
var h=S.v.indexOf('m:')===0?vMaster(S.v.slice(2)):V?V():'';a.innerHTML=h+fabDial()+nav();Motion.after(a,S.v+'|'+S.p+'|'+(S.e?1:0)+'|'+(S.all?1:0)+'|'+S.tab);if(ME.wajibGanti)lockPw();updAuto()}
var LF=0,LT=0;
