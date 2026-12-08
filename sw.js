// Cap Proches : garde l'appli disponible sans réseau. Changer VERSION à chaque mise à jour.
const VERSION='cap-proches-v26';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./lib/leaflet.js','./lib/leaflet.css','./fonts/polices.css','./fonts/atkinson-400-latin.woff2','./fonts/atkinson-700-latin.woff2','./fonts/fraunces-latin.woff2','./legal.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.pathname.endsWith('.apk'))return; // le fichier d'installation Android passe toujours par le réseau
  if(u.origin===location.origin&&(r.mode==='navigate')){
    // page : réseau d'abord (pour recevoir les mises à jour), sinon copie locale
    const legal=/\/legal\.html$/.test(u.pathname),key=legal?'./legal.html':'./index.html';
    e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(VERSION).then(x=>x.put(key,c))}return res}).catch(()=>caches.match(key)));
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
