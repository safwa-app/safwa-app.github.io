// 🔔 عامل إشعارات FCM للويب (2026-12-04). الصفحة (مكتبة Firebase) تسجّله بنطاقه
// الخاصّ (/firebase-cloud-messaging-push-scope) وتشترك به بمفتاح VAPID، فلا
// يمسّ عامل Flutter. **العرض هنا لا في مكتبة Firebase:** تلك لا تعرض الإشعار
// إن كانت الصفحة ظاهرة، والآيفون يُوقف الإشعارات عن موقعٍ يصله إشعارٌ لا يُعرض
// (12-04: وصل أندرويد ولم يصل الآيفون). فكلّ إشعارٍ يُعرض هنا دائمًا.
//
// شكل ما يرسله FCM (QMC_FCM_PKG.send_one):
//   { notification: {title, body, icon}, data: {url}, fcmOptions: {link}, ... }
// fcmOptions.link = صفحة الأولياء نفسها؛ data.url = رابط الجسر (احتياط).

const SAFWA_ICON = 'icons/Icon-192.png';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (event) => {
  let p = {};
  try {
    p = event.data ? event.data.json() : {};
  } catch (_) {
    p = { notification: { body: event.data ? event.data.text() : '' } };
  }
  const n = p.notification || {};
  const link =
    (p.fcmOptions && p.fcmOptions.link) ||
    (p.data && p.data.url) ||
    self.registration.scope.replace(/firebase-cloud-messaging-push-scope\/?$/, '');
  event.waitUntil(
    self.registration.showNotification(n.title || 'الصفوة', {
      body: n.body || '',
      icon: n.icon || new URL(SAFWA_ICON, self.location).href,
      badge: new URL(SAFWA_ICON, self.location).href,
      dir: 'rtl',
      lang: 'ar',
      tag: p.fcmMessageId || undefined,
      data: { link },
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const link = (event.notification.data && event.notification.data.link) || '/';
  event.waitUntil(
    (async () => {
      const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      const origin = new URL(link, self.location).origin;
      for (const c of all) {
        if (new URL(c.url).origin === origin && 'focus' in c) {
          await c.focus();
          if ('navigate' in c) {
            try { await c.navigate(link); } catch (_) {}
          }
          return;
        }
      }
      await self.clients.openWindow(link);
    })()
  );
});
