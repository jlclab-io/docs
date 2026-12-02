# JLCLab docs

Documentation site for the JLCLab TaishanPi development boards
(TaishanPi 1M, 3M and 4M), written for hobbyists outside China. Built with
[Docusaurus](https://docusaurus.io/) 3.

## Working on it

Needs Node.js 20 or later.

```bash
npm ci
npm start          # dev server, English only
npm run build      # all locales; fails on broken links or anchors
npm run serve      # serve the build
```

Pages live in `docs/`, one directory per board. Every fact needs a public
source in [SOURCES.md](SOURCES.md); see [AGENTS.md](AGENTS.md) for the
editing rules, which apply to people as well.

## Translations

English is the default locale. A Chinese (`zh`) skeleton is in `i18n/zh/`.
To translate a page, copy it from `docs/` to
`i18n/zh/docusaurus-plugin-content-docs/current/` at the same path and
translate the copy. Untranslated pages fall back to English.
`npm run write-translations -- --locale zh` refreshes the UI string files.
`npm start -- --locale zh` previews the Chinese site.

## Open items

- The site is published to GitHub Pages on every push to `main`, at
  https://jlclab-io.github.io/docs/ for now.
- TODO: the final domain is not decided (possibly a docs.jlcpcb.com
  subdomain). Change `url` and `baseUrl` in `docusaurus.config.ts` and add
  `static/CNAME` once it is.
- TODO: licence of the text and of the images.
- TODO: CODEOWNERS for the JLCLab team.
- `TODO(source needed)` markers in `docs/` list facts that still need a
  public source: `grep -rn "TODO(source needed)" docs`.
