/* Shared Cross-Page State Store (localStorage-backed)
 * Keeps language, branch, live medicine stock, last-updated timestamp, audit log,
 * and checklist synchronized seamlessly across all 5 pages.
 */

(function () {
  'use strict';

  var KEYS = {
    lang: 'upfsda_v2_lang',
    branch: 'upfsda_v2_branch',
    stock: 'upfsda_v2_stock',
    updated: 'upfsda_v2_updated',
    audit: 'upfsda_v2_audit',
    checklist: 'upfsda_v2_checklist'
  };

  var DEFAULT_AUDIT = [
    {
      dateEn: '02 Dec 2026, 09:30 IST',
      dateHi: '02 दिसम्बर 2026, 09:30 IST',
      officerEn: 'Arvind Mishra (Chief Pharmacist, Specimen)',
      officerHi: 'अरविन्द मिश्रा (मुख्य फार्मासिस्ट, नमूना)',
      source: 'marg-erp-weekly-export-2026-12-02.csv',
      summaryEn: '48 active SKUs verified | 3 price revisions, 1 out-of-stock flagged',
      summaryHi: '48 सक्रिय दवाइयाँ सत्यापित | 3 मूल्य संशोधन, 1 अनुपलब्ध चिह्नित'
    },
    {
      dateEn: '25 Nov 2026, 09:15 IST',
      dateHi: '25 नवम्बर 2026, 09:15 IST',
      officerEn: 'Arvind Mishra (Chief Pharmacist, Specimen)',
      officerHi: 'अरविन्द मिश्रा (मुख्य फार्मासिस्ट, नमूना)',
      source: 'marg-erp-weekly-export-2026-11-25.csv',
      summaryEn: '48 active SKUs verified | 2 ICU antibiotic prices reduced',
      summaryHi: '48 सक्रिय दवाइयाँ सत्यापित | 2 आईसीयू एंटीबायोटिक मूल्य कम किए गए'
    },
    {
      dateEn: '18 Nov 2026, 09:40 IST',
      dateHi: '18 नवम्बर 2026, 09:40 IST',
      officerEn: 'Neha Srivastava (IPD Pharmacist, Specimen)',
      officerHi: 'नेहा श्रीवास्तव (आईपीडी फार्मासिस्ट, नमूना)',
      source: 'busy-stock-ptr-ptc-2026-11-18.csv',
      summaryEn: '46 active SKUs verified | 4 surgical consumables added',
      summaryHi: '46 सक्रिय दवाइयाँ सत्यापित | 4 सर्जिकल सामग्री जोड़ी गईं'
    },
    {
      dateEn: '11 Nov 2026, 10:05 IST',
      dateHi: '11 नवम्बर 2026, 10:05 IST',
      officerEn: 'Arvind Mishra (Chief Pharmacist, Specimen)',
      officerHi: 'अरविन्द मिश्रा (मुख्य फार्मासिस्ट, नमूना)',
      source: 'initial-fsda-baseline-2026-11-11.csv',
      summaryEn: '42 baseline hospital medicines published under Circular FSDA/OC/2026-27/3208',
      summaryHi: 'परिपत्र FSDA/OC/2026-27/3208 के अंतर्गत 42 मूल दवाइयाँ प्रकाशित'
    }
  ];

  var DEFAULT_CHECKLIST = {
    'chk-public-domain': true,
    'chk-licence-match': true,
    'chk-pharmacists': true,
    'chk-ptr-ptc': true,
    'chk-weekly-stock': true,
    'chk-privacy': true,
    'chk-non-epharmacy': true
  };

  var langListeners = [];

  function readJson(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      if (raw) return JSON.parse(raw);
    } catch (err) {
      // Ignore storage errors
    }
    return fallback;
  }

  function writeJson(key, val) {
    try {
      window.localStorage.setItem(key, JSON.stringify(val));
    } catch (err) {
      // Ignore storage errors
    }
  }

  function getLang() {
    try {
      var v = window.localStorage.getItem(KEYS.lang);
      if (v === 'en' || v === 'hi') return v;
    } catch (err) {
      // Ignore
    }
    return 'en';
  }

  function setLang(next) {
    if (next !== 'en' && next !== 'hi') return;
    try {
      window.localStorage.setItem(KEYS.lang, next);
    } catch (err) {
      // Ignore
    }
    document.documentElement.setAttribute('lang', next);
    langListeners.forEach(function (fn) {
      try {
        fn(next);
      } catch (err) {
        // Ignore subscriber error
      }
    });
  }

  function getBranchId() {
    try {
      var id = window.localStorage.getItem(KEYS.branch);
      if (id === 'ipd' || id === 'opd') return id;
    } catch (err) {
      // Ignore
    }
    return 'ipd';
  }

  function setBranchId(id) {
    if (id !== 'ipd' && id !== 'opd') return;
    try {
      window.localStorage.setItem(KEYS.branch, id);
    } catch (err) {
      // Ignore
    }
  }

  function getActiveBranch() {
    var list = window.PHARMACY_BRANCHES || [];
    var id = getBranchId();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return list[0] || null;
  }

  function getStock() {
    var saved = readJson(KEYS.stock, null);
    if (Array.isArray(saved) && saved.length > 0) return saved;
    return (window.INITIAL_MEDICINE_STOCK || []).map(function (item) {
      return Object.assign({}, item);
    });
  }

  function mergeStock(incomingRows) {
    var current = getStock();
    var bySku = {};
    current.forEach(function (it, idx) {
      bySku[it.sku.toUpperCase()] = idx;
    });
    var added = 0;
    var updated = 0;
    incomingRows.forEach(function (row) {
      var key = row.sku.toUpperCase();
      if (bySku[key] !== undefined) {
        current[bySku[key]] = Object.assign({}, current[bySku[key]], row);
        updated++;
      } else {
        current.push(Object.assign({}, row));
        bySku[key] = current.length - 1;
        added++;
      }
    });
    writeJson(KEYS.stock, current);
    return { added: added, updated: updated, total: current.length };
  }

  function getLastUpdated() {
    var cfg = window.PHARMACY_CONFIG;
    var fallback = cfg
      ? {
          iso: cfg.schedule.lastUpdatedIso,
          en: cfg.schedule.lastUpdatedDisplay.en,
          hi: cfg.schedule.lastUpdatedDisplay.hi
        }
      : { iso: '2026-12-02T09:30:00+05:30', en: '02 Dec 2026, 09:30 IST', hi: '02 दिसम्बर 2026, 09:30 IST' };
    return readJson(KEYS.updated, fallback);
  }

  function setLastUpdated(obj) {
    writeJson(KEYS.updated, obj);
  }

  function getAuditLog() {
    var saved = readJson(KEYS.audit, null);
    if (Array.isArray(saved) && saved.length > 0) return saved;
    return DEFAULT_AUDIT.slice();
  }

  function prependAudit(entry) {
    var list = getAuditLog();
    list.unshift(entry);
    writeJson(KEYS.audit, list);
  }

  function resetPortalData() {
    try {
      window.localStorage.removeItem(KEYS.stock);
      window.localStorage.removeItem(KEYS.updated);
      window.localStorage.removeItem(KEYS.audit);
    } catch (err) {
      // Ignore
    }
  }

  function getChecklist() {
    return readJson(KEYS.checklist, Object.assign({}, DEFAULT_CHECKLIST));
  }

  function saveChecklist(map) {
    writeJson(KEYS.checklist, map);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  window.PortalStore = {
    getLang: getLang,
    setLang: setLang,
    onLangChange: function (fn) {
      if (typeof fn === 'function') langListeners.push(fn);
    },
    getBranchId: getBranchId,
    setBranchId: setBranchId,
    getActiveBranch: getActiveBranch,
    getStock: getStock,
    mergeStock: mergeStock,
    getLastUpdated: getLastUpdated,
    setLastUpdated: setLastUpdated,
    getAuditLog: getAuditLog,
    prependAudit: prependAudit,
    resetPortalData: resetPortalData,
    getChecklist: getChecklist,
    saveChecklist: saveChecklist,
    escapeHtml: escapeHtml
  };
})();
