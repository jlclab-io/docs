# Notes for AI assistants and other contributors

This repository is the source of the JLCLab TaishanPi documentation site
(Docusaurus 3, TypeScript config). Read this before changing content.

This site is maintained by the [jlclab-io](https://github.com/jlclab-io)
organization on GitHub.

## Layout

- `docs/boards.md`: the board comparison page.
- `docs/glossary.md`: words a beginner may not know, one or two sentences
  each. Link it from the quick starts.
- `docs/troubleshooting.md`: known faults of all boards as tables of sign,
  cause and what to do. Only faults with a known answer.
- `docs/taishanpi-3m/`, `docs/taishanpi-1m/`, `docs/taishanpi-4m/`: one
  directory per board, grouped by what the reader wants to do (the
  structure follows docs.radxa.com; no text is copied from it):

  | Directory | Sidebar label (zh) | Contents |
  |---|---|---|
  | `index.md` | (board name) | introduction and specifications |
  | `getting-started/` | Getting started (快速上手) | quick start, power supply, installing a system, MaskROM, `interfaces/` one page per interface |
  | `armbian/` | Armbian | the board's Armbian page; links the shared System usage section |
  | `app-development/` | Application development (应用开发) | NPU, GPIO, camera, media, other application guides |
  | `hardware/` | Hardware information (硬件信息) | front and rear views, pinout, schematic, BOM |
  | `low-level-dev/` | Low-level development (底层开发) | vendor SDK build, U-Boot, kernel, flashing tools |
  | `other-systems/` | Other systems (其他系统) | UEFI and Windows, the vendor Debian, Ubuntu, Android and Buildroot images |
  | `accessories.md`, `downloads.md`, `faq.md`, `where-to-buy.md` | Accessories, Downloads, FAQ, Where to buy | |

  Sidebar order inside a board: introduction, Getting started, Hardware
  information, Armbian, Application development, Low-level development,
  Other systems, Accessories, Downloads, FAQ, Where to buy. A group with
  no content is left out. Every how-to page starts with exactly this line
  (zh: `**适用于：**` and `**来源：**`):

  `**Applies to:** <systems> · **Source:** [LCKFB wiki: <page title>](<url>)`

  `<systems>` names the systems the page was written for (for example
  "vendor Debian 12 image") and, for the other system, only what is known
  (a link to its test results). Hardware-only pages (pinout, debug serial) say "any system".
  Pages not from the wiki omit the Source part. Sidebar categories carry a
  `key` with the board prefix (for example `3m-getting-started`) so the
  translation keys stay unique. The board overview links Install a
  system, the 40-pin pinout and the debug serial port near the top.
- `src/components/BoardCallouts/`: `BoardView`, the numbered board photos
  of the Hardware pages (marker positions in `src/data/callouts.ts`), and
  `InterfaceLocator`, the "where it is" figure at the top of each
  interface page: `<InterfaceLocator board="3m" side="front" n={14}
  label="HDMI" />` (`board` is `1m`, `3m` or `4m`, `side` is `front` or
  `rear`, `n` is one marker number or an array, `label` is optional). It
  shows the Hardware page photo with only those markers and links to
  `hardware/#front-N`. Import it with `import {InterfaceLocator} from
  '@site/src/components/BoardCallouts';`; its zh strings are the
  `interfaceLocator.*` keys in `i18n/zh/code.json`.

## Rules

1. **No invented facts.** Every specification, interface, pin and
   purchase link must come from a public source and be listed in
   `SOURCES.md` under the page that uses it. If there is none,
   leave it out of the page and add a line to `MISSING.md`. Do not guess, and
   do not write a marker or "unknown" on the page.
2. **Public sources only:** the LCKFB wiki (wiki.lckfb.com), LCSC product
   pages and briefs, Armbian's build repository and pull requests, and the
   public READMEs, docs and release notes of the community projects linked
   from the 3M pages. Nothing private, nothing sent by the vendor off the
   record. A schematic is linked only where the vendor published it.
3. **Conflicting or unclear sources:** leave the fact out. Do not show
   the conflict on the page and do not pick one side; record what was
   dropped and why in `SOURCES.md`. One exception: where a community
   project's public documentation records a hardware test that
   contradicts the wiki (the 3M BootROM not booting microSD), the page
   states the tested result and `SOURCES.md` cites that test.
4. **Scope:** Armbian, the UEFI firmware of the three boards, and
   the content of the LCKFB wiki for each board, including the vendor SDK,
   Buildroot, Debian, Ubuntu and Android guides, placed by topic in the
   groups above. Windows has its own page on the TaishanPi 3M
   and 4M (`other-systems/windows.md`), is part of the UEFI page on the 1M,
   and has a part in `docs/troubleshooting.md`. Say what works and what does
   not; do not call the support of a chip "work in progress" or
   "experimental" as a whole.
5. **Status words:** "yes" only with a public test result. Where a public test
   does not mention something, its table says "no result". Do not write that
   something is untested: describe what is offered, never claim that it was
   tested, and link the project's test record ("What has run on which
   board").
6. **Style:** plain engineer English, sentence-case headings, no marketing
   words, no em or en dashes, no first person. Write "JLCLab TaishanPi 3M"
   in full at the first mention on a page, "TaishanPi 3M" after that.
   LCKFB is the former brand name. Chinese pages: natural Simplified
   Chinese, board and product names in English.
7. **Images:** real photos, interface diagrams or pinouts without Chinese
   captions. The board's own silkscreen (Chinese included) and a
   watermark on a board photo are fine. No posters, no staged product shots, no screenshots of any
   kind (UI or terminal); give terminal output as a text code block when
   the wiki shows it legibly. Never publish an image that shows a key,
   token, password or personal data. Convert to WebP. Record the source
   URL in `SOURCES.md`. Keep `static/img` under 200 MB. In JSX props use
   `require('@site/static/img/...').default`, never a bare `/img/...`
   string (the site has a baseUrl).
8. **English pages are English.** Translate code comments and
   placeholders (`ssid="your-wifi-name"`); a long vendor script with
   Chinese comments is linked, not copied. Code copied from the wiki is
   checked: fix a typo only where the correct form is certain from the
   same page, otherwise leave the snippet out. Dead external links are
   replaced or the steps that need them are removed. Tool versions are
   not written on pages (they change and the wiki and cloud drive often
   disagree); name the tool and link the downloads page. Text and code
   blocks carry no personal data: replace user names, host names, home
   paths, SSIDs, BSSIDs and MAC addresses (including MAC-derived
   interface names such as `enx...`) with placeholders like
   `user@host`, `~/workspace`, `<ssid>`, `XX:XX:XX:XX:XX:XX`.
9. **Generated, not copied.** Anything with an external source (release
   names and files, versions, kernel versions, Armbian IDs and
   maintainers, status tables of other repos, LCSC model names) is rendered from `src/data/generated/`; never type it into a
   page. If a new fact has a machine-readable source, add it to the
   generator. If it changes over time and has no such source ("tested on",
   "currently", "not yet"), link the source page with at most one stable
   sentence. See "How this site stays current" below. Prices and stock
   are never shown; link the LCSC product page.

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
| Latest releases and their files | GitHub releases of edk2-rk3576, maskrom-studio, woa-rockchip, charsiu, charsiu-desktop, quartz64_uefi (1M firmware), edk2-rk3588 (4M firmware), rockchip-tools | 3M overview, UEFI and NPU pages; 1M UEFI and downloads pages; 4M UEFI and Windows pages |
| Firmware features and setup options | `FEATURES.json` of the latest edk2-rk3576 release | 3M UEFI page |
| Firmware "What works" table and board notes | edk2-rk3576 `docs/boards/tspi3m.md` (and `.zh-CN.md`) | 3M UEFI page |
| Windows status, TaishanPi 3M and 4M columns | the status page woa-rockchip's README links (`docs/status.md` and `.zh-CN.md`; found by `scripts/status-table.mjs`) | 3M and 4M Windows pages |
| charsiu speed figures | charsiu README, "RK3576 against the vendor" | 3M NPU page |
| Armbian board facts, board IDs, kernels | every JLCLab/LCKFB board config in armbian/build `config/boards` | Armbian pages, boards page, overviews |
| Maintainers and support level of the boards in Armbian | SBC Mainline `boards.json`; for a board not listed there, the board config in armbian/build | Armbian pages, contact |
| Community images, one row per desktop (rules: `src/lib/armbian-images.mjs`) | GitHub releases of armbian/community | Armbian pages of the three boards |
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

## Checks before a pull request

```bash
npm run build                          # must pass: broken links and anchors fail the build
grep -rn -P "\x{2013}|\x{2014}" docs   # must print nothing
```
