/* Яндекс Метрика студии. Свои визиты не считаем: один раз открыть сайт с ?svoi=1 на каждом устройстве (?svoi=0 — снова считать). */
(function () {
  var ID = 115072118;
  try {
    var q = location.search;
    if (/[?&]svoi=1\b/.test(q)) localStorage.setItem('otg-own', '1');
    if (/[?&]svoi=0\b/.test(q)) localStorage.removeItem('otg-own');
    if (localStorage.getItem('otg-own')) return;
  } catch (e) {}
  (function (m, e, t, r, i, k, a) {
    m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
    m[i].l = 1 * new Date();
    k = e.createElement(t); a = e.getElementsByTagName(t)[0];
    k.async = 1; k.src = r; a.parentNode.insertBefore(k, a);
  })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js?id=' + ID, 'ym');
  ym(ID, 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: false });
  // Переходы в магазины: параметр визита store → магазин → страница, с которой ушли
  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
    if (!a) return;
    var h = a.href;
    var s = /play\.google\.com/.test(h) ? 'Google Play' : /rustore\.ru/.test(h) ? 'RuStore' : null;
    if (!s) return;
    var p = { store: {} };
    var g = location.pathname.split('/')[1];
    if (!g) { var card = a.closest('article'); var own = card && card.querySelector('a[href]:not([href^="http"])'); g = own ? own.getAttribute('href').replace(/^\/|\/.*$/g, '') : ''; }
    p.store[s] = g;
    ym(ID, 'params', p);
  }, true);
})();
