# Security Policy

## Reporting a Vulnerability

Do **not** open public GitHub issues for security vulnerabilities.

Report issues privately through GitHub Security Advisories:

- **Website / docs / CI (`DiskForge-web`):** [Security Advisories](https://github.com/suryanshp1/DiskForge-web/security/advisories)
- **macOS desktop app (`DiskForge-app`):** [Security Advisories](https://github.com/suryanshp1/DiskForge-app/security/advisories)

Please include:

- Affected URL, file path, or workflow
- Steps to reproduce or a minimal proof of concept
- Expected security impact

## Scope

In scope for `DiskForge-web`:

- Cross-site scripting (XSS) or unsafe rendering in Astro templates, MDX content, or `public/copy.js`
- Content Security Policy (CSP) or response header weaknesses in `public/_headers`
- Download URL or SHA-256 checksum spoofing/integrity issues in `src/lib/github.ts`
- GitHub Actions workflow injection or secret exposure in `.github/workflows/`
- Supply-chain risks in `package.json` / `package-lock.json`

For macOS app issues (deny-list bypasses, symlink/traversal risks, IPC token exposure, Gatekeeper/signing issues, or command injection), report them against `suryanshp1/DiskForge-app`.

## Supported Versions

Only the current deployed `main` branch and latest release of `DiskForge-web` are supported and patched.

## Response Targets

- **Initial acknowledgment:** within 72 hours
- **Triage & severity assessment:** within 7 days
- **Fix / disclosure coordination:** prioritized by severity, with credit given to reporters who wish to be acknowledged
