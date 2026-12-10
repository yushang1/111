const CACHE='kansai-pocket-v88-dec10-badminton';
const CORE=[
  './','index.html','app.css','map.css','travel-guide.css','app.js','journey.js','transit-guide.js',
  'trip-dashboard.mjs','expenses.mjs','suntory-guide.mjs','trip-panes.mjs','offline-kit.mjs','geo.mjs','free-map.mjs',
  'meal-hours.mjs','meal-picker.mjs','food-booking.mjs','attraction-visits.mjs','places.json','gojo-places.mjs',
  'celebrity-events.mjs','celebrity-events.json','shopping-quests.mjs','character-shopping.mjs','shopping-places.json','osaka-shops.mjs','badminton-shops.mjs',
  'maplibre-gl.css','manifest.webmanifest','icon.svg'
];
const NARA_CITY=['nara-maps/nara_city_preview.jpg','nara-maps/nara_city_zh.png'];
const OTHER=[
  'transit.js','icon-192.png','icon-512.png','maplibre-gl.js','nara-maps/nara_full_preview.jpg',
  ...['west','shuttle','factory','hankyu',
    'kyoto-transfer','kyoto-departures','kyoto-christmas','toji-night'].map(name=>'suntory-photos/'+name+'.jpg')
];
const absolute=path=>new URL(path,self.registration.scope).href;
const fresh=path=>new Request(absolute(path),{cache:'reload'});

self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(CORE.map(fresh));
  // A failed map or photo can be retried without blocking the text guides.
  await Promise.allSettled([...NARA_CITY,...OTHER].map(path=>cache.add(fresh(path))));
  await self.skipWaiting();
})()));

self.addEventListener('activate',event=>event.waitUntil((async()=>{
  const old=(await caches.keys()).filter(name=>name.startsWith('kansai-pocket-')&&name!==CACHE);
  // The full regional map is large and was only saved when a visitor opened it.
  const fullMap=absolute('nara-maps/nara_full_zh.png');
  const cache=await caches.open(CACHE);
  for(const name of old){
    const prior=await (await caches.open(name)).match(fullMap);
    if(prior&&!(await cache.match(fullMap)))await cache.put(fullMap,prior);
    await caches.delete(name);
  }
  await self.clients.claim();
})()));

async function inspectKit(repair){
  const cache=await caches.open(CACHE);
  const keys=async()=>new Set((await cache.keys()).map(request=>request.url));
  let saved=await keys();
  if(repair){
    const missing=[...CORE,...NARA_CITY].filter(path=>!saved.has(absolute(path)));
    await Promise.allSettled(missing.map(path=>cache.add(fresh(path))));
    saved=await keys();
  }
  return {
    textReady:CORE.every(path=>saved.has(absolute(path))),
    mapReady:NARA_CITY.every(path=>saved.has(absolute(path)))
  };
}

self.addEventListener('message',event=>{
  if(event.data?.type!=='trip-offline-kit'||!event.ports[0])return;
  const port=event.ports[0];
  event.waitUntil(inspectKit(event.data.repair===true).then(
    status=>port.postMessage(status),
    ()=>port.postMessage({error:true})
  ));
});

self.addEventListener('fetch',event=>{
  const request=event.request,url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==self.location.origin)return;
  event.respondWith(fetch(request,{cache:'no-cache'}).then(response=>{
    if(response.ok){
      const copy=response.clone();
      event.waitUntil(caches.open(CACHE).then(cache=>cache.put(request,copy)).catch(()=>{}));
    }
    return response;
  }).catch(async()=>{
    const cache=await caches.open(CACHE);
    const exact=await cache.match(request);
    if(exact)return exact;
    url.search='';
    if(url.href===absolute('./')||url.href===absolute('index.html')){
      return (await cache.match(absolute('index.html')))||Response.error();
    }
    return (await cache.match(url.href))||new Response('Offline',{status:503});
  }));
});
