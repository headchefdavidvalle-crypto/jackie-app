const C='jaquie-v18';
const F=['./','index.html','manifest.json','icon-192.png','icon-512.png','icon-180.png',
 ...['bc-500','bc-600','bc-700','bc-500-i','bc-600-i','bc-700-i','bc-800-i','bc-900-i','b-400','b-500','b-600','gv'].map(f=>`fonts/${f}.woff2`)];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>caches.open(C)).then(c=>c.add(new Request('jspdf.umd.min.js',{cache:'reload'})).catch(()=>{})));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Abre al instante desde la caché y actualiza en segundo plano
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);if(u.origin!==location.origin)return;
  const key=q.mode==='navigate'?'index.html':q;
  e.respondWith(caches.open(C).then(c=>c.match(key,{ignoreSearch:q.mode==='navigate'}).then(hit=>{
    const net=fetch(q).then(r=>{if(r&&r.ok&&r.type==='basic')c.put(key,r.clone());return r}).catch(()=>hit||c.match('index.html'));
    if(hit){e.waitUntil(net.then(()=>{}));return hit}return net})))});
self.addEventListener('notificationclick',e=>{e.notification.close();const w=e.action==='w250'?250:e.action==='w500'?500:0;
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{if(l.length){if(w)l[0].postMessage({w});return w?Promise.resolve():l[0].focus()}return clients.openWindow(w?'./?w='+w:'./')}))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){d={title:'Jaquie 💗',body:e.data?e.data.text():''}}e.waitUntil(self.registration.showNotification(d.title||'Jaquie 💗',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',vibrate:[120,60,120],tag:d.tag||'jaquie',actions:d.actions||[]}))});
