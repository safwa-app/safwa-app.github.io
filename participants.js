/* 🤝 «يعمل بالصفوة» — قسمٌ واحد لصفحتَي التنزيل (download.html) والتعريف (about.html).
   الصفحة تضع:  <section data-safwa-orgs> … <div data-orgs-grid></div> … </section>  (مخفيًّا)
   وهذا الملف يملؤه من GET public/orgs (QMC_PUBLIC_PKG.orgs_json، مخزّنة ساعة)، ويُظهره.
   الشعار: شعار المركز إن رُفع له، وإلّا شعار مؤسسته، وإلّا أيقونة. فشل الجلب ⇒ يبقى القسم مخفيًّا.
   المصدر: d:\qmcapp\download_page\participants.js ⇒ يُنسخ إلى مستودع SafwaParents بجانب الصفحتين. */
(function () {
  'use strict';
  var API = 'https://g0a3378e3bd0d3a-dbcpc2023.adb.me-abudhabi-1.oraclecloudapps.com/ords/cpcws/qmc/';
  var box = document.querySelector('[data-safwa-orgs]');
  if (!box) return;
  var grid = box.querySelector('[data-orgs-grid]');
  var sum = box.querySelector('[data-orgs-sum]');

  var css = document.createElement('style');
  css.textContent = [
    '.og-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,270px),1fr));gap:12px;align-items:start}',
    '.og{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:14px 16px;min-width:0}',
    '.og-head{display:flex;align-items:center;gap:12px}',
    '.og-logo{width:56px;height:56px;border-radius:14px;flex:none;background:#fff;border:1px solid var(--line);object-fit:contain;padding:3px;display:grid;place-items:center}',
    '.og-logo.ph{background:var(--gold-soft);border-color:transparent;padding:0}',
    '.og-logo.ph svg{width:26px;height:26px;fill:var(--gold)}',
    '.og-head b{font-family:var(--f-display);font-size:17px;font-weight:700;line-height:1.45;min-width:0;overflow-wrap:anywhere}',
    '.og ul{list-style:none;margin:12px 0 0;padding:10px 0 0;border-top:1px dashed var(--line);display:grid;gap:8px}',
    '.og li{display:flex;align-items:center;gap:10px;font-size:14.5px;line-height:1.5;min-width:0}',
    '.og li span{min-width:0;overflow-wrap:anywhere}',
    '.og li .og-logo{width:34px;height:34px;border-radius:9px;padding:2px}',
    '.og li .og-logo.ph svg{width:18px;height:18px}',
    '.og li .og-logo.inh{opacity:.55}'
  ].join('\n');
  document.head.appendChild(css);

  var ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 3 7v2h18V7l-9-5zM5 11v7H3v3h18v-3h-2v-7h-3v7h-2v-7h-4v7H8v-7H5z"/></svg>';

  function logoUrl(id, ver) { return API + 'org/logo/' + id + '?v=' + ver; }

  function placeholder(small) {
    var d = document.createElement('i');
    d.className = 'og-logo ph';
    d.setAttribute('aria-hidden', 'true');
    d.innerHTML = ICON;
    return d;
  }

  // الشعار، والأيقونة مكانه إن لم يكن أو فشل تحميله (حُذف بعد التخزين مثلًا)
  function logo(id, ver, inherited) {
    if (!ver) return placeholder();
    var im = document.createElement('img');
    im.className = 'og-logo' + (inherited ? ' inh' : '');
    im.alt = '';
    im.loading = 'lazy';
    im.decoding = 'async';
    im.src = logoUrl(id, ver);
    im.addEventListener('error', function () { im.replaceWith(placeholder()); });
    return im;
  }

  function arCount(n, one, two, few, many) {
    if (n === 1) return one;
    if (n === 2) return two;
    if (n >= 3 && n <= 10) return n + ' ' + few;
    return n + ' ' + many;
  }

  function render(orgs) {
    var nCenters = 0;
    orgs.forEach(function (o) {
      var card = document.createElement('article');
      card.className = 'og';
      var head = document.createElement('div');
      head.className = 'og-head';
      head.appendChild(logo(o.id, o.logo_ver));
      var b = document.createElement('b');
      b.textContent = o.name;
      head.appendChild(b);
      card.appendChild(head);

      var cs = Array.isArray(o.centers) ? o.centers : [];
      nCenters += cs.length || 1;
      if (cs.length) {
        var ul = document.createElement('ul');
        ul.setAttribute('aria-label', 'مراكز ' + o.name);
        cs.forEach(function (c) {
          var li = document.createElement('li');
          // المركز بلا شعارٍ له يأخذ شعار مؤسسته (باهتًا قليلًا: ليس شعاره هو)
          li.appendChild(c.logo_ver ? logo(c.id, c.logo_ver) : logo(o.id, o.logo_ver, true));
          var s = document.createElement('span');
          s.textContent = c.name;
          li.appendChild(s);
          ul.appendChild(li);
        });
        card.appendChild(ul);
      }
      grid.appendChild(card);
    });
    if (sum) {
      sum.textContent = arCount(orgs.length, 'مؤسسةٌ واحدة', 'مؤسستان', 'مؤسسات', 'مؤسسة') + ' · '
                      + arCount(nCenters, 'مركزٌ واحد', 'مركزان', 'مراكز', 'مركزًا');
    }
    box.hidden = false;
  }

  fetch(API + 'public/orgs', { cache: 'no-cache' })
    .then(function (r) { return r.json(); })
    .then(function (j) {
      if (j && j.status === 'success' && Array.isArray(j.orgs) && j.orgs.length) render(j.orgs);
    })
    .catch(function () {});
})();
