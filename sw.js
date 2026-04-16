var CACHE='tm-v7';
var FILES=['./index.html','./manifest.json'];
self.addEventListener('install',function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES)}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(
    caches.keys().then(function(names){
      return Promise.all(names.filter(function(n){return n!==CACHE}).map(function(n){return caches.delete(n)}));
    })
  );
});
self.addEventListener('fetch',function(e){
  // Don't cache Google Maps API requests
  if(e.request.url.indexOf('googleapis.com')>=0 || e.request.url.indexOf('gstatic.com')>=0){
    e.respondWith(fetch(e.request));
    return;
  }
  e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request)}));
});