/* Phase 2 Data: Specimen IPD & OPD Branch Licences and Shift-Wise Pharmacists
 * All licence numbers, UPPC IDs, and individual names are clearly marked specimen placeholders.
 */

window.PHARMACY_BRANCHES = [
  {
    id: 'ipd',
    tabLabel: {
      en: 'IPD In-Patient Pharmacy (Main Block)',
      hi: 'आईपीडी अंतरंग फार्मेसी (मुख्य ब्लॉक)'
    },
    counterCode: 'COUNTER-IPD-01',
    firmName: {
      en: 'Sankalp Meridian Model Hospital Pharmacy (IPD Unit)',
      hi: 'संकल्प मेरिडियन मॉडल हॉस्पिटल फार्मेसी (आईपीडी इकाई)'
    },
    licenceHolder: {
      en: 'Sankalp Meridian Healthcare Trust (Specimen Signatory: Dr. R. K. Verma)',
      hi: 'संकल्प मेरिडियन हेल्थकेयर ट्रस्ट (नमूना हस्ताक्षरकर्ता: डॉ. आर. के. वर्मा)'
    },
    premisesAddress: {
      en: 'Ground Floor, Main Hospital Block, Plot 14-B, Institutional Area, Sector 9, Lucknow, UP 226010 (Specimen)',
      hi: 'भूतल, मुख्य अस्पताल ब्लॉक, प्लॉट 14-बी, संस्थागत क्षेत्र, सेक्टर 9, लखनऊ, उ.प्र. 226010 (नमूना)'
    },
    licensingAuthority: {
      en: 'Assistant Commissioner (Drugs), Lucknow Division, UP FSDA',
      hi: 'सहायक आयुक्त (औषधि), लखनऊ मंडल, यूपी एफएसडीए'
    },
    operatingHours: {
      en: 'Open 24 Hours (All 7 Days, In-Patient & Emergency Dispensing)',
      hi: '24 घंटे खुला (सभी 7 दिन, अंतरंग एवं आपातकालीन वितरण)'
    },
    drugCategoryScope: {
      en: 'Retail Hospital Dispensing (Schedule C, C1, H, H1 & Surgical Consumables)',
      hi: 'अस्पताल खुदरा वितरण (शेड्यूल C, C1, H, H1 व सर्जिकल सामग्री)'
    },
    licences: [
      {
        form: 'Form 20',
        ruleRef: 'Rule 61(1), Drugs & Cosmetics Rules, 1945',
        scope: {
          en: 'Retail sale of drugs other than those specified in Schedule C, C(1) and X',
          hi: 'शेड्यूल C, C(1) और X के अतिरिक्त औषधियों की खुदरा बिक्री'
        },
        number: 'UP-LKO-20-SAMPLE-101',
        issueDate: '14 Apr 2024',
        validUpto: '13 Apr 2029',
        status: 'active'
      },
      {
        form: 'Form 21',
        ruleRef: 'Rule 61(2), Drugs & Cosmetics Rules, 1945',
        scope: {
          en: 'Retail sale of biological and special products specified in Schedule C and C(1)',
          hi: 'शेड्यूल C एवं C(1) में निर्दिष्ट जैविक व विशेष औषधियों की खुदरा बिक्री'
        },
        number: 'UP-LKO-21-SAMPLE-102',
        issueDate: '14 Apr 2024',
        validUpto: '13 Apr 2029',
        status: 'active'
      }
    ],
    pharmacists: [
      {
        id: 'ph-ipd-1',
        initials: 'AM',
        avatarVariant: 'male-glasses',
        name: {
          en: 'Arvind Mishra (Specimen)',
          hi: 'अरविन्द मिश्रा (नमूना)'
        },
        qualification: 'M.Pharm (Clinical Pharmacy)',
        role: {
          en: 'Chief Registered Pharmacist (In-Charge)',
          hi: 'मुख्य पंजीकृत फार्मासिस्ट (प्रभारी)'
        },
        regNumber: 'UPPC-SAMPLE-48219',
        council: {
          en: 'Uttar Pradesh Pharmacy Council',
          hi: 'उत्तर प्रदेश फार्मेसी काउंसिल'
        },
        validUpto: '31 Dec 2028',
        shift: {
          en: 'Day Shift: 08:00 to 16:00 IST',
          hi: 'दिवस पाली: 08:00 से 16:00 IST'
        }
      },
      {
        id: 'ph-ipd-2',
        initials: 'NS',
        avatarVariant: 'female-coat',
        name: {
          en: 'Neha Srivastava (Specimen)',
          hi: 'नेहा श्रीवास्तव (नमूना)'
        },
        qualification: 'B.Pharm',
        role: {
          en: 'Registered Pharmacist (IPD & ICU Counter)',
          hi: 'पंजीकृत फार्मासिस्ट (आईपीडी व आईसीयू काउंटर)'
        },
        regNumber: 'UPPC-SAMPLE-53904',
        council: {
          en: 'Uttar Pradesh Pharmacy Council',
          hi: 'उत्तर प्रदेश फार्मेसी काउंसिल'
        },
        validUpto: '31 Dec 2027',
        shift: {
          en: 'Evening Shift: 16:00 to 00:00 IST',
          hi: 'सायं पाली: 16:00 से 00:00 IST'
        }
      },
      {
        id: 'ph-ipd-3',
        initials: 'FK',
        avatarVariant: 'male-coat',
        name: {
          en: 'Farhan Khan (Specimen)',
          hi: 'फरहान खान (नमूना)'
        },
        qualification: 'D.Pharm',
        role: {
          en: 'Registered Pharmacist (Emergency Night Desk)',
          hi: 'पंजीकृत फार्मासिस्ट (आपातकालीन रात्रि डेस्क)'
        },
        regNumber: 'UPPC-SAMPLE-61248',
        council: {
          en: 'Uttar Pradesh Pharmacy Council',
          hi: 'उत्तर प्रदेश फार्मेसी काउंसिल'
        },
        validUpto: '31 Dec 2028',
        shift: {
          en: 'Night Shift: 00:00 to 08:00 IST',
          hi: 'रात्रि पाली: 00:00 से 08:00 IST'
        }
      }
    ]
  },
  {
    id: 'opd',
    tabLabel: {
      en: 'OPD Out-Patient Pharmacy (Diagnostic Wing)',
      hi: 'ओपीडी बहिरंग फार्मेसी (डायग्नोस्टिक विंग)'
    },
    counterCode: 'COUNTER-OPD-02',
    firmName: {
      en: 'Sankalp Meridian Model Hospital Pharmacy (OPD Unit)',
      hi: 'संकल्प मेरिडियन मॉडल हॉस्पिटल फार्मेसी (ओपीडी इकाई)'
    },
    licenceHolder: {
      en: 'Sankalp Meridian Healthcare Trust (Specimen Signatory: Dr. R. K. Verma)',
      hi: 'संकल्प मेरिडियन हेल्थकेयर ट्रस्ट (नमूना हस्ताक्षरकर्ता: डॉ. आर. के. वर्मा)'
    },
    premisesAddress: {
      en: 'Shop 02, Diagnostic Wing Gate 2, Plot 14-B, Institutional Area, Sector 9, Lucknow, UP 226010 (Specimen)',
      hi: 'दुकान 02, डायग्नोस्टिक विंग गेट 2, प्लॉट 14-बी, संस्थागत क्षेत्र, सेक्टर 9, लखनऊ, उ.प्र. 226010 (नमूना)'
    },
    licensingAuthority: {
      en: 'Assistant Commissioner (Drugs), Lucknow Division, UP FSDA',
      hi: 'सहायक आयुक्त (औषधि), लखनऊ मंडल, यूपी एफएसडीए'
    },
    operatingHours: {
      en: '08:00 to 22:00 IST (Monday to Sunday, OPD & Discharge Counter)',
      hi: '08:00 से 22:00 IST (सोमवार से रविवार, ओपीडी व डिस्चार्ज काउंटर)'
    },
    drugCategoryScope: {
      en: 'Out-Patient Prescription Dispensing (Schedule C, C1, H & OTC)',
      hi: 'बहिरंग रोगी औषधि वितरण (शेड्यूल C, C1, H व सामान्य औषधि)'
    },
    licences: [
      {
        form: 'Form 20',
        ruleRef: 'Rule 61(1), Drugs & Cosmetics Rules, 1945',
        scope: {
          en: 'Retail sale of drugs other than those specified in Schedule C, C(1) and X',
          hi: 'शेड्यूल C, C(1) और X के अतिरिक्त औषधियों की खुदरा बिक्री'
        },
        number: 'UP-LKO-20-SAMPLE-205',
        issueDate: '05 Jun 2024',
        validUpto: '04 Jun 2029',
        status: 'active'
      },
      {
        form: 'Form 21',
        ruleRef: 'Rule 61(2), Drugs & Cosmetics Rules, 1945',
        scope: {
          en: 'Retail sale of biological and special products specified in Schedule C and C(1)',
          hi: 'शेड्यूल C एवं C(1) में निर्दिष्ट जैविक व विशेष औषधियों की खुदरा बिक्री'
        },
        number: 'UP-LKO-21-SAMPLE-206',
        issueDate: '05 Jun 2024',
        validUpto: '04 Jun 2029',
        status: 'active'
      }
    ],
    pharmacists: [
      {
        id: 'ph-opd-1',
        initials: 'PT',
        avatarVariant: 'female-glasses',
        name: {
          en: 'Priya Tiwari (Specimen)',
          hi: 'प्रिया तिवारी (नमूना)'
        },
        qualification: 'B.Pharm',
        role: {
          en: 'Senior Registered Pharmacist (OPD Desk)',
          hi: 'वरिष्ठ पंजीकृत फार्मासिस्ट (ओपीडी डेस्क)'
        },
        regNumber: 'UPPC-SAMPLE-49731',
        council: {
          en: 'Uttar Pradesh Pharmacy Council',
          hi: 'उत्तर प्रदेश फार्मेसी काउंसिल'
        },
        validUpto: '31 Dec 2028',
        shift: {
          en: 'Morning Shift: 08:00 to 15:00 IST',
          hi: 'प्रातः पाली: 08:00 से 15:00 IST'
        }
      },
      {
        id: 'ph-opd-2',
        initials: 'SY',
        avatarVariant: 'male-coat',
        name: {
          en: 'Sandeep Yadav (Specimen)',
          hi: 'संदीप यादव (नमूना)'
        },
        qualification: 'D.Pharm',
        role: {
          en: 'Registered Pharmacist (OPD & Discharge)',
          hi: 'पंजीकृत फार्मासिस्ट (ओपीडी व डिस्चार्ज)'
        },
        regNumber: 'UPPC-SAMPLE-58412',
        council: {
          en: 'Uttar Pradesh Pharmacy Council',
          hi: 'उत्तर प्रदेश फार्मेसी काउंसिल'
        },
        validUpto: '31 Dec 2027',
        shift: {
          en: 'Evening Shift: 15:00 to 22:00 IST',
          hi: 'सायं पाली: 15:00 से 22:00 IST'
        }
      }
    ]
  }
];
