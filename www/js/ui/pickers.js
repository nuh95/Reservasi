/* Pemilih (provinsi/kota/instansi) dan dialog tambah instansi. */
function setFld(k,v){$('f_'+k).value=v;var b=$('fb_'+k);b.className='pf'+(v?'':' ph');$('fl_'+k).textContent=v||(k==='prov'?'Pilih provinsi':'Pilih kota/kabupaten')}
function pf(k,v){return'<input type="hidden" id="f_'+k+'" value="'+esc(v)+'"><button type="button" id="fb_'+k+'" class="pf'+(v?'':' ph')+'" onclick="pick(\''+k+'\')"><span id="fl_'+k+'">'+(v?esc(v):k==='prov'?'Pilih provinsi':'Pilih kota/kabupaten')+'</span>▾</button>'}
function pick(kind){var L,T,cur,pv;
if(kind==='prov'){L=PROV.map(function(x){return[x,'',x]});T='Pilih provinsi';cur=$('f_prov').value}
else if(kind==='kota'){pv=$('f_prov').value;if(!pv)return toast('Pilih provinsi dulu');L=(PM[pv]||[]).map(function(x){return[x,'',x]});T='Pilih kota/kabupaten';cur=$('f_kota').value}
else{readD();L=db.instansi.filter(function(x){return x.aktif!=='Tidak'}).map(function(x){return[x.nama,[x.kota,x.pic].filter(Boolean).join(' · '),x.id]});T='Pilih perusahaan/instansi';cur=D.inst}
var m=document.createElement('div'),F=[];m.className='mo';m.onclick=function(e){if(e.target===m)m.remove()};
m.innerHTML='<div><div class="row"><b>'+T+'</b><span class="mu" id="pc"></span></div><input id="pq" type="search" placeholder="Ketik untuk mencari" style="margin:10px 0 4px"><div id="pl" style="max-height:55vh;overflow:auto"></div><button class="btn alt" id="px">Batal</button></div>';document.body.appendChild(m);
function dr(){var q=$('pq').value.trim().toLowerCase(),h='';F=L.filter(function(x){return!q||(x[0]+' '+x[1]).toLowerCase().indexOf(q)>-1});F.slice(0,40).forEach(function(x,i){h+='<button type="button" class="pr" data-i="'+i+'"><span>'+esc(x[0])+(x[1]?'<br><span class="mu">'+esc(x[1])+'</span>':'')+'</span>'+(x[2]===cur?'<i>'+I('check',20)+'</i>':'')+'</button>'});if(F.length>40)h+='<div class="mu" style="padding:8px 4px">Menampilkan 40 dari '+F.length+'. Ketik untuk mempersempit.</div>';$('pl').innerHTML=h||('<div class="mu" style="padding:16px 4px">Tidak ada yang cocok.</div>'+(kind==='inst'&&canAddInst()?'<button type="button" class="btn" id="pa" style="margin-top:4px">+ Tambah Perusahaan/instansi</button>':''));$('pc').textContent=F.length+' hasil'}
dr();$('pq').oninput=dr;$('px').onclick=function(){m.remove()};
$('pl').onclick=function(e){var b=e.target.closest('button');if(!b)return;if(b.id==='pa'){var nq=$('pq').value.trim();m.remove();addInst(nq);return}var x=F[+b.dataset.i];m.remove();
if(kind==='inst'){D.inst=x[2];render()}else{if(kind==='prov'&&$('f_prov').value!==x[2])setFld('kota','');setFld(kind,x[2])}}}
function canAddInst(){try{return !!ME&&allowed('m:instansi')}catch(e){return false}}
function addInst(nm){var m=document.createElement('div');m.className='mo mc';m.id='ai';m.onclick=function(e){if(e.target===m)m.remove()};
m.innerHTML='<div role="dialog" aria-label="Tambah Perusahaan/instansi"><b style="font-size:17px">Tambah Perusahaan/instansi</b><label>Nama Perusahaan/Instansi</label><input id="f_nama" value="'+esc(nm||'')+'"><label>Bidang (opsional)</label><input id="f_bidang"><label>Nama PIC</label><input id="f_pic"><label>Provinsi</label>'+pf('prov','')+'<label>Kota/Kabupaten</label>'+pf('kota','')+'<label>Telepon</label><input id="f_telp" type="tel"><button class="btn" id="ai_s">Simpan</button><button class="btn alt" id="ai_x">Batal</button></div>';
document.body.appendChild(m);$('ai_x').onclick=function(){m.remove()};
$('ai_s').onclick=function(){var o={id:uid(),aktif:'Ya',dibuat:ME.id,riw:[{t:Date.now(),oleh:ME.nama,ket:'Dibuat'}]};['nama','bidang','pic','prov','kota','telp'].forEach(function(f){o[f]=$('f_'+f).value.trim()});
if(!o.nama)return toast('Nama wajib diisi');if(!o.pic)return toast('Nama PIC wajib diisi');if(PROV.indexOf(o.prov)<0)return toast('Pilih provinsi dari daftar');if(!o.kota)return toast('Isi kota/kabupaten');if(!o.telp)return toast('Telepon wajib diisi');
if(db.instansi.some(function(x){return x.nama.toLowerCase()===o.nama.toLowerCase()}))return toast('Nama perusahaan/instansi sudah terdaftar');
db.instansi.push(o);save();put('instansi',o);D.inst=o.id;m.remove();toast('Perusahaan/instansi ditambahkan');render()}}
