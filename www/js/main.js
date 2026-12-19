/* Timer, tombol back Android, dan start aplikasi. */
setInterval(function(){if(ME&&S.v==='home'&&!document.querySelector('.mo')&&!typing())render()},60000);
function lout(){clearNotif();AU=null;localStorage.removeItem('rsvau');stopStream();ME=null;localStorage.removeItem('rsvme');render()}
async function syncClock(){if(!SY)return;try{var t0=Date.now(),r=await api('/_ts','PUT',{'.sv':'timestamp'});if(!r.ok)return;var v=await r.json(),t1=Date.now();if(typeof v==='number')OFF=v-Math.round((t0+t1)/2)}catch(e){}}
setInterval(syncClock,600000);
(function(){var A=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.App;if(!A)return;A.addListener('backButton',function(){var m=document.querySelector('.mo');if(m){if(m.classList.contains('lock')||m.classList.contains('upw'))return A.exitApp();m.remove();return}if(!ME)return A.exitApp();if(S.e){S.e=null;render();return}if(S.v==='rwt'&&S.p){go('rwt');return}if(S.v!=='home'&&!ME.wajibGanti){go('home');return}A.exitApp()})})();
(function(){var Z=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.SystemBars;if(!Z||!Z.setStyle)return;try{Z.setStyle({style:'DARK',bar:'StatusBar'});Z.setStyle({style:'LIGHT',bar:'NavigationBar'})}catch(e){}})();
boot();
