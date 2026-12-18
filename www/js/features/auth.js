/* Login. */
async function login(){if(Date.now()<LT)return toast('Terlalu banyak percobaan. Tunggu 30 detik.');if(FBKEY.charAt(0)==='_')return toast('Konfigurasi Firebase belum diisi');
var un=$('lu').value.trim().toLowerCase(),pw=$('lp').value,B=DEF.u+'/'+DEF.k,u;
try{var av=await(await fetch(B+'/login/'+encodeURIComponent(un)+'.json')).json();
var d=await idp('signInWithPassword',{email:aem(un,av),password:pw,returnSecureToken:true});aset(d);
var r=await fetch(B+'/uid/'+d.localId+'.json?auth='+encodeURIComponent(d.idToken)),id=r.ok&&await r.json();if(!id)throw'NOACCESS';
SY={u:DEF.u,k:DEF.k};localStorage.setItem('rsvsy',JSON.stringify(SY));
var a=await api('','GET');if(!a.ok)throw'NOACCESS';applyEv('put','/',await a.json());
u=item('u',id);if(!u||u.aktif==='Tidak')throw'NOACCESS'}
catch(e){AU=null;localStorage.removeItem('rsvau');if(typeof e!=='string')return toast('Gagal terhubung. Periksa internet.');
if(e==='NOACCESS')return toast('Akun tidak punya akses');if(e==='TOO_MANY_ATTEMPTS_TRY_LATER')return toast('Terlalu banyak percobaan. Coba lagi nanti.');
if(++LF>=5){LF=0;LT=Date.now()+30000}return toast('Username atau kata sandi salah')}
LF=0;ME=u;localStorage.setItem('rsvme',u.id);startStream();
if(u.role==='admin')db.u.forEach(function(x){if(x.pw||x.password){delete x.pw;delete x.password;put('u',x)}});
schedSoon();S.v='home';S.p=null;S.e=null;S.q='';S.rq='';S.tab='now';D=null;render();window.scrollTo(0,0)}
