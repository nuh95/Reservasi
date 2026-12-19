/* Check-in dan check-out otomatis (diatur admin di Pengaturan Fitur > Otomatisasi).
   cfg.auto = {ci:<waktu aktif>, co:<waktu aktif>, ok:1}. Hanya reservasi yang mulai
   setelah waktu aktif yang diproses, agar data lama tidak berubah sendiri. */
function autoCfg(){return cfgm().auto||{}}
var AUTO_GRACE=60,AUTO_GRACE_CO=75; /* menit: jeda sebelum sistem bertindak (check-in: 1 jam setelah mulai; check-out: 1 jam 15 menit setelah selesai), memberi waktu user menekan tombol sendiri */
function autoRun(){
  if(!ME||ME.role==='manajer'||!db.rsv)return;
  var a=autoCfg();if(!a.ci&&!a.co)return;
  var now=Date.now()+OFF,g=AUTO_GRACE*60000,gc=AUTO_GRACE_CO*60000,ch=[]; /* OFF = selisih jam server */
  db.rsv.forEach(function(r){
    var st=new Date(r.tgl+'T'+r.mulai+':00').getTime(),en=new Date(r.tgl+'T'+r.selesai+':00').getTime();
    var s0=r.status,n0=(r.riw||[]).length;
    if(r.status==='Disetujui'&&a.ci&&st>=a.ci&&now>=st+g){r.status='Berlangsung';r.riw.push({t:Date.now(),oleh:'Sistem',ket:'Check-in otomatis'})}
    if(r.status==='Berlangsung'&&a.co&&st>=a.co&&now>=en+gc){r.status='Selesai';r.riw.push({t:Date.now(),oleh:'Sistem',ket:'Check-out otomatis'})}
    if(r.status!==s0)ch.push({r:r,s0:s0,n0:n0})});
  if(!ch.length)return;
  save();ch.forEach(function(c){stat(c.r,c.s0,c.n0,0,1)});refresh()}
setInterval(autoRun,30000);
setTimeout(autoRun,4000);
document.addEventListener('visibilitychange',function(){if(!document.hidden)autoRun()});
