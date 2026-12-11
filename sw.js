/* 브런치나인(brunch9.kr) 홈페이지 — 설치형 앱(PWA)용 최소 서비스워커.
   캐시하지 않고 모든 요청을 네트워크로 그대로 통과시킨다(항상 최신 메뉴·새소식).
   scope: "/" — 비공개 캘린더(/cal-9/)는 자체 sw.js(scope "/cal-9/")를 따로 쓴다. */
var SW_VERSION = 'brunchnine-pwa-20261211';
self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function (event) {
  /* respondWith 없음 → 브라우저 기본 네트워크 처리 (오프라인 캐시 없음) */
});
