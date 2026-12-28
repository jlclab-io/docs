// Which Armbian images the "which desktop" table shows. Used by
// scripts/generate-data.mjs (release data to snapshot), by the ArmbianImages
// component (snapshot to rows) and by tests/armbian-images.test.mjs.

/** The boards, by the ID in Armbian's file names. The TaishanPi 1M has no "-1m" there. */
export const IMAGE_BOARDS = ['lckfb-taishanpi', 'lckfb-taishanpi-3m', 'lckfb-taishanpi-4m'];

/** The images of one board in a release: plain ones, no preinstalled application, no encrypted root. */
function imagesOf(release, slug) {
  const images = [];
  for (const a of release.assets ?? []) {
    if (a.state && a.state !== 'uploaded') continue;
    // Armbian_community_<version>_<Board>_<codename>_<branch>_<kernel>_<type>.img.xz
    const m = /^Armbian_community_[^_]+_([^_]+)_([^_]+)_([^_]+)_([^_]+)_(.+)\.img\.xz$/.exec(a.name);
    if (!m || m[1].toLowerCase() !== slug) continue;
    const type = /^(?:(minimal|server)|([a-z0-9-]+)_desktop)$/.exec(m[5]);
    if (!type || /-(grub|crypt)$/.test(type[2] ?? '')) continue;
    images.push({desktop: type[2] ?? type[1], codename: m[2], branch: m[3], kernel: m[4], size: a.size, url: a.browser_download_url});
  }
  return images.sort((a, b) => a.url.localeCompare(b.url));
}

/**
 * Per board the newest release that has it, since a release is filled board by
 * board while it is built; a pre-release only when no normal release has it.
 */
export function newestImages(releases) {
  // GitHub sorts by the date of the commit, not of the release.
  const sorted = releases
    .filter((r) => !r.draft)
    .sort((a, b) => Number(a.prerelease) - Number(b.prerelease) || (b.published_at ?? '').localeCompare(a.published_at ?? ''));
  const boards = {};
  for (const slug of IMAGE_BOARDS) {
    for (const r of sorted) {
      const images = imagesOf(r, slug);
      if (!images.length) continue;
      boards[slug] = {tag: r.tag_name, url: r.html_url, publishedAt: r.published_at, prerelease: r.prerelease, images};
      break;
    }
  }
  return boards;
}

// Mainline first, the newest before the stable one, as in Maskrom Studio.
const BRANCHES = ['edge', 'current', 'vendor'];
const DESKTOPS = ['gnome', 'kde-plasma'];
const NO_DESKTOP = ['minimal', 'server'];
// Newest first.
const DEBIAN = ['forky', 'trixie', 'bookworm'];
const UBUNTU = ['resolute', 'questing', 'plucky', 'noble', 'jammy'];

const rank = (list, x) => (list.includes(x) ? list.indexOf(x) : list.length);

/**
 * One row per desktop, the row without a desktop last (`desktop: null`):
 * {desktop, best, others}. `best` has mainline when that desktop has it;
 * `others` is one image for each other kernel. Without a desktop Debian goes
 * before Ubuntu, with one Ubuntu before Debian, as Armbian recommends them.
 */
export function desktopRows(images) {
  const groups = new Map();
  for (const i of images) {
    const key = NO_DESKTOP.includes(i.desktop) ? null : i.desktop;
    groups.set(key, [...(groups.get(key) ?? []), i]);
  }
  const place = (d) => (d === null ? DESKTOPS.length + 1 : rank(DESKTOPS, d));
  return [...groups]
    .sort(([a], [b]) => place(a) - place(b) || String(a).localeCompare(String(b)))
    .map(([desktop, list]) => {
      const distros = desktop === null ? [...DEBIAN, ...UBUNTU] : [...UBUNTU, ...DEBIAN];
      const sorted = [...list].sort((a, b) =>
        rank(BRANCHES, a.branch) - rank(BRANCHES, b.branch) || a.branch.localeCompare(b.branch)
        || rank(NO_DESKTOP, a.desktop) - rank(NO_DESKTOP, b.desktop) || rank(distros, a.codename) - rank(distros, b.codename));
      const perKernel = sorted.filter((i, n) => sorted.findIndex((x) => x.branch === i.branch) === n);
      return {desktop, best: perKernel[0], others: perKernel.slice(1)};
    });
}
