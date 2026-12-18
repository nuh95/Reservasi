/* Check-in dan check-out otomatis (diatur admin di Pengaturan Fitur > Otomatisasi).
   cfg.auto = {ci:<waktu aktif>, co:<waktu aktif>, ok:1}. Hanya reservasi yang mulai
   setelah waktu aktif yang diproses, agar data lama tidak berubah sendiri. */
function autoCfg(){return cfgm().auto||{}}
function autoRun(){
  if(!ME||ME.role==='manajer'||!db.rsv)return;
  var a=autoCfg();if(!a.ci&&!a.co)return;
  var t0=today(),n=nowm(),ch=[];
  db.rsv.forEach(function(r){
    var st=new Date(r.tgl+'T'+r.mulai+':00').getTime(),o=0;
    var lewatMulai=r.tgl<t0||(r.tgl===t0&&n>=tm(r.mulai)),lewatSelesai=r.tgl<t0||(r.tgl===t0&&n>=tm(r.selesai));
    if(r.status==='Disetujui'&&a.ci&&st>=a.ci&&lewatMulai){r.status='Berlangsung';r.riw.push({t:Date.now(),oleh:'Sistem',ket:'Check-in otomatis'});o=1}
    if(r.status==='Berlangsung'&&a.co&&st>=a.co&&lewatSelesai){r.status='Selesai';r.riw.push({t:Date.now(),oleh:'Sistem',ket:'Check-out otomatis'});o=1}
    if(o)ch.push(r)});
  if(!ch.length)return;
  save();ch.forEach(function(r){put('rsv',r)});refresh()}
setInterval(autoRun,30000);
setTimeout(autoRun,4000);
document.addEventListener('visibilitychange',function(){if(!document.hidden)autoRun()});
