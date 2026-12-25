/* Phase 1 Core Controller: Config Hydration, Bilingual Engine, Circular Drawer & Sticky Nav */

(function () {
  'use strict';

  var STORAGE_KEY = 'up_fsda_portal_lang';
  var state = {
    lang: 'en',
    listeners: []
  };

  function getStoredLanguage() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'hi') {
        return saved;
      }
    } catch (err) {
      // Ignore storage errors in restricted browsing modes
    }
    return 'en';
  }

  function saveLanguage(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (err) {
      // Ignore storage errors in restricted browsing modes
    }
  }

  function hydrateConfigFields(lang) {
    var cfg = window.PHARMACY_CONFIG;
    if (!cfg) return;

    var mappings = {
      'hospital-category': cfg.hospital.category[lang],
      'hospital-name': cfg.hospital.name[lang],
      'hospital-location': cfg.hospital.location[lang],
      'circular-ref': cfg.circularRef,
      'last-updated-display': cfg.schedule.lastUpdatedDisplay[lang],
      'last-updated-officer': cfg.schedule.responsibleOfficer[lang],
      'next-update-display': cfg.schedule.nextUpdateDisplay[lang],
      'footer-premises-name': cfg.hospital.name[lang],
      'footer-premises-address': cfg.hospital.location[lang],
      'footer-authority-name': cfg.stateAuthority[lang],
      'footer-contact-phone': cfg.hospital.contactPhone,
      'footer-contact-email': cfg.hospital.contactEmail,
      'footer-portal-url': cfg.hospital.portalUrl
    };

    Object.keys(mappings).forEach(function (key) {
      var nodes = document.querySelectorAll('[data-config="' + key + '"]');
      nodes.forEach(function (el) {
        el.textContent = mappings[key];
      });
    });

    var lastUpdatedTime = document.querySelector('[data-config-datetime="last-updated"]');
    if (lastUpdatedTime) {
      lastUpdatedTime.setAttribute('datetime', cfg.schedule.lastUpdatedIso);
    }
  }

  function applyTranslations(lang, announce) {
    var dict = window.PORTAL_I18N && window.PORTAL_I18N[lang];
    if (!dict) return;

    state.lang = lang;
    document.documentElement.setAttribute('lang', lang);

    // Simple text elements
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (typeof dict[key] === 'string') {
        el.textContent = dict[key];
      }
    });

    // Aria-label translations
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (typeof dict[key] === 'string') {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    // List translations
    document.querySelectorAll('[data-i18n-list]').forEach(function (listEl) {
      var key = listEl.getAttribute('data-i18n-list');
      var items = dict[key];
      if (!Array.isArray(items)) return;

      listEl.textContent = '';
      items.forEach(function (text) {
        var li = document.createElement('li');
        li.textContent = text;
        listEl.appendChild(li);
      });
    });

    // Update language buttons
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      var isActive = btn.getAttribute('data-lang-btn') === lang;
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    // Sync circular toggle label with current expanded state
    var toggleBtn = document.getElementById('circular-toggle-btn');
    if (toggleBtn) {
      var isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      toggleBtn.textContent = isExpanded ? dict.circularBtnHide : dict.circularBtnShow;
    }

    // Hydrate bilingual hospital config values
    hydrateConfigFields(lang);

    // Screen reader live announcement when user clicks switcher
    if (announce) {
      var announcer = document.getElementById('portal-live-region');
      if (announcer && dict.langSwitched) {
        announcer.textContent = dict.langSwitched;
      }
    }

    // Notify Phase 2-5 modules registered on UPFSDAPortal
    state.listeners.forEach(function (fn) {
      try {
        fn(lang, dict);
      } catch (err) {
        // Keep core rendering resilient if a child module throws
      }
    });
  }

  function bindLanguageSwitch() {
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var nextLang = btn.getAttribute('data-lang-btn');
        if (nextLang !== 'en' && nextLang !== 'hi') return;
        if (nextLang === state.lang) return;
        saveLanguage(nextLang);
        applyTranslations(nextLang, true);
      });
    });
  }

  function bindCircularDrawer() {
    var toggleBtn = document.getElementById('circular-toggle-btn');
    var closeBtn = document.getElementById('circular-close-btn');
    var drawer = document.getElementById('circular-drawer');
    if (!toggleBtn || !drawer) return;

    function setOpen(open) {
      var dict = window.PORTAL_I18N[state.lang];
      drawer.hidden = !open;
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (dict) {
        toggleBtn.textContent = open ? dict.circularBtnHide : dict.circularBtnShow;
      }
    }

    toggleBtn.addEventListener('click', function () {
      var isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        setOpen(false);
        toggleBtn.focus();
      });
    }

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !drawer.hidden) {
        setOpen(false);
        toggleBtn.focus();
      }
    });
  }

  function bindSectionNavigation() {
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.section-nav-link'));
    if (!navLinks.length) return;

    function setActiveLink(id) {
      navLinks.forEach(function (link) {
        var matches = link.getAttribute('href') === '#' + id;
        link.classList.toggle('is-active', matches);
        if (matches) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        var href = link.getAttribute('href') || '';
        if (href.charAt(0) === '#') {
          setActiveLink(href.slice(1));
        }
      });
    });

    if ('IntersectionObserver' in window) {
      var sections = navLinks
        .map(function (link) {
          var href = link.getAttribute('href') || '';
          return href.charAt(0) === '#' ? document.getElementById(href.slice(1)) : null;
        })
        .filter(Boolean);

      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              setActiveLink(entry.target.id);
            }
          });
        },
        {
          rootMargin: '-20% 0px -65% 0px',
          threshold: 0
        }
      );

      sections.forEach(function (section) {
        observer.observe(section);
      });
    }
  }

  // Public namespace for Phase 2 to Phase 5 modules
  window.UPFSDAPortal = {
    getLanguage: function () {
      return state.lang;
    },
    onLanguageChange: function (callback) {
      if (typeof callback === 'function') {
        state.listeners.push(callback);
      }
    },
    setLastUpdated: function (isoString, displayEn, displayHi) {
      if (!window.PHARMACY_CONFIG) return;
      window.PHARMACY_CONFIG.schedule.lastUpdatedIso = isoString;
      window.PHARMACY_CONFIG.schedule.lastUpdatedDisplay.en = displayEn;
      window.PHARMACY_CONFIG.schedule.lastUpdatedDisplay.hi = displayHi;
      hydrateConfigFields(state.lang);
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    bindLanguageSwitch();
    bindCircularDrawer();
    bindSectionNavigation();
    applyTranslations(getStoredLanguage(), false);
  });
})();
