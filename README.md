# Nipun — Personal Portfolio

Monochrome Obsidian & Chalk (`#09090B`) + crisp SVG pixel-art personal website showcasing builds, Substack writing (*Breadcrumbs & Backstories*), favourite art (*The Hunters in the Snow*), books, podcasts, YouTube University, and interactive Easter eggs.

## Quick Start

```bash
npm install
npm run dev
```

## Updating Content (30-Second Workflow)

Almost all content lives in a single typed file: [`src/data/portfolio.ts`](src/data/portfolio.ts).

- **Builds & Demo Links:** Edit `PROJECTS` (switching `demoUrl` to a real `https://...` URL and `status` to `'LIVE DEMO'` automatically activates the live button).
- **Substack Essays:** Edit `ARTICLES` (`Crumb #03`, `#05`, `#07`).
- **Books, Podcasts, YouTube Playlists, Lexicon:** Edit `BOOKS`, `PODCASTS`, `LECTURES`, and `LEXICON`.
- **Resume PDF:** Replace `public/resume.pdf`.

## Live Data Sync

- **Production:** [`api/live.ts`](api/live.ts) is a Vercel Serverless Function (`Cache-Control: s-maxage=3600, stale-while-revalidate=86400`) that fetches live Duolingo streak stats (`@nipunsyn`) with graceful fallback.
- **Local Check:** Run `npm run sync:live` to preview live Substack, YouTube, and Duolingo responses.

## SDLC, Checks & Git Hooks

```bash
npm run typecheck   # TypeScript strict check
npm run test        # Portfolio integrity & asset verification
npm run build       # Production Vite bundle
npm run check       # Full local verification (typecheck + test + build)
```

Git hooks in `.githooks/` are enabled automatically on `npm install` (`core.hooksPath=.githooks`):
- `pre-commit`: blocks `.env` commits and runs `npm run typecheck`.
- `pre-push`: runs `npm run check`.
