/* Phase 5 Controller: Interactive 8-Point UP FSDA Drug Inspector Readiness Checklist */

(function () {
  'use strict';

  var STORAGE_KEY = 'up_fsda_checklist_v1';

  var ITEMS = [
    {
      id: 'chk-public-domain',
      href: '#main-content',
      title: {
        en: '1. Independent Public Website (No Login, Not a Social Media Page)',
        hi: '1. स्वतंत्र सार्वजनिक वेबसाइट (लॉगिन रहित, सोशल मीडिया पेज नहीं)'
      },
      desc: {
        en: 'Hosted on the hospital or pharmacy own domain so any patient or Drug Inspector can open it directly without registering.',
        hi: 'अस्पताल या फार्मेसी के अपने डोमेन पर संचालित ताकि रोगी या औषधि निरीक्षक बिना पंजीकरण इसे खोल सकें।'
      }
    },
    {
      id: 'chk-licence-match',
      href: '#licence-pharmacists',
      title: {
        en: '2. Exact Form 20 & Form 21 Drug Licences & Premises Address',
        hi: '2. सटीक फॉर्म 20 व फॉर्म 21 औषधि लाइसेंस एवं परिसर का पता'
      },
      desc: {
        en: 'Firm name, licence holder particulars, validity dates, and counter-specific address match the original UP FSDA licence papers verbatim.',
        hi: 'फर्म का नाम, लाइसेंस धारक विवरण, वैधता तिथि और काउंटर का पता मूल यूपी एफएसडीए लाइसेंस के पूर्णतः अनुरूप हैं।'
      }
    },
    {
      id: 'chk-pharmacists',
      href: '#licence-pharmacists',
      title: {
        en: '3. Shift-Wise Registered Pharmacists with UPPC Reg. No. & Consent Photo',
        hi: '3. शिफ्ट के अनुसार पंजीकृत फार्मासिस्ट (यूपीपीसी संख्या व सहमति फोटो सहित)'
      },
      desc: {
        en: 'All day, evening, and night shift pharmacists are listed with valid UP Pharmacy Council registration numbers and consent-approved portraits.',
        hi: 'सभी शिफ्टों के फार्मासिस्ट वैध यूपी फार्मेसी काउंसिल पंजीकरण संख्या और सहमति प्राप्त फोटो के साथ सूचीबद्ध हैं।'
      }
    },
    {
      id: 'chk-ptr-ptc',
      href: '#stock-pricing',
      title: {
        en: '4. Hospital PTR & PTC Price Ledger with Manufacturer, Brand & Generic Salt',
        hi: '4. अस्पताल PTR एवं PTC मूल्य सूची (निर्माता, ब्रांड व जेनेरिक सॉल्ट सहित)'
      },
      desc: {
        en: 'Every hospital and in-patient medicine lists manufacturer, brand name, generic salt composition, Price to Retailer (PTR), and Price to Consumer (PTC).',
        hi: 'प्रत्येक अस्पताल दवा का निर्माता, ब्रांड नाम, जेनेरिक सॉल्ट, क्रय मूल्य (PTR) तथा रोगी मूल्य (PTC) प्रदर्शित है।'
      }
    },
    {
      id: 'chk-weekly-stock',
      href: '#staff-upload',
      title: {
        en: '5. Weekly Stock Refresh Cadence & Visible Last-Updated Timestamp',
        hi: '5. साप्ताहिक स्टॉक अपडेट नियम एवं अंतिम अपडेट दिनांक प्रदर्शन'
      },
      desc: {
        en: 'A fixed weekly update day and responsible pharmacist are assigned, with the latest update timestamp clearly printed at the top of the portal.',
        hi: 'एक निश्चित साप्ताहिक दिन और उत्तरदायी फार्मासिस्ट तय हैं तथा अंतिम अपडेट समय पोर्टल के शीर्ष पर स्पष्ट दिखता है।'
      }
    },
    {
      id: 'chk-counter-qr',
      href: '#counter-qr',
      title: {
        en: '6. Printed A4 Counter QR Code & Readable URL Tested on Two Phones',
        hi: '6. बिलिंग काउंटर पर प्रिंटेड A4 QR कोड व पठनीय URL (2 फोन से परीक्षित)'
      },
      desc: {
        en: 'Laminated A4 placard with scannable QR code and readable website address is mounted prominently where patients pay.',
        hi: 'स्कैन योग्य QR कोड और पठनीय वेबसाइट पते वाला लैमिनेटेड A4 पोस्टर बिलिंग काउंटर पर स्पष्ट स्थान पर लगा है।'
      }
    },
    {
      id: 'chk-privacy',
      href: '#licence-pharmacists',
      title: {
        en: '7. Zero Sensitive Personal IDs Published (Privacy Safeguard)',
        hi: '7. गोपनीयता सुरक्षा (कोई आधार, पैन या निजी पता प्रकाशित नहीं)'
      },
      desc: {
        en: 'Confirmed that no Aadhaar number, PAN, pharmacist residential address, or patient medical data appears anywhere on the public site.',
        hi: 'सुनिश्चित किया गया है कि किसी का आधार, पैन, निजी घर का पता या रोगी का विवरण सार्वजनिक पृष्ठ पर नहीं है।'
      }
    },
    {
      id: 'chk-non-epharmacy',
      href: '#footer-notice-heading',
      title: {
        en: '8. Informational-Only Notice Published (Not an E-Pharmacy Store)',
        hi: '8. केवल सूचना पोर्टल की घोषणा (ऑनलाइन दवा बिक्री पोर्टल नहीं)'
      },
      desc: {
        en: 'Footer clearly states the portal is for UP FSDA transparency only and does not process online sales or doorstep delivery of prescription drugs.',
        hi: 'फुटर में स्पष्ट घोषणा है कि यह पोर्टल केवल यूपी एफएसडीए पारदर्शिता हेतु है और ऑनलाइन दवा बिक्री नहीं करता।'
      }
    }
  ];

  function loadCheckedMap() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch (err) {
      // Ignore storage error
    }
    return {
      'chk-public-domain': true,
      'chk-licence-match': true,
      'chk-pharmacists': true,
      'chk-ptr-ptc': true,
      'chk-weekly-stock': true,
      'chk-privacy': true,
      'chk-non-epharmacy': true
    };
  }

  function saveCheckedMap(map) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    } catch (err) {
      // Ignore storage error
    }
  }

  var checkedMap = loadCheckedMap();

  var COPY = {
    en: {
      verifiedLabel: 'Inspection Readiness:',
      of: 'of',
      itemsVerified: 'statutory checks verified',
      markAll: 'Mark All 8 Verified',
      reset: 'Reset Checklist',
      jumpVerify: 'Inspect Section'
    },
    hi: {
      verifiedLabel: 'निरीक्षण तैयारी स्थिति:',
      of: 'में से',
      itemsVerified: 'वैधानिक बिंदु सत्यापित',
      markAll: 'सभी 8 सत्यापित करें',
      reset: 'सूची रीसेट करें',
      jumpVerify: 'अनुभाग देखें'
    }
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function render() {
    var mount = document.getElementById('mount-inspection-checklist');
    if (!mount) return;

    var lang = window.UPFSDAPortal ? window.UPFSDAPortal.getLanguage() : 'en';
    var t = COPY[lang] || COPY.en;

    var count = 0;
    ITEMS.forEach(function (it) {
      if (checkedMap[it.id]) count++;
    });
    var pct = Math.round((count / ITEMS.length) * 100);

    mount.className = 'checklist-module';

    var listHtml = ITEMS.map(function (it) {
      var isChecked = Boolean(checkedMap[it.id]);
      return (
        '<li class="checklist-item' + (isChecked ? ' is-checked' : '') + '">' +
        '<label class="checklist-label">' +
        '<input type="checkbox" data-check-id="' + escapeHtml(it.id) + '"' + (isChecked ? ' checked' : '') + '>' +
        '<span>' +
        '<span class="checklist-item-title">' + escapeHtml(it.title[lang]) + '</span>' +
        '<span class="checklist-item-desc">' + escapeHtml(it.desc[lang]) + '</span>' +
        '</span>' +
        '</label>' +
        '<a class="checklist-jump" href="' + escapeHtml(it.href) + '">' + escapeHtml(t.jumpVerify) + '</a>' +
        '</li>'
      );
    }).join('');

    mount.innerHTML =
      '<div class="checklist-summary">' +
      '<div class="checklist-score">' +
      '<p class="checklist-score-text">' +
      escapeHtml(t.verifiedLabel) + ' <span class="mono">' + count + ' / ' + ITEMS.length + '</span> (' + pct + '%) ' + escapeHtml(t.itemsVerified) +
      '</p>' +
      '<div class="checklist-bar-track" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100">' +
      '<div class="checklist-bar-fill" style="width:' + pct + '%;"></div>' +
      '</div>' +
      '</div>' +
      '<div class="stock-actions-row">' +
      '<button type="button" id="chk-all-btn" class="btn btn-small">' + escapeHtml(t.markAll) + '</button>' +
      '<button type="button" id="chk-reset-btn" class="btn btn-small">' + escapeHtml(t.reset) + '</button>' +
      '</div>' +
      '</div>' +
      '<ul class="checklist-items">' + listHtml + '</ul>';

    mount.querySelectorAll('[data-check-id]').forEach(function (input) {
      input.addEventListener('change', function (e) {
        var id = input.getAttribute('data-check-id');
        checkedMap[id] = e.target.checked;
        saveCheckedMap(checkedMap);
        render();
      });
    });

    var allBtn = document.getElementById('chk-all-btn');
    if (allBtn) {
      allBtn.addEventListener('click', function () {
        ITEMS.forEach(function (it) {
          checkedMap[it.id] = true;
        });
        saveCheckedMap(checkedMap);
        render();
      });
    }

    var resetBtn = document.getElementById('chk-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        checkedMap = {};
        saveCheckedMap(checkedMap);
        render();
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (window.UPFSDAPortal) {
      window.UPFSDAPortal.onLanguageChange(render);
    }
    render();
  });
})();
