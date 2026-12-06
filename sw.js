const C='jaquie-v13',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','jspdf.umd.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});
self.addEventListener('notificationclick',e=>{e.notification.close();const w=e.action==='w250'?250:e.action==='w500'?500:0;
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{if(l.length){if(w)l[0].postMessage({w});return w?Promise.resolve():l[0].focus()}return clients.openWindow(w?'./?w='+w:'./')}))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){d={title:'Jaquie 💗',body:e.data?e.data.text():''}}e.waitUntil(self.registration.showNotification(d.title||'Jaquie 💗',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',vibrate:[120,60,120],tag:d.tag||'jaquie',actions:d.actions||[]}))});
