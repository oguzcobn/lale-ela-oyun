const CACHE='lale-ela-v12';
const FILES=['./','index.html','manifest.webmanifest','css/adventure.css',
 'js/family-config.js','js/tam-ekran.js','js/adventure-progress.js','js/adventure-audio.js','js/adventure.js','js/adventure-lale.js','js/adventure-ela.js','js/char3d.js','js/kart.js','js/gfx.js','js/vendor/objects/Sky.js','js/vendor/geometries/RoundedBoxGeometry.js','js/vendor/postprocessing/EffectComposer.js','js/vendor/postprocessing/RenderPass.js','js/vendor/postprocessing/UnrealBloomPass.js','js/vendor/postprocessing/OutputPass.js','js/vendor/postprocessing/ShaderPass.js','js/vendor/postprocessing/MaskPass.js','js/vendor/postprocessing/Pass.js','js/vendor/shaders/CopyShader.js','js/vendor/shaders/LuminosityHighPassShader.js','js/vendor/shaders/OutputShader.js','3d-macera/','3d-macera/index.html','3d-macera/main.js','3d-macera/style.css','css/kart.css','css/library.css',
 'js/vendor/three.module.min.js','js/vendor/loaders/GLTFLoader.js','js/vendor/utils/BufferGeometryUtils.js',
 'img/lale-ela.jpg','img/lale.jpg','img/ela.jpg','img/apple-touch-icon.png','img/icon-192.png','img/icon-512.png',
 'assets/family/anne.webp','assets/family/baba.webp','assets/family/anne-baba.webp','assets/family/lale.webp','assets/family/ela.webp','assets/family/lale-ela.webp',
 'assets/characters/lale.png','assets/characters/ela.png','assets/characters/lale-side.png','assets/characters/ela-side.png','assets/characters/lale.glb','assets/characters/ela.glb','assets/characters/baba.glb','assets/characters/anne.glb','assets/characters/anne.png','assets/characters/anne-side.png','assets/characters/baba.png','assets/characters/baba-side.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim()});
// önce internetten en yeni sürüm, internet yoksa kayıtlı kopya
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
