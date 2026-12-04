// Online-only PWA. Never cache private textbook content, passwords or API responses.
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><h2>인터넷 연결을 확인하세요.</h2><p>AI 영작 앱은 인터넷 연결이 필요합니다.</p><a href="/">다시 연결</a>',{headers:{'Content-Type':'text/html; charset=utf-8'}})));});
