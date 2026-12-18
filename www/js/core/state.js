/* State aplikasi, status ruangan, deteksi bentrok, hak akses tampilan. */
function save(){localStorage.setItem(K,JSON.stringify(db));schedSoon()}
function item(k,id){return db[k].find(function(x){return x.id===id})}
var ACT=['Diajukan','Disetujui','Berlangsung'],ME=null,S={v:'home',p:null,e:null,tab:'now',tgl:today()},D=null;
try{ME=item('u',localStorage.getItem('rsvme'))||null}catch(e){}
var SCOL={Terlewat:'#c2410c',Kosong:'#16a34a',Dipesan:'#f59e0b','Menunggu Check-in':'#ea580c','Sedang Dipakai':'#dc2626',Perawatan:'#64748b',Nonaktif:'#64748b',Tutup:'#334155',Diajukan:'#f59e0b',Disetujui:'#2563eb',Berlangsung:'#dc2626',Selesai:'#16a34a','Tidak Hadir':'#7c3aed','No Show':'#be123c',Dibatalkan:'#64748b',Ditolak:'#64748b'};
function chip(s){return'<span class="chip" style="background:'+(SCOL[s]||'#64748b')+'">'+esc(s)+'</span>'}
function toast(m){var t=$('ts');t.textContent=m;t.classList.remove('show');Motion.from(t);void t.offsetWidth;t.classList.add('show');clearTimeout(toast.h);toast.h=setTimeout(function(){t.classList.remove('show')},2600)}
var REL=['Ditolak','Dibatalkan','Tidak Hadir','No Show'];
function rstat(r){if(r.status!=='Aktif')return r.status;var t=today(),n=nowm();if(n<tm(r.buka)||n>=tm(r.tutup))return'Tutup';
var x=db.rsv.filter(function(a){return a.ruangan===r.id&&a.tgl===t&&ACT.indexOf(a.status)>-1});
if(x.some(function(a){return a.status==='Berlangsung'}))return'Sedang Dipakai';
if(x.some(function(a){return a.status==='Disetujui'&&n>=tm(a.mulai)-15&&n<tm(a.selesai)}))return'Menunggu Check-in';
if(x.some(function(a){return tm(a.mulai)>n}))return'Dipesan';return'Kosong'}
function bentrok(o){var j=+(item('ruangan',o.ruangan)||{}).jeda||0;return db.rsv.find(function(a){return a.id!==o.id&&a.ruangan===o.ruangan&&a.tgl===o.tgl&&ACT.indexOf(a.status)>-1&&tm(o.mulai)<tm(a.selesai)+j&&tm(a.mulai)<tm(o.selesai)+j})}
function allowed(v){if(!on(fid(v)))return false;var m={cfg:'adm',baru:'buat',ajuan:'apv','m:ruangan':'adm','m:u':'adm','m:kat':'adm','m:tipe':'adm','m:paket':'adm','m:kamar':'adm','m:instansi':'buat',rwt:'buat'};if(v==='rekap')return ME.role!=='staf';return!m[v]||can(m[v])}
var CF=null;
