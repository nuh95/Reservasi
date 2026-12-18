/* Log aktivitas reservasi (dibuat, diubah, disetujui, ditolak, dibatalkan, check-in, dst). Tersembunyi sampai diketuk. */
function logTm(t){var d=new Date(t||0);return pad(d.getDate())+'/'+pad(d.getMonth()+1)+'/'+d.getFullYear()+' '+pad(d.getHours())+':'+pad(d.getMinutes())}
function logCol(a){return/^Dibuat|^Check-in/.test(a)?'#2563eb':/^Diubah/.test(a)?'#f59e0b':/^Disetujui|^Check-out/.test(a)?'#16a34a':/dibatalkan|^Ditolak/i.test(a)?'#dc2626':/No Show/.test(a)?'#be123c':/Tidak Hadir/.test(a)?'#7c3aed':'#64748b'}
/* "Ditolak: alasan" dipecah jadi aksi + keterangan; aksi tanpa titik dua tampil apa adanya. */
function logPart(k){k=String(k==null?'':k);var i=k.indexOf(': ');if(i<0)return[k,''];var a=k.slice(0,i),d=k.slice(i+2);return[a,/dibatalkan|^Ditolak/i.test(a)?'Alasan: '+d:d]}
function rLog(r){var L=(r.riw||[]).slice().sort(function(a,b){return(b.t||0)-(a.t||0)});
if(!L.length)return'<div class="mu">Belum ada aktivitas.</div>';
return'<div class="tl">'+L.map(function(x){var p=logPart(x.ket);return'<div class="ti"><span class="td" style="background:'+logCol(p[0])+'"></span><div class="tb"><div class="tt"><b>'+esc(p[0])+'</b><span class="mu">'+logTm(x.t)+'</span></div>'+(p[1]?'<div class="tk">'+esc(p[1])+'</div>':'')+'<div class="by">oleh '+esc(x.oleh||'-')+'</div></div></div>'}).join('')+'</div>'}
function tgLog(id){var e=$('lg_'+id);if(e)e.hidden=!e.hidden}
