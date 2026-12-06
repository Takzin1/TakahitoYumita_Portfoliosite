# Deployment (Vercel)

1. Push this repository to GitHub: `Takzin1/TakahitoYumita_Portfoliosite` (done by the project owner / parent process — this build was prepared locally and not pushed by the builder).
2. In Vercel: New Project → Import the GitHub repo. Framework preset: Next.js (auto-detected). Root directory: repository root.
3. Environment variables: set `NEXT_PUBLIC_SITE_URL` to the production origin (custom domain if attached, otherwise the `*.vercel.app` URL).
4. Build settings (defaults): Build command `npm run build`, Install `npm install`, Output: Next.js default.
5. Deploy. After deploy, verify: `/` redirects to `/ja`, `/en` renders in English, `/sitemap.xml`, `/robots.txt`, `/feed.xml` return 200, OG image renders at `/ja/opengraph-image`.
6. Custom domain (optional): Vercel → Settings → Domains, add domain, follow DNS instructions, then update `NEXT_PUBLIC_SITE_URL` and redeploy.
7. Rollback: Vercel → Deployments → promote a previous deployment.

Local production check: `npm run build && npm start`
