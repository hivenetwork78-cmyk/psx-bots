# PSX Bots Starter

A Next.js starter for building Pakistan Stock Exchange research automation.

## KSE-30 research agent

The home page now includes a practical blueprint for a KSE-30 research assistant that can:

- track the latest KSE-30 constituent universe;
- collect PSX filings, company reports, market data, macro drivers, and reputable news;
- score stocks across valuation, profitability, growth, leverage, liquidity, and momentum;
- draft evidence-backed research briefs with catalysts, risks, data-quality notes, and analyst questions;
- keep a human analyst in the loop before anything is published or acted on.

The tracked constituent list is stored in `lib/kse30.ts` and is based on the Pakistan Stock Exchange KSE-30 recomposition notice reviewed as of December 31, 2025, with changes effective March 16, 2026.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
