/* Daftar fitur yang bisa dimatikan (Pengaturan Fitur). */
var FT=[['cek','Cek Ruangan','Ketersediaan ruangan',[['cek_now','Tab Sekarang'],['cek_day','Tab Harian'],['cek_rng','Tab Rentang']]],
['baru','Reservasi Baru','Form pemesanan ruangan',[['baru_ulang','Reservasi berulang'],['baru_multi','Banyak ruangan / jadwal'],['baru_kons','Konsumsi'],['baru_kmr','Kamar']]],
['saya','Reservasi Saya','Daftar dan tindakan reservasi',[['saya_edit','Edit reservasi'],['saya_ci','Check-in'],['saya_ns','No Show & Tidak Hadir'],['saya_batal','Pembatalan']]],
['ajuan','Persetujuan','Setujui atau tolak pengajuan',[]],
['instansi','Perusahaan/Instansi','Data perusahaan dan instansi',[['inst_wa','Tombol WhatsApp']]],
['rwt','Riwayat Instansi','Riwayat reservasi per instansi',[]],
['rekap','Laporan Rekap','Rekap bulanan dan tahunan',[['rekap_csv','Ekspor CSV']]],
['kat','Kategori','Data master',[]],['tipe','Tipe Kegiatan','Data master',[]],['paket','Paket & Harga','Data master',[]],['kamar_m','Kamar & Harga','Data master',[]],
['notif','Notifikasi','Ringkasan jadwal, pengingat, dan ikon lonceng di Beranda',[['notif_harian','Ringkasan harian (06.00)'],['notif_mingguan','Ringkasan mingguan (Minggu 06.00)'],['notif_ci','Segera check-in (30 menit sebelum)'],['notif_co','Segera check-out (30 menit sebelum)']]],
['update','Pembaruan Aplikasi','Cek dan pasang versi baru dari GitHub',[['upd_auto','Cek otomatis saat aplikasi dibuka']]]];
var FG=[['Reservasi',['cek','baru','saya','ajuan','instansi']],['Riwayat & Laporan',['rwt','rekap']],['Data Master',['kat','tipe','paket','kamar_m']],['Lainnya',['notif','update']]],PF={};
FT.forEach(function(f){f[3].forEach(function(x){PF[x[0]]=f[0]})});
function cfgm(){return db.cfg.find(function(x){return x.id==='main'})||{}}
function offm(){return cfgm().off||{}}
function on(id){var o=offm();return!o[id]&&!(PF[id]&&o[PF[id]])}
function fid(v){return v==='m:kamar'?'kamar_m':v.indexOf('m:')===0?v.slice(2):v}
