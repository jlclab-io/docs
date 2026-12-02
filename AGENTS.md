# Notes for AI assistants and other contributors

This repository is the source of the JLCLab TaishanPi documentation site
(Docusaurus 3, TypeScript config). Read this before changing content.

## Layout

- `docs/boards.md`: the board comparison page.
- `docs/taishanpi-3m/`, `docs/taishanpi-1m/`, `docs/taishanpi-4m/`: one
  directory per board. Each has the same sections, in this order:
  `index.md` (overview and specifications), `hardware.md`,
  `getting-started.md`, `accessories.md`, `armbian.md`, `uefi.md` (3M
  only), `faq.md`, `where-to-buy.md`. The 4M has no getting-started or FAQ
  page yet.
- `docs/contact.md`: which channel handles what (hardware and orders,
  Armbian, UEFI, this site).
- `sidebars.ts`: the sidebar; add new pages there.
- `scripts/generate-data.mjs` and `src/data/generated/`: release versions
  and downloads, the 3M firmware features and setup options, and Armbian
  board facts, fetched from public sources by CI on every deploy and daily.
  Render them with the components in `src/components/Generated/`; never
  copy those values into a page by hand.
- `src/components/BoardHome/`: the hero and quick-link tiles of each board
  overview.
- `src/pages/index.tsx`: the landing page.
- `static/img/`: images, WebP only. `static/llms.txt`: a site map for
  language models.
- `i18n/zh/`: the Chinese site. Every page in `docs/` has a translation at
  the same path under `i18n/zh/docusaurus-plugin-content-docs/current/`;
  change both together. UI strings are in `i18n/zh/*.json`.
- `SOURCES.md`: the public source behind every fact and image, by page.

## Rules

1. **No invented facts.** Every specification, interface, pin, price and
   purchase link must come from a public source and be listed in
   `SOURCES.md` under the page that uses it. If there is none, write
   `TODO(source needed)` in the page instead of guessing.
2. **Public sources only:** the LCKFB wiki (wiki.lckfb.com), LCSC product
   pages and briefs, Armbian's build repository and pull requests, and the
   public READMEs, docs and release notes of the community projects linked
   from the 3M pages. Nothing private, nothing sent by the vendor off the
   record. A schematic is linked only where the vendor published it.
3. **Conflicting sources:** do not pick one silently. Say on the page that
   the sources disagree, or leave a TODO.
4. **Scope:** Armbian, plus the UEFI firmware on the TaishanPi 3M. No
   vendor SDK, Buildroot, Yocto or Android build guides. Windows gets one
   short section on the 3M UEFI page only.
5. **Status words:** "yes" only with a public test result. Anything else is
   "not tested". Keep a project's own caveats ("CI only", "not tested on a
   board") when describing it.
6. **Style:** plain engineer English, sentence-case headings, no marketing
   words, no em or en dashes, no first person. Write "JLCLab TaishanPi 3M"
   in full at the first mention on a page, "TaishanPi 3M" after that.
   LCKFB is the former brand name. Chinese pages: natural Simplified
   Chinese, board and product names in English, `TODO(source needed)` kept
   as is.
7. **Images:** real photos, interface diagrams or pinouts without Chinese
   captions. No posters, no Chinese screenshots. Convert to WebP. Record
   the source URL in `SOURCES.md`. Keep `static/img` under 200 MB.
8. **Prices** change; link the product page instead of quoting one.

## Checks before a pull request

```bash
npm run build                          # must pass: broken links and anchors fail the build
grep -rn -P "\x{2013}|\x{2014}" docs   # must print nothing
```
