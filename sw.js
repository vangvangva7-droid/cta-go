// 설치 가능 조건을 채우기 위한 최소 서비스 워커. 캐시는 쓰지 않는다.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => { e.respondWith(fetch(e.request)); });
