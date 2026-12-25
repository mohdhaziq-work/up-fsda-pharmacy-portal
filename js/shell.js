/* Shared Navigation Shell, Specimen Disclosure Bar, Mobile Menu & Statutory Footer
 * Automatically highlights the active page across all 5 HTML pages.
 */

(function () {
  'use strict';

  var NAV_ITEMS = [
    { key: 'home', href: 'index.html', en: 'Home', hi: 'मुख्य पृष्ठ' },
    { key: 'medicines', href: 'medicines.html', en: 'Medicine Prices', hi: 'दवाइयाँ व मूल्य' },
    { key: 'licence', href: 'licence.html', en: 'Licence & Pharmacists', hi: 'लाइसेंस व फार्मासिस्ट' },
    { key: 'qr', href: 'counter-qr.html', en: 'Counter QR', hi: 'काउंटर QR' },
    { key: 'staff', href: 'staff.html', en: 'Staff Portal', hi: 'स्टाफ पोर्टल' }
  ];

  var SHELL_COPY = {
    en: {
      skip: 'Skip to main content',
      specimenBold: 'Specimen Portal:',
      specimenText:
        'Sample hospital, drug licence, and PTR/PTC pricing data shown for UP FSDA Circular FSDA/OC/2026-27/3208 demonstration. Not an active dispensary.',
      brandSub: 'UP FSDA Public Pharmacy Disclosure',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      footerPages: 'Portal Sections',
      footerCompliance: 'Regulatory Reference',
      footerDesk: 'Licensed Premises (Specimen)',
      footerLegalTitle: 'Informational Disclosure Only (Not an E-Pharmacy):',
      footerLegalBody:
        'This portal is maintained solely for public transparency under Uttar Pradesh Food Safety and Drug Administration (UP FSDA) Circular FSDA/OC/2026-27/3208. No medicines are sold, ordered, or delivered online. Schedule H, H1, and X drugs are dispensed strictly in person against a valid prescription.',
      footerPrivacy: 'Privacy safeguard: No Aadhaar, PAN, residential address, or patient record is published.',
      footerCircular: 'UP FSDA Circular FSDA/OC/2026-27/3208 | Effective 01 Nov 2026'
    },
    hi: {
      skip: 'मुख्य सामग्री पर जाएं',
      specimenBold: 'नमूना पोर्टल:',
      specimenText:
        'यूपी एफएसडीए परिपत्र FSDA/OC/2026-27/3208 के प्रदर्शन हेतु काल्पनिक अस्पताल, लाइसेंस और मूल्य विवरण प्रदर्शित हैं। यह सक्रिय मेडिकल स्टोर नहीं है।',
      brandSub: 'यूपी एफएसडीए सार्वजनिक फार्मेसी पोर्टल',
      menuOpen: 'मेनू खोलें',
      menuClose: 'मेनू बंद करें',
      footerPages: 'पोर्टल अनुभाग',
      footerCompliance: 'वैधानिक संदर्भ',
      footerDesk: 'अनुज्ञप्त परिसर (नमूना)',
      footerLegalTitle: 'केवल सार्वजनिक सूचना प्रकटीकरण (ऑनलाइन बिक्री पोर्टल नहीं):',
      footerLegalBody:
        'यह वेबसाइट उत्तर प्रदेश खाद्य सुरक्षा एवं औषधि प्रशासन (यूपी एफएसडीए) परिपत्र FSDA/OC/2026-27/3208 के अनुपालन हेतु है। यहाँ से किसी दवा की ऑनलाइन बिक्री या डिलीवरी नहीं होती। शेड्यूल H, H1 व X दवाइयाँ केवल काउंटर पर वैध पर्चे के विरुद्ध दी जाती हैं।',
      footerPrivacy: 'गोपनीयता सुरक्षा: कोई आधार, पैन, निजी पता या रोगी रिकॉर्ड प्रकाशित नहीं है।',
      footerCircular: 'यूपी एफएसडीए परिपत्र FSDA/OC/2026-27/3208 | प्रभावी 01 नवम्बर 2026'
    }
  };

  function buildCrestSvg(size) {
    return (
      '<svg width="' + size + '" height="' + size + '" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<path d="M28 3L49 10.5V27C49 39.6 40 49.4 28 53C16 49.4 7 39.6 7 27V10.5L28 3Z" fill="#EDF5F3" stroke="currentColor" stroke-width="2.2"/>' +
      '<path d="M28 8.5L43.5 14V26.8C43.5 36.4 36.8 44.1 28 47C19.2 44.1 12.5 36.4 12.5 26.8V14L28 8.5Z" fill="#FFFFFF" stroke="currentColor" stroke-width="1"/>' +
      '<rect x="24.5" y="16.5" width="7" height="21" fill="currentColor"/>' +
      '<rect x="17.5" y="23.5" width="21" height="7" fill="currentColor"/>' +
      '</svg>'
    );
  }

  function renderShell() {
    var store = window.PortalStore;
    var cfg = window.PHARMACY_CONFIG;
    if (!store || !cfg) return;

    var lang = store.getLang();
    var t = SHELL_COPY[lang] || SHELL_COPY.en;
    var activePage = document.body.getAttribute('data-page') || 'home';
    var esc = store.escapeHtml;

    document.documentElement.setAttribute('lang', lang);

    // Header Mount
    var headerMount = document.getElementById('site-header-mount');
    if (headerMount) {
      var desktopLinks = NAV_ITEMS.map(function (item) {
        var active = item.key === activePage;
        return (
          '<a href="' + item.href + '" class="nav-link' + (active ? ' is-active' : '') + '"' +
          (active ? ' aria-current="page"' : '') + '>' +
          esc(item[lang]) +
          '</a>'
        );
      }).join('');

      var mobileLinks = NAV_ITEMS.map(function (item) {
        var active = item.key === activePage;
        return (
          '<li><a href="' + item.href + '" class="nav-mobile-link' + (active ? ' is-active' : '') + '"' +
          (active ? ' aria-current="page"' : '') + '>' +
          esc(item[lang]) +
          '</a></li>'
        );
      }).join('');

      headerMount.innerHTML =
        '<a href="#main-content" class="skip-link">' + esc(t.skip) + '</a>' +
        '<div class="specimen-strip" role="region" aria-label="Specimen notice">' +
        '<div class="container specimen-strip-inner">' +
        '<p><strong>' + esc(t.specimenBold) + '</strong> ' + esc(t.specimenText) + '</p>' +
        '<span class="tag tag-warn mono">' + esc(cfg.circularRef) + '</span>' +
        '</div>' +
        '</div>' +
        '<header class="topbar">' +
        '<div class="container topbar-inner">' +
        '<a href="index.html" class="brand-link">' +
        '<span class="brand-crest">' + buildCrestSvg(40) + '</span>' +
        '<span class="brand-text">' +
        '<span class="brand-name">' + esc(cfg.hospital.name[lang]) + '</span>' +
        '<span class="brand-sub">' + esc(t.brandSub) + '</span>' +
        '</span>' +
        '</a>' +
        '<nav class="nav-desktop" aria-label="Primary navigation">' + desktopLinks + '</nav>' +
        '<div class="topbar-right">' +
        '<div class="lang-toggle" role="group" aria-label="Language">' +
        '<button type="button" class="lang-opt" data-lang="en" aria-pressed="' + (lang === 'en' ? 'true' : 'false') + '">EN</button>' +
        '<button type="button" class="lang-opt" data-lang="hi" aria-pressed="' + (lang === 'hi' ? 'true' : 'false') + '" lang="hi">हिं</button>' +
        '</div>' +
        '<button type="button" id="mobile-menu-btn" class="menu-btn" aria-expanded="false" aria-controls="mobile-nav-drawer" aria-label="' + esc(t.menuOpen) + '">' +
        '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<line x1="3" y1="6" x2="19" y2="6" stroke="currentColor" stroke-width="2" stroke-linecap="square"/>' +
        '<line x1="3" y1="11" x2="19" y2="11" stroke="currentColor" stroke-width="2" stroke-linecap="square"/>' +
        '<line x1="3" y1="16" x2="19" y2="16" stroke="currentColor" stroke-width="2" stroke-linecap="square"/>' +
        '</svg>' +
        '</button>' +
        '</div>' +
        '</div>' +
        '<nav id="mobile-nav-drawer" class="nav-mobile" aria-label="Mobile navigation" hidden>' +
        '<div class="container"><ul class="nav-mobile-list">' + mobileLinks + '</ul></div>' +
        '</nav>' +
        '</header>';

      headerMount.querySelectorAll('[data-lang]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var next = btn.getAttribute('data-lang');
          if (next !== store.getLang()) store.setLang(next);
        });
      });

      var menuBtn = document.getElementById('mobile-menu-btn');
      var drawer = document.getElementById('mobile-nav-drawer');
      if (menuBtn && drawer) {
        menuBtn.addEventListener('click', function () {
          var open = drawer.hidden;
          drawer.hidden = !open;
          menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
          menuBtn.setAttribute('aria-label', open ? t.menuClose : t.menuOpen);
        });
      }
    }

    // Footer Mount
    var footerMount = document.getElementById('site-footer-mount');
    if (footerMount) {
      var footerNavLinks = NAV_ITEMS.map(function (item) {
        return '<li><a href="' + item.href + '">' + esc(item[lang]) + '</a></li>';
      }).join('');

      footerMount.innerHTML =
        '<footer class="site-footer">' +
        '<div class="container">' +
        '<div class="footer-top">' +
        '<div>' +
        '<h2 class="footer-col-title">' + esc(t.footerDesk) + '</h2>' +
        '<p class="footer-copy"><strong>' + esc(cfg.hospital.name[lang]) + '</strong></p>' +
        '<p class="footer-copy" style="margin-top:8px;">' + esc(cfg.hospital.location[lang]) + '</p>' +
        '<p class="footer-copy mono" style="margin-top:8px;">' + esc(cfg.hospital.contactPhone) + ' | ' + esc(cfg.hospital.contactEmail) + '</p>' +
        '</div>' +
        '<div>' +
        '<h2 class="footer-col-title">' + esc(t.footerPages) + '</h2>' +
        '<ul class="footer-links">' + footerNavLinks + '</ul>' +
        '</div>' +
        '<div>' +
        '<h2 class="footer-col-title">' + esc(t.footerCompliance) + '</h2>' +
        '<ul class="footer-links">' +
        '<li>Drugs and Cosmetics Act, 1940</li>' +
        '<li>Drugs (Prices Control) Order, 2013</li>' +
        '<li class="mono">' + esc(cfg.circularRef) + '</li>' +
        '</ul>' +
        '</div>' +
        '</div>' +
        '<div class="footer-legal" role="note">' +
        '<strong>' + esc(t.footerLegalTitle) + '</strong> ' + esc(t.footerLegalBody) +
        '</div>' +
        '<div class="footer-meta">' +
        '<p>' + esc(t.footerPrivacy) + '</p>' +
        '<p class="mono">' + esc(t.footerCircular) + '</p>' +
        '</div>' +
        '</div>' +
        '</footer>';
    }
  }

  window.PortalShell = {
    buildCrestSvg: buildCrestSvg
  };

  document.addEventListener('DOMContentLoaded', function () {
    if (window.PortalStore) {
      window.PortalStore.onLangChange(renderShell);
    }
    renderShell();
  });
})();
