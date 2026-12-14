# Fathallah Haj Portfolio

Customer-first portfolio for [Fathallah Haj](https://fhaj.dev), an independent product and DevOps engineer building multilingual products, AI automation, and reliable cloud platforms.

![Portfolio social preview](public/og-image.png)

## What is included

- English, Arabic, and Hebrew routes with RTL/LTR layouts and localized metadata
- Real product case studies and approved public-facing screenshots
- Little Keepsakes case study with the versioned Android preview APK and explicit device-testing limits
- Customer-focused service paths for product delivery, AI automation, and platform reliability
- Project brief delivery through a validated Next.js Server Action and Resend
- Vercel Analytics, Speed Insights, sitemap, robots rules, and structured data
- Reduced-motion support and responsive layouts for desktop and mobile

## Local development

```bash
npm install
npm run dev
```

Copy `.env.example` to a local environment file and configure `RESEND_API_KEY` to enable project-brief delivery. Without it, the interface reports delivery as unavailable and keeps the direct email and WhatsApp paths visible.

## Verification

```bash
npm test
npm run lint
npm run build
```

## Updating the CV

The CV text lives in one file, `src/content/cv.json`. The `/cv` page reads it directly; the PDF at
`public/Fathallah_Haj_DevOps_CV_2026.pdf` is built from it on your machine and committed.

1. Edit `src/content/cv.json`.
2. Run `npm run cv:build`. It needs Python 3 with reportlab (`pip install reportlab==5.0.1`). It
   refuses to write a PDF that runs past one page.
3. Run `npm test`. A test fails with "Run: npm run cv:build" if the PDF was built from an older
   `cv.json`.
4. Commit `cv.json` and the PDF together.

Every rebuild changes the PDF's bytes, because it records the build time, so commit the PDF only
when `cv.json` changed. The old `_One_Page` and `_Full` PDF addresses redirect permanently to the
kept file (`next.config.ts`).

## Content boundaries

Public repository links are included only for public source. Private product code, administration surfaces, credentials, customer data, and sensitive systems are intentionally excluded. Case studies do not claim employers, customers, scale, revenue, or outcomes that are not supported by the referenced evidence.

The Little Keepsakes APK is a debug-signed preview for direct Android installation, not a Google Play release. Its physical-phone and craft checks are still pending.
