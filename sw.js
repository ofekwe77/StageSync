// Generated from the complete production build. Model caches are managed separately.
const CACHE = 'stagesync-app-2c0efc4252369d3c';
const ASSETS = ["/StageSync/assets/ibm-plex-mono-latin-400-normal-B6RhGwqP.woff2","/StageSync/assets/ibm-plex-mono-latin-400-normal-VQZwGNOI.woff","/StageSync/assets/ibm-plex-mono-latin-500-normal-DCk7SIos.woff2","/StageSync/assets/ibm-plex-mono-latin-500-normal-DRBRHyJt.woff","/StageSync/assets/ibm-plex-sans-cyrillic-400-normal-BTotfTJu.woff","/StageSync/assets/ibm-plex-sans-cyrillic-400-normal-DZqxrq2p.woff2","/StageSync/assets/ibm-plex-sans-cyrillic-500-normal-ByOcLdNv.woff","/StageSync/assets/ibm-plex-sans-cyrillic-500-normal-CocWQlwt.woff2","/StageSync/assets/ibm-plex-sans-cyrillic-600-normal-71GNu3SW.woff2","/StageSync/assets/ibm-plex-sans-cyrillic-600-normal-BGq0mW3O.woff","/StageSync/assets/ibm-plex-sans-cyrillic-700-normal-D_uavGvn.woff2","/StageSync/assets/ibm-plex-sans-cyrillic-700-normal-RFb1v-CK.woff","/StageSync/assets/ibm-plex-sans-hebrew-hebrew-400-normal-CPsCACZF.woff","/StageSync/assets/ibm-plex-sans-hebrew-hebrew-400-normal-DtcEHBoE.woff2","/StageSync/assets/ibm-plex-sans-hebrew-hebrew-500-normal-BiCWpF8d.woff2","/StageSync/assets/ibm-plex-sans-hebrew-hebrew-500-normal-Ddg_2VaK.woff","/StageSync/assets/ibm-plex-sans-hebrew-hebrew-600-normal-CQU8iefp.woff","/StageSync/assets/ibm-plex-sans-hebrew-hebrew-600-normal-C_LU4WLU.woff2","/StageSync/assets/ibm-plex-sans-hebrew-hebrew-700-normal-BkQFwguy.woff2","/StageSync/assets/ibm-plex-sans-hebrew-hebrew-700-normal-tCAIrHh3.woff","/StageSync/assets/ibm-plex-sans-latin-400-normal-CDDApCn2.woff2","/StageSync/assets/ibm-plex-sans-latin-400-normal-CYLoc0-x.woff","/StageSync/assets/ibm-plex-sans-latin-500-normal-6ng42L7E.woff2","/StageSync/assets/ibm-plex-sans-latin-500-normal-BgVn5rGT.woff","/StageSync/assets/ibm-plex-sans-latin-600-normal-Cu4Hd6ag.woff","/StageSync/assets/ibm-plex-sans-latin-600-normal-CuJfVYMP.woff2","/StageSync/assets/ibm-plex-sans-latin-700-normal-Bth3BMcD.woff","/StageSync/assets/ibm-plex-sans-latin-700-normal-Bxkt5Cjx.woff2","/StageSync/assets/index-C996aHHm.js","/StageSync/assets/index-Cuzy6mQk.css","/StageSync/assets/ort-wasm-simd-threaded-4byDm7i3.wasm","/StageSync/assets/ort-wasm-simd-threaded.asyncify-CxOG5pUO.wasm","/StageSync/assets/recognition.worker-TfK7wsq3.js","/StageSync/assets/zipformer.worker-lgChYe2q.js","/StageSync/audio-capture.worklet.js","/StageSync/audio-resampler.d.ts","/StageSync/audio-resampler.js","/StageSync/icon-192.png","/StageSync/icon-512.png","/StageSync/icon.svg","/StageSync/index.html","/StageSync/manifest.webmanifest","/StageSync/ort/ort-wasm-simd-threaded.asyncify.mjs","/StageSync/ort/ort-wasm-simd-threaded.asyncify.wasm","/StageSync/ort/ort-wasm-simd-threaded.jsep.mjs","/StageSync/ort/ort-wasm-simd-threaded.jsep.wasm","/StageSync/ort/ort-wasm-simd-threaded.mjs","/StageSync/ort/ort-wasm-simd-threaded.wasm","/StageSync/third-party-licenses/dependency-licenses.json","/StageSync/third-party-licenses/StageSync-MIT.txt","/StageSync/third-party-licenses/THIRD_PARTY_LICENSES.txt","/StageSync/offline-assets.json"];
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
