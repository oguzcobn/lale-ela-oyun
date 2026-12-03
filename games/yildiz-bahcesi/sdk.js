/* Yıldız Bahçesi – web PlatformSDK (Android köprüsünün tarayıcı karşılığı).
   Oyunlar iframe içinde çalışır; ilerleme ana sayfaya (window.parent.YB) iletilir. */
(function () {
  'use strict';
  var host = null;
  try { host = window.parent && window.parent !== window ? window.parent.YB : null; } catch (e) { host = null; }
  var ctx = host ? host.gameContext() : { child: { name: 'Misafir', age: 7 }, state: {}, remainingMinutes: 60, iapShield: true };
  var child = ctx.child || {};
  var state = ctx.state || {};
  var startedAt = Date.now();
  var lastScore = Number(state.score || 0) || 0;
  var lastLevel = Number(state.level || 1) || 1;
  var completed = Array.isArray(state.completedLevels) ? state.completedLevels.slice() : [];
  var syncListeners = [];

  function elapsed() { return Math.max(0, Math.floor((Date.now() - startedAt) / 1000)); }
  function send(type, payload) { try { if (host) host.handle(type, payload || {}); } catch (e) {} }
  function num(v, d) { v = Number(v); return isFinite(v) ? v : d; }

  var sdk = {
    version: '2.0-web',
    getChildProfile: function () { return Object.assign({}, child); },
    getSessionInfo: function () {
      return { elapsedSeconds: elapsed(), remainingMinutes: ctx.remainingMinutes, completedLevels: completed.slice(), lastSync: { ok: true, status: 'LOCAL', syncedAtMs: Date.now() } };
    },
    loadState: function () { return Object.assign({}, state); },
    saveState: function (obj) {
      if (!obj || typeof obj !== 'object') return;
      state = Object.assign({}, state, obj);
      if (typeof obj.score === 'number') lastScore = Math.max(lastScore, obj.score);
      if (typeof obj.level === 'number') lastLevel = Math.max(1, obj.level);
      state.completedLevels = completed.slice();
      send('SAVE_STATE', { score: lastScore, level: lastLevel, state: state });
    },
    syncProgress: function (p) {
      if (!p || typeof p !== 'object') return;
      if (Array.isArray(p.completedLevels)) p.completedLevels.forEach(function (l) { l = parseInt(l, 10); if (l > 0 && completed.indexOf(l) < 0) completed.push(l); });
      sdk.saveState(Object.assign({}, p.customData || {}, { score: num(p.score, lastScore), level: num(p.level, lastLevel) }));
    },
    reportScore: function (score, level, stars, xp) {
      lastScore = Math.max(lastScore, num(score, 0)); lastLevel = Math.max(lastLevel, num(level, 1));
      send('REPORT_SCORE', { score: num(score, 0), level: num(level, 1), stars: num(stars, 0), xp: num(xp, 0) });
    },
    completeLevel: function (level, score, stars, xp, summary) {
      var l = Math.max(1, num(level, lastLevel));
      if (completed.indexOf(l) < 0) completed.push(l);
      lastScore = Math.max(lastScore, num(score, lastScore)); lastLevel = Math.max(lastLevel, l);
      send('COMPLETE_LEVEL', { level: l, score: num(score, lastScore), stars: num(stars, 1), xp: num(xp, 20), summary: String(summary || '') });
    },
    completeRound: function (score, stars, xp, summary) {
      lastScore = Math.max(lastScore, num(score, lastScore));
      send('COMPLETE_ROUND', { score: num(score, lastScore), level: lastLevel, stars: num(stars, 0), xp: num(xp, 0), summary: String(summary || '') });
    },
    onCloudSync: function (cb) { if (typeof cb === 'function') syncListeners.push(cb); },
    onSyncAck: function () {},
    requestPurchase: function (item) {
      send('BLOCKED_PURCHASE', { itemName: String(item || 'Oyun içi ürün') });
      return { blocked: true, reason: 'Ebeveyn satın alım kalkanı aktif' };
    }
  };

  Object.defineProperty(window, 'PlatformSDK', { value: Object.freeze(sdk), writable: false, configurable: false });
  Object.defineProperty(window, 'OyunBahcesi', { value: window.PlatformSDK, writable: false, configurable: false });

  // Dış pencere / bağlantı kalkanı
  window.open = function (url) { send('BLOCKED_LINK', { url: String(url || 'popup') }); return null; };
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (/^(https?:)?\/\//i.test(href) || a.target === '_blank') { e.preventDefault(); send('BLOCKED_LINK', { url: href }); }
  }, true);

  setInterval(function () { send('HEARTBEAT', { score: lastScore, level: lastLevel }); }, 20000);
})();
