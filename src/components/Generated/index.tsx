// Components that render the JSON written by scripts/generate-data.mjs.
// Nothing here is hand-maintained: versions, links, settings and board
// facts come from the generated files, refreshed by CI on every deploy and
// once a day.
import type {ReactNode} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import releases from '@site/src/data/generated/releases.json';
import edk2 from '@site/src/data/generated/edk2-features.json';
import armbian from '@site/src/data/generated/armbian-boards.json';
import sbc from '@site/src/data/generated/sbc-mainline.json';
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
    [t.support, t.support_levels[b.support] ?? b.support],
    [t.kernels, b.kernelTargets.join(', ')],
    [t.uboot, b.uboot ? `mainline ${b.uboot}` : ''],
    [t.dtb, <code key="dtb">{b.dtb}</code>],
    [
      t.maintainer,
      b.maintainer ? (
        <a key="m" href={`https://github.com/${b.maintainer}`}>
          {b.maintainer}
        </a>
      ) : (
        t.none
      ),
    ],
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
  en: {described: 'described', partial: 'partial', disabled: 'disabled', absent: 'absent'} as Record<string, string>,
  zh: {described: '已描述', partial: '部分', disabled: '未启用', absent: '不存在'} as Record<string, string>,
};

const LEVEL_MEANING_ZH: Record<string, string> = {
  described: '该功能需要的所有节点都已启用，并由内核自带驱动接管',
  partial: '功能本身的节点已启用，但它依赖的某个节点未启用或没有驱动',
  disabled: 'SoC 有这个节点，但这块板没有启用',
  absent: '这个内核版本里没有这个节点',
};

const PROBLEM = {
  en: {nodriver: 'no driver', missing: 'missing node', nomatch: 'no matching driver'} as Record<string, string>,
  zh: {nodriver: '无驱动', missing: '缺少节点', nomatch: '没有匹配的驱动'} as Record<string, string>,
};

const DT = {
  en: {
    feature: 'Feature',
    kernel: 'Kernel',
    legend: 'Levels',
    notes: 'Notes',
    page: 'SBC Mainline',
    from: 'Generated from',
    on: ' on ',
  },
  zh: {
    feature: '功能',
    kernel: '内核',
    legend: '状态说明',
    notes: '注',
    page: 'SBC Mainline',
    from: '自动生成自',
    on: '，生成于 ',
  },
};

type SbcSlug = keyof typeof sbc.boards;

/** Device tree status of a board in Armbian's kernels, from SBC Mainline. */
export function DeviceTreeStatus({slug}: {slug: SbcSlug}): ReactNode {
  const lang = useLang();
  const t = DT[lang];
  const b = sbc.boards[slug] as {
    page: string;
    features: string[];
    names: Record<string, {en: string; zh: string}>;
    branches: Record<string, {kernel: string; features: Record<string, string>; problems: Record<string, {kind: string; node?: string; compatible?: string; path?: string}[]>}>;
  };
  const order = ['vendor', 'current', 'edge'].filter((x) => b.branches[x]);
  const notes: string[] = [];
  const noteFor = (branch: string, f: string): number | null => {
    const list = b.branches[branch].problems?.[f];
    if (!list || list.length === 0) return null;
    const text =
      `${branch}, ${b.names[f]?.[lang] ?? f}: ` +
      list
        .map((p) => `${PROBLEM[lang][p.kind] ?? p.kind} ${p.node ?? ''}${p.compatible ? ` (${p.compatible})` : ''}`.trim())
        .join('; ');
    notes.push(text);
    return notes.length;
  };
  const rows = b.features.map((f) => ({
    f,
    cells: order.map((br) => {
      const level = b.branches[br].features[f];
      const n = level ? noteFor(br, f) : null;
      return {level, n};
    }),
  }));
  return (
    <>
      <table>
        <thead>
          <tr>
            <th>{t.feature}</th>
            {order.map((br) => (
              <th key={br}>{br}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.f}>
              <td>{b.names[r.f]?.[lang] ?? r.f}</td>
              {r.cells.map((c, i) => (
                <td key={order[i]} className={c.level ? styles[`lv_${c.level}`] : undefined}>
                  {c.level ? LEVEL[lang][c.level] ?? c.level : ''}
                  {c.n ? <sup>{c.n}</sup> : null}
                </td>
              ))}
            </tr>
          ))}
          <tr>
            <td>{t.kernel}</td>
            {order.map((br) => (
              <td key={br}>
                <code>{b.branches[br].kernel}</code>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
      {notes.length > 0 && (
        <ol className={styles.notes}>
          {notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ol>
      )}
      <dl className={styles.legend}>
        {Object.entries(sbc.levels as Record<string, string>).map(([k, v]) => (
          <div key={k}>
            <dt>{LEVEL[lang][k] ?? k}</dt>
            <dd>{lang === 'zh' ? LEVEL_MEANING_ZH[k] ?? v : v}</dd>
          </div>
        ))}
      </dl>
      <p className={styles.note}>
        {t.from} <a href={b.page}>{t.page}</a>
        {t.on}
        {day(sbc.generatedAt)}.
      </p>
    </>
  );
}
