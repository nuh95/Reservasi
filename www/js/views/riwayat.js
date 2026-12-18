/* Riwayat per perusahaan/instansi. */
function gRsv(id){return db.rsv.filter(function(r){return r.inst===id&&(ME.role!=='staf'||r.pemesan===ME.id)}).sort(function(a,b){return(b.tgl+b.mulai).localeCompare(a.tgl+a.mulai)})}
function rwtL(){var q=(S.rq||'').trim().toLowerCase(),s='';
db.instansi.forEach(function(x){if(q&&[x.nama,x.bidang,x.pic,x.kota,x.telp].join(' ').toLowerCase().indexOf(q)<0)return;var G=gRsv(x.id);if(ME.role==='staf'&&!G.length)return;var L=G.filter(function(r){return r.status!=='Dibatalkan'&&r.status!=='Ditolak'});
s+='<div class="card" style="cursor:pointer" onclick="go(\'rwt\',\''+x.id+'\')"><div class="row"><b>'+esc(x.nama)+'</b><span class="chip">'+L.length+' kegiatan ›</span></div><div class="mu">'+esc(x.pic||'')+(x.kota?' · '+esc(x.kota):'')+'</div>'+L.slice(0,5).map(function(r){return'<div class="mu">'+dl(r.tgl)+' · '+esc(jd(r))+' · '+esc((item('ruangan',r.ruangan)||{}).nama)+'</div>'}).join('')+'</div>'});
return s||'<div class="card mu">'+(ME.role==='staf'&&!q?'Belum ada riwayat reservasi Anda.':'Tidak ada data yang cocok.')+'</div>'}
function qR(v){S.rq=v;$('rwl').innerHTML=rwtL()}
function vRwtD(x){oldInst(x.id);var A=gRsv(x.id),b=A.filter(function(r){return r.status==='Dibatalkan'||r.status==='Ditolak'||r.status==='No Show'||r.status==='Tidak Hadir'}).length,
s=hd('Riwayat Instansi','rwt')+'<div class="w"><div class="card"><div class="row"><b>'+esc(x.nama)+'</b>'+(x.aktif==='Tidak'?chip('Nonaktif'):'')+'</div><div class="mu">'+[x.bidang,x.pic].filter(Boolean).map(esc).join(' · ')+'</div>'+((x.kota||x.prov)?'<div class="mu">'+esc([x.kota,x.prov].filter(Boolean).join(', '))+'</div>':'')+(x.telp?'<div class="mu">Telepon: '+esc(x.telp)+'</div>':'')+'</div>';
s+='<h2>Riwayat reservasi ('+A.length+')</h2>'+(b?'<div class="mu" style="margin:-4px 0 6px">'+(A.length-b)+' kegiatan · '+b+' dibatalkan/ditolak/no show/tidak hadir</div>':'');
if(!A.length)s+='<div class="card mu">'+(ME.role==='staf'?'Belum ada reservasi Anda untuk instansi ini.':'Belum ada reservasi untuk instansi ini.')+'</div>';
A.forEach(function(r){s+='<div class="card" style="cursor:pointer" onclick="rsvPop([\''+r.id+'\'])"><div class="row" style="align-items:flex-start"><b>'+esc(jd(r))+'</b>'+chip(r.status)+'</div><div class="mu">'+esc(r.no)+' · '+esc((item('ruangan',r.ruangan)||{}).nama)+'</div><div>'+dl(r.tgl)+' · '+r.mulai+'–'+r.selesai+'</div><div class="mu">Seles: '+esc((item('u',r.pemesan)||{}).nama)+'</div></div>'});
return s+'</div>'}
function vRwt(){var x=S.p&&item('instansi',S.p);if(x)return vRwtD(x);var s=hd('Riwayat Instansi',1)+'<div class="w">';
if(!db.instansi.length)return s+'<div class="card mu">Belum ada perusahaan/instansi.</div></div>';
return s+'<input id="rq" type="search" placeholder="Cari nama, PIC, atau kota" value="'+esc(S.rq||'')+'" oninput="qR(this.value)" style="margin:8px 0 4px"><div class="mu" style="margin-bottom:4px">Ketuk perusahaan/instansi untuk melihat riwayat reservasinya.'+(ME.role==='staf'?' Hanya reservasi Anda yang ditampilkan.':'')+'</div><div id="rwl">'+rwtL()+'</div></div>'}
