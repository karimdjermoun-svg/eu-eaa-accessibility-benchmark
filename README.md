# EU EAA & WCAG 2.2 AA Accessibility Benchmark (Open Dataset)

[![EAAPulse Live Badge](https://eaapulse.com/badge/eaapulse.com.svg)](https://eaapulse.com/badges) [![GitHub Marketplace Action](https://img.shields.io/badge/GitHub%20Marketplace-EAAPulse%20Action-2088FF?logo=githubactions&logoColor=white)](https://github.com/marketplace/actions/eaapulse-wcag-2-2-eaa-pre-audit) [![License: CC BY 4.0](https://img.shields.io/badge/License-CC%20BY%204.0-lightgrey.svg)](LICENSE) [![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25587695.svg)](https://doi.org/10.5281/zenodo.25587695)

Reproducible open dataset measuring automated **WCAG 2.2 AA & European Accessibility Act (EAA)** technical readiness across 20 major SaaS, fintech, developer-platform, and e-commerce homepages.

- **Snapshot UTC:** `2026-12-24T01:57:59.244Z`
- **Source API:** Live `GET https://eaapulse.com/api/check?url=https://<domain>` (20/20 live scans, 0 failed)
- **Score Distribution:** Mean **76.8**, Median **83.5**, Top **`netlify.com` (96 / A+)**, Bottom **`posthog.com` (29 / F)**
- **Most Common Primary Finding:** `button-name` (4/20), `landmarks-skip` (3/20), `duplicate-id` (3/20), `heading-hierarchy` (2/20), `media-autoplay` (2/20)

## Live Benchmark Table (20 Domains)

| # | Domain | Live Badge | Score (Grade) | Checks | Critical | Serious | Moderate | Primary Finding |
|---:|---|---|---:|---:|---:|---:|---:|---|
| 1 | [netlify.com](https://eaapulse.com/?url=https://netlify.com) | ![EAAPulse Badge](https://eaapulse.com/badge/netlify.com.svg) | **96** (A+) | 19/20 | 0 | 0 | 1 | `eaa-statement-link` |
| 2 | [notion.so](https://eaapulse.com/?url=https://notion.so) | ![EAAPulse Badge](https://eaapulse.com/badge/notion.so.svg) | **92** (A) | 18/20 | 0 | 0 | 2 | `landmarks-skip` |
| 3 | [stripe.com](https://eaapulse.com/?url=https://stripe.com) | ![EAAPulse Badge](https://eaapulse.com/badge/stripe.com.svg) | **92** (A) | 18/20 | 0 | 0 | 2 | `landmarks-skip` |
| 4 | [github.com](https://eaapulse.com/?url=https://github.com) | ![EAAPulse Badge](https://eaapulse.com/badge/github.com.svg) | **91** (A) | 18/20 | 0 | 0 | 3 | `duplicate-id` |
| 5 | [digitalocean.com](https://eaapulse.com/?url=https://digitalocean.com) | ![EAAPulse Badge](https://eaapulse.com/badge/digitalocean.com.svg) | **88** (B) | 17/20 | 0 | 0 | 3 | `heading-hierarchy` |
| 6 | [shopify.com](https://eaapulse.com/?url=https://shopify.com) | ![EAAPulse Badge](https://eaapulse.com/badge/shopify.com.svg) | **88** (B) | 18/20 | 0 | 1 | 1 | `media-autoplay` |
| 7 | [atlassian.com](https://eaapulse.com/?url=https://atlassian.com) | ![EAAPulse Badge](https://eaapulse.com/badge/atlassian.com.svg) | **86** (B) | 18/20 | 0 | 0 | 22 | `duplicate-id` |
| 8 | [intercom.com](https://eaapulse.com/?url=https://intercom.com) | ![EAAPulse Badge](https://eaapulse.com/badge/intercom.com.svg) | **86** (B) | 17/20 | 0 | 0 | 5 | `landmarks-skip` |
| 9 | [sentry.io](https://eaapulse.com/?url=https://sentry.io) | ![EAAPulse Badge](https://eaapulse.com/badge/sentry.io.svg) | **86** (B) | 18/20 | 0 | 0 | 24 | `duplicate-id` |
| 10 | [vercel.com](https://eaapulse.com/?url=https://vercel.com) | ![EAAPulse Badge](https://eaapulse.com/badge/vercel.com.svg) | **84** (B) | 18/20 | 1 | 0 | 1 | `viewport-zoom` |
| 11 | [figma.com](https://eaapulse.com/?url=https://figma.com) | ![EAAPulse Badge](https://eaapulse.com/badge/figma.com.svg) | **83** (B) | 17/20 | 0 | 2 | 2 | `link-name` |
| 12 | [twilio.com](https://eaapulse.com/?url=https://twilio.com) | ![EAAPulse Badge](https://eaapulse.com/badge/twilio.com.svg) | **78** (C) | 16/20 | 0 | 0 | 30 | `heading-hierarchy` |
| 13 | [supabase.com](https://eaapulse.com/?url=https://supabase.com) | ![EAAPulse Badge](https://eaapulse.com/badge/supabase.com.svg) | **76** (C) | 15/20 | 0 | 1 | 4 | `inline-contrast` |
| 14 | [hubspot.com](https://eaapulse.com/?url=https://hubspot.com) | ![EAAPulse Badge](https://eaapulse.com/badge/hubspot.com.svg) | **72** (C) | 17/20 | 3 | 1 | 1 | `button-name` |
| 15 | [linear.app](https://eaapulse.com/?url=https://linear.app) | ![EAAPulse Badge](https://eaapulse.com/badge/linear.app.svg) | **70** (C) | 16/20 | 1 | 0 | 9 | `button-name` |
| 16 | [cloudflare.com](https://eaapulse.com/?url=https://cloudflare.com) | ![EAAPulse Badge](https://eaapulse.com/badge/cloudflare.com.svg) | **66** (D) | 15/20 | 0 | 1 | 14 | `media-autoplay` |
| 17 | [datadoghq.com](https://eaapulse.com/?url=https://datadoghq.com) | ![EAAPulse Badge](https://eaapulse.com/badge/datadoghq.com.svg) | **60** (D) | 15/20 | 0 | 361 | 7 | `link-name` |
| 18 | [gitlab.com](https://eaapulse.com/?url=https://gitlab.com) | ![EAAPulse Badge](https://eaapulse.com/badge/gitlab.com.svg) | **60** (D) | 15/20 | 2 | 1 | 2 | `button-name` |
| 19 | [resend.com](https://eaapulse.com/?url=https://resend.com) | ![EAAPulse Badge](https://eaapulse.com/badge/resend.com.svg) | **53** (F) | 14/20 | 1 | 2 | 17 | `viewport-zoom` |
| 20 | [posthog.com](https://eaapulse.com/?url=https://posthog.com) | ![EAAPulse Badge](https://eaapulse.com/badge/posthog.com.svg) | **29** (F) | 13/20 | 5 | 11 | 22 | `button-name` |

## Test Your Own Site (Free, Zero Sign-Up)

- **Web scanner & EAA statement pre-audit:** https://eaapulse.com
- **Embed a live self-updating WCAG/EAA badge:** https://eaapulse.com/badges
- **CLI (Node.js):** `npx eaapulse-cli https://yourdomain.com`
- **Homebrew:** `brew tap karimdjermoun-svg/tap && brew install eaapulse`
- **Scoop (Windows):** `scoop bucket add slaterule https://github.com/karimdjermoun-svg/scoop-bucket && scoop install eaapulse`
- **GitHub Actions Marketplace:** `uses: karimdjermoun-svg/eaapulse-cli@v0.1.0`
- **MCP Server (Cursor / Claude Code / Windsurf):** `npx -y eaapulse-mcp`

Need continuous scheduled monitoring, multi-page crawl regression alerts, and auditor-ready PDF compliance statements? See [EAAPulse Pro & Team](https://eaapulse.com/#pricing) or the unified [SlateRule Compliance Suite](https://slaterule.com).

## Dataset Files & Reproducibility

- [`data/latest.json`](data/latest.json) — full structured JSON snapshot
- [`data/latest.csv`](data/latest.csv) — flat CSV for spreadsheets, DuckDB, and notebooks
- [`scripts/refresh.mjs`](scripts/refresh.mjs) — zero-dependency Node 20+ script to re-run all 20 live scans

## Methodology & Disclaimer

Every row is fetched live from the deterministic `eaapulse.com/api/check` endpoint evaluating 20 automated WCAG 2.2 AA & EU EAA technical checks (landmarks, skip links, button/link accessible names, viewport zoom locks, autoplay media, heading hierarchy, duplicate IDs, inline contrast, and EAA accessibility statement links). Automated scanning is a technical pre-audit and does not replace manual assistive-technology testing or formal legal advice.

Licensed under **CC BY 4.0** — free to cite, chart, and republish with attribution to [EAAPulse](https://eaapulse.com).
