/* =========================================================
   EFECTO BUENA ONDA — Gestión de consentimiento (RGPD)
   - Estado por defecto: TODO denegado (Consent Mode v2, definido en <head>)
   - GTM, GA4 y Web Analytics de Cloudflare solo se inyectan con permiso
   - Banner inferior no bloqueante + reopening persistente desde el pie
   ========================================================= */
(function () {
  'use strict';

  var CONSENT_KEY = 'ebo_consent';
  var GTM_ID = window.__EBO_GTM_ID__ || 'GTM-MTGR27KT';
  var MAX_DAYS = 180;
  var CLOUDFLARE_BEACON = 'https://static.cloudflareinsights.com/beacon.min.js';

  var DEFAULT_STATE = {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  };

  var CATEGORIES = {
    analytics_storage: {
      label: 'Analítica',
      desc: 'Miden el uso del sitio de forma agregada (Google Analytics y Web Analytics de Cloudflare).',
    },
    ad_storage: {
      label: 'Publicidad',
      desc: 'Permiten mostrar publicidad personalizada y medir campañas.',
    },
    ad_user_data: {
      label: 'Datos para publicidad',
      desc: 'Comparten datos del usuario con redes publicitarias para segmentar anuncios.',
    },
    ad_personalization: {
      label: 'Personalización',
      desc: 'Permiten recomendaciones y contenidos personalizados.',
    },
  };

  var KEYS = Object.keys(DEFAULT_STATE);

  /* ---------------- estado ---------------- */

  function deniedState() {
    var state = {};
    KEYS.forEach(function (key) {
      state[key] = 'denied';
    });
    return state;
  }

  function readStored() {
    try {
      var raw = localStorage.getItem(CONSENT_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || !parsed.state) return null;
      // Consentimiento caducado: se trata como si no existiera
      if (parsed.date && Date.now() - Date.parse(parsed.date) > MAX_DAYS * 864e5) return null;
      return parsed.state;
    } catch (e) {
      return null;
    }
  }

  function writeStored(state) {
    try {
      localStorage.setItem(
        CONSENT_KEY,
        JSON.stringify({ state: state, date: new Date().toISOString() })
      );
    } catch (e) {
      /* modo privado: se mantiene solo en memoria */
    }
  }

  function isGranted(state, key) {
    return !!state && state[key] === 'granted';
  }

  function anyGranted(state) {
    return KEYS.some(function (key) {
      return isGranted(state, key);
    });
  }

  /* ---------------- scripts condicionales ---------------- */

  function pushConsent(state) {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== 'function') {
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
    }
    window.gtag('consent', 'update', state);
  }

  /* Revocar el consentimiento: Google Consent Mode lo tiene, el beacon de
     Cloudflare no (no usa cookies y no admite «desinstalación»). */
  function revokeConsent() {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'revoke');
    }
  }

  function injectScript(src, attrs) {
    if (document.querySelector('script[data-ebo-src="' + src + '"]')) return;
    var s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.dataset.eboSrc = src;
    Object.keys(attrs || {}).forEach(function (key) {
      s.setAttribute(key, attrs[key]);
    });
    document.head.appendChild(s);
  }

  function loadGTM() {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    injectScript('https://www.googletagmanager.com/gtm.js?id=' + GTM_ID);
  }

  function loadCloudflareAnalytics() {
    if (window.__eboCFLoaded) return;
    window.__eboCFLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'ebo:cloudflare-analytics',
      __cfBeacon: { sa: 'cloudflareinsights.com' },
    });
    injectScript(CLOUDFLARE_BEACON, { 'data-cf-beacon': JSON.stringify({ token: window.__CLOUDFLARE_BEACON_TOKEN__ }) });
  }

  var scriptsInjected = false;

  function applyConsent(state) {
    /* Si el visitante pasa de «todo concedido» a «denegado», se revoca el
       consentimiento en Google Consent Mode. Los scripts ya cargados no se
       pueden descargar, pero a partir de ese momento no deben enviar nada. */
    if (!anyGranted(state)) revokeConsent();
    pushConsent(state);
    if (!scriptsInjected) {
      if (anyGranted(state)) {
        scriptsInjected = true;
        loadGTM();
        if (isGranted(state, 'analytics_storage')) loadCloudflareAnalytics();
      }
    }
    window.dispatchEvent(new CustomEvent('ebo:consent', { detail: state }));
  }

  /* ---------------- banner ---------------- */

  var banner = null;

  function buildBanner() {
    var root = document.createElement('aside');
    root.className = 'cookie-banner';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'false');
    root.setAttribute('aria-labelledby', 'cookie-title');
    root.setAttribute('aria-describedby', 'cookie-desc');
    root.hidden = true;

    var content = document.createElement('div');
    content.className = 'cookie-banner__content';

    var text = document.createElement('div');

    var title = document.createElement('h3');
    title.id = 'cookie-title';
    title.textContent = 'Tu privacidad, tu decisión';

    var desc = document.createElement('p');
    desc.id = 'cookie-desc';
    desc.textContent =
      'Usamos cookies propias para que el sitio funcione y, solo con tu permiso, cookies de analítica y publicidad. Puedes aceptarlas, rechazarlas o elegir categoría por categoría.';

    var actions = document.createElement('div');
    actions.className = 'cookie-banner__actions';

    var reject = document.createElement('button');
    reject.type = 'button';
    reject.className = 'cookie-btn cookie-btn--ghost';
    reject.textContent = 'Solo esenciales';

    var toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'cookie-btn cookie-btn--ghost';
    toggle.textContent = 'Preferencias';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', 'cookie-prefs');

    var accept = document.createElement('button');
    accept.type = 'button';
    accept.className = 'cookie-btn cookie-btn--primary';
    accept.textContent = 'Aceptar todas';

    actions.appendChild(reject);
    actions.appendChild(toggle);
    actions.appendChild(accept);

    text.appendChild(title);
    text.appendChild(desc);
    text.appendChild(actions);

    var prefs = document.createElement('div');
    prefs.className = 'cookie-prefs';
    prefs.id = 'cookie-prefs';
    prefs.hidden = true;

    var list = document.createElement('ul');
    list.className = 'cookie-list';

    KEYS.forEach(function (key) {
      var li = document.createElement('li');

      var label = document.createElement('label');
      var input = document.createElement('input');
      input.type = 'checkbox';
      input.id = 'cookie-' + key;
      input.dataset.consent = key;

      var caption = document.createElement('span');
      var strong = document.createElement('strong');
      strong.textContent = CATEGORIES[key].label;
      var small = document.createElement('small');
      small.textContent = CATEGORIES[key].desc;

      caption.appendChild(strong);
      caption.appendChild(small);
      label.appendChild(input);
      label.appendChild(caption);
      li.appendChild(label);
      list.appendChild(li);
    });

    var save = document.createElement('button');
    save.type = 'button';
    save.className = 'cookie-btn cookie-btn--primary';
    save.textContent = 'Guardar preferencias';

    var link = document.createElement('a');
    link.className = 'cookie-link';
    // Ruta ABSOLUTA: con una relativa («privacidad.html») el enlace se
    // resolvía contra /articulo/<id> y daba 404.
    link.href = '/privacidad';
    link.textContent = 'Política de privacidad';

    var footerRow = document.createElement('div');
    footerRow.className = 'cookie-prefs__actions';
    footerRow.appendChild(save);
    footerRow.appendChild(link);

    prefs.appendChild(list);
    prefs.appendChild(footerRow);

    content.appendChild(text);
    content.appendChild(prefs);
    root.appendChild(content);
    document.body.appendChild(root);

    /* -------- eventos -------- */

    function syncFromInputs() {
      var state = {};
      list.querySelectorAll('input[data-consent]').forEach(function (input) {
        state[input.dataset.consent] = input.checked ? 'granted' : 'denied';
      });
      return state;
    }

    function reflect(state) {
      list.querySelectorAll('input[data-consent]').forEach(function (input) {
        input.checked = isGranted(state, input.dataset.consent);
      });
    }

    function commit(state) {
      writeStored(state);
      applyConsent(state);
      close();
    }

    accept.addEventListener('click', function () {
      var all = {};
      KEYS.forEach(function (key) {
        all[key] = 'granted';
      });
      commit(all);
    });

    reject.addEventListener('click', function () {
      commit(deniedState());
    });

    save.addEventListener('click', function () {
      commit(syncFromInputs());
    });

    toggle.addEventListener('click', function () {
      var open = prefs.hidden;
      prefs.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
    });

    /* Cerrar con Escape y devolver el foco al elemento que lo abrió. */
    root.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        e.stopPropagation();
        close();
        if (lastOpener && document.contains(lastOpener)) lastOpener.focus();
      }
    });

    root.__ebo = { reflect: reflect, close: close, toggle: toggle };
    return root;
  }

  var lastOpener = null;

  function open(prefs) {
    if (!banner) return;
    var stored = readStored() || deniedState();
    banner.__ebo.reflect(stored);
    if (prefs) {
      /* Abrir el panel de preferencias siempre en estado visible: antes se
         alternaba (el segundo clic lo cerraba) porque se usaba un .click()
         sobre el botón. */
      var p = document.getElementById('cookie-prefs');
      if (p) p.hidden = false;
      banner.__ebo.toggle.setAttribute('aria-expanded', 'true');
    } else {
      banner.__ebo.toggle.setAttribute('aria-expanded', 'false');
      var p2 = document.getElementById('cookie-prefs');
      if (p2) p2.hidden = true;
    }
    banner.hidden = false;
    banner.classList.add('show');
    document.documentElement.classList.add('cookie-open');

    /* El banner se añade al final del body: sin mover el foco, quien navega
       con teclado o lector de pantalla no se entera de que aparece. */
    var first = banner.querySelector('button');
    if (first) {
      try { first.focus({ preventScroll: true }); } catch (e) { first.focus(); }
    }
  }

  function close() {
    if (!banner) return;
    banner.classList.remove('show');
    banner.hidden = true;
    document.documentElement.classList.remove('cookie-open');
  }

  function init() {
    var stored = readStored();
    banner = buildBanner();

    if (stored) {
      applyConsent(stored);
    } else {
      applyConsent(deniedState());
    }

    var opener = document.querySelector('[data-ebo-cookie-settings]');
    if (opener) {
      opener.addEventListener('click', function (e) {
        e.preventDefault();
        lastOpener = opener;
        open(true);
      });
    }

    if (stored) return; // decisión previa: no se vuelve a importunar

    setTimeout(function () {
      open(false);
    }, 900);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
