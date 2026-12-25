/* Page 2: Dedicated Medicine Stock & Hospital PTR / PTC Price Directory */

(function () {
  'use strict';

  var ui = {
    search: '',
    category: 'all',
    status: 'all',
    sort: 'brand_asc',
    multiBrandOnly: false,
    compareSalt: null,
    page: 1,
    pageSize: 12
  };

  function readInitialQuery() {
    try {
      var params = new URLSearchParams(window.location.search);
      var q = params.get('q');
      if (q) ui.search = q;
    } catch (err) {
      // Ignore
    }
  }

  var COPY = {
    en: {
      kicker: 'Weekly Updated Hospital Inventory',
      title: 'Medicine Stock & PTR / PTC Price Directory',
      lead: 'Search hospital medicines and surgical consumables by brand, generic salt, or manufacturer. Compare competing brands of the same generic composition.',
      updatedPrefix: 'Last updated:',
      explainerSummary: 'How to read PTR, PTC, and MRP on this page',
      ptrTitle: 'PTR (Price to Retailer)',
      ptrDesc: 'Wholesale purchase price paid by the hospital pharmacy to its supplier or distributor.',
      ptcTitle: 'PTC (Price to Consumer)',
      ptcDesc: 'Actual billing rate charged to the patient at this hospital pharmacy counter.',
      mrpTitle: 'MRP & Hospital Margin Context',
      mrpDesc: 'Difference between PTR and PTC covers cold-chain storage, GST, expiry losses, and 24x7 pharmacist staff.',
      searchLabel: 'Search brand, generic salt, or manufacturer',
      searchPlaceholder: 'Example: Paracetamol, Augmentin, Cipla, Telmisartan...',
      catLabel: 'Category',
      catAll: 'All Categories',
      statusLabel: 'Availability',
      statusAll: 'All Stock States',
      statusIn: 'In Stock',
      statusLow: 'Low Stock',
      statusOut: 'Out of Stock',
      sortLabel: 'Sort By',
      sortBrand: 'Brand Name (A to Z)',
      sortGeneric: 'Generic Salt (A to Z)',
      sortPtcAsc: 'Patient Price PTC (Low to High)',
      sortPtcDesc: 'Patient Price PTC (High to Low)',
      sortSave: 'Highest Savings vs MRP',
      multiOnly: 'Only show generic salts with multiple brands to compare',
      exportBtn: 'Export Filtered CSV',
      compareBtn: 'Compare Brands',
      comparePrefix: 'Generic Salt Comparison:',
      compareClose: 'Close',
      lowestBadge: 'Lowest PTC',
      colBrand: 'Brand & Pack',
      colSalt: 'Generic Salt & Manufacturer',
      colStock: 'Stock',
      colPtr: 'PTR (Rs.)',
      colPtc: 'PTC (Rs.)',
      colMrp: 'MRP (Rs.)',
      empty: 'No medicines match your current search or filter. Clear filters to view the complete list.',
      clear: 'Clear Filters',
      prev: 'Previous',
      next: 'Next',
      showAll: 'Show All',
      showPaged: 'Show 12 / Page'
    },
    hi: {
      kicker: 'साप्ताहिक अद्यतन अस्पताल औषधि भंडार',
      title: 'औषधि स्टॉक एवं PTR / PTC मूल्य सूची',
      lead: 'ब्रांड, जेनेरिक सॉल्ट या निर्माता के नाम से अस्पताल की दवाइयाँ और सर्जिकल सामग्री खोजें। एक ही सॉल्ट के विभिन्न ब्रांडों के मूल्य की तुलना करें।',
      updatedPrefix: 'अंतिम अपडेट:',
      explainerSummary: 'PTR, PTC और MRP का अर्थ समझें',
      ptrTitle: 'PTR (फार्मेसी क्रय मूल्य)',
      ptrDesc: 'वह थोक मूल्य जिस पर अस्पताल फार्मेसी ने वितरक से दवा खरीदी है।',
      ptcTitle: 'PTC (रोगी विक्रय मूल्य)',
      ptcDesc: 'वह वास्तविक मूल्य जो इस अस्पताल फार्मेसी काउंटर पर रोगी से लिया जाता है।',
      mrpTitle: 'MRP एवं अंतर स्पष्टीकरण',
      mrpDesc: 'PTR व PTC के अंतर में कोल्ड-चेन भंडारण, जीएसटी, एक्सपायरी हानि व 24x7 संचालन व्यय शामिल हैं।',
      searchLabel: 'ब्रांड, जेनेरिक सॉल्ट या निर्माता खोजें',
      searchPlaceholder: 'उदाहरण: Paracetamol, Augmentin, Cipla, Telmisartan...',
      catLabel: 'श्रेणी',
      catAll: 'सभी श्रेणियाँ',
      statusLabel: 'उपलब्धता',
      statusAll: 'सभी स्थितियाँ',
      statusIn: 'उपलब्ध',
      statusLow: 'सीमित स्टॉक',
      statusOut: 'स्टॉक समाप्त',
      sortLabel: 'क्रमबद्ध करें',
      sortBrand: 'ब्रांड नाम (A से Z)',
      sortGeneric: 'जेनेरिक सॉल्ट (A से Z)',
      sortPtcAsc: 'रोगी मूल्य PTC (कम से अधिक)',
      sortPtcDesc: 'रोगी मूल्य PTC (अधिक से कम)',
      sortSave: 'MRP पर सर्वाधिक बचत',
      multiOnly: 'केवल तुलना योग्य एक से अधिक ब्रांड वाले सॉल्ट दिखाएँ',
      exportBtn: 'फिल्टर CSV डाउनलोड करें',
      compareBtn: 'ब्रांड तुलना करें',
      comparePrefix: 'जेनेरिक सॉल्ट तुलना:',
      compareClose: 'बंद करें',
      lowestBadge: 'न्यूनतम PTC',
      colBrand: 'ब्रांड व पैक',
      colSalt: 'जेनेरिक सॉल्ट व निर्माता',
      colStock: 'स्टॉक',
      colPtr: 'PTR (₹)',
      colPtc: 'PTC (₹)',
      colMrp: 'MRP (₹)',
      empty: 'आपकी खोज के अनुसार कोई दवा नहीं मिली। पूरी सूची देखने के लिए फिल्टर साफ़ करें।',
      clear: 'फिल्टर साफ़ करें',
      prev: 'पिछला',
      next: 'अगला',
      showAll: 'सभी दिखाएँ',
      showPaged: '12 प्रति पृष्ठ'
    }
  };

  function normSalt(s) {
    return String(s || '').trim().toLowerCase();
  }

  function fmt(n) {
    var v = Number(n);
    return isFinite(v) ? v.toFixed(2) : '0.00';
  }

  function statusMeta(st, t) {
    if (st === 'in_stock') return { cls: 'tag-ok', label: t.statusIn };
    if (st === 'low_stock') return { cls: 'tag-warn', label: t.statusLow };
    return { cls: 'tag-danger', label: t.statusOut };
  }

  function exportCsv(rows) {
    var header = ['SKU', 'Brand Name', 'Generic Salt', 'Manufacturer', 'Category', 'Pack', 'Schedule', 'Stock Status', 'PTR', 'PTC', 'MRP'];
    function cell(v) {
      var s = String(v == null ? '' : v);
      return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    }
    var lines = [header.join(',')];
    rows.forEach(function (r) {
      lines.push([r.sku, r.brand, r.generic, r.manufacturer, r.category, r.pack, r.schedule, r.stockStatus, fmt(r.ptr), fmt(r.ptc), fmt(r.mrp)].map(cell).join(','));
    });
    var blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'up-fsda-hospital-medicine-ptr-ptc.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function render() {
    var root = document.getElementById('page-medicines-root');
    var store = window.PortalStore;
    if (!root || !store) return;

    var lang = store.getLang();
    var t = COPY[lang] || COPY.en;
    var esc = store.escapeHtml;
    var stock = store.getStock();
    var updated = store.getLastUpdated();

    var saltCounts = {};
    var catSet = {};
    stock.forEach(function (it) {
      var k = normSalt(it.generic);
      saltCounts[k] = (saltCounts[k] || 0) + 1;
      if (it.category) catSet[it.category] = true;
    });
    var categories = Object.keys(catSet).sort();

    var q = ui.search.trim().toLowerCase();
    var filtered = stock.filter(function (it) {
      if (ui.category !== 'all' && it.category !== ui.category) return false;
      if (ui.status !== 'all' && it.stockStatus !== ui.status) return false;
      if (ui.multiBrandOnly && (saltCounts[normSalt(it.generic)] || 0) < 2) return false;
      if (q) {
        var hay = (it.brand + ' ' + it.generic + ' ' + it.manufacturer + ' ' + it.sku + ' ' + it.category).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    filtered.sort(function (a, b) {
      if (ui.sort === 'generic_asc') return a.generic.localeCompare(b.generic) || a.ptc - b.ptc;
      if (ui.sort === 'ptc_asc') return a.ptc - b.ptc;
      if (ui.sort === 'ptc_desc') return b.ptc - a.ptc;
      if (ui.sort === 'save_desc') {
        var sa = a.mrp > 0 ? (a.mrp - a.ptc) / a.mrp : 0;
        var sb = b.mrp > 0 ? (b.mrp - b.ptc) / b.mrp : 0;
        return sb - sa;
      }
      return a.brand.localeCompare(b.brand);
    });

    var totalPages = ui.pageSize >= filtered.length ? 1 : Math.ceil(filtered.length / ui.pageSize);
    if (ui.page > totalPages) ui.page = totalPages || 1;
    var start = (ui.page - 1) * ui.pageSize;
    var visible = ui.pageSize >= filtered.length ? filtered : filtered.slice(start, start + ui.pageSize);

    var active = document.activeElement;
    var keepFocus = active && active.id === 'med-search';
    var caret = keepFocus ? active.selectionStart : null;

    var compareHtml = '';
    if (ui.compareSalt) {
      var group = stock
        .filter(function (it) { return normSalt(it.generic) === ui.compareSalt; })
        .sort(function (a, b) { return a.ptc - b.ptc; });
      if (group.length > 0) {
        var lowest = group[0].ptc;
        var cRows = group
          .map(function (it) {
            var sm = statusMeta(it.stockStatus, t);
            return (
              '<tr>' +
              '<td><strong>' + esc(it.brand) + '</strong>' +
              (it.ptc === lowest ? ' <span class="tag tag-ok">' + esc(t.lowestBadge) + '</span>' : '') +
              '<div class="med-sub">' + esc(it.pack) + '</div></td>' +
              '<td>' + esc(it.manufacturer) + '</td>' +
              '<td><span class="tag ' + sm.cls + '">' + esc(sm.label) + '</span></td>' +
              '<td class="num mono">Rs. ' + fmt(it.ptr) + '</td>' +
              '<td class="num mono"><strong>Rs. ' + fmt(it.ptc) + '</strong></td>' +
              '<td class="num mono">Rs. ' + fmt(it.mrp) + '</td>' +
              '</tr>'
            );
          })
          .join('');
        compareHtml =
          '<div id="compare-box" class="compare-box">' +
          '<div class="compare-head">' +
          '<div><strong>' + esc(t.comparePrefix) + ' ' + esc(group[0].generic) + '</strong></div>' +
          '<button type="button" id="close-compare" class="btn btn-sm">' + esc(t.compareClose) + '</button>' +
          '</div>' +
          '<div style="overflow-x:auto;"><table class="data-table">' +
          '<thead><tr><th>' + esc(t.colBrand) + '</th><th>Manufacturer</th><th>' + esc(t.colStock) + '</th><th class="num">' + esc(t.colPtr) + '</th><th class="num">' + esc(t.colPtc) + '</th><th class="num">' + esc(t.colMrp) + '</th></tr></thead>' +
          '<tbody>' + cRows + '</tbody></table></div>' +
          '</div>';
      }
    }

    var desktopRows = visible
      .map(function (it) {
        var sm = statusMeta(it.stockStatus, t);
        var key = normSalt(it.generic);
        var count = saltCounts[key] || 1;
        var savePct = it.mrp > 0 ? Math.max(0, ((it.mrp - it.ptc) / it.mrp) * 100).toFixed(0) : '0';
        return (
          '<tr>' +
          '<td><div class="med-title">' + esc(it.brand) + '</div><div class="med-sub">' + esc(it.pack) + ' | ' + esc(it.schedule) + '</div></td>' +
          '<td><div>' + esc(it.generic) + '</div><div class="med-sub">' + esc(it.manufacturer) + ' | ' + esc(it.category) + '</div>' +
          (count > 1 ? '<button type="button" class="compare-link-btn" data-compare="' + esc(key) + '">' + esc(t.compareBtn) + ' (' + count + ')</button>' : '') +
          '</td>' +
          '<td><span class="tag ' + sm.cls + '"><span class="tag-dot" aria-hidden="true"></span>' + esc(sm.label) + '</span></td>' +
          '<td class="num mono">' + fmt(it.ptr) + '</td>' +
          '<td class="num mono"><strong>' + fmt(it.ptc) + '</strong><div class="med-sub">-' + savePct + '% vs MRP</div></td>' +
          '<td class="num mono">' + fmt(it.mrp) + '</td>' +
          '</tr>'
        );
      })
      .join('');

    var mobileCards = visible
      .map(function (it) {
        var sm = statusMeta(it.stockStatus, t);
        var key = normSalt(it.generic);
        var count = saltCounts[key] || 1;
        return (
          '<article class="mobile-med-card">' +
          '<div class="mobile-med-top">' +
          '<div><div class="med-title">' + esc(it.brand) + '</div><div class="med-sub">' + esc(it.pack) + '</div></div>' +
          '<span class="tag ' + sm.cls + '">' + esc(sm.label) + '</span>' +
          '</div>' +
          '<div style="margin-top:8px;font-size:0.875rem;">' + esc(it.generic) + '</div>' +
          '<div class="med-sub">' + esc(it.manufacturer) + ' | ' + esc(it.category) + '</div>' +
          (count > 1 ? '<button type="button" class="compare-link-btn" data-compare="' + esc(key) + '">' + esc(t.compareBtn) + ' (' + count + ')</button>' : '') +
          '<dl class="mobile-price-row">' +
          '<div><dt>PTR</dt><dd class="mono">Rs. ' + fmt(it.ptr) + '</dd></div>' +
          '<div><dt>PTC</dt><dd class="mono">Rs. ' + fmt(it.ptc) + '</dd></div>' +
          '<div><dt>MRP</dt><dd class="mono">Rs. ' + fmt(it.mrp) + '</dd></div>' +
          '</dl>' +
          '</article>'
        );
      })
      .join('');

    var catOpts = '<option value="all">' + esc(t.catAll) + '</option>' +
      categories.map(function (c) {
        return '<option value="' + esc(c) + '"' + (ui.category === c ? ' selected' : '') + '>' + esc(c) + '</option>';
      }).join('');

    var listHtml = filtered.length === 0
      ? '<div class="panel" style="text-align:center;"><p>' + esc(t.empty) + '</p><p style="margin-top:16px;"><button type="button" id="med-clear" class="btn">' + esc(t.clear) + '</button></p></div>'
      : '<div class="desktop-table-wrap"><table class="data-table">' +
        '<thead><tr><th>' + esc(t.colBrand) + '</th><th>' + esc(t.colSalt) + '</th><th>' + esc(t.colStock) + '</th><th class="num">' + esc(t.colPtr) + '</th><th class="num">' + esc(t.colPtc) + '</th><th class="num">' + esc(t.colMrp) + '</th></tr></thead>' +
        '<tbody>' + desktopRows + '</tbody></table></div>' +
        '<div class="mobile-med-list">' + mobileCards + '</div>' +
        '<div class="pager">' +
        '<p class="med-sub mono">' + visible.length + ' / ' + filtered.length + ' (' + stock.length + ' total) | Page ' + ui.page + ' of ' + totalPages + '</p>' +
        '<div class="pager-actions">' +
        '<button type="button" id="med-prev" class="btn btn-sm"' + (ui.page <= 1 ? ' disabled' : '') + '>' + esc(t.prev) + '</button>' +
        '<button type="button" id="med-next" class="btn btn-sm"' + (ui.page >= totalPages ? ' disabled' : '') + '>' + esc(t.next) + '</button>' +
        '<button type="button" id="med-all" class="btn btn-sm">' + esc(ui.pageSize >= filtered.length ? t.showPaged : t.showAll) + '</button>' +
        '</div></div>';

    root.innerHTML =
      '<section class="page-header">' +
      '<div class="container page-header-row">' +
      '<div>' +
      '<p class="page-kicker">' + esc(t.kicker) + '</p>' +
      '<h1 class="page-title">' + esc(t.title) + '</h1>' +
      '<p class="page-lead">' + esc(t.lead) + '</p>' +
      '</div>' +
      '<div><span class="tag tag-ok mono">' + esc(t.updatedPrefix) + ' ' + esc(lang === 'hi' ? updated.hi : updated.en) + '</span></div>' +
      '</div>' +
      '</section>' +
      '<div class="container page-body">' +
      '<details class="explainer-toggle">' +
      '<summary>' + esc(t.explainerSummary) + '</summary>' +
      '<div class="explainer-cols">' +
      '<div><strong>' + esc(t.ptrTitle) + '</strong><p>' + esc(t.ptrDesc) + '</p></div>' +
      '<div><strong>' + esc(t.ptcTitle) + '</strong><p>' + esc(t.ptcDesc) + '</p></div>' +
      '<div><strong>' + esc(t.mrpTitle) + '</strong><p>' + esc(t.mrpDesc) + '</p></div>' +
      '</div>' +
      '</details>' +
      '<div class="filter-bar">' +
      '<div class="filter-grid">' +
      '<div class="field"><label for="med-search" class="field-label">' + esc(t.searchLabel) + '</label>' +
      '<input id="med-search" type="search" class="input" value="' + esc(ui.search) + '" placeholder="' + esc(t.searchPlaceholder) + '"></div>' +
      '<div class="field"><label for="med-cat" class="field-label">' + esc(t.catLabel) + '</label>' +
      '<select id="med-cat" class="select">' + catOpts + '</select></div>' +
      '<div class="field"><label for="med-status" class="field-label">' + esc(t.statusLabel) + '</label>' +
      '<select id="med-status" class="select">' +
      '<option value="all"' + (ui.status === 'all' ? ' selected' : '') + '>' + esc(t.statusAll) + '</option>' +
      '<option value="in_stock"' + (ui.status === 'in_stock' ? ' selected' : '') + '>' + esc(t.statusIn) + '</option>' +
      '<option value="low_stock"' + (ui.status === 'low_stock' ? ' selected' : '') + '>' + esc(t.statusLow) + '</option>' +
      '<option value="out_of_stock"' + (ui.status === 'out_of_stock' ? ' selected' : '') + '>' + esc(t.statusOut) + '</option>' +
      '</select></div>' +
      '<div class="field"><label for="med-sort" class="field-label">' + esc(t.sortLabel) + '</label>' +
      '<select id="med-sort" class="select">' +
      '<option value="brand_asc"' + (ui.sort === 'brand_asc' ? ' selected' : '') + '>' + esc(t.sortBrand) + '</option>' +
      '<option value="generic_asc"' + (ui.sort === 'generic_asc' ? ' selected' : '') + '>' + esc(t.sortGeneric) + '</option>' +
      '<option value="ptc_asc"' + (ui.sort === 'ptc_asc' ? ' selected' : '') + '>' + esc(t.sortPtcAsc) + '</option>' +
      '<option value="ptc_desc"' + (ui.sort === 'ptc_desc' ? ' selected' : '') + '>' + esc(t.sortPtcDesc) + '</option>' +
      '<option value="save_desc"' + (ui.sort === 'save_desc' ? ' selected' : '') + '>' + esc(t.sortSave) + '</option>' +
      '</select></div>' +
      '</div>' +
      '<div class="filter-foot">' +
      '<label class="check-pill"><input type="checkbox" id="med-multi"' + (ui.multiBrandOnly ? ' checked' : '') + '><span>' + esc(t.multiOnly) + '</span></label>' +
      '<button type="button" id="med-export" class="btn btn-sm">' + esc(t.exportBtn) + '</button>' +
      '</div>' +
      '</div>' +
      compareHtml +
      listHtml +
      '</div>';

    var sIn = document.getElementById('med-search');
    if (sIn) {
      if (keepFocus) {
        sIn.focus();
        if (caret !== null) sIn.setSelectionRange(caret, caret);
      }
      sIn.addEventListener('input', function (e) { ui.search = e.target.value; ui.page = 1; render(); });
    }
    var catEl = document.getElementById('med-cat');
    if (catEl) catEl.addEventListener('change', function (e) { ui.category = e.target.value; ui.page = 1; render(); });
    var stEl = document.getElementById('med-status');
    if (stEl) stEl.addEventListener('change', function (e) { ui.status = e.target.value; ui.page = 1; render(); });
    var sortEl = document.getElementById('med-sort');
    if (sortEl) sortEl.addEventListener('change', function (e) { ui.sort = e.target.value; ui.page = 1; render(); });
    var mEl = document.getElementById('med-multi');
    if (mEl) mEl.addEventListener('change', function (e) { ui.multiBrandOnly = e.target.checked; ui.page = 1; render(); });
    var expEl = document.getElementById('med-export');
    if (expEl) expEl.addEventListener('click', function () { exportCsv(filtered); });
    var clrEl = document.getElementById('med-clear');
    if (clrEl) clrEl.addEventListener('click', function () { ui.search = ''; ui.category = 'all'; ui.status = 'all'; ui.multiBrandOnly = false; ui.page = 1; render(); });
    var closeCmp = document.getElementById('close-compare');
    if (closeCmp) closeCmp.addEventListener('click', function () { ui.compareSalt = null; render(); });
    root.querySelectorAll('[data-compare]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        ui.compareSalt = btn.getAttribute('data-compare');
        render();
        var box = document.getElementById('compare-box');
        if (box) box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    });
    var prev = document.getElementById('med-prev');
    if (prev) prev.addEventListener('click', function () { if (ui.page > 1) { ui.page--; render(); } });
    var next = document.getElementById('med-next');
    if (next) next.addEventListener('click', function () { if (ui.page < totalPages) { ui.page++; render(); } });
    var allBtn = document.getElementById('med-all');
    if (allBtn) allBtn.addEventListener('click', function () { ui.pageSize = ui.pageSize >= filtered.length ? 12 : 9999; ui.page = 1; render(); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    readInitialQuery();
    if (window.PortalStore) window.PortalStore.onLangChange(render);
    render();
  });
})();
