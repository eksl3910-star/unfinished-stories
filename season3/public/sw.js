/* 《걔가 내 남친이지 왜 네 남친이야》 서비스워커: 푸시를 받아 알림을 띄우고, 누르면 앱을 연다.
   iOS 는 푸시를 받고 알림을 안 띄우면 구독을 끊으므로 모르는 이벤트도 반드시 무언가 띄운다. */
importScripts('events.js');
const HOME = self.registration.scope; // https://example.com/calendar/

// example.com 의 다른 사이트 창은 빼고 이 게임 창만
const myWindows = async () => (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).filter((w) => w.url.startsWith(HOME));

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

// 등장인물 이름을 바꾼 사람의 알림 문구(s3-app.js saveNamed 가 적어 둔다). 없으면 원래 문구
const named = async (k) => { try { const r = await (await caches.open('s3-names')).match(new URL('names.json', HOME)); const v = r && (await r.json())[k]; return v && v.title && v.body ? v : null; } catch (_) { return null; } };

self.addEventListener('push', (e) => {
  let data = {};
  try { data = e.data ? e.data.json() : {}; } catch (_) { /* 빈 본문 */ }
  e.waitUntil((async () => {
    const ev = (await named(data.e)) || self.S3_EVENTS[data.e] || self.S3_FALLBACK;
    await self.registration.showNotification(ev.title, {
      body: ev.body,
      tag: data.e || 'calc',
      icon: HOME + 'icons/cal-192.png',
      badge: HOME + 'icons/badge-cal-96.png',
      data: { e: data.e || '' },
    });
    // 열려 있는 앱에도 알려 준다(받은 이벤트 기록용)
    const wins = await myWindows();
    for (const w of wins) w.postMessage({ type: 'push', e: data.e || '' });
  })());
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const ev = (e.notification.data && e.notification.data.e) || '';
  e.waitUntil((async () => {
    const wins = await myWindows();
    for (const w of wins) {
      w.postMessage({ type: 'notif', e: ev });
      if ('focus' in w) return w.focus();
    }
    return self.clients.openWindow(HOME + '?from=' + encodeURIComponent(ev));
  })());
});
