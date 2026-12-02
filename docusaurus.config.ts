import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// TODO: the domain is not decided yet (possibly a docs.jlcpcb.com
// subdomain). Replace url and baseUrl once it is. See README.md.
const config: Config = {
  title: 'JLCLab Docs',
  tagline: 'Documentation for the JLCLab TaishanPi development boards',
  favicon: 'img/favicon.png',

  url: 'https://jlclab-io.github.io',
  baseUrl: '/docs/',

  organizationName: 'jlclab-io',
  projectName: 'docs',

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh'],
    localeConfigs: {
      en: {label: 'English', htmlLang: 'en'},
      zh: {label: '简体中文', htmlLang: 'zh-CN'},
    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: '/',
          editUrl: 'https://github.com/jlclab-io/docs/edit/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5,
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ['en', 'zh'],
        docsRouteBasePath: '/',
        indexBlog: false,
        highlightSearchTermsOnTargetPage: true,
      },
    ],
  ],

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Docs',
      logo: {
        alt: 'JLCLab',
        src: 'img/jlclab-logo.webp',
        height: 32,
      },
      items: [
        {
          type: 'dropdown',
          label: 'Boards',
          position: 'left',
          items: [
            {type: 'doc', docId: 'boards', label: 'All boards'},
            {type: 'doc', docId: 'taishanpi-3m/index', label: 'TaishanPi 3M (RK3576)'},
            {type: 'doc', docId: 'taishanpi-1m/index', label: 'TaishanPi 1M (RK3566)'},
            {type: 'doc', docId: 'taishanpi-4m/index', label: 'TaishanPi 4M (RK3588)'},
          ],
        },
        {to: '/contact', position: 'left', label: 'Help'},
        {type: 'localeDropdown', position: 'right'},
        {href: 'https://github.com/jlclab-io/docs', label: 'GitHub', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Boards',
          items: [
            {label: 'TaishanPi 3M', to: '/taishanpi-3m/'},
            {label: 'TaishanPi 1M', to: '/taishanpi-1m/'},
            {label: 'TaishanPi 4M', to: '/taishanpi-4m/'},
          ],
        },
        {
          title: 'Elsewhere',
          items: [
            {label: 'LCKFB wiki (Chinese and English)', href: 'https://wiki.lckfb.com/'},
            {label: 'Armbian', href: 'https://www.armbian.com/'},
            {label: 'LCSC', href: 'https://www.lcsc.com/'},
          ],
        },
        {
          title: 'This site',
          items: [
            {label: 'Help and contact', to: '/contact'},
            {label: 'Source on GitHub', href: 'https://github.com/jlclab-io/docs'},
            {label: 'Report a problem', href: 'https://github.com/jlclab-io/docs/issues/new/choose'},
          ],
        },
      ],
      copyright:
        'This site is maintained by the <a href="https://github.com/jlclab-io">jlclab-io</a> organization on GitHub.',
      // TODO: licence line, once JLCLab has decided it.
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'ini'],
    },

    // Algolia DocSearch, as an alternative to the local search theme above.
    // To switch: apply at https://docsearch.algolia.com/ once the site has
    // its final domain, remove '@easyops-cn/docusaurus-search-local' from
    // `themes`, and fill in the three values Algolia sends:
    //   appId:     the application ID
    //   apiKey:    the search-only API key (safe to commit)
    //   indexName: the index name
    //
    // algolia: {
    //   appId: 'YOUR_APP_ID',
    //   apiKey: 'YOUR_SEARCH_ONLY_API_KEY',
    //   indexName: 'YOUR_INDEX_NAME',
    //   contextualSearch: true,
    // },
  } satisfies Preset.ThemeConfig,
};

export default config;
