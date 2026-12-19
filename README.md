<div align="center">
  <img src="public/icon.png" alt="DiskForge icon" width="76" height="76" />
  <h1>DiskForge Web</h1>
  <p>
    <strong>Static marketing site, download portal, and documentation manual for <a href="https://github.com/suryanshp1/DiskForge-app">DiskForge</a>.</strong>
  </p>
  <p>
    <a href="https://diskforge-web.pages.dev">Live Site</a> ·
    <a href="https://diskforge-web.pages.dev/docs">Docs</a> ·
    <a href="https://diskforge-web.pages.dev/download">Download</a> ·
    <a href="https://github.com/suryanshp1/DiskForge-app">App Source</a>
  </p>
  <p>
    <a href="https://github.com/suryanshp1/DiskForge-web/actions/workflows/deploy.yml"><img src="https://github.com/suryanshp1/DiskForge-web/actions/workflows/deploy.yml/badge.svg" alt="Deploy to Cloudflare Pages" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT License" /></a>
    <img src="https://img.shields.io/badge/Astro-5-FF5D01?logo=astro&logoColor=white" alt="Astro 5" />
    <img src="https://img.shields.io/badge/Cloudflare-Pages-F38020?logo=cloudflarepages&logoColor=white" alt="Cloudflare Pages" />
  </p>
</div>

---

## Overview

`DiskForge-web` powers [diskforge-web.pages.dev](https://diskforge-web.pages.dev), the public website and MDX documentation hub for **DiskForge** — an APFS-honest, Trash-first, offline-first macOS storage intelligence tool for Apple Silicon.

The site is intentionally lightweight: **Astro 5 static output**, **MDX content collections**, **vanilla CSS**, zero client-side frameworks, strict CSP security headers, and a 34-line copy-to-clipboard script (`public/copy.js`).

> **Looking for the macOS app itself?** Go to [`suryanshp1/DiskForge-app`](https://github.com/suryanshp1/DiskForge-app) for the Tauri v2 + Go sidecar source code, releases, and app issue tracker.

## Routes & Features

| Route | Source | Description |
| --- | --- | --- |
| `/` | `src/pages/index.astro` | Landing page with illustrative APFS block map, risk tiers, developer reclamation overview, and HUD/privacy highlights |
| `/download` | `src/pages/download.astro` | Latest Apple Silicon `.dmg`, SHA-256 checksum, Homebrew install/upgrade commands, and ad-hoc Gatekeeper instructions |
| `/docs` | `src/pages/docs/index.astro` | Documentation index grouped by `Start`, `Safety`, `Workflows`, and `Maintainers` |
| `/docs/<slug>` | `src/pages/docs/[...slug].astro` | Rendered MDX guides with Shiki syntax highlighting (`github-dark-default`) |
| `/sitemap.xml` | `src/pages/sitemap.xml.ts` | Build-time XML sitemap generated from routes and the `docs` collection |
| `/404` | `src/pages/404.astro` | Static not-found page |

## How Release Sync Works

At build time, [`src/lib/github.ts`](src/lib/github.ts) fetches the latest release from `suryanshp1/DiskForge-app` (including the `.dmg` size and `.sha256` asset). If the API is unreachable or rate-limited, it falls back cleanly to the `FALLBACK_*` constants so local and offline builds still succeed.

```text
suryanshp1/DiskForge-app (release tag vX.Y.Z)
        │
        ├──▶ updates suryanshp1/homebrew-tap (Casks/diskforge.rb)
        │
        └──▶ repository_dispatch: release_published
                    │
                    ▼
          .github/workflows/deploy.yml (Node 22)
            1. npm ci
            2. npm run build  (fetches latest release via GitHub API)
            3. wrangler pages deploy dist → Cloudflare Pages
```

## Project Structure

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/          # Structured bug & docs issue forms
│   ├── workflows/               # Cloudflare Pages deploy & PR CI
│   ├── dependabot.yml           # Weekly npm & GitHub Actions updates
│   └── pull_request_template.md
├── public/
│   ├── _headers                 # Security headers (CSP, X-Frame-Options) & cache rules
│   ├── copy.js                  # Progressive enhancement clipboard copy handler
│   ├── favicon.png
│   ├── icon.png
│   ├── og-image.png
│   └── robots.txt
├── src/
│   ├── components/              # BrandMark.astro, CopyCommand.astro
│   ├── content/docs/            # MDX documentation pages
│   ├── content.config.ts        # Zod schema for the docs collection
│   ├── layouts/BaseLayout.astro # Shared shell, metadata, header, footer
│   ├── lib/github.ts            # Build-time release fetcher & fallback metadata
│   ├── pages/                   # Astro file-based routes + sitemap.xml.ts
│   └── styles/global.css        # Design tokens & responsive layout styles
├── astro.config.mjs
├── tsconfig.json
└── wrangler.toml
```

## Getting Started

### Prerequisites

- **Node.js 22+** (matches `.nvmrc` and CI)
- **npm** (uses `package-lock.json`)

### Local Development

```bash
git clone https://github.com/suryanshp1/DiskForge-web.git
cd DiskForge-web
cp .env.example .env   # optional
npm ci
npm run dev
```

Open `http://localhost:4321`.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Astro dev server |
| `npm run build` | Build static HTML/CSS/assets into `dist/` |
| `npm run preview` | Serve the production `dist/` build locally |
| `npm run check` | Run `astro check` (requires installing `@astrojs/check` locally if not present) |
| `npm run deploy` | Build and deploy `dist/` via Wrangler to Cloudflare Pages |

### Environment Variables

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `GITHUB_TOKEN` | No | unset | Optional token for `api.github.com` release fetches during build to avoid unauthenticated rate limits |
| `SITE_URL` | No | `https://diskforge-web.pages.dev` | Overrides Astro's `site` value in `astro.config.mjs` |

> **Deployment secrets (GitHub Actions only):** `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` are used by `.github/workflows/deploy.yml` to publish to Cloudflare Pages.

## Adding or Editing Documentation

Create or edit `.md` / `.mdx` files in `src/content/docs/`. Frontmatter is validated against [`src/content.config.ts`](src/content.config.ts):

```yaml
---
title: Page Title
description: Concise one-sentence summary used in cards and meta tags.
section: Start # One of: Start | Safety | Workflows | Maintainers
order: 9
---
```

New pages appear automatically on `/docs`, in the docs sidebar, and in `/sitemap.xml`.

## Related Repositories

- [`suryanshp1/DiskForge-app`](https://github.com/suryanshp1/DiskForge-app) — macOS desktop app (Tauri v2, Svelte 5, Rust host, Go `diskforge-core` sidecar)
- [`suryanshp1/homebrew-tap`](https://github.com/suryanshp1/homebrew-tap) — Homebrew Cask tap (`brew install --cask suryanshp1/tap/diskforge`)

## Contributing

Contributions to copy, documentation accuracy, accessibility, layout, and build tooling are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) and follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Security

Do **not** open public issues for security vulnerabilities. See [SECURITY.md](SECURITY.md) for private reporting instructions.

## License

MIT © 2026 [suryanshp1](https://github.com/suryanshp1). See [LICENSE](LICENSE) for details.
