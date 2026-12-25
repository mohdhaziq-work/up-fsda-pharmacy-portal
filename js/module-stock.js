/* Phase 3 Controller: Searchable Stock & Hospital PTR/PTC Transparency Ledger
 * Supports live search, category/stock filters, sorting, generic salt comparison,
 * responsive desktop table + mobile ledger view, CSV export, and live updates from Phase 4.
 */

(function () {
  'use strict';

  var stockItems = (window.INITIAL_MEDICINE_STOCK || []).map(function (item) {
    return Object.assign({}, item);
  });
  var stockListeners = [];

  var uiState = {
    search: '',
    category: 'all',
    status: 'all',
    sort: 'brand_asc',
    multiBrandOnly: false,
    compareSalt: null,
    page: 1,
    pageSize: 15
  };

  var COPY = {
    en: {
      statTotal: 'Listed Medicines',
      statInStock: 'In Stock',
      statLow: 'Low Stock',
      statOut: 'Out of Stock',
      statSavings: 'Avg. PTC Savings vs MRP',
      ptrTitle: 'PTR (Price to Retailer)',
      ptrDesc: 'The wholesale purchase price paid by the hospital pharmacy to the distributor or supplier.',
      ptcTitle: 'PTC (Price to Consumer)',
      ptcDesc: 'The actual billing price charged to the patient at this hospital pharmacy counter.',
      mrpTitle: 'MRP & Margin Context',
      mrpDesc: 'Gap between PTR and PTC covers cold-chain storage, GST, expiry wastage, and 24x7 dispensing staff.',
      searchLabel: 'Search brand, generic salt, manufacturer, or SKU',
      searchPlaceholder: 'Example: Paracetamol, Cipla, Monocef, Telmisartan...',
      categoryLabel: 'Therapeutic Category',
      categoryAll: 'All Categories',
      statusLabel: 'Stock Availability',
      statusAll: 'All Stock States',
      statusIn: 'In Stock',
      statusLow: 'Low Stock',
      statusOut: 'Out of Stock',
      sortLabel: 'Sort By',
      sortBrandAsc: 'Brand Name (A to Z)',
      sortGenericAsc: 'Generic Salt (A to Z)',
      sortPtcAsc: 'Patient Price PTC (Low to High)',
      sortPtcDesc: 'Patient Price PTC (High to Low)',
      sortSavingsDesc: 'Highest Savings vs MRP',
      multiBrandToggle: 'Show only multi-brand generic salts',
      exportCsv: 'Export Filtered CSV',
      showingPrefix: 'Showing',
      showingOf: 'of',
      showingUnit: 'medicines',
      compareBtn: 'Compare Brands',
      compareTitlePrefix: 'Generic Salt Price Comparison:',
      compareSubtitle: 'Compare hospital purchase price (PTR) and patient price (PTC) across available brands of the same generic composition.',
      compareClose: 'Close Comparison',
      lowestPtcBadge: 'Lowest PTC',
      colBrand: 'Brand & Pack',
      colGeneric: 'Generic Salt & Manufacturer',
      colCategory: 'Category / Schedule',
      colStock: 'Stock',
      colPtr: 'PTR (Rs.)',
      colPtc: 'PTC (Rs.)',
      colMrp: 'MRP (Rs.)',
      emptyMsg: 'No medicines match your current search or filter criteria. Clear filters to view the full hospital stock ledger.',
      clearFilters: 'Clear Filters',
      prevPage: 'Previous',
      nextPage: 'Next',
      showAll: 'Show All',
      showPaged: 'Show 15 / Page',
      pageInfo: 'Page'
    },
    hi: {
      statTotal: 'कुल सूचीबद्ध दवाइयाँ',
      statInStock: 'उपलब्ध (इन स्टॉक)',
      statLow: 'सीमित स्टॉक',
      statOut: 'स्टॉक समाप्त',
      statSavings: 'MRP पर औसत बचत',
      ptrTitle: 'PTR (फार्मेसी क्रय मूल्य)',
      ptrDesc: 'वह थोक मूल्य जिस पर अस्पताल फार्मेसी ने वितरक या कंपनी से दवा खरीदी है।',
      ptcTitle: 'PTC (रोगी विक्रय मूल्य)',
      ptcDesc: 'वह वास्तविक बिलिंग मूल्य जो इस अस्पताल फार्मेसी काउंटर पर रोगी से लिया जाता है।',
      mrpTitle: 'MRP एवं अंतर स्पष्टीकरण',
      mrpDesc: 'PTR और PTC का अंतर कोल्ड-चेन भंडारण, जीएसटी, एक्सपायरी हानि और 24x7 फार्मेसी संचालन व्यय को कवर करता है।',
      searchLabel: 'ब्रांड, जेनेरिक सॉल्ट, निर्माता या SKU खोजें',
      searchPlaceholder: 'उदाहरण: Paracetamol, Cipla, Monocef, Telmisartan...',
      categoryLabel: 'चिकित्सा श्रेणी',
      categoryAll: 'सभी श्रेणियाँ',
      statusLabel: 'स्टॉक स्थिति',
      statusAll: 'सभी स्थितियाँ',
      statusIn: 'उपलब्ध',
      statusLow: 'सीमित स्टॉक',
      statusOut: 'अनुपलब्ध',
      sortLabel: 'क्रमबद्ध करें',
      sortBrandAsc: 'ब्रांड नाम (A से Z)',
      sortGenericAsc: 'जेनेरिक सॉल्ट (A से Z)',
      sortPtcAsc: 'रोगी मूल्य PTC (कम से अधिक)',
      sortPtcDesc: 'रोगी मूल्य PTC (अधिक से कम)',
      sortSavingsDesc: 'MRP पर सर्वाधिक बचत',
      multiBrandToggle: 'केवल एक से अधिक ब्रांड वाले सॉल्ट दिखाएँ',
      exportCsv: 'फिल्टर की गई CSV डाउनलोड करें',
      showingPrefix: 'दिखा रहे हैं',
      showingOf: 'कुल',
      showingUnit: 'दवाइयों में से',
      compareBtn: 'ब्रांड तुलना करें',
      compareTitlePrefix: 'जेनेरिक सॉल्ट मूल्य तुलना:',
      compareSubtitle: 'एक ही जेनेरिक संरचना के विभिन्न ब्रांडों का क्रय मूल्य (PTR) और रोगी मूल्य (PTC) तुलना करें।',
      compareClose: 'तुलना बंद करें',
      lowestPtcBadge: 'न्यूनतम PTC',
      colBrand: 'ब्रांड व पैक',
      colGeneric: 'जेनेरिक सॉल्ट व निर्माता',
      colCategory: 'श्रेणी / शेड्यूल',
      colStock: 'स्टॉक',
      colPtr: 'PTR (₹)',
      colPtc: 'PTC (₹)',
      colMrp: 'MRP (₹)',
      emptyMsg: 'आपकी खोज या फिल्टर के अनुसार कोई दवा नहीं मिली। पूरी सूची देखने के लिए फिल्टर साफ़ करें।',
      clearFilters: 'फिल्टर साफ़ करें',
      prevPage: 'पिछला',
      nextPage: 'अगला',
      showAll: 'सभी दिखाएँ',
      showPaged: '15 प्रति पृष्ठ',
      pageInfo: 'पृष्ठ'
    }
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatInr(num) {
    var val = Number(num);
    if (!isFinite(val)) return '0.00';
    return val.toFixed(2);
  }

  function normalizeSalt(generic) {
    return String(generic || '').trim().toLowerCase();
  }

  function getSaltCounts(items) {
    var map = {};
    items.forEach(function (item) {
      var key = normalizeSalt(item.generic);
      map[key] = (map[key] || 0) + 1;
    });
    return map;
  }

  function getCategories() {
    var set = {};
    stockItems.forEach(function (item) {
      if (item.category) set[item.category] = true;
    });
    return Object.keys(set).sort();
  }

  function getStatusMeta(status, t) {
    if (status === 'in_stock') {
      return { cls: 'status-tag-ok', label: t.statusIn };
    }
    if (status === 'low_stock') {
      return { cls: 'status-tag-warn', label: t.statusLow };
    }
    return { cls: 'status-tag-danger', label: t.statusOut };
  }

  function computeSummary() {
    var total = stockItems.length;
    var inStock = 0;
    var lowStock = 0;
    var outStock = 0;
    var savingsSum = 0;
    var savingsCount = 0;

    stockItems.forEach(function (item) {
      if (item.stockStatus === 'in_stock') inStock++;
      else if (item.stockStatus === 'low_stock') lowStock++;
      else outStock++;

      if (item.mrp > 0 && item.ptc >= 0 && item.ptc <= item.mrp) {
        savingsSum += ((item.mrp - item.ptc) / item.mrp) * 100;
        savingsCount++;
      }
    });

    var avgSavings = savingsCount > 0 ? (savingsSum / savingsCount).toFixed(1) : '0.0';
    return {
      total: total,
      inStock: inStock,
      lowStock: lowStock,
      outStock: outStock,
      avgSavings: avgSavings
    };
  }

  function getFilteredItems() {
    var saltCounts = getSaltCounts(stockItems);
    var q = uiState.search.trim().toLowerCase();

    var filtered = stockItems.filter(function (item) {
      if (uiState.category !== 'all' && item.category !== uiState.category) {
        return false;
      }
      if (uiState.status !== 'all' && item.stockStatus !== uiState.status) {
        return false;
      }
      if (uiState.multiBrandOnly && (saltCounts[normalizeSalt(item.generic)] || 0) < 2) {
        return false;
      }
      if (q) {
        var hay = (
          item.brand +
          ' ' +
          item.generic +
          ' ' +
          item.manufacturer +
          ' ' +
          item.sku +
          ' ' +
          item.category
        ).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    filtered.sort(function (a, b) {
      if (uiState.sort === 'generic_asc') {
        return a.generic.localeCompare(b.generic) || a.ptc - b.ptc;
      }
      if (uiState.sort === 'ptc_asc') {
        return a.ptc - b.ptc;
      }
      if (uiState.sort === 'ptc_desc') {
        return b.ptc - a.ptc;
      }
      if (uiState.sort === 'savings_desc') {
        var sa = a.mrp > 0 ? (a.mrp - a.ptc) / a.mrp : 0;
        var sb = b.mrp > 0 ? (b.mrp - b.ptc) / b.mrp : 0;
        return sb - sa;
      }
      return a.brand.localeCompare(b.brand);
    });

    return filtered;
  }

  function exportFilteredCsv(items) {
    var headers = ['SKU', 'Brand Name', 'Generic Salt', 'Manufacturer', 'Category', 'Pack', 'Schedule', 'Stock Status', 'PTR (INR)', 'PTC (INR)', 'MRP (INR)'];
    function csvCell(v) {
      var s = String(v === undefined || v === null ? '' : v);
      if (s.indexOf(',') !== -1 || s.indexOf('"') !== -1 || s.indexOf('\n') !== -1) {
        return '"' + s.replace(/"/g, '""') + '"';
      }
      return s;
    }

    var lines = [headers.join(',')];
    items.forEach(function (item) {
      lines.push(
        [
          item.sku,
          item.brand,
          item.generic,
          item.manufacturer,
          item.category,
          item.pack,
          item.schedule,
          item.stockStatus,
          formatInr(item.ptr),
          formatInr(item.ptc),
          formatInr(item.mrp)
        ]
          .map(csvCell)
          .join(',')
      );
    });

    var blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'up-fsda-hospital-pharmacy-stock-ptr-ptc.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  function buildComparePanelHtml(t) {
    if (!uiState.compareSalt) {
      return '<div id="salt-compare-panel" class="salt-compare-panel" hidden></div>';
    }

    var matches = stockItems
      .filter(function (item) {
        return normalizeSalt(item.generic) === uiState.compareSalt;
      })
      .sort(function (a, b) {
        return a.ptc - b.ptc;
      });

    if (!matches.length) {
      return '<div id="salt-compare-panel" class="salt-compare-panel" hidden></div>';
    }

    var saltTitle = matches[0].generic;
    var minPtc = matches[0].ptc;

    var rows = matches
      .map(function (item) {
        var st = getStatusMeta(item.stockStatus, t);
        var isLowest = item.ptc === minPtc;
        return (
          '<tr>' +
          '<td><strong>' + escapeHtml(item.brand) + '</strong>' +
          (isLowest ? ' <span class="status-tag status-tag-ok">' + escapeHtml(t.lowestPtcBadge) + '</span>' : '') +
          '<div class="med-mfr">' + escapeHtml(item.pack) + '</div></td>' +
          '<td>' + escapeHtml(item.manufacturer) + '</td>' +
          '<td><span class="status-tag ' + st.cls + '">' + escapeHtml(st.label) + '</span></td>' +
          '<td class="num mono">Rs. ' + formatInr(item.ptr) + '</td>' +
          '<td class="num mono price-ptc">Rs. ' + formatInr(item.ptc) + '</td>' +
          '<td class="num mono">Rs. ' + formatInr(item.mrp) + '</td>' +
          '</tr>'
        );
      })
      .join('');

    return (
      '<div id="salt-compare-panel" class="salt-compare-panel" role="region" aria-label="Generic salt comparison">' +
      '<div class="salt-compare-header">' +
      '<div>' +
      '<h3 class="salt-compare-title">' + escapeHtml(t.compareTitlePrefix) + ' ' + escapeHtml(saltTitle) + '</h3>' +
      '<p class="salt-compare-subtitle">' + escapeHtml(t.compareSubtitle) + '</p>' +
      '</div>' +
      '<button type="button" id="close-compare-btn" class="btn btn-small">' + escapeHtml(t.compareClose) + '</button>' +
      '</div>' +
      '<div class="table-scroll" style="border:0;border-radius:0;">' +
      '<table class="stock-table">' +
      '<thead><tr>' +
      '<th scope="col">' + escapeHtml(t.colBrand) + '</th>' +
      '<th scope="col">Manufacturer</th>' +
      '<th scope="col">' + escapeHtml(t.colStock) + '</th>' +
      '<th scope="col" class="num">' + escapeHtml(t.colPtr) + '</th>' +
      '<th scope="col" class="num">' + escapeHtml(t.colPtc) + '</th>' +
      '<th scope="col" class="num">' + escapeHtml(t.colMrp) + '</th>' +
      '</tr></thead>' +
      '<tbody>' + rows + '</tbody>' +
      '</table>' +
      '</div>' +
      '</div>'
    );
  }

  function render() {
    var mount = document.getElementById('mount-stock-pricing');
    if (!mount) return;

    var lang = window.UPFSDAPortal ? window.UPFSDAPortal.getLanguage() : 'en';
    var t = COPY[lang] || COPY.en;
    var summary = computeSummary();
    var categories = getCategories();
    var saltCounts = getSaltCounts(stockItems);
    var filtered = getFilteredItems();

    var totalPages = uiState.pageSize >= filtered.length ? 1 : Math.ceil(filtered.length / uiState.pageSize);
    if (uiState.page > totalPages) uiState.page = totalPages || 1;
    var startIdx = (uiState.page - 1) * uiState.pageSize;
    var visibleItems = uiState.pageSize >= filtered.length ? filtered : filtered.slice(startIdx, startIdx + uiState.pageSize);

    // Remember active input focus before re-render
    var activeEl = document.activeElement;
    var keepSearchFocus = activeEl && activeEl.id === 'stock-search-input';
    var selectionStart = keepSearchFocus ? activeEl.selectionStart : null;

    mount.className = 'stock-module';

    var catOptions = '<option value="all">' + escapeHtml(t.categoryAll) + '</option>' +
      categories
        .map(function (c) {
          return '<option value="' + escapeHtml(c) + '"' + (uiState.category === c ? ' selected' : '') + '>' + escapeHtml(c) + '</option>';
        })
        .join('');

    var desktopRows = visibleItems
      .map(function (item) {
        var st = getStatusMeta(item.stockStatus, t);
        var saltKey = normalizeSalt(item.generic);
        var brandCount = saltCounts[saltKey] || 1;
        var savingsPct = item.mrp > 0 ? Math.max(0, ((item.mrp - item.ptc) / item.mrp) * 100).toFixed(0) : '0';

        return (
          '<tr>' +
          '<td>' +
          '<div class="med-brand">' + escapeHtml(item.brand) + '</div>' +
          '<div class="med-sku mono">' + escapeHtml(item.sku) + ' | ' + escapeHtml(item.pack) + '</div>' +
          '</td>' +
          '<td>' +
          '<div class="med-salt">' + escapeHtml(item.generic) + '</div>' +
          '<div class="med-mfr">' + escapeHtml(item.manufacturer) + '</div>' +
          (brandCount > 1
            ? '<button type="button" class="compare-trigger" data-compare-salt="' + escapeHtml(saltKey) + '">' +
              escapeHtml(t.compareBtn) + ' (' + brandCount + ')' +
              '</button>'
            : '') +
          '</td>' +
          '<td>' +
          '<div>' + escapeHtml(item.category) + '</div>' +
          '<div class="med-mfr">' + escapeHtml(item.schedule) + '</div>' +
          '</td>' +
          '<td><span class="status-tag ' + st.cls + '"><span class="status-dot" aria-hidden="true"></span>' + escapeHtml(st.label) + '</span></td>' +
          '<td class="num mono">' + formatInr(item.ptr) + '</td>' +
          '<td class="num mono price-ptc">' + formatInr(item.ptc) +
          '<span class="price-mrp-note">-' + savingsPct + '% vs MRP</span></td>' +
          '<td class="num mono">' + formatInr(item.mrp) + '</td>' +
          '</tr>'
        );
      })
      .join('');

    var mobileCards = visibleItems
      .map(function (item) {
        var st = getStatusMeta(item.stockStatus, t);
        var saltKey = normalizeSalt(item.generic);
        var brandCount = saltCounts[saltKey] || 1;
        return (
          '<article class="stock-mobile-card">' +
          '<div class="stock-mobile-top">' +
          '<div>' +
          '<div class="med-brand">' + escapeHtml(item.brand) + '</div>' +
          '<div class="med-sku mono">' + escapeHtml(item.sku) + ' | ' + escapeHtml(item.pack) + '</div>' +
          '</div>' +
          '<span class="status-tag ' + st.cls + '">' + escapeHtml(st.label) + '</span>' +
          '</div>' +
          '<div class="med-salt">' + escapeHtml(item.generic) + '</div>' +
          '<div class="med-mfr">' + escapeHtml(item.manufacturer) + ' | ' + escapeHtml(item.category) + ' (' + escapeHtml(item.schedule) + ')</div>' +
          (brandCount > 1
            ? '<button type="button" class="compare-trigger" data-compare-salt="' + escapeHtml(saltKey) + '">' +
              escapeHtml(t.compareBtn) + ' (' + brandCount + ')' +
              '</button>'
            : '') +
          '<dl class="stock-mobile-prices">' +
          '<div class="stock-mobile-price-box"><dt>PTR</dt><dd>Rs. ' + formatInr(item.ptr) + '</dd></div>' +
          '<div class="stock-mobile-price-box"><dt>PTC</dt><dd>Rs. ' + formatInr(item.ptc) + '</dd></div>' +
          '<div class="stock-mobile-price-box"><dt>MRP</dt><dd>Rs. ' + formatInr(item.mrp) + '</dd></div>' +
          '</dl>' +
          '</article>'
        );
      })
      .join('');

    var tableContentHtml = filtered.length === 0
      ? '<div class="stock-empty"><p>' + escapeHtml(t.emptyMsg) + '</p><p style="margin-top:16px;"><button type="button" id="stock-clear-btn" class="btn">' + escapeHtml(t.clearFilters) + '</button></p></div>'
      : '<div class="stock-table-wrap">' +
        '<table class="stock-table">' +
        '<thead><tr>' +
        '<th scope="col">' + escapeHtml(t.colBrand) + '</th>' +
        '<th scope="col">' + escapeHtml(t.colGeneric) + '</th>' +
        '<th scope="col">' + escapeHtml(t.colCategory) + '</th>' +
        '<th scope="col">' + escapeHtml(t.colStock) + '</th>' +
        '<th scope="col" class="num">' + escapeHtml(t.colPtr) + '</th>' +
        '<th scope="col" class="num">' + escapeHtml(t.colPtc) + '</th>' +
        '<th scope="col" class="num">' + escapeHtml(t.colMrp) + '</th>' +
        '</tr></thead>' +
        '<tbody>' + desktopRows + '</tbody>' +
        '</table>' +
        '</div>' +
        '<div class="stock-mobile-list">' + mobileCards + '</div>';

    var showingText =
      t.showingPrefix + ' ' + visibleItems.length + ' (' + filtered.length + ' ' + t.showingOf + ' ' + stockItems.length + ' ' + t.showingUnit + ')';

    mount.innerHTML =
      '<div class="stock-summary-strip">' +
      '<div class="stock-stat-cell"><div class="stock-stat-label">' + escapeHtml(t.statTotal) + '</div><div class="stock-stat-value">' + summary.total + '</div></div>' +
      '<div class="stock-stat-cell"><div class="stock-stat-label">' + escapeHtml(t.statInStock) + '</div><div class="stock-stat-value stock-stat-ok">' + summary.inStock + '</div></div>' +
      '<div class="stock-stat-cell"><div class="stock-stat-label">' + escapeHtml(t.statLow) + '</div><div class="stock-stat-value stock-stat-warn">' + summary.lowStock + '</div></div>' +
      '<div class="stock-stat-cell"><div class="stock-stat-label">' + escapeHtml(t.statOut) + '</div><div class="stock-stat-value stock-stat-danger">' + summary.outStock + '</div></div>' +
      '<div class="stock-stat-cell"><div class="stock-stat-label">' + escapeHtml(t.statSavings) + '</div><div class="stock-stat-value">' + summary.avgSavings + '%</div></div>' +
      '</div>' +
      '<div class="price-explainer">' +
      '<div class="price-explainer-grid">' +
      '<div class="price-explainer-item"><strong>' + escapeHtml(t.ptrTitle) + '</strong><p>' + escapeHtml(t.ptrDesc) + '</p></div>' +
      '<div class="price-explainer-item"><strong>' + escapeHtml(t.ptcTitle) + '</strong><p>' + escapeHtml(t.ptcDesc) + '</p></div>' +
      '<div class="price-explainer-item"><strong>' + escapeHtml(t.mrpTitle) + '</strong><p>' + escapeHtml(t.mrpDesc) + '</p></div>' +
      '</div>' +
      '</div>' +
      '<div class="stock-controls">' +
      '<div class="field-group">' +
      '<label for="stock-search-input" class="field-label">' + escapeHtml(t.searchLabel) + '</label>' +
      '<input id="stock-search-input" type="search" class="field-input" value="' + escapeHtml(uiState.search) + '" placeholder="' + escapeHtml(t.searchPlaceholder) + '">' +
      '</div>' +
      '<div class="field-group">' +
      '<label for="stock-category-select" class="field-label">' + escapeHtml(t.categoryLabel) + '</label>' +
      '<select id="stock-category-select" class="field-select">' + catOptions + '</select>' +
      '</div>' +
      '<div class="field-group">' +
      '<label for="stock-status-select" class="field-label">' + escapeHtml(t.statusLabel) + '</label>' +
      '<select id="stock-status-select" class="field-select">' +
      '<option value="all"' + (uiState.status === 'all' ? ' selected' : '') + '>' + escapeHtml(t.statusAll) + '</option>' +
      '<option value="in_stock"' + (uiState.status === 'in_stock' ? ' selected' : '') + '>' + escapeHtml(t.statusIn) + '</option>' +
      '<option value="low_stock"' + (uiState.status === 'low_stock' ? ' selected' : '') + '>' + escapeHtml(t.statusLow) + '</option>' +
      '<option value="out_of_stock"' + (uiState.status === 'out_of_stock' ? ' selected' : '') + '>' + escapeHtml(t.statusOut) + '</option>' +
      '</select>' +
      '</div>' +
      '<div class="field-group">' +
      '<label for="stock-sort-select" class="field-label">' + escapeHtml(t.sortLabel) + '</label>' +
      '<select id="stock-sort-select" class="field-select">' +
      '<option value="brand_asc"' + (uiState.sort === 'brand_asc' ? ' selected' : '') + '>' + escapeHtml(t.sortBrandAsc) + '</option>' +
      '<option value="generic_asc"' + (uiState.sort === 'generic_asc' ? ' selected' : '') + '>' + escapeHtml(t.sortGenericAsc) + '</option>' +
      '<option value="ptc_asc"' + (uiState.sort === 'ptc_asc' ? ' selected' : '') + '>' + escapeHtml(t.sortPtcAsc) + '</option>' +
      '<option value="ptc_desc"' + (uiState.sort === 'ptc_desc' ? ' selected' : '') + '>' + escapeHtml(t.sortPtcDesc) + '</option>' +
      '<option value="savings_desc"' + (uiState.sort === 'savings_desc' ? ' selected' : '') + '>' + escapeHtml(t.sortSavingsDesc) + '</option>' +
      '</select>' +
      '</div>' +
      '</div>' +
      '<div class="stock-subtoolbar">' +
      '<p class="stock-result-meta">' + escapeHtml(showingText) + '</p>' +
      '<div class="stock-actions-row">' +
      '<label class="checkbox-control">' +
      '<input type="checkbox" id="stock-multibrand-check"' + (uiState.multiBrandOnly ? ' checked' : '') + '>' +
      '<span>' + escapeHtml(t.multiBrandToggle) + '</span>' +
      '</label>' +
      '<button type="button" id="stock-export-btn" class="btn btn-small">' + escapeHtml(t.exportCsv) + '</button>' +
      '</div>' +
      '</div>' +
      buildComparePanelHtml(t) +
      tableContentHtml +
      (filtered.length > 0
        ? '<div class="stock-pagination">' +
          '<p class="stock-result-meta mono">' + escapeHtml(t.pageInfo) + ' ' + uiState.page + ' / ' + totalPages + '</p>' +
          '<div class="pagination-controls">' +
          '<button type="button" id="stock-prev-btn" class="btn btn-small"' + (uiState.page <= 1 ? ' disabled' : '') + '>' + escapeHtml(t.prevPage) + '</button>' +
          '<button type="button" id="stock-next-btn" class="btn btn-small"' + (uiState.page >= totalPages ? ' disabled' : '') + '>' + escapeHtml(t.nextPage) + '</button>' +
          '<button type="button" id="stock-toggle-all-btn" class="btn btn-small">' +
          escapeHtml(uiState.pageSize >= filtered.length ? t.showPaged : t.showAll) +
          '</button>' +
          '</div>' +
          '</div>'
        : '');

    // Bind events
    var searchInput = document.getElementById('stock-search-input');
    if (searchInput) {
      if (keepSearchFocus) {
        searchInput.focus();
        if (selectionStart !== null) {
          searchInput.setSelectionRange(selectionStart, selectionStart);
        }
      }
      searchInput.addEventListener('input', function (e) {
        uiState.search = e.target.value;
        uiState.page = 1;
        render();
      });
    }

    var catSelect = document.getElementById('stock-category-select');
    if (catSelect) {
      catSelect.addEventListener('change', function (e) {
        uiState.category = e.target.value;
        uiState.page = 1;
        render();
      });
    }

    var statusSelect = document.getElementById('stock-status-select');
    if (statusSelect) {
      statusSelect.addEventListener('change', function (e) {
        uiState.status = e.target.value;
        uiState.page = 1;
        render();
      });
    }

    var sortSelect = document.getElementById('stock-sort-select');
    if (sortSelect) {
      sortSelect.addEventListener('change', function (e) {
        uiState.sort = e.target.value;
        uiState.page = 1;
        render();
      });
    }

    var multiCheck = document.getElementById('stock-multibrand-check');
    if (multiCheck) {
      multiCheck.addEventListener('change', function (e) {
        uiState.multiBrandOnly = e.target.checked;
        uiState.page = 1;
        render();
      });
    }

    var exportBtn = document.getElementById('stock-export-btn');
    if (exportBtn) {
      exportBtn.addEventListener('click', function () {
        exportFilteredCsv(filtered);
      });
    }

    var clearBtn = document.getElementById('stock-clear-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        uiState.search = '';
        uiState.category = 'all';
        uiState.status = 'all';
        uiState.multiBrandOnly = false;
        uiState.page = 1;
        render();
      });
    }

    var closeCompare = document.getElementById('close-compare-btn');
    if (closeCompare) {
      closeCompare.addEventListener('click', function () {
        uiState.compareSalt = null;
        render();
      });
    }

    mount.querySelectorAll('[data-compare-salt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        uiState.compareSalt = btn.getAttribute('data-compare-salt');
        render();
        var panel = document.getElementById('salt-compare-panel');
        if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    });

    var prevBtn = document.getElementById('stock-prev-btn');
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        if (uiState.page > 1) {
          uiState.page--;
          render();
        }
      });
    }

    var nextBtn = document.getElementById('stock-next-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (uiState.page < totalPages) {
          uiState.page++;
          render();
        }
      });
    }

    var toggleAllBtn = document.getElementById('stock-toggle-all-btn');
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener('click', function () {
        uiState.pageSize = uiState.pageSize >= filtered.length ? 15 : 9999;
        uiState.page = 1;
        render();
      });
    }
  }

  function notifyStockChange() {
    stockListeners.forEach(function (fn) {
      try {
        fn(stockItems);
      } catch (err) {
        // Ignore subscriber error
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (window.UPFSDAPortal) {
      window.UPFSDAPortal.stockStore = {
        getItems: function () {
          return stockItems.map(function (i) {
            return Object.assign({}, i);
          });
        },
        mergeOrUpdateItems: function (incomingRows) {
          var bySku = {};
          stockItems.forEach(function (item, idx) {
            bySku[item.sku.toUpperCase()] = idx;
          });
          var added = 0;
          var updated = 0;
          incomingRows.forEach(function (row) {
            var key = row.sku.toUpperCase();
            if (bySku[key] !== undefined) {
              stockItems[bySku[key]] = Object.assign({}, stockItems[bySku[key]], row);
              updated++;
            } else {
              stockItems.push(Object.assign({}, row));
              bySku[key] = stockItems.length - 1;
              added++;
            }
          });
          uiState.page = 1;
          render();
          notifyStockChange();
          return { added: added, updated: updated, total: stockItems.length };
        },
        resetToBaseline: function () {
          stockItems = (window.INITIAL_MEDICINE_STOCK || []).map(function (item) {
            return Object.assign({}, item);
          });
          uiState.compareSalt = null;
          uiState.page = 1;
          render();
          notifyStockChange();
        },
        onStockChange: function (cb) {
          if (typeof cb === 'function') stockListeners.push(cb);
        }
      };
      window.UPFSDAPortal.onLanguageChange(render);
    }
    render();
  });
})();
