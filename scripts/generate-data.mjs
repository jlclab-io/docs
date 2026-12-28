#!/usr/bin/env node
// Fetch public machine-readable sources and write them as JSON under
// src/data/generated/. The site's components render that JSON, so release
// versions, download links, firmware settings and Armbian board facts stay
// current without anyone editing pages.
//
// Every output file carries its source URLs and the time it was generated.
// When a source cannot be fetched, the committed snapshot of that file is
// kept and a warning is printed (a GitHub Actions ::warning:: in CI), so a
// third party being down never breaks the build.
//
// Armbian's image list (github.armbian.com/all-images.json) is not used: its
// field names and contents changed between two fetches minutes apart, so
// the pages link to each board's Armbian download page instead.
//
// Usage: node scripts/generate-data.mjs
// GITHUB_TOKEN, when set, is sent to api.github.com to avoid rate limits.

import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {importArmbianDocs} from './import-armbian-docs.mjs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'src', 'data', 'generated');

const RELEASE_REPOS = ['gahingwoo/edk2-rk3576', 'gahingwoo/maskrom-studio', 'gahingwoo/woa-rockchip', 'gahingwoo/charsiu', 'gahingwoo/charsiu-desktop', 'gahingwoo/quartz64_uefi'];
const ARMBIAN_BOARDS = [
  {slug: 'lckfb-taishanpi', file: 'lckfb-taishanpi.csc'},
  {slug: 'lckfb-taishanpi-3m', file: 'lckfb-taishanpi-3m.csc'},
];
const EDK2_BOARD = 'TaishanPi3M';
const SBC_MAINLINE_URL = 'https://sbc-mainline.gahingwoo.com/data/boards.json';
const SBC_BOARDS = {'rk3566-lckfb-tspi': 'lckfb-taishanpi', 'rk3576-lckfb-tspi-3m': 'lckfb-taishanpi-3m'};

const isCI = !!process.env.GITHUB_ACTIONS;
let warnings = 0;

function warn(msg) {
  warnings++;
  console.warn(isCI ? `::warning::${msg}` : `warning: ${msg}`);
}

