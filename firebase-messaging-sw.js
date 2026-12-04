// 🔔 يستقبل إشعارات FCM والصفحة مغلقة (2026-12-04) — Firebase يسجّله وحده
// بنطاقه الخاصّ (/firebase-cloud-messaging-push-scope)، فلا يمسّ عامل Flutter.
// الإشعار يعرضه Firebase من حقل notification، والضغط يفتح webpush.fcm_options.link
// (صفحة الأولياء نفسها — QMC_FCM_PKG.send_one).
//
// 🔴 القيم نفسها في lib/services/firebase_web_config.dart — يُعدَّلان معًا.
// الإصدار = supportedFirebaseJsSdkVersion في firebase_core_web.
const SAFWA_FIREBASE = {
  apiKey: 'AIzaSyCqkK20OJCiZUTKb3IEsVYBzsUDwLSHsAk',
  authDomain: 'safwa-app-4cb40.firebaseapp.com',
  projectId: 'safwa-app-4cb40',
  messagingSenderId: '902816265062',
  appId: '1:902816265062:web:13077143fe1f651f3a8ea7',
};

if (SAFWA_FIREBASE.apiKey) {
  importScripts('https://www.gstatic.com/firebasejs/13.3.0/firebase-app-compat.js');
  importScripts('https://www.gstatic.com/firebasejs/13.3.0/firebase-messaging-compat.js');
  firebase.initializeApp(SAFWA_FIREBASE);
  firebase.messaging();
}
