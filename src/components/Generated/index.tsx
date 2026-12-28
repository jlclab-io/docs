// Components that render the JSON written by scripts/generate-data.mjs.
// Nothing here is hand-maintained: versions, links, settings and board
// facts come from the generated files, refreshed by CI on every deploy and
// once a day.
import type {ReactNode} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import releases from '@site/src/data/generated/releases.json';
import edk2 from '@site/src/data/generated/edk2-features.json';
import armbianImages from '@site/src/data/generated/armbian-images.json';
import armbian from '@site/src/data/generated/armbian-boards.json';
import sbc from '@site/src/data/generated/sbc-mainline.json';
import woa from '@site/src/data/generated/woa-status.json';
import charsiuSpeed from '@site/src/data/generated/charsiu-speed.json';
import lcsc from '@site/src/data/generated/lcsc.json';
import edk2Board from '@site/src/data/generated/edk2-board.json';
import Admonition from '@theme/Admonition';
import {desktopRows} from '@site/src/lib/armbian-images.mjs';
import styles from './styles.module.css';

type Lang = 'en' | 'zh';

function useLang(): Lang {
  const {i18n} = useDocusaurusContext();
  return i18n.currentLocale === 'zh' ? 'zh' : 'en';
}

const T = {
  en: {
    generated: 'Generated from',
    on: 'on',
    and: 'and',
    version: 'Version',
    released: 'Released',
    file: 'File',
    size: 'Size',
    feature: 'Feature',
    built: 'In this image',
    def: 'Default',
    yes: 'yes',
    no: 'no',
    setting: 'Setting',
    menu: 'Menu',
    board: 'Board name',
    vendor: 'Vendor',
    id: 'Board ID',
    maintainer: 'Maintainer',
    none: 'none listed',
    kernels: 'Kernel branches',
    support: 'Support level',
    introduced: 'Added to Armbian',
    uboot: 'U-Boot',
    dtb: 'Device tree',
    config: 'Board config',
    download: 'Downloads',
    release: 'release notes',
    on_off: {on: 'on', off: 'off', 'always-on': 'always on'} as Record<string, string>,
    support_levels: {} as Record<string, string>,
  },
  zh: {
    generated: '自动生成自',
    on: '，生成于',
    and: '和',
    version: '版本',
    released: '发布日期',
    file: '文件',
    size: '大小',
    feature: '功能',
    built: '本镜像包含',
    def: '默认',
    yes: '是',
    no: '否',
    setting: '设置项',
    menu: '菜单',
    board: '板卡名称',
    vendor: '厂商',
    id: '板卡 ID',
    maintainer: '维护者',
    none: '未登记',
    kernels: '内核分支',
    support: '支持级别',
    introduced: '加入 Armbian',
    uboot: 'U-Boot',
    dtb: '设备树',
    config: '板卡配置',
    download: '下载',
    release: '发布说明',
    on_off: {on: '开', off: '关', 'always-on': '常开'} as Record<string, string>,
    support_levels: {
      community: '社区支持（community）',
      standard: '标准支持（standard）',
    } as Record<string, string>,
  },
};

const FEATURE_NAMES: Record<string, {en: string; zh: string}> = {
  windows: {en: 'Windows (ACPI tables)', zh: 'Windows（ACPI 表）'},
  armbianOnce: {en: 'Armbian (U-Boot) boot entry', zh: 'Armbian (U-Boot) 启动项'},
  hdmi: {en: 'HDMI output', zh: 'HDMI 输出'},
  dsi: {en: 'MIPI DSI screen', zh: 'MIPI DSI 屏幕'},
  usbcDp: {en: 'DisplayPort over USB-C', zh: 'USB-C DisplayPort'},
  cpuIdle: {en: 'CPU idle states', zh: 'CPU 空闲状态'},
  fanControl: {en: 'Fan control', zh: '风扇控制'},
  networkBoot: {en: 'Network boot (PXE)', zh: '网络启动（PXE）'},
  httpBoot: {en: 'HTTP boot', zh: 'HTTP 启动'},
  secureBoot: {en: 'Secure Boot', zh: '安全启动（Secure Boot）'},
};

function day(iso: string | null | undefined): string {
  return iso ? iso.slice(0, 10) : '';
}

function bytes(n: number | null | undefined): string {
  if (!n) return '';
  if (n >= 1 << 30) return `${(n / (1 << 30)).toFixed(1)} GiB`;
  if (n >= 1 << 20) return `${(n / (1 << 20)).toFixed(1)} MiB`;
  return `${Math.round(n / 1024)} KiB`;
}

