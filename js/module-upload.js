/* Phase 4 Controller: Browser-Based Weekly Stock CSV Importer, Validator & Audit Trail */

(function () {
  'use strict';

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

  var initialAuditLog = [
    {
      dateEn: '02 Dec 2026, 09:30 IST',
      dateHi: '02 दिसम्बर 2026, 09:30 IST',
      officerEn: 'Arvind Mishra (Chief Pharmacist, Specimen)',
      officerHi: 'अरविन्द मिश्रा (मुख्य फार्मासिस्ट, नमूना)',
      source: 'marg-erp-weekly-export-2026-12-02.csv',
      summaryEn: '48 active SKUs verified | 3 price revisions, 1 out-of-stock flagged',
      summaryHi: '48 सक्रिय दवाइयाँ सत्यापित | 3 मूल्य संशोधन, 1 अनुपलब्ध चिह्नित',
      status: 'verified'
    },
    {
      dateEn: '25 Nov 2026, 09:15 IST',
      dateHi: '25 नवम्बर 2026, 09:15 IST',
      officerEn: 'Arvind Mishra (Chief Pharmacist, Specimen)',
      officerHi: 'अरविन्द मिश्रा (मुख्य फार्मासिस्ट, नमूना)',
      source: 'marg-erp-weekly-export-2026-11-25.csv',
      summaryEn: '48 active SKUs verified | 2 ICU antibiotic prices reduced',
      summaryHi: '48 सक्रिय दवाइयाँ सत्यापित | 2 आईसीयू एंटीबायोटिक मूल्य कम किए गए',
      status: 'verified'
    },
    {
      dateEn: '18 Nov 2026, 09:40 IST',
      dateHi: '18 नवम्बर 2026, 09:40 IST',
      officerEn: 'Neha Srivastava (IPD Pharmacist, Specimen)',
      officerHi: 'नेहा श्रीवास्तव (आईपीडी फार्मासिस्ट, नमूना)',
      source: 'busy-stock-ptr-ptc-2026-11-18.csv',
      summaryEn: '46 active SKUs verified | 4 surgical consumables added',
      summaryHi: '46 सक्रिय दवाइयाँ सत्यापित | 4 सर्जिकल सामग्री जोड़ी गईं',
      status: 'verified'
    },
    {
      dateEn: '11 Nov 2026, 10:05 IST',
      dateHi: '11 नवम्बर 2026, 10:05 IST',
      officerEn: 'Arvind Mishra (Chief Pharmacist, Specimen)',
      officerHi: 'अरविन्द मिश्रा (मुख्य फार्मासिस्ट, नमूना)',
      source: 'initial-fsda-baseline-2026-11-11.csv',
      summaryEn: '42 baseline hospital medicines published under Circular FSDA/OC/2026-27/3208',
      summaryHi: 'परिपत्र FSDA/OC/2026-27/3208 के अंतर्गत 42 मूल दवाइयाँ प्रकाशित',
      status: 'verified'
    }
  ];

  var auditLog = initialAuditLog.slice();
  var pendingParse = null;
  var lastPublishNotice = null;

  var COPY = {
    en: {
      dropTitle: 'Import Weekly Billing Export (Marg ERP / Busy / Excel CSV)',
      dropCopy: 'Drop a CSV stock export here or select a file from your computer. All parsing and UP FSDA compliance validation run locally in your browser.',
      dropCols: 'Accepted columns: SKU, Brand Name, Generic Salt, Manufacturer, Category, Pack, Schedule, Stock Status (in_stock / low_stock / out_of_stock), PTR, PTC, MRP',
      chooseFile: 'Choose CSV File',
      loadValidDemo: 'Test Valid Weekly Update (6 Rows)',
      loadErrorDemo: 'Test Validation Error Catcher',
      downloadTemplate: 'Download Sample CSV Template',
      valTitle: 'Validation & Diff Summary:',
      statValid: 'Valid Rows',
      statNew: 'New Medicines',
      statUpdated: 'Updated SKUs',
      statErrors: 'Blocked Errors',
      publishBtn: 'Publish Valid Rows to Live Table',
      discardBtn: 'Discard Preview',
      resetBtn: 'Reset Portal to Specimen Baseline',
      publishedPrefix: 'Live stock updated:',
      noValidMsg: 'Fix the blocked compliance errors before publishing.',
      auditTitle: 'Weekly Stock Update Audit Log',
      auditSub: 'Timestamped compliance trail maintained for UP Drug Inspector review',
      auditVerified: 'Verified',
      colSku: 'SKU',
      colBrand: 'Brand & Generic',
      colChange: 'Action',
      colPrices: 'PTR / PTC / MRP (Rs.)',
      actionNew: 'New SKU',
      actionUpdate: 'Update'
    },
    hi: {
      dropTitle: 'साप्ताहिक बिलिंग एक्सपोर्ट आयात करें (मार्ग ईआरपी / बिजी / एक्सेल CSV)',
      dropCopy: 'अपनी CSV स्टॉक फाइल यहाँ खींचें या कंप्यूटर से चुनें। सभी जांच और यूपी एफएसडीए सत्यापन आपके ब्राउज़र में स्थानीय रूप से होते हैं।',
      dropCols: 'मान्य कॉलम: SKU, Brand Name, Generic Salt, Manufacturer, Category, Pack, Schedule, Stock Status (in_stock / low_stock / out_of_stock), PTR, PTC, MRP',
      chooseFile: 'CSV फाइल चुनें',
      loadValidDemo: 'वैध साप्ताहिक अपडेट परीक्षण (6 पंक्तियाँ)',
      loadErrorDemo: 'त्रुटि सत्यापन जांच परीक्षण',
      downloadTemplate: 'नमूना CSV टेम्पलेट डाउनलोड करें',
      valTitle: 'सत्यापन एवं परिवर्तन सारांश:',
      statValid: 'वैध पंक्तियाँ',
      statNew: 'नई दवाइयाँ',
      statUpdated: 'अपडेटेड दवाइयाँ',
      statErrors: 'अवरुद्ध त्रुटियाँ',
      publishBtn: 'वैध पंक्तियाँ लाइव तालिका में प्रकाशित करें',
      discardBtn: 'पूर्वावलोकन हटाएँ',
      resetBtn: 'नमूना मूल डेटा पर वापस जाएँ',
      publishedPrefix: 'लाइव स्टॉक अपडेट हो गया:',
      noValidMsg: 'प्रकाशन से पहले अवरुद्ध अनुपालन त्रुटियों को ठीक करें।',
      auditTitle: 'साप्ताहिक स्टॉक अपडेट ऑडिट लॉग',
      auditSub: 'यूपी औषधि निरीक्षक की समीक्षा हेतु दिनांकित अनुपालन रिकॉर्ड',
      auditVerified: 'सत्यापित',
      colSku: 'SKU',
      colBrand: 'ब्रांड व सॉल्ट',
      colChange: 'कार्य',
      colPrices: 'PTR / PTC / MRP (₹)',
      actionNew: 'नई दवा',
      actionUpdate: 'अपडेट'
    }
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* RFC-4180 CSV parser handling quoted commas and CRLF/LF */
  function parseCsvText(text) {
    var rows = [];
    var row = [];
    var field = '';
    var inQuotes = false;

    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      var next = text[i + 1];

      if (inQuotes) {
        if (ch === '"' && next === '"') {
          field += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          field += ch;
        }
      } else {
        if (ch === '"') {
          inQuotes = true;
        } else if (ch === ',') {
          row.push(field.trim());
          field = '';
        } else if (ch === '\r' && next === '\n') {
          row.push(field.trim());
          rows.push(row);
          row = [];
          field = '';
          i++;
        } else if (ch === '\n' || ch === '\r') {
          row.push(field.trim());
          rows.push(row);
          row = [];
          field = '';
        } else {
          field += ch;
        }
      }
    }

    if (field.length > 0 || row.length > 0) {
      row.push(field.trim());
      rows.push(row);
    }

    return rows.filter(function (r) {
      return r.some(function (cell) {
        return cell !== '';
      });
    });
  }

  function normalizeHeader(h) {
    return String(h || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  }

  function findColumnIndex(headers, aliases) {
    for (var i = 0; i < headers.length; i++) {
      var nh = normalizeHeader(headers[i]);
      for (var j = 0; j < aliases.length; j++) {
        if (nh === aliases[j]) return i;
      }
    }
    return -1;
  }

  function normalizeStockStatus(val) {
    var v = String(val || '').toLowerCase().trim();
    if (v === 'in_stock' || v === 'instock' || v === 'available' || v === 'in stock' || v === 'yes') {
      return 'in_stock';
    }
    if (v === 'low_stock' || v === 'lowstock' || v === 'low' || v === 'low stock' || v === 'limited') {
      return 'low_stock';
    }
    if (v === 'out_of_stock' || v === 'outofstock' || v === 'out' || v === 'out of stock' || v === 'no' || v === '0') {
      return 'out_of_stock';
    }
    return null;
  }

  function validateCsv(text, sourceName) {
    var rows = parseCsvText(text);
    if (rows.length < 2) {
      return {
        sourceName: sourceName,
        validRows: [],
        errors: ['CSV must include a header row and at least one medicine data row.'],
        warnings: [],
        newCount: 0,
        updateCount: 0
      };
    }

    var headers = rows[0];
    var idxSku = findColumnIndex(headers, ['sku', 'code', 'itemcode']);
    var idxBrand = findColumnIndex(headers, ['brandname', 'brand', 'itemname', 'productname', 'medicine']);
    var idxGeneric = findColumnIndex(headers, ['genericsalt', 'generic', 'salt', 'composition', 'genericname']);
    var idxMfr = findColumnIndex(headers, ['manufacturer', 'company', 'mfg', 'mfr']);
    var idxCat = findColumnIndex(headers, ['category', 'group', 'therapeuticcategory']);
    var idxPack = findColumnIndex(headers, ['pack', 'packing', 'unit']);
    var idxSched = findColumnIndex(headers, ['schedule', 'drugschedule']);
    var idxStatus = findColumnIndex(headers, ['stockstatus', 'status', 'stock', 'availability']);
    var idxPtr = findColumnIndex(headers, ['ptr', 'ptrinr', 'purchaserate', 'rate']);
    var idxPtc = findColumnIndex(headers, ['ptc', 'ptcinr', 'salerate', 'patientprice']);
    var idxMrp = findColumnIndex(headers, ['mrp', 'mrpinr']);

    var errors = [];
    var warnings = [];
    var validRows = [];

    if (idxBrand === -1 || idxGeneric === -1 || idxMfr === -1 || idxPtr === -1 || idxPtc === -1) {
      errors.push('Missing mandatory UP FSDA hospital columns. Required: Brand Name, Generic Salt, Manufacturer, PTR, and PTC.');
      return {
        sourceName: sourceName,
        validRows: [],
        errors: errors,
        warnings: warnings,
        newCount: 0,
        updateCount: 0
      };
    }

    var existingItems = window.UPFSDAPortal && window.UPFSDAPortal.stockStore
      ? window.UPFSDAPortal.stockStore.getItems()
      : [];
    var existingSkuMap = {};
    existingItems.forEach(function (it) {
      existingSkuMap[it.sku.toUpperCase()] = true;
    });

    var newCount = 0;
    var updateCount = 0;

    for (var r = 1; r < rows.length; r++) {
      var lineNo = r + 1;
      var cols = rows[r];
      var sku = idxSku !== -1 && cols[idxSku] ? cols[idxSku].trim() : 'CSV-' + (100 + r);
      var brand = (cols[idxBrand] || '').trim();
      var generic = (cols[idxGeneric] || '').trim();
      var mfr = (cols[idxMfr] || '').trim();
      var cat = idxCat !== -1 && cols[idxCat] ? cols[idxCat].trim() : 'General Hospital';
      var pack = idxPack !== -1 && cols[idxPack] ? cols[idxPack].trim() : '1 Unit';
      var schedule = idxSched !== -1 && cols[idxSched] ? cols[idxSched].trim() : 'Schedule H';
      var statusRaw = idxStatus !== -1 && cols[idxStatus] ? cols[idxStatus].trim() : 'in_stock';
      var stockStatus = normalizeStockStatus(statusRaw) || 'in_stock';
      var ptr = parseFloat(cols[idxPtr]);
      var ptc = parseFloat(cols[idxPtc]);
      var mrp = idxMrp !== -1 && cols[idxMrp] ? parseFloat(cols[idxMrp]) : ptc;

      var rowErrs = [];
      if (!brand) rowErrs.push('Missing Brand Name');
      if (!generic) rowErrs.push('Missing Generic Salt (mandatory under UP FSDA hospital disclosure)');
      if (!mfr) rowErrs.push('Missing Manufacturer');
      if (!isFinite(ptr) || ptr <= 0) rowErrs.push('Invalid PTR value (must be > 0)');
      if (!isFinite(ptc) || ptc <= 0) rowErrs.push('Invalid PTC value (must be > 0)');
      if (!isFinite(mrp) || mrp <= 0) rowErrs.push('Invalid MRP value (must be > 0)');
      if (isFinite(ptc) && isFinite(mrp) && ptc > mrp) {
        rowErrs.push('PTC (Rs. ' + ptc.toFixed(2) + ') exceeds MRP (Rs. ' + mrp.toFixed(2) + ')');
      }

      if (rowErrs.length > 0) {
        errors.push('Row ' + lineNo + ' (' + (brand || sku) + '): ' + rowErrs.join('; '));
        continue;
      }

      if (ptc < ptr) {
        warnings.push('Row ' + lineNo + ' (' + brand + '): PTC (Rs. ' + ptc.toFixed(2) + ') is below PTR (Rs. ' + ptr.toFixed(2) + ').');
      } else if (ptr > 0 && ((ptc - ptr) / ptr) * 100 > 200) {
        warnings.push('Row ' + lineNo + ' (' + brand + '): PTC spread over PTR exceeds 200%. Verify billing export.');
      }

      var isUpdate = Boolean(existingSkuMap[sku.toUpperCase()]);
      if (isUpdate) updateCount++;
      else newCount++;

      validRows.push({
        sku: sku,
        brand: brand,
        generic: generic,
        manufacturer: mfr,
        category: cat,
        pack: pack,
        schedule: schedule,
        stockStatus: stockStatus,
        ptr: ptr,
        ptc: ptc,
        mrp: mrp,
        _isUpdate: isUpdate
      });
    }

    return {
      sourceName: sourceName,
      validRows: validRows,
      errors: errors,
      warnings: warnings,
      newCount: newCount,
      updateCount: updateCount
    };
  }

  function downloadTemplateCsv() {
    var blob = new Blob([SAMPLE_VALID_CSV], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'up-fsda-weekly-stock-template.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  function formatCurrentIst() {
    var now = new Date();
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var d = String(now.getDate()).padStart(2, '0');
    var m = months[now.getMonth()];
    var y = now.getFullYear();
    var hh = String(now.getHours()).padStart(2, '0');
    var mm = String(now.getMinutes()).padStart(2, '0');
    var stamp = d + ' ' + m + ' ' + y + ', ' + hh + ':' + mm + ' IST';
    return {
      iso: now.toISOString(),
      en: stamp,
      hi: stamp
    };
  }

  function render() {
    var mount = document.getElementById('mount-staff-upload');
    if (!mount) return;

    var lang = window.UPFSDAPortal ? window.UPFSDAPortal.getLanguage() : 'en';
    var t = COPY[lang] || COPY.en;

    mount.className = 'upload-module';

    var validationHtml = '';
    if (pendingParse) {
      var errItems = pendingParse.errors
        .map(function (msg) {
          return '<li class="issue-item-err">' + escapeHtml(msg) + '</li>';
        })
        .join('');
      var warnItems = pendingParse.warnings
        .map(function (msg) {
          return '<li class="issue-item-warn">' + escapeHtml(msg) + '</li>';
        })
        .join('');

      var previewRows = pendingParse.validRows
        .slice(0, 8)
        .map(function (row) {
          return (
            '<tr>' +
            '<td class="mono">' + escapeHtml(row.sku) + '</td>' +
            '<td><strong>' + escapeHtml(row.brand) + '</strong><div class="audit-meta">' + escapeHtml(row.generic) + '</div></td>' +
            '<td><span class="status-tag ' + (row._isUpdate ? 'status-tag-warn' : 'status-tag-ok') + '">' +
            escapeHtml(row._isUpdate ? t.actionUpdate : t.actionNew) +
            '</span></td>' +
            '<td class="mono">' + row.ptr.toFixed(2) + ' / ' + row.ptc.toFixed(2) + ' / ' + row.mrp.toFixed(2) + '</td>' +
            '</tr>'
          );
        })
        .join('');

      validationHtml =
        '<div class="validation-box">' +
        '<div class="validation-header">' +
        '<strong>' + escapeHtml(t.valTitle) + ' <span class="mono">' + escapeHtml(pendingParse.sourceName) + '</span></strong>' +
        '<button type="button" id="upload-discard-btn" class="btn btn-small">' + escapeHtml(t.discardBtn) + '</button>' +
        '</div>' +
        '<div class="validation-stats">' +
        '<div class="validation-stat"><div class="validation-stat-label">' + escapeHtml(t.statValid) + '</div><div class="validation-stat-num stock-stat-ok">' + pendingParse.validRows.length + '</div></div>' +
        '<div class="validation-stat"><div class="validation-stat-label">' + escapeHtml(t.statNew) + '</div><div class="validation-stat-num">' + pendingParse.newCount + '</div></div>' +
        '<div class="validation-stat"><div class="validation-stat-label">' + escapeHtml(t.statUpdated) + '</div><div class="validation-stat-num">' + pendingParse.updateCount + '</div></div>' +
        '<div class="validation-stat"><div class="validation-stat-label">' + escapeHtml(t.statErrors) + '</div><div class="validation-stat-num stock-stat-danger">' + pendingParse.errors.length + '</div></div>' +
        '</div>' +
        (errItems || warnItems
          ? '<div class="validation-issues"><ul class="issue-list">' + errItems + warnItems + '</ul></div>'
          : '') +
        (previewRows
          ? '<div class="table-scroll" style="border:0;border-radius:0;">' +
            '<table class="ledger-table">' +
            '<thead><tr><th>' + escapeHtml(t.colSku) + '</th><th>' + escapeHtml(t.colBrand) + '</th><th>' + escapeHtml(t.colChange) + '</th><th>' + escapeHtml(t.colPrices) + '</th></tr></thead>' +
            '<tbody>' + previewRows + '</tbody>' +
            '</table>' +
            '</div>'
          : '') +
        '<div class="validation-footer">' +
        '<span class="audit-meta">' +
        (pendingParse.validRows.length > 0 ? escapeHtml(pendingParse.validRows.length + ' verified rows ready for live disclosure.') : escapeHtml(t.noValidMsg)) +
        '</span>' +
        '<button type="button" id="upload-publish-btn" class="btn btn-primary"' +
        (pendingParse.validRows.length === 0 ? ' disabled' : '') +
        '>' + escapeHtml(t.publishBtn) + '</button>' +
        '</div>' +
        '</div>';
    }

    var publishHtml = lastPublishNotice
      ? '<div class="publish-banner" role="status">' +
        '<span><strong>' + escapeHtml(t.publishedPrefix) + '</strong> ' + escapeHtml(lastPublishNotice) + '</span>' +
        '<button type="button" id="upload-reset-btn" class="btn btn-small">' + escapeHtml(t.resetBtn) + '</button>' +
        '</div>'
      : '';

    var auditItemsHtml = auditLog
      .map(function (entry) {
        return (
          '<li class="audit-item">' +
          '<div class="audit-item-top">' +
          '<span class="audit-date mono">' + escapeHtml(lang === 'hi' ? entry.dateHi : entry.dateEn) + '</span>' +
          '<span class="status-tag status-tag-ok">' + escapeHtml(t.auditVerified) + '</span>' +
          '</div>' +
          '<div class="audit-meta">' + escapeHtml(lang === 'hi' ? entry.summaryHi : entry.summaryEn) + '</div>' +
          '<div class="audit-meta">' + escapeHtml(lang === 'hi' ? entry.officerHi : entry.officerEn) + ' | <span class="mono">' + escapeHtml(entry.source) + '</span></div>' +
          '</li>'
        );
      })
      .join('');

    mount.innerHTML =
      '<div class="upload-grid">' +
      '<div>' +
      '<div id="csv-dropzone" class="dropzone">' +
      '<h3 class="dropzone-title">' + escapeHtml(t.dropTitle) + '</h3>' +
      '<p class="dropzone-copy">' + escapeHtml(t.dropCopy) + '</p>' +
      '<p class="dropzone-cols mono">' + escapeHtml(t.dropCols) + '</p>' +
      '<div class="upload-btn-row">' +
      '<input type="file" id="csv-file-input" class="file-input-hidden" accept=".csv,text/csv">' +
      '<button type="button" id="csv-choose-btn" class="btn btn-primary">' + escapeHtml(t.chooseFile) + '</button>' +
      '<button type="button" id="csv-valid-demo-btn" class="btn">' + escapeHtml(t.loadValidDemo) + '</button>' +
      '<button type="button" id="csv-error-demo-btn" class="btn">' + escapeHtml(t.loadErrorDemo) + '</button>' +
      '<button type="button" id="csv-template-btn" class="btn">' + escapeHtml(t.downloadTemplate) + '</button>' +
      '</div>' +
      '</div>' +
      publishHtml +
      validationHtml +
      '</div>' +
      '<aside class="audit-panel" aria-label="Weekly stock update audit log">' +
      '<div class="audit-panel-header">' +
      '<h3 class="audit-panel-title">' + escapeHtml(t.auditTitle) + '</h3>' +
      '<p class="audit-panel-sub">' + escapeHtml(t.auditSub) + '</p>' +
      '</div>' +
      '<ul class="audit-list">' + auditItemsHtml + '</ul>' +
      '</aside>' +
      '</div>';

    // Bind events
    var fileInput = document.getElementById('csv-file-input');
    var chooseBtn = document.getElementById('csv-choose-btn');
    var dropzone = document.getElementById('csv-dropzone');

    function handleFile(file) {
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function (ev) {
        pendingParse = validateCsv(String(ev.target.result || ''), file.name);
        render();
      };
      reader.readAsText(file);
    }

    if (chooseBtn && fileInput) {
      chooseBtn.addEventListener('click', function () {
        fileInput.click();
      });
      fileInput.addEventListener('change', function (e) {
        if (e.target.files && e.target.files[0]) {
          handleFile(e.target.files[0]);
        }
      });
    }

    if (dropzone) {
      dropzone.addEventListener('dragover', function (e) {
        e.preventDefault();
        dropzone.classList.add('is-dragover');
      });
      dropzone.addEventListener('dragleave', function () {
        dropzone.classList.remove('is-dragover');
      });
      dropzone.addEventListener('drop', function (e) {
        e.preventDefault();
        dropzone.classList.remove('is-dragover');
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
          handleFile(e.dataTransfer.files[0]);
        }
      });
    }

    var validDemoBtn = document.getElementById('csv-valid-demo-btn');
    if (validDemoBtn) {
      validDemoBtn.addEventListener('click', function () {
        pendingParse = validateCsv(SAMPLE_VALID_CSV, 'demo-weekly-update-6-rows.csv');
        render();
      });
    }

    var errorDemoBtn = document.getElementById('csv-error-demo-btn');
    if (errorDemoBtn) {
      errorDemoBtn.addEventListener('click', function () {
        pendingParse = validateCsv(SAMPLE_ERROR_CSV, 'demo-validation-error-test.csv');
        render();
      });
    }

    var templateBtn = document.getElementById('csv-template-btn');
    if (templateBtn) {
      templateBtn.addEventListener('click', downloadTemplateCsv);
    }

    var discardBtn = document.getElementById('upload-discard-btn');
    if (discardBtn) {
      discardBtn.addEventListener('click', function () {
        pendingParse = null;
        render();
      });
    }

    var publishBtn = document.getElementById('upload-publish-btn');
    if (publishBtn) {
      publishBtn.addEventListener('click', function () {
        if (!pendingParse || !pendingParse.validRows.length) return;
        if (!window.UPFSDAPortal || !window.UPFSDAPortal.stockStore) return;

        var cleanRows = pendingParse.validRows.map(function (r) {
          var copy = Object.assign({}, r);
          delete copy._isUpdate;
          return copy;
        });

        var result = window.UPFSDAPortal.stockStore.mergeOrUpdateItems(cleanRows);
        var stamp = formatCurrentIst();
        window.UPFSDAPortal.setLastUpdated(stamp.iso, stamp.en, stamp.hi);

        auditLog.unshift({
          dateEn: stamp.en,
          dateHi: stamp.hi,
          officerEn: 'Pharmacy Admin (Live Browser Demo)',
          officerHi: 'फार्मेसी एडमिन (लाइव ब्राउज़र डेमो)',
          source: pendingParse.sourceName,
          summaryEn: result.total + ' total SKUs live | ' + result.added + ' added, ' + result.updated + ' updated',
          summaryHi: result.total + ' कुल दवाइयाँ लाइव | ' + result.added + ' नई, ' + result.updated + ' अपडेट',
          status: 'verified'
        });

        lastPublishNotice =
          result.added + ' new medicines added and ' + result.updated + ' existing records updated (' + result.total + ' total active SKUs).';
        pendingParse = null;
        render();
      });
    }

    var resetBtn = document.getElementById('upload-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (window.UPFSDAPortal && window.UPFSDAPortal.stockStore) {
          window.UPFSDAPortal.stockStore.resetToBaseline();
          window.UPFSDAPortal.setLastUpdated(
            '2026-12-02T09:30:00+05:30',
            '02 Dec 2026, 09:30 IST',
            '02 दिसम्बर 2026, 09:30 IST'
          );
        }
        auditLog = initialAuditLog.slice();
        lastPublishNotice = null;
        pendingParse = null;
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
