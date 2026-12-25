/* Phase 5 Controller: Counter QR Poster Customizer, Bespoke Seal SVGs & A4 Print Engine */

(function () {
  'use strict';

  var posterState = {
    hospitalName: '',
    portalUrl: '',
    posterLang: 'bilingual'
  };

  var COPY = {
    en: {
      nameLabel: 'Hospital / Pharmacy Name on Poster',
      urlLabel: 'Public Portal Website URL (Encoded into QR Code)',
      urlHint: 'Enter your hospital domain to preview a custom scannable A4 counter placard live.',
      langLabel: 'Counter Poster Language Mode',
      langBilingual: 'Bilingual (English + Hindi Recommended)',
      langEn: 'English Only',
      langHi: 'Hindi Only',
      printBtn: 'Print A4 Counter Poster',
      downloadSvgBtn: 'Download Scannable QR (.SVG)',
      resetBtn: 'Reset Poster Fields',
      tipTitle: 'UP FSDA Counter Display Guidance',
      tipBody:
        'Print this placard on A4 paper, laminate it, and mount it at eye level beside the pharmacy billing counter. Test the QR code with two smartphones before final lamination so both patients and Drug Inspectors can verify details immediately.',
      mandateBar: 'MANDATORY PUBLIC DISCLOSURE | UP FSDA CIRCULAR FSDA/OC/2026-27/3208',
      headlineEn: 'Scan to Verify Drug Licence, Pharmacist & Medicine PTR / PTC Prices',
      headlineHi: 'औषधि लाइसेंस, फार्मासिस्ट एवं दवाओं के PTR / PTC मूल्य देखने हेतु स्कैन करें',
      urlLabelBox: 'Or visit directly on your phone browser (No Login Required):',
      licenceTerm: 'Licensed Counter & Drug Licences',
      updateTerm: 'Stock Refresh Schedule',
      updateVal: 'Updated Weekly (Every Wednesday) | Public Access',
      footerNote:
        'Informational transparency portal only (Not an E-Pharmacy). Prescription drugs are dispensed strictly in person against a valid doctor prescription.'
    },
    hi: {
      nameLabel: 'पोस्टर पर अस्पताल / फार्मेसी का नाम',
      urlLabel: 'सार्वजनिक वेबसाइट यूआरएल (QR कोड में एन्कोड किया जाएगा)',
      urlHint: 'अपना कस्टम A4 काउंटर पोस्टर लाइव देखने के लिए अस्पताल का डोमेन दर्ज करें।',
      langLabel: 'काउंटर पोस्टर भाषा मोड',
      langBilingual: 'द्विभाषी (अंग्रेजी + हिन्दी अनुशंसित)',
      langEn: 'केवल अंग्रेजी',
      langHi: 'केवल हिन्दी',
      printBtn: 'A4 काउंटर पोस्टर प्रिंट करें',
      downloadSvgBtn: 'स्कैन योग्य QR (.SVG) डाउनलोड करें',
      resetBtn: 'पोस्टर विवरण रीसेट करें',
      tipTitle: 'यूपी एफएसडीए काउंटर प्रदर्शन निर्देश',
      tipBody:
        'इस पोस्टर को A4 शीट पर प्रिंट व लैमिनेट कराकर बिलिंग काउंटर के सामने स्पष्ट ऊँचाई पर लगाएँ। लगाने से पहले कम से कम दो स्मार्टफोन कैमरों से QR कोड स्कैन करके जांच लें।',
      mandateBar: 'अनिवार्य सार्वजनिक प्रकटीकरण | यूपी एफएसडीए परिपत्र FSDA/OC/2026-27/3208',
      headlineEn: 'Scan to Verify Drug Licence, Pharmacist & Medicine PTR / PTC Prices',
      headlineHi: 'औषधि लाइसेंस, फार्मासिस्ट एवं दवाओं के PTR / PTC मूल्य देखने हेतु स्कैन करें',
      urlLabelBox: 'अथवा मोबाइल ब्राउज़र में सीधे खोलें (लॉगिन आवश्यक नहीं):',
      licenceTerm: 'अनुज्ञप्त काउंटर एवं औषधि लाइसेंस',
      updateTerm: 'स्टॉक अद्यतन चक्र',
      updateVal: 'साप्ताहिक अपडेट (प्रत्येक बुधवार) | सार्वजनिक पहुँच',
      footerNote:
        'केवल सूचना पारदर्शिता पोर्टल (ऑनलाइन दवा बिक्री पोर्टल नहीं)। चिकित्सक के वैध पर्चे पर काउंटर से ही दवा वितरण किया जाता है।'
    }
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* Bespoke Institutional Hospital Clinical Crest SVG (Flat Geometric Vector) */
  function buildHospitalCrestSvg() {
    return (
      '<svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<path d="M28 4L48 11V27C48 39.2 39.5 48.8 28 52C16.5 48.8 8 39.2 8 27V11L28 4Z" fill="#EDF5F4" stroke="currentColor" stroke-width="2"/>' +
      '<path d="M28 9L43 14.3V26.8C43 36.2 36.5 43.8 28 46.6C19.5 43.8 13 36.2 13 26.8V14.3L28 9Z" fill="#FFFFFF" stroke="currentColor" stroke-width="1"/>' +
      '<rect x="24.5" y="17" width="7" height="20" fill="currentColor"/>' +
      '<rect x="18" y="23.5" width="20" height="7" fill="currentColor"/>' +
      '</svg>'
    );
  }

  /* Bespoke Flat Monochrome Compliance Verification Stamp SVG */
  function buildComplianceSealSvg() {
    return (
      '<svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<circle cx="32" cy="32" r="29" stroke="currentColor" stroke-width="1.75"/>' +
      '<circle cx="32" cy="32" r="24" stroke="currentColor" stroke-width="1" stroke-dasharray="3 2"/>' +
      '<text x="32" y="24" text-anchor="middle" fill="currentColor" font-family="IBM Plex Mono, monospace" font-size="7.5" font-weight="700">UP FSDA</text>' +
      '<line x1="15" y1="28.5" x2="49" y2="28.5" stroke="currentColor" stroke-width="1"/>' +
      '<text x="32" y="37.5" text-anchor="middle" fill="currentColor" font-family="IBM Plex Mono, monospace" font-size="7" font-weight="700">CIRCULAR</text>' +
      '<text x="32" y="46" text-anchor="middle" fill="currentColor" font-family="IBM Plex Mono, monospace" font-size="7.5" font-weight="700">3208</text>' +
      '</svg>'
    );
  }

  function initDefaults() {
    var cfg = window.PHARMACY_CONFIG;
    if (!cfg) return;
    if (!posterState.hospitalName) {
      posterState.hospitalName = cfg.hospital.name.en;
    }
    if (!posterState.portalUrl) {
      posterState.portalUrl = cfg.hospital.portalUrl;
    }
  }

  function updateLivePosterOnly() {
    var lang = window.UPFSDAPortal ? window.UPFSDAPortal.getLanguage() : 'en';
    var t = COPY[lang] || COPY.en;
    var activeBranch = window.UPFSDAPortal && window.UPFSDAPortal.getActiveBranch
      ? window.UPFSDAPortal.getActiveBranch()
      : null;

    var qrHost = document.getElementById('poster-qr-frame');
    var nameNode = document.getElementById('poster-hospital-name');
    var urlNode = document.getElementById('poster-url-text');
    var licNode = document.getElementById('poster-licence-summary');
    var counterNode = document.getElementById('poster-counter-sub');
    var headEn = document.getElementById('poster-headline-en');
    var headHi = document.getElementById('poster-headline-hi');

    var safeUrl = (posterState.portalUrl || '').trim() || 'https://mohdhaziq-work.github.io/up-fsda-pharmacy-portal/';
    var safeName = (posterState.hospitalName || '').trim() || 'Sankalp Meridian Model Hospital Pharmacy';

    if (nameNode) nameNode.textContent = safeName;
    if (urlNode) urlNode.textContent = safeUrl;

    if (activeBranch) {
      if (counterNode) counterNode.textContent = activeBranch.tabLabel[lang] + ' | ' + activeBranch.counterCode;
      if (licNode) {
        licNode.textContent = activeBranch.licences
          .map(function (l) {
            return l.form + ': ' + l.number;
          })
          .join(' | ');
      }
    }

    if (headEn) {
      headEn.hidden = posterState.posterLang === 'hi';
      headEn.textContent = t.headlineEn;
    }
    if (headHi) {
      headHi.hidden = posterState.posterLang === 'en';
      headHi.textContent = t.headlineHi;
    }

    if (qrHost && window.QRCodeSVG) {
      qrHost.innerHTML = window.QRCodeSVG.toSvg(safeUrl, {
        fg: '#111C1C',
        bg: '#FFFFFF',
        quietZone: 4,
        ariaLabel: 'Scannable QR code opening ' + safeUrl
      });
    }
  }

  function downloadQrSvg() {
    if (!window.QRCodeSVG) return;
    var safeUrl = (posterState.portalUrl || '').trim() || 'https://mohdhaziq-work.github.io/up-fsda-pharmacy-portal/';
    var svg = window.QRCodeSVG.toSvg(safeUrl, {
      fg: '#111C1C',
      bg: '#FFFFFF',
      quietZone: 4,
      ariaLabel: 'UP FSDA Pharmacy Portal QR Code'
    });
    var blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'up-fsda-pharmacy-counter-qr.svg';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  function printPosterOnly() {
    document.body.classList.add('print-poster-only');
    window.print();
    setTimeout(function () {
      document.body.classList.remove('print-poster-only');
    }, 500);
  }

  function render() {
    var mount = document.getElementById('mount-counter-qr');
    if (!mount) return;
    initDefaults();

    var lang = window.UPFSDAPortal ? window.UPFSDAPortal.getLanguage() : 'en';
    var t = COPY[lang] || COPY.en;

    mount.className = 'qr-module';

    mount.innerHTML =
      '<div class="qr-grid">' +
      '<div class="qr-controls-panel">' +
      '<div class="field-group">' +
      '<label for="qr-hospital-input" class="field-label">' + escapeHtml(t.nameLabel) + '</label>' +
      '<input id="qr-hospital-input" type="text" class="field-input" value="' + escapeHtml(posterState.hospitalName) + '" maxlength="90">' +
      '</div>' +
      '<div class="field-group">' +
      '<label for="qr-url-input" class="field-label">' + escapeHtml(t.urlLabel) + '</label>' +
      '<input id="qr-url-input" type="url" class="field-input mono" value="' + escapeHtml(posterState.portalUrl) + '" maxlength="140">' +
      '<span class="sub-meta">' + escapeHtml(t.urlHint) + '</span>' +
      '</div>' +
      '<div class="field-group">' +
      '<label for="qr-lang-select" class="field-label">' + escapeHtml(t.langLabel) + '</label>' +
      '<select id="qr-lang-select" class="field-select">' +
      '<option value="bilingual"' + (posterState.posterLang === 'bilingual' ? ' selected' : '') + '>' + escapeHtml(t.langBilingual) + '</option>' +
      '<option value="en"' + (posterState.posterLang === 'en' ? ' selected' : '') + '>' + escapeHtml(t.langEn) + '</option>' +
      '<option value="hi"' + (posterState.posterLang === 'hi' ? ' selected' : '') + '>' + escapeHtml(t.langHi) + '</option>' +
      '</select>' +
      '</div>' +
      '<div class="qr-action-row">' +
      '<button type="button" id="qr-print-btn" class="btn btn-primary">' + escapeHtml(t.printBtn) + '</button>' +
      '<button type="button" id="qr-download-btn" class="btn">' + escapeHtml(t.downloadSvgBtn) + '</button>' +
      '<button type="button" id="qr-reset-btn" class="btn">' + escapeHtml(t.resetBtn) + '</button>' +
      '</div>' +
      '<div class="qr-tip-box">' +
      '<strong>' + escapeHtml(t.tipTitle) + '</strong>' +
      '<p>' + escapeHtml(t.tipBody) + '</p>' +
      '</div>' +
      '</div>' +
      '<article id="a4-poster-sheet" class="a4-poster-sheet" aria-label="Printable A4 Counter QR Placard">' +
      '<div class="poster-top-band">' +
      '<div class="poster-brand-lockup">' +
      '<div class="poster-crest">' + buildHospitalCrestSvg() + '</div>' +
      '<div>' +
      '<h3 id="poster-hospital-name" class="poster-hospital-name"></h3>' +
      '<p id="poster-counter-sub" class="poster-counter-sub"></p>' +
      '</div>' +
      '</div>' +
      '<div class="poster-seal">' + buildComplianceSealSvg() + '</div>' +
      '</div>' +
      '<div class="poster-mandate-bar mono">' + escapeHtml(t.mandateBar) + '</div>' +
      '<div class="poster-headline-block">' +
      '<p id="poster-headline-en" class="poster-headline-en"></p>' +
      '<p id="poster-headline-hi" class="poster-headline-hi" lang="hi"></p>' +
      '</div>' +
      '<div id="poster-qr-frame" class="poster-qr-frame"></div>' +
      '<div class="poster-url-box">' +
      '<p class="poster-url-label">' + escapeHtml(t.urlLabelBox) + '</p>' +
      '<p id="poster-url-text" class="poster-url-text"></p>' +
      '</div>' +
      '<dl class="poster-meta-grid">' +
      '<div class="poster-meta-item"><dt>' + escapeHtml(t.licenceTerm) + '</dt><dd id="poster-licence-summary" class="mono"></dd></div>' +
      '<div class="poster-meta-item"><dt>' + escapeHtml(t.updateTerm) + '</dt><dd>' + escapeHtml(t.updateVal) + '</dd></div>' +
      '</dl>' +
      '<p class="poster-footer-note">' + escapeHtml(t.footerNote) + '</p>' +
      '</article>' +
      '</div>';

    updateLivePosterOnly();

    var nameInput = document.getElementById('qr-hospital-input');
    if (nameInput) {
      nameInput.addEventListener('input', function (e) {
        posterState.hospitalName = e.target.value;
        updateLivePosterOnly();
      });
    }

    var urlInput = document.getElementById('qr-url-input');
    if (urlInput) {
      urlInput.addEventListener('input', function (e) {
        posterState.portalUrl = e.target.value;
        updateLivePosterOnly();
      });
    }

    var langSelect = document.getElementById('qr-lang-select');
    if (langSelect) {
      langSelect.addEventListener('change', function (e) {
        posterState.posterLang = e.target.value;
        updateLivePosterOnly();
      });
    }

    var printBtn = document.getElementById('qr-print-btn');
    if (printBtn) {
      printBtn.addEventListener('click', printPosterOnly);
    }

    var downloadBtn = document.getElementById('qr-download-btn');
    if (downloadBtn) {
      downloadBtn.addEventListener('click', downloadQrSvg);
    }

    var resetBtn = document.getElementById('qr-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        var cfg = window.PHARMACY_CONFIG;
        posterState.hospitalName = cfg ? cfg.hospital.name.en : 'Sankalp Meridian Model Hospital Pharmacy';
        posterState.portalUrl = cfg ? cfg.hospital.portalUrl : 'https://mohdhaziq-work.github.io/up-fsda-pharmacy-portal/';
        posterState.posterLang = 'bilingual';
        render();
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (window.UPFSDAPortal) {
      window.UPFSDAPortal.onLanguageChange(render);
      if (window.UPFSDAPortal.onBranchChange) {
        window.UPFSDAPortal.onBranchChange(updateLivePosterOnly);
      }
    }
    render();
  });
})();
