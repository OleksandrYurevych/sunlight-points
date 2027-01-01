/* Public static cache only. Account state, Supabase/API traffic and media are never cached here. */
const CACHE='sunpoints-center-v60-bounded-market';
const PREFIX='sunpoints-center-';
const BASE=new URL('./',self.location.href);
const SHELL=new URL('index.html',BASE).href;
const MAX_ENTRIES=120, MAX_FILE_BYTES=1048576;
const HOUR=3600000;
const BOOT=['./index.html','./sunpoint-ui-i18n.js?v=25e8ba3','./global-language.js?v=2-landing-route-optin','./sl-mobile-ui-v1.css','./app.js?v=20270102-bounded-market-route-language','./manifest.json?v=6'];
const withinProject=u=>u.origin===BASE.origin&&u.pathname.startsWith(BASE.pathname);
const safeQuery=u=>!u.search||([...u.searchParams.keys()].length===1&&u.searchParams.has('v')&&/^[a-zA-Z0-9._-]{1,100}$/.test(u.searchParams.get('v')));
function staticAsset(u){
 const path=u.pathname.slice(BASE.pathname.length);
 return safeQuery(u)&&(/\.(?:js|css|png|webp|jpg|jpeg|gif|svg|ico|woff2?)$/i.test(path)||path==='manifest.json'||/^academy-locales\/[a-z-]+\.json$/i.test(path));
}
function canStore(r){
 if(!r.ok||r.redirected||r.type==='opaque'||/no-store|private/i.test(r.headers.get('cache-control')||''))return false;
 const len=r.headers.get('content-length');
 // Require known bounded size rather than keeping unlimited media or downloads.
 return len!==null&&Number.isFinite(Number(len))&&Number(len)>=0&&Number(len)<=MAX_FILE_BYTES;
}
function isFresh(r,url){
 if(!r)return false;
 const date=Date.parse(r.headers.get('date')||''),age=Number(r.headers.get('age')||0)*1000;
 const ttl=/\.(?:png|webp|jpg|jpeg|gif|svg|ico|woff2?)$/i.test(url.pathname)?24*HOUR:HOUR;
 return Number.isFinite(date)&&Math.max(Date.now()-date,age)<ttl;
}
async function cacheResponse(cache,req,res){
 if(!canStore(res))return;
 try{
  const target=new URL(typeof req==='string'?req:req.url);
  // Only one version per public pathname. Never touch other projects' caches.
  await Promise.all((await cache.keys()).filter(k=>{const u=new URL(k.url);return u.pathname===target.pathname&&u.href!==target.href;}).map(k=>cache.delete(k)));
  await cache.put(req,res.clone());
  const keys=await cache.keys();
  const excess=keys.length-MAX_ENTRIES;
  if(excess>0)await Promise.all(keys.filter(k=>k.url!==SHELL).slice(0,excess).map(k=>cache.delete(k)));
 }catch{} // Quota failures must never break online navigation.
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 // Preload just the small boot shell. Remaining public assets are cached when actually used.
 try{const cache=await caches.open(CACHE);
  for(const path of BOOT){try{const url=new URL(path,BASE).href,res=await fetch(url,{cache:'no-cache'});await cacheResponse(cache,url,res);}catch{}}
 }catch{}
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
async function shell(req){
 let cache=null;try{cache=await caches.open(CACHE);}catch{}
 try{const res=await fetch(req,{cache:'no-cache'});if(cache)await cacheResponse(cache,SHELL,res);return res;}
 catch{if(cache){const cached=await cache.match(SHELL);if(cached)return cached;}return Response.error();}
}
async function asset(req,url){
 let cache=null,cached=null;try{cache=await caches.open(CACHE);cached=await cache.match(req);}catch{}
 const forced=['reload','no-cache','no-store'].includes(req.cache);
 if(!forced&&isFresh(cached,url))return cached;
 try{const res=await fetch(req);if(cache&&req.cache!=='no-store')await cacheResponse(cache,req,res);return res;}
 catch{return cached||Response.error();}
}
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||!withinProject(u)||r.headers.has('authorization')||r.headers.has('range')||r.cache==='no-store')return;
 if(r.mode==='navigate'&&(u.pathname===BASE.pathname||u.pathname===new URL(SHELL).pathname)&&!u.search){e.respondWith(shell(r));return;}
 if(staticAsset(u))e.respondWith(asset(r,u));
});
