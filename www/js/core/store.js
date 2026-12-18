/* Database lokal (localStorage), data awal, migrasi lama. */
var db;try{db=JSON.parse(localStorage.getItem(K))}catch(e){}
if(!db)db={u:[],
ruangan:[['r1','Ruang A','1',12,'Proyektor, TV'],['r2','Ruang B','1',6,'TV, Whiteboard'],['r3','Ruang C','2',20,'Proyektor, Video Conference']].map(function(a){return{id:a[0],nama:a[1],lantai:a[2],kap:a[3],fas:a[4],buka:'08:00',tutup:'17:00',jeda:0,status:'Aktif',aktif:'Ya'}}),
instansi:[],kat:['Klien','Calon Klien','Vendor','Internal'].map(function(n,i){return{id:'k'+i,nama:n,aktif:'Ya'}}),
tipe:[['Presentasi Produk',90],['Workshop',180],['Rapat Internal',60],['Negosiasi',60]].map(function(a,i){return{id:'t'+i,nama:a[0],durasi:a[1],aktif:'Ya'}}),
paket:[['Snack',25000],['Makan Siang',45000],['Coffee Break',30000]].map(function(a,i){return{id:'p'+i,nama:a[0],hrg:a[1],aktif:'Ya'}}),rsv:[]};
if(!db.kamar)db.kamar=[];if(!db.cfg)db.cfg=[];
function t2i(a){return(a||[]).map(function(x){return{id:x.id,nama:x.perusahaan||x.nama,bidang:'',pic:x.nama,prov:'',kota:'',telp:x.telp||'',aktif:x.aktif||'Ya'}})}
var MIG=0;if(!db.instansi){db.instansi=t2i(db.tamu);MIG=1}delete db.tamu;db.rsv.forEach(function(r){if(!r.inst&&r.tamu&&r.tamu.length)r.inst=r.tamu[0]});
function jd(r){var i=r.inst&&item('instansi',r.inst);return i?i.nama:(r.judul||'')}
