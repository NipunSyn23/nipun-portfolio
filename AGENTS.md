# AGENTS.md — Repository Harness

## Architecture
- **Frontend:** Vite + React 19 + TypeScript + Tailwind CSS v4 (`src/`).
- **Content Source of Truth:** `src/data/portfolio.ts` and `public/resume.pdf`.
- **Pixel Art:** Hand-crafted crisp SVGs (`shape-rendering="crispEdges"`) in `src/components/PixelSprites.tsx`. Keep sprites readable in both `1-BIT` monochrome and `COLOR` modes.
- **Live Edge API:** `api/live.ts` (Vercel Serverless Function with edge caching and graceful fallback).

## Verification Before Merging / Pushing
Always run:
```bash
npm run check
```
Verify:
1. `tsc -b --noEmit` passes with 0 errors.
2. `npm run test` (`scripts/verify-portfolio.mjs`) passes.
3. `npm run build` succeeds and bundles `dist/index.html`, `dist/resume.pdf`, and `dist/favicon.svg`.
4. Visually verify any UI or pixel-art change in a live browser (`0` console errors, `0` failed network requests).
