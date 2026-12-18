/* Beranda: peringatan pengajuan, ringkasan, agenda hari ini, menu utama, dan menu lainnya. */
var HN_OPEN=false;
function vHome(){var t=today(),n=nowm(),apv=can('apv'),first=esc(ME.nama.split(' ')[0]),
ar=db.ruangan.filter(function(r){return r.aktif!=='Tidak'}),
ko=ar.filter(function(r){return rstat(r)==='Kosong'}).length,
tod=db.rsv.filter(function(r){return r.tgl===t&&['Disetujui','Berlangsung','Selesai'].indexOf(r.status)>-1}).sort(function(a,b){return tm(a.mulai)-tm(b.mulai)}),
up=tod.filter(function(r){return r.status!=='Selesai'&&tm(r.selesai)>n}),
aj=db.rsv.filter(function(r){return r.status==='Diajukan'}).length,
mine=db.rsv.filter(function(r){return r.pemesan===ME.id&&ACT.indexOf(r.status)>-1}).length;
var s=hd('Halo, '+first,0,bell())+'<div class="w"><div class="mu">'+esc(ME.role)+' · '+dl(t)+'</div>';
if(apv&&aj)s+='<div class="hn-alert" onclick="go(\'ajuan\')"><span>'+aj+' pengajuan menunggu persetujuan</span><b>Tinjau ›</b></div>';
s+='<div class="sum" style="margin-top:12px"><div onclick="go(\'cek\')"><b>'+ko+'</b><span class="mu">Ruang kosong</span></div><div onclick="go(\'saya\')"><b>'+tod.length+'</b><span class="mu">Kegiatan hari ini</span></div>'+(apv?'<div class="'+(aj?'hn-warn':'')+'" onclick="go(\'ajuan\')"><b>'+aj+'</b><span class="mu">Menunggu</span></div>':'<div onclick="go(\'saya\')"><b>'+mine+'</b><span class="mu">Reservasi aktif</span></div>')+'</div>';
s+='<h2>Agenda hari ini</h2>';
if(!up.length)s+='<div class="card mu" style="text-align:center">Tidak ada kegiatan lagi hari ini.</div>';
else s+=up.slice(0,3).map(function(r){var ing=r.status==='Berlangsung',rm=item('ruangan',r.ruangan),u=item('u',r.pemesan);
return'<div class="hn-ag" style="--k:'+(ing?'#dc2626':'#2563eb')+'" onclick="rsvPop([\''+r.id+'\'])"><div class="hn-t"><b>'+r.mulai+'</b><span>'+r.selesai+'</span></div><div class="hn-b"><b>'+esc(jd(r))+'</b><span class="mu">'+esc(rm?rm.nama:'-')+' · Seles: '+esc(u?u.nama:'-')+'</span></div>'+chip(r.status)+'</div>'}).join('')+(up.length>3?'<div class="mu" style="text-align:center;margin-top:2px" onclick="go(\'saya\')">+'+(up.length-3)+' kegiatan lagi ›</div>':'');
var KC={ajuan:'#f59e0b',rwt:'#ea580c',rekap:'#ea580c'},
big=(apv?[['cek','cal','Cek Ruangan','Ketersediaan ruangan'],['baru','plus','Reservasi Baru','Buat pengajuan'],['saya','clip','Reservasi Saya','Daftar dan tindakan'],['ajuan','check','Persetujuan','Setujui atau tolak']]:[['baru','plus','Reservasi Baru','Buat pengajuan'],['cek','cal','Cek Ruangan','Ketersediaan ruangan'],['saya','clip','Reservasi Saya','Daftar dan tindakan'],can('buat')?['rwt','clock','Riwayat Instansi','Riwayat reservasi Anda']:['rekap','chart','Laporan Rekap','Rekap bulanan dan tahunan']]).filter(function(i){return allowed(i[0])});
if(big.length)s+='<h2>Menu utama</h2><div class="hn-bg">'+big.map(function(i){return'<button class="hn-big" style="--k:'+(KC[i[0]]||'#2563eb')+'" onclick="go(\''+i[0]+'\')"><i>'+I(i[1],22)+'</i><div><b>'+i[2]+'</b><span>'+i[3]+'</span></div>'+(i[0]==='ajuan'&&aj?'<u>'+aj+'</u>':'')+'</button>'}).join('')+'</div>';
var skip=big.map(function(i){return i[0]}),mo='';
MENU.forEach(function(g){var it=g[2].filter(function(i){return skip.indexOf(i[0])<0&&on(fid(i[0]))&&(!i[3]||(i[3]==='rep'?ME.role!=='staf':can(i[3])))});if(!it.length)return;mo+='<h2>'+g[0]+'</h2><div class="grid">'+it.map(function(i){return'<button class="ic" style="--k:'+g[1]+'" onclick="go(\''+i[0]+'\')"><i>'+I(i[1],22)+'</i>'+i[2]+'</button>'}).join('')+'</div>'});
if(mo)s+='<details class="hn-more"'+(HN_OPEN?' open':'')+' ontoggle="HN_OPEN=this.open"><summary>Menu lainnya</summary>'+mo+'</details>';
return s+'</div>'}
