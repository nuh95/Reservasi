/* Data master (ruangan, user, kategori, dst). */
/* Perusahaan/instansi: tab Tamu Saya / Semua Tamu; hanya pembuat (atau admin) yang boleh mengubah. */
function itab(){return S.it==='all'?'all':'my'}
function cEdit(x){return can('adm')||(!!x.dibuat&&x.dibuat===ME.id)}
function cBy(x){if(!x.dibuat)return'Data lama';var u=item('u',x.dibuat);return u?u.nama:'-'}
function vMaster(k){var c=MC[k],s=hd(c[0],1)+'<div class="w">';
if(S.e&&k==='instansi'&&S.e!=='new'){var oi=item(k,S.e);if(!oi||!cEdit(oi))S.e=null}
if(S.e){var o=S.e==='new'?{}:item(k,S.e);s+='<div class="card"><b>'+(S.e==='new'?'Tambah':'Ubah')+' '+c[0]+'</b>'+c[1].map(function(f){var v=o[f[0]]!=null?o[f[0]]:(f[0]==='buka'?'08:00':f[0]==='tutup'?'17:00':f[0]==='status'?'Aktif':f[0]==='jeda'?0:'');return'<label>'+f[1]+'</label>'+(f[2]==='prov'||f[2]==='kota'?pf(f[0],v):f[2]==='select'?'<select id="f_'+f[0]+'">'+f[3].map(function(x){return'<option'+(x===v?' selected':'')+'>'+x+'</option>'}).join('')+'</select>':'<input id="f_'+f[0]+'" type="'+(f[2]||'text')+'" value="'+esc(v)+'">')}).join('')+(k==='u'||1?'<div class="row swr"><div><b>Status Aktif</b><div class="mu" id="swt">'+(o.aktif==='Tidak'?'Nonaktif':'Aktif')+'</div></div><input type="checkbox" role="switch" class="sw" id="f_aktif" aria-label="Status Aktif"'+(o.aktif==='Tidak'?'':' checked')+' onchange="$(\'swt\').textContent=this.checked?\'Aktif\':\'Nonaktif\'"></div>':'')+'<button class="btn" onclick="msave(\''+k+'\')">Simpan</button><button class="btn alt" onclick="S.e=null;render()">Batal</button></div>';return s+'</div>'}
if(k==='instansi')s+='<div class="seg">'+[['my','Tamu Saya'],['all','Semua Tamu']].map(function(t){return'<button class="'+(itab()===t[0]?'on':'')+'" onclick="S.it=\''+t[0]+'\';render()">'+t[1]+'</button>'}).join('')+'</div>';
if(k==='instansi')s+='<input id="q" type="search" placeholder="Cari nama, PIC, bidang, atau kota" value="'+esc(S.q||'')+'" oninput="qM(this.value)" style="margin:8px 0 2px">';
s+='<div id="ml">'+mrows(k)+'</div><div style="height:76px"></div><button class="fab" aria-label="Tambah '+esc(c[0])+'" onclick="S.e=\'new\';render()">'+I('add',28)+'</button>';return s+'</div>'}
function waNum(t){var raw=String(t||'').trim(),d=raw.replace(/\D/g,'');if(!d)return'';if(raw.charAt(0)==='+'){}else if(d.indexOf('00')===0)d=d.slice(2);else if(d.charAt(0)==='0')d='62'+d.slice(1);else if(d.charAt(0)==='8')d='62'+d;return d.length>=8&&d.length<=15?d:''}
function waBtn(x){var n=waNum(x.telp);return n?'<a class="wa" href="https://wa.me/'+n+'" target="_blank" rel="noopener" aria-label="Chat WhatsApp '+esc(x.nama)+'">'+I('wa',22)+'</a>':''}
function mrows(k){var c=MC[k],q=k==='instansi'?(S.q||'').trim().toLowerCase():'',s='';
db[k].forEach(function(x){if(k==='instansi'&&itab()==='my'&&x.dibuat!==ME.id)return;if(q&&[x.nama,x.bidang,x.pic,x.kota,x.prov,x.telp].join(' ').toLowerCase().indexOf(q)<0)return;var d=k==='instansi'?[x.bidang,x.pic,[x.kota,x.prov].filter(Boolean).join(', '),x.telp].filter(Boolean).map(esc).join(' · '):c[1].slice(1,4).map(function(f){var v=x[f[0]];return v===''||v==null?'':f[0]==='hrg'?rp(v):esc(v)}).filter(Boolean).join(' · ');s+='<div class="card"'+(k==='instansi'?' style="display:flex;gap:12px;align-items:center"':'')+'>'+(k==='instansi'?'<div style="flex:1;min-width:0">':'')+'<div class="row"><b>'+esc(x.nama)+'</b>'+(x.aktif==='Tidak'?chip('Nonaktif'):x.status&&x.status!=='Aktif'?chip(x.status):'')+'</div><div class="mu">'+d+'</div>'+(k==='instansi'?'<div class="mu">Dibuat oleh: '+esc(cBy(x))+'</div>':'')+(k!=='instansi'||cEdit(x)?ib('alt','edit','Edit',"S.e='"+x.id+"';render()"):'')+''+(k==='instansi'?'<details class="alog-d"><summary>Riwayat perubahan</summary><div class="lgx">'+rLog(x)+'</div></details></div>'+(on('inst_wa')?waBtn(x):''):'')+'</div>'});
return s||'<div class="card mu">'+(q?'Tidak ada data yang cocok.':(k==='instansi'&&itab()==='my'?'Anda belum menambahkan perusahaan/instansi.':'Belum ada data.'))+'</div>'}
function qM(v){S.q=v;$('ml').innerHTML=mrows(S.v.slice(2))}
async function msave0(k){var c=MC[k],nw=S.e==='new',ix=nw?-1:db[k].findIndex(function(x){return x.id===S.e}),o=nw?{id:uid()}:Object.assign({},db[k][ix]),ou=o.username;
if(k==='instansi'){if(nw)o.dibuat=ME.id;else if(!cEdit(o))return toast('Hanya pembuat data ini yang dapat mengubah');}
var o0=Object.assign({},o);
c[1].concat([['aktif']]).forEach(function(f){var e=$('f_'+f[0]);o[f[0]]=f[0]==='aktif'?(e.checked?'Ya':'Tidak'):f[2]==='number'?+e.value||0:e.value.trim()});
if(!o.nama)return toast('Nama wajib diisi');
if(k==='instansi'){if(!o.pic)return toast('Nama PIC wajib diisi');if(PROV.indexOf(o.prov)<0)return toast('Pilih provinsi dari daftar');if(!o.kota)return toast('Isi kota/kabupaten');if(!o.telp)return toast('Telepon wajib diisi');if(db.instansi.some(function(x){return x.id!==o.id&&x.nama.toLowerCase()===o.nama.toLowerCase()}))return toast('Nama perusahaan/instansi sudah terdaftar')}
if(k==='u'){if(!o.username)return toast('Username wajib diisi');if(db.u.some(function(x){return x.username===o.username&&x.id!==o.id}))return toast('Username sudah dipakai');
var np=o.password;delete o.password;delete o.pw;o.username=o.username.toLowerCase();
if(!/^[a-z0-9_-]{3,30}$/.test(o.username))return toast('Username 3-30 karakter: huruf kecil, angka, _ atau -');
if(np){if(np.length<8)return toast('Sandi minimal 8 karakter');if(ME&&o.id===ME.id)return toast('Ganti sandi sendiri lewat menu Akun');
var av=(o.av||0)+1,ad=null;
try{for(var q=0;q<6&&!ad;q++){try{ad=await idp('signUp',{email:aem(o.username,av),password:np,returnSecureToken:false})}catch(e){if(e!=='EMAIL_EXISTS')throw e;av++}}}catch(e){return toast('Gagal membuat akun login. Periksa internet dan pengaturan Firebase.')}
if(!ad)return toast('Gagal membuat akun login, coba lagi');
if(o.au)send('DELETE','/uid/'+o.au);if(ou&&ou!==o.username)send('DELETE','/login/'+ou);
o.au=ad.localId;o.av=av;send('PUT','/uid/'+o.au,o.id);send('PUT','/login/'+o.username,av);if(!ME||o.id!==ME.id)o.wajibGanti=true}
else if(nw||o.username!==ou)return toast('Isi kata sandi');
var ou0=nw?null:db.u[ix];if(ou0&&ou0.role==='admin'&&ou0.aktif!=='Tidak'&&(o.role!=='admin'||o.aktif==='Tidak')&&!db.u.some(function(x){return x.id!==o.id&&x.role==='admin'&&x.aktif!=='Tidak'}))return toast('Harus ada minimal satu admin aktif')}
if(k==='instansi'){var lg=[],nv=function(f,v){return f==='aktif'?(v==='Tidak'?'Nonaktif':'Aktif'):String(v==null?'':v)};if(nw)lg.push({t:Date.now(),oleh:ME.nama,ket:'Dibuat'});else{var ch=c[1].concat([['aktif','Status Aktif']]).filter(function(f){return nv(f[0],o0[f[0]])!==nv(f[0],o[f[0]])}).map(function(f){return f[1]+': '+(nv(f[0],o0[f[0]])||'-')+' → '+(nv(f[0],o[f[0]])||'-')});if(ch.length)lg.push({t:Date.now(),oleh:ME.nama,ket:'Diubah: '+ch.join('; ')})}o.riw=(o.riw||[]).concat(lg)}
if(k==='ruangan'&&tm(o.buka)>=tm(o.tutup))return toast('Jam tutup harus setelah jam buka');
if(nw)db[k].push(o);else db[k][ix]=o;if(ME&&k==='u'&&ME.id===o.id)ME=o;save();put(k,o);S.e=null;toast('Tersimpan');render()}
