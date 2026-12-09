/* Portal scope only. Replaces any old Stormlight worker at this exact scope. */
const scope = new URL(self.registration.scope);
const PREFIX = 'cosmere-portal:' + scope.href + ':';
const CACHE = PREFIX + '1.0';
const urls = ['./index.html','./manifest.webmanifest','./portal-icons/icon-192.png','./portal-icons/icon-512.png','./portal-icons/apple-touch-icon.png'].map(p=>new URL(p,scope).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(urls.map(u=>new Request(u,{cache:'reload'})));})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const k of await caches.keys())if((k.startsWith(PREFIX)&&k!==CACHE)||k.startsWith('stormlight-creator:'+scope.href+':'))await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET')return;const u=new URL(req.url);if(u.origin!==scope.origin)return;const entry=req.mode==='navigate'&&(u.pathname===scope.pathname||u.pathname===new URL(urls[0]).pathname);const key=entry?urls[0]:u.href;if(!entry&&!urls.includes(key))return;event.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(req);if(r.ok)await c.put(key,r.clone());return r}catch(e){const hit=await c.match(key);if(hit)return hit;throw e}})())});
