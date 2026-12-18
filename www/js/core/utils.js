/* Utilitas dasar: kunci storage, selector, id unik, escape HTML, format Rupiah. */
var K='rsv1',$=function(i){return document.getElementById(i)};
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function rp(n){return'Rp '+(+n||0).toLocaleString('id-ID')}
