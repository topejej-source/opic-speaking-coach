/*
 * 서비스 워커: 앱에 필요한 파일들을 미리 저장(캐시)해둬서,
 * 인터넷이나 와이파이가 없어도 폰에서 앱이 그대로 열리게 해준다.
 * 학습 데이터(localStorage/IndexedDB)와는 별개이며, 여기서는 화면을 그리는 코드 파일만 다룬다.
 *
 * CACHE_NAME의 버전 숫자(v1, v2...)를 올리면 다음 접속 때 새 파일로 교체된다.
 */

const CACHE_NAME = "opic-coach-v4";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/style.css",
  "./js/utils.js",
  "./js/storage.js",
  "./js/seed-data.js",
  "./js/sentences.js",
  "./js/real-sentences-data.js",
  "./js/srs.js",
  "./js/quiz.js",
  "./js/tts.js",
  "./js/audio-db.js",
  "./js/recorder.js",
  "./js/pronunciation-notes.js",
  "./js/expansion-data.js",
  "./js/expansion-store.js",
  "./js/opic-data.js",
  "./js/opic-progress.js",
  "./js/opic-answers.js",
  "./js/mistake-log.js",
  "./js/activity-log.js",
  "./js/growth-stats.js",
  "./js/ui-library.js",
  "./js/ui-today.js",
  "./js/ui-review.js",
  "./js/ui-pronunciation.js",
  "./js/ui-expansion.js",
  "./js/ui-opic.js",
  "./js/ui-mistakes.js",
  "./js/ui-growth.js",
  "./js/app.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png"
];

self.addEventListener("install", (event) => {
  // fetch할 때 {cache: "reload"}를 써서 브라우저의 예전 HTTP 캐시를 건너뛰고
  // 항상 최신 파일을 새로 받아온다 (안 그러면 배포 직후에도 옛날 파일이 캐시될 수 있음).
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(
        CORE_ASSETS.map((url) =>
          fetch(url, { cache: "reload" })
            .then((response) => {
              if (response.ok) return cache.put(url, response);
            })
            .catch(() => {})
        )
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

// 캐시에 있으면 그걸 바로 보여주고(오프라인에서도 빠르게), 없으면 네트워크에서 받아와서 다음을 위해 저장해둔다.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((response) => {
          if (response && response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
