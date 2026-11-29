// index.html = network-first (ได้ข้อมูลใหม่ทุกครั้งที่ออนไลน์, ออฟไลน์ใช้ของที่เก็บไว้) | lib/ไอคอน/ฟอนต์ = cache-first
const C='pk6-v1',SHELL=['./','index.html','manifest.webmanifest','lib/chart.umd.min.js','lib/chartjs-plugin-datalabels.min.js','lib/html2canvas.min.js','lib/jszip.min.js','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url),same=u.origin===location.origin,html=same&&(r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html'));
 if(html){e.respondWith(fetch(r).then(x=>{const cp=x.clone();caches.open(C).then(c=>c.put('index.html',cp));return x;}).catch(()=>caches.match('index.html')));return;}
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{if(same||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){const cp=x.clone();caches.open(C).then(c=>c.put(r,cp));}return x;})));});
