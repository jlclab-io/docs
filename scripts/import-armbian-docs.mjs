// Imports a few user pages of the Armbian documentation
// (https://github.com/armbian/documentation, GPL-3.0) into docs/system-usage/,
// converted from MkDocs Markdown to Docusaurus MDX. The Chinese locale gets a
// copy of each page with a Chinese header note; the text stays English.
//
// Called by generate-data.mjs. Everything is fetched first and written only
// when every page converted, so a failed fetch leaves the committed pages.

import {mkdir, writeFile} from 'node:fs/promises';
import {join} from 'node:path';

export const ARMBIAN_DOCS_REPO = 'armbian/documentation';
const SITE = 'https://docs.armbian.com';

// Our file name, the source path under docs/, and the title and sidebar
// label used here (some source pages have no title or a generic one).
export const PAGES = [
  {id: 'first-boot', src: 'getting-started/first-boot-and-login.md', title: 'First boot and login', label: 'First boot and login'},
  {id: 'armbian-config', src: 'config/index.md', title: 'armbian-config', label: 'armbian-config'},
  {id: 'networking', src: 'user-guide/networking.md', title: 'Networking', label: 'Networking'},
  {id: 'ssh', src: 'config/access.md', title: 'SSH', label: 'SSH'},
  {id: 'updating', src: 'getting-started/updating.md', title: 'Keeping the system up to date', label: 'Updating'},
  {id: 'kernels', src: 'config/kernel.md', title: 'Kernels, headers and overlays', label: 'Kernels and overlays'},
  {id: 'install-to-internal-storage', src: 'getting-started/install-to-internal-storage.md', title: 'Installing to eMMC, NVMe or SSD', label: 'Installing to eMMC or NVMe'},
];

const ADMONITION = {note: 'note', abstract: 'note', summary: 'note', info: 'info', question: 'info', example: 'note', quote: 'note', tip: 'tip', hint: 'tip', success: 'tip', warning: 'warning', caution: 'warning', attention: 'warning', danger: 'danger', error: 'danger', failure: 'danger', bug: 'danger'};

const siteUrl = (srcPath) => `${SITE}/${srcPath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '/')}`;

function resolvePath(fromSrc, target) {
  const parts = fromSrc.split('/').slice(0, -1);
  for (const seg of target.split('/')) {
    if (seg === '..') parts.pop();
    else if (seg !== '.' && seg !== '') parts.push(seg);
  }
  return parts.join('/');
}

