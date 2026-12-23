// The rules of AGENTS.md that a program can check, over every page in both
// languages. No npm install, no network, a second or two; the site build
// (npm run build) checks links and anchors and takes minutes.
//
//   node tests/pages.mjs               every page
//   node tests/pages.mjs 1panel        only pages with this in their path
//   node --test tests/                 the tests of the rules themselves
import {existsSync, readdirSync, readFileSync, statSync} from 'node:fs';
import {dirname, join, relative} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const EN = 'docs';
const ZH = 'i18n/zh/docusaurus-plugin-content-docs/current';
// Written by scripts/import-armbian-docs.mjs from Armbian's documentation.
const IMPORTED = /^system-usage\//;

const HAN = /[\u3400-\u9fff]/g;
/** Chinese left on a line without the button labels and silkscreen that English pages quote with a translation. */
const hanLeft = (line) => (line.replace(/\]\([^)]*\)|`[^`]*`|"[^"]*"|\([^)]*\)/g, '').match(HAN) ?? []).length;
const OLD_REPOS = {'woa-rk3576-npu': 'woa-rockchip-npu', 'woa-rk3576-imager': 'maskrom-studio', 'woa-rk3576': 'woa-rockchip', 'wddm-mali-g52': 'wddm-mali'};
const PLACEHOLDER_USER = /^(user|username|your\w*|<.*|\$.*|pi|root|git|lckfb\w*|openharmony|linaro|shared|ubuntu|debian|armbian|admin)$/i;

/** [line number, line, inside a code block] of a page. */
function* linesOf(text) {
  let code = false;
  let n = 0;
  for (const line of text.split('\n')) {
    n++;
    if (/^\s*(```|~~~)/.test(line)) { code = !code; continue; }
    yield [n, line, code];
  }
}

