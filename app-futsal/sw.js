// Deixa o app abrir sem internet depois da primeira visita (precisa estar hospedado em https).
const V='leolance-10',F=['./','index.html','aulas.js','posicoes.js','taticas.js','vozes.js','categorias.js','leo.js','curtos.js','app.js','manifest.webmanifest','fontes/rubik.woff2','img/mascote.webp','img/rosto.webp','img/icone-180.png','img/icone-512.png'];
// As vozes são baixadas depois do app abrir; se uma falhar, o app funciona do mesmo jeito.
const VOZ=['leo','curtos',...Array.from({length:58},(_,i)=>i+1)].map(n=>`voz/${n}.mp3`);
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F).then(()=>{VOZ.forEach(u=>c.add(u).catch(()=>{}))})).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('leolance-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// Internet primeiro, para pegar correções; sem internet, usa a cópia guardada.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.status===200){const c=r.clone();e.waitUntil(caches.open(V).then(k=>k.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