// Rewrite one link or image target.
function rewriteTarget(page, target, isImage) {
  if (/^(https?:|mailto:)/.test(target)) return target;
  if (target.startsWith('#')) return target;
  const [path, hash = ''] = target.split('#');
  const anchor = hash ? `#${hash}` : '';
  if (path.startsWith('/')) {
    const p = path.replace(/^\//, '');
    return isImage ? `${SITE}/${p}` : `${SITE}/${p}${anchor}`;
  }
  const abs = resolvePath(page.src, path);
  if (isImage) return `${SITE}/${abs}`;
  const local = PAGES.find((p) => p.src === abs);
  if (local) return `./${local.id}.md${anchor}`;
  return `${siteUrl(abs)}${anchor}`;
}

// Escape what MDX would read as JSX or expressions, outside inline code.
function escapeProse(line) {
  return line
    .split(/(`+[^`]*`+)/)
    .map((part, i) => {
      if (i % 2 === 1) return part;
      return part
        .replace(/<(https?:\/\/[^>\s]+)>/g, '[$1]($1)')
        .replace(/[{}]/g, (c) => `\\${c}`)
        .replace(/<(?!\/?(details|summary)\b)/g, '&lt;');
    })
    .join('');
}

export function convert(page, source, commit) {
  let text = source.replace(/\r\n/g, '\n');
  // Front matter.
  let fm = {};
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (m) {
    for (const line of m[1].split('\n')) {
      const kv = line.match(/^(\w+):\s*(.*)$/);
      if (kv) fm[kv[1]] = kv[2].replace(/^"(.*)"$/, '$1');
    }
    text = text.slice(m[0].length);
  }
  // Comments, the previous/next footer, typographic dashes.
  text = text.replace(/<!--[\s\S]*?-->\n?/g, '');
  text = text.replace(/\n---\n+(\*\*Previous:\*\*|\*\*Next:\*\*)[\s\S]*$/, '\n');
  text = text.replace(/ — /g, ': ').replace(/—/g, ': ').replace(/–/g, '-');

  const lines = text.split('\n');
  const out = [];
  let fence = null;
  let droppedTitle = false;
  let prevNonBlank = '';
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    // Fenced code: copy through.
    const f = line.match(/^(\s*)(```+|~~~+)(.*)$/);
    if (fence) {
      if (f && f[2][0] === fence[0] && f[2].length >= fence.length && !f[3].trim()) {
        out.push(line.replace(/~~~+/, '```'));
        fence = null;
      } else out.push(line);
      continue;
    }
    if (f) {
      fence = f[2];
      out.push(`${f[1]}\`\`\`${f[3].trim() ? f[3].trim().replace(/^(\w+)\s+/, '$1 ') : ''}`);
      prevNonBlank = line;
      continue;
    }
    // Admonitions (!!!, ??? collapsed, ???+ open) and content tabs (===).
    const adm = line.match(/^(!!!|\?\?\?\+?)\s+(\w+)(?:\s+"([^"]*)")?\s*$/);
    const tab = line.match(/^===\s+"([^"]*)"\s*$/);
    if (adm || tab) {
      const body = [];
      let j = i + 1;
      while (j < lines.length && (lines[j].trim() === '' || /^ {4}/.test(lines[j]))) {
        body.push(lines[j].replace(/^ {4}/, ''));
        j++;
      }
      // Give trailing blank lines back to the page.
      while (body.length && body[body.length - 1].trim() === '') {
        body.pop();
        j--;
      }
      i = j - 1;
      const inner = convert({...page, inner: true}, body.join('\n'), commit);
      if (tab) {
        out.push(`**${escapeProse(tab[1])}**`, '', inner, '');
      } else if (adm[1].startsWith('???')) {
        out.push(adm[1] === '???+' ? '<details open>' : '<details>', `<summary>${escapeProse(adm[3] ?? adm[2])}</summary>`, '', inner, '', '</details>', '');
      } else {
        const type = ADMONITION[adm[2]] ?? 'note';
        if (inner.trim()) out.push(`:::${type}${adm[3] ? `[${escapeProse(adm[3])}]` : ''}`, '', inner, '', ':::', '');
        else out.push(`:::${type}`, '', escapeProse(adm[3] ?? ''), '', ':::', '');
      }
      prevNonBlank = 'x';
      continue;
    }
    // Indented code blocks (MDX has none): only after a paragraph, not
    // inside a list item.
    if (/^ {4}\S/.test(line) && (lines[i - 1] ?? '').trim() === '' && !/^(\s*([-*+]|\d+\.)\s|\s{2,})/.test(prevNonBlank)) {
      const block = [];
      let j = i;
      while (j < lines.length && (lines[j].trim() === '' || /^ {4}/.test(lines[j]))) {
        block.push(lines[j].replace(/^ {4}/, ''));
        j++;
      }
      while (block.length && block[block.length - 1].trim() === '') {
        block.pop();
        j--;
      }
      i = j - 1;
      out.push('```', ...block, '```');
      prevNonBlank = 'x';
      continue;
    }
    // Headings: the page title is ours; no second h1.
    const h = line.match(/^(#{1,6})\s+(.*)$/);
    if (h && !page.inner) {
      if (!droppedTitle && out.every((l) => l.trim() === '')) {
        droppedTitle = true;
        continue;
      }
      if (h[1] === '#') line = `## ${h[2]}`;
      line = line.replace(/\s+$/, '');
    }
    // Images and links.
    line = line.replace(/(!?)\[([^\]]*)\]\(([^)\s]+)(\s+"[^"]*")?\)/g, (all, bang, label, target, title) =>
      `${bang}[${label}](${rewriteTarget(page, target, !!bang)}${title ?? ''})`,
    );
    line = escapeProse(line);
    // MDX wants <details> and <summary> on lines of their own.
    const det = line.match(/^<details>\s*(<summary>.*<\/summary>)\s*$/);
    if (det) {
      out.push('<details>', det[1], '');
      prevNonBlank = 'x';
      continue;
    }
    // Escaping must not break the link targets we just wrote.
    out.push(line);
    if (line.trim()) prevNonBlank = line;
  }
  let body = out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  if (page.inner) return body;
  return {fm, body};
}

