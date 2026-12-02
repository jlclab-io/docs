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

const RELEASE_REPOS = ['gahingwoo/edk2-rk3576', 'gahingwoo/maskrom-studio', 'gahingwoo/woa-rk3576', 'gahingwoo/charsiu', 'gahingwoo/charsiu-desktop'];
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

async function armbianBoards() {
  const boards = {};
  const sources = [];
  for (const {slug, file} of ARMBIAN_BOARDS) {
    const url = `https://raw.githubusercontent.com/armbian/build/main/config/boards/${file}`;
    sources.push(url);
    const text = await fetchText(url);
    const ext = file.split('.').pop();
    boards[slug] = {
      slug,
      file,
      configUrl: `https://github.com/armbian/build/blob/main/config/boards/${file}`,
      downloadPage: `https://www.armbian.com/${slug}/`,
      support: SUPPORT[ext] ?? ext,
      ...parseCsc(text),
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
  const mainlineTag = Array.isArray(d.releases) ? d.releases[0]?.tag ?? null : null;
  return {sources: [SBC_MAINLINE_URL], upstreamGenerated: d.generated, mainlineTag, levels: d.levels, compareUrl: 'https://sbc-mainline.gahingwoo.com/compare/', compare, boards};
}

await mkdir(outDir, {recursive: true});
await generate('releases', releases);
await generate('edk2-features', edk2Features);
await generate('armbian-boards', armbianBoards);
await generate('sbc-mainline', sbcMainline);
// Writes docs/system-usage/ (GPL-3.0 pages from Armbian) and records the commit.
await generate('armbian-docs', () => importArmbianDocs({root, fetchJson, fetchText}));
console.log(warnings ? `done with ${warnings} warning(s)` : 'done');
