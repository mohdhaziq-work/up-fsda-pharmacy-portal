/* Single-Source Configuration for UP FSDA Hospital Pharmacy Compliance Portal
 * Replace the specimen values below with a client hospital's licensed particulars
 * before deploying to production.
 */

window.PHARMACY_CONFIG = {
  isSpecimen: true,
  circularRef: 'FSDA/OC/2026-27/3208',
  circularEffectiveDate: '01 Nov 2026',
  stateAuthority: {
    en: 'Food Safety and Drug Administration (FSDA), Uttar Pradesh',
    hi: 'खाद्य सुरक्षा एवं औषधि प्रशासन (एफएसडीए), उत्तर प्रदेश'
  },
  hospital: {
    name: {
      en: 'Sankalp Meridian Model Hospital Pharmacy',
      hi: 'संकल्प मेरिडियन मॉडल हॉस्पिटल फार्मेसी'
    },
    category: {
      en: 'Hospital In-Patient & Out-Patient Pharmacy Disclosure Portal',
      hi: 'चिकित्सालय अंतरंग एवं बहिरंग फार्मेसी सार्वजनिक प्रकटीकरण पोर्टल'
    },
    location: {
      en: 'Plot 14-B, Institutional Area, Sector 9, Lucknow, Uttar Pradesh 226010 (Specimen Address)',
      hi: 'प्लॉट 14-बी, संस्थागत क्षेत्र, सेक्टर 9, लखनऊ, उत्तर प्रदेश 226010 (नमूना पता)'
    },
    portalUrl: 'https://mohdhaziq-work.github.io/up-fsda-pharmacy-portal/',
    contactPhone: '+91 0522 000 0000 (Specimen)',
    contactEmail: 'compliance@sankalp-model-demo.in'
  },
  schedule: {
    lastUpdatedIso: '2026-12-02T09:30:00+05:30',
    lastUpdatedDisplay: {
      en: '02 Dec 2026, 09:30 IST',
      hi: '02 दिसम्बर 2026, 09:30 IST'
    },
    nextUpdateDisplay: {
      en: '09 Dec 2026 (Every Wednesday)',
      hi: '09 दिसम्बर 2026 (प्रत्येक बुधवार)'
    },
    responsibleOfficer: {
      en: 'Chief Hospital Pharmacist (Specimen)',
      hi: 'मुख्य चिकित्सालय फार्मासिस्ट (नमूना)'
    }
  }
};