async function fetchJson(url, {github = false} = {}) {
  const headers = {'User-Agent': 'jlclab-docs/1.0', Accept: 'application/json'};
  if (github) {
    headers.Accept = 'application/vnd.github+json';
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const res = await fetch(url, {headers, signal: AbortSignal.timeout(60000)});
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return res.json();
}

async function fetchText(url) {
  const res = await fetch(url, {
    headers: {'User-Agent': 'jlclab-docs-generator'},
    signal: AbortSignal.timeout(60000),
  });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return res.text();
}

// Run one generator. On failure keep the committed snapshot.
async function generate(name, fn) {
  const file = join(outDir, `${name}.json`);
  try {
    const data = await fn();
    data.generatedAt = new Date().toISOString();
    await writeFile(file, JSON.stringify(data, null, 2) + '\n');
    console.log(`wrote ${name}.json`);
  } catch (err) {
    try {
      await readFile(file);
      warn(`${name}: ${err.message}; keeping the committed snapshot`);
    } catch {
      throw new Error(`${name}: ${err.message}, and there is no snapshot to fall back to`);
    }
  }
}

async function releases() {
  const repos = {};
  for (const repo of RELEASE_REPOS) {
    const r = await fetchJson(`https://api.github.com/repos/${repo}/releases/latest`, {github: true});
    if (!r.tag_name || !Array.isArray(r.assets)) throw new Error(`${repo}: release has no tag_name or assets (API format changed?)`);
    repos[repo.split('/')[1]] = {
      repo,
      tag: r.tag_name,
      name: r.name,
      publishedAt: r.published_at,
      url: r.html_url,
      assets: r.assets.map((a) => ({name: a.name, size: a.size, url: a.browser_download_url})),
    };
  }
  return {
    sources: RELEASE_REPOS.map((r) => `https://api.github.com/repos/${r}/releases/latest`),
    repos,
  };
}

// Armbian's community images, the ones its download pages offer. Per board the
// newest release that has it, since a release is filled board by board while it
// is built; a pre-release only when no release has the board.
async function armbianImages() {
  const list = 'https://api.github.com/repos/armbian/community/releases?per_page=10';
  const found = await fetchJson(list, {github: true});
  if (!Array.isArray(found)) throw new Error('armbian/community: the release list format changed');
  // GitHub sorts by the date of the commit, not of the release.
  found.sort((a, b) => Number(a.prerelease) - Number(b.prerelease) || (b.published_at ?? '').localeCompare(a.published_at ?? ''));
  const boards = {};
  for (const slug of ['lckfb-taishanpi', 'lckfb-taishanpi-3m', 'lckfb-taishanpi-4m']) {
    for (const r of found.filter((x) => !x.draft)) {
      const images = [];
      for (const a of r.assets ?? []) {
        // Armbian_community_<version>_<Board>_<codename>_<branch>_<kernel>_<type>.img.xz
        const m = /^Armbian_community_[^_]+_([^_]+)_([^_]+)_([^_]+)_([^_]+)_(.+)\.img\.xz$/.exec(a.name);
        if (m && m[1].toLowerCase() === slug) images.push({codename: m[2], branch: m[3], kernel: m[4], type: m[5], size: a.size, url: a.browser_download_url});
      }
      if (!images.length) continue;
      images.sort((a, b) => a.type.localeCompare(b.type) || a.codename.localeCompare(b.codename) || a.branch.localeCompare(b.branch));
      boards[slug] = {tag: r.tag_name, url: r.html_url, publishedAt: r.published_at, prerelease: r.prerelease, images};
      break;
    }
    // Shown only for the 4M today; the others are kept when they are there.
    if (!boards[slug] && slug === 'lckfb-taishanpi-4m') throw new Error(`armbian/community has no board files for ${slug} in its last releases, or their names changed`);
  }
  return {sources: ['https://github.com/armbian/community/releases'], boards};
}

async function edk2Features() {
  const rel = await fetchJson('https://api.github.com/repos/gahingwoo/edk2-rk3576/releases/latest', {github: true});
  const asset = rel.assets.find((a) => a.name === 'FEATURES.json');
  if (!asset) throw new Error(`release ${rel.tag_name} has no FEATURES.json`);
  const f = await fetchJson(asset.browser_download_url);
  const b = f.boards?.[EDK2_BOARD];
  if (!b) throw new Error(`FEATURES.json has no board ${EDK2_BOARD}`);
  const label = (l) => (l && typeof l === 'object' ? {en: l['en-US'] ?? null, zh: l['zh-Hans'] ?? null} : {en: l ?? null, zh: null});
  const settings = (b.settings?.options ?? []).map((o) => {
    const def = (o.values ?? []).find((v) => v.value === o.default);
    return {
      id: o.id,
      menu: o.menu ?? [],
      prompt: label(o.prompt),
      type: o.type,
      default: def ? label(def.label) : o.default === undefined ? null : {en: String(o.default), zh: null},
      values: (o.values ?? []).map((v) => label(v.label)),
      min: o.min ?? null,
      max: o.max ?? null,
    };
  });
  return {
    sources: [asset.browser_download_url],
    release: {tag: f.tag, url: rel.html_url, commit: f.commit},
    board: EDK2_BOARD,
    firmwareVersion: b.firmwareVersion,
    features: b.features,
    images: b.images ?? [],
    settings,
  };
}

function parseCsc(text) {
  const get = (k) => {
    const m = text.match(new RegExp(`^${k}="([^"]*)"`, 'm'));
    return m ? m[1] : null;
  };
  return {
    boardName: get('BOARD_NAME'),
    vendor: get('BOARD_VENDOR'),
    maintainer: get('BOARD_MAINTAINER'),
    kernelTargets: (get('KERNEL_TARGET') ?? '').split(',').filter(Boolean),
    introduced: get('INTRODUCED'),
    bootConfig: get('BOOTCONFIG'),
    dtb: get('BOOT_FDT_FILE'),
    uboot: (text.match(/BOOTBRANCH="tag:([^"]+)"/) ?? [])[1] ?? null,
  };
}

const SUPPORT = {conf: 'standard', csc: 'community', wip: 'work in progress', eos: 'end of support', tvb: 'TV box'};

// Every JLCLab (LCKFB) board config in armbian/build, found by name, so a
// new board (the 4M) or a rename shows up without a code change.
const ARMBIAN_BOARD_RE = /lckfb|taishanpi|tspi|jlclab/i;

async function armbianBoards() {
  const config = await fetchJson('https://api.github.com/repos/armbian/build/contents/config', {github: true});
  const dir = config.find((e) => e.name === 'boards');
  if (!dir) throw new Error('armbian/build has no config/boards directory (layout changed?)');
  const tree = await fetchJson(`https://api.github.com/repos/armbian/build/git/trees/${dir.sha}`, {github: true});
  const files = tree.tree.map((e) => e.path).filter((f) => ARMBIAN_BOARD_RE.test(f) && /\.(conf|csc|wip|eos|tvb)$/.test(f));
  for (const {slug} of ARMBIAN_BOARDS) {
    if (!files.some((f) => f.replace(/\.[^.]+$/, '') === slug)) warn(`armbian/build: board config ${slug} not found (renamed or removed?)`);
  }
  const boards = {};
  const sources = [];
  for (const file of files) {
    const slug = file.replace(/\.[^.]+$/, '');
    const url = `https://raw.githubusercontent.com/armbian/build/main/config/boards/${file}`;
    sources.push(url);
    const text = await fetchText(url);
    const ext = file.split('.').pop();
    const info = parseCsc(text);
    if (!info.boardName || !info.kernelTargets.length) throw new Error(`${file}: BOARD_NAME or KERNEL_TARGET not found (format changed?)`);
    boards[slug] = {
      slug,
      file,
      configUrl: `https://github.com/armbian/build/blob/main/config/boards/${file}`,
      downloadPage: `https://www.armbian.com/${slug}/`,
      support: SUPPORT[ext] ?? ext,
      soc: (info.dtb ?? '').match(/(rk\d{4})/)?.[1] ?? null,
      ...info,
    };
  }
  return {sources, boards};
}

// Device tree status of the boards in Armbian's kernels, from SBC Mainline
// (static analysis of the shipped device trees, not hardware tests). Only
// the two board entries, the level meanings and the feature names are kept.
async function sbcMainline() {
  const d = await fetchJson(SBC_MAINLINE_URL);
  const boards = {};
  for (const b of d.boards ?? []) {
    const slug = SBC_BOARDS[b.id];
    if (!slug) continue;
    const a = (b.armbian ?? []).find((x) => x.id === slug) ?? b.armbian?.[0];
    if (!a) continue;
    const group = d.features?.[b.soc_family] ?? d.features?.other ?? [];
    const all = Object.values(d.features ?? {}).flat();
    const names = {};
    const order = [];
    const branches = {};
    for (const [name, br] of Object.entries(a.branches ?? {})) {
      branches[name] = {
        kernel: br.kernel,
        armbianVersion: br.armbian_version,
        dtb: br.dtb,
        features: br.features ?? {},
        problems: br.problems ?? {},
      };
      for (const f of Object.keys(br.features ?? {})) {
        if (!order.includes(f)) order.push(f);
        const def = group.find((x) => x.id === f) ?? all.find((x) => x.id === f);
        names[f] = {en: def?.name ?? f, zh: def?.name_zh ?? def?.name ?? f};
      }
    }
    boards[slug] = {
      id: b.id,
      page: `https://sbc-mainline.gahingwoo.com/board/${b.id}/`,
      armbianPage: a.page,
      features: order,
      names,
      branches,
      coverage: b.coverage ?? null,
    };
  }
  if (Object.keys(boards).length !== Object.keys(SBC_BOARDS).length) {
    throw new Error('boards.json is missing a TaishanPi board');
  }
  // Every JLCLab/LCKFB board SBC Mainline lists, for its compare page; a
  // new board (the 4M) shows up here without a code change.
  const compare = (d.boards ?? [])
    .filter((b) => b.vendor === 'lckfb' || /lckfb|tspi|taishanpi/i.test(b.id))
    .map((b) => ({id: b.id, soc: b.soc, model: b.model}));
  if (!d.levels) warn('SBC Mainline boards.json has no "levels" (format changed?)');
  const mainlineTag = Array.isArray(d.releases) ? d.releases[0]?.tag ?? null : null;
  return {sources: [SBC_MAINLINE_URL], upstreamGenerated: d.generated, mainlineTag, levels: d.levels, compareUrl: 'https://sbc-mainline.gahingwoo.com/compare/', compare, boards};
}


// A Markdown table under a heading: header cells and rows of cells.
function mdTable(md, headingRe) {
  const lines = md.split('\n');
  let i = lines.findIndex((l) => headingRe.test(l));
  if (i < 0) return null;
  for (i++; i < lines.length && !lines[i].startsWith('|'); i++) if (/^#{1,3} /.test(lines[i])) return null;
  const cells = (l) => l.replace(/^\|/, '').replace(/\|\s*$/, '').split('|').map((c) => c.trim());
  const header = cells(lines[i] ?? '');
  const rows = [];
  for (i += 2; i < lines.length && lines[i].startsWith('|'); i++) rows.push(cells(lines[i]));
  return {header, rows};
}

// Markdown links and code in a table cell, rewritten to absolute links.
function mdCell(text, repo) {
  return text.replace(/\]\((?!https?:)([^)]+)\)/g, `](https://github.com/${repo}/blob/main/$1)`);
}

