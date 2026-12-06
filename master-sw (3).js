var C="master-shell-v5";
self.addEventListener("install",function(e){e.waitUntil(self.skipWaiting())});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 e.respondWith(new Promise(function(ok){var done=false,t=setTimeout(function(){caches.match(r).then(function(m){if(m&&!done){done=true;ok(m)}})},2500);
  fetch(r,{cache:"no-store"}).then(function(x){clearTimeout(t);if(x.ok){var y=x.clone();caches.open(C).then(function(c){c.put(r,y)})}if(!done){done=true;ok(x)}}).catch(function(){clearTimeout(t);caches.match(r).then(function(m){if(!done){done=true;ok(m||Response.error())}})})}))});
