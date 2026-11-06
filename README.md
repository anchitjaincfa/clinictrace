# ClinicTrace

ClinicTrace is a polished interactive prototype for evidence-scoped verification of how clinician AI tools handle patient data.

> **Important:** Every vendor, product, score, destination, and finding is fictional. The app uses deterministic synthetic fixtures only. It is not HIPAA certification, legal advice, a security audit, a procurement recommendation, or an assessment of clinical quality.

## Product surfaces

- Searchable evidence directory with status and processing filters
- Reports with criterion-level observations, confidence, provenance, and limitations
- Two-to-three tool comparison
- Public methodology and transparent rubric
- Deliberately non-transmitting request form

## Trust boundary

- No uploads, clinical notes, accounts, analytics, cookies, or browser storage
- No externally hosted fonts, images, scripts, or embeds
- No real PHI
- Unknown evidence never becomes a pass
- Vendor assertions never become verified observations
- Restrictive headers are configured in `next.config.ts`
- Search indexing is disabled for this private prototype

## Quality gate

GitHub Actions runs TypeScript, ESLint, Vitest, and the Next.js production build. Vercel builds directly from this private repository; no local checkout is required.

## Future architecture

A later isolated runner may launch tools in disposable environments, inject only synthetic fixtures, retain minimal redacted metadata, sign evidence digests, and submit reports for human review. No such runner or real-world vendor conclusion is included here.

Copyright © 2026 Anchit Jain. All rights reserved. See [NOTICE.md](NOTICE.md).
