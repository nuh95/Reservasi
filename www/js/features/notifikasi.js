/* Notifikasi lokal dan ikon lonceng. */
function LN(){var C=window.Capacitor,P=C&&C.Plugins;return C&&C.isNativePlatform&&C.isNativePlatform()&&P&&P.LocalNotifications||null}
function nid(x){var h=0;for(var i=0;i<x.length;i++)h=(h*31+x.charCodeAt(i))|0;return Math.abs(h)%2000000000+1}
var LNP=0,LSH;
function schedSoon(){clearTimeout(LSH);LSH=setTimeout(sched,1500)}
async function clearNotif(){var L=LN();if(!L)return;try{var p=await L.getPending();if(p.notifications.length)await L.cancel({notifications:p.notifications})}catch(e){}}
async function sched(){var L=LN();if(!L||!ME)return;if(!on('notif')){clearNotif();return}try{
if(!LNP){var pm=await L.checkPermissions();if(pm.display!=='granted')pm=await L.requestPermissions();LNP=pm.display==='granted'?1:-1}
if(LNP<0)return;await clearNotif();var now=Date.now(),N=[],t=today();
function add(id,title,body,at){N.push({id:nid(id),title:title,body:body,largeBody:body,schedule:{at:new Date(at),allowWhileIdle:true},_at:at})}
for(var i=0;i<28;i++){var d=addDay(t,i),at=new Date(d+'T06:00:00').getTime();if(at<=now)continue;
if(on('notif_harian')&&i<7){var l=rsvRng(d,d,NS);if(l.length)add('d'+d,'Check-in hari ini ('+l.length+')',rsvLn(l),at)}
if(on('notif_mingguan')&&new Date(d+'T00:00:00').getDay()===0){var w=rsvRng(addDay(d,1),addDay(d,7),NS);if(w.length)add('w'+d,'Check-in minggu ini ('+w.length+')',rsvLn(w,1),at)}}
db.rsv.forEach(function(r){if(r.pemesan!==ME.id||NS.indexOf(r.status)<0)return;var rn=(item('ruangan',r.ruangan)||{}).nama||'',st=new Date(r.tgl+'T'+r.mulai+':00').getTime(),en=new Date(r.tgl+'T'+r.selesai+':00').getTime();
if(on('notif_ci')&&!autoCfg().ci&&r.status==='Disetujui'&&st-1800000>now)add('i'+r.id,'Segera check-in',jd(r)+' · '+rn+' · mulai '+r.mulai+' (30 menit lagi)',st-1800000);
if(on('notif_co')&&!autoCfg().co&&en-1800000>now)add('o'+r.id,'Segera check-out',jd(r)+' · '+rn+' · selesai '+r.selesai+' (30 menit lagi)',Math.max(en-1800000,st))});
N.sort(function(a,b){return a._at-b._at});N=N.slice(0,100).map(function(x){delete x._at;return x});
if(N.length)await L.schedule({notifications:N})}catch(e){}}
var NS=['Disetujui','Berlangsung'];
function rsvLn(L,wk){L.sort(function(a,b){return a.tgl<b.tgl?-1:a.tgl>b.tgl?1:tm(a.mulai)-tm(b.mulai)});var a=L.slice(0,6).map(function(r){return(wk?DN[new Date(r.tgl+'T00:00:00').getDay()]+' '+dl(r.tgl).slice(0,5)+' ':'')+r.mulai+' '+jd(r)+' · '+((item('ruangan',r.ruangan)||{}).nama||'')}).join('\n');if(L.length>6)a+='\n+'+(L.length-6)+' lainnya';return a}
function rsvRng(a,b,st){return db.rsv.filter(function(r){return r.tgl>=a&&r.tgl<=b&&st.indexOf(r.status)>-1})}
function ntfItems(){var t=today(),n=nowm(),o={ci:[],co:[],hari:rsvRng(t,t,NS.concat('Selesai')),minggu:rsvRng(addDay(t,1),addDay(t,7),NS)};
db.rsv.forEach(function(r){if(r.pemesan!==ME.id||r.tgl!==t)return;if(r.status==='Disetujui'&&n>=tm(r.mulai)-30&&n<tm(r.mulai))o.ci.push(r);if(r.status==='Berlangsung'&&n>=tm(r.selesai)-30&&n<tm(r.selesai))o.co.push(r)});
if(!on('notif_ci')||autoCfg().ci)o.ci=[];if(!on('notif_co')||autoCfg().co)o.co=[];if(!on('notif_harian'))o.hari=[];if(!on('notif_mingguan'))o.minggu=[];return o}
function bell(){if(!ME||!on('notif'))return'';var o=ntfItems(),n=o.ci.length+o.co.length;return'<button class="bl" aria-label="Notifikasi" onclick="ntfOpen()">'+I('bell',24)+(n?'<u>'+n+'</u>':'')+'</button>'}
function ntfOpen(){var o=ntfItems(),h='';
function sec(t,L,wk){if(!L.length)return;L.sort(function(a,b){return a.tgl<b.tgl?-1:a.tgl>b.tgl?1:tm(a.mulai)-tm(b.mulai)});h+='<h2 style="margin:14px 0 4px">'+t+' ('+L.length+')</h2>'+L.map(function(r){return'<div data-id="'+esc(r.id)+'" style="padding:10px 0;border-bottom:1px solid var(--b)"><div class="row"><b>'+esc(jd(r))+'</b>'+chip(dst(r))+'</div><div class="mu">'+(wk?DN[new Date(r.tgl+'T00:00:00').getDay()]+' '+dl(r.tgl)+' · ':'')+r.mulai+'–'+r.selesai+' · '+esc((item('ruangan',r.ruangan)||{}).nama||'')+'</div></div>'}).join('')}
sec('Segera check-in',o.ci);sec('Segera check-out',o.co);sec('Check-in hari ini',o.hari);sec('Check-in 7 hari ke depan',o.minggu,1);
var m=document.createElement('div');m.className='mo pp';var bl=document.querySelector('.bl');if(bl){var br=bl.getBoundingClientRect();m.style.padding=(br.bottom+8)+'px '+Math.max(8,innerWidth-br.right-4)+'px 0 8px'}m.innerHTML='<div><b style="font-size:16px">Notifikasi</b>'+(h||'<div class="mu" style="margin:12px 0">Belum ada pemberitahuan.</div>')+'<button class="btn alt">Tutup</button></div>';
m.onclick=function(e){var r=e.target.closest('[data-id]');if(r){m.remove();rsvPop([r.dataset.id])}else if(e.target===m||e.target.closest('button'))m.remove()};document.body.appendChild(m)}
