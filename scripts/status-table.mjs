// The Windows status of one board from the pages of woa-rockchip. The table
// has moved between files and headings before, and changed its columns, so it
// is found by the board's name in a header cell and by nothing else. Used by
// generate-data.mjs; tests/status-table.test.mjs has the forms it had.

const cells = (l) => l.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
/** A cell without its link and emphasis: "[TaishanPi 3M](x)" is "TaishanPi 3M". */
const plain = (c) => c.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*`]/g, '').trim();

/** Links relative to the page at `url`, made absolute. */
const absolute = (text, url) => text.replace(/\]\((?!https?:)([^)\s]+)\)/g, (_m, to) => `](${new URL(to, url).href})`);

/** The pages the README links that have "status" in their file name, as paths. */
export function statusPages(readme) {
  return [...new Set([...readme.matchAll(/\]\((?!https?:)([^)\s#]*status[^)\s#/]*\.md)/gi)].map((m) => m[1].replace(/^\.\//, '')))];
}

/**
 * The column of `board` in the longest table that has one:
 * [{feature, status, note}], or null. The note is the table's Note column
 * and the numbered footnotes below the table that the cell refers to.
 */
export function boardStatus(md, board, url) {
  const lines = md.split('\n');
  let best = null;
  for (let i = 0; i + 1 < lines.length; i++) {
    if (!lines[i].trim().startsWith('|') || !/^\s*\|[-:| ]+\|\s*$/.test(lines[i + 1])) continue;
    const header = cells(lines[i]).map(plain);
    const rows = [];
    let end = i + 2;
    for (; end < lines.length && lines[end].trim().startsWith('|'); end++) rows.push(cells(lines[end]));
    const col = header.findIndex((h, n) => n > 0 && h.includes(board));
    if (col > 0 && rows.length > (best?.rows.length ?? 0)) best = {header, rows, col, end};
    i = end - 1;
  }
  if (!best) return null;
  const footnotes = {};
  for (const l of lines.slice(best.end)) {
    if (/^#/.test(l) || l.trim().startsWith('|')) break;
    const m = /^(\d+)\. +(.+)$/.exec(l);
    if (m) footnotes[m[1]] = m[2].trim();
  }
  const noteCol = best.header.findIndex((h) => /^(notes?|备注|说明)$/i.test(h));
  return best.rows.map((r) => {
    const cell = r[best.col] ?? '';
    const refs = [...cell.matchAll(/<sup>([^<]*)<\/sup>/g)].flatMap((m) => m[1].split(/[,、\s]+/)).filter(Boolean);
    const notes = [noteCol >= 0 ? r[noteCol] : '', ...refs.map((n) => footnotes[n])].filter(Boolean);
    return {feature: absolute(r[0], url), status: cell.replace(/<sup>[^<]*<\/sup>/g, '').trim(), note: absolute(notes.join(' '), url)};
  });
}

// Vague about a part that does something: the page says what it can do.
const IN_PARTS = /^(work in progress|in development|开发中|仍在开发)$/i;
const NO_RESULT = /^(not tried|not tested|untested|没试过|未测试|没测过)$/i;

/**
 * Both languages, row by row. Parts the board does not have are dropped. A
 * part nobody tried is "no result" here, as in the site's own tables, and its
 * note, which says the same, goes. `paired` is false when the Chinese table
 * does not fit the English one: then the Chinese text is the English.
 */
export function mergeStatus(en, zh) {
  const none = (s) => /^(-|n\/a)?$/i.test(s);
  const paired = !!zh && zh.length === en.length && en.every((r, i) => none(r.status) === none(zh[i].status));
  const rows = en
    .map((r, i) => {
      const z = paired ? zh[i] : r;
      const unknown = NO_RESULT.test(r.status);
      return {
        feature: {en: r.feature, zh: z.feature},
        status: unknown ? {en: 'no result', zh: '没有结果'} : IN_PARTS.test(r.status) ? {en: 'partly', zh: '部分'} : {en: r.status, zh: z.status},
        note: unknown ? {en: '', zh: ''} : {en: r.note, zh: z.note},
      };
    })
    .filter((r) => !none(r.status.en));
  return {paired, rows};
}
