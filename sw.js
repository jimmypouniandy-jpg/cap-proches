// Cap Proches : garde l'appli disponible sans réseau. Changer VERSION à chaque mise à jour.
const VERSION='cap-proches-v43';
const SHELL=['./','./index.html','./app.js?v=43','./learn.json','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./lib/leaflet.js','./lib/leaflet.css','./fonts/polices.css','./fonts/atkinson-400-latin.woff2','./fonts/atkinson-700-latin.woff2','./fonts/fraunces-latin.woff2','./legal.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION&&x!=='share-inbox').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;
  // « Partager vers Cap Proches » : un PDF ou une photo reçu par mail arrive ici, puis s'ouvre dans Mes démarches
  if(r.method==='POST'&&new URL(r.url).searchParams.has('share-target')){e.respondWith((async()=>{try{const fd=await r.formData(),c=await caches.open('share-inbox');let i=0;for(const f of fd.getAll('file')){if(f&&f.size)await c.put('./share-inbox/'+(Date.now()+i++),new Response(f,{headers:{'content-type':f.type||'application/octet-stream','x-name':encodeURIComponent(f.name||'document')}}))}}catch(err){}return Response.redirect('./?shared=1#demarches',303)})());return}
  if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.pathname.endsWith('.apk'))return; // le fichier d'installation Android passe toujours par le réseau
  if(u.origin===location.origin&&(r.mode==='navigate')){
    // page : la copie du téléphone s'ouvre tout de suite (démarrage instantané, même avec un mauvais réseau),
    // et la nouvelle version est téléchargée en arrière-plan pour la prochaine ouverture.
    // pages d'information (légal, découvrir) : toujours la version du réseau, la copie seulement hors connexion
    const info=u.pathname.match(/\/(legal|decouvrir)\.html$/);
    if(info){const k='./'+info[1]+'.html';e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(VERSION).then(x=>x.put(k,c))}return res}).catch(()=>caches.match(k)));return}
    const key='./index.html';
    const net=fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(VERSION).then(x=>x.put(key,c))}return res});
    e.respondWith(caches.match(key).then(hit=>{if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net.catch(()=>caches.match(key))}));
    return;
  }
  if(u.origin===location.origin){
    e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(VERSION).then(x=>x.put(r,c))}return res})));
  }
});

// Alertes de la famille (check du matin, rappels, nouvelles)
self.addEventListener('push',e=>{
  let d={};try{d=e.data?e.data.json():{}}catch(x){d={title:'Cap Proches',body:e.data?e.data.text():''}}
  e.waitUntil(self.registration.showNotification(d.title||'Cap Proches',{body:d.body||'',tag:d.tag||undefined,renotify:!!d.tag,
    requireInteraction:!!d.urgent,icon:'icon-192.png',badge:'icon-192.png',vibrate:d.urgent?[400,200,400,200,400]:[200],data:{url:'./'}}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
    for(const c of list){if('focus' in c){c.postMessage('sync');return c.focus()}}
    return clients.openWindow('./');
  }));
});
