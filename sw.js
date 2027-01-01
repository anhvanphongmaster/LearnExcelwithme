const CACHE="learnexcel-assets-v20270101-demos-fix";
const ASSETS=[
  "./simple-nav.css","./avp-core.css",
  "./avp-learning-path.js","./avp-learning-path.css",
  "./chapter-lesson-supplement-ch1-4.js","./assets/excel-ui-diagram.svg","./assets/demos/demo-map.js",
  "./simple-nav.js","./theme-unified-v32.js","./avp-logo.svg","./avp-core.js","./global-search.js",
  "./analytics-tracker.js","./daily-header-badge-v1.js",
  "./avp-user-notifications.js","./avp-user-notifications.css",
  "./global-search.js","./global-search.css",
  "./search-index-10.json","./search-deep-index.json",
  "./search-content-01.json","./search-content-02.json","./search-content-03.json",
  "./search-resources.json","./search-files.json",
  "./excel-formula-library-data.js","./excel-knowledge-library-data.js",
  "./excel-shortcut-library-data.js","./excel-data-format-library-data.js",
  "./excel-reference-library-data.js","./excel-workbook-library-data.js",
  "./practice-lessons.js","./chapter-lesson-procedures-v2.js",
  "./chapter-lesson-procedures-ch5-12.js"
];

self.addEventListener("install",event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    await Promise.allSettled(ASSETS.map(url=>cache.add(new Request(url,{cache:"reload"}))));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate",event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});

async function networkFirst(req){
  const cache=await caches.open(CACHE);
  try{
    const res=await fetch(req,{cache:"no-store"});
    if(res&&res.ok){
      cache.put(req,res.clone()).catch(()=>{});
      return res;
    }
    const cached=await cache.match(req);
    if(cached) return cached;
    return res;
  }catch(_){
    const cached=await cache.match(req);
    if(cached) return cached;
    if(req.mode==="navigate") return Response.error();
    return Response.error();
  }
}

async function cacheFirst(req){
  const cache=await caches.open(CACHE);
  const cached=await cache.match(req);
  if(cached) return cached;
  try{
    const res=await fetch(req);
    if(res&&res.ok) cache.put(req,res.clone()).catch(()=>{});
    return res;
  }catch(_){return Response.error();}
}

async function injectGlobalHeader(req,res){
  if(!res||!res.ok)return res;
  try{
    const url=new URL(req.url);
    const page=(url.pathname.split("/").pop()||"index.html").toLowerCase();
    if(page==="admin.html"||page==="index.html"||page==="excel-race.html"||page==="auth.html")return res;
    const type=res.headers.get("content-type")||"";
    if(!type.includes("text/html"))return res;
    let html=await res.text();
    // Normalize every legacy fixed-width viewport before the browser lays out the page.
    html=html.replace(/<meta\s+name=["']viewport["']\s+content=["'][^"']*width=1200[^"']*["']\s*\/?\s*>/i,
      '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">');
    const headers=new Headers(res.headers);
    headers.delete("content-length");headers.delete("content-encoding");headers.delete("transfer-encoding");
    if(html.includes("simple-nav.js"))return new Response(html,{status:res.status,statusText:res.statusText,headers:headers});
    const tag='<script defer src="./simple-nav.js?v=20261031-global-preferences-v2" data-avp-global-header-loader></script>';
    const updated=html.includes("</body>")?html.replace("</body>",tag+"</body>"):html+tag;
    return new Response(updated,{status:res.status,statusText:res.statusText,headers:headers});
  }catch(_){return res;}
}

async function simpleNavWithDailyBadge(req){
  const base=await networkFirst(req);
  if(!base||!base.ok) return base;
  try{
    const text=await base.text();
    const inject="\n;fetch('./daily-header-badge-v1.js?v=20260914-badge1',{cache:'no-store'}).then(function(r){return r.text()}).then(function(code){try{(0,eval)(code)}catch(e){console.warn('[AVP daily badge]',e)}}).catch(function(){});\n";
    return new Response(text+inject,{status:base.status,statusText:base.statusText,headers:base.headers});
  }catch(_){return base;}
}

self.addEventListener("fetch",event=>{
  const req=event.request;
  if(req.method!=="GET") return;
  const url=new URL(req.url);
  if(url.origin!==self.location.origin) return;
  if(req.headers.has("range")||/\.(?:mp4|webm|zip|xlsx)$/i.test(url.pathname)) return;
  if(url.pathname.endsWith("/simple-nav.js")){
    event.respondWith(simpleNavWithDailyBadge(req));
    return;
  }
  const isHTML=req.mode==="navigate"||url.pathname.endsWith(".html")||url.pathname.endsWith("/");
  const isCode=/\.(?:js|css|json|webmanifest)$/i.test(url.pathname);
  if(isHTML){event.respondWith(networkFirst(req).then(res=>injectGlobalHeader(req,res)));return;}
  if(isCode){event.respondWith(networkFirst(req));return;}
  event.respondWith(cacheFirst(req));
});

const PUSH_DIAGNOSTICS_DB = "avp-push-diagnostics";
function savePushDiagnostic(entry) {
  return new Promise((resolve) => {
    if (!("indexedDB" in self)) { resolve(false); return; }
    let request;
    try { request = indexedDB.open(PUSH_DIAGNOSTICS_DB, 1); }
    catch (_) { resolve(false); return; }
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains("events")) db.createObjectStore("events", { keyPath: "id", autoIncrement: true });
    };
    request.onerror = () => resolve(false);
    request.onsuccess = () => {
      const db = request.result;
      try {
        const tx = db.transaction("events", "readwrite");
        tx.objectStore("events").add({ ...entry, receivedAt: new Date().toISOString() });
        tx.oncomplete = () => { db.close(); resolve(true); };
        tx.onerror = () => { db.close(); resolve(false); };
        tx.onabort = () => { db.close(); resolve(false); };
      } catch (_) { db.close(); resolve(false); }
    };
  });
}

