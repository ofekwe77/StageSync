// Generated from the complete production build. Model caches are managed separately.
const CACHE = 'stagesync-app-7e15b59341b0190f';
const ASSETS = ["/StageSync/assets/index-Dg7Q9oKg.js","/StageSync/assets/index-Hq31krDS.css","/StageSync/assets/ort-wasm-simd-threaded-4byDm7i3.wasm","/StageSync/assets/ort-wasm-simd-threaded.asyncify-CxOG5pUO.wasm","/StageSync/assets/recognition.worker-TfK7wsq3.js","/StageSync/assets/zipformer.worker-lgChYe2q.js","/StageSync/audio-capture.worklet.js","/StageSync/audio-resampler.d.ts","/StageSync/audio-resampler.js","/StageSync/icon-192.png","/StageSync/icon-512.png","/StageSync/icon.svg","/StageSync/index.html","/StageSync/manifest.webmanifest","/StageSync/ort/ort-wasm-simd-threaded.asyncify.mjs","/StageSync/ort/ort-wasm-simd-threaded.asyncify.wasm","/StageSync/ort/ort-wasm-simd-threaded.jsep.mjs","/StageSync/ort/ort-wasm-simd-threaded.jsep.wasm","/StageSync/ort/ort-wasm-simd-threaded.mjs","/StageSync/ort/ort-wasm-simd-threaded.wasm","/StageSync/third-party-licenses/dependency-licenses.json","/StageSync/third-party-licenses/StageSync-MIT.txt","/StageSync/third-party-licenses/THIRD_PARTY_LICENSES.txt","/StageSync/offline-assets.json"];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    try { await cache.addAll(ASSETS); }
    catch (error) { await caches.delete(CACHE); throw error; }
    // Waiting updates never replace an active performance.
    if (!self.registration.active) await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  // Keep prior app caches for other open stage windows. Never touch user/model data.
  event.waitUntil(self.clients.claim());
});
self.addEventListener('message', event => {
  if (event.data?.type === 'ACTIVATE_UPDATE') self.skipWaiting();
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const match = await cache.match(url.pathname);
    if (match) return match;
    if (event.request.mode === 'navigate') return (await cache.match('/StageSync/index.html')) || fetch(event.request);
    return fetch(event.request);
  })());
});
