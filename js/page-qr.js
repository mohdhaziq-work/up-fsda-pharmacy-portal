/* Page 4: Dedicated Billing Counter QR Studio & Printable A4 Placard */

(function () {
  'use strict';

  var state = {
    name: '',
    url: '',
    posterLang: 'bilingual'
  };

  var COPY = {
    en: {
      kicker: 'Mandatory Counter Display (UP FSDA Circular 3208)',
      title: 'Billing Counter QR & Printable A4 Poster',
      lead: 'Customize the hospital name and domain URL, test the scannable ISO-18004 QR code on your smartphone, and print a single-page bilingual A4 counter placard.',
      branchLabel: 'Pharmacy Counter on Poster',
      nameLabel: 'Hospital / Pharmacy Name',
      urlLabel: 'Public Portal Website URL (Encoded into QR)',
      langLabel: 'Poster Language',
      bilingual: 'Bilingual (English + Hindi Recommended)',
      enOnly: 'English Only',
      hiOnly: 'Hindi Only',
      printBtn: 'Print A4 Counter Poster',
      svgBtn: 'Download Scannable QR (.SVG)',
      resetBtn: 'Reset Defaults',
      tipTitle: 'Before Lamination',
      tipBody:
        'Test scanning this QR code with two smartphones before printing final counter copies. Mount prominently at the billing counter where patients pay.',
      bar: 'MANDATORY PUBLIC DISCLOSURE | UP FSDA CIRCULAR FSDA/OC/2026-27/3208',
      headEn: 'Scan to Verify Drug Licence, Pharmacist & Medicine PTR / PTC Prices',
      headHi: 'औषधि लाइसेंस, फार्मासिस्ट एवं दवाओं के PTR / PTC मूल्य देखने हेतु स्कैन करें',
      urlPrompt: 'Or open directly in any mobile browser (No Login Required):',
      licTerm: 'Active Drug Licences',
      cycleTerm: 'Stock Refresh Schedule',
      cycleVal: 'Updated Weekly (Every Wednesday)',
      footer: 'Informational disclosure portal only (Not an E-Pharmacy). Prescription medicines dispensed strictly at counter.'
    },
    hi: {
      kicker: 'अनिवार्य काउंटर प्रदर्शन (यूपी एफएसडीए परिपत्र 3208)',
      title: 'बिलिंग काउंटर QR एवं प्रिंट योग्य A4 पोस्टर',
      lead: 'अस्पताल का नाम और वेबसाइट यूआरएल बदलकर लाइव स्कैन योग्य QR कोड जांचें और काउंटर के लिए एक-पृष्ठ द्विभाषी A4 पोस्टर प्रिंट करें।',
      branchLabel: 'पोस्टर हेतु फार्मेसी काउंटर',
      nameLabel: 'अस्पताल / फार्मेसी का नाम',
      urlLabel: 'सार्वजनिक वेबसाइट यूआरएल (QR में एन्कोड)',
      langLabel: 'पोस्टर भाषा',
      bilingual: 'द्विभाषी (अंग्रेजी + हिन्दी अनुशंसित)',
      enOnly: 'केवल अंग्रेजी',
      hiOnly: 'केवल हिन्दी',
      printBtn: 'A4 काउंटर पोस्टर प्रिंट करें',
      svgBtn: 'स्कैन योग्य QR (.SVG) डाउनलोड करें',
      resetBtn: 'रीसेट करें',
      tipTitle: 'लैमिनेशन से पहले जांच',
      tipBody:
        'अंतिम कॉपी लगाने से पहले दो स्मार्टफोन कैमरों से इस QR कोड को स्कैन करके अवश्य जांच लें और बिलिंग काउंटर के सामने लगाएँ।',
      bar: 'अनिवार्य सार्वजनिक प्रकटीकरण | यूपी एफएसडीए परिपत्र FSDA/OC/2026-27/3208',
      headEn: 'Scan to Verify Drug Licence, Pharmacist & Medicine PTR / PTC Prices',
      headHi: 'औषधि लाइसेंस, फार्मासिस्ट एवं दवाओं के PTR / PTC मूल्य देखने हेतु स्कैन करें',
      urlPrompt: 'अथवा मोबाइल ब्राउज़र में सीधे खोलें (लॉगिन आवश्यक नहीं):',
      licTerm: 'सक्रिय औषधि लाइसेंस',
      cycleTerm: 'स्टॉक अद्यतन चक्र',
      cycleVal: 'साप्ताहिक अपडेट (प्रत्येक बुधवार)',
      footer: 'केवल सूचना पारदर्शिता पोर्टल (ऑनलाइन बिक्री पोर्टल नहीं)। वैध पर्चे पर काउंटर से ही दवा वितरण।'
    }
  };

  function sealSvg() {
    return (
      '<svg width="60" height="60" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<circle cx="32" cy="32" r="29" stroke="#0F5149" stroke-width="1.75"/>' +
      '<circle cx="32" cy="32" r="24" stroke="#0F5149" stroke-width="1" stroke-dasharray="3 2"/>' +
      '<text x="32" y="24" text-anchor="middle" fill="#0F5149" font-family="IBM Plex Mono, monospace" font-size="7.5" font-weight="700">UP FSDA</text>' +
      '<line x1="15" y1="28.5" x2="49" y2="28.5" stroke="#0F5149" stroke-width="1"/>' +
      '<text x="32" y="37.5" text-anchor="middle" fill="#0F5149" font-family="IBM Plex Mono, monospace" font-size="7" font-weight="700">CIRCULAR</text>' +
      '<text x="32" y="46" text-anchor="middle" fill="#0F5149" font-family="IBM Plex Mono, monospace" font-size="7.5" font-weight="700">3208</text>' +
      '</svg>'
    );
  }

  function updatePoster() {
    var store = window.PortalStore;
    var lang = store.getLang();
    var t = COPY[lang] || COPY.en;
    var branch = store.getActiveBranch();
    var safeUrl = (state.url || '').trim() || 'https://mohdhaziq-work.github.io/up-fsda-pharmacy-portal/';
    var safeName = (state.name || '').trim() || 'Sankalp Meridian Model Hospital Pharmacy';

    var n = document.getElementById('a4-name');
    var u = document.getElementById('a4-url');
    var sub = document.getElementById('a4-sub');
    var lic = document.getElementById('a4-lic');
    var hEn = document.getElementById('a4-head-en');
    var hHi = document.getElementById('a4-head-hi');
    var qrHost = document.getElementById('a4-qr-box');

    if (n) n.textContent = safeName;
    if (u) u.textContent = safeUrl;
    if (branch) {
      if (sub) sub.textContent = branch.tabLabel[lang] + ' | ' + branch.counterCode;
      if (lic) lic.textContent = branch.licences.map(function (l) { return l.form + ': ' + l.number; }).join(' | ');
    }
    if (hEn) { hEn.hidden = state.posterLang === 'hi'; hEn.textContent = t.headEn; }
    if (hHi) { hHi.hidden = state.posterLang === 'en'; hHi.textContent = t.headHi; }
    if (qrHost && window.QRCodeSVG) {
      qrHost.innerHTML = window.QRCodeSVG.toSvg(safeUrl, {
        fg: '#14211F',
        bg: '#FFFFFF',
        quietZone: 4,
        ariaLabel: 'Scannable QR code for ' + safeUrl
      });
    }
  }

  function render() {
    var root = document.getElementById('page-qr-root');
    var store = window.PortalStore;
    var cfg = window.PHARMACY_CONFIG;
    if (!root || !store || !cfg) return;

    if (!state.name) state.name = cfg.hospital.name.en;
    if (!state.url) state.url = cfg.hospital.portalUrl;

    var lang = store.getLang();
    var t = COPY[lang] || COPY.en;
    var esc = store.escapeHtml;
    var activeBranch = store.getActiveBranch();

    var branchOpts = (window.PHARMACY_BRANCHES || [])
      .map(function (b) {
        return '<option value="' + esc(b.id) + '"' + (activeBranch && b.id === activeBranch.id ? ' selected' : '') + '>' + esc(b.tabLabel[lang]) + '</option>';
      })
      .join('');

    var crest = window.PortalShell ? window.PortalShell.buildCrestSvg(52) : '';

    root.innerHTML =
      '<section class="page-header">' +
      '<div class="container">' +
      '<p class="page-kicker">' + esc(t.kicker) + '</p>' +
      '<h1 class="page-title">' + esc(t.title) + '</h1>' +
      '<p class="page-lead">' + esc(t.lead) + '</p>' +
      '</div>' +
      '</section>' +
      '<div class="container page-body">' +
      '<div class="qr-studio">' +
      '<div class="panel qr-form-stack">' +
      '<div class="field"><label for="qr-branch" class="field-label">' + esc(t.branchLabel) + '</label>' +
      '<select id="qr-branch" class="select">' + branchOpts + '</select></div>' +
      '<div class="field"><label for="qr-name" class="field-label">' + esc(t.nameLabel) + '</label>' +
      '<input id="qr-name" type="text" class="input" value="' + esc(state.name) + '" maxlength="90"></div>' +
      '<div class="field"><label for="qr-url" class="field-label">' + esc(t.urlLabel) + '</label>' +
      '<input id="qr-url" type="url" class="input mono" value="' + esc(state.url) + '" maxlength="140"></div>' +
      '<div class="field"><label for="qr-lang" class="field-label">' + esc(t.langLabel) + '</label>' +
      '<select id="qr-lang" class="select">' +
      '<option value="bilingual"' + (state.posterLang === 'bilingual' ? ' selected' : '') + '>' + esc(t.bilingual) + '</option>' +
      '<option value="en"' + (state.posterLang === 'en' ? ' selected' : '') + '>' + esc(t.enOnly) + '</option>' +
      '<option value="hi"' + (state.posterLang === 'hi' ? ' selected' : '') + '>' + esc(t.hiOnly) + '</option>' +
      '</select></div>' +
      '<div class="btn-group">' +
      '<button type="button" id="qr-print" class="btn btn-primary">' + esc(t.printBtn) + '</button>' +
      '<button type="button" id="qr-svg" class="btn">' + esc(t.svgBtn) + '</button>' +
      '<button type="button" id="qr-reset" class="btn">' + esc(t.resetBtn) + '</button>' +
      '</div>' +
      '<div class="note-strip" style="margin-top:8px;"><strong>' + esc(t.tipTitle) + ':</strong> ' + esc(t.tipBody) + '</div>' +
      '</div>' +
      '<article id="a4-sheet" class="a4-sheet" aria-label="Printable A4 Counter Placard">' +
      '<div class="a4-head">' +
      '<div class="a4-lockup">' +
      '<div style="color:var(--brand);flex-shrink:0;">' + crest + '</div>' +
      '<div>' +
      '<h2 id="a4-name" style="font-size:1.1875rem;"></h2>' +
      '<p id="a4-sub" style="font-size:0.75rem;font-weight:600;color:var(--brand);margin-top:4px;"></p>' +
      '</div>' +
      '</div>' +
      '<div style="flex-shrink:0;">' + sealSvg() + '</div>' +
      '</div>' +
      '<div class="a4-bar mono">' + esc(t.bar) + '</div>' +
      '<div style="text-align:center;">' +
      '<p id="a4-head-en" style="font-family:var(--font-serif);font-size:1.25rem;font-weight:700;"></p>' +
      '<p id="a4-head-hi" style="font-size:0.9375rem;font-weight:600;color:var(--ink-body);margin-top:4px;" lang="hi"></p>' +
      '</div>' +
      '<div id="a4-qr-box" class="a4-qr-box"></div>' +
      '<div class="a4-url-card">' +
      '<p style="font-size:0.75rem;color:var(--ink-muted);margin-bottom:4px;">' + esc(t.urlPrompt) + '</p>' +
      '<p id="a4-url" class="mono" style="font-size:0.875rem;font-weight:700;color:var(--brand);word-break:break-all;"></p>' +
      '</div>' +
      '<dl class="a4-meta-grid">' +
      '<div><dt style="color:var(--ink-muted);font-weight:600;">' + esc(t.licTerm) + '</dt><dd id="a4-lic" class="mono" style="font-weight:600;margin-top:4px;"></dd></div>' +
      '<div><dt style="color:var(--ink-muted);font-weight:600;">' + esc(t.cycleTerm) + '</dt><dd style="font-weight:600;margin-top:4px;">' + esc(t.cycleVal) + '</dd></div>' +
      '</dl>' +
      '<p style="text-align:center;font-size:0.75rem;color:var(--ink-muted);padding-top:12px;border-top:1px solid var(--line);">' + esc(t.footer) + '</p>' +
      '</article>' +
      '</div>' +
      '</div>';

    updatePoster();

    document.getElementById('qr-branch').addEventListener('change', function (e) {
      store.setBranchId(e.target.value);
      updatePoster();
    });
    document.getElementById('qr-name').addEventListener('input', function (e) {
      state.name = e.target.value;
      updatePoster();
    });
    document.getElementById('qr-url').addEventListener('input', function (e) {
      state.url = e.target.value;
      updatePoster();
    });
    document.getElementById('qr-lang').addEventListener('change', function (e) {
      state.posterLang = e.target.value;
      updatePoster();
    });
    document.getElementById('qr-print').addEventListener('click', function () {
      document.body.classList.add('print-poster-only');
      window.print();
      setTimeout(function () { document.body.classList.remove('print-poster-only'); }, 500);
    });
    document.getElementById('qr-svg').addEventListener('click', function () {
      if (!window.QRCodeSVG) return;
      var safeUrl = (state.url || '').trim() || cfg.hospital.portalUrl;
      var svg = window.QRCodeSVG.toSvg(safeUrl, { fg: '#14211F', bg: '#FFFFFF', quietZone: 4 });
      var blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'up-fsda-counter-qr.svg';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    });
    document.getElementById('qr-reset').addEventListener('click', function () {
      state.name = cfg.hospital.name.en;
      state.url = cfg.hospital.portalUrl;
      state.posterLang = 'bilingual';
      render();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (window.PortalStore) window.PortalStore.onLangChange(render);
    render();
  });
})();
