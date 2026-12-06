# Deployment

This site is a fully static export (`output: "export"` in `next.config.ts`).
`npm run build` produces a plain HTML/CSS/JS site in `out/` — no Node server,
no Vercel required.

## Primary: GitHub Pages (free)

Published URL: **https://takzin1.github.io/TakahitoYumita_Portfoliosite/**

Deployment is automated by `.github/workflows/deploy-pages.yml`:
on every push to `main` it runs `npm ci`, builds with

```bash
NEXT_PUBLIC_BASE_PATH=/TakahitoYumita_Portfoliosite
NEXT_PUBLIC_SITE_URL=https://takzin1.github.io/TakahitoYumita_Portfoliosite
npm run build
```

and deploys `out/` via `actions/upload-pages-artifact` + `actions/deploy-pages`.

### One-time manual setup (repository owner)

1. Open the repository on GitHub → **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Push to `main` (or run the workflow manually from the Actions tab).
   Every later push to `main` auto-deploys.

### Why the base path?

GitHub Pages project sites live under a sub-path (`/<repo>/`), so the build
sets `basePath` / `assetPrefix` from `NEXT_PUBLIC_BASE_PATH`. Internal links
(`next/link`, `next/image`) and canonical / hreflang URLs (built from
`NEXT_PUBLIC_SITE_URL`, which may itself contain the sub-path) are all
base-path aware.

### Verify after deploy

- `/` shows the redirect page and forwards to `/ja/`
- `/ja/` and `/en/` render, the SFC visit photo loads
- `/sitemap.xml`, `/robots.txt`, `/feed.xml`, `/icon.svg` return 200
- OG image renders at `/ja/opengraph-image`

## Alternatives (free tiers)

Both alternatives serve from a root domain, so **no base path is needed**:
build with `NEXT_PUBLIC_BASE_PATH` unset and `NEXT_PUBLIC_SITE_URL` set to the
assigned origin. Each requires signing up for your own account on the service.

### Cloudflare Pages (free `*.pages.dev`)

1. Sign up at Cloudflare, then Pages → Create → connect this GitHub repo.
2. Build command: `npm run build` — Build output directory: `out`.
3. Environment: `NEXT_PUBLIC_SITE_URL=https://<project>.pages.dev` (or your custom domain).

### Netlify (free `*.netlify.app`)

1. Sign up at Netlify, then Add new site → Import this GitHub repo.
2. Build command: `npm run build` — Publish directory: `out`.
3. Environment: `NEXT_PUBLIC_SITE_URL=https://<site>.netlify.app` (or your custom domain).

### Vercel

Also possible (import the repo, set `NEXT_PUBLIC_SITE_URL`, deploy), but not
required — the static export works the same. Note `npm start` is not used for
the exported site; serve `out/` with any static file server instead.

## Local check

```bash
npm run build
npx serve out        # or: python3 -m http.server -d out
# GitHub Pages simulation:
NEXT_PUBLIC_BASE_PATH=/TakahitoYumita_Portfoliosite \
NEXT_PUBLIC_SITE_URL=https://takzin1.github.io/TakahitoYumita_Portfoliosite \
npm run build
```

## Custom domain (later)

If a custom domain is attached (GitHub Pages → Settings → Pages → Custom
domain, or the alternatives above), rebuild with `NEXT_PUBLIC_BASE_PATH`
empty and `NEXT_PUBLIC_SITE_URL=https://your-domain` so canonical URLs and
asset paths switch to the root domain.
