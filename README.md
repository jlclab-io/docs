# JLCLab docs

Documentation site for the JLCLab TaishanPi development boards
(TaishanPi 1M, 3M and 4M), written for hobbyists outside China. Built with
[Docusaurus](https://docusaurus.io/) 3.

This site is maintained by the [jlclab-io](https://github.com/jlclab-io)
organization on GitHub.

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

## How this site stays current

Anything that has an external source is generated or linked, never copied
by hand. `scripts/generate-data.mjs` (and `scripts/import-armbian-docs.mjs`,
which it calls) fetches the sources below and writes
`src/data/generated/*.json`; components in `src/components/Generated/`
render them with a "Generated from ... on <date>" line. The deploy workflow
runs it on every push to `main`, daily at 03:17 UTC and on manual runs,
then rebuilds and publishes the site.

| What | Source | Shown on |
|---|---|---|
| Latest releases and their files | GitHub releases of edk2-rk3576, maskrom-studio, woa-rockchip, charsiu, charsiu-desktop | 3M overview, UEFI and NPU pages |
| Firmware features and setup options | `FEATURES.json` of the latest edk2-rk3576 release | 3M UEFI page |
| Firmware "What works" table and board notes | edk2-rk3576 `docs/boards/tspi3m.md` (and `.zh-CN.md`) | 3M UEFI page |
| Windows status, TaishanPi 3M and 4M columns | the status page woa-rockchip's README links (`docs/status.md` and `.zh-CN.md`) | 3M and 4M Windows pages |
| charsiu speed figures | charsiu README, "Against the vendor" | 3M NPU page |
| Armbian board facts, board IDs, kernels | every JLCLab/LCKFB board config in armbian/build `config/boards` | Armbian pages, boards page, overviews |
| Maintainers and support level of the boards in Armbian | SBC Mainline `boards.json`; for a board not listed there, the board config in armbian/build | Armbian pages, contact |
| Device tree status, kernel versions, compare links | SBC Mainline `boards.json`: `boards`, or `armbian_only` for a board without a device tree in mainline (the 4M); looked up by Armbian board ID, so a board that enters mainline needs no change here | Armbian pages, boards page, NPU and Getting started pages |
| LCSC model names | the LCSC product page of every part linked from `docs/` (prices and stock are not shown; the part number links the product page) | Where to buy, accessories, overviews |
| System usage pages | armbian/documentation (GPL-3.0) | System usage section |

When a source cannot be fetched, or its format changed so that the parser
no longer finds what it expects, the script prints a `::warning::` in the
workflow log and keeps the committed snapshot, so the site still builds.
Check the warnings in the deploy runs to see drift.

Hand-written content is limited to stable facts: specifications from the
LCKFB wiki and product briefs, pinouts, how-tos and explanations, and
minimum versions ("0.6.0 and later"). Facts that change and have no
machine-readable source are a link to their source page plus at most one
stable sentence. Sources for everything are in [SOURCES.md](SOURCES.md).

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
- Facts that still need a public source are left out of the pages and listed
  in [MISSING.md](MISSING.md).
