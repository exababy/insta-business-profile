/* Bio link page — application logic (Instagram-styled).
   XSS-safe output via esc(); idempotent guard; no native popups. */
if (typeof window.__BIO_LINK_APP === 'undefined') {
  window.__BIO_LINK_APP = true;

  (function () {
    'use strict';

    var data = window.PROFILE;
    var icons = window.ICONS || {};
    var layers = null;

    /* ----------------------- helpers ----------------------- */
    function icon(name) { return icons[name] || ''; }

    function esc(text) {
      return String(text == null ? '' : text).replace(/[&<>"']/g, function (ch) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
      });
    }

    /* #hashtag / @mention -> colored spans (matched on raw text, then escaped) */
    function processText(text) {
      var raw = String(text == null ? '' : text);
      var pattern = /[#@][0-9A-Za-zçğıöşüÇĞİÖŞÜ_.]+/g;
      var out = '', last = 0, match;
      while ((match = pattern.exec(raw)) !== null) {
        out += esc(raw.slice(last, match.index));
        out += '<span class="tag">' + esc(match[0]) + '</span>';
        last = match.index + match[0].length;
      }
      return out + esc(raw.slice(last));
    }

    // Yalniz guvenli semalar: http(s), tel, mailto, sms, goreli yol. `javascript:` vb. reddedilir.
    function safeUrl(url) {
      var u = String(url == null ? '' : url).trim();
      if (!u) return '';
      if (/^(https?:|tel:|mailto:|sms:)/i.test(u)) return u;
      if (/^[a-z][a-z0-9+.-]*:/i.test(u)) return '';
      return u;
    }
    function isExternal(href) { return /^https?:/i.test(href); }
    function linkAttrs(href) {
      return 'href="' + esc(href) + '"' + (isExternal(href) ? ' target="_blank" rel="noopener noreferrer"' : '');
    }

    function bindImages(root) {
      root.querySelectorAll('img[data-src]').forEach(function (img) {
        var url = img.getAttribute('data-src');
        var holder = img.parentElement;
        img.removeAttribute('data-src');
        img.addEventListener('load', function () { img.classList.add('loaded'); });
        img.addEventListener('error', function () {
          img.classList.add('loaded');
          img.removeAttribute('src');
          if (holder) holder.classList.add('media-error');
        });
        img.src = url;
      });
    }

    // Arka-plan scroll kilidi — iOS-guvenli: body'yi mevcut scroll konumunda `position:fixed`
    // ile DONDURUR (mobil Safari `overflow:hidden`'i dinlemez).
    var lockCount = 0;
    var savedScrollY = 0;
    function lockScroll(on) {
      if (on) {
        if (lockCount === 0) {
          savedScrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
          document.documentElement.classList.add('locked');
          document.body.classList.add('locked');
          document.body.style.top = (-savedScrollY) + 'px';
        }
        lockCount++;
      } else if (lockCount > 0) {
        lockCount--;
        if (lockCount === 0) {
          document.documentElement.classList.remove('locked');
          document.body.classList.remove('locked');
          document.body.style.top = '';
          window.scrollTo(0, savedScrollY);
        }
      }
    }

    // Cihazin GERI hareketi/tusu acik sheet'i kapatir. Manuel kapatma (X/Esc/disari)
    // pushlanan history kaydini geri alir; bunun tetikledigi popstate tek seferlik bastirilir.
    // file://'da pushState calismazsa history'ye dokunulmaz; sheet yine butonlarla kapanir.
    var overlayStack = [];
    var suppressPop = 0;
    window.addEventListener('popstate', function () {
      if (suppressPop > 0) { suppressPop--; return; }
      var entry = overlayStack.pop();
      if (entry && entry.active) { entry.active = false; entry.close(); }
    });
    function backDismissable(closeOverlay) {
      var entry = { close: closeOverlay, active: true, pushed: false };
      try { history.pushState({ ovr: 1 }, ''); entry.pushed = true; } catch (e) {}
      overlayStack.push(entry);
      return function dismiss() {
        if (!entry.active) return;
        entry.active = false;
        var i = overlayStack.lastIndexOf(entry);
        if (i >= 0) overlayStack.splice(i, 1);
        closeOverlay();
        if (entry.pushed) { suppressPop++; try { history.back(); } catch (e) {} }
      };
    }

    function pageUrl() { return window.location.href.split('#')[0]; }

    /* ----------------------- toast ----------------------- */
    var toastTimer = null;
    function toast(message) {
      var el = document.getElementById('toast');
      if (!el) {
        el = document.createElement('div');
        el.id = 'toast';
        el.className = 'toast';
        el.setAttribute('role', 'status');
        el.setAttribute('aria-live', 'polite');
        document.body.appendChild(el);
      }
      el.textContent = message;
      el.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2000);
    }

    function copyText(text, done) {
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) {}
        ta.remove();
        done(ok);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
      } else {
        fallback();
      }
    }

    /* ----------------------- opening hours (yapilandirilmis saat -> canli durum) ----------------------- */
    var HOURS_DAY_KEYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
    var HOURS_DAY_NAMES = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
    function isStructuredHours(h) { return !!h && typeof h === 'object' && !Array.isArray(h); }
    function hhmmToMin(s) { var p = String(s).split(':'); return (+p[0]) * 60 + (+p[1]); }
    function dayRange(h, dayIndex) { var r = h[HOURS_DAY_KEYS[dayIndex]]; return (r && r.length === 2) ? r : null; }
    // { open, detail } veya yapilandirilmamis saatte null. (Ayni gun araligi; gece-asiri yok.)
    function openStatus(h) {
      if (!isStructuredHours(h)) return null;
      var now = new Date(), dow = now.getDay(), nowMin = now.getHours() * 60 + now.getMinutes();
      var today = dayRange(h, dow);
      if (today) {
        if (nowMin >= hhmmToMin(today[0]) && nowMin < hhmmToMin(today[1])) return { open: true, detail: 'Kapanış ' + today[1] };
        if (nowMin < hhmmToMin(today[0])) return { open: false, detail: 'Açılış bugün ' + today[0] };
      }
      for (var i = 1; i <= 7; i++) {
        var d = (dow + i) % 7, r = dayRange(h, d);
        if (r) return { open: false, detail: 'Açılış ' + (i === 1 ? 'yarın' : HOURS_DAY_NAMES[d]) + ' ' + r[0] };
      }
      return { open: false, detail: '' };
    }
    function weeklyHoursHtml(h) {
      var todayIndex = new Date().getDay();
      return '<div class="hours-table">' + [1, 2, 3, 4, 5, 6, 0].map(function (d) {
        var r = dayRange(h, d);
        return '<div class="hours-day' + (d === todayIndex ? ' today' : '') + '">' +
          '<span class="hd-name">' + HOURS_DAY_NAMES[d] + '</span>' +
          '<span class="hd-val">' + (r ? esc(r[0] + ' – ' + r[1]) : 'Kapalı') + '</span></div>';
      }).join('') + '</div>';
    }

    /* ----------------------- header ----------------------- */
    function renderHeader() {
      var status = openStatus((data.contact || {}).hours);
      document.getElementById('header').innerHTML =
        '<span class="logo-ring"><img class="logo" data-src="' + esc(data.logo) + '" alt="' + esc(data.name) + ' logosu"></span>' +
        '<h1 class="business-name">' + esc(data.name) +
          (data.verified ? '<span class="verified icon" title="Doğrulanmış" aria-label="Doğrulanmış">' + icon('verified') + '</span>' : '') +
        '</h1>' +
        (data.username ? '<div class="handle">@' + esc(data.username) + '</div>' : '') +
        (data.category ? '<div class="category">' + esc(data.category) + '</div>' : '') +
        (data.bio ? '<p class="bio">' + processText(data.bio) + '</p>' : '') +
        (status
          ? '<button class="open-status' + (status.open ? ' is-open' : '') + '" id="hoursStatus" type="button">' +
              '<span class="dot"></span><span class="os-text">' + (status.open ? 'Şu an Açık' : 'Kapalı') + '</span>' +
              (status.detail ? '<span class="os-detail">· ' + esc(status.detail) + '</span>' : '') +
            '</button>'
          : '');
      bindImages(document.getElementById('header'));
      var hoursBtn = document.getElementById('hoursStatus');
      if (hoursBtn) hoursBtn.onclick = openContactSheet;
    }

    /* ----------------------- social icon row ----------------------- */
    var SOCIALS = [
      { key: 'instagram', label: 'Instagram' },
      { key: 'tiktok',    label: 'TikTok' },
      { key: 'youtube',   label: 'YouTube' },
      { key: 'x',         label: 'X' },
      { key: 'facebook',  label: 'Facebook' },
      { key: 'whatsapp',  label: 'WhatsApp' },
      { key: 'phone',     label: 'Ara',     href: function (v) { return 'tel:' + v; } },
      { key: 'email',     label: 'E-posta', icon: 'mail', href: function (v) { return 'mailto:' + v; } },
      { key: 'website',   label: 'Web sitesi', icon: 'globe' }
    ];
    function renderSocials() {
      var s = data.social || {};
      var html = SOCIALS.map(function (def) {
        if (!s[def.key]) return '';
        var href = safeUrl(def.href ? def.href(s[def.key]) : s[def.key]);
        if (!href) return '';
        return '<a class="social" ' + linkAttrs(href) + ' aria-label="' + esc(def.label) + '" title="' + esc(def.label) + '">' +
          icon(def.icon || def.key) + '</a>';
      }).join('');
      var nav = document.getElementById('socials');
      nav.innerHTML = html;
      nav.hidden = !html;
    }

    /* ----------------------- link list ----------------------- */
    function linkMediaHtml(link) {
      if (link.thumb) return '<span class="link-media thumb"><img data-src="' + esc(link.thumb) + '" alt=""></span>';
      if (link.icon && icons[link.icon]) return '<span class="link-media">' + icon(link.icon) + '</span>';
      return '<span class="link-media empty"></span>';
    }
    function linkBodyHtml(link) {
      return linkMediaHtml(link) +
        '<span class="link-text"><span class="link-title">' + esc(link.title) + '</span>' +
          (link.desc ? '<span class="link-desc">' + esc(link.desc) + '</span>' : '') +
        '</span>';
    }
    function linkHtml(link, index) {
      if (link.section) return '<h2 class="link-section">' + esc(link.section) + '</h2>';
      if (!link.title) return '';
      var cls = 'link-card' + (link.featured ? ' featured' : '');
      if (link.action === 'contact') {
        return '<div class="link-item"><button type="button" class="' + cls + '" data-action="contact">' +
          linkBodyHtml(link) + '<span class="link-end"></span></button></div>';
      }
      var href = safeUrl(link.url);
      if (!href) return '';
      // Paylas butonu, karttan AYRI bir eleman (ic ice <a><button> gecersiz HTML).
      return '<div class="link-item">' +
        '<a class="' + cls + '" ' + linkAttrs(href) + '>' + linkBodyHtml(link) + '<span class="link-end"></span></a>' +
        '<button type="button" class="link-share" data-share="' + index + '" aria-label="' + esc(link.title) + ' bağlantısını paylaş">' + icon('more') + '</button>' +
      '</div>';
    }
    function renderLinks() {
      var links = data.links || [];
      var html = links.map(linkHtml).join('');
      var root = document.getElementById('links');
      root.innerHTML = html || '<p class="empty">Henüz bağlantı eklenmemiş.</p>';
      bindImages(root);
      root.addEventListener('click', function (e) {
        var share = e.target.closest('[data-share]');
        if (share) { e.preventDefault(); openShareSheet(links[Number(share.getAttribute('data-share'))]); return; }
        if (e.target.closest('[data-action="contact"]')) openContactSheet();
      });
    }

    /* ----------------------- bottom sheet ----------------------- */
    function openSheetShell(opts) {
      var overlay = document.createElement('div');
      overlay.className = 'sheet-overlay';
      overlay.innerHTML =
        '<div class="sheet" role="dialog" aria-modal="true" aria-label="' + esc(opts.title) + '">' +
          '<div class="sheet-handle"></div>' +
          '<div class="sheet-head"><span class="sheet-title">' + esc(opts.title) + '</span>' +
            '<button class="sheet-close" type="button" aria-label="Kapat">' + icon('close') + '</button>' +
          '</div>' +
          '<div class="sheet-content"></div>' +
        '</div>';
      layers.appendChild(overlay);
      lockScroll(true);
      requestAnimationFrame(function () { overlay.classList.add('open'); });

      function close() {
        overlay.classList.remove('open');
        document.removeEventListener('keydown', onKey);
        setTimeout(function () { overlay.remove(); lockScroll(false); }, 300);
      }
      var dismiss = backDismissable(close);
      function onKey(e) { if (e.key === 'Escape') dismiss(); }
      overlay.addEventListener('mousedown', function (e) { if (e.target === overlay) dismiss(); });
      overlay.querySelector('.sheet-close').onclick = dismiss;
      document.addEventListener('keydown', onKey);
      overlay.querySelector('.sheet-close').focus();

      return { content: overlay.querySelector('.sheet-content'), dismiss: dismiss };
    }

    function infoRow(iconName, label, valueHtml, href) {
      var inner = '<span class="info-icon">' + icon(iconName) + '</span>' +
        '<span class="info-text"><span class="label">' + esc(label) + '</span>' + valueHtml + '</span>';
      return href
        ? '<a class="info-row" ' + linkAttrs(href) + '>' + inner + '</a>'
        : '<div class="info-row">' + inner + '</div>';
    }
    function value(text) { return '<span class="value">' + esc(text) + '</span>'; }

    function openContactSheet() {
      var c = data.contact || {};
      var rows = [];
      if (c.address) rows.push(infoRow('location', 'Adres', value(c.address), safeUrl(c.maps) || null));
      if (c.hours) {
        rows.push(infoRow('clock', 'Çalışma Saatleri',
          isStructuredHours(c.hours) ? weeklyHoursHtml(c.hours) : value(c.hours), null));
      }
      if (c.phone) rows.push(infoRow('phone', 'Telefon', value(c.phoneLabel || c.phone), 'tel:' + c.phone));
      if (c.email) rows.push(infoRow('mail', 'E-posta', value(c.email), 'mailto:' + c.email));
      var sheet = openSheetShell({ title: 'Adres & saatler' });
      sheet.content.innerHTML = rows.length
        ? '<div class="info-list">' + rows.join('') + '</div>'
        : '<p class="empty">İletişim bilgisi eklenmemiş.</p>';
    }

    // Sayfanin ya da tek bir baglantinin paylasimi: once yerel paylasim menusu,
    // yoksa (masaustu) kopyala + uygulamalara gonder secenekleri.
    function openShareSheet(link) {
      var url = link ? safeUrl(link.url) : pageUrl();
      var title = link ? link.title : data.name;
      if (!url) return;
      if (navigator.share) {
        navigator.share({ title: title, url: url }).catch(function () {});
        return;
      }
      var enc = encodeURIComponent(url), encText = encodeURIComponent(title + ' ' + url);
      var targets = [
        { icon: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/?text=' + encText },
        { icon: 'x',        label: 'X',        href: 'https://x.com/intent/post?text=' + encText },
        { icon: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/sharer/sharer.php?u=' + enc },
        { icon: 'mail',     label: 'E-posta',  href: 'mailto:?subject=' + encodeURIComponent(title) + '&body=' + enc }
      ];
      var sheet = openSheetShell({ title: link ? 'Bağlantıyı paylaş' : 'Sayfayı paylaş' });
      sheet.content.innerHTML =
        '<div class="share-preview">' +
          '<span class="share-title">' + esc(title) + '</span>' +
          '<span class="share-url">' + esc(url) + '</span>' +
        '</div>' +
        '<button type="button" class="share-copy" id="shareCopy">' + icon('copy') + '<span>Bağlantıyı kopyala</span></button>' +
        '<div class="share-targets">' + targets.map(function (t) {
          return '<a class="share-target" ' + linkAttrs(t.href) + '><span class="share-icon">' + icon(t.icon) + '</span>' +
            '<span>' + esc(t.label) + '</span></a>';
        }).join('') + '</div>';
      sheet.content.querySelector('#shareCopy').onclick = function () {
        var btn = this;
        copyText(url, function (ok) {
          if (!ok) { toast('Kopyalanamadı'); return; }
          btn.innerHTML = icon('check') + '<span>Kopyalandı</span>';
          toast('Bağlantı kopyalandı');
        });
      };
    }

    /* ----------------------- footer ----------------------- */
    function renderFooter() {
      document.getElementById('footer').innerHTML =
        '© ' + new Date().getFullYear() + ' ' + esc(data.name);
    }

    /* ----------------------- top bar: theme / share / demo ----------------------- */
    // data-theme yoksa sistem temasi; secimde localStorage + <html data-theme> ile override.
    function currentTheme() {
      var t = null;
      try { t = localStorage.getItem('theme'); } catch (e) {}
      if (t === 'dark' || t === 'light') return t;
      return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
    }
    function renderThemeToggle() {
      var btn = document.createElement('button');
      btn.className = 'corner-btn theme-toggle';
      btn.type = 'button';
      function paint() {
        var eff = currentTheme();
        btn.innerHTML = eff === 'dark' ? icon('sun') : icon('moon');   // gidilecek modun ikonu
        btn.setAttribute('aria-label', eff === 'dark' ? 'Açık moda geç' : 'Koyu moda geç');
        btn.title = btn.getAttribute('aria-label');
      }
      paint();
      btn.addEventListener('click', function () {
        var next = currentTheme() === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem('theme', next); } catch (e) {}
        document.documentElement.setAttribute('data-theme', next);
        paint();
      });
      document.body.appendChild(btn);
    }
    function renderShareButton() {
      var btn = document.createElement('button');
      btn.className = 'corner-btn page-share';
      btn.type = 'button';
      btn.innerHTML = icon('share');
      btn.setAttribute('aria-label', 'Sayfayı paylaş');
      btn.title = 'Sayfayı paylaş';
      btn.onclick = function () { openShareSheet(null); };
      document.body.appendChild(btn);
    }
    function renderDemoSwitcher() {
      var demos = window.PROFILE_DEMOS;
      if (!demos) return;
      var keys = Object.keys(demos);
      if (keys.length < 2) return;       // tek isletme = gercek dagitim -> secici cikmaz
      var labels = window.PROFILE_DEMO_LABELS || {};
      var cur = window.PROFILE_DEMO_KEY;

      var el = document.createElement('div');
      el.className = 'demo-switch';
      el.innerHTML = '<span class="demo-switch-label">DEMO</span>' +
        keys.map(function (k) {
          return '<button type="button" class="demo-opt' + (k === cur ? ' active' : '') + '" data-demo="' + esc(k) + '">' + esc(labels[k] || k) + '</button>';
        }).join('');
      document.body.appendChild(el);

      el.addEventListener('click', function (e) {
        var b = e.target.closest('[data-demo]');
        if (!b) return;
        var k = b.getAttribute('data-demo');
        if (k === cur) return;
        window.location.hash = k;        // secim hash'te saklanir (file:// reload guvenli)
        window.location.reload();
      });
    }

    /* ----------------------- start ----------------------- */
    function start() {
      layers = document.getElementById('layers');

      if (!data) {
        document.getElementById('links').innerHTML =
          '<p class="empty">Veri yüklenemedi. “data/profile.js” dosyasını kontrol et.</p>';
        return;
      }

      document.title = data.name + (data.category ? ' · ' + data.category : '');

      renderHeader();
      renderSocials();
      renderLinks();
      renderFooter();
      renderThemeToggle();       // sol ust
      renderShareButton();       // sol ust, temanin yaninda
      renderDemoSwitcher();      // sag ust, yalniz demo modunda
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
  })();
}
