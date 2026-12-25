/* Page 5: Dedicated Pharmacy Staff Operations Portal (3 Focused Tabs)
 * Tab 1: Weekly CSV Stock Uploader & Compliance Validator (updates Medicines & Home live)
 * Tab 2: Weekly Update Audit Log
 * Tab 3: Interactive 8-Point UP FSDA Drug Inspector Readiness Checklist
 */

(function () {
  'use strict';

  var activeTab = 'upload';
  var pendingParse = null;
  var publishMsg = null;

  var SAMPLE_VALID_CSV = [
    'SKU,Brand Name,Generic Salt,Manufacturer,Category,Pack,Schedule,Stock Status,PTR,PTC,MRP',
    'MED-605,Human Albumin 20% 100ml IV,Human Normal Albumin 20% Solution,Reliance Life Sciences,Respiratory & ICU,100ml Infusion Vial,Schedule H,in_stock,3120.00,3840.00,4480.00',
    'MED-107,Merocrit 1g IV Injection,Meropenem 1g Injection,Cipla Ltd,Antibiotics,1 Vial (ICU Use),Schedule H1,in_stock,610.00,845.00,1140.00',
    'MED-403,Lantus SoloStar 100IU/ml Pen,Insulin Glargine 100IU/ml,Sanofi India,Diabetes & Endocrine,3ml Prefilled Pen (Cold Chain),Schedule H,in_stock,548.00,649.00,721.00',
    'CON-804,Surgiwear Sterile Surgical Gloves 7.5,Powder-Free Latex Surgical Gloves Size 7.5,G. Surgiwear Ltd,Surgical Consumables,1 Sterile Pair,Consumable,in_stock,26.00,40.00,65.00',
    'MED-112,Cifran 500 Tablet,Ciprofloxacin 500mg,Sun Pharmaceutical Industries,Antibiotics,Strip of 10 Tablets,Schedule H,in_stock,36.20,46.00,52.40',
    'MED-405,Janumet 50/500 Tablet,Sitagliptin 50mg + Metformin 500mg,MSD Pharmaceuticals,Diabetes & Endocrine,Strip of 15 Tablets,Schedule H,in_stock,264.00,328.00,378.00'
  ].join('\n');

  var SAMPLE_ERROR_CSV = [
    'SKU,Brand Name,Generic Salt,Manufacturer,Category,Pack,Schedule,Stock Status,PTR,PTC,MRP',
    'MED-901,Sample Valid Antibiotic 500,Levofloxacin 500mg,Cipla Ltd,Antibiotics,Strip of 5 Tablets,Schedule H,in_stock,42.00,56.00,68.00',
    'MED-902,Missing Generic Example Tablet,,Alkem Laboratories,Antibiotics,Strip of 10 Tablets,Schedule H,in_stock,55.00,72.00,88.00',
    'MED-903,Over-MRP Billing Error Inj,Pantoprazole 40mg IV Injection,Sun Pharmaceutical Industries,Gastro & IV Fluids,1 Vial,Schedule H,in_stock,31.00,68.00,58.90',
    'MED-904,Negative PTR Error Tab,Paracetamol 650mg,Micro Labs Ltd,Analgesics & Fever,Strip of 15 Tablets,OTC,in_stock,-10.00,29.00,33.75'
  ].join('\n');

  var CHECKLIST_ITEMS = [
    { id: 'chk-public-domain', href: 'index.html', en: ['1. Independent Public Website (No Login)', 'Accessible on the hospital own domain without login or social-media redirection.'], hi: ['1. स्वतंत्र सार्वजनिक वेबसाइट (लॉगिन रहित)', 'अस्पताल के अपने डोमेन पर बिना लॉगिन के सार्वजनिक रूप से उपलब्ध।'] },
    { id: 'chk-licence-match', href: 'licence.html', en: ['2. Exact Form 20 & Form 21 Drug Licences', 'Firm name, licence holder, validity dates, and premises address match original UP FSDA papers verbatim.'], hi: ['2. सटीक फॉर्म 20 व फॉर्म 21 औषधि लाइसेंस', 'फर्म का नाम, लाइसेंस धारक, वैधता व पता मूल यूपी एफएसडीए प्रमाणपत्र के अनुरूप हैं।'] },
    { id: 'chk-pharmacists', href: 'licence.html', en: ['3. Shift-Wise UPPC Registered Pharmacists', 'All shift pharmacists listed with registration numbers and consent-approved photographs.'], hi: ['3. शिफ्ट-वार यूपीपीसी पंजीकृत फार्मासिस्ट', 'सभी शिफ्टों के फार्मासिस्ट पंजीकरण संख्या व सहमति फोटो सहित सूचीबद्ध हैं।'] },
    { id: 'chk-ptr-ptc', href: 'medicines.html', en: ['4. Hospital PTR & PTC Price Transparency', 'Each hospital medicine publishes manufacturer, brand name, generic salt, PTR, and PTC.'], hi: ['4. अस्पताल PTR एवं PTC मूल्य पारदर्शिता', 'प्रत्येक दवा का निर्माता, ब्रांड, जेनेरिक सॉल्ट, PTR और PTC प्रकाशित है।'] },
    { id: 'chk-weekly-stock', href: 'staff.html', en: ['5. Weekly Stock Refresh & Timestamp', 'Stock is updated at least once every week with a visible last-updated timestamp.'], hi: ['5. साप्ताहिक स्टॉक अपडेट व दिनांक', 'सप्ताह में कम से कम एक बार स्टॉक अपडेट होकर अंतिम दिनांक प्रदर्शित होता है।'] },
    { id: 'chk-counter-qr', href: 'counter-qr.html', en: ['6. Counter QR Code & Readable URL Mounted', 'Laminated A4 counter placard tested on two phones and mounted at billing counter.'], hi: ['6. काउंटर पर QR कोड व पठनीय URL', 'लैमिनेटेड A4 पोस्टर दो फोन पर जांचकर बिलिंग काउंटर पर लगाया गया है।'] },
    { id: 'chk-privacy', href: 'licence.html', en: ['7. Zero Sensitive Personal IDs Published', 'Confirmed no Aadhaar, PAN, private home address, or patient data appears publicly.'], hi: ['7. कोई निजी पहचान प्रकाशित नहीं', 'कोई आधार, पैन, निजी पता या रोगी डेटा सार्वजनिक रूप से प्रकाशित नहीं है।'] },
    { id: 'chk-non-epharmacy', href: 'index.html', en: ['8. Non-E-Pharmacy Disclosure Notice', 'Footer clearly states the portal is informational only and does not sell medicines online.'], hi: ['8. ऑनलाइन बिक्री निषेध घोषणा', 'स्पष्ट घोषणा है कि यह केवल सूचना पोर्टल है और ऑनलाइन दवा बिक्री नहीं करता।'] }
  ];

  var COPY = {
    en: {
      kicker: 'Pharmacy Operations & Compliance Workbench',
      title: 'Staff Portal: Weekly Updates & Audit Readiness',
      lead: 'Separated from the public patient view. Upload weekly billing CSV exports, review the 4-week update log, and verify UP FSDA inspection readiness.',
      tabUpload: 'Weekly CSV Upload',
      tabAudit: 'Update Audit Log',
      tabCheck: '8-Point Inspection Checklist',
      dropTitle: 'Import Billing Export (Marg ERP / Busy / Excel CSV)',
      dropCopy: 'Drop a CSV file here or test with sample exports below. Publishing updates the live Medicine Prices directory and Home timestamp across the portal.',
      choose: 'Choose CSV File',
      testValid: 'Load Valid 6-Row Sample',
      testError: 'Load Error-Catcher Test',
      downloadTpl: 'Download CSV Template',
      publish: 'Publish Valid Rows Live',
      discard: 'Discard Preview',
      resetAll: 'Reset Demo Baseline',
      viewLive: 'View Live Medicine Directory',
      statValid: 'Valid Rows',
      statNew: 'New Medicines',
      statUpd: 'Updated SKUs',
      statErr: 'Blocked Errors',
      verifiedTag: 'Verified',
      readyLabel: 'Inspection Readiness:',
      markAll: 'Mark All 8 Verified',
      resetCheck: 'Reset Checklist',
      openPage: 'Inspect Page'
    },
    hi: {
      kicker: 'फार्मेसी संचालन एवं अनुपालन कार्यस्थल',
      title: 'स्टाफ पोर्टल: साप्ताहिक अपडेट एवं निरीक्षण तैयारी',
      lead: 'रोगी दृश्य से अलग रखा गया। साप्ताहिक CSV स्टॉक अपलोड करें, 4-सप्ताह का ऑडिट लॉग देखें और यूपी एफएसडीए निरीक्षण तैयारी जांचें।',
      tabUpload: 'साप्ताहिक CSV अपलोड',
      tabAudit: 'अपडेट ऑडिट लॉग',
      tabCheck: '8-बिंदु निरीक्षण सूची',
      dropTitle: 'बिलिंग एक्सपोर्ट आयात करें (मार्ग ईआरपी / बिजी / एक्सेल CSV)',
      dropCopy: 'अपनी CSV फाइल यहाँ डालें या नीचे नमूना फाइल से परीक्षण करें। प्रकाशित करते ही दवा मूल्य पृष्ठ व मुख्य पृष्ठ लाइव अपडेट हो जाएंगे।',
      choose: 'CSV फाइल चुनें',
      testValid: '6-पंक्ति वैध नमूना लोड करें',
      testError: 'त्रुटि जांच परीक्षण लोड करें',
      downloadTpl: 'CSV टेम्पलेट डाउनलोड करें',
      publish: 'वैध पंक्तियाँ लाइव प्रकाशित करें',
      discard: 'पूर्वावलोकन हटाएँ',
      resetAll: 'मूल नमूना डेटा रीसेट करें',
      viewLive: 'लाइव दवा सूची देखें',
      statValid: 'वैध पंक्तियाँ',
      statNew: 'नई दवाइयाँ',
      statUpd: 'अपडेटेड दवाइयाँ',
      statErr: 'अवरुद्ध त्रुटियाँ',
      verifiedTag: 'सत्यापित',
      readyLabel: 'निरीक्षण तैयारी:',
      markAll: 'सभी 8 सत्यापित करें',
      resetCheck: 'सूची रीसेट करें',
      openPage: 'पृष्ठ देखें'
    }
  };

  function parseCsv(text) {
    var rows = [], row = [], field = '', inQ = false;
    for (var i = 0; i < text.length; i++) {
      var ch = text[i], next = text[i + 1];
      if (inQ) {
        if (ch === '"' && next === '"') { field += '"'; i++; }
        else if (ch === '"') inQ = false;
        else field += ch;
      } else {
        if (ch === '"') inQ = true;
        else if (ch === ',') { row.push(field.trim()); field = ''; }
        else if (ch === '\r' && next === '\n') { row.push(field.trim()); rows.push(row); row = []; field = ''; i++; }
        else if (ch === '\n' || ch === '\r') { row.push(field.trim()); rows.push(row); row = []; field = ''; }
        else field += ch;
      }
    }
    if (field.length > 0 || row.length > 0) { row.push(field.trim()); rows.push(row); }
    return rows.filter(function (r) { return r.some(function (c) { return c !== ''; }); });
  }

  function normH(h) { return String(h || '').toLowerCase().replace(/[^a-z0-9]/g, ''); }
  function findCol(headers, aliases) {
    for (var i = 0; i < headers.length; i++) {
      var n = normH(headers[i]);
      if (aliases.indexOf(n) !== -1) return i;
    }
    return -1;
  }

  function validateCsv(text, sourceName) {
    var rows = parseCsv(text);
    if (rows.length < 2) {
      return { sourceName: sourceName, validRows: [], errors: ['CSV needs a header row and at least one medicine row.'], warnings: [], newCount: 0, updateCount: 0 };
    }
    var h = rows[0];
    var iSku = findCol(h, ['sku', 'code', 'itemcode']);
    var iBrand = findCol(h, ['brandname', 'brand', 'itemname', 'productname', 'medicine']);
    var iGen = findCol(h, ['genericsalt', 'generic', 'salt', 'composition', 'genericname']);
    var iMfr = findCol(h, ['manufacturer', 'company', 'mfg', 'mfr']);
    var iCat = findCol(h, ['category', 'group']);
    var iPack = findCol(h, ['pack', 'packing', 'unit']);
    var iSch = findCol(h, ['schedule', 'drugschedule']);
    var iSt = findCol(h, ['stockstatus', 'status', 'stock']);
    var iPtr = findCol(h, ['ptr', 'ptrinr', 'purchaserate', 'rate']);
    var iPtc = findCol(h, ['ptc', 'ptcinr', 'salerate', 'patientprice']);
    var iMrp = findCol(h, ['mrp', 'mrpinr']);

    if (iBrand === -1 || iGen === -1 || iMfr === -1 || iPtr === -1 || iPtc === -1) {
      return { sourceName: sourceName, validRows: [], errors: ['Required columns missing: Brand Name, Generic Salt, Manufacturer, PTR, and PTC.'], warnings: [], newCount: 0, updateCount: 0 };
    }

    var existing = {};
    window.PortalStore.getStock().forEach(function (it) { existing[it.sku.toUpperCase()] = true; });

    var validRows = [], errors = [], warnings = [], newCount = 0, updateCount = 0;
    for (var r = 1; r < rows.length; r++) {
      var c = rows[r], ln = r + 1;
      var sku = iSku !== -1 && c[iSku] ? c[iSku] : 'CSV-' + (100 + r);
      var brand = c[iBrand] || '', gen = c[iGen] || '', mfr = c[iMfr] || '';
      var ptr = parseFloat(c[iPtr]), ptc = parseFloat(c[iPtc]);
      var mrp = iMrp !== -1 && c[iMrp] ? parseFloat(c[iMrp]) : ptc;
      var errs = [];
      if (!brand) errs.push('Missing Brand Name');
      if (!gen) errs.push('Missing Generic Salt (mandatory under UP FSDA)');
      if (!mfr) errs.push('Missing Manufacturer');
      if (!isFinite(ptr) || ptr <= 0) errs.push('Invalid PTR (must be > 0)');
      if (!isFinite(ptc) || ptc <= 0) errs.push('Invalid PTC (must be > 0)');
      if (!isFinite(mrp) || mrp <= 0) errs.push('Invalid MRP');
      if (isFinite(ptc) && isFinite(mrp) && ptc > mrp) errs.push('PTC (Rs. ' + ptc.toFixed(2) + ') exceeds MRP (Rs. ' + mrp.toFixed(2) + ')');
      if (errs.length) {
        errors.push('Row ' + ln + ' (' + (brand || sku) + '): ' + errs.join('; '));
        continue;
      }
      if (ptc < ptr) warnings.push('Row ' + ln + ' (' + brand + '): PTC is lower than PTR.');
      var rawSt = (iSt !== -1 ? c[iSt] : 'in_stock').toLowerCase();
      var stockStatus = rawSt.indexOf('out') !== -1 ? 'out_of_stock' : rawSt.indexOf('low') !== -1 ? 'low_stock' : 'in_stock';
      var isUpd = Boolean(existing[sku.toUpperCase()]);
      if (isUpd) updateCount++; else newCount++;
      validRows.push({
        sku: sku, brand: brand, generic: gen, manufacturer: mfr,
        category: iCat !== -1 && c[iCat] ? c[iCat] : 'General Hospital',
        pack: iPack !== -1 && c[iPack] ? c[iPack] : '1 Unit',
        schedule: iSch !== -1 && c[iSch] ? c[iSch] : 'Schedule H',
        stockStatus: stockStatus, ptr: ptr, ptc: ptc, mrp: mrp, _isUpd: isUpd
      });
    }
    return { sourceName: sourceName, validRows: validRows, errors: errors, warnings: warnings, newCount: newCount, updateCount: updateCount };
  }

  function nowIst() {
    var d = new Date(), m = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var s = String(d.getDate()).padStart(2, '0') + ' ' + m[d.getMonth()] + ' ' + d.getFullYear() + ', ' +
      String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') + ' IST';
    return { iso: d.toISOString(), en: s, hi: s };
  }

  function renderUploadTab(t, esc) {
    var valHtml = '';
    if (pendingParse) {
      var issues = pendingParse.errors.map(function (e) { return '<li class="issue-err">' + esc(e) + '</li>'; }).join('') +
        pendingParse.warnings.map(function (w) { return '<li class="issue-warn">' + esc(w) + '</li>'; }).join('');
      var pRows = pendingParse.validRows.slice(0, 8).map(function (r) {
        return '<tr><td class="mono">' + esc(r.sku) + '</td><td><strong>' + esc(r.brand) + '</strong><div class="med-sub">' + esc(r.generic) + '</div></td>' +
          '<td><span class="tag ' + (r._isUpd ? 'tag-warn' : 'tag-ok') + '">' + (r._isUpd ? 'Update' : 'New') + '</span></td>' +
          '<td class="num mono">' + r.ptr.toFixed(2) + ' / ' + r.ptc.toFixed(2) + ' / ' + r.mrp.toFixed(2) + '</td></tr>';
      }).join('');
      valHtml =
        '<div class="val-card">' +
        '<div style="padding:16px 24px;background:var(--surface-subtle);border-bottom:1px solid var(--line);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;">' +
        '<strong>Preview: <span class="mono">' + esc(pendingParse.sourceName) + '</span></strong>' +
        '<button type="button" id="st-discard" class="btn btn-sm">' + esc(t.discard) + '</button></div>' +
        '<div class="val-stats">' +
        '<div class="val-stat"><div class="med-sub">' + esc(t.statValid) + '</div><div class="mono" style="font-size:1.375rem;font-weight:700;color:var(--ok-ink);">' + pendingParse.validRows.length + '</div></div>' +
        '<div class="val-stat"><div class="med-sub">' + esc(t.statNew) + '</div><div class="mono" style="font-size:1.375rem;font-weight:700;">' + pendingParse.newCount + '</div></div>' +
        '<div class="val-stat"><div class="med-sub">' + esc(t.statUpd) + '</div><div class="mono" style="font-size:1.375rem;font-weight:700;">' + pendingParse.updateCount + '</div></div>' +
        '<div class="val-stat"><div class="med-sub">' + esc(t.statErr) + '</div><div class="mono" style="font-size:1.375rem;font-weight:700;color:var(--danger-ink);">' + pendingParse.errors.length + '</div></div>' +
        '</div>' +
        (issues ? '<ul class="issue-ul">' + issues + '</ul>' : '') +
        (pRows ? '<div style="overflow-x:auto;"><table class="data-table"><thead><tr><th>SKU</th><th>Brand &amp; Generic</th><th>Action</th><th class="num">PTR / PTC / MRP</th></tr></thead><tbody>' + pRows + '</tbody></table></div>' : '') +
        '<div style="padding:16px 24px;background:var(--surface-subtle);border-top:1px solid var(--line);display:flex;justify-content:flex-end;">' +
        '<button type="button" id="st-publish" class="btn btn-primary"' + (pendingParse.validRows.length === 0 ? ' disabled' : '') + '>' + esc(t.publish) + '</button>' +
        '</div></div>';
    }

    var banner = publishMsg
      ? '<div class="banner-ok" role="status"><span>' + esc(publishMsg) + '</span>' +
        '<div class="btn-group"><a href="medicines.html" class="btn btn-sm">' + esc(t.viewLive) + '</a>' +
        '<button type="button" id="st-reset" class="btn btn-sm">' + esc(t.resetAll) + '</button></div></div>'
      : '';

    return (
      '<div id="st-drop" class="staff-drop">' +
      '<h2 style="font-size:1.375rem;">' + esc(t.dropTitle) + '</h2>' +
      '<p style="color:var(--ink-body);max-width:66ch;">' + esc(t.dropCopy) + '</p>' +
      '<div class="btn-group">' +
      '<input type="file" id="st-file" class="hidden-file" accept=".csv,text/csv">' +
      '<button type="button" id="st-choose" class="btn btn-primary">' + esc(t.choose) + '</button>' +
      '<button type="button" id="st-valid-demo" class="btn">' + esc(t.testValid) + '</button>' +
      '<button type="button" id="st-err-demo" class="btn">' + esc(t.testError) + '</button>' +
      '<button type="button" id="st-tpl" class="btn">' + esc(t.downloadTpl) + '</button>' +
      '</div></div>' + banner + valHtml
    );
  }

  function renderAuditTab(t, lang, esc) {
    var logs = window.PortalStore.getAuditLog();
    return '<ul class="audit-ul">' + logs.map(function (e) {
      return (
        '<li class="audit-card">' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;align-items:center;">' +
        '<strong class="mono">' + esc(lang === 'hi' ? e.dateHi : e.dateEn) + '</strong>' +
        '<span class="tag tag-ok">' + esc(t.verifiedTag) + '</span>' +
        '</div>' +
        '<p>' + esc(lang === 'hi' ? e.summaryHi : e.summaryEn) + '</p>' +
        '<p class="med-sub">' + esc(lang === 'hi' ? e.officerHi : e.officerEn) + ' | <span class="mono">' + esc(e.source) + '</span></p>' +
        '</li>'
      );
    }).join('') + '</ul>';
  }

  function renderChecklistTab(t, lang, esc) {
    var map = window.PortalStore.getChecklist();
    var done = 0;
    CHECKLIST_ITEMS.forEach(function (it) { if (map[it.id]) done++; });
    var pct = Math.round((done / CHECKLIST_ITEMS.length) * 100);

    var rows = CHECKLIST_ITEMS.map(function (it) {
      var checked = Boolean(map[it.id]);
      return (
        '<li class="check-row' + (checked ? ' is-done' : '') + '">' +
        '<label><input type="checkbox" data-chk="' + esc(it.id) + '"' + (checked ? ' checked' : '') + '>' +
        '<span><strong style="display:block;">' + esc(it[lang][0]) + '</strong><span class="med-sub" style="display:block;">' + esc(it[lang][1]) + '</span></span></label>' +
        '<a href="' + esc(it.href) + '" style="font-size:0.8125rem;font-weight:600;white-space:nowrap;">' + esc(t.openPage) + '</a>' +
        '</li>'
      );
    }).join('');

    return (
      '<div class="panel" style="margin-bottom:24px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;">' +
      '<div style="flex:1;min-width:220px;">' +
      '<p style="font-weight:700;">' + esc(t.readyLabel) + ' <span class="mono">' + done + ' / ' + CHECKLIST_ITEMS.length + ' (' + pct + '%)</span></p>' +
      '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%;"></div></div>' +
      '</div>' +
      '<div class="btn-group">' +
      '<button type="button" id="chk-all" class="btn btn-sm">' + esc(t.markAll) + '</button>' +
      '<button type="button" id="chk-reset" class="btn btn-sm">' + esc(t.resetCheck) + '</button>' +
      '</div></div>' +
      '<ul class="check-list">' + rows + '</ul>'
    );
  }

  function render() {
    var root = document.getElementById('page-staff-root');
    var store = window.PortalStore;
    if (!root || !store) return;

    var lang = store.getLang();
    var t = COPY[lang] || COPY.en;
    var esc = store.escapeHtml;

    var bodyHtml = activeTab === 'upload'
      ? renderUploadTab(t, esc)
      : activeTab === 'audit'
        ? renderAuditTab(t, lang, esc)
        : renderChecklistTab(t, lang, esc);

    root.innerHTML =
      '<section class="page-header">' +
      '<div class="container">' +
      '<p class="page-kicker">' + esc(t.kicker) + '</p>' +
      '<h1 class="page-title">' + esc(t.title) + '</h1>' +
      '<p class="page-lead">' + esc(t.lead) + '</p>' +
      '</div>' +
      '</section>' +
      '<div class="container page-body">' +
      '<div class="seg-tabs" role="tablist" aria-label="Staff operations tabs">' +
      '<button type="button" role="tab" class="seg-tab" data-tab="upload" aria-selected="' + (activeTab === 'upload' ? 'true' : 'false') + '">' + esc(t.tabUpload) + '</button>' +
      '<button type="button" role="tab" class="seg-tab" data-tab="audit" aria-selected="' + (activeTab === 'audit' ? 'true' : 'false') + '">' + esc(t.tabAudit) + '</button>' +
      '<button type="button" role="tab" class="seg-tab" data-tab="checklist" aria-selected="' + (activeTab === 'checklist' ? 'true' : 'false') + '">' + esc(t.tabCheck) + '</button>' +
      '</div>' +
      bodyHtml +
      '</div>';

    root.querySelectorAll('[data-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeTab = btn.getAttribute('data-tab');
        render();
      });
    });

    if (activeTab === 'upload') {
      var fileInput = document.getElementById('st-file');
      var chooseBtn = document.getElementById('st-choose');
      var drop = document.getElementById('st-drop');
      function readFile(file) {
        if (!file) return;
        var fr = new FileReader();
        fr.onload = function (ev) { pendingParse = validateCsv(String(ev.target.result || ''), file.name); render(); };
        fr.readAsText(file);
      }
      if (chooseBtn && fileInput) {
        chooseBtn.addEventListener('click', function () { fileInput.click(); });
        fileInput.addEventListener('change', function (e) { if (e.target.files[0]) readFile(e.target.files[0]); });
      }
      if (drop) {
        drop.addEventListener('dragover', function (e) { e.preventDefault(); drop.classList.add('is-over'); });
        drop.addEventListener('dragleave', function () { drop.classList.remove('is-over'); });
        drop.addEventListener('drop', function (e) {
          e.preventDefault(); drop.classList.remove('is-over');
          if (e.dataTransfer.files[0]) readFile(e.dataTransfer.files[0]);
        });
      }
      document.getElementById('st-valid-demo').addEventListener('click', function () {
        pendingParse = validateCsv(SAMPLE_VALID_CSV, 'demo-weekly-update-6-rows.csv'); render();
      });
      document.getElementById('st-err-demo').addEventListener('click', function () {
        pendingParse = validateCsv(SAMPLE_ERROR_CSV, 'demo-validation-error-test.csv'); render();
      });
      document.getElementById('st-tpl').addEventListener('click', function () {
        var blob = new Blob([SAMPLE_VALID_CSV], { type: 'text/csv;charset=utf-8;' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a'); a.href = url; a.download = 'up-fsda-weekly-stock-template.csv';
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      });
      var disc = document.getElementById('st-discard');
      if (disc) disc.addEventListener('click', function () { pendingParse = null; render(); });
      var pub = document.getElementById('st-publish');
      if (pub) pub.addEventListener('click', function () {
        if (!pendingParse || !pendingParse.validRows.length) return;
        var clean = pendingParse.validRows.map(function (r) { var c = Object.assign({}, r); delete c._isUpd; return c; });
        var res = store.mergeStock(clean);
        var stamp = nowIst();
        store.setLastUpdated(stamp);
        store.prependAudit({
          dateEn: stamp.en, dateHi: stamp.hi,
          officerEn: 'Pharmacy Admin (Live Browser Demo)', officerHi: 'फार्मेसी एडमिन (लाइव डेमो)',
          source: pendingParse.sourceName,
          summaryEn: res.total + ' total SKUs live | ' + res.added + ' added, ' + res.updated + ' updated',
          summaryHi: res.total + ' कुल दवाइयाँ लाइव | ' + res.added + ' नई, ' + res.updated + ' अपडेट'
        });
        publishMsg = 'Published live: ' + res.added + ' new medicines added and ' + res.updated + ' updated (' + res.total + ' total SKUs).';
        pendingParse = null;
        render();
      });
      var rst = document.getElementById('st-reset');
      if (rst) rst.addEventListener('click', function () {
        store.resetPortalData();
        publishMsg = null; pendingParse = null; render();
      });
    }

    if (activeTab === 'checklist') {
      root.querySelectorAll('[data-chk]').forEach(function (inp) {
        inp.addEventListener('change', function (e) {
          var map = store.getChecklist();
          map[inp.getAttribute('data-chk')] = e.target.checked;
          store.saveChecklist(map);
          render();
        });
      });
      document.getElementById('chk-all').addEventListener('click', function () {
        var map = {};
        CHECKLIST_ITEMS.forEach(function (it) { map[it.id] = true; });
        store.saveChecklist(map);
        render();
      });
      document.getElementById('chk-reset').addEventListener('click', function () {
        store.saveChecklist({});
        render();
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (window.PortalStore) window.PortalStore.onLangChange(render);
    render();
  });
})();
