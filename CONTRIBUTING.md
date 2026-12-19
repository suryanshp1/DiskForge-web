# Contributing to DiskForge Web

Thanks for helping improve the DiskForge website and documentation.

If your change is for the **macOS desktop app** (scanning, APFS accounting, Trash-first cleanup, Menu Bar HUD, or Homebrew cask), please open it in the appropriate repo:

- App source & issues: [`suryanshp1/DiskForge-app`](https://github.com/suryanshp1/DiskForge-app)
- Homebrew tap: [`suryanshp1/homebrew-tap`](https://github.com/suryanshp1/homebrew-tap)

## Code of Conduct

All participation is governed by our [Code of Conduct](CODE_OF_CONDUCT.md).

## Local Setup

1. Use **Node.js 22+** (matching `.nvmrc` and CI).
2. Fork and clone the repository:
   ```bash
   git clone https://github.com/<your-username>/DiskForge-web.git
   cd DiskForge-web
   npm ci
   ```
3. (Optional) Copy `.env.example` to `.env` if you hit GitHub API rate limits during builds.
4. Start the development server:
   ```bash
   npm run dev
   ```

## Making Changes

### Documentation (`src/content/docs/`)

Every `.md` or `.mdx` file must satisfy the Zod schema in `src/content.config.ts`:

```yaml
---
title: Concise Title
description: One-sentence description for the card grid and SEO metadata.
section: Start # Start | Safety | Workflows | Maintainers
order: 9       # Controls sidebar & index sort order
---
```

Guidelines:

- Keep instructions aligned with the actual behavior of `suryanshp1/DiskForge-app`.
- Prefer concrete commands, exact macOS setting paths, and clear safety warnings.
- Avoid dead or placeholder links; verify internal routes (`/docs/...`, `/download`) build cleanly.

### Styling & UI

- Keep styling in `src/styles/global.css` using the existing CSS custom properties.
- Maintain zero client-side frameworks and preserve compatibility with the Content Security Policy in `public/_headers` (no external scripts, fonts, or third-party tracking beacons).
- Include desktop and mobile screenshots in PRs for visual or layout changes.

### Release Fallback Metadata (`src/lib/github.ts`)

`FALLBACK_*` constants are used only when the GitHub API is unreachable or rate-limited during builds. Only update them to match a published release tag and verified `.sha256` checksum from `suryanshp1/DiskForge-app`.

## Verification Checklist

Before opening a pull request:

1. Run a clean production build:
   ```bash
   npm run build
   ```
2. Preview `dist/` locally if you modified pages, layouts, CSS, or `public/copy.js`:
   ```bash
   npm run preview
   ```
3. Check formatting matches `.editorconfig` (2-space indentation, LF endings, UTF-8).

> **Note on `npm run check`:** `@astrojs/check` is not currently listed in `devDependencies`, so `npm run check` will prompt to install it interactively. Use `npm run build` as the required check until `@astrojs/check` is added.

## Commit & Pull Request Conventions

- Use short, descriptive [Conventional Commits](https://www.conventionalcommits.org/):
  - `docs:` documentation content or README updates
  - `feat:` new page, section, or site capability
  - `fix:` broken link, layout bug, or build/header fix
  - `chore:` CI, dependencies, or tooling updates
- Keep PRs focused on a single concern and fill out the PR template checklist.
- Never commit `.env` files, API tokens, or generated `dist/` / `.astro/` output.

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](LICENSE).
