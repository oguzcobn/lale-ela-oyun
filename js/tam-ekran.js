/* Tam ekran + yön kilidi.
   <html data-yon="yatay"> olan sayfalar yatay açılır ve kilitlenir.
   Ana uygulamada YBYon.ayarla('yatay' | null) ile değiştirilebilir. */
(function () {
  'use strict';
  var istek = document.documentElement.getAttribute('data-yon') === 'yatay' ? 'landscape' : null;
  var tamEkranModu = matchMedia('(display-mode: fullscreen)').matches;

  // Yan çevir uyarısı (yön kilidi desteklenmeyen telefonlar için, ör. iPhone)
  var css = document.createElement('style');
  css.textContent = '#ybYan{position:fixed;inset:0;z-index:2147483646;display:none;flex-direction:column;align-items:center;justify-content:center;gap:16px;' +
    'background:linear-gradient(160deg,#2c1768,#0f2a5c);color:#fff;font:900 24px/1.3 Nunito,system-ui,sans-serif;text-align:center;padding:24px}' +
    '#ybYan b{font-size:90px;animation:ybDon 1.8s ease-in-out infinite}' +
    '@keyframes ybDon{0%,25%{transform:rotate(0)}60%,100%{transform:rotate(-90deg)}}' +
    '@media (orientation:portrait){html.yb-yatay #ybYan{display:flex}}';
  document.head.appendChild(css);
  function uyari() {
    if (document.getElementById('ybYan') || !document.body) return;
    var d = document.createElement('div'); d.id = 'ybYan';
    d.innerHTML = '<b>📱</b><span>Telefonu yan çevir</span>';
    document.body.appendChild(d);
  }

  function tamEkran() {
    var el = document.documentElement;
    if (tamEkranModu || document.fullscreenElement || document.webkitFullscreenElement) return Promise.resolve();
    var f = el.requestFullscreen || el.webkitRequestFullscreen;
    if (!f) return Promise.resolve();
    try { var p = f.call(el, { navigationUI: 'hide' }); return p && p.then ? p.catch(function () {}) : Promise.resolve(); }
    catch (e) { return Promise.resolve(); }
  }

  function kilit() {
    var so = screen.orientation;
    if (!so) return;
    try {
      if (istek) { if (so.lock) so.lock(istek).catch(function () {}); }
      else if (so.unlock) so.unlock();
    } catch (e) {}
  }

  function uygula() {
    document.documentElement.classList.toggle('yb-yatay', !!istek);
    uyari();
    tamEkran().then(kilit);
  }

  // Tarayıcılar tam ekranı yalnızca bir dokunuştan sonra açar
  document.addEventListener('pointerdown', uygula, { passive: true });
  document.addEventListener('DOMContentLoaded', uygula);
  if (document.readyState !== 'loading') uygula();

  window.YBYon = { ayarla: function (y) { istek = y === 'yatay' ? 'landscape' : null; uygula(); } };
})();
