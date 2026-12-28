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
import {boardStatus, mergeStatus, statusPages} from './status-table.mjs';
import {IMAGE_BOARDS, newestImages} from '../src/lib/armbian-images.mjs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'src', 'data', 'generated');

const RELEASE_REPOS = ['gahingwoo/edk2-rk3576', 'gahingwoo/maskrom-studio', 'gahingwoo/woa-rockchip', 'gahingwoo/charsiu', 'gahingwoo/charsiu-desktop', 'gahingwoo/quartz64_uefi', 'gahingwoo/edk2-rk3588', 'gahingwoo/rockchip-tools'];
const ARMBIAN_BOARDS = [
  {slug: 'lckfb-taishanpi', file: 'lckfb-taishanpi.csc'},
  {slug: 'lckfb-taishanpi-3m', file: 'lckfb-taishanpi-3m.csc'},
];
const EDK2_BOARD = 'TaishanPi3M';
const SBC_MAINLINE_URL = 'https://sbc-mainline.gahingwoo.com/data/boards.json';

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

// Armbian's community images, the ones its download pages offer. Which
// release and which images: src/lib/armbian-images.mjs. A board that none of
// the releases has keeps its images of the committed snapshot.
async function armbianImages() {
  const found = await fetchJson('https://api.github.com/repos/armbian/community/releases?per_page=30', {github: true});
  if (!Array.isArray(found)) throw new Error('armbian/community: the release list format changed');
  const boards = newestImages(found);
  if (!Object.keys(boards).length) throw new Error('armbian/community has no images for any of the boards, or their names changed');
  const missing = IMAGE_BOARDS.filter((slug) => !boards[slug]);
  if (missing.length) {
    const old = JSON.parse(await readFile(join(outDir, 'armbian-images.json'), 'utf8')).boards;
    for (const slug of missing) {
      if (old[slug]) boards[slug] = old[slug];
      warn(`armbian-images: armbian/community has no images for ${slug}; keeping those of the committed snapshot`);
    }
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
// the TaishanPi entries, the level meanings and the feature names are kept.
// A board is looked up by its Armbian ID: in "boards" when mainline has its
// device tree, else in "armbian_only". A board that enters mainline moves
// from one to the other, and the pages follow without a change here.
async function sbcMainline() {
  const d = await fetchJson(SBC_MAINLINE_URL);
  const boards = {};
  for (const slug of IMAGE_BOARDS) {
    const listed = (d.boards ?? []).find((x) => (x.armbian ?? []).some((y) => y.id === slug));
    const only = listed ? null : (d.armbian_only ?? []).find((x) => x.id === slug);
    const b = listed ?? only;
    if (!b) throw new Error(`boards.json has no board ${slug} (format changed?)`);
    const a = only ?? listed.armbian.find((x) => x.id === slug);
    if (only && !only.mainline?.state) throw new Error(`boards.json: ${slug} has no "mainline" state (format changed?)`);
    const group = d.features?.[b.soc_family] ?? d.features?.other ?? [];
    const all = Object.values(d.features ?? {}).flat();
    const names = {};
    const order = [];
    const branches = {};
    for (const [name, br] of Object.entries(a.branches ?? {})) {
      branches[name] = {
        kernel: br.kernel,
        armbianVersion: br.armbian_version,
        dtb: br.dtb ?? null,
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
      // The ID the compare page takes.
      id: only ? `armbian-${b.id}` : b.id,
      soc: b.soc,
      page: `https://sbc-mainline.gahingwoo.com/${only ? 'armbian' : 'board'}/${b.id}/`,
      armbianPage: a.page,
      features: order,
      names,
      branches,
      coverage: b.coverage ?? null,
      // First mainline release with the board's device tree.
      firstTag: listed?.first_tag ?? null,
      // Only for a board without a device tree in mainline: the features
      // Armbian's kernel `branch` enables (on), those no mainline board with
      // the same SoC has (lack), and since which release one can (ready).
      armbianOnly: only ? {branch: null, on: [], lack: [], ready: {}, ...only.mainline} : null,
    };
  }
  // Who maintains each board in Armbian, by Armbian's board ID.
  const people = {};
  for (const a of [...(d.boards ?? []).flatMap((b) => b.armbian ?? []), ...(d.armbian_only ?? [])]) {
    if (IMAGE_BOARDS.includes(a.id) && Array.isArray(a.maintainers)) people[a.id] = {maintainers: a.maintainers, support: a.support ?? null};
  }
  if (!Object.keys(people).length) warn('SBC Mainline boards.json has no "maintainers" (format changed?)');
  if (!d.levels) warn('SBC Mainline boards.json has no "levels" (format changed?)');
  const mainlineTag = Array.isArray(d.releases) ? d.releases[0]?.tag ?? null : null;
  return {sources: [SBC_MAINLINE_URL], upstreamGenerated: d.generated, mainlineTag, levels: d.levels, compareUrl: 'https://sbc-mainline.gahingwoo.com/compare/', people, boards};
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

// Windows on Arm hardware status of each board, from the status page
// woa-rockchip's README links, or from the README itself.
async function woaStatus() {
  const repo = 'gahingwoo/woa-rockchip';
  const names = {'3m': 'TaishanPi 3M', '4m': 'TaishanPi 4M'};
  const blob = (file) => `https://github.com/${repo}/blob/main/${file}`;
  // A page that is not there is passed over; no answer keeps the snapshot.
  const page = (file) => readme(repo, file).catch((err) => {
    if (/HTTP 404/.test(err.message)) return '';
    throw err;
  });
  const start = await readme(repo, 'README.md');
  for (const file of [...statusPages(start), 'README.md']) {
    const text = file === 'README.md' ? start : await page(file);
    const zhFile = file.replace(/\.md$/, '.zh-CN.md');
    if (!Object.values(names).every((name) => boardStatus(text, name, blob(file))?.length)) continue;
    const zhText = await page(zhFile);
    const boards = {};
    let all = true;
    for (const [id, name] of Object.entries(names)) {
      const {paired, rows} = mergeStatus(boardStatus(text, name, blob(file)), boardStatus(zhText, name, blob(zhFile)));
      boards[id] = rows;
      all &&= paired;
    }
    if (!all) warn(`${repo} ${zhFile}: status table does not match the English one; Chinese pages show English`);
    return {sources: [blob(file), blob(zhFile)], url: {en: blob(file), zh: blob(all ? zhFile : file)}, boards};
  }
  throw new Error(`${repo}: no status table with the columns ${Object.values(names).join(', ')} in the README or the status page it links (format changed?)`);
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
