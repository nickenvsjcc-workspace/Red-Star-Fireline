/* 舊網址 /Red-Star-Fireline/ 已停用：以前安裝到桌面的舊版會載入這個 service worker，
   它把自己移除，並把開著的頁面重新整理，讓舊版跳到新網址。不刪任何快取（同一個網域上的其他版本還在用） */
self.addEventListener('install',function(){self.skipWaiting();});
self.addEventListener('activate',function(e){
  e.waitUntil(self.registration.unregister().then(function(){return self.clients.matchAll({type:'window'});}).then(function(cs){cs.forEach(function(c){try{c.navigate(c.url);}catch(x){}});}));
});
