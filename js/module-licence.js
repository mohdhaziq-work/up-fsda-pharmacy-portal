/* Phase 2 Controller: Branch Switcher, Form 20/21 Drug Licence Table & Shift Pharmacists */

(function () {
  'use strict';

  var activeBranchId = 'ipd';
  var branchListeners = [];

  var COPY = {
    en: {
      branchSelectLabel: 'Select pharmacy counter',
      firmTerm: 'Firm Name on Drug Licence',
      holderTerm: 'Licence Holder / Authorized Signatory',
      authorityTerm: 'Drug Licensing Authority',
      addressTerm: 'Licensed Premises Address',
      hoursTerm: 'Dispensing Hours',
      scopeTerm: 'Licensed Dispensing Scope',
      licenceHeading: 'Retail Drug Licence Register (Form 20 & Form 21)',
      licenceMeta: 'Verified against original UP FSDA certificates (Specimen IDs)',
      colForm: 'Licence Form',
      colNumber: 'Licence Number',
      colScope: 'Authorized Scope & Rule Reference',
      colIssued: 'Issue Date',
      colValid: 'Valid Upto',
      colStatus: 'Status',
      statusActive: 'Active (Sample)',
      pharmHeading: 'Appointed Registered Pharmacists (Shift-Wise)',
      pharmMeta: 'All shifts staffed by UP Pharmacy Council registered pharmacists',
      regTerm: 'UPPC Reg. No.',
      councilTerm: 'Council',
      validTerm: 'Reg. Valid Upto',
      shiftTerm: 'Duty Shift',
      consentNote: 'Photograph and registration number published with pharmacist consent.',
      privacyCallout:
        'Statutory privacy protection: In line with UP FSDA guidance, personal identifiers such as Aadhaar number, PAN, private residential address, or personal mobile numbers of pharmacists are intentionally excluded from this public page.'
    },
    hi: {
      branchSelectLabel: 'फार्मेसी काउंटर चुनें',
      firmTerm: 'लाइसेंस पर दर्ज फर्म का नाम',
      holderTerm: 'लाइसेंस धारक / अधिकृत हस्ताक्षरकर्ता',
      authorityTerm: 'औषधि अनुज्ञापन प्राधिकारी',
      addressTerm: 'अनुज्ञप्त परिसर का पता',
      hoursTerm: 'दवा वितरण का समय',
      scopeTerm: 'अनुज्ञप्त वितरण क्षेत्र',
      licenceHeading: 'खुदरा औषधि लाइसेंस पंजिका (फॉर्म 20 एवं फॉर्म 21)',
      licenceMeta: 'मूल यूपी एफएसडीए प्रमाणपत्रों के अनुरूप (नमूना संख्याएँ)',
      colForm: 'लाइसेंस फॉर्म',
      colNumber: 'लाइसेंस संख्या',
      colScope: 'अधिकृत कार्यक्षेत्र व नियम संदर्भ',
      colIssued: 'जारी तिथि',
      colValid: 'वैधता तिथि',
      colStatus: 'स्थिति',
      statusActive: 'सक्रिय (नमूना)',
      pharmHeading: 'नियुक्त पंजीकृत फार्मासिस्ट (शिफ्ट के अनुसार)',
      pharmMeta: 'सभी शिफ्टों में यूपी फार्मेसी काउंसिल पंजीकृत फार्मासिस्ट तैनात',
      regTerm: 'यूपीपीसी पंजीकरण सं.',
      councilTerm: 'परिषद',
      validTerm: 'पंजीकरण वैधता',
      shiftTerm: 'ड्यूटी शिफ्ट',
      consentNote: 'फोटो और पंजीकरण संख्या फार्मासिस्ट की सहमति से प्रकाशित।',
      privacyCallout:
        'वैधानिक गोपनीयता सुरक्षा: यूपी एफएसडीए के निर्देशों के अनुरूप इस सार्वजनिक पृष्ठ पर फार्मासिस्ट का आधार, पैन, निजी घर का पता या निजी मोबाइल नंबर प्रकाशित नहीं किया गया है।'
    }
  };

  function getActiveBranch() {
    var list = window.PHARMACY_BRANCHES || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === activeBranchId) return list[i];
    }
    return list[0] || null;
  }

  /* Crisp, dignified flat institutional vector portrait (clinical coat + collar + badge) */
  function buildPharmacistPortraitSvg(pharmacist, altLabel) {
    var v = pharmacist.avatarVariant || 'male-coat';
    var isFemale = v.indexOf('female') === 0;
    var hasGlasses = v.indexOf('glasses') !== -1;

    var hairPath = isFemale
      ? '<path d="M18 30C18 16 24 10 32 10C40 10 46 16 46 30L47 41H41V29C41 23 37 19 32 19C27 19 23 23 23 29V41H17L18 30Z" fill="#1F3232"/>'
      : '<path d="M21 25C21 16 25 11 32 11C39 11 43 16 43 25C41 21 38 19 32 19C26 19 23 21 21 25Z" fill="#1F3232"/>';

    var glassesMarkup = hasGlasses
      ? '<rect x="25" y="26" width="5.5" height="3.8" rx="1" stroke="#0E5A5A" stroke-width="1.1" fill="none"/>' +
        '<rect x="33.5" y="26" width="5.5" height="3.8" rx="1" stroke="#0E5A5A" stroke-width="1.1" fill="none"/>' +
        '<line x1="30.5" y1="27.8" x2="33.5" y2="27.8" stroke="#0E5A5A" stroke-width="1.1"/>'
      : '';

    return (
      '<svg width="64" height="76" viewBox="0 0 64 76" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' +
      escapeHtml(altLabel) +
      '">' +
      '<rect width="64" height="76" fill="#EDF5F4"/>' +
      '<line x1="0" y1="60" x2="64" y2="60" stroke="#D5DFDD" stroke-width="1"/>' +
      hairPath +
      '<ellipse cx="32" cy="29" rx="9.5" ry="11" fill="#F4DAC7" stroke="#C9A892" stroke-width="0.9"/>' +
      '<circle cx="28.5" cy="28" r="1.1" fill="#1F3232"/>' +
      '<circle cx="35.5" cy="28" r="1.1" fill="#1F3232"/>' +
      '<path d="M29 33.5C30.8 34.8 33.2 34.8 35 33.5" stroke="#8C6552" stroke-width="1.1" stroke-linecap="round"/>' +
      glassesMarkup +
      '<rect x="28.5" y="39" width="7" height="7" fill="#E8C9B4"/>' +
      '<path d="M10 76V57C10 49.5 18 45 32 45C46 45 54 49.5 54 57V76H10Z" fill="#FFFFFF" stroke="#0E5A5A" stroke-width="1.3"/>' +
      '<path d="M26 45L32 58L38 45" fill="#0E5A5A"/>' +
      '<path d="M23 45.5L32 60L41 45.5" stroke="#9FB2AF" stroke-width="1" fill="none"/>' +
      '<rect x="38" y="59" width="11" height="7" rx="1" fill="#EDF5F4" stroke="#0E5A5A" stroke-width="1"/>' +
      '<line x1="40.5" y1="62.5" x2="46.5" y2="62.5" stroke="#0E5A5A" stroke-width="1.2"/>' +
      '</svg>'
    );
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function render() {
    var mount = document.getElementById('mount-licence-pharmacists');
    if (!mount || !window.PHARMACY_BRANCHES) return;

    var lang = window.UPFSDAPortal ? window.UPFSDAPortal.getLanguage() : 'en';
    var t = COPY[lang] || COPY.en;
    var branch = getActiveBranch();
    if (!branch) return;

    mount.className = 'licence-module';

    var tabsHtml = window.PHARMACY_BRANCHES.map(function (b) {
      var selected = b.id === branch.id;
      return (
        '<button type="button" role="tab" class="branch-tab" data-branch-id="' +
        escapeHtml(b.id) +
        '" aria-selected="' +
        (selected ? 'true' : 'false') +
        '">' +
        escapeHtml(b.tabLabel[lang]) +
        '</button>'
      );
    }).join('');

    var licenceRowsHtml = branch.licences
      .map(function (lic) {
        return (
          '<tr>' +
          '<td><strong>' + escapeHtml(lic.form) + '</strong></td>' +
          '<td class="mono"><strong>' + escapeHtml(lic.number) + '</strong></td>' +
          '<td><div>' + escapeHtml(lic.scope[lang]) + '</div><div class="sub-meta">' + escapeHtml(lic.ruleRef) + '</div></td>' +
          '<td class="mono">' + escapeHtml(lic.issueDate) + '</td>' +
          '<td class="mono">' + escapeHtml(lic.validUpto) + '</td>' +
          '<td><span class="status-tag status-tag-ok"><span class="status-dot" aria-hidden="true"></span>' +
          escapeHtml(t.statusActive) +
          '</span></td>' +
          '</tr>'
        );
      })
      .join('');

    var pharmacistsHtml = branch.pharmacists
      .map(function (ph) {
        var alt = ph.name[lang] + ', ' + ph.role[lang];
        return (
          '<article class="pharmacist-card">' +
          '<div class="pharmacist-top">' +
          '<div class="pharmacist-avatar">' + buildPharmacistPortraitSvg(ph, alt) + '</div>' +
          '<div>' +
          '<h4 class="pharmacist-name">' + escapeHtml(ph.name[lang]) + '</h4>' +
          '<p class="pharmacist-qual">' + escapeHtml(ph.qualification) + '</p>' +
          '<p class="pharmacist-role">' + escapeHtml(ph.role[lang]) + '</p>' +
          '</div>' +
          '</div>' +
          '<dl class="pharmacist-details">' +
          '<div class="pharmacist-row"><dt>' + escapeHtml(t.regTerm) + '</dt><dd class="mono">' + escapeHtml(ph.regNumber) + '</dd></div>' +
          '<div class="pharmacist-row"><dt>' + escapeHtml(t.councilTerm) + '</dt><dd>' + escapeHtml(ph.council[lang]) + '</dd></div>' +
          '<div class="pharmacist-row"><dt>' + escapeHtml(t.validTerm) + '</dt><dd class="mono">' + escapeHtml(ph.validUpto) + '</dd></div>' +
          '<div class="pharmacist-row"><dt>' + escapeHtml(t.shiftTerm) + '</dt><dd>' + escapeHtml(ph.shift[lang]) + '</dd></div>' +
          '</dl>' +
          '<p class="pharmacist-consent">' + escapeHtml(t.consentNote) + '</p>' +
          '</article>'
        );
      })
      .join('');

    mount.innerHTML =
      '<div class="branch-toolbar">' +
      '<div class="branch-tabs" role="tablist" aria-label="' + escapeHtml(t.branchSelectLabel) + '">' +
      tabsHtml +
      '</div>' +
      '<p class="branch-hours mono">' + escapeHtml(branch.counterCode) + '</p>' +
      '</div>' +
      '<dl class="premises-ledger">' +
      '<div class="premises-item"><dt class="premises-term">' + escapeHtml(t.firmTerm) + '</dt><dd class="premises-value">' + escapeHtml(branch.firmName[lang]) + '</dd></div>' +
      '<div class="premises-item"><dt class="premises-term">' + escapeHtml(t.holderTerm) + '</dt><dd class="premises-value">' + escapeHtml(branch.licenceHolder[lang]) + '</dd></div>' +
      '<div class="premises-item"><dt class="premises-term">' + escapeHtml(t.authorityTerm) + '</dt><dd class="premises-value">' + escapeHtml(branch.licensingAuthority[lang]) + '</dd></div>' +
      '<div class="premises-item"><dt class="premises-term">' + escapeHtml(t.addressTerm) + '</dt><dd class="premises-value">' + escapeHtml(branch.premisesAddress[lang]) + '</dd></div>' +
      '<div class="premises-item"><dt class="premises-term">' + escapeHtml(t.hoursTerm) + '</dt><dd class="premises-value">' + escapeHtml(branch.operatingHours[lang]) + '</dd></div>' +
      '<div class="premises-item"><dt class="premises-term">' + escapeHtml(t.scopeTerm) + '</dt><dd class="premises-value">' + escapeHtml(branch.drugCategoryScope[lang]) + '</dd></div>' +
      '</dl>' +
      '<div class="sub-heading-row">' +
      '<h3 class="sub-heading">' + escapeHtml(t.licenceHeading) + '</h3>' +
      '<p class="sub-meta">' + escapeHtml(t.licenceMeta) + '</p>' +
      '</div>' +
      '<div class="table-scroll">' +
      '<table class="ledger-table">' +
      '<thead><tr>' +
      '<th scope="col">' + escapeHtml(t.colForm) + '</th>' +
      '<th scope="col">' + escapeHtml(t.colNumber) + '</th>' +
      '<th scope="col">' + escapeHtml(t.colScope) + '</th>' +
      '<th scope="col">' + escapeHtml(t.colIssued) + '</th>' +
      '<th scope="col">' + escapeHtml(t.colValid) + '</th>' +
      '<th scope="col">' + escapeHtml(t.colStatus) + '</th>' +
      '</tr></thead>' +
      '<tbody>' + licenceRowsHtml + '</tbody>' +
      '</table>' +
      '</div>' +
      '<div class="sub-heading-row">' +
      '<h3 class="sub-heading">' + escapeHtml(t.pharmHeading) + '</h3>' +
      '<p class="sub-meta">' + escapeHtml(t.pharmMeta) + '</p>' +
      '</div>' +
      '<div class="pharmacist-grid">' + pharmacistsHtml + '</div>' +
      '<p class="privacy-callout">' + escapeHtml(t.privacyCallout) + '</p>';

    mount.querySelectorAll('[data-branch-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var nextId = btn.getAttribute('data-branch-id');
        if (nextId && nextId !== activeBranchId) {
          activeBranchId = nextId;
          render();
          notifyBranchListeners();
        }
      });
    });
  }

  function notifyBranchListeners() {
    var branch = getActiveBranch();
    branchListeners.forEach(function (fn) {
      try {
        fn(branch);
      } catch (err) {
        // Ignore subscriber errors
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (window.UPFSDAPortal) {
      window.UPFSDAPortal.getActiveBranch = getActiveBranch;
      window.UPFSDAPortal.onBranchChange = function (cb) {
        if (typeof cb === 'function') branchListeners.push(cb);
      };
      window.UPFSDAPortal.onLanguageChange(render);
    }
    render();
  });
})();
