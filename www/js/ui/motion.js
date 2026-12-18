/* Motion: stagger masuk, titik asal overlay dari tombol, dan animasi keluar modal.
   CSS-nya ada di css/motion.css; token (durasi, easing, spring) di css/tokens.css. */
var Motion=(function(){
  var P={x:0,y:0,t:0},last='',timer,
      MQ=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)'),
      /* elemen yang masuk bergantian, urut sesuai posisi di halaman */
      SEL='#rl>.card,#ml>.card', /* daftar: Reservasi Saya, Semua reservasi, Persetujuan (#rl) dan daftar di menu Master (#ml) */
      SEL_RWT='#rwl>.card,.w>h2~.card', /* Riwayat Instansi: daftar instansi (#rwl) dan daftar reservasi di detail instansi */
      SEL_CEK='.w>.seg~.card', /* Cek Ruangan, tab Sekarang (kartu ruangan hari ini) */
      MAXI=8; /* 8 x 50 ms = 400 ms: daftar panjang tidak terasa lambat */

  function reduced(){return !!(MQ&&MQ.matches)}

  /* 5. Origin: catat titik tekan terakhir (tengah tombol) */
  document.addEventListener('pointerdown',function(e){
    var b=e.target.closest&&e.target.closest('button,a,[onclick],.card,.ic');
    if(!b)return;var r=b.getBoundingClientRect();
    P.x=r.left+r.width/2;P.y=r.top+r.height/2;P.t=Date.now()
  },true);

  /* Overlay baru: tumbuh dari titik tekan, bukan dari tengah layar */
  function origin(m){
    var s=m.firstElementChild;if(!s||Date.now()-P.t>1500)return;
    var r=s.getBoundingClientRect();
    s.style.transformOrigin=(P.x-r.left)+'px '+(P.y-r.top)+'px'
  }
  new MutationObserver(function(list){
    list.forEach(function(m){m.addedNodes.forEach(function(n){
      if(n.nodeType===1&&n.classList.contains('mo'))origin(n)})})
  }).observe(document.body,{childList:true});

  /* 2. Stagger: dipanggil setelah render(); hanya jalan saat tampilan berganti,
        jadi refresh otomatis tiap menit tidak membuat layar berkedip */
  function after(a,key){
    if(key===last)return;last=key;
    if(reduced())return;
    var cek=key.indexOf('cek|')===0&&/\|now$/.test(key); /* tab Harian/Rentang tidak dianimasikan */
    var L=a.querySelectorAll(cek?SEL_CEK:key.indexOf('rwt|')===0?SEL_RWT:SEL);
    for(var i=0;i<L.length;i++){L[i].setAttribute('data-mi','');L[i].style.setProperty('--i',Math.min(i,MAXI))}
    a.classList.add('enter');
    clearTimeout(timer);timer=setTimeout(function(){a.classList.remove('enter')},1000)
  }

  /* Animasi keluar modal tanpa mengubah logika aplikasi: remove() tetap sinkron,
     sebuah salinan non-interaktif (.gh) yang memainkan animasi keluar lalu dibuang */
  var rm=Element.prototype.remove;
  Element.prototype.remove=function(){
    var el=this;
    if(el.classList&&el.classList.contains('mo')&&el.isConnected&&el.parentNode&&!reduced()){
      var g=el.cloneNode(true);
      g.className=el.className.replace(/\bmo\b/,'gh');
      g.removeAttribute('id');g.setAttribute('aria-hidden','true');
      [].forEach.call(g.querySelectorAll('[id]'),function(x){x.removeAttribute('id')});
      el.parentNode.insertBefore(g,el);
      setTimeout(function(){rm.call(g)},260)
    }
    rm.call(el)
  };

  /* Toast: mulai dari tombol yang baru ditekan, lalu mendarat di posisinya */
  function from(t){
    t.style.transition='none'; /* pindahkan titik awal tanpa animasi */
    if(reduced()||Date.now()-P.t>1500){t.style.removeProperty('--fx');t.style.removeProperty('--fy')}
    else{
      var h=t.offsetHeight||44;
      t.style.setProperty('--fx',(P.x-innerWidth/2)+'px');
      t.style.setProperty('--fy',(P.y-(innerHeight-100-h/2))+'px')
    }
    void t.offsetWidth;t.style.transition=''
  }

  return{after:after,reduced:reduced,from:from}
})();