/** What is wrong with one page: [line, sentence]. `path` is below docs/ or below the zh folder. */
export function pageProblems(text, path, zh = false) {
  const out = [];
  const imported = IMPORTED.test(path);
  for (const [n, line, code] of linesOf(text)) {
    if (/[\u2013\u2014]/.test(line)) out.push([n, 'has an en or em dash; write a comma, a colon or "to"']);
    // In a code block only comments are translated; file names and output stay as they are.
    if (!zh && !imported && (!code || /^\s*(#|\/\/|\/?\*)/.test(line)) && hanLeft(line) > 8) out.push([n, 'has a Chinese sentence on an English page (a quoted label with its translation is fine)']);
    // What the LCKFB wiki leaked and was found by hand on 2026-12-03: names, home folders, addresses, keys.
    const mac = /\b(?!XX)(?!00:00:00)(?:[0-9a-f]{2}:){5}[0-9a-f]{2}\b/i.exec(line);
    if (mac && !/^(ff:ff:ff:ff:ff:ff|(?:([0-9a-f])\1:?){6}|(aa:bb:cc|11:22:33).*|.*(dd:ee:ff|44:55:66))$/i.test(mac[0])) out.push([n, `shows a MAC address (${mac[0]}); write XX:XX:XX:XX:XX:XX`]);
    const home = /(?<![\w.])\/(?:home|Users)\/([\w.<$-]+)/.exec(line);
    if (home && !PLACEHOLDER_USER.test(home[1])) out.push([n, `shows the home folder of "${home[1]}"; write ~/`]);
    if (/\b(sk-[A-Za-z0-9_-]{20,}|ghp_[A-Za-z0-9]{30,}|github_pat_\w{30,}|AKIA[0-9A-Z]{16}|xox[bp]-[\w-]{20,}|AIza[\w-]{30,}|eyJ[\w-]{20,}\.[\w-]{20,})/.test(line)) out.push([n, 'shows what looks like an API key or token']);
    for (const [old, now] of Object.entries(OLD_REPOS)) {
      if (new RegExp(`github\\.com/gahingwoo/${old}(?![\\w-])`).test(line)) { out.push([n, `links the old repository name ${old}; it is ${now}`]); break; }
    }
    if (!code) {
      // A bare /img/ in JSX has no base URL: right in "npm start" at / and missing at /docs/.
      if (/\b(?:src|href)=["']\/(?!\/)/.test(line)) out.push([n, 'has a src or href that starts with /; use require(\'@site/static/...\').default or a Markdown link']);
      if (/\]\(\/docs\//.test(line)) out.push([n, 'links /docs/...; the site adds that itself, so link the .md file']);
    }
  }
  return out;
}

/** Files under static/ a page shows, written as Markdown or in JSX. */
export function imagesOf(text) {
  return [...text.matchAll(/!\[[^\]]*\]\((?:@site\/static)?(\/[^)\s]+)|require\(['"]@site\/static(\/[^'"]+)['"]\)/g)].map((m) => decodeURI(m[1] ?? m[2]));
}

/** The "Applies to" lines: one form, so that a reader finds them. */
export function appliesProblem(text, zh) {
  const wrong = text.split('\n').find((l) => /^\*\*(Applies to|适用于)/.test(l) && !(zh ? /^\*\*适用于：\*\*/ : /^\*\*Applies to:\*\* /).test(l));
  return wrong ? `"${wrong.slice(0, 40)}" must start with ${zh ? '**适用于：**' : '**Applies to:** '}` : null;
}

/** The anchor of every heading below the title: the one written behind it, else the one Docusaurus makes from its text. */
export function anchors(text) {
  const out = [];
  let title = -1;
  for (const [, line, code] of linesOf(text)) {
    const m = code ? null : /^(#{1,6}) (.+)$/.exec(line);
    if (!m) continue;
    const given = /\{#([^}]+)\}\s*$/.exec(m[2]);
    const slug = given ? given[1] : m[2].trim().toLowerCase().replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[^\p{L}\p{N}\p{M} _-]/gu, '').replace(/ /g, '-');
    const again = given ? 0 : out.filter((a) => a.replace(/-\d+$/, '') === slug || a === slug).length;
    out.push(again ? `${slug}-${again}` : slug);
    if (m[1] === '#') title = out.length - 1;
  }
  return out.filter((_a, i) => i !== title);
}

/** What differs between a page and its translation, that a reader notices. */
export function translationProblems(en, zh) {
  const out = [];
  const count = (t, re) => (t.match(re) ?? []).length;
  const missing = anchors(en).filter((a) => !anchors(zh).includes(a));
  if (missing.length) out.push(`the zh page has no heading with {#${missing.join('}, {#')}}: links to it end at the top of the page`);
  const blocks = [count(en, /^\s*```/gm) / 2, count(zh, /^\s*```/gm) / 2];
  if (blocks[0] !== blocks[1]) out.push(`${blocks[0]} code blocks in English, ${blocks[1]} in Chinese`);
  const pics = [new Set(imagesOf(en)), new Set(imagesOf(zh))];
  const lost = [...pics[0]].filter((p) => !pics[1].has(p));
  if (lost.length) out.push(`the zh page does not show ${lost.join(', ')}`);
  return out;
}

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

function main(filter) {
  const list = (dir) => new Map(walk(join(root, dir)).filter((p) => /\.mdx?$/.test(p) && !/\/_[^/]*$/.test(p)).map((p) => [relative(join(root, dir), p), readFileSync(p, 'utf8')]));
  const [en, zh] = [list(EN), list(ZH)];
  const found = [];
  const add = (dir, path, line, what) => { if (!filter || path.includes(filter)) found.push({file: `${dir}/${path}`, line, what}); };
  for (const [dir, pages, isZh] of [[EN, en, false], [ZH, zh, true]]) {
    for (const [path, text] of pages) {
      for (const [n, what] of pageProblems(text, path, isZh)) add(dir, path, n, what);
      const applies = appliesProblem(text, isZh);
      if (applies) add(dir, path, 1, applies);
      for (const img of new Set(imagesOf(text))) if (!existsSync(join(root, 'static', img))) add(dir, path, 1, `shows static${img}, which is not there`);
    }
  }
  for (const path of en.keys()) if (!zh.has(path)) add(EN, path, 1, `has no translation: ${ZH}/${path}`);
  for (const path of zh.keys()) if (!en.has(path)) add(ZH, path, 1, `has no English page: ${EN}/${path}`);
  for (const [path, text] of en) if (zh.has(path)) for (const what of translationProblems(text, zh.get(path))) add(ZH, path, 1, what);
  for (const f of found) console.log(process.env.GITHUB_ACTIONS ? `::error file=${f.file},line=${f.line}::${f.what}` : `${f.file}:${f.line}: ${f.what}`);
  console.log(`${en.size + zh.size} pages, ${found.length} problem(s)`);
  if (found.length) console.log('The rules: AGENTS.md. One page alone: node tests/pages.mjs <part of its path>');
  return found.length ? 1 : 0;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) process.exit(main(process.argv[2]));
