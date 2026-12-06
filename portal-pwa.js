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
  if('serviceWorker' in navigator&&window.isSecureContext&&(location.pathname==='/'||location.pathname==='/index.html')){
    navigator.serviceWorker.register('/portal-sw.js',{scope:'/',updateViaCache:'none'}).catch(()=>{});
  }
})();