async function notifyPushClients(detail) {
  try {
    const list = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of list) client.postMessage({ type: "AVP_PUSH_DIAGNOSTIC", detail });
  } catch (_) {}
}

self.addEventListener("push", event => {
  event.waitUntil((async () => {
    let data = {};
    try {
      data = event.data ? event.data.json() : {};
    } catch (_) {
      data = { title: "Anh Văn Phòng", body: event.data ? event.data.text() : "" };
    }
    const title = data.title || "LearnExcelwithme";
    const options = {
      body: data.body || "Bạn có thông báo mới từ LearnExcelwithme.",
      icon: data.icon || "icon-192.png",
      badge: data.badge || "icon-192.png",
      tag: data.tag || "avp-notification",
      renotify: true,
      data: { url: data.url || "index.html" },
      vibrate: [120, 70, 120]
    };
    try {
      await self.registration.showNotification(title, options);
      const detail = { result: "shown", title, tag: options.tag, receivedAt: new Date().toISOString() };
      await savePushDiagnostic(detail);
      await notifyPushClients(detail);
      if ("setAppBadge" in self.navigator) {
        try { await self.navigator.setAppBadge(); } catch (_) {}
      }
    } catch (error) {
      const detail = {
        result: "show_failed",
        title,
        tag: options.tag,
        error: String(error && error.message ? error.message : error).slice(0, 500),
        receivedAt: new Date().toISOString()
      };
      await savePushDiagnostic(detail);
      await notifyPushClients(detail);
    }
  })());
});
self.addEventListener("notificationclick",event=>{
  event.notification.close();
  if("clearAppBadge" in self.navigator)self.navigator.clearAppBadge().catch(()=>{});
  const target=new URL(event.notification?.data?.url||"admin.html",self.registration.scope).href;
  event.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(list=>{
    for(const client of list){if("focus" in client){try{client.navigate(target);}catch{}return client.focus();}}
    if(clients.openWindow)return clients.openWindow(target);
  }));
});
