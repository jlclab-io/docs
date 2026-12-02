# JLCLab docs

Documentation site for the JLCLab TaishanPi development boards
(TaishanPi 1M, 3M and 4M), written for hobbyists outside China. Built with
[Docusaurus](https://docusaurus.io/) 3.

## Working on it

Needs Node.js 20 or later.

```bash
npm ci
npm run generate   # refresh src/data/generated/ (optional; a snapshot is committed)
npm start          # dev server, English only
npm run build      # all locales; fails on broken links or anchors
npm run serve      # serve the build
```

Pages live in `docs/`, one directory per board. Every fact needs a public
source in [SOURCES.md](SOURCES.md); see [AGENTS.md](AGENTS.md) for the
editing rules, which apply to people as well.

## Translations

English is the default locale; Chinese (`zh`) is served under `/zh/`. Each
page in `docs/` has its translation at the same path under
`i18n/zh/docusaurus-plugin-content-docs/current/`. `npm run
write-translations -- --locale zh` adds new UI strings to `i18n/zh/*.json`.
`npm start -- --locale zh` previews the Chinese site.

## Generated content

Release versions and downloads, the TaishanPi 3M firmware settings and the
Armbian board facts are generated, not written by hand: see
[SOURCES.md](SOURCES.md#generated-sections). The deploy workflow refreshes
them on every push and daily.

## System usage pages (GPL-3.0)

`docs/system-usage/` and its Chinese copy under
`i18n/zh/docusaurus-plugin-content-docs/current/system-usage/` are not
written here. `scripts/import-armbian-docs.mjs` (run by `npm run generate`
and by the deploy workflow) converts them from the
[Armbian documentation](https://github.com/armbian/documentation) at its
newest commit, recorded in `src/data/generated/armbian-docs.json`. Do not
edit them by hand: changes belong upstream in armbian/documentation.

These pages are licensed under the GNU General Public License v3.0, the
licence of armbian/documentation, copyright the Armbian contributors. The
licence text is in [LICENSES/GPL-3.0.txt](LICENSES/GPL-3.0.txt). Each page
links its original and states the licence. The GPL applies to these pages
only, not to the rest of the site, whose licence is still open (see below).

## Open items

- The site is published to GitHub Pages on every push to `main` and daily,
  at https://jlclab-io.github.io/docs/ for now.
- TODO: the final domain is not decided (possibly a docs.jlcpcb.com
  subdomain). Change `url` and `baseUrl` in `docusaurus.config.ts` and add
  `static/CNAME` once it is.
- TODO: licence of the text and of the images (the System usage pages
  are GPL-3.0, see above).
- TODO: CODEOWNERS for the JLCLab team.
- `TODO(source needed)` markers in `docs/` list facts that still need a
  public source: `grep -rn "TODO(source needed)" docs`.
