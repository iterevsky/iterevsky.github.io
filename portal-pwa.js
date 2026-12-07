(()=>{
  const button=document.getElementById('portal-install');
  const dialog=document.getElementById('portal-install-dialog');
  const standalone=matchMedia('(display-mode: standalone)');
  let installEvent=null;
  const sync=()=>{button.hidden=standalone.matches||navigator.standalone===true;};
  window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installEvent=event;sync();});
  window.addEventListener('appinstalled',()=>{installEvent=null;button.hidden=true;if(dialog.open)dialog.close();});
  if(standalone.addEventListener)standalone.addEventListener('change',sync);
  button.addEventListener('click',async()=>{
    if(installEvent){const event=installEvent;installEvent=null;try{await event.prompt();await event.userChoice;return;}catch{}}
    if(typeof dialog.showModal==='function')dialog.showModal();else alert(dialog.innerText);
  });
  sync();
  if('serviceWorker' in navigator && window.isSecureContext && location.pathname.startsWith('/ik/')){
    (async()=>{
      const registrations=await navigator.serviceWorker.getRegistrations();
      const old=registrations.find(r=>r.scope===new URL('/',location.origin).href && [r.active,r.waiting,r.installing].some(w=>w&&w.scriptURL===new URL('/portal-sw.js',location.origin).href));
      if(old){try{await old.update();}catch{}await old.unregister();}
      await navigator.serviceWorker.register('/ik/sw.js',{scope:'/ik/',updateViaCache:'none'});
      if('caches' in window)for(const key of await caches.keys())if(key.startsWith('iterevsky-portal-shell:'))await caches.delete(key);
    })().catch(()=>{});
  }
})();
