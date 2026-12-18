/* Utilitas dasar: kunci storage, selector, id unik, escape HTML, format Rupiah. */
var K='rsv1',$=function(i){return document.getElementById(i)};
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
/* Nilai dikirim lewat JSON di atribut data-*, bukan disisipkan ke kode onclick. */
function dA(n,v){return'data-'+n+'="'+esc(JSON.stringify(v))+'"'}
function rsvA(ids){return dA('rsv',ids.map(String))}
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-rsv],[data-pesan],[data-rwt]');if(!t)return;try{if(t.hasAttribute('data-rsv'))rsvPop(JSON.parse(t.getAttribute('data-rsv')));else if(t.hasAttribute('data-pesan')){var a=JSON.parse(t.getAttribute('data-pesan'));pesan(String(a[0]),String(a[1]),+a[2]||0)}else go('rwt',String(JSON.parse(t.getAttribute('data-rwt'))))}catch(x){}});
function rp(n){return'Rp '+(+n||0).toLocaleString('id-ID')}
