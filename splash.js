// شاشة الانتظار حتى يرسم Flutter أوّل إطار (العرض نفسه في index.html، يظهر حتى بلا JavaScript).
// ملفٌّ منفصل لا سكربتٌ داخل الصفحة: سياسة أمان المحتوى في نسخة الويب تمنع السكربت المضمّن.
(function () {
  var box = document.getElementById('splash');
  if (!box) return;
  var msg = document.getElementById('splash-msg');
  var retry = document.getElementById('splash-retry');
  var t1 = setTimeout(function () {
    msg.textContent = 'التحميل الأوّل يأخذ وقتًا… والمرّات التالية أسرع بإذن الله';
  }, 7000);
  var t2 = setTimeout(function () {
    msg.textContent = 'الاتصال بطيءٌ على ما يبدو، ما زلنا نحمّل…';
    retry.hidden = false;
  }, 35000);
  retry.addEventListener('click', function () { location.reload(); });
  window.addEventListener('flutter-first-frame', function () {
    clearTimeout(t1);
    clearTimeout(t2);
    box.classList.add('gone');
    setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 500);
  }, { once: true });
})();
