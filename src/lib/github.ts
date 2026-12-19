export const REPO_SLUG = 'suryanshp1/DiskForge-app';
export const TAP_REPO_SLUG = 'suryanshp1/homebrew-tap';
export const CASK_PATH = 'Casks/diskforge.rb';
export const SITE_URL = 'https://diskforge-web.pages.dev';
export const REPO_URL = `https://github.com/${REPO_SLUG}`;
export const RELEASES_URL = `${REPO_URL}/releases`;
export const SECURITY_URL = `${REPO_URL}/security/advisories`;

export const HOMEBREW_TAP_CMD = 'brew tap suryanshp1/tap';
export const HOMEBREW_ONELINE_CMD = 'brew install --cask suryanshp1/tap/diskforge';
export const HOMEBREW_UPGRADE_CMD = 'brew update && brew upgrade --cask diskforge';
export const GATEKEEPER_CMD = 'xattr -cr /Applications/DiskForge.app';

// Update after each GitHub Release tag publish so offline/rate-limited builds remain accurate.
// Values below are seeded from the local v1.0.0 dry-run build.
export const FALLBACK_VERSION = '1.0.0';
export const FALLBACK_DMG_NAME = `DiskForge_${FALLBACK_VERSION}_aarch64.dmg`;
export const FALLBACK_DMG_URL = `${REPO_URL}/releases/download/v${FALLBACK_VERSION}/${FALLBACK_DMG_NAME}`;
export const FALLBACK_DMG_SIZE = '6.8 MB';
export const FALLBACK_SHA256 = '34571e2dc9d295ce54ff5379f86240a723c2bb43134a98490599dfe670a16cb9';
export const FALLBACK_PUBLISHED_AT = '2026-12-19';

export interface ReleaseInfo {
  version: string;
  tag: string;
  dmgName: string;
  dmgUrl: string;
  dmgSize: string;
  sha256: string;
  publishedAt: string;
  releaseNotesUrl: string;
  source: 'github' | 'fallback';
}

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return FALLBACK_DMG_SIZE;
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

function authHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'diskforge-web-build',
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

export async function getLatestRelease(): Promise<ReleaseInfo> {
  const fallback: ReleaseInfo = {
    version: FALLBACK_VERSION,
    tag: `v${FALLBACK_VERSION}`,
    dmgName: FALLBACK_DMG_NAME,
    dmgUrl: FALLBACK_DMG_URL,
    dmgSize: FALLBACK_DMG_SIZE,
    sha256: FALLBACK_SHA256,
    publishedAt: FALLBACK_PUBLISHED_AT,
    releaseNotesUrl: `${RELEASES_URL}/tag/v${FALLBACK_VERSION}`,
    source: 'fallback',
  };

  try {
    const res = await fetch(`https://api.github.com/repos/${REPO_SLUG}/releases/latest`, {
      headers: authHeaders(),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return fallback;

    const data = (await res.json()) as {
      tag_name?: string;
      published_at?: string;
      html_url?: string;
      assets?: Array<{ name: string; browser_download_url: string; size: number }>;
    };

    const tag = data.tag_name?.trim() || fallback.tag;
    const version = tag.replace(/^v/, '');
    const expectedDmg = `DiskForge_${version}_aarch64.dmg`;
    const assets = data.assets ?? [];
    const dmgAsset =
      assets.find((a) => a.name === expectedDmg) ??
      assets.find((a) => a.name.endsWith('_aarch64.dmg'));
    const shaAsset =
      assets.find((a) => a.name === `${dmgAsset?.name ?? expectedDmg}.sha256`) ??
      assets.find((a) => a.name.endsWith('.sha256'));

    let sha256 = fallback.sha256;
    if (shaAsset?.browser_download_url) {
      const shaRes = await fetch(shaAsset.browser_download_url, {
        headers: { 'User-Agent': 'diskforge-web-build' },
        signal: AbortSignal.timeout(5000),
      });
      if (shaRes.ok) {
        const text = (await shaRes.text()).trim();
        const candidate = text.split(/\s+/)[0];
        if (/^[0-9a-f]{64}$/i.test(candidate)) {
          sha256 = candidate.toLowerCase();
        }
      }
    }

    return {
      version,
      tag,
      dmgName: dmgAsset?.name ?? expectedDmg,
      dmgUrl: dmgAsset?.browser_download_url ?? `${REPO_URL}/releases/download/${tag}/${expectedDmg}`,
      dmgSize: dmgAsset ? formatBytes(dmgAsset.size) : fallback.dmgSize,
      sha256,
      publishedAt: data.published_at ? data.published_at.slice(0, 10) : fallback.publishedAt,
      releaseNotesUrl: data.html_url ?? `${RELEASES_URL}/tag/${tag}`,
      source: 'github',
    };
  } catch {
    return fallback;
  }
}