function host(url: string): string {
  return url.replace(/^https?:\/\//, '').replace(/\/releases\/latest$/, '');
}

/** "Generated from <source> on <date>" line under every generated section. */
export function GeneratedNote({sources, date}: {sources: string[]; date: string}): ReactNode {
  const t = T[useLang()];
  return (
    <p className={styles.note}>
      {t.generated}{' '}
      {sources.map((s, i) => (
        <span key={s}>
          {i > 0 && (i === sources.length - 1 ? ` ${t.and} ` : ', ')}
          <a href={s}>{host(s)}</a>
        </span>
      ))}
      {t.on === 'on' ? ' on ' : t.on}
      {day(date)}.
    </p>
  );
}

type Repo = keyof typeof releases.repos;

/** Inline link to a project's latest release: "0.6.1 (2026-12-01)". */
export function LatestRelease({repo}: {repo: Repo}): ReactNode {
  const r = releases.repos[repo];
  return (
    <a href={r.url}>
      {r.tag} ({day(r.publishedAt)})
    </a>
  );
}

/** Link to a file of a project as it is in its latest release. */
export function ReleaseDoc({repo, file, children}: {repo: Repo; file: string; children: ReactNode}): ReactNode {
  const r = releases.repos[repo];
  return <a href={`https://github.com/${r.repo}/blob/${r.tag}/${file}`}>{children}</a>;
}

/** Table of a project's latest release files, optionally filtered by prefix. */
export function ReleaseAssets({repo, prefix}: {repo: Repo; prefix?: string}): ReactNode {
  const t = T[useLang()];
  const r = releases.repos[repo];
  const assets = r.assets.filter((a) => !prefix || a.name.startsWith(prefix));
  return (
    <>
      <p>
        {t.version}: <a href={r.url}>{r.tag}</a>, {t.released.toLowerCase()} {day(r.publishedAt)}
      </p>
      <table>
        <thead>
          <tr>
            <th>{t.file}</th>
            <th>{t.size}</th>
          </tr>
        </thead>
        <tbody>
          {assets.map((a) => (
            <tr key={a.name}>
              <td>
                <a href={a.url}>
                  <code>{a.name}</code>
                </a>
              </td>
              <td>{bytes(a.size)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <GeneratedNote sources={[`https://api.github.com/repos/${r.repo}/releases/latest`]} date={releases.generatedAt} />
    </>
  );
}

/** What the latest edk2-rk3576 image for the board contains, from FEATURES.json. */
export function FirmwareFeatures(): ReactNode {
  const lang = useLang();
  const t = T[lang];
  const features = edk2.features as Record<string, {built?: boolean; default?: string}>;
  return (
    <>
      <p>
        <code>{edk2.firmwareVersion}</code>
      </p>
      <table>
        <thead>
          <tr>
            <th>{t.feature}</th>
            <th>{t.built}</th>
            <th>{t.def}</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(features).map(([k, v]) => (
            <tr key={k}>
              <td>{FEATURE_NAMES[k]?.[lang] ?? k}</td>
              <td>{v.built ? t.yes : t.no}</td>
              <td>{v.built && v.default ? t.on_off[v.default] ?? v.default : ''}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <GeneratedNote sources={edk2.sources} date={edk2.generatedAt} />
    </>
  );
}

/** Every setup option of the board's firmware, grouped by menu. */
export function FirmwareSettings(): ReactNode {
  const lang = useLang();
  const t = T[lang];
  const pick = (l: {en: string | null; zh: string | null} | null) =>
    l ? ((lang === 'zh' ? l.zh : null) ?? l.en ?? '').trim() : '';
  const groups = new Map<string, typeof edk2.settings>();
  for (const s of edk2.settings) {
    const key = s.menu.join(' > ');
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(s);
  }
  return (
    <>
      {[...groups.entries()].map(([menu, opts]) => (
        <details key={menu} className={styles.details}>
          <summary>
            {menu} ({opts.length})
          </summary>
          <table>
            <thead>
              <tr>
                <th>{t.setting}</th>
                <th>{t.def}</th>
              </tr>
            </thead>
            <tbody>
              {opts.map((o) => (
                <tr key={o.id}>
                  <td>{pick(o.prompt)}</td>
                  <td>{pick(o.default)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      ))}
      <GeneratedNote sources={edk2.sources} date={edk2.generatedAt} />
    </>
  );
}

type Slug = keyof typeof armbian.boards;

/** Armbian board facts parsed from the board's config in armbian/build. */
export function ArmbianBoard({slug}: {slug: Slug}): ReactNode {
  const lang = useLang();
  const t = T[lang];
  const b = armbian.boards[slug];
  const rows: [string, ReactNode][] = [
    [t.board, b.boardName],
    [t.id, <code key="id">{b.slug}</code>],
    [t.vendor, b.vendor],
    [t.kernels, b.kernelTargets.join(', ')],
    [t.uboot, b.uboot ? `mainline ${b.uboot}` : ''],
    [t.dtb, <code key="dtb">{b.dtb}</code>],
    [t.introduced, b.introduced],
    [
      t.config,
      <a key="c" href={b.configUrl}>
        <code>{b.file}</code>
      </a>,
    ],
    [
      t.download,
      <a key="d" href={b.downloadPage}>
        {b.downloadPage.replace('https://www.', '')}
      </a>,
    ],
  ];
  return (
    <>
      <table className={styles.kv}>
        <tbody>
          {rows.map(([k, v]) => (
            <tr key={k}>
              <th scope="row">{k}</th>
              <td>{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <GeneratedNote
        sources={armbian.sources.filter((s) => s.endsWith(b.file))}
        date={armbian.generatedAt}
      />
    </>
  );
}

/** Inline list of an Armbian board's kernel branches. */
export function ArmbianKernels({slug}: {slug: Slug}): ReactNode {
  return <>{armbian.boards[slug].kernelTargets.join(', ')}</>;
}

const LEVEL = {
  en: {described: 'described', partial: 'partial', disabled: 'disabled', absent: 'absent', nc: 'not comparable'} as Record<string, string>,
  zh: {described: '已描述', partial: '部分', disabled: '未启用', absent: '不存在', nc: '无法比较'} as Record<string, string>,
};

const LEVEL_MEANING_ZH: Record<string, string> = {
  described: '该功能需要的所有节点都已启用，并由内核自带驱动接管',
  partial: '功能本身的节点已启用，但它依赖的某个节点未启用或没有驱动',
  disabled: 'SoC 有这个节点，但这块板没有启用',
  absent: '这个内核版本里没有这个节点',
};

const NC_MEANING = {
  en: "vendor kernel only: mainline has the feature's node and the vendor tree has nothing at that place",
  zh: '仅 vendor 内核：主线有这项功能的节点，而 vendor 设备树在相应位置什么都没有',
};

type Problem = {kind: string; node?: string; compatible?: string; path?: string};

// One sentence per problem, in the reader's language. Vendor trees are
// written differently from mainline, so their wording is softer.
function problemText(p: Problem, vendor: boolean, lang: Lang): string {
  const node = p.node ?? '';
  const where = p.path ?? (node.startsWith('/') ? node : '');
  if (lang === 'zh') {
    switch (p.kind) {
      case 'missing':
        return vendor
          ? `${node}：vendor 设备树里没有这个节点；vendor 内核可能以别的方式描述这部分硬件${where ? `（主线位于 ${where}）` : ''}`
          : `${node}：这个分支的设备树里没有这个节点${where ? `（主线位于 ${where}）` : ''}`;
      case 'nomatch':
        return vendor ? `vendor 设备树里没有与主线 ${node} 相当的节点` : `设备树里没有与 ${node} 匹配的节点`;
      case 'nodriver':
        return vendor
          ? `${node}：vendor 内核里没有驱动认领 ${p.compatible ?? ''}；vendor 内核可能通过别的节点驱动这部分硬件`
          : `${node}：这个内核里没有驱动认领 ${p.compatible ?? ''}`;
      case 'disabled':
        return `${node}：这个分支的设备树里未启用${where ? `（${where}）` : ''}`;
      default:
        return `${node}：${p.kind}`;
    }
  }
  switch (p.kind) {
    case 'missing':
      return vendor
        ? `${node}: the vendor tree has no such node; the vendor kernel may describe this hardware another way${where ? ` (mainline has it at ${where})` : ''}`
        : `${node}: this branch's device tree has no such node${where ? ` (mainline has it at ${where})` : ''}`;
    case 'nomatch':
      return vendor ? `the vendor tree has nothing like mainline's ${node}` : `no node in this device tree matches ${node}`;
    case 'nodriver':
      return vendor
        ? `${node}: no driver in the vendor kernel claims ${p.compatible ?? ''}; the vendor kernel may drive this hardware through another node`
        : `${node}: no driver in this kernel claims ${p.compatible ?? ''}`;
    case 'disabled':
      return `${node}: disabled in this branch's device tree${where ? ` (${where})` : ''}`;
    default:
      return `${node}: ${p.kind}`;
  }
}

const DT = {
  en: {
    feature: 'Feature',
    kernel: 'Kernel',
    page: 'SBC Mainline',
    from: 'Generated from',
    on: ' on ',
    why: 'Why partial or not comparable',
    whyText: [
      'Partial on current or edge, the mainline-based kernels, is a real gap: a node the feature needs is left out or disabled in the device tree, or no driver claims it.',
      'On the vendor kernel it only means the mainline description does not fit. Vendor device trees are written differently, so the hardware may well work there.',
      "Not comparable: mainline has the feature's node and the vendor tree has nothing at that place. The note below names the node and where mainline has it, so it can be looked for.",
      "The analysis checks device tree nodes and drivers only; Armbian's patches to driver code are not seen.",
    ],
    coverage: 'Compared with mainline',
    notYet: (tag: string, list: string) => `Mainline ${tag} does not yet cover everything Armbian describes. Missing in mainline: ${list}.`,
    covered: (tag: string) => `Mainline ${tag} describes everything Armbian describes for this board.`,
    onlyIn: (br: string) => `only in ${br}`,
    ml: 'Mainline, same SoC',
    mlLegend: 'the first mainline release in which a board with this SoC can have the feature; empty when there is none',
    noTree: (tag: string) => `Mainline Linux (up to ${tag}) has no device tree for this board.`,
    carries: (br: string, kernel: string) => `Armbian's ${br} kernel, Linux ${kernel}, carries one: `,
    ready: (n: number) => `It enables ${n} features, and mainline has boards with the same SoC that use every one of them. Of what Armbian enables, only the device tree is missing in mainline.`,
    partly: (n: number, list: string) => `It enables ${n} features. No mainline board with the same SoC uses these yet: ${list}.`,
    noDtb: (br: string, v: string) => `${br} is not in the table: the ${br} kernel package that SBC Mainline read (Armbian ${v}) has no device tree for this board.`,
  },
  zh: {
    feature: '功能',
    kernel: '内核',
    page: 'SBC Mainline',
    from: '自动生成自',
    on: '，生成于 ',
    why: '为什么是 partial 或无法比较',
    whyText: [
      '在 current 或 edge 这类基于主线的内核上，"部分"是真实的缺口：设备树缺少或禁用了这项功能需要的某个节点，或者没有驱动认领它。',
      '在 vendor 内核上，它只说明主线的描述方式套不上。vendor 设备树的写法不同，硬件在那里很可能是能用的。',
      '"无法比较"：主线有这项功能的节点，而 vendor 设备树在相应位置什么都没有。下面的说明列出节点名和它在主线中的路径，方便查找。',
      '这项分析只检查设备树节点和驱动，看不到 Armbian 对驱动代码的补丁。',
    ],
    coverage: '与主线对比',
    notYet: (tag: string, list: string) => `主线 ${tag} 还没有覆盖 Armbian 描述的全部功能。主线缺少：${list}。`,
    covered: (tag: string) => `主线 ${tag} 描述了 Armbian 为这块板描述的全部功能。`,
    onlyIn: (br: string) => `仅 ${br} 有`,
    ml: '主线，同芯片的板子',
    mlLegend: '主线从哪个版本起，用这颗芯片的板子可以有这项功能；空白表示还没有',
    noTree: (tag: string) => `主线 Linux（到 ${tag} 为止）没有这块板的设备树。`,
    carries: (br: string, kernel: string) => `Armbian 的 ${br} 内核（Linux ${kernel}）自带一份：`,
    ready: (n: number) => `它启用了 ${n} 项功能，每一项在主线里都有同芯片的板子在用。也就是说，Armbian 启用的这些功能，主线只缺这块板的设备树。`,
    partly: (n: number, list: string) => `它启用了 ${n} 项功能，其中这些在主线里还没有同芯片的板子在用：${list}。`,
    noDtb: (br: string, v: string) => `表里没有 ${br}：SBC Mainline 读取的 ${br} 内核包（Armbian ${v}）里没有这块板的设备树。`,
  },
};

type SbcSlug = keyof typeof sbc.boards;
type SbcBoard = {
  id: string;
  soc: string;
  page: string;
  features: string[];
  names: Record<string, {en: string; zh: string}>;
  branches: Record<string, {kernel: string; armbianVersion: string; dtb: string | null; features: Record<string, string>; problems: Record<string, Problem[]>}>;
  coverage: {state: string; missing?: {feature: string; branches: string[]}[]} | null;
  firstTag: string | null;
  /** Set when mainline has no device tree for the board, only Armbian. */
  armbianOnly: {state: string; branch: string | null; on: string[]; lack: string[]; ready: Record<string, string>} | null;
};
const sbcBoards = sbc.boards as unknown as Record<string, SbcBoard>;

/** A page of SBC Mainline in the reader's language: Chinese is below /zh/. */
function sbcUrl(lang: Lang, url: string): string {
  return lang === 'zh' ? url.replace(/^(https:\/\/[^/]+)\//, '$1/zh/') : url;
}

/** Device tree status of a board in Armbian's kernels, from SBC Mainline. */
export function DeviceTreeStatus({slug}: {slug: SbcSlug}): ReactNode {
  const lang = useLang();
  const t = DT[lang];
  const b = sbcBoards[slug];
  const all = ['vendor', 'current', 'edge'].filter((x) => b.branches[x]);
  // A kernel package without the board's device tree has nothing to show.
  const order = all.filter((x) => Object.keys(b.branches[x].features).length > 0);
  const noDtb = all.filter((x) => !order.includes(x));
  const only = b.armbianOnly;
  const sep = lang === 'zh' ? '、' : ', ';
  const name = (f: string) => b.names[f]?.[lang] ?? f;
  const notes: {id: string; title: string; items: string[]}[] = [];
  const cell = (br: string, f: string) => {
    const level = b.branches[br].features[f];
    const probs = b.branches[br].problems?.[f] ?? [];
    const vendor = br === 'vendor';
    if (!level) return {label: '', cls: undefined as string | undefined, id: null as string | null};
    let label = LEVEL[lang][level] ?? level;
    let cls = styles[`lv_${level}`];
    let id: string | null = null;
    if (probs.length) {
      id = `dt-${slug}-${br}-${f}`;
      notes.push({id, title: `${br} · ${name(f)}`, items: probs.map((p) => problemText(p, vendor, lang))});
      if (vendor && probs.every((p) => p.kind === 'missing' || p.kind === 'nomatch')) {
        label = LEVEL[lang].nc;
        cls = styles.lv_nc;
      }
    }
    return {label, cls, id};
  };
  const rows = b.features.map((f) => ({f, cells: order.map((br) => cell(br, f))}));
  const tag = (sbc as {mainlineTag?: string}).mainlineTag ?? 'mainline';
  let summary: string | null = null;
  if (b.coverage) {
    if (b.coverage.state === 'missing' && b.coverage.missing?.length) {
      summary = t.notYet(
        tag,
        b.coverage.missing.map((m) => `${name(m.feature)} (${t.onlyIn(m.branches.join(', '))})`).join(lang === 'zh' ? '，' : ', '),
      );
    } else if (b.coverage.state !== 'missing') {
      summary = t.covered(tag);
    }
  }
  const own = only?.branch ? b.branches[only.branch] : undefined;
  return (
    <>
      {only && (
        <p>
          <strong>{t.noTree(tag)}</strong>
          {own?.dtb && only.branch && (
            <>
              {lang === 'zh' ? '' : ' '}
              {t.carries(only.branch, own.kernel)}
              <code>{own.dtb}</code>
              {lang === 'zh' ? '。' : '. '}
            </>
          )}
          {only.state === 'ready' && t.ready(only.on.length)}
          {only.state === 'partly' && t.partly(only.on.length, only.lack.map(name).join(sep))}
        </p>
      )}
      <table>
        <thead>
          <tr>
            <th>{t.feature}</th>
            {order.map((br) => (
              <th key={br}>{br}</th>
            ))}
            {only && <th>{t.ml}</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.f}>
              <td>{name(r.f)}</td>
              {r.cells.map((c, i) => (
                <td key={order[i]} className={c.cls}>
                  {c.id ? <a href={`#${c.id}`}>{c.label}</a> : c.label}
                </td>
              ))}
              {only && <td>{only.ready[r.f] ?? ''}</td>}
            </tr>
          ))}
          <tr>
            <td>{t.kernel}</td>
            {order.map((br) => (
              <td key={br}>
                <code>{b.branches[br].kernel}</code>
              </td>
            ))}
            {only && <td />}
          </tr>
        </tbody>
      </table>
      <dl className={styles.legend}>
        {Object.entries(sbc.levels as Record<string, string>).map(([k, v]) => (
          <div key={k}>
            <dt>{LEVEL[lang][k] ?? k}</dt>
            <dd>{lang === 'zh' ? LEVEL_MEANING_ZH[k] ?? v : v}</dd>
          </div>
        ))}
        {order.includes('vendor') && (
          <div>
            <dt>{LEVEL[lang].nc}</dt>
            <dd>{NC_MEANING[lang]}</dd>
          </div>
        )}
        {only && (
          <div>
            <dt>{t.ml}</dt>
            <dd>{t.mlLegend}</dd>
          </div>
        )}
      </dl>
      {noDtb.map((br) => (
        <p key={br}>{t.noDtb(br, b.branches[br].armbianVersion)}</p>
      ))}
      {summary && (
        <p>
          <strong>{t.coverage}:</strong> {summary}
        </p>
      )}
      {notes.length > 0 ? (
        <>
          <h3>{t.why}</h3>
          {t.whyText.map((x) => (
            <p key={x}>{x}</p>
          ))}
        </>
      ) : (
        <p>{t.whyText.at(-1)}</p>
      )}
      {notes.length > 0 && (
        <ul className={styles.reasons}>
          {notes.map((n) => (
            <li key={n.id} id={n.id}>
              <strong>{n.title}:</strong> {n.items.join(lang === 'zh' ? '；' : '; ')}
            </li>
          ))}
        </ul>
      )}
      <p className={styles.note}>
        {t.from} <a href={sbcUrl(lang, b.page)}>{t.page}</a>
        {t.on}
        {day(sbc.generatedAt)}.
      </p>
    </>
  );
}

// SBC Mainline's compare page, built from the board IDs in sbc-mainline.json
// so a rename follows automatically. English at /compare/, Chinese at
// /zh/compare/.
const SOC_BOARD: Record<string, string> = {rk3566: 'TaishanPi 1M', rk3576: 'TaishanPi 3M', rk3588: 'TaishanPi 4M'};

function compareUrl(lang: Lang, ids: string[]): string {
  const base = (sbc as {compareUrl?: string}).compareUrl ?? 'https://sbc-mainline.gahingwoo.com/compare/';
  return `${sbcUrl(lang, base)}?b=${ids.join(',')}`;
}

/** Link to SBC Mainline comparing every TaishanPi it lists (boards page). */
export function CompareBoards(): ReactNode {
  const lang = useLang();
  const list = Object.values(sbcBoards).filter((b) => SOC_BOARD[b.soc]);
  list.sort((a, b) => SOC_BOARD[a.soc].localeCompare(SOC_BOARD[b.soc]));
  if (list.length < 2) return null;
  const names = list.map((b) => SOC_BOARD[b.soc]);
  const joined = lang === 'zh' ? names.join('、') : names.length === 2 ? names.join(' and ') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
  const only = list.filter((b) => b.armbianOnly);
  return (
    <Admonition type="tip" title={lang === 'zh' ? '逐项对比' : 'Feature comparison'}>
      <p>
        <a href={compareUrl(lang, list.map((b) => b.id))}>
          {lang === 'zh'
            ? `在 SBC Mainline 上逐项对比 ${joined}（主线和 Armbian 支持情况）`
            : `Compare the ${joined} feature by feature (mainline and Armbian support) on SBC Mainline`}
        </a>
      </p>
      {only.map((b) => (
        <p key={b.id}>
          {lang === 'zh'
            ? `主线里没有 ${SOC_BOARD[b.soc]} 的设备树，对比页上它的数据来自 Armbian 的内核。`
            : `Mainline has no device tree for the ${SOC_BOARD[b.soc]}; its data there comes from Armbian's kernels.`}
        </p>
      ))}
    </Admonition>
  );
}

/** Since which release mainline Linux has the device tree of a SoC's TaishanPi (boards page). */
export function MainlineTree({soc}: {soc: string}): ReactNode {
  const zh = useLang() === 'zh';
  const b = Object.values(sbcBoards).find((x) => x.soc === soc);
  if (!b) return null;
  const text = b.armbianOnly ? (zh ? '没有，Armbian 自带' : 'no, Armbian has its own') : zh ? `有，从 ${b.firstTag} 起` : `yes, since ${b.firstTag}`;
  return <a href={sbcUrl(zh ? 'zh' : 'en', b.page)}>{text}</a>;
}

/** Link to SBC Mainline's compare page with this board preselected. */
export function CompareWithOthers({slug}: {slug: Slug}): ReactNode {
  const lang = useLang();
  const b = sbcBoards[slug];
  if (!b) return null;
  return (
    <p>
      <a href={compareUrl(lang, [b.id])}>
        {lang === 'zh' ? '在 SBC Mainline 上与其他开发板对比' : 'Compare with other boards on SBC Mainline'}
      </a>
    </p>
  );
}

// Inline Markdown from upstream tables: links and code only.
function Md({text}: {text: string}): ReactNode {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|`([^`]+)`|\*\*([^*]+)\*\*|\*([^*\s][^*]*)\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[3] !== undefined) out.push(<code key={m.index}>{m[3]}</code>);
    else if (m[4] !== undefined) out.push(<strong key={m.index}>{m[4]}</strong>);
    else if (m[5] !== undefined) out.push(<em key={m.index}>{m[5]}</em>);
    else out.push(<a key={m.index} href={m[2]}>{m[1]}</a>);
    last = re.lastIndex;
  }
  out.push(text.slice(last));
  return <>{out}</>;
}

type L2 = {en: string; zh: string};

/** Windows on Arm hardware status of a board (woa-rockchip's status page). The NPU row of the 4M links the page's own part about it. */
export function WindowsStatus({board = '3m'}: {board?: '3m' | '4m'}): ReactNode {
  const lang = useLang();
  const name = board === '4m' ? 'TaishanPi 4M' : 'TaishanPi 3M';
  const h = lang === 'zh' ? ['功能', name, '备注'] : ['Feature', name, 'Note'];
  return (
    <>
      <table>
        <thead>
          <tr>
            {h.map((x) => (
              <th key={x}>{x}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {(woa.boards[board] as {feature: L2; status: L2; note: L2}[]).map((r) => (
            <tr key={r.feature.en}>
              <td>
                <Md text={r.feature[lang]} />
              </td>
              <td>{r.status[lang]}</td>
              <td>
                <Md text={r.note[lang]} />
                {board === '4m' && r.feature.en === 'NPU' && !r.note.en ? <a href="#npu">{lang === 'zh' ? '能做什么' : 'What it can do'}</a> : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <GeneratedNote sources={[woa.url[lang]]} date={woa.generatedAt} />
    </>
  );
}

/** charsiu's published speed comparison, as in its README. */
export function CharsiuSpeed({against}: {against: 'llamaCpp' | 'vendor'}): ReactNode {
  const lang = useLang();
  const blocks = charsiuSpeed[against] as {text?: string; table?: string[][]}[];
  return (
    <>
      {lang === 'zh' && <p>以下为 charsiu README 的英文原文：</p>}
      {blocks.map((b, i) =>
        b.table ? (
          <table key={i}>
            <thead>
              <tr>
                {b.table[0].map((c, k) => (
                  <th key={k}>
                    <Md text={c} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.table.slice(1).map((r) => (
                <tr key={r[0]}>
                  {r.map((c, k) => (
                    <td key={k}>
                      <Md text={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p key={i}>
            <Md text={b.text ?? ''} />
          </p>
        ),
      )}
      <GeneratedNote sources={[charsiuSpeed.url]} date={charsiuSpeed.generatedAt} />
    </>
  );
}

type Part = {code: string; url: string; model: string};

type ABoard = {slug: string; soc: string | null; kernelTargets: string[]; support: string; maintainer: string | null; downloadPage: string};

function armbianFor(soc: string): ABoard | undefined {
  return Object.values(armbian.boards as Record<string, ABoard>).find((b) => b.soc === soc);
}

/** Armbian board ID for a SoC's TaishanPi, or "none". */
export function ArmbianBoardId({soc}: {soc: string}): ReactNode {
  const lang = useLang();
  const b = armbianFor(soc);
  return b ? <code>{b.slug}</code> : <>{lang === 'zh' ? '无' : 'none'}</>;
}

/** Armbian kernel branches for a SoC's TaishanPi, or "none". */
export function ArmbianKernelsFor({soc}: {soc: string}): ReactNode {
  const lang = useLang();
  const b = armbianFor(soc);
  return <>{b ? b.kernelTargets.join(', ') : lang === 'zh' ? '无' : 'none'}</>;
}

/**
 * Whether armbian/build has a board config for a SoC's TaishanPi, with the
 * generated line and Armbian's download page.
 */
export function ArmbianAvailability({soc, name}: {soc: string; name: string}): ReactNode {
  const lang = useLang();
  const b = armbianFor(soc);
  const list = 'https://github.com/armbian/build/tree/main/config/boards';
  const page = b?.downloadPage;
  let text: ReactNode;
  if (b && lang === 'zh') {
    text = (
      <>
        Armbian 有 {name} 的板卡配置 <code>{b.slug}</code>（{b.kernelTargets.join('、')}），下载见{' '}
        <a href={page}>{page}</a>。
      </>
    );
  } else if (b) {
    text = (
      <>
        Armbian has a board config for the {name}, <code>{b.slug}</code> ({b.kernelTargets.join(', ')}); downloads at{' '}
        <a href={page}>{page}</a>.
      </>
    );
  } else if (lang === 'zh') {
    text = (
      <>
        Armbian 的<a href={list}>板卡配置</a>里没有 {name}。
      </>
    );
  } else {
    text = (
      <>
        Armbian's <a href={list}>board configs</a> have none for the {name}.
      </>
    );
  }
  return (
    <>
      <p>{text}</p>
      <GeneratedNote sources={[list]} date={armbian.generatedAt} />
    </>
  );
}

const CODENAMES: Record<string, string> = {
  bookworm: 'Debian 12', trixie: 'Debian 13', forky: 'Debian 14',
  jammy: 'Ubuntu 22.04', noble: 'Ubuntu 24.04', plucky: 'Ubuntu 25.04', questing: 'Ubuntu 25.10', resolute: 'Ubuntu 26.04',
};
type AImage = {desktop: string; codename: string; branch: string; kernel: string; size: number; url: string};
type ARow = {desktop: string | null; best: AImage; others: AImage[]};

// The words of Maskrom Studio's Armbian step.
const DESKTOP_NAMES: Record<string, string> = {gnome: 'GNOME', 'kde-plasma': 'KDE Plasma', xfce: 'Xfce', cinnamon: 'Cinnamon', mate: 'MATE', 'i3-wm': 'i3'};
const DESKTOP_WORDS: Record<Lang, Record<string, string>> = {
  en: {
    gnome: 'Modern and simple: one bar at the top and an overview of your windows.',
    'kde-plasma': 'Feels like Windows: a taskbar and a start menu, with many settings to change.',
    xfce: 'Light and fast, with a classic taskbar.',
    cinnamon: 'Classic and familiar: a taskbar and a start menu.',
    none: 'Smaller, for servers: a text console and SSH.',
    other: 'A desktop Armbian builds for this board.',
  },
  zh: {
    gnome: '现代、简洁：顶部一条状态栏，按一下就能总览所有窗口。',
    'kde-plasma': '用起来像 Windows：有任务栏和开始菜单，可调的设置很多。',
    xfce: '轻巧、快，经典的任务栏布局。',
    cinnamon: '经典、熟悉：任务栏加开始菜单。',
    none: '更小，适合做服务器：只有文字终端和 SSH。',
    other: 'Armbian 为这块板构建的桌面。',
  },
};

/** "Which desktop do you like": per desktop the newest image of a board, from armbian/community. */
export function ArmbianImages({slug}: {slug: Slug}): ReactNode {
  const lang = useLang();
  const zh = lang === 'zh';
  const b = (armbianImages.boards as Record<string, {tag: string; url: string; publishedAt: string; prerelease: boolean; images: AImage[]}>)[slug];
  const page = (armbian.boards as Record<string, ABoard>)[slug]?.downloadPage;
  if (!b) return null;
  const words = DESKTOP_WORDS[lang];
  const name = (d: string | null) => {
    if (d === null) return zh ? '不带桌面' : 'Without a desktop';
    const n = DESKTOP_NAMES[d] ?? d;
    return zh ? `${n} 桌面` : `${n} desktop`;
  };
  const kernel = (i: AImage) => {
    const mainline = i.branch === 'edge' || i.branch === 'current';
    if (zh) return `Linux ${i.kernel}（${mainline ? `主线，${i.branch}` : i.branch}）`;
    return `Linux ${i.kernel} (${mainline ? `mainline, ${i.branch}` : i.branch})`;
  };
  const system = (i: AImage) => CODENAMES[i.codename] ?? i.codename;
  const sep = zh ? '，' : ', ';
  return (
    <>
      <table>
        <thead>
          <tr>
            <th>{zh ? '你想要' : 'What you want'}</th>
            <th>{zh ? '下载' : 'Download'}</th>
          </tr>
        </thead>
        <tbody>
          {(desktopRows(b.images) as ARow[]).map(({desktop, best, others}) => (
            <tr key={desktop ?? 'none'}>
              <td>
                <strong>{name(desktop)}</strong>
                <br />
                {words[desktop ?? 'none'] ?? words.other}
              </td>
              <td>
                <a href={best.url}>{zh ? `下载 ${bytes(best.size)}` : `Download ${bytes(best.size)}`}</a>
                <br />
                {system(best)}
                {sep}
                {kernel(best)}
                {others.map((i) => (
                  <div key={i.url}>
                    <small>
                      {zh ? '另一种内核：' : 'Other kernel: '}
                      <a href={i.url}>{kernel(i)}</a>
                      {sep}
                      {system(i)}
                      {sep}
                      {bytes(i.size)}
                    </small>
                  </div>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        {page ? (
          <>
            <a href={page}>{zh ? 'Armbian 网站上这块板的全部镜像' : "All images on Armbian's page for this board"}</a>
            {zh ? '。' : '. '}
          </>
        ) : null}
        {zh ? '版本：' : 'Release: '}
        <a href={b.url}>{b.tag}</a>
        {zh ? `（${day(b.publishedAt)}${b.prerelease ? '，预发布版' : ''}）。` : ` (${day(b.publishedAt)}${b.prerelease ? ', pre-release' : ''}).`}
      </p>
      <GeneratedNote sources={armbianImages.sources} date={armbianImages.generatedAt} />
    </>
  );
}

/**
 * The Armbian maintainers of a board, linked to GitHub, or "none listed"; with
 * `line` a paragraph that also gives the support level. From SBC Mainline, or
 * from Armbian's board file for a board that is not listed there.
 */
export function ArmbianMaintainer({slug, line}: {slug: Slug; line?: boolean}): ReactNode {
  const lang = useLang();
  const t = T[lang];
  const zh = lang === 'zh';
  const listed = (sbc as {people?: Record<string, {maintainers: string[]; support: string | null}>}).people?.[slug];
  const board = (armbian.boards as Record<string, ABoard>)[slug];
  // GitHub logins only, whatever else a source may hold one day.
  const logins = (listed?.maintainers ?? board?.maintainer?.split(/[\s,]+/) ?? []).filter((m) => /^[A-Za-z0-9-]+$/.test(m));
  const support = listed?.support ?? board?.support;
  const names = logins.length ? (
    logins.map((m, i) => (
      <span key={m}>
        {i > 0 ? (zh ? '、' : ', ') : ''}
        <a href={`https://github.com/${m}`}>{m}</a>
      </span>
    ))
  ) : (
    <>{t.none}</>
  );
  if (!line) return <>{names}</>;
  return (
    <p>
      {t.maintainer}
      {zh ? '：' : ': '}
      {names}
      {support ? `${zh ? '。' : '. '}${t.support}${zh ? '：' : ': '}${t.support_levels[support] ?? support}` : ''}
      {zh ? '。' : '.'}
    </p>
  );
}

/** Kernel version of an Armbian branch for a board, from SBC Mainline. */
export function BranchKernel({slug, branch}: {slug: Slug; branch: string}): ReactNode {
  const b = sbcBoards[slug];
  return <>{b?.branches[branch]?.kernel ?? branch}</>;
}

/** The firmware project's "What works" table for the TaishanPi 3M. */
export function FirmwareBoardStatus(): ReactNode {
  const lang = useLang();
  return (
    <>
      <table>
        <thead>
          <tr>
            {edk2Board.header[lang].map((x, i) => (
              <th key={i}>{x}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {edk2Board.rows.map((r) => (
            <tr key={r.en[0]}>
              {r[lang].map((c, i) => (
                <td key={i}>
                  <Md text={c} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <GeneratedNote sources={[edk2Board.url]} date={edk2Board.generatedAt} />
    </>
  );
}

/** The firmware project's board notes for the TaishanPi 3M. */
export function FirmwareBoardNotes(): ReactNode {
  const lang = useLang();
  return (
    <>
      <ul>
        {edk2Board.notes.map((n) => (
          <li key={n.en}>
            <Md text={n[lang]} />
          </li>
        ))}
      </ul>
      <GeneratedNote sources={[edk2Board.url]} date={edk2Board.generatedAt} />
    </>
  );
}

/** Generated line for the Armbian rows of a table. */
export function ArmbianNote(): ReactNode {
  return <GeneratedNote sources={['https://github.com/armbian/build/tree/main/config/boards']} date={armbian.generatedAt} />;
}

/** Model name of an LCSC part, as LCSC lists it. */
export function LcscModel({code}: {code: string}): ReactNode {
  const p = (lcsc.parts as Record<string, Part>)[code];
  return <>{p ? p.model : code}</>;
}

