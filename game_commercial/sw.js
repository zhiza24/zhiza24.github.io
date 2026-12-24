/* Оболочка кэшируется при установке. Картинки и прочие тяжелые файлы — по мере просмотра, stale-while-revalidate.
   Смена версии больше не скачивает заново всю папку img/. localStorage не затрагивается. */
'use strict';
const CACHE='alch-commercial-shell-2026-12-24-exact-wheel-plan-motivation-v3';
const RUNTIME='alch-commercial-runtime';
const ASSETS=["./proto-circle.html","./proto/circle.css","./proto/circle-guide-164.css","./proto/circle.js","./proto/circle-guide-164.js","./state-reflection.html","./state-reflection.css","./state-reflection.js","./wish-fulfillment.html","./wish-fulfillment.css","./wish-fulfillment.js","./after-sky.html","./after-sky.css","./after-sky.js","./mini-track.js","./mini-track.css","./wow.js","./self-thread.js","./arcana.js","./arch-copy-updates.js","./arch-data.js","./arch.js","./background-state-engine.js","./background-state.js","./background-state-16-data.js","./background-state-16-engine.js","./background-state-16.js","./background-state-practice.js","./betray.html","./betraywheel.js","./birth-preview.html","./book.css","./book.js","./bquote.js","./breath.html","./bridge.html","./choose.html","./cover_v1.html","./crystal.html","./cutscene.html","./diary-book.js","./diary.html","./desire-engine.html","./desire-engine.css","./desire-engine.js","./money-branches.html","./safety-lab.html","./research-ledger.js","./personal-synthesis.js","./values-main.html","./values-lab.html","./values-task.js","./benefit-main.html","./ego.html","./elder.html","./engine.js","./favicon.svg","./fin.html","./flow.js","./form.html","./g.css","./gender.js","./hero-sum.js","./hero.html","./hero.js","./herocard.html","./heromap.js","./hold.css","./hold.html","./hold.js","./index.html","./info.html","./inner-mirror-data.js","./inner-mirror.js","./three-mirrors.js","./inner-mechanism-data.js","./inner-mechanism.js","./lanterns.html","./learning-data.js","./learning-engine.js","./learning.css","./learning.html","./manifest.webmanifest","./map.html","./maps.js","./mirrors-data.js","./mirrors.css","./mirrors.js","./nature.js","./nav.css","./nav.js","./offline.html","./opening.js","./pattern-map-engine.js","./pattern-map-lab.css","./pattern-map-lab.html","./passport-data.js","./passport-ui.js","./passport.css","./passport.js","./path.html","./pocherk-data.js","./pocherk.css","./pocherk.js","./point-b-data.js","./practice-engine.js","./profile-layer.js","./personal-synthesis.js","./reactor.html","./reactor-core.js","./goal-path-engine.js","./capacity-engine.js","./workshop-engine.js","./res.html","./result-card.js","./part1.js","./route-gate.js","./route.js","./samost.css","./samost.html","./samost.js","./scene.html","./scroll.css","./scroll.js","./sim-engine.js","./slot.html","./sound.js","./stage.html","./stages.js","./state-engine.js","./state-model-data.js","./strategy.js","./sum.html","./sun-btn.css","./support.js","./swipe.html","./t/style.css","./tasks.css","./tasks-close.css","./tasks-close.js","./tasks-2027.html","./tasks-2027.css","./tasks-2027.js","./belief-lab.html","./belief-lab.css","./belief-lab.js","./values-lab.css","./tasks.html","./life-branches.html","./life-branches.js","./life-branches.css","./tasks.js","./tasks-benefit.js","./benefit-lab.html","./benefit-lab.css","./benefit-lab.js","./tests-data.js","./tests-ld.js","./tests.js","./texts.js","./texts_fr.js","./theme.js","./themes_v1_1.json","./tochka-book.js","./track28.css","./track28.js","./tracker-app.css","./tracker-analytics.js","./triangle.js","./upd.js","./values-atlas.js","./values.html","./wheel-test-data.js","./wheel-test.html","./wheel-test.js","./wheel-a.js","./wheel.html","./wheel8.html","./labs/razbor.html","./wish-track.html","./wish.css","./wish.html","./wish.js"];
const CORE=["./tasks-close.css","./tasks-close.js","./tasks-2027.html","./tasks-2027.css","./tasks-2027.js","./belief-lab.html","./belief-lab.css","./belief-lab.js","./values-lab.html","./values-lab.css","./values-task.js","./benefit-lab.html","./benefit-lab.css","./benefit-lab.js","./samost.html","./samost.css","./samost.js","./state-reflection.html","./state-reflection.css","./state-reflection.js","./after-sky.html","./after-sky.css","./after-sky.js", "./tasks.html","./life-branches.html","./tasks-benefit.js","./life-branches.js","./life-branches.css","./tasks.css","./safety-lab.html","./money-branches.html","./proto/circle-guide-164.css","./proto/circle-guide-164.js","./proto-circle.html","./proto/circle.css","./proto/circle.js","./index.html","./map.html","./form.html","./elder.html","./offline.html","./desire-engine.html","./desire-engine.css","./desire-engine.js","./manifest.webmanifest","./favicon.svg","./sun-btn.css","./t/style.css","./g.css","./theme.js","./sound.js","./flow.js","./opening.js","./route.js","./route-gate.js","./profile-layer.js","./upd.js","./engine.js","./gender.js","./maps.js","./nav.js","./nav.css","./passport.js","./passport-data.js","./texts.js","./texts_fr.js"];
async function fill(list,cache,step){
 for(let i=0;i<list.length;i+=step){
  await Promise.all(list.slice(i,i+step).map(async path=>{
   try{const url=new URL(path,self.registration.scope);if(await cache.match(url.href))return;const response=await fetch(url.href,{cache:'no-cache'});if(response.ok)await cache.put(url.href,response.clone())}catch(e){}
  }));
 }
}
self.addEventListener('message',event=>{
 const t=event.data&&event.data.type;
 if(t==='SKIP_WAITING')self.skipWaiting();
 /* Остальные файлы докачиваются позже, когда первый экран уже показан. */
 if(t==='WARM')event.waitUntil((async()=>{const c=await caches.open(CACHE);await fill(ASSETS.filter(p=>CORE.indexOf(p)<0),c,3);const mc=await caches.open(MEDIA);await fill(['./media/voice_ty.mp3','./media/elder.mp3','./media/elder_sides.mp3','./media/elder_strategy_f.mp3','./media/elder_strategy_m.mp3','./img/cutscene/pravo_poster.jpg'],await caches.open(RUNTIME),3);for(const p of ['media/elder.mp4']){try{const k=new URL(p,self.registration.scope);const key=k.origin+k.pathname;if(!(await mc.match(key))){const r=await fetch(key);if(r.ok&&!r.redirected)await mc.put(key,r)}}catch(e){}}})());
});
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  for(let i=0;i<CORE.length;i+=8){
   await Promise.all(CORE.slice(i,i+8).map(async path=>{
    try{const url=new URL(path,self.registration.scope);const response=await fetch(url.href,{cache:'reload'});if(response.ok)await cache.put(url.href,response.clone())}catch(e){}
   }));
  }
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(k=>k!==CACHE&&k!==RUNTIME&&(k.startsWith('alch-commercial-static-')||k.startsWith('alch-commercial-shell-'))).map(k=>caches.delete(k)));
  await self.clients.claim();
 })());
});
function isHeavy(url){return /\.(png|jpe?g|gif|webp|svg|avif|ico|mp3|ogg|wav|m4a)$/i.test(url.pathname)}
async function swr(req,cacheName,ignoreSearch){
 const cache=await caches.open(cacheName);
 const cached=await cache.match(req,ignoreSearch?{ignoreSearch:true}:undefined);
 const fetching=fetch(req).then(async res=>{if(res&&res.ok)await cache.put(req,res.clone());return res}).catch(()=>null);
 if(cached){fetching.catch(()=>{});return cached}
 const net=await fetching;
 return net||Response.error();
}
/* 27.11: Safari не принимает от SW ответ с перенаправлением — пересобираем его в чистый ответ */
async function clean(r){if(!r||!r.redirected)return r;const b=await r.blob();return new Response(b,{status:r.status,statusText:r.statusText,headers:r.headers})}
/* 27.11: видео заставок хранятся в игре после первого просмотра (кэш media, с поддержкой перемотки) */
const MEDIA='alch-commercial-media';const mediaBusy={};
async function mediaResp(req,u){
 const key=u.origin+u.pathname;const c=await caches.open(MEDIA);const hit=await c.match(key);
 if(!hit&&!req.headers.get('range')){try{const r=await fetch(key);if(r.ok&&!r.redirected){await c.put(key,r.clone());return r}}catch(e){}return fetch(req)}
 if(!hit){if(!mediaBusy[key]){mediaBusy[key]=new Promise(r=>setTimeout(r,25000)).then(()=>fetch(key)).then(r=>{if(r.ok&&!r.redirected)return c.put(key,r)}).catch(()=>{}).finally(()=>{delete mediaBusy[key]})}return fetch(req)}
 const blob=await hit.blob();const rg=req.headers.get('range');
 if(!rg)return new Response(blob,{status:200,headers:{'Content-Type':'video/mp4','Content-Length':String(blob.size),'Accept-Ranges':'bytes'}});
 const m=/bytes=(\d*)-(\d*)/.exec(rg)||[];let a=m[1]?parseInt(m[1]):0;let b=m[2]?parseInt(m[2]):blob.size-1;if(!m[1]&&m[2]){a=blob.size-parseInt(m[2]);b=blob.size-1}b=Math.min(b,blob.size-1);
 return new Response(blob.slice(a,b+1),{status:206,headers:{'Content-Type':'video/mp4','Content-Length':String(b-a+1),'Content-Range':'bytes '+a+'-'+b+'/'+blob.size,'Accept-Ranges':'bytes'}});
}
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method==='GET'){const mu=new URL(req.url);if(mu.origin===self.location.origin&&/\/media\/[^/]+\.mp4$/i.test(mu.pathname)){event.respondWith(mediaResp(req,mu));return}}
 if(req.method!=='GET'||req.headers.has('range'))return;
 const url=new URL(req.url);
 if(url.origin!==self.location.origin||/\.(mp4|webm)$/i.test(url.pathname))return;
 if(req.mode==='navigate'){
  event.respondWith((async()=>{
   const cache=await caches.open(CACHE);
   const cached=await cache.match(req,{ignoreSearch:true});
   const netP=fetch(req.url,{cache:'no-cache',credentials:'same-origin'}).then(async n=>{const net=await clean(n);if(net&&net.ok)await cache.put(req,net.clone());return net}).catch(()=>null);
   /* 27.11: сначала свежая страница из сети (до 3 с), сохраненная только без интернета */
   const net=await Promise.race([netP,new Promise(r=>setTimeout(()=>r('slow'),3000))]);
   if(net&&net!=='slow'&&net.ok)return net;
   if(cached){if(net==='slow')netP.catch(()=>{});return clean(cached)}
   const net2=net==='slow'?await netP:net;
   if(net2&&net2.ok)return net2;
   return (await cache.match(new URL('./offline.html',self.registration.scope).href))||net2||fetch(req);
  })());
  return;
 }
 if(isHeavy(url)){event.respondWith(swr(req,RUNTIME,true));return}
 if(/\.(js|css)$/i.test(url.pathname)&&!/sw\.js$/.test(url.pathname)){event.respondWith((async()=>{const shell=await caches.open(CACHE);const netP=fetch(req.url,{cache:'no-cache',credentials:'same-origin'}).then(async r=>{if(r&&r.ok)await shell.put(req,r.clone());return r}).catch(()=>null);const net=await Promise.race([netP,new Promise(r=>setTimeout(()=>r('slow'),3000))]);if(net&&net!=='slow'&&net.ok)return net;const hit=await shell.match(req,{ignoreSearch:true});if(hit)return hit;const n2=await netP;return n2||fetch(req)})());return}
 event.respondWith((async()=>{
  const shell=await caches.open(CACHE);
  const hit=await shell.match(req,{ignoreSearch:true});
  const netP=fetch(req).then(async res=>{
   if(res&&res.ok){const dest=hit?shell:await caches.open(RUNTIME);await dest.put(req,res.clone())}
   return res;
  }).catch(()=>null);
  if(hit){netP.catch(()=>{});return hit}
  const runtime=await caches.open(RUNTIME);
  const rhit=await runtime.match(req,{ignoreSearch:true});
  if(rhit){netP.catch(()=>{});return rhit}
  const net=await netP;
  return net||Response.error();
 })());
});
