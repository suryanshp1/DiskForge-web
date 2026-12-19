## Summary

<!-- Briefly describe what changed and why. -->

## Related Issue

<!-- e.g., Closes #12 -->

## Type of Change

- [ ] Documentation (`src/content/docs/`, `README.md`, etc.)
- [ ] UI / layout / styling (`src/pages/`, `src/components/`, `src/styles/`)
- [ ] Build / CI / headers (`astro.config.mjs`, `.github/`, `public/_headers`)
- [ ] Release metadata (`src/lib/github.ts`)

## Checklist

- [ ] `npm run build` succeeds locally
- [ ] Docs frontmatter matches `src/content.config.ts` (`title`, `description`, `section`, `order`)
- [ ] Visual changes preserve `public/_headers` CSP rules (no external scripts/fonts/trackers)
- [ ] Desktop & mobile screenshots attached (if UI/layout changed)
- [ ] No secrets, `.env`, or generated build artifacts committed