function frontMatter(page, fm, src) {
  const desc = fm.description ?? '';
  return [
    '---',
    `title: ${JSON.stringify(page.title)}`,
    `sidebar_label: ${JSON.stringify(page.label)}`,
    desc ? `description: ${JSON.stringify(desc)}` : null,
    `custom_edit_url: https://github.com/${ARMBIAN_DOCS_REPO}/edit/main/docs/${src}`,
    '---',
  ]
    .filter(Boolean)
    .join('\n');
}

const NOTE = {
  en: (url) =>
    `:::info[From the Armbian documentation]\n\nThis page is taken from the [Armbian documentation](${url}), licensed [GPL-3.0](https://github.com/${ARMBIAN_DOCS_REPO}/blob/main/LICENSE), and updated automatically.\n\n:::`,
  zh: (url) =>
    `:::info[来自 Armbian 文档]\n\n本页来自 [Armbian 官方文档](${url})，仅有英文。内容采用 [GPL-3.0](https://github.com/${ARMBIAN_DOCS_REPO}/blob/main/LICENSE) 许可，自动更新。\n\n:::`,
};
const GENERATED = {
  en: (date) => `_Generated from the Armbian documentation on ${date}._`,
  zh: (date) => `_生成自 Armbian 文档，${date}。_`,
};

// Fetches the pages at the current commit of the default branch and writes
// docs/system-usage/ (en) and its zh copy. Returns the record for
// src/data/generated/armbian-docs.json.
export async function importArmbianDocs({root, fetchJson, fetchText}) {
  const head = await fetchJson(`https://api.github.com/repos/${ARMBIAN_DOCS_REPO}/commits/HEAD`, {github: true});
  const commit = head.sha;
  const date = new Date().toISOString().slice(0, 10);
  const files = [];
  for (const page of PAGES) {
    const raw = `https://raw.githubusercontent.com/${ARMBIAN_DOCS_REPO}/${commit}/docs/${page.src}`;
    const source = await fetchText(raw);
    const {fm, body} = convert(page, source, commit);
    if (!body) throw new Error(`${page.src} converted to nothing`);
    const url = siteUrl(page.src);
    const make = (lang) =>
      `${frontMatter(page, fm, page.src)}\n\n# ${page.title}\n\n${NOTE[lang](url)}\n\n${body}\n\n${GENERATED[lang](date)}\n`;
    files.push({page, url, raw, en: make('en'), zh: make('zh')});
  }
  const enDir = join(root, 'docs', 'system-usage');
  const zhDir = join(root, 'i18n', 'zh', 'docusaurus-plugin-content-docs', 'current', 'system-usage');
  await mkdir(enDir, {recursive: true});
  await mkdir(zhDir, {recursive: true});
  for (const f of files) {
    await writeFile(join(enDir, `${f.page.id}.md`), f.en);
    await writeFile(join(zhDir, `${f.page.id}.md`), f.zh);
  }
  return {
    sources: files.map((f) => f.raw),
    repo: ARMBIAN_DOCS_REPO,
    commit,
    commitDate: head.commit?.committer?.date ?? null,
    license: 'GPL-3.0',
    pages: files.map((f) => ({id: f.page.id, source: f.page.src, url: f.url})),
  };
}