async function readme(repo, file) {
  return fetchText(`https://raw.githubusercontent.com/${repo}/HEAD/${file}`);
}

// Windows on Arm hardware status, TaishanPi 3M column of the woa-rockchip
// README (English and Chinese, rows in the same order).
async function woaStatus() {
  const repo = 'gahingwoo/woa-rockchip';
  const [en, zh] = [await readme(repo, 'README.md'), await readme(repo, 'README.zh-CN.md')];
  const te = mdTable(en, /^### RK3576 boards/);
  const tz = mdTable(zh, /^### RK3576 板子/);
  if (!te) throw new Error(`${repo} README: no table under "### RK3576 boards" (format changed?)`);
  const col = te.header.indexOf('TaishanPi 3M');
  if (col < 0 || te.header[0] !== 'Feature') throw new Error(`${repo} README: status table has no "TaishanPi 3M" column (format changed?)`);
  const note = te.header.indexOf('Note');
  const zcol = tz ? tz.header.indexOf('TaishanPi 3M') : -1;
  if (!tz || zcol < 0 || tz.rows.length !== te.rows.length) warn(`${repo} README.zh-CN: status table does not match the English one; Chinese pages show English`);
  const ok = tz && zcol >= 0 && tz.rows.length === te.rows.length;
  const rows = te.rows
    .map((r, i) => ({
      feature: {en: mdCell(r[0], repo), zh: ok ? mdCell(tz.rows[i][0], repo) : mdCell(r[0], repo)},
      driver: mdCell(r[1], repo),
      status: {en: r[col], zh: ok ? tz.rows[i][zcol] : r[col]},
      note: {en: note >= 0 ? mdCell(r[note], repo) : '', zh: ok && note >= 0 ? mdCell(tz.rows[i][note] ?? '', repo) : note >= 0 ? mdCell(r[note], repo) : ''},
    }))
    .filter((r) => r.status.en !== 'n/a');
  return {sources: [`https://github.com/${repo}/blob/main/README.md#rk3576-boards`, `https://github.com/${repo}/blob/main/README.zh-CN.md`], url: `https://github.com/${repo}#rk3576-boards`, rows};
}

// charsiu's speed comparison: the setup paragraph and the figures block
// under "## Against the vendor" in its README, as published.
async function charsiuSpeed() {
  const repo = 'gahingwoo/charsiu';
  const md = await readme(repo, 'README.md');
  const section = md.split(/^## /m).find((s) => /^RK3576 against the vendor\n/.test(s));
  // A subsection as it stands: paragraphs, and tables as rows of cells.
  const blocks = (title) => {
    const text = section?.split(/^### /m).find((s) => s.startsWith(`${title}\n`));
    const out = (text ?? '').split(/\n{2,}/).slice(1).map((b) => b.trim()).filter(Boolean).map((b) =>
      b.startsWith('|')
        ? {table: b.split('\n').filter((l) => !/^\|[-:| ]+\|$/.test(l)).map((l) => l.slice(1, -1).split('|').map((c) => c.trim()))}
        : {text: b.replace(/\s*\n\s*/g, ' ').replace(/\]\((?!https?:|#)([^)]+)\)/g, `](https://github.com/${repo}/blob/main/$1)`)});
    if (!out.some((b) => b.table)) throw new Error(`${repo} README: no table under "### ${title}" of the RK3576 section (format changed?)`);
    return out;
  };
  return {
    sources: [`https://github.com/${repo}/blob/main/README.md`],
    url: `https://github.com/${repo}#rk3576-against-the-vendor`,
    llamaCpp: blocks('llama.cpp'),
    vendor: blocks("Rockchip's runtime"),
  };
}

// LCSC product pages for every part linked from docs/: the model name,
// read from the page's embedded data. Prices and stock are not kept.
async function lcsc() {
  const {readdir} = await import('node:fs/promises');
  const codes = new Set();
  const walk = async (d) => {
    for (const e of await readdir(d, {withFileTypes: true})) {
      const p = join(d, e.name);
      if (e.isDirectory()) await walk(p);
      else if (e.name.endsWith('.md')) for (const m of (await readFile(p, 'utf8')).matchAll(/lcsc\.com\/product-detail\/(C\d+)\.html/g)) codes.add(m[1]);
    }
  };
  await walk(join(root, 'docs'));
  let old = {};
  try {
    old = JSON.parse(await readFile(join(outDir, 'lcsc.json'), 'utf8')).parts ?? {};
  } catch {}
  const parts = {};
  let fetched = 0;
  for (const code of [...codes].sort()) {
    const url = `https://www.lcsc.com/product-detail/${code}.html`;
    try {
      const res = await fetch(url, {headers: {'User-Agent': 'Mozilla/5.0 (compatible; jlclab-docs/1.0)', Accept: 'text/html'}, signal: AbortSignal.timeout(60000)});
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const html = await res.text();
      const i = html.indexOf(`"productCode":"${code}"`);
      if (i < 0) throw new Error('no product data in the page (blocked or format changed?)');
      const chunk = html.slice(i, i + 20000);
      const str = (k) => {
        const v = chunk.match(new RegExp(`"${k}":"((?:[^"\\\\]|\\\\.)*)"`))?.[1];
        return v === undefined ? null : JSON.parse(`"${v}"`);
      };
      const model = str('productModel');
      if (!model) throw new Error('model missing (format changed?)');
      parts[code] = {code, url, model};
      fetched++;
    } catch (err) {
      warn(`lcsc ${code}: ${err.message}; keeping the last snapshot`);
      if (old[code]) parts[code] = {code, url: old[code].url, model: old[code].model};
    }
    await new Promise((r) => setTimeout(r, 1500));
  }
  if (!fetched) throw new Error('no LCSC product page could be read');
  return {sources: [...codes].sort().map((c) => `https://www.lcsc.com/product-detail/${c}.html`), parts};
}


// The firmware project's TaishanPi 3M page: the "What works" table and
// the "Board notes" list, English and Chinese.
async function edk2Board() {
  const repo = 'gahingwoo/edk2-rk3576';
  const [en, zh] = [await readme(repo, 'docs/boards/tspi3m.md'), await readme(repo, 'docs/boards/tspi3m.zh-CN.md')];
  const te = mdTable(en, /^## What works/);
  if (!te || te.header.length < 3) throw new Error(`${repo} docs/boards/tspi3m.md: no table under "## What works" (format changed?)`);
  const tz = mdTable(zh, /^## (能用什么|What works)/);
  const ok = tz && tz.rows.length === te.rows.length && tz.header.length === te.header.length;
  if (!ok) warn(`${repo} tspi3m.zh-CN.md: "What works" table does not match the English one; Chinese pages show English`);
  const fix = (t) => mdCell(t, repo).replace(/blob\/main\/(?!docs\/)/g, 'blob/main/docs/boards/').replace(/blob\/main\/docs\/boards\/\.\.\//g, 'blob/main/docs/');
  const bullets = (md, re) => {
    const lines = md.split('\n');
    let i = lines.findIndex((l) => re.test(l));
    if (i < 0) return null;
    const items = [];
    for (i++; i < lines.length && !/^## /.test(lines[i]); i++) {
      if (lines[i].startsWith('- ')) items.push(lines[i].slice(2));
      else if (/^\s+\S/.test(lines[i]) && items.length) {
        const prev = items[items.length - 1];
        items[items.length - 1] = prev + (/[\u3000-\u9fff\uff00-\uffef]$/.test(prev) ? '' : ' ') + lines[i].trim();
      }
    }
    return items.map(fix);
  };
  const ne = bullets(en, /^## Board notes/);
  if (!ne?.length) throw new Error(`${repo} docs/boards/tspi3m.md: no list under "## Board notes" (format changed?)`);
  const nz = bullets(zh, /^## (板子说明|Board notes)/);
  if (!nz || nz.length !== ne.length) warn(`${repo} tspi3m.zh-CN.md: board notes do not match the English ones; Chinese pages show English`);
  const zok = nz && nz.length === ne.length;
  return {
    sources: [`https://github.com/${repo}/blob/main/docs/boards/tspi3m.md`, `https://github.com/${repo}/blob/main/docs/boards/tspi3m.zh-CN.md`],
    url: `https://github.com/${repo}/blob/main/docs/boards/tspi3m.md`,
    header: {en: te.header.map(fix), zh: ok ? tz.header.map(fix) : te.header.map(fix)},
    rows: te.rows.map((r, i) => ({en: r.map(fix), zh: ok ? tz.rows[i].map(fix) : r.map(fix)})),
    notes: ne.map((n, i) => ({en: n, zh: zok ? nz[i] : n})),
  };
}

await mkdir(outDir, {recursive: true});
await generate('releases', releases);
await generate('edk2-features', edk2Features);
await generate('armbian-boards', armbianBoards);
await generate('armbian-images', armbianImages);
await generate('sbc-mainline', sbcMainline);
await generate('edk2-board', edk2Board);
await generate('woa-status', woaStatus);
await generate('charsiu-speed', charsiuSpeed);
await generate('lcsc', lcsc);
// Writes docs/system-usage/ (GPL-3.0 pages from Armbian) and records the commit.
await generate('armbian-docs', () => importArmbianDocs({root, fetchJson, fetchText}));
console.log(warnings ? `done with ${warnings} warning(s)` : 'done');
