# UP FSDA Hospital Pharmacy Compliance Portal (Specimen Reference)

Public, no-login hospital pharmacy disclosure portal designed in alignment with **Uttar Pradesh Food Safety and Drug Administration (UP FSDA) Circular FSDA/OC/2026-27/3208** (effective 1 November 2026).

## Live Demo

`https://mohdhaziq-work.github.io/up-fsda-pharmacy-portal/`

## Key Capabilities

- **Bilingual Patient & Inspector Interface (English / Hindi):** Instant client-side language switching across all compliance disclosures, tables, and printable placards.
- **IPD & OPD Counter Switcher:** Separate licensed premises, Form 20 & Form 21 retail drug licence registers, and shift-wise UP Pharmacy Council registered pharmacist directories (with written-consent notes and strict exclusion of sensitive personal IDs).
- **Searchable Medicine Stock & Hospital PTR/PTC Ledger:** 48 hospital medicines and surgical consumables with Manufacturer, Brand Name, Generic Salt, Stock Availability, PTR, PTC, and MRP, plus side-by-side **Generic Salt Comparison** and CSV export.
- **Browser-Based Weekly CSV Stock Uploader & Audit Log:** Validates Marg ERP, Busy, or Excel `.csv` exports locally (catching missing generic salts, invalid numbers, and PTC exceeding MRP), updates the live table and masthead timestamp, and logs weekly updates.
- **Zero-Dependency Scannable SVG QR Code & A4 Counter Poster:** Custom domain preview, ISO/IEC 18004 scannable SVG QR generator, and single-page `@media print` bilingual A4 counter placard.
- **8-Point UP FSDA Inspection Readiness Checklist:** Interactive verification ledger aligned with Drug Inspector checks.

## Legal & Specimen Notice

This repository contains clearly marked specimen hospital, licence, pharmacist, and pricing data for demonstration only. It is not an active dispensary or e-pharmacy. Before deploying for a licensed pharmacy, replace all values in `js/config.js`, `js/data-branches.js`, and `js/data-stock.js` with verified particulars matching original UP FSDA drug licence documents.
