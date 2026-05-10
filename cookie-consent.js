/**
 * Lišta pro souhlas s analytickými cookies a podmíněné načtení Google Analytics (gtag).
 * Ukládá volbu do localStorage (klíč CONSENT_KEY). Odkazy s data-cookie-settings-trigger
 * znovu otevřou banner (viz patička / stránka ochrany údajů).
 * Načítá se jako samostatný skript defer na všech stránkách; text banneru používá Tailwind utility třídy,
 * které se do dist/output.css zahrnou díky položce ./cookie-consent.js v tailwind.config.cjs (content).
 */
(() => {
  const GA_MEASUREMENT_ID = 'G-PYW4CXY1Q5';

  const CONSENT_KEY = 'fiat_cookie_consent';
  const CONSENT_ACCEPTED = 'accepted';
  const CONSENT_REJECTED = 'rejected';

  function loadAnalytics() {
    if (!GA_MEASUREMENT_ID || GA_MEASUREMENT_ID === 'G-XXXXXXXXXX') {
      // GA nebude načteno, dokud nedoplníte vlastní ID
      return;
    }

    if (window.__fiatGaLoaded) return;
    window.__fiatGaLoaded = true;

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_MEASUREMENT_ID);
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    window.gtag = gtag;

    gtag('js', new Date());
    gtag('config', GA_MEASUREMENT_ID, {
      anonymize_ip: true
    });
  }

  function createBanner() {
    if (document.getElementById('cookie-consent-banner')) return;

    const banner = document.createElement('div');
    banner.id = 'cookie-consent-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-live', 'polite');
    banner.className =
      'fixed inset-x-0 bottom-0 z-50 bg-white/95 backdrop-blur border-t border-gray-200 shadow-lg';

    banner.innerHTML = `
      <div class="max-w-5xl mx-auto px-4 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-sm text-gray-800">
        <div class="md:max-w-xl">
          <p class="font-semibold mb-1">Nastavení souborů cookies</p>
          <p class="leading-snug">
            Používáme pouze nezbytné cookies a volitelné analytické cookies (Google Analytics) ke zlepšování našich služeb.
            Analytické cookies budeme používat pouze s vaším souhlasem. Podrobnosti najdete v sekci
            <a href="/privacy-policy/" class="text-fiat-red hover:underline">Ochrana osobních údajů</a>.
          </p>
        </div>
        <div class="flex flex-col sm:flex-row gap-2 md:gap-3 shrink-0">
          <button
            id="cookie-accept-analytics"
            type="button"
            class="px-4 py-2 rounded-full text-white bg-fiat-red hover:bg-red-800 font-semibold text-sm shadow text-center"
          >
            Povolit analytické cookies
          </button>
          <button
            id="cookie-reject-analytics"
            type="button"
            class="px-4 py-2 rounded-full border border-gray-300 text-gray-700 bg-white hover:bg-gray-100 text-sm text-center"
          >
            Pokračovat bez analytických cookies
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(banner);

    const acceptBtn = document.getElementById('cookie-accept-analytics');
    const rejectBtn = document.getElementById('cookie-reject-analytics');

    if (acceptBtn) {
      acceptBtn.addEventListener('click', () => {
        try {
          localStorage.setItem(CONSENT_KEY, CONSENT_ACCEPTED);
        } catch (_) {}
        banner.remove();
        loadAnalytics();
      });
    }

    if (rejectBtn) {
      rejectBtn.addEventListener('click', () => {
        try {
          localStorage.setItem(CONSENT_KEY, CONSENT_REJECTED);
        } catch (_) {}
        banner.remove();
      });
    }
  }

  function initConsent() {
    let stored = null;
    try {
      stored = localStorage.getItem(CONSENT_KEY);
    } catch (_) {
      stored = null;
    }

    if (stored === CONSENT_ACCEPTED) {
      loadAnalytics();
    } else if (!stored) {
      createBanner();
    }
  }

  function setupManageLinks() {
    const triggers = document.querySelectorAll('[data-cookie-settings-trigger]');
    if (!triggers.length) return;

    triggers.forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        try {
          localStorage.removeItem(CONSENT_KEY);
        } catch (_) {}
        createBanner();
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initConsent();
      setupManageLinks();
    });
  } else {
    initConsent();
    setupManageLinks();
  }
})();

