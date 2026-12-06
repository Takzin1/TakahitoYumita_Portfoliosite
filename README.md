# PROJECT AUTONOMIA — Takahito Yumita Official Portfolio

弓田隆仁（Takahito Yumita）公式ポートフォリオサイト。
Research in the field. Build for humanity. / 現場から問いを生み、技術で社会を変え、知識を未来へ残す。

Target repository: https://github.com/Takzin1/TakahitoYumita_Portfoliosite

## Stack
Next.js (App Router) 16, TypeScript, Tailwind CSS 4, React 19. Minimal dependencies (next/react/react-dom only). i18n is implemented in code with a `[locale]` segment (ja default / en) and a typed dictionary — no next-intl. Fonts via `next/font/google`: Noto Sans JP, Noto Serif JP, Inter, Playfair Display.

## Develop
```bash
npm install
npm run dev        # http://localhost:3000  -> redirects to /ja
npm run build      # static export to out/
npm run lint
npm run typecheck  # tsc --noEmit
npm test           # node tests/smoke.mjs
```

## Routes (ja + en)
`/`, `/about`, `/projects`, `/projects/[slug]`, `/research`, `/publications`, `/achievements`, `/education`, `/philosophy`, `/journal`, `/media`, `/contact`
Plus: `/sitemap.xml`, `/robots.txt`, `/feed.xml`, per-locale Open Graph image (`next/og`).

## Content
All content is structured data in `src/data/*.ts` (profile, projects, achievements, publications, journal, media, education). See `docs/CONTENT_GUIDE.md`.

## Environment
Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to the production origin before deploying (used for canonical / hreflang / sitemap / JSON-LD). For sub-path hosting (GitHub Pages project sites) also set `NEXT_PUBLIC_BASE_PATH` (e.g. `/TakahitoYumita_Portfoliosite`); leave it empty for root-domain hosting. No secrets are committed.

## Deployment
Free static hosting on **GitHub Pages**: https://takzin1.github.io/TakahitoYumita_Portfoliosite/ — every push to `main` auto-deploys via `.github/workflows/deploy-pages.yml` (one-time setup: repo Settings → Pages → Source = GitHub Actions). Cloudflare Pages / Netlify are documented alternatives. See `docs/DEPLOYMENT.md`.

## Docs
- `docs/DEPLOYMENT.md` — GitHub Pages deployment (+ Cloudflare Pages / Netlify alternatives)
- `docs/CONTENT_GUIDE.md` — how to update content
- `docs/FACT_CHECK_CHECKLIST.md` — pre-publication fact-check checklist & unresolved items

## Principles
Implemented vs. concept is labelled on every project. No fabricated papers, qualifications, awards, partnerships, or portrait imagery. Keio SFC is an aspiration only.
