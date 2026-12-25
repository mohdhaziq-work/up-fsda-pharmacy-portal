/* Page 3: Dedicated Drug Licence & Shift-Wise Registered Pharmacists Page */

(function () {
  'use strict';

  var COPY = {
    en: {
      kicker: 'Statutory Verification Register',
      title: 'Drug Licence & Registered Pharmacists',
      lead: 'Official Form 20 and Form 21 retail drug licences, exact licensed premises particulars, and shift-wise Uttar Pradesh Pharmacy Council registered pharmacists.',
      firmTerm: 'Firm Name on Licence',
      holderTerm: 'Licence Holder / Authorized Signatory',
      authorityTerm: 'Drug Licensing Authority',
      addressTerm: 'Licensed Premises Address',
      hoursTerm: 'Dispensing Hours',
      scopeTerm: 'Authorized Dispensing Scope',
      licHeading: 'Retail Drug Licence Register (Form 20 & Form 21)',
      colForm: 'Form',
      colNum: 'Licence Number',
      colScope: 'Authorized Scope & Rule',
      colIssued: 'Issued',
      colValid: 'Valid Upto',
      colStatus: 'Status',
      activeTag: 'Active (Sample)',
      pharmHeading: 'Appointed Registered Pharmacists',
      regTerm: 'UPPC Reg. No.',
      councilTerm: 'Council',
      validTerm: 'Reg. Valid Upto',
      shiftTerm: 'Duty Shift',
      consent: 'Published with written pharmacist consent.',
      privacy:
        'Privacy protection: Personal identifiers such as Aadhaar number, PAN, home address, and private phone numbers of pharmacists are excluded from public display.'
    },
    hi: {
      kicker: 'वैधानिक सत्यापन पंजिका',
      title: 'औषधि अनुज्ञप्ति एवं पंजीकृत फार्मासिस्ट',
      lead: 'आधिकारिक फॉर्म 20 और फॉर्म 21 खुदरा औषधि लाइसेंस, अनुज्ञप्त परिसर का सटीक पता तथा शिफ्ट-वार उत्तर प्रदेश फार्मेसी काउंसिल पंजीकृत फार्मासिस्ट।',
      firmTerm: 'लाइसेंस पर फर्म का नाम',
      holderTerm: 'लाइसेंस धारक / अधिकृत हस्ताक्षरकर्ता',
      authorityTerm: 'औषधि अनुज्ञापन प्राधिकारी',
      addressTerm: 'अनुज्ञप्त परिसर का पता',
      hoursTerm: 'दवा वितरण का समय',
      scopeTerm: 'अधिकृत वितरण क्षेत्र',
      licHeading: 'खुदरा औषधि लाइसेंस पंजिका (फॉर्म 20 व फॉर्म 21)',
      colForm: 'फॉर्म',
      colNum: 'लाइसेंस संख्या',
      colScope: 'अधिकृत कार्यक्षेत्र व नियम',
      colIssued: 'जारी तिथि',
      colValid: 'वैधता तिथि',
      colStatus: 'स्थिति',
      activeTag: 'सक्रिय (नमूना)',
      pharmHeading: 'नियुक्त पंजीकृत फार्मासिस्ट',
      regTerm: 'यूपीपीसी पंजीकरण सं.',
      councilTerm: 'परिषद',
      validTerm: 'पंजीकरण वैधता',
      shiftTerm: 'ड्यूटी शिफ्ट',
      consent: 'फार्मासिस्ट की लिखित सहमति से प्रकाशित।',
      privacy:
        'गोपनीयता सुरक्षा: इस सार्वजनिक पृष्ठ पर फार्मासिस्ट का आधार, पैन, घर का पता या निजी फोन नंबर प्रदर्शित नहीं किया गया है।'
    }
  };

  function buildPortraitSvg(ph, alt) {
    var v = ph.avatarVariant || 'male-coat';
    var isFemale = v.indexOf('female') === 0;
    var hasGlasses = v.indexOf('glasses') !== -1;
    var hair = isFemale
      ? '<path d="M18 30C18 16 24 10 32 10C40 10 46 16 46 30L47 41H41V29C41 23 37 19 32 19C27 19 23 23 23 29V41H17L18 30Z" fill="#1F3230"/>'
      : '<path d="M21 25C21 16 25 11 32 11C39 11 43 16 43 25C41 21 38 19 32 19C26 19 23 21 21 25Z" fill="#1F3230"/>';
    var glasses = hasGlasses
      ? '<rect x="25" y="26" width="5.5" height="3.8" rx="1" stroke="#0F5149" stroke-width="1.1" fill="none"/>' +
        '<rect x="33.5" y="26" width="5.5" height="3.8" rx="1" stroke="#0F5149" stroke-width="1.1" fill="none"/>' +
        '<line x1="30.5" y1="27.8" x2="33.5" y2="27.8" stroke="#0F5149" stroke-width="1.1"/>'
      : '';
    return (
      '<svg width="64" height="76" viewBox="0 0 64 76" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + alt + '">' +
      '<rect width="64" height="76" fill="#EDF5F3"/>' +
      hair +
      '<ellipse cx="32" cy="29" rx="9.5" ry="11" fill="#F4DAC7" stroke="#C9A892" stroke-width="0.9"/>' +
      '<circle cx="28.5" cy="28" r="1.1" fill="#1F3230"/>' +
      '<circle cx="35.5" cy="28" r="1.1" fill="#1F3230"/>' +
      '<path d="M29 33.5C30.8 34.8 33.2 34.8 35 33.5" stroke="#8C6552" stroke-width="1.1" stroke-linecap="round"/>' +
      glasses +
      '<rect x="28.5" y="39" width="7" height="7" fill="#E8C9B4"/>' +
      '<path d="M10 76V57C10 49.5 18 45 32 45C46 45 54 49.5 54 57V76H10Z" fill="#FFFFFF" stroke="#0F5149" stroke-width="1.3"/>' +
      '<path d="M26 45L32 58L38 45" fill="#0F5149"/>' +
      '<rect x="38" y="59" width="11" height="7" rx="1" fill="#EDF5F3" stroke="#0F5149" stroke-width="1"/>' +
      '</svg>'
    );
  }

  function render() {
    var root = document.getElementById('page-licence-root');
    var store = window.PortalStore;
    if (!root || !store || !window.PHARMACY_BRANCHES) return;

    var lang = store.getLang();
    var t = COPY[lang] || COPY.en;
    var esc = store.escapeHtml;
    var branch = store.getActiveBranch();
    if (!branch) return;

    var tabsHtml = window.PHARMACY_BRANCHES.map(function (b) {
      return (
        '<button type="button" role="tab" class="seg-tab" data-branch="' + esc(b.id) + '" aria-selected="' +
        (b.id === branch.id ? 'true' : 'false') + '">' +
        esc(b.tabLabel[lang]) +
        '</button>'
      );
    }).join('');

    var licRows = branch.licences
      .map(function (l) {
        return (
          '<tr>' +
          '<td><strong>' + esc(l.form) + '</strong></td>' +
          '<td class="mono"><strong>' + esc(l.number) + '</strong></td>' +
          '<td><div>' + esc(l.scope[lang]) + '</div><div class="med-sub">' + esc(l.ruleRef) + '</div></td>' +
          '<td class="mono">' + esc(l.issueDate) + '</td>' +
          '<td class="mono">' + esc(l.validUpto) + '</td>' +
          '<td><span class="tag tag-ok"><span class="tag-dot" aria-hidden="true"></span>' + esc(t.activeTag) + '</span></td>' +
          '</tr>'
        );
      })
      .join('');

    var pharmCards = branch.pharmacists
      .map(function (ph) {
        return (
          '<article class="pharm-card">' +
          '<div class="pharm-head">' +
          '<div class="pharm-photo">' + buildPortraitSvg(ph, esc(ph.name[lang])) + '</div>' +
          '<div>' +
          '<h3 class="pharm-name">' + esc(ph.name[lang]) + '</h3>' +
          '<p class="pharm-qual">' + esc(ph.qualification) + '</p>' +
          '<p class="med-sub">' + esc(ph.role[lang]) + '</p>' +
          '</div>' +
          '</div>' +
          '<dl class="pharm-list">' +
          '<div class="pharm-row"><dt>' + esc(t.regTerm) + '</dt><dd class="mono">' + esc(ph.regNumber) + '</dd></div>' +
          '<div class="pharm-row"><dt>' + esc(t.councilTerm) + '</dt><dd>' + esc(ph.council[lang]) + '</dd></div>' +
          '<div class="pharm-row"><dt>' + esc(t.validTerm) + '</dt><dd class="mono">' + esc(ph.validUpto) + '</dd></div>' +
          '<div class="pharm-row"><dt>' + esc(t.shiftTerm) + '</dt><dd>' + esc(ph.shift[lang]) + '</dd></div>' +
          '</dl>' +
          '<p class="med-sub">' + esc(t.consent) + '</p>' +
          '</article>'
        );
      })
      .join('');

    root.innerHTML =
      '<section class="page-header">' +
      '<div class="container page-header-row">' +
      '<div>' +
      '<p class="page-kicker">' + esc(t.kicker) + '</p>' +
      '<h1 class="page-title">' + esc(t.title) + '</h1>' +
      '<p class="page-lead">' + esc(t.lead) + '</p>' +
      '</div>' +
      '<span class="tag tag-ok mono">' + esc(branch.counterCode) + '</span>' +
      '</div>' +
      '</section>' +
      '<div class="container page-body">' +
      '<div class="seg-tabs" role="tablist" aria-label="Select hospital pharmacy counter">' + tabsHtml + '</div>' +
      '<div class="panel">' +
      '<dl class="info-grid">' +
      '<div class="info-pair"><dt>' + esc(t.firmTerm) + '</dt><dd>' + esc(branch.firmName[lang]) + '</dd></div>' +
      '<div class="info-pair"><dt>' + esc(t.holderTerm) + '</dt><dd>' + esc(branch.licenceHolder[lang]) + '</dd></div>' +
      '<div class="info-pair"><dt>' + esc(t.authorityTerm) + '</dt><dd>' + esc(branch.licensingAuthority[lang]) + '</dd></div>' +
      '<div class="info-pair"><dt>' + esc(t.addressTerm) + '</dt><dd>' + esc(branch.premisesAddress[lang]) + '</dd></div>' +
      '<div class="info-pair"><dt>' + esc(t.hoursTerm) + '</dt><dd>' + esc(branch.operatingHours[lang]) + '</dd></div>' +
      '<div class="info-pair"><dt>' + esc(t.scopeTerm) + '</dt><dd>' + esc(branch.drugCategoryScope[lang]) + '</dd></div>' +
      '</dl>' +
      '</div>' +
      '<div class="block-gap">' +
      '<h2 class="block-heading">' + esc(t.licHeading) + '</h2>' +
      '<div class="table-card"><table class="data-table">' +
      '<thead><tr><th>' + esc(t.colForm) + '</th><th>' + esc(t.colNum) + '</th><th>' + esc(t.colScope) + '</th><th>' + esc(t.colIssued) + '</th><th>' + esc(t.colValid) + '</th><th>' + esc(t.colStatus) + '</th></tr></thead>' +
      '<tbody>' + licRows + '</tbody></table></div>' +
      '</div>' +
      '<div class="block-gap">' +
      '<h2 class="block-heading">' + esc(t.pharmHeading) + '</h2>' +
      '<div class="pharm-grid">' + pharmCards + '</div>' +
      '<p class="note-strip">' + esc(t.privacy) + '</p>' +
      '</div>' +
      '</div>';

    root.querySelectorAll('[data-branch]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.getAttribute('data-branch');
        if (next && next !== store.getBranchId()) {
          store.setBranchId(next);
          render();
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (window.PortalStore) window.PortalStore.onLangChange(render);
    render();
  });
})();
