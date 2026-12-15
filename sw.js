// 오프라인 실행: 저장된 화면을 먼저 보여 주고, 인터넷이 되면 새 버전을 받아 다음 실행 때 적용한다
var C='duel-lp-site',F=['./','manifest.json','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
  var r=e.request,k=r;
  if(r.method!=='GET'||r.url.indexOf(self.registration.scope)!==0)return;
  if(r.mode==='navigate')k='./';
  e.respondWith(caches.open(C).then(function(c){return c.match(k).then(function(hit){
    var net=fetch(k==='./'?new Request('./',{cache:'no-cache'}):r).then(function(x){if(x.ok)c.put(k,x.clone());return x});
    if(hit){e.waitUntil(net.then(function(){},function(){}));return hit}
    return net;
  })}));
});
