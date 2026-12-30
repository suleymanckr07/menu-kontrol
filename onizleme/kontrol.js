/* Döner Köşesi - uzaktan kontrol.
   Bu dosya menü sitesinde durur ve hiç değişmesi gerekmez.
   Sitenin kendisi (tasarım, menü, fiyatlar, fotoğraflar) menu-kontrol reposundan gelir:
     durum.json        -> "acik": true değilse ya da ulaşılamazsa site kapalı görünür
     site-index.html   -> ana sayfa (index.html açılınca bu gösterilir)
     site-kvkk.html    -> kvkk.html açılınca bu gösterilir
     site-XXX.html     -> XXX.html açılınca bu gösterilir */
(function () {
  var BASE = 'https://suleymanckr07.github.io/menu-kontrol/';

  /* Hem bekleme ekranında hem de yüklenen sayfanın içinde çalışan ortak kısım. */
  function cekirdek(BASE, sayfada) {
    var BEKLEME_MS = 12000;
    var KONTROL_ARALIGI = 5 * 60 * 1000;
    var html = document.documentElement;

    var st = document.createElement('style');
    st.textContent =
      'html.dk-bekle{background:#FFF8F2}' +
      'html.dk-bekle body{visibility:hidden}' +
      'html.dk-bekle::after{content:"";position:fixed;left:50%;top:50%;width:34px;height:34px;margin:-17px 0 0 -17px;border:3px solid #f1d9cc;border-top-color:#A30C24;border-radius:50%;animation:dkd .8s linear infinite}' +
      '@keyframes dkd{to{transform:rotate(360deg)}}' +
      '.dk-kapali{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;background:#FFF8F2;font-family:Inter,system-ui,-apple-system,sans-serif;color:#2b1a17;text-align:center}' +
      '.dk-kapali div{max-width:420px}' +
      '.dk-kapali h1{font-family:Unbounded,Inter,system-ui,sans-serif;font-size:24px;line-height:1.3;margin:0 0 12px;color:#A30C24}' +
      '.dk-kapali p{font-size:16px;line-height:1.55;margin:0;white-space:pre-line}';
    (document.head || html).appendChild(st);

    function cek(dosya, tur) {
      var ac = typeof AbortController === 'function' ? new AbortController() : null;
      var t = ac ? setTimeout(function () { ac.abort(); }, BEKLEME_MS) : 0;
      return fetch(BASE + dosya + (dosya.indexOf('?') < 0 ? '?' : '&') + 'v=' + Date.now(), { cache: 'no-store', signal: ac ? ac.signal : undefined })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return tur === 'yazi' ? r.text() : r.json(); })
        .finally(function () { clearTimeout(t); });
    }
    function yazi(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      });
    }
    var kapandi = false;
    function kapat(d) {
      if (kapandi) return;
      kapandi = true;
      var baslik = (d && d.kapaliBaslik) || 'Bu site şu an hizmet dışı';
      var mesaj = (d && d.kapaliMesaj) || '';
      var goster = function () {
        document.body.innerHTML = '<main class="dk-kapali"><div><h1>' + yazi(baslik) + '</h1>' +
          (mesaj ? '<p>' + yazi(mesaj) + '</p>' : '') + '</div></main>';
        html.classList.remove('dk-bekle');
        scrollTo(0, 0);
      };
      if (document.body) goster(); else document.addEventListener('DOMContentLoaded', goster);
    }
    function bak() {
      return cek('durum.json').then(function (d) {
        if (!d || d.acik !== true) throw d;
        return d;
      });
    }
    var sonBakis = Date.now();
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState !== 'visible' || kapandi) return;
      if (Date.now() - sonBakis < KONTROL_ARALIGI) return;
      sonBakis = Date.now();
      bak().catch(kapat);
    });

    var durum = sayfada ? Promise.resolve(true) : bak();
    window.DK = {
      base: BASE,
      durum: durum,
      kapat: kapat,
      yazi: function (dosya) { return cek(dosya, 'yazi'); },
      json: function (dosya) {
        var veri = cek(dosya);
        veri.catch(function () {});
        return durum.then(function () { return veri; });
      }
    };
  }

  /* Sayfadaki göreli dosya yollarını (fotoğraf, yazı tipi, stil) menu-kontrol adresine çevirir.
     .html bağlantıları menü sitesinde kalır. */
  function yollar(h) {
    var dosya = /^[\w\-./%]+\.(?:webp|png|jpe?g|gif|svg|ico|avif|woff2?|ttf|otf|css|js|json|mp4|webm|txt)(?:\?[^"'\s()]*)?$/i;
    var cevir = function (u) { return !/^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(u) && dosya.test(u) ? BASE + u : u; };
    return h
      .replace(/(\s(?:src|href|poster)\s*=\s*)(["'])([^"']*)\2/gi, function (m, a, q, u) { return a + q + cevir(u) + q; })
      .replace(/(\s(?:srcset|imagesrcset)\s*=\s*)(["'])([^"']*)\2/gi, function (m, a, q, v) {
        return a + q + v.split(',').map(function (p) { return p.trim().replace(/^\S+/, cevir); }).join(', ') + q;
      })
      .replace(/url\(\s*(["']?)([^"')]+)\1\s*\)/gi, function (m, q, u) { return 'url(' + q + cevir(u) + q + ')'; });
  }

  var sayfa = (location.pathname.split('/').pop() || 'index.html').replace(/\.html?$/i, '') || 'index';
  if (!/^[\w-]+$/.test(sayfa)) sayfa = 'index';

  document.documentElement.classList.add('dk-bekle');
  cekirdek(BASE, false);
  var hazir = Promise.all([window.DK.durum, window.DK.yazi('site-' + sayfa + '.html')]);
  hazir.then(function (r) {
    var h = yollar(r[1]);
    var ek = '<script>(' + cekirdek.toString() + ')(' + JSON.stringify(BASE) + ',true)<\/script>';
    var i = h.search(/<head[^>]*>/i);
    h = i < 0 ? ek + h : h.replace(/<head[^>]*>/i, function (m) { return m + ek; });
    document.open();
    document.write(h);
    document.close();
  }, function (e) {
    /* durum.json "acik": true ise ama sayfa dosyası yoksa da kapalı göster */
    window.DK.kapat(e && typeof e === 'object' && 'acik' in e ? e : null);
  });
})();
