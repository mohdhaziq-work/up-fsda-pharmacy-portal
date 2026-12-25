/* Page 1: Calm Search-Led Home Page (Mayo Clinic / DHR Health Pattern) */

(function () {
  'use strict';

  var COPY = {
    en: {
      kicker: 'Public Hospital Pharmacy Transparency Portal (UP FSDA Circular FSDA/OC/2026-27/3208)',
      title: 'Check medicine prices, stock availability, drug licences, and pharmacists.',
      copy: 'Open to every patient and caregiver without logging in. Search hospital purchase prices (PTR), patient prices (PTC), generic salt alternatives, and verified pharmacy licences in seconds.',
      searchPlaceholder: 'Search medicine brand, generic salt, or company (e.g. Paracetamol, Monocef, Cipla)...',
      searchBtn: 'Search Prices',
      quickLabel: 'Popular searches:',
      statUpdatedLabel: 'Stock Last Updated',
      statUpdatedSub: 'Refreshed every Wednesday',
      statLicLabel: 'Active Drug Licences',
      statLicVal: 'Form 20 & Form 21',
      statLicSub: 'IPD & OPD hospital counters',
      statMedLabel: 'Listed Hospital Medicines',
      statMedSub: 'With PTR, PTC & generic salt',
      statShiftLabel: 'Registered Pharmacists',
      statShiftVal: '5 UPPC Pharmacists',
      statShiftSub: 'All shifts staffed (24x7 IPD)',
      pathHeading: 'Everything organized by task',
      pathLead: 'Choose what you need to check. Patient price disclosures, statutory licences, counter posters, and staff update tools each have their own dedicated page.',
      pathways: [
        {
          tag: 'For Patients & Caregivers',
          title: 'Medicine Stock & PTR / PTC Price Directory',
          desc: 'Search all hospital medicines and consumables, compare competing brands of the same generic salt, and check live stock availability.',
          cta: 'Open Medicine Directory',
          href: 'medicines.html'
        },
        {
          tag: 'For Patients & Drug Inspectors',
          title: 'Drug Licence & Registered Pharmacists',
          desc: 'Verify Form 20 & Form 21 retail drug licence numbers, licensed premises addresses, and shift-wise UPPC registered pharmacists for IPD and OPD counters.',
          cta: 'Verify Licences & Staff',
          href: 'licence.html'
        },
        {
          tag: 'For Billing Counter Display',
          title: 'Printable A4 Counter QR Poster',
          desc: 'Preview, customize for any hospital domain, download the scannable SVG QR code, or print a bilingual single-page A4 placard for the pharmacy counter.',
          cta: 'Open Counter QR Studio',
          href: 'counter-qr.html'
        },
        {
          tag: 'For Hospital Pharmacy Staff',
          title: 'Weekly CSV Stock Updater & Inspection Checklist',
          desc: 'Validate Marg ERP, Busy, or Excel stock exports in the browser, publish weekly updates to the live directory, and track the 8-point UP FSDA checklist.',
          cta: 'Open Staff Portal',
          href: 'staff.html'
        }
      ],
      faqHeading: 'Common questions from patients & hospital staff',
      faqs: [
        {
          q: 'What is the difference between PTR, PTC, and MRP?',
          a: 'PTR (Price to Retailer) is the wholesale rate the hospital pharmacy pays its supplier. PTC (Price to Consumer) is the actual price billed to the patient at the hospital counter. MRP is the Maximum Retail Price printed on the pack. The gap between PTR and PTC covers cold-chain storage, GST, expiry losses, and 24x7 pharmacist staffing.'
        },
        {
          q: 'Why does Uttar Pradesh require hospital pharmacies to run this website?',
          a: 'Under UP FSDA Circular FSDA/OC/2026-27/3208 (effective 1 November 2026), pharmacies in Uttar Pradesh must maintain a public, no-login website disclosing drug licence details, appointed pharmacists, weekly stock, and a counter QR code. Hospital and in-patient pharmacies must also publish manufacturer, brand, generic salt, PTR, and PTC so admitted patients can review prices transparently.'
        },
        {
          q: 'Can patients order or buy medicines online through this portal?',
          a: 'No. This is strictly an informational compliance portal, not an e-pharmacy. Prescription medicines (Schedule H, H1, and X) are dispensed only in person at the licensed hospital counter against a valid prescription from a registered doctor.'
        }
      ]
    },
    hi: {
      kicker: 'सार्वजनिक अस्पताल फार्मेसी पारदर्शिता पोर्टल (यूपी एफएसडीए परिपत्र FSDA/OC/2026-27/3208)',
      title: 'दवाओं के मूल्य, स्टॉक स्थिति, औषधि लाइसेंस और फार्मासिस्ट विवरण जांचें।',
      copy: 'रोगियों और परिजनों के लिए बिना लॉगिन के खुला है। अस्पताल क्रय मूल्य (PTR), रोगी विक्रय मूल्य (PTC), जेनेरिक सॉल्ट विकल्प और प्रमाणित लाइसेंस तुरंत देखें।',
      searchPlaceholder: 'दवा का ब्रांड, जेनेरिक सॉल्ट या कंपनी खोजें (उदा. Paracetamol, Monocef, Cipla)...',
      searchBtn: 'मूल्य खोजें',
      quickLabel: 'प्रमुख खोजें:',
      statUpdatedLabel: 'स्टॉक अंतिम अपडेट',
      statUpdatedSub: 'प्रत्येक बुधवार अद्यतन',
      statLicLabel: 'सक्रिय औषधि लाइसेंस',
      statLicVal: 'फॉर्म 20 एवं फॉर्म 21',
      statLicSub: 'आईपीडी व ओपीडी काउंटर',
      statMedLabel: 'सूचीबद्ध अस्पताल दवाइयाँ',
      statMedSub: 'PTR, PTC व सॉल्ट सहित',
      statShiftLabel: 'पंजीकृत फार्मासिस्ट',
      statShiftVal: '5 यूपीपीसी फार्मासिस्ट',
      statShiftSub: 'सभी शिफ्ट में तैनात (24x7)',
      pathHeading: 'हर कार्य के लिए अलग, सुव्यवस्थित पृष्ठ',
      pathLead: 'रोगियों की मूल्य सूची, वैधानिक लाइसेंस, काउंटर क्यूआर पोस्टर और स्टाफ अपडेट कार्यस्थल को अलग-अलग साफ़ पृष्ठों में विभाजित किया गया है।',
      pathways: [
        {
          tag: 'रोगियों एवं परिजनों के लिए',
          title: 'औषधि स्टॉक एवं PTR / PTC मूल्य सूची',
          desc: 'सभी अस्पताल दवाइयों व सर्जिकल सामग्री को खोजें, एक ही जेनेरिक सॉल्ट के अलग ब्रांडों की तुलना करें और स्टॉक स्थिति जांचें।',
          cta: 'दवा मूल्य सूची खोलें',
          href: 'medicines.html'
        },
        {
          tag: 'रोगियों व औषधि निरीक्षकों के लिए',
          title: 'औषधि लाइसेंस एवं पंजीकृत फार्मासिस्ट',
          desc: 'आईपीडी व ओपीडी काउंटरों के फॉर्म 20 व फॉर्म 21 लाइसेंस नंबर, परिसर का पता और शिफ्ट-वार यूपीपीसी फार्मासिस्ट सत्यापित करें।',
          cta: 'लाइसेंस व फार्मासिस्ट देखें',
          href: 'licence.html'
        },
        {
          tag: 'बिलिंग काउंटर प्रदर्शन के लिए',
          title: 'प्रिंट योग्य A4 काउंटर QR पोस्टर',
          desc: 'किसी भी अस्पताल डोमेन के लिए स्कैन योग्य QR कोड और द्विभाषी एक-पृष्ठ A4 काउंटर पोस्टर तैयार व प्रिंट करें।',
          cta: 'काउंटर QR स्टूडियो खोलें',
          href: 'counter-qr.html'
        },
        {
          tag: 'फार्मेसी स्टाफ के लिए',
          title: 'साप्ताहिक CSV स्टॉक अपलोडर व निरीक्षण सूची',
          desc: 'मार्ग ईआरपी, बिजी या एक्सेल CSV फाइल की जांच कर लाइव स्टॉक अपडेट करें और 8-बिंदु यूपी एफएसडीए जांच सूची पूरी करें।',
          cta: 'स्टाफ पोर्टल खोलें',
          href: 'staff.html'
        }
      ],
      faqHeading: 'रोगियों और अस्पताल प्रबंधन के सामान्य प्रश्न',
      faqs: [
        {
          q: 'PTR, PTC और MRP में क्या अंतर है?',
          a: 'PTR (Price to Retailer) वह थोक मूल्य है जिस पर फार्मेसी ने दवा खरीदी है। PTC (Price to Consumer) वह वास्तविक मूल्य है जो काउंटर पर रोगी से लिया जाता है। MRP पैक पर छपा अधिकतम मूल्य है। PTR और PTC का अंतर कोल्ड-चेन भंडारण, जीएसटी, एक्सपायरी हानि और 24x7 फार्मेसी संचालन व्यय को कवर करता है।'
        },
        {
          q: 'उत्तर प्रदेश में अस्पताल फार्मेसियों के लिए यह वेबसाइट क्यों अनिवार्य है?',
          a: 'यूपी एफएसडीए परिपत्र FSDA/OC/2026-27/3208 (1 नवम्बर 2026 से प्रभावी) के तहत उत्तर प्रदेश की फार्मेसियों को बिना लॉगिन वाली सार्वजनिक वेबसाइट पर लाइसेंस, फार्मासिस्ट, साप्ताहिक स्टॉक और काउंटर QR प्रदर्शित करना आवश्यक है। अस्पताल फार्मेसियों को निर्माता, ब्रांड, जेनेरिक सॉल्ट, PTR और PTC भी प्रकाशित करना होता है।'
        },
        {
          q: 'क्या इस पोर्टल से दवाइयाँ ऑनलाइन खरीदी जा सकती हैं?',
          a: 'नहीं। यह केवल सूचना और मूल्य पारदर्शिता पोर्टल है, ऑनलाइन मेडिकल स्टोर नहीं। शेड्यूल H, H1 और X दवाइयाँ केवल काउंटर पर पंजीकृत चिकित्सक के वैध पर्चे के विरुद्ध दी जाती हैं।'
        }
      ]
    }
  };

  /* Refined editorial healthcare vector illustration (flat, calm clinical palette, zero gradients) */
  function buildHeroIllustration() {
    return (
      '<svg viewBox="0 0 420 310" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of verified hospital drug licence, medicine PTR and PTC ledger, and scannable counter QR stand">' +
      '<rect width="420" height="310" rx="6" fill="#F2F6F4"/>' +
      /* Main Ledger Sheet */
      '<rect x="26" y="26" width="248" height="258" rx="6" fill="#FFFFFF" stroke="#BDD6D0" stroke-width="1.5"/>' +
      '<rect x="26" y="26" width="248" height="44" rx="6" fill="#0F5149"/>' +
      '<rect x="26" y="56" width="248" height="14" fill="#0F5149"/>' +
      '<circle cx="48" cy="48" r="11" fill="#EDF5F3"/>' +
      '<rect x="46" y="42" width="4" height="12" fill="#0F5149"/>' +
      '<rect x="42" y="46" width="12" height="4" fill="#0F5149"/>' +
      '<rect x="68" y="41" width="110" height="6" rx="2" fill="#FFFFFF"/>' +
      '<rect x="68" y="52" width="76" height="4" rx="2" fill="#B5D4CC"/>' +
      /* Verified Licence Row */
      '<rect x="44" y="88" width="212" height="44" rx="4" fill="#EDF5F3" stroke="#BDD6D0" stroke-width="1"/>' +
      '<rect x="56" y="100" width="94" height="6" rx="2" fill="#0F5149"/>' +
      '<rect x="56" y="112" width="132" height="5" rx="2" fill="#586B68"/>' +
      '<rect x="198" y="99" width="46" height="20" rx="3" fill="#EEFAF2" stroke="#B4E2C5" stroke-width="1"/>' +
      '<path d="M214 109L219 114L229 104" stroke="#14532D" stroke-width="2" stroke-linecap="square"/>' +
      /* Medicine PTR / PTC Rows */
      '<rect x="44" y="148" width="102" height="6" rx="2" fill="#14211F"/>' +
      '<rect x="44" y="160" width="130" height="5" rx="2" fill="#7D918D"/>' +
      '<rect x="184" y="150" width="30" height="12" rx="2" fill="#F2F6F4"/>' +
      '<rect x="222" y="150" width="34" height="12" rx="2" fill="#EDF5F3"/>' +
      '<line x1="44" y1="178" x2="256" y2="178" stroke="#DFE8E5" stroke-width="1"/>' +
      '<rect x="44" y="192" width="114" height="6" rx="2" fill="#14211F"/>' +
      '<rect x="44" y="204" width="118" height="5" rx="2" fill="#7D918D"/>' +
      '<rect x="184" y="194" width="30" height="12" rx="2" fill="#F2F6F4"/>' +
      '<rect x="222" y="194" width="34" height="12" rx="2" fill="#EDF5F3"/>' +
      '<line x1="44" y1="222" x2="256" y2="222" stroke="#DFE8E5" stroke-width="1"/>' +
      '<rect x="44" y="236" width="96" height="6" rx="2" fill="#14211F"/>' +
      '<rect x="44" y="248" width="124" height="5" rx="2" fill="#7D918D"/>' +
      '<rect x="184" y="238" width="30" height="12" rx="2" fill="#F2F6F4"/>' +
      '<rect x="222" y="238" width="34" height="12" rx="2" fill="#EDF5F3"/>' +
      /* Counter QR Stand Card on Right */
      '<rect x="292" y="68" width="102" height="156" rx="6" fill="#FFFFFF" stroke="#0F5149" stroke-width="1.75"/>' +
      '<rect x="304" y="82" width="78" height="14" rx="2" fill="#0F5149"/>' +
      '<rect x="312" y="108" width="62" height="62" fill="#FFFFFF" stroke="#A7BBB6" stroke-width="1"/>' +
      '<rect x="318" y="114" width="16" height="16" fill="#14211F"/>' +
      '<rect x="321" y="117" width="10" height="10" fill="#FFFFFF"/>' +
      '<rect x="324" y="120" width="4" height="4" fill="#14211F"/>' +
      '<rect x="352" y="114" width="16" height="16" fill="#14211F"/>' +
      '<rect x="355" y="117" width="10" height="10" fill="#FFFFFF"/>' +
      '<rect x="358" y="120" width="4" height="4" fill="#14211F"/>' +
      '<rect x="318" y="148" width="16" height="16" fill="#14211F"/>' +
      '<rect x="321" y="151" width="10" height="10" fill="#FFFFFF"/>' +
      '<rect x="324" y="154" width="4" height="4" fill="#14211F"/>' +
      '<rect x="339" y="118" width="8" height="8" fill="#14211F"/>' +
      '<rect x="339" y="135" width="10" height="10" fill="#14211F"/>' +
      '<rect x="354" y="138" width="12" height="8" fill="#14211F"/>' +
      '<rect x="342" y="152" width="10" height="12" fill="#14211F"/>' +
      '<rect x="356" y="152" width="12" height="12" fill="#14211F"/>' +
      '<rect x="308" y="182" width="70" height="10" rx="2" fill="#EDF5F3"/>' +
      '<rect x="318" y="200" width="50" height="6" rx="2" fill="#7D918D"/>' +
      /* Stand Base */
      '<path d="M310 224H376L386 244H300L310 224Z" fill="#DFE8E5" stroke="#A7BBB6" stroke-width="1"/>' +
      '</svg>'
    );
  }

  function render() {
    var root = document.getElementById('page-home-root');
    var store = window.PortalStore;
    if (!root || !store) return;

    var lang = store.getLang();
    var t = COPY[lang] || COPY.en;
    var esc = store.escapeHtml;
    var stock = store.getStock();
    var updated = store.getLastUpdated();

    var pathwaysHtml = t.pathways
      .map(function (p) {
        return (
          '<a class="pathway-card" href="' + esc(p.href) + '">' +
          '<div>' +
          '<p class="pathway-tag">' + esc(p.tag) + '</p>' +
          '<h3 class="pathway-title">' + esc(p.title) + '</h3>' +
          '<p class="pathway-desc">' + esc(p.desc) + '</p>' +
          '</div>' +
          '<span class="pathway-cta">' + esc(p.cta) + '</span>' +
          '</a>'
        );
      })
      .join('');

    var faqsHtml = t.faqs
      .map(function (f, idx) {
        return (
          '<details class="faq-item"' + (idx === 0 ? ' open' : '') + '>' +
          '<summary>' + esc(f.q) + '</summary>' +
          '<p class="faq-body">' + esc(f.a) + '</p>' +
          '</details>'
        );
      })
      .join('');

    root.innerHTML =
      '<section class="hero-band">' +
      '<div class="container hero-grid">' +
      '<div>' +
      '<p class="hero-kicker">' + esc(t.kicker) + '</p>' +
      '<h1 class="hero-title">' + esc(t.title) + '</h1>' +
      '<p class="hero-copy">' + esc(t.copy) + '</p>' +
      '<div class="hero-search-wrap">' +
      '<form id="home-search-form" class="hero-search-form" action="medicines.html" method="get" role="search">' +
      '<label for="home-search-input" class="sr-only">' + esc(t.searchPlaceholder) + '</label>' +
      '<input id="home-search-input" name="q" type="search" class="hero-search-input" autocomplete="off" placeholder="' + esc(t.searchPlaceholder) + '">' +
      '<button type="submit" class="btn btn-primary hero-search-btn">' + esc(t.searchBtn) + '</button>' +
      '</form>' +
      '<ul id="home-search-suggestions" class="search-suggestions" hidden></ul>' +
      '</div>' +
      '<div class="hero-quick-links">' +
      '<span class="hero-quick-label">' + esc(t.quickLabel) + '</span>' +
      '<a href="medicines.html?q=Paracetamol">Paracetamol 650</a>' +
      '<a href="medicines.html?q=Ceftriaxone">Ceftriaxone 1g</a>' +
      '<a href="medicines.html?q=Telmisartan">Telmisartan 40</a>' +
      '<a href="medicines.html?q=Insulin">Insulin</a>' +
      '</div>' +
      '</div>' +
      '<div class="hero-visual">' + buildHeroIllustration() + '</div>' +
      '</div>' +
      '</section>' +
      '<section class="metrics-band" aria-label="Compliance summary">' +
      '<div class="container metrics-grid">' +
      '<div class="metric-card">' +
      '<p class="metric-label">' + esc(t.statUpdatedLabel) + '</p>' +
      '<p class="metric-value mono">' + esc(lang === 'hi' ? updated.hi : updated.en) + '</p>' +
      '<p class="metric-sub">' + esc(t.statUpdatedSub) + '</p>' +
      '</div>' +
      '<div class="metric-card">' +
      '<p class="metric-label">' + esc(t.statLicLabel) + '</p>' +
      '<p class="metric-value">' + esc(t.statLicVal) + '</p>' +
      '<p class="metric-sub">' + esc(t.statLicSub) + '</p>' +
      '</div>' +
      '<div class="metric-card">' +
      '<p class="metric-label">' + esc(t.statMedLabel) + '</p>' +
      '<p class="metric-value mono">' + stock.length + ' SKUs</p>' +
      '<p class="metric-sub">' + esc(t.statMedSub) + '</p>' +
      '</div>' +
      '<div class="metric-card">' +
      '<p class="metric-label">' + esc(t.statShiftLabel) + '</p>' +
      '<p class="metric-value">' + esc(t.statShiftVal) + '</p>' +
      '<p class="metric-sub">' + esc(t.statShiftSub) + '</p>' +
      '</div>' +
      '</div>' +
      '</section>' +
      '<section class="home-section">' +
      '<div class="container">' +
      '<div class="section-intro">' +
      '<h2>' + esc(t.pathHeading) + '</h2>' +
      '<p>' + esc(t.pathLead) + '</p>' +
      '</div>' +
      '<div class="pathway-grid">' + pathwaysHtml + '</div>' +
      '</div>' +
      '</section>' +
      '<section class="faq-band">' +
      '<div class="container">' +
      '<div class="section-intro"><h2>' + esc(t.faqHeading) + '</h2></div>' +
      '<div class="faq-list">' + faqsHtml + '</div>' +
      '</div>' +
      '</section>';

    // Bind instant medicine autocomplete dropdown
    var input = document.getElementById('home-search-input');
    var listEl = document.getElementById('home-search-suggestions');
    if (input && listEl) {
      input.addEventListener('input', function () {
        var q = input.value.trim().toLowerCase();
        if (q.length < 2) {
          listEl.hidden = true;
          listEl.innerHTML = '';
          return;
        }
        var matches = stock
          .filter(function (it) {
            var hay = (it.brand + ' ' + it.generic + ' ' + it.manufacturer).toLowerCase();
            return hay.indexOf(q) !== -1;
          })
          .slice(0, 5);

        if (!matches.length) {
          listEl.hidden = true;
          return;
        }

        listEl.innerHTML = matches
          .map(function (it) {
            return (
              '<li><button type="button" class="search-suggestion-btn" data-go-q="' + esc(it.brand) + '">' +
              '<span><span class="suggestion-name">' + esc(it.brand) + '</span>' +
              '<span class="suggestion-salt">' + esc(it.generic) + ' | ' + esc(it.manufacturer) + '</span></span>' +
              '<span class="suggestion-price mono">PTC Rs. ' + Number(it.ptc).toFixed(2) + '</span>' +
              '</button></li>'
            );
          })
          .join('');
        listEl.hidden = false;

        listEl.querySelectorAll('[data-go-q]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var term = btn.getAttribute('data-go-q');
            window.location.href = 'medicines.html?q=' + encodeURIComponent(term);
          });
        });
      });

      document.addEventListener('click', function (ev) {
        if (!input.contains(ev.target) && !listEl.contains(ev.target)) {
          listEl.hidden = true;
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (window.PortalStore) {
      window.PortalStore.onLangChange(render);
    }
    render();
  });
})();
