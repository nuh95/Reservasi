/* Tanggal & jam. OFF = selisih jam server (disinkronkan dari Firebase). */
var OFF=0;
function pad(n){return(n<10?'0':'')+n}
function today(){var d=new Date(Date.now()+OFF);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function nowm(){var d=new Date(Date.now()+OFF);return d.getHours()*60+d.getMinutes()}
function tm(s){var a=(s||'0:0').split(':');return+a[0]*60+ +a[1]}
function ts(m){return pad(Math.floor(m/60))+':'+pad(m%60)}
function dl(d){var a=d.split('-');return a[2]+'/'+a[1]+'/'+a[0]}
function addDay(d,n){var x=new Date(d+'T00:00:00');x.setDate(x.getDate()+n);return x.getFullYear()+'-'+pad(x.getMonth()+1)+'-'+pad(x.getDate())}
