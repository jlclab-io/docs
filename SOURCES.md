# Sources

Every fact on the site traces to a public source listed here, by page.
Facts without a source are left out of the page and listed in `MISSING.md`.
Hand-written facts were retrieved 2026-12-02 unless noted. The Chinese
pages under `i18n/zh/` carry the same facts as the English ones.

## Generated sections

`scripts/generate-data.mjs` fetches these sources and writes
`src/data/generated/*.json`; the components in `src/components/Generated/`
render them on the English and Chinese pages, each with a "Generated from
... on <date>" line. The deploy workflow runs the script before every build
and once a day; a source that cannot be fetched keeps the committed
snapshot.

| Data file | Source | Rendered on |
|---|---|---|
| `releases.json` | https://api.github.com/repos/gahingwoo/edk2-rk3576/releases/latest , https://api.github.com/repos/gahingwoo/maskrom-studio/releases/latest , https://api.github.com/repos/gahingwoo/woa-rockchip/releases/latest , https://api.github.com/repos/gahingwoo/charsiu/releases/latest , https://api.github.com/repos/gahingwoo/charsiu-desktop/releases/latest , https://api.github.com/repos/gahingwoo/quartz64_uefi/releases/latest | 3M overview (hero, community projects), 3M UEFI page (release files, latest versions), 3M NPU page (charsiu and Charsiu Desktop versions), 1M UEFI page (release files), 1M downloads (latest firmware version) |
| `edk2-features.json` | `FEATURES.json` asset of the latest edk2-rk3576 release (board `TaishanPi3M`) | 3M UEFI page: "What the firmware supports", "Setup options" |
| `sbc-mainline.json` | https://sbc-mainline.gahingwoo.com/data/boards.json (entries `rk3566-lckfb-tspi` and `rk3576-lckfb-tspi-3m` of `boards`, `lckfb-taishanpi-4m` of `armbian_only`, plus `levels` and feature names; found by Armbian board ID); board pages https://sbc-mainline.gahingwoo.com/board/rk3566-lckfb-tspi/ , https://sbc-mainline.gahingwoo.com/board/rk3576-lckfb-tspi-3m/ and https://sbc-mainline.gahingwoo.com/armbian/lckfb-taishanpi-4m/ | "Device tree status in Armbian's kernels" on the three Armbian pages: level per feature and branch, problems, kernel version per branch; boards page: "Device tree in mainline Linux" (`first_tag`, or "no" for an `armbian_only` board) |

The compare links (boards page: every TaishanPi, with a note for a board without a device tree in mainline; each Armbian page: this board preselected) use SBC Mainline's compare page https://sbc-mainline.gahingwoo.com/compare/?b=<ids> and https://sbc-mainline.gahingwoo.com/zh/compare/?b=<ids> ; the board IDs come from `sbc-mainline.json`; the compare page takes a board of `armbian_only` as `armbian-<Armbian board ID>`.

For a board of `armbian_only` the device tree section says, from its `mainline` entry: that mainline has no device tree for it (newest tag in `releases`), which Armbian kernel and file have one (`branch`, `dtb`), how many features that kernel enables (`on`), whether mainline boards with the same SoC use them all (`state`, `lack`), and per feature the first mainline release in which a board with this SoC can have it (`ready`). The wording follows the board page and `sbcml/build.py` of https://github.com/gahingwoo/sbc-mainline-status .

The device tree section also renders, from the same file: "not comparable" for a vendor cell whose problems are all of kind missing or nomatch (as SBC Mainline's board pages show it), the per-problem reasons (templates for the kinds missing, nomatch, nodriver and disabled, filled with node, path and compatible), and the coverage summary (`coverage` plus the newest mainline tag from `releases`). The explanatory text follows SBC Mainline's "Why Partial or not comparable" section, https://sbc-mainline.gahingwoo.com/board/rk3576-lckfb-tspi-3m/#vs-why .

Armbian pull requests behind the hand-written Armbian facts (cited here, not on the pages): armbian/build#11324 (3M support and hardware results), #11486 (UEFI boots), #6767, #8428 and #11066 (1M boots; NPU supply in U-Boot), #11627 (names and vendor).
| `armbian-docs.json` and `docs/system-usage/*.md` | https://github.com/armbian/documentation at the newest commit of its default branch (recorded in `armbian-docs.json`; 9c2e27c0b2d85b62aa1f6824c54234fa3df2a85f on 2026-12-02), files listed under "docs/system-usage" below | The System usage section, English and Chinese |
| `edk2-board.json` | https://github.com/gahingwoo/edk2-rk3576/blob/main/docs/boards/tspi3m.md and `tspi3m.zh-CN.md`: table under "What works", list under "Board notes" | 3M UEFI page |
| `woa-status.json` | https://github.com/gahingwoo/woa-rockchip `docs/status.md` and `docs/status.zh-CN.md` (the status page the README links), "TaishanPi 3M" and "TaishanPi 4M" columns with their footnotes; parts the board does not have are dropped, "not tried" is shown as "no result", "work in progress" (4M NPU) as "partly" with a link to what it can do | 3M and 4M Windows pages, "What works under Windows" |
| `charsiu-speed.json` | https://github.com/gahingwoo/charsiu `README.md`, setup paragraph and figures block under "Against the vendor" | 3M NPU page, "Speed" |
| `lcsc.json` | https://www.lcsc.com/product-detail/<part>.html for every part linked from `docs/`: `productModel` of the embedded product data (prices and stock are not shown) | Where to buy (model), accessories (name), board overview tips (model) |
| `armbian-boards.json` | every file in https://github.com/armbian/build/tree/main/config/boards whose name matches lckfb, taishanpi, tspi or jlclab (today lckfb-taishanpi.csc, lckfb-taishanpi-3m.csc and lckfb-taishanpi-4m.csc) | Armbian board tables (name, vendor, kernel branches, U-Boot tag, device tree, year added) on both Armbian pages and both board heroes; board IDs and kernels on the boards page; support level (from the file extension) and maintainer of a board that SBC Mainline does not list; the 4M Armbian page (config present or not, matched by the SoC in BOOT_FDT_FILE) |

One source per Armbian fact: board name, vendor, kernel branches, U-Boot tag and device tree come from the armbian/build board config (`armbian-boards.json`); kernel versions per branch, maintainers and support level come from SBC Mainline (`sbc-mainline.json`). For a board that SBC Mainline does not list, maintainer and support level come from the board config. SBC Mainline's device tree status is static analysis of the shipped device trees, not a hardware test.

Not generated: Armbian's image list (https://github.armbian.com/all-images.json)
changed its field names and contents between two fetches minutes apart, so
the pages link to each board's Armbian download page instead.

Abbreviations used below:

| Key | Source |
|---|---|
| W-SERIES | LCKFB wiki, board series page: https://wiki.lckfb.com/en/tspi-series/ and https://wiki.lckfb.com/zh-hans/tspi-series/ |
| W3-POSTER | LCKFB wiki, 3M overview (Chinese product poster image): https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/ , image https://wiki.lckfb.com/storage/images/zh-hans/tspi-3-rk3576/index/index_20260324_181510.png |
| W3-PIN | LCKFB wiki, 3M 40-pin header V1.0: https://wiki.lckfb.com/en/tspi-3-rk3576/hardware-gpio/taishanpi-3m/v1-0.html , image https://wiki.lckfb.com/storage/images/zh-hans/tspi-3-rk3576/hardware-40pin/taishanpi-3m/v1-0/v1-0_20260326_101728.png |
| W3-BOM | LCKFB wiki, 3M BOM and cost, batch 2026-02-09: https://wiki.lckfb.com/en/tspi-3-rk3576/cost-explanation/bom-20260209.html |
| W3-OSHW | LCKFB wiki, 3M open-source hardware: https://wiki.lckfb.com/en/tspi-3-rk3576/open-source-hardware/ |
| W3-DL | LCKFB wiki, 3M download center: https://wiki.lckfb.com/en/tspi-3-rk3576/download-center.html |
| W3-FLASH | LCKFB wiki, 3M finished image flashing: https://wiki.lckfb.com/en/tspi-3-rk3576/img-download/finished-image.html |
| W3-TF | LCKFB wiki, 3M TF card boot: https://wiki.lckfb.com/en/tspi-3-rk3576/img-download/tf-card-launch.html |
| W3-PSU | LCKFB wiki, 3M 5 V 3 A adapter: https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/development-kit/pa5v3A-tc.html |
| W3-FAN | LCKFB wiki, 3M cooling fan kit: https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/development-kit/cooling-fan-kit.html |
| W1-POSTER | LCKFB wiki, 1M overview (English product poster images): https://wiki.lckfb.com/en/tspi-rk3566/ , images https://wiki.lckfb.com/storage/images/en/tspi-rk3566/index/index_20250618_110243.png to index_20250618_110412.png |
| W1-PIN | LCKFB wiki, 1M IO allocation table: https://wiki.lckfb.com/en/tspi-rk3566/documentation/io-allocation-table.html , images io-allocation-table_20241025_101226.png and io-allocation-table_20241025_101331.png under https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/documentation/io-allocation-table/ |
| W1-FLASH | LCKFB wiki, 1M image flashing guide: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/img-download.html |
| W1-OSHW | LCKFB wiki, 1M open-source hardware: https://wiki.lckfb.com/en/tspi-rk3566/open-source-hardware/ |
| W1-FAQ | LCKFB wiki, 1M FAQ: https://wiki.lckfb.com/en/tspi-rk3566/question/ and https://wiki.lckfb.com/zh-hans/tspi-rk3566/question/ |
| W1-FLASH-ZH | LCKFB wiki, 1M image flashing guide (Chinese original): https://wiki.lckfb.com/zh-hans/tspi-rk3566/img-download/img-download.html |
| W1-UART | LCKFB wiki, 1M debugging tools: https://wiki.lckfb.com/zh-hans/tspi-rk3566/tool-use/debug-tools-use.html |
| W1-DL | LCKFB wiki, 1M download center: https://wiki.lckfb.com/zh-hans/tspi-rk3566/download-center.html |
| W1-QS | LCKFB wiki, 1M quick start: https://wiki.lckfb.com/zh-hans/tspi-rk3566/quick-start/ |
| W1-OSHW-ZH | LCKFB wiki, 1M open-source hardware (Chinese original): https://wiki.lckfb.com/zh-hans/tspi-rk3566/open-source-hardware/ and https://wiki.lckfb.com/zh-hans/tspi-rk3566/open-source-hardware/jlceda-project-file-opening.html |
| W1-4G | LCKFB wiki, 4G HUB 2.0 ET100 HS expansion board: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/4g-hub2-0-et100-hs-expansion-board/ |
| W1-4IN | LCKFB wiki, MIPI 4-inch bar screen adapter board: https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/mipi-4inch-long-screen-adapter-board.html |
| W1-SUPPORT | LCKFB wiki, 1M help and support: https://wiki.lckfb.com/en/tspi-rk3566/contact-support.html |
| W4-POSTER | LCKFB wiki, 4M overview (Chinese product poster image): https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/ , image https://wiki.lckfb.com/storage/images/zh-hans/tspi-4-rk3588/index/index_20261130_095220.png |
| W4-OSHW | LCKFB wiki, 4M open-source hardware (links the OSHWHub project https://oshwhub.com/li-chuang-kai-fa-ban/project_milnigbx): https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/open-source-hardware/ |
| W4-SHOP | LCKFB wiki, 4M purchase links (0+0 variant terms, Wi-Fi kits with antennas): https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/shell/ |
| W4-Q | LCKFB wiki, 4M system usage pages, `https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/<system>/<page>.html` with system android14, buildroot, debian, ubuntu |
| W4-FLASH | LCKFB wiki, 4M image flashing: https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/img-download/finished-image.html , .../distributed-image.html , .../tf-card-launch.html |
| W4-SDK | LCKFB wiki, 4M system development, `https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/system-development-compilation/<section>/<page>.html` |
| W4-RKLLM | LCKFB wiki, 4M RKLLM quick start: https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/ai/rkllm-quick-start.html |
| W-MEM | LCKFB wiki, series LPDDR and eMMC selection: https://wiki.lckfb.com/zh-hans/tspi-series/lpddr-emmc-explain.html , https://wiki.lckfb.com/zh-hans/tspi-series/lpddr-selection.html , https://wiki.lckfb.com/zh-hans/tspi-series/emmc-selection.html |
| W4-DL | LCKFB wiki, 4M download center: https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/download-center.html |
| W4-SHARE | Folder listing of the 4M download center share https://pan.baidu.com/s/1rN2OXfdXVl_FwvmPJ2Dfaw?pwd=LJPI , read 2026-12-03: folders 1 to 6; system images android14, buildroot (also boot/), Debian, Ubuntu24 (gnome, server); SDK archives with dates and `_md5sum.txt` files; RKDevTool, ADB, scrcpy, MobaXterm, VMware, Ubuntu 22.04 ISO; Rockchip documents with `AVL` |
| W4-IO | LCKFB wiki, 4M I2C-IO page ("to be updated"): https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/expand-io/I2C-IO.html |
| L-C41409463 | LCSC product page and brief, 10.1 inch screen: https://www.lcsc.com/product-detail/C41409463.html , brief https://datasheet.lcsc.com/datasheet/pdf/a63d5e26ca098c45b94fb66c7411cf3d.pdf?productCode=C41409463 |
| L-C42388916 | LCSC product page and brief, 3.1 inch screen board: https://www.lcsc.com/product-detail/C42388916.html , brief https://datasheet.lcsc.com/datasheet/pdf/1b324d36072e5a1949cc7cda850c47de.pdf?productCode=C42388916 |
| L-C56508642/3/4 | LCSC product pages, Wi-Fi cards: https://www.lcsc.com/product-detail/C56508642.html , https://www.lcsc.com/product-detail/C56508643.html , https://www.lcsc.com/product-detail/C56508644.html |
| L-1M | LCSC product pages, 1M: https://www.lcsc.com/product-detail/C54110288.html , https://www.lcsc.com/product-detail/C19273641.html , https://www.lcsc.com/product-detail/C51484386.html ; brief https://datasheet.lcsc.com/datasheet/pdf/2de066d6472e107a1b11860ff3893531.pdf?productCode=C54110288 |
| A-CSC3 | armbian/build `config/boards/lckfb-taishanpi-3m.csc`: https://github.com/armbian/build/blob/main/config/boards/lckfb-taishanpi-3m.csc |
| A-CSC1 | armbian/build `config/boards/lckfb-taishanpi.csc`: https://github.com/armbian/build/blob/main/config/boards/lckfb-taishanpi.csc |
| A-SCREEN | armbian/build `packages/bsp/lckfb-tspi-3m/usr/libexec/lckfb-tspi-3m-screen` and `etc/default/lckfb-tspi-3m-screen` |
| A-OVL | armbian/build `patch/kernel/archive/rockchip64-7.3/overlay/lckfb-tspi-3m-dsi-*.dtso` |
| A-DTS1 | armbian/build `patch/kernel/archive/rockchip64-7.3/dt/rk3566-lckfb-tspi.dts` |
| A-11324 | https://github.com/armbian/build/pull/11324 |
| A-11486 | https://github.com/armbian/build/pull/11486 |
| A-11627 | https://github.com/armbian/build/pull/11627 |
| A-6767 | https://github.com/armbian/build/pull/6767 |
| A-8428 | https://github.com/armbian/build/pull/8428 |
| A-11066 | https://github.com/armbian/build/pull/11066 |
| A-DL | Armbian board pages (download links only): https://www.armbian.com/lckfb-taishanpi-3m/ , https://www.armbian.com/lckfb-taishanpi/ |
| E-README | https://github.com/gahingwoo/edk2-rk3576 README |
| E-TSPI3M | https://github.com/gahingwoo/edk2-rk3576/blob/main/docs/boards/tspi3m.md |
| E-FLASH | https://github.com/gahingwoo/edk2-rk3576/blob/main/docs/flash.md |
| E-ARMBIAN | https://github.com/gahingwoo/edk2-rk3576/blob/main/docs/armbian-boot.md and docs/ARMBIAN-CHAINLOAD.md |
| E-CHOOSE | https://github.com/gahingwoo/edk2-rk3576/blob/main/docs/choose-system.md |
| E-MENUS | https://github.com/gahingwoo/edk2-rk3576/blob/main/docs/firmware-menus.md |
| E-LINUX | https://github.com/gahingwoo/edk2-rk3576/blob/main/docs/linux.md |
| E-REL | https://github.com/gahingwoo/edk2-rk3576/releases/tag/0.6.1 (latest release on 2026-12-02) |
| WF | https://github.com/gahingwoo/edk2-webflash README |
| MS-README | https://github.com/gahingwoo/maskrom-studio README |
| MS-TESTING | https://github.com/gahingwoo/maskrom-studio/blob/main/docs/dev/testing.md , "Tested" |
| MS-USE | https://github.com/gahingwoo/maskrom-studio/blob/main/docs/use.md |
| MS-INSTALL | https://github.com/gahingwoo/maskrom-studio/blob/main/docs/install.md |
| MS-DESIGN | https://github.com/gahingwoo/maskrom-studio/blob/main/docs/dev/design.md , section "Armbian or the firmware onto an SD card or USB drive" |
| MS-CHANGELOG | https://github.com/gahingwoo/maskrom-studio/blob/main/CHANGELOG.md (0.2.4, 0.2.5) |
| MS-TROUBLE | https://github.com/gahingwoo/maskrom-studio/blob/main/docs/troubleshooting.md |
| E-TROUBLE | https://github.com/gahingwoo/edk2-rk3576/blob/main/docs/troubleshooting.md |
| WOA | https://github.com/gahingwoo/woa-rockchip README and docs/pin40.md |
| WDDM | https://github.com/gahingwoo/wddm-mali README |
| NPU | https://github.com/gahingwoo/woa-rockchip-npu README |

## Site-wide

| Fact | Source |
|---|---|
| LCKFB is the former brand; Armbian vendor JLCLab, names "TaishanPi 1M" / "TaishanPi 3M", IDs unchanged | A-11627, A-CSC1, A-CSC3 |
| Board lineup 1M = RK3566, 3M = RK3576, 4M = RK3588 | W-SERIES |
| The vendor Android, Buildroot, Debian images and SDKs on the LCKFB wiki | W1-FLASH, W3-FLASH, W4-POSTER |

## docs/boards.md

| Fact | Source |
|---|---|
| CPU, NPU, RAM options, board size, power input of each board | see the overview page of each board below |
| Armbian board IDs and kernels | A-CSC1, A-CSC3 |
| Device tree in mainline Linux | `sbc-mainline.json` (generated) |
| 4M Armbian config | https://github.com/armbian/build/pull/11762 , merged 2026-12-12 |
| Which job works from which computer | MS-INSTALL, MS-USE, `README.md` of maskrom-studio; vendor images: W1-FLASH, W3-FLASH, W4-FLASH |
| Windows on each board | https://github.com/gahingwoo/woa-rockchip#readme |

## docs/glossary.md

Explanations of words, no board facts. MaskROM and Loader mode: MS-USE.
`2+16`, `1+0`, `0+0`: W1-FLASH, W4-SHOP.

## Quick starts, Armbian, NPU and Windows steps, walkthrough of 2026-12-24

Retrieved 2026-12-24.

| Key | Source |
|---|---|
| A-11803 | https://github.com/armbian/build/pull/11803 (1M: 3.1 inch screen, sound, expansion board) |
| A-11860 | https://github.com/armbian/build/pull/11860 (RK356x NPU on edge, tested on the 1M) |
| A-11947 | https://github.com/armbian/build/pull/11947 (1M: NPU overlay on by default on edge) |
| A-11796 | https://github.com/armbian/build/pull/11796 (4M: edge kernel, board files, tests) |
| A-SCREEN1, A-SCREEN4 | `lckfb-tspi-1m-screen` and `lckfb-tspi-4m-screen` below `packages/bsp/` of armbian/build |
| A-OVL | overlays: `patch/kernel/archive/rockchip64-*/overlay/` of armbian/build, and `arch/arm64/boot/dts/rockchip/overlay/Makefile` of armbian/linux-rockchip, branch rk-6.1-rkr7.2 |
| C-BOARDS | charsiu README, "Boards and kernels" and "Install": https://github.com/gahingwoo/charsiu#boards-and-kernels |
| WOA-4M | https://github.com/gahingwoo/woa-rockchip/blob/main/docs/boards/tspi4m-windows.md |
| E88-REL1 | https://github.com/gahingwoo/edk2-rk3588/releases/tag/v1.1-tspi4m.1 |

| Fact | Source |
|---|---|
| 1M: model name gives RAM and eMMC; `WIFI(NC)`; `0G-0G` | the model names LCSC lists (`lcsc.json`); the same scheme as the 4M 0+0 variant, W4-SHOP |
| 1M first power-on: metal box, LEDs, logo, antenna, fragile micro HDMI, HDMI only in the `hdmi` Buildroot image | the Buildroot user manual linked on interfaces/power.md and hdmi.md |
| 3M: Android 14 installed at the factory, antenna in the box | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ , W3-POSTER |
| 4M: box contents, fan connector 5 V by default | W4-POSTER |
| Armbian onto the eMMC of the 1M; Windows onto the 1M, 3M and 4M; 20 to 40 minutes; keep the firmware | MS-USE |
| 1M: test table, screen steps | A-11803, A-11860, A-11947, A-SCREEN1, A-OVL; Ethernet in use: release notes of v2.3-tspi1m.3 |
| 4M: test table, screen steps | A-11762, A-11796, A-SCREEN4, A-OVL; NPU on edge: A-11860 (language model output on the 4M) |
| charsiu commands, edge 7.3.9, 1M overlay `npu`, `render` group | C-BOARDS |
| 4M firmware and Windows: keyboard port on 23H2, NVMe, what has run | WOA-4M, E88-REL1, MS-TROUBLE |

Not confirmed by any public source, so left out and listed in `MISSING.md`: what is in the
box of the 1M; what is on the eMMC of a new 1M or 4M; how the fan and thermal
pad of the 4M are mounted; whether Armbian has started from a microSD card on
the 4M; what the 1M firmware shows on HDMI alone (Q-REL1 says not tried).

## docs/troubleshooting.md

Retrieved 2026-12-23. A row that links a page of this site has its sources
under that page.

| Fact | Source |
|---|---|
| Ports, USB IDs, DriverAssistant, Zadig, udev rule | MS-USE, MS-INSTALL, MS-TROUBLE |
| A partly written eMMC is written again; MaskROM is in the ROM | MS-TROUBLE, E-TROUBLE |
| 1M boots the eMMC first | https://github.com/gahingwoo/quartz64_uefi/blob/tspi1m-v2/docs/taishanpi-1m.md |
| 3M: DSI screen before HDMI, loose ribbon, F9 | E-TSPI3M, E-TROUBLE, E-MENUS |
| No list of systems: installer medium, setup running, Boot Style, 0.6.0 | E-CHOOSE |
| Windows builds per board, space, first start without Wi-Fi, NVMe on the 4M | MS-TROUBLE |
| 1M under Windows: heat and CPU Clock, high-speed USB only | https://github.com/gahingwoo/woa-rockchip/blob/main/docs/boards/tspi1m-windows.md |
| Vendor or own update.img onto the eMMC from Linux or macOS, Advanced mode for the 1M and 4M | https://github.com/gahingwoo/maskrom-studio/blob/main/docs/factory.md , https://github.com/gahingwoo/maskrom-studio/releases/tag/v0.5.1 |
| Loader mode needs the vendor boot loader | MS-USE; `src/woa/boards.ts` of maskrom-studio |
| Logs: Collect diagnostics, Debug Report on the 3M and 4M | MS-USE, E-MENUS, https://github.com/gahingwoo/edk2-rk3588/releases/tag/v1.1-tspi4m.1 |

## docs/taishanpi-3m/index.md

| Fact | Source |
|---|---|
| Sold as "LCSC-TaishanPi-3M" | W3-BOM |
| SoC 8 nm, CPU 4x A72 + 4x A53 up to 2.2 GHz, GPU Mali-G52 MC3 and APIs, NPU 6 TOPS, video decode, 16 MP ISP, LPDDR5 2/4/8/16 GB, HDMI 4K120, DSI 2560x1600@60, DP 4K120 on OTG+DP, 3x CSI 4-lane, USB 3.0 x1, USB 2.0 x3, USB-C OTG for flashing and DP, Gigabit, Wi-Fi and Bluetooth, mini PCIe uses, TF+SIM holder, 40-pin functions, onboard mic + 3.5 mm jack, debug UART, RESET/REC buttons, PWRON/MaskROM pads, LEDs, RTC connector, 5 V fan connector, 10-layer PCB, 85.0 x 57.0 mm, box contents (board, 2.4G antenna) | W3-POSTER |
| Power: USB-C port marked PWR, 5 V 3 A official adapter | W3-PSU |
| AP6256 module, RK806S-5 PMIC | W3-BOM, W3-POSTER (annotation) |
| ES8388 codec | W3-POSTER (annotation), A-11324 |
| Community project list | E-README ("Related projects"), WF |
| Photo `static/img/boards/taishanpi-3m.webp` | Armbian board image, see "Hardware pages" below |
| LCSC part C54110287, model LCKFB-TSPI3M-RK3576-4G-64G | https://www.lcsc.com/product-detail/C54110287.html |

## docs/taishanpi-3m/hardware/index.md and getting-started/maskrom.md

| Fact | Source |
|---|---|
| PWR and OTG+DP ports, OTG+DP for flashing and DP | W3-PSU, W3-POSTER (spec table text), E-FLASH |
| microSD/SIM holder on the bottom, microSD upper, SIM lower | W3-TF |
| MSK pads under the RK3576 silkscreen | E-TSPI3M, E-FLASH |
| 85.0 x 57.0 mm | W3-POSTER |
| 40-pin table | W3-PIN; cross-checked against WOA docs/pin40.md (UART4, I2C7, I2C8, SPI1, pins 37/40 GPIO2_A6/A7) |
| Header signals 3.3 V | WOA docs/pin40.md |
| Schematic link | W3-OSHW |
| Debug UART 1500000 8N1 | E-TSPI3M, E-README |
| BootROM boots eMMC, then USB, never microSD | MS-DESIGN |
| Loader mode sequence, REC held too long gives MaskROM, OTG Type-C port | W3-FLASH |
| MaskROM via MSK pads and OTG+DP, F4 in UEFI, USB ID 2207:350e, MaskROM cannot be overwritten | E-FLASH |
| No power button | E-TSPI3M |

## docs/taishanpi-3m/getting-started/quick-start.md

| Fact | Source |
|---|---|
| BootROM never boots microSD; a card needs a boot loader on the eMMC | MS-DESIGN |
| No boot loader on the eMMC means no boot; MaskROM recovers | MS-DESIGN, E-FLASH ("Recovery") |
| Firmware whole image replaces the stock system | E-TSPI3M, E-FLASH |
| Download center | W3-DL |
| Official 5 V / 3 A adapter, PWR port | W3-PSU |
| Serial console | E-TSPI3M |
| Armbian download page and board ID | A-DL, A-CSC3, A-11627 |
| vendor 6.1, camera vendor only, DP 2560x1440 on edge | A-11324 |
| Armbian on SD through "Armbian (U-Boot)", own U-Boot/kernel/DT, card in before power-on, Esc/F2, Boot Manager, any image writer, once only, keep-the-firmware-safe warning, DSI restart lands in the firmware; test status linked | E-ARMBIAN |
| flash.gahingwoo.com steps, Linux or macOS only | WF, E-FLASH |
| Default System in Boot Settings, Armbian (U-Boot) as default | E-CHOOSE, E-MENUS |
| Maskrom Studio writes Armbian to eMMC, checks SHA-256 and signature, the two "How Armbian starts" choices | MS-USE |
| Armbian onto the eMMC: test record linked | MS-TESTING |
| What a Windows PC can write, DriverAssistant, udev rule in .deb/.rpm | MS-INSTALL |
| First start asks for root password, user, time zone | MS-USE |
| Screen detection reboots once | A-SCREEN, A-11324 |

## docs/taishanpi-3m/accessories.md

| Fact | Source |
|---|---|
| 10.1 inch screen C41409463: model, 800x1280, RGB888, 250 cd/m², ILI9881C, GT9271, 5-point, 4-lane DSI, 31-pin 0.3 mm FPC, 6-pin touch, 159 x 240 mm | L-C41409463 (page and brief) |
| Works on vendor and edge with touch, overlay name | A-11324, A-OVL |
| 1200x1920 screen overlay | A-OVL |
| 3.1 inch C42388916: model, 75.3 x 43.4 mm, intended for 1M and Lushan Pi K230 | L-C42388916 (page and brief) |
| 3.1 inch 480x800, CST128, overlay | A-OVL |
| 2-lane DSI (inferred from the D0/D1/CLK pin list) | L-C42388916 brief, pin table |
| IMX415 on vendor, GC05A2 enabled, no capture driver on mainline | A-11324 |
| EC20 data/calls/SMS | A-11324 |
| SIM in lower position | W3-TF |
| Onboard AP6256 | W3-BOM |
| C56508644 model name | L-C56508642/3/4 |
| `pcie` overlay needed on vendor | A-CSC3 |
| Adapter C55155696: 5 V 3 A, 15 W, fixed USB-C cable, troubleshooting advice | W3-PSU (link to item.szlcsc.com/mro/58910852.html carries C55155696) |
| C55155696 not on lcsc.com | https://www.lcsc.com/product-detail/C55155696.html returned "Page Not Found" |
| Fan kit model, dual fans, SH1.0, standoffs and screws, LCSC China link | W3-FAN |
| Fan connector 5 V only | W3-POSTER |
| Armbian drives the fan on both kernels | A-11324 |
| Photo `static/img/accessories/screen-10-1in-c41409463.webp` | https://assets.lcsc.com/images/lcsc/900x900/20240928_LCSC-boards-LCKFB-TSPI-10-1inch-MIPI-TP_C41409463_front.jpg (L-C41409463) |

## docs/taishanpi-3m/armbian/index.md

| Fact | Source |
|---|---|
| Community board, merged 2026-11-18 | A-11324 |
| Board ID, kernels, U-Boot v2026.10, DTB, maintainer `gahingwoo` | A-CSC3 |
| Support status table, test conditions, not-tested list, edge test caveat | A-11324 |
| Screen detection logic, I2C addresses, reboot-once rule, SCREEN_AUTODETECT | A-SCREEN |
| Plug the DSI ribbon only with power off | E-TSPI3M |
| Service skips UEFI boots | A-11486, A-SCREEN |
| EC20 overlay default on vendor, pcie/sata overlays, ModemManager, call audio service, GNOME Calls and Chatty, CJK font | A-CSC3 |
| VoLTE SIM caveat, AT command note | A-11324 |
| UCM, WirePlumber, default output was DP | A-11324 |
| Bluetooth via hciattach on vendor, `tspi3m-bluetooth` service, serdev on edge | A-CSC3, A-11324 |
| Camera packages, GNOME Snapshot | A-CSC3 |
| Known limits | A-11324 |
| UEFI boots: Armbian (U-Boot) and GRUB | E-ARMBIAN, E-LINUX, A-11486 |

## docs/taishanpi-3m/other-systems/uefi.md

| Fact | Source |
|---|---|
| What it is, boot chain, Linux through GRUB or EFI stub | E-README, E-REL |
| Release files, `ci` pre-release, firmware name | E-FLASH, E-REL |
| Firmware support on this board (HDMI/EDID, DSI with touch, eMMC, SD, USB-A, Ethernet, network boot, Secure Boot, fan, DP off by default, Chinese menus, on-screen keyboard) | E-TSPI3M, E-REL, E-MENUS |
| Firmware "What works" table and board notes | `edk2-board.json` (generated from E-TSPI3M) |
| Whole image replaces everything incl. stock system | E-FLASH, E-TSPI3M |
| MaskROM steps; what a Windows PC can write, DriverAssistant | E-FLASH, MS-INSTALL |
| flash.gahingwoo.com steps | WF, E-FLASH |
| Maskrom Studio firmware writes, "Upgrade, keeping Windows" | MS-USE; test record linked: MS-TESTING |
| Keep-the-partitions range 64 to 43647, do not write p1 | E-FLASH, WF |
| F4, Esc/F2, F9 keys | E-MENUS, E-ARMBIAN |
| Armbian (U-Boot) entry, steps, requirements, keep-the-firmware-safe warning; test status linked | E-ARMBIAN |
| Boot list 0.6.0, Boot Settings 0.6.1, Boot Style, Default System, timeout, F10 | E-CHOOSE, E-REL |
| GRUB path, installed by hand, GPU disabled | E-LINUX |
| Armbian with the firmware kept (0.2.4+) | MS-CHANGELOG, MS-USE |
| Windows and Armbian on one eMMC, defaults, UUID warning | MS-USE |
| Reset All Settings, issue tracker | E-FLASH, E-MENUS |

## docs/taishanpi-3m/other-systems/windows.md

| Fact | Source |
|---|---|
| Steps, button names, 20 to 40 minutes, restart to try again, RK3576 Tools | https://github.com/gahingwoo/maskrom-studio/blob/main/docs/windows.md, MS-USE |
| About 9 minutes over USB 2; Charsiu Desktop a minute or two after the first desktop | statement of the maintainer (gahingwoo), install onto a TaishanPi 3M on 2026-12-24 with Windows 11 23H2 |
| Charsiu Desktop is installed by default | the app's `use.md` at tag v0.4.1 |
| 23H2 or older (ARMv8.1), ARM64 only, Test Mode | E-README, MS-USE, MS-README |
| White page with driver package 0.8.1 | https://github.com/gahingwoo/wddm-mali/commit/22a71b5 (event queries never read TRUE) |
| REC is the power button | https://github.com/gahingwoo/edk2-rk3576/blob/main/docs/boards/tspi3m.md |
| eMMC from 28 GB | https://github.com/gahingwoo/edk2-rk3576/releases/tag/0.6.2 (release notes) |
| Windows hardware status, TaishanPi 3M column | `woa-status.json` (generated from the status page of WOA) |

## RECOVERY key, installer in the list, HDMI at power on (3M)

Firmware 0.6.3: https://github.com/gahingwoo/edk2-rk3576/releases/tag/0.6.3
(release notes). Used on the 3M MaskROM, UEFI and FAQ pages and in
`docs/troubleshooting.md`.

## Community images of the three boards

`armbian-images.json`, generated from
https://github.com/armbian/community/releases, on the Armbian page of each
board. The 4M's own page, https://www.armbian.com/lckfb-taishanpi-4m/, offers
the same images (checked 2026-12-28). The words for the desktops:
https://github.com/gahingwoo/maskrom-studio/blob/main/src/renderer/messages.ts.

## The computer does not see the board (troubleshooting)

| Fact | Source |
|---|---|
| Rockusb Device, no driver for Windows on Arm, udev rule, vendor ID 2207 | https://github.com/gahingwoo/maskrom-studio/blob/main/docs/install.md |
| macOS asks before an accessory connects | https://support.apple.com/102282 |
| The board comes back as a new USB device during a write | https://github.com/gahingwoo/edk2-webflash (README) |

## docs/taishanpi-3m/faq.md

| Fact | Source |
|---|---|
| Each answer | the page it links to; power advice from W3-PSU |

## docs/taishanpi-3m/where-to-buy.md

| Fact | Source |
|---|---|
| Accessory part numbers | see accessories above |

## TaishanPi 3M: pages migrated from the LCKFB wiki

Retrieved 2026-12-03. W3 keys as above.

## docs/taishanpi-3m/getting-started/install-system.md

| Fact | Source |
|---|---|
| RKDevTool, DriverAssitant_v5.14.zip, the three tabs, loader mode steps, REC held too long gives MaskROM, Erase All recommended, full image with update.img | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/img-download/finished-image.html |
| Partition images, example names, partition files TaishanPi-3M-RK3576_Linux.cfg and _Android.cfg, rockdev/config.cfg and rockdev/Image-tspi_3m/config.cfg, RK3566 display bug | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/img-download/distributed-image.html |
| microSD upper, SIM lower | W3-TF |
| The BootROM never boots from microSD | as for getting-started/quick-start.md |

## docs/taishanpi-3m/getting-started/power-supply.md

All facts (adapter table, connecting power, warnings, power budget, symptom table, adapter check): W3-PSU.

## docs/taishanpi-3m/downloads.md

| Fact | Source |
|---|---|
| Baidu cloud drive link | W3-DL |
| Folder names `系统镜像/` (Android14, Ubuntu24, Debian12, Buildroot, 分区结构文件) and `开发工具/` with the tools named | the wiki pages that refer to them: https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/img-download/finished-image.html , https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/img-download/distributed-image.html , https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/img-download/tf-card-launch.html , https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/adb-usage.html |
| Release versions | `releases.json` (generated) |

## docs/taishanpi-3m/hardware/bom.md

| Fact | Source |
|---|---|
| Per-batch BOM, batch 2026-02-09 notes (JLCPCB fabrication and assembly, part sources, cost exclusions), non-LCSC parts table, 81.22 % share, LCSC parts table, packaging contents | W3-BOM and the index https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/cost-explanation/ |

Prices, batch quantities and the promotion link on the wiki page are not shown (prices are never shown on this site; quantities change).

## docs/taishanpi-3m/hardware/index.md: debug UART header

Header pins `G`, `R`, `T` and the wiring: https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/serial-debug.html (and the other three serial-debug pages).

W = https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage ; each page below merges the four per-system wiki pages `W/{android14,ubuntu24,debian12,buildroot}-usage/<topic>.html`.

## docs/taishanpi-3m/getting-started/interfaces/hdmi.md

| Fact | Source |
|---|---|
| HDMI port on the side of the board; all images have HDMI on by default; image names per system; HDMI up to 4K + DP, AP6256, mSATA in the Android/Debian/Buildroot images; first boot reboots once; login lckfb/lckfb | W/android14-usage/hdmi-display.html, W/ubuntu24-usage/hdmi-display.html, W/debian12-usage/hdmi-display.html, W/buildroot-usage/hdmi-display.html |

## docs/taishanpi-3m/getting-started/interfaces/displayport.md

| Fact | Source |
|---|---|
| DP shares the OTG Type-C port; ADB and DP are mutually exclusive; USB-C to DP cable needed, UGREEN cable used for testing (no recommendation); image names; first boot reboot; login | W/android14-usage/dp-display.html, W/ubuntu24-usage/dp-display.html, W/debian12-usage/dp-display.html, W/buildroot-usage/dp-display.html |

## docs/taishanpi-3m/getting-started/interfaces/mipi-dsi.md

| Fact | Source |
|---|---|
| Two LCSC screens C41409463 and C42388916; Android image per screen (file names); three outputs; HDMI/DP limited to MIPI resolution with black borders; screen and TP connectors on the bottom side; Linux images support both screens via overlays, enabled with ovtree | W/android14-usage/mipi-display.html, W/ubuntu24-usage/mipi-display.html, W/debian12-usage/mipi-display.html, W/buildroot-usage/mipi-display.html |

## docs/taishanpi-3m/getting-started/interfaces/mipi-csi-camera.md

| Fact | Source |
|---|---|
| IMX415 module used; three camera connectors all enabled in almost every image, any connector works; Android `Camera` app; gst-launch-1.0 command for /dev/video-camera0; replug-after-power-off note; connector positions (1 top, 2 bottom) from the wiki photo | W/android14-usage/mipi-camera.html, W/ubuntu24-usage/mipi-camera.html, W/debian12-usage/mipi-camera.html, W/buildroot-usage/mipi-camera.html |

## docs/taishanpi-3m/getting-started/interfaces/audio.md

| Fact | Source |
|---|---|
| 3.5 mm headphone jack (headphones and mic) and onboard mic; audio on in almost every image; Android recorder app procedure; arecord/aplay commands | W/android14-usage/audio.html, W/ubuntu24-usage/audio.html, W/debian12-usage/audio.html, W/buildroot-usage/audio.html |

## docs/taishanpi-3m/getting-started/interfaces/debug-serial.md

| Fact | Source |
|---|---|
| Three-pin debug header on the side of the board, pins marked G R T; wiring adapter GND-G, TXD-R, RXD-T (wiring diagram); LCKFB CH343P adapter link; MobaXterm Home Edition steps; baud 1500000 typed in (not in drop-down); 8 data bits, 1 stop, no parity, no flow control (settings screenshot); Android: serial is log output only, use ADB; Linux login lckfb/lckfb | W/android14-usage/serial-debug.html, W/ubuntu24-usage/serial-debug.html, W/debian12-usage/serial-debug.html, W/buildroot-usage/serial-debug.html |

## docs/taishanpi-3m/getting-started/interfaces/adb.md

| Fact | Source |
|---|---|
| ADB description and functions; Android recommends ADB; Debian/Ubuntu/Buildroot integrate an ADB service; platform-tools from developer.android.com or cloud drive `开发工具/ADB工具/platform-tools-latest-windows.zip`; Path setup steps; `adb version`; OTG Type-C to PC, Device Manager, `adb shell`; scrcpy from GitHub or `开发工具/ADB投屏工具/scrcpy-win64-v3.3.3.zip` (Android page) | W/android14-usage/adb-usage.html, W/ubuntu24-usage/adb-usage.html, W/debian12-usage/adb-usage.html, W/buildroot-usage/adb-usage.html |

### Images

All under static/img/taishanpi-3m/interfaces/. The first five were cropped to remove the Chinese caption text of the original (the red highlight boxes remain); none was otherwise edited.

| Image | Source URL |
|---|---|
| debug-uart-wiring.webp | https://wiki.lckfb.com/storage/images/zh-hans/tspi-3-rk3576/system-usage/android14-usage/serial-debug/serial-debug_20260104_160650.png (cropped to the board side; the adapter photo carried Chinese print) |

## docs/taishanpi-3m/getting-started/interfaces/ethernet.md

| Fact | Source |
|---|---|
| Ethernet works on almost every image, auto IP, router LAN port, image names, ifconfig/ping | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/ethernet-internet.html, https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/ethernet-internet.html, https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/ethernet-internet.html, https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/ethernet-internet.html |

## docs/taishanpi-3m/getting-started/interfaces/usb-host.md

| Fact | Source |
|---|---|
| 3 x USB 2.0 + 1 x USB 3.0 (blue), auto detection, Buildroot mount on /mnt/udisk | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/usb-host.html, https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/usb-host.html, https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/usb-host.html, https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/usb-host.html |

## docs/taishanpi-3m/getting-started/interfaces/wifi-bluetooth.md

| Fact | Source |
|---|---|
| AP6256 Wi-Fi + BT, antenna in the box, ap6256 images, nmcli / wpa_supplicant / bluetoothctl steps | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/ap6256-wifibt.html, https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/ap6256-wifibt.html, https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/ap6256-wifibt.html, https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/ap6256-wifibt.html |

## docs/taishanpi-3m/getting-started/interfaces/4g-ec20.md

| Fact | Source |
|---|---|
| EC20 by Quectel, mini PCIe, ec20 images, SIM in lower position (contacts down), 4G SIM with data, AT+QCFG="usbnet",1 on /dev/ttyUSB2, enx / usb0 interfaces, ADB ping on Android | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/ec20-4g-internet.html, https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/ec20-4g-internet.html, https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/ec20-4g-internet.html, https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/ec20-4g-internet.html |
| Armbian EC20 support | docs/taishanpi-3m/armbian/index.md#ec20-4g-module (link only) |

## docs/taishanpi-3m/getting-started/interfaces/pcie-wifi.md

| Fact | Source |
|---|---|
| RTL8852BE card, test/reference only, metal extension board, RTL8852BE images, readlink driver check, nmcli / wpa_supplicant | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/pcie-wifi.html, https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/pcie-wifi.html, https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/pcie-wifi.html |

## docs/taishanpi-3m/getting-started/interfaces/msata.md

| Fact | Source |
|---|---|
| mini PCIe physically compatible with mSATA, msata images, Android shows it as USB drive, Ubuntu lckfb/lckfb and /dev/sda2 mount, Debian linaro/linaro and lckfb/lckfb, Buildroot /dev/sda1 on /mnt/msata | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/msata.html, https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/msata.html, https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/msata.html, https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/msata.html |

## docs/taishanpi-3m/getting-started/interfaces/microsd-card.md

| Fact | Source |
|---|---|
| TF/SIM combined holder (TF upper, SIM lower), Ubuntu desktop/terminal mount, text vs screenshot device mismatch, Buildroot /mnt/sdcard | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/tf-card.html, https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/tf-card.html, https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/tf-card.html, https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/tf-card.html |

## docs/taishanpi-3m/other-systems/vendor-images.md

| Fact | Source |
|---|---|
| Android 14 preinstalled, four systems and their suggested uses, per-system guide list | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/, https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/, https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/, https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/, https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/ |
| Image names, logins | the interface pages above (same wiki URLs) |

### Images

| Image | Source URL |
|---|---|

W = https://wiki.lckfb.com/zh-hans/tspi-3-rk3576

## docs/taishanpi-3m/low-level-dev/host-setup.md

| Fact | Source |
|---|---|
| Why a VMware Ubuntu 22.04 VM, VMware and Ubuntu download options (`VMwareWorkstation/`, `开发工具/Ubuntu22-ISO/`, 25H2 recommendation), VM creation and hardware settings | W/system-development-compilation/host-setup/vmware-ubuntu22.html |
| Samba uses, install, smb.conf share, smbpasswd, Windows drive mapping, test, firewall ports 137-139/445, bridged networking, lock-frontend error | W/system-development-compilation/host-setup/samba-setup.html |

## docs/taishanpi-3m/low-level-dev/android14-sdk.md

| Fact | Source |
|---|---|
| repo sync (`android14/tspi-3-260416`, `-m gitee`), archive download, md5 check, extraction, `TaishanPi-3-Android14/`, `tspi-sdk-init.sh` | W/system-development-compilation/android14/sdk-setup.html |
| Host minimum (16 cores, 32 GB, 300 GB+), kernel 6.1.99, device tree, `lunch tspi_3m-userdebug`/`-user`, `build.sh -UKAup` options, `rockdev/` update.img | W/system-development-compilation/android14/image-compilation.html |
| Kernel-only build (clang-r487747c, `msk` alias, boot.img in kernel-6.1/) | W/system-development-compilation/android14/kernel-compilation.html |

## docs/taishanpi-3m/low-level-dev/debian12-sdk.md, ubuntu24-sdk.md, buildroot-sdk.md

| Fact | Source |
|---|---|
| Shared Linux SDK, repo sync (`linux/tspi-3-260402`), archive md5 and extraction commands per system | W/system-development-compilation/{debian12,ubuntu24,buildroot}/sdk-setup.html |
| Host minimums (Debian/Ubuntu 16 cores 32 GB 120 GB+; Buildroot 8 cores 16 GB 120 GB+), kernel 6.1.99, `rockchip_linux_defconfig`, lunch menu entries and defaults (3 Debian, 5 Xubuntu, GNOME/Xubuntu descriptions, 2 Buildroot), `./build.sh all` | W/system-development-compilation/{debian12,ubuntu24,buildroot}/image-compilation.html (and the lunch-menu screenshots on those pages) |
| `./build.sh kernel`, Buildroot `./build.sh tspi_3m_rk3576_buildroot_defconfig`, boot.img in kernel-6.1/ | W/system-development-compilation/{debian12,ubuntu24,buildroot}/kernel-compilation.html |

## docs/taishanpi-3m/low-level-dev/display-switch.md, enable-ec20-4g.md, enable-pcie-wifi.md

| Fact | Source |
|---|---|
| VP0/1/2 default interfaces and maximum resolutions, hdmi/dp/dsi dtsi includes, screens C41409463 and C42388916 | W/system-development-compilation/{debian12,ubuntu24,buildroot}/display-switch.html |
| ec20-4g dtsi, conflicts with pcie and sata dtsi, kernel-only rebuild | W/system-development-compilation/{debian12,ubuntu24,buildroot}/ec20-4g-enable.html |
| pcie dtsi, conflicts with sata and ec20 dtsi, `RK_WIFIBT_MODULES`/`RK_WIFIBT_CHIP` RTL8852BE edit per defconfig, `external/rkwifibt/drivers`, `post-wifibt.sh` | W/system-development-compilation/{debian12,ubuntu24,buildroot}/pcie-wifi-enable.html |

## docs/taishanpi-3m/low-level-dev/android14-preload-apps.md

| Fact | Source |
|---|---|
| preinstall / preinstall_del / preinstall_del_forever behavior, auto_generator.py, build and runtime internals, source locations | W/system-development-compilation/android14/preload-apps.html |

## docs/taishanpi-3m/low-level-dev/ubuntu24-three-mipi-cameras.md

| Fact | Source |
|---|---|
| Three IMX415 at 0x37, 1944x1097 crop mode patch, CMA 768 MB, v4l2-ctl and GStreamer tests, troubleshooting | W/system-development-compilation/ubuntu24/tri-mipi-camera.html |

## docs/taishanpi-3m/low-level-dev/buildroot-add-packages.md

| Fact | Source |
|---|---|
| `./build.sh bconfig`, Target packages, Save updates `buildroot/configs/rockchip_rk3576_defconfig` | W/system-development-compilation/buildroot/package-addition.html |

## docs/taishanpi-3m/low-level-dev/buildroot-wifi-ap.md

| Fact | Source |
|---|---|
| AP6256 (BCM43456, SDIO, bcmdhd) AP mode, defconfig change, iptables option, post-overlay.sh fix, overlay scripts and configs, verification, troubleshooting, appendices | W/system-development-compilation/buildroot/wifi-ap-enable.html |

## docs/taishanpi-3m/low-level-dev/ovtree.md

| Fact | Source |
|---|---|
| ovtree purpose, Go + Bubble Tea static binary, works where U-Boot loads overlays, `/boot/overlays/`, overlays.ini format, TUI/CLI commands, adding overlays | W/sys-tool/ (index), W/sys-tool/ovtree.html |

### Images

| Image | Source URL |
|---|---|

## docs/taishanpi-3m/app-development/qt/ (index.md, environment-setup.md, qt-environment.md, communication-channels.md, demo-project.md, qt-creator-integration.md, command-line-cross-compilation.md, deployment-and-debugging.md, app-integration.md, qt-modules-reference.md)

One site page per wiki page, same order as the wiki's Buildroot route.

| Fact | Source |
|---|---|
| Overview, host setup diagram, hardware requirements, serial 1500000 baud, quick reference values (SDK path, GCC 12.4.0, Qt 5.15.11, Linux 6.1.99, defconfig, Qt-Creator 19.0.0) | [LCKFB wiki: Qt 5.15 development guide](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/qt-5-15/) |
| Host packages, SDK directory layout, defconfig list, the two toolchains | [Environment setup](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/qt-5-15/buildroot/environment-setup.html) |
| menuconfig options, build commands, build output paths, minimum host (8 cores, 16 GB, 150 GB) | [Qt build environment](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/qt-5-15/buildroot/qt-environment.html) |
| root password, SSH, SCP, NFS server and client, subnet warning | [Communication channels](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/qt-5-15/buildroot/communication-channels.html) |
| tspi-sysmonitor download location and file layout | [Demo project](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/qt-5-15/buildroot/demo-project.html) |
| Qt-Creator install, compiler, debugger, Qt version, Kit, remote device, gdbserver, FAQ | [Qt-Creator integration](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/qt-5-15/buildroot/qt-creator-integration.html) |
| PATH, g++ check, CMake and qmake cross builds, troubleshooting | [Command-line cross compilation](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/qt-5-15/buildroot/command-line-cross-compilation.html) |
| Weston off, qt-eglfs-kms.conf, environment variables, SCP/NFS/ADB deployment, GDB, core dumps | [Deployment and debugging](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/qt-5-15/buildroot/deployment-and-debugging.html) |
| app/ layout, Config.in, qmake and cmake .mk, registration, -rebuild, S99 init script, rootfs overlay | [Building the app into Buildroot](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/qt-5-15/buildroot/app-integration.html) |
| All Qt5 Kconfig symbols, dependencies, selects, scenarios, dependency tree, 37-entry list | [Qt5 module reference](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/qt-5-15/buildroot/qt-modules-reference.html) |
| Qt-Creator installer download | https://download.qt.io/official_releases/qtcreator/19.0/19.0.0/ (linked by the wiki) |

## docs/taishanpi-3m/app-development/gpio/ (index.md, libgpiod-c.md, libgpiod-python.md)

| Fact | Source |
|---|---|
| sysfs vs libgpiod table, numbering formula, default GPIO pins with gpiochip/line, `tspi-3m-rk3576-40pin.dtsi` note, packages, Buildroot menu path, gpiodetect/gpioinfo/gpioget/gpioset/gpiomon examples | [LCKFB wiki: GPIO and libgpiod guide](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/gpio-libgpiod/) |
| Pin names (pins 7, 11, 13, 15, 16, 18, 22, 29, 31, 36, 37, 38, 40) | Cross-checked against the site's hardware/index.md#40-pin-header table (LCKFB pin definition sheet); all 13 match |
| 3.3 V logic level warning | Same as hardware/index.md#40-pin-header (already sourced there) |
| C API flow, request functions, examples, cross compilation (apt and SDK toolchain), troubleshooting | [LCKFB wiki: libgpiod C programming](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/gpio-libgpiod/libgpiod-c.html) |
| Python API, request parameters, pip v2 warning ("system libgpiod v1"), examples, troubleshooting | [LCKFB wiki: libgpiod Python programming](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/gpio-libgpiod/libgpiod-python.html) |

Images

| Image | Source URL |
|---|---|
| (none) | None of the 13 wiki pages contains an image. |

## docs/taishanpi-3m/app-development/opencv/index.md, environment-setup.md, usb-camera-verification.md, base-video-capture.md, recording-playback.md, base-image-processing.md, application-facial-recognition.md, advance-and-faq.md, advance-hardware-acceleration.md

| Fact | Source |
|---|---|
| Systems (Ubuntu 24 Xubuntu verified, GNOME applicable), versions (Python 3.12.3, OpenCV 4.13.0, NumPy 2.4.6), performance tables, chapter list, three common problems | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/opencv/ |
| PEP 668, no python3.12-venv in apt, venv without pip, Aliyun PyPI mirror, offline install, libgl1, headless variant | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/opencv/environment-setup.html |
| 3x USB 2.0 + 1x USB 3.0 (blue), 70+ video nodes, v4l2-ctl usage, MJPG vs YUYV, GStreamer preview, find_camera.py | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/opencv/usb-camera-verification.html |
| VideoCapture code, full-screen preview, screenshot code, API table | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/opencv/base-video-capture.html |
| VideoWriter code, codec table, about 14 fps record+display, playback | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/opencv/recording-playback.html |
| Grayscale, blur, Canny, HSV, four-view code, 26.2 fps | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/opencv/base-image-processing.html |
| Haar cascades, face detection code, tuning table, optimized 19.3 fps at 640x480, NPU 4.4 ms/frame | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/opencv/application-facial-recognition.html |
| Several cameras, resolution switching, script template, troubleshooting | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/opencv/advance-and-faq.html |
| MPP plugin preinstalled, gstreamer1.0-rockchip, three pipelines, Python wrapper, measured comparison, VPU/NPU/RGA table, OpenCV 4.10.0 source build | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/opencv/advance-hardware-acceleration.html |

## docs/taishanpi-3m/app-development/docker.md

| Fact | Source |
|---|---|
| Docker description, Debian 12 and Ubuntu 24 images as base | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/docker/ |
| Debian 12 install, iptables-legacy for images before 2026-03-06, Aliyun / AzureChinaCloud / Xuanyuan mainland China mirror scripts, version output, add a registry mirror afterwards | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/docker/docker-install.html |

## docs/taishanpi-3m/app-development/opencode.md

| Fact | Source |
|---|---|
| OpenCode description, Debian 12, uses on the board | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/opencode/ |
| Install script, restart SSH, use SSH not serial, exit, free model test, TUI doc link | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/opencode/opencode-install.html |

## docs/taishanpi-3m/app-development/1panel.md

| Fact | Source |
|---|---|
| 1Panel description, Debian 12 | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/one-panel/ |
| iptables-legacy for images before 2026-03-06, installer installs Docker, root default password root, SSH not serial, install script and prompts, `1panel user-info`, address format | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/one-panel/one-panel-install.html |

## docs/taishanpi-3m/app-development/openclaw/index.md, manual-installation.md, model-api.md, feishu-channel.md, update.md

| Fact | Source |
|---|---|
| OpenClaw description, official links, stock image + manual install, model API and Feishu channel required | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/openclaw/ |
| Link to the official documentation | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/openclaw/openclaw-docs.html |
| Image name, v2026.3.28, npmmirror Node.js 24.14.1 and npm registry (mainland China mirrors), onboarding answers, gateway LAN settings, dashboard URL | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/openclaw/openclaw-manual-installation.html |
| MiniMax key, `openclaw configure` model steps | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/openclaw/openclaw-model-api.html |
| Feishu app, bot, permission JSON, channel configuration, long connection event `im.message.receive_v1`, publish, pairing command (read from the wiki screenshot) | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/openclaw/openclaw-feishu-channel.html |
| Backup paths, installer upgrade, `--no-onboard`, npm/pnpm update, doctor/health, web UI fix | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/openclaw/openclaw-update.html |

### Images

| Image | Source URL |
|---|---|

## docs/taishanpi-3m/app-development/ai/index.md

| Fact | Source |
|---|---|
| Page list, host PC Ubuntu 22.04 x86, ADB transfer | the wiki pages listed under each page below |

## docs/taishanpi-3m/app-development/ai/rkllm-quick-start.md

| Fact | Source |
|---|---|
| Lenovo box download link and fetch code `rkllm`, files to download, adb commands, board paths, run command, special tokens | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/ai/chat-model/rkllm-quick-start.html |
| Board file layout, preset question menu, core mask error line, figures (prefill 211 tokens 82.86 tokens/s, generate 347 tokens 7.41 tokens/s, peak 2.61 GB) | terminal screenshots on the same page: /storage/images/zh-hans/tspi-3-rk3576/ai/rkllm-quick-start/rkllm-quick-start_20251231_153612.png and _153722.png |

## docs/taishanpi-3m/app-development/ai/qwen3-vl.md

| Fact | Source |
|---|---|
| Qwen3-VL release date, .rknn/.rkllm split, RKNN-Toolkit2/RKLLM-Toolkit/RKLLM-Runtime roles, all 2B commands, rkllm_toolkit 1.2.3 wheels, rknn-toolkit2 >= 2.3.2, transformers 4.57.0, onnx 1.18.0, W8A8 description | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/ai/chat-model/qwen3-vl-2b-deploy.html |
| All 4B commands (paths, run parameters 2048 4096 2) | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/ai/chat-model/qwen3-vl-4b-deploy.html |
| Workflow section | flow diagram on both pages (qwen3-vl-2b-deploy_20251231_154612.png), rendered as text |
| Board directory tree | screenshots qwen3-vl-4b-deploy_20251231_160847.png and qwen3-vl-2b-deploy_20251231_155124.png |
| 2B figures (prefill 15 tokens 32.21 tokens/s, generate 188 tokens 6.86 tokens/s, peak 2.93 GB) | screenshot /storage/images/zh-hans/tspi-3-rk3576/ai/qwen3-vl-2b-deploy/qwen3-vl-2b-deploy_20251231_155338.png |

## docs/taishanpi-3m/app-development/ai/yolov8-detection.md, yolov8-segmentation.md, yolov8-pose.md, yolov8-obb.md

| Fact | Source |
|---|---|
| YOLOv8 detection steps, environments, commands, tree, run command | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/ai/yolov8/detection-model.html |
| YOLOv8 segmentation | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/ai/yolov8/segmentation-model.html |
| YOLOv8 pose (torch 2.1.2 / onnx 1.14.1 pins, convert.py DEFAULT_QUANT change, ignorable pip error text from screenshot pose-model_20260109_142022.png) | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/ai/yolov8/pose-model.html |
| YOLOv8 OBB | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/ai/yolov8/obb-model.html |
| Example README links | https://github.com/airockchip/rknn_model_zoo/tree/main/examples |

## docs/taishanpi-3m/app-development/ai/yolo11-detection.md, yolo11-segmentation.md, yolo11-pose.md

| Fact | Source |
|---|---|
| YOLO11 detection | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/ai/yolo-11/detection-model.html |
| YOLO11 segmentation (uses the yolov8_seg example) | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/ai/yolo-11/segmentation-model.html |
| YOLO11 pose (exporter.py dynamo=False, convert.py standard quantization, postprocess.cc INT8 diff and full file, uses yolov8_pose example) | https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/ai/yolo-11/pose-model.html |

### Images

All are crops of the out.png pane of the vendor's result screenshots (viewer UI with Chinese text cropped away).

| Image | Source URL |
|---|---|
| static/img/taishanpi-3m/ai/yolov8-detection-result.webp | https://wiki.lckfb.com/storage/images/zh-hans/tspi-3-rk3576/ai/yolov8/detection-model/detection-model_20260109_112243.png |
| static/img/taishanpi-3m/ai/yolov8-segmentation-result.webp | https://wiki.lckfb.com/storage/images/zh-hans/tspi-3-rk3576/ai/yolov8/segmentation-model/segmentation-model_20260109_140302.png |
| static/img/taishanpi-3m/ai/yolov8-pose-result.webp | https://wiki.lckfb.com/storage/images/zh-hans/tspi-3-rk3576/ai/yolov8/pose-model/pose-model_20260109_154531.png |
| static/img/taishanpi-3m/ai/yolov8-obb-result.webp | https://wiki.lckfb.com/storage/images/zh-hans/tspi-3-rk3576/ai/yolov8/obb-model/obb-model_20260109_163442.png |
| static/img/taishanpi-3m/ai/yolo11-detection-result.webp | https://wiki.lckfb.com/storage/images/zh-hans/tspi-3-rk3576/ai/yolo-11/detection-model/detection-model_20260107_091315.png |
| static/img/taishanpi-3m/ai/yolo11-segmentation-result.webp | https://wiki.lckfb.com/storage/images/zh-hans/tspi-3-rk3576/ai/yolo-11/segmentation-model/segmentation-model_20260107_095315.png |
| static/img/taishanpi-3m/ai/yolo11-pose-result.webp | https://wiki.lckfb.com/storage/images/zh-hans/tspi-3-rk3576/ai/yolo-11/pose-model/pose-model_20260107_114044.png |

## docs/taishanpi-3m/app-development/qmini-robot/ (index.md, environment-setup.md, motor-id-change.md, robot-assembly.md, bt-controller.md, hardware-debug.md, auto-start.md, stance-adjustment.md, robot-operation.md)

| Fact | Source |
|---|---|
| Qmini description, official repositories, 11 x Unitree 8010 motors (10 + 1 neck), 3 to 5 h assembly, Raspberry Pi 4 Model B reference controller, reference documents | [LCKFB wiki: 项目说明](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/projects/unitree-qmini-robot/) |
| Debian 12 base image, apt dependencies, unitree_sdk2 (commit 7694ddf...), actuator SDK (GO-M8010-6), yaml-cpp, Eigen, vcpkg JsonCpp, pygame, RoboTamerSdk4Qmini build, run_interface | [LCKFB wiki: 泰山派环境搭建](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/projects/unitree-qmini-robot/environment-setup.html) |
| Motor ID assignment per RS-485 channel, ID tool steps, broadcast ID 15, motor modes, COM17 / 0.08 Nm example, auto guidance / restore motor mode | [LCKFB wiki: 电机ID设定](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/projects/unitree-qmini-robot/motor-id-change.html) (ID diagram from docs.tonylabs.com/robotics/qmini as credited there); Unitree support pages linked from it |
| Assembly notes, USB to 4-channel RS-485 module on a TaishanPi 3M USB port, 24 V to 5 V step-down to the 40-pin header, BOM errata (N100 IMU, 4 flat needle roller bearings AXK0619+2AS, plain bearing 6/22/7 mm) | [LCKFB wiki: 机器人装配](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/projects/unitree-qmini-robot/robot-assembly.html) (errata credited there to the feishu reference document) |
| pygame gamepad path, bluetoothctl pairing, button numbers, test script, modified joystick.py mapping (from the wiki's screenshot) | [LCKFB wiki: 蓝牙手柄](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/projects/unitree-qmini-robot/bt-controller.html) |
| serialGroups code, N100 port in imu_receiver.py (value read from the wiki's screenshot), udev rule, eth0 to lo diff, Startq zeroing procedure, rpy output line (from the wiki's screenshot) | [LCKFB wiki: 硬件调试](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/projects/unitree-qmini-robot/hardware-debug.html) |
| boot.sh, qmini.service, lo-multicast.service | [LCKFB wiki: 程序自启动](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/projects/unitree-qmini-robot/auto-start.html) |
| ref_joint_act values in bin/config.yaml | [LCKFB wiki: 站立姿态调整](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/projects/unitree-qmini-robot/stance-adjustment.html) |
| Power-on sequence, × stand / △ walk / × emergency stop / o exit, zero calibration pose | [LCKFB wiki: 机器人操作](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/projects/unitree-qmini-robot/robot-operation.html) |

Images

| Image | Source URL |
|---|---|
| static/img/taishanpi-3m/projects/qmini-motor-ids.webp | https://wiki.lckfb.com/storage/images/zh-hans/tspi-3-rk3576/projects/unitree-qmini-robot/motor-id-change/motor-id-change_20260325_120122.png (credited on the wiki to https://docs.tonylabs.com/robotics/qmini) |
| static/img/taishanpi-3m/projects/qmini-motor-powered.webp | https://wiki.lckfb.com/storage/images/zh-hans/tspi-3-rk3576/projects/unitree-qmini-robot/motor-id-change/motor-id-change_20260325_120355.png |
| static/img/taishanpi-3m/projects/qmini-motor-debug-wiring.webp | https://wiki.lckfb.com/storage/images/zh-hans/tspi-3-rk3576/projects/unitree-qmini-robot/motor-id-change/motor-id-change_20260325_120431.png |
| static/img/taishanpi-3m/projects/qmini-zero-pose.webp | https://wiki.lckfb.com/storage/images/zh-hans/tspi-3-rk3576/projects/unitree-qmini-robot/hardware-debug/hardware-debug_20260325_121833.png (cropped to remove a Chinese copyright line; same image as robot-operation_20260325_143005.png) |
| static/img/taishanpi-3m/projects/qmini-standing.webp | https://wiki.lckfb.com/storage/images/zh-hans/tspi-3-rk3576/projects/unitree-qmini-robot/robot-operation/robot-operation_20260325_145611.gif (frame 240 as a still) |

## TaishanPi 3M: facts left out (sources disagree or unclear)

- Camera connector numbering: hardware/index.md numbered the connectors from W3-POSTER ("资源标注": CSI1 on the top side, CSI2 and CSI3 on the bottom); the silkscreen in the wiki's camera and serial photos (https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/*/mipi-camera.html, serial-debug.html) reads CSI0 on the top side and CSI1, CSI3 on the bottom. Both pages now give no numbers.
- GPIO on Ubuntu 24: the wiki lists "Debian12 or Ubuntu24" as the system but writes the examples for the system's libgpiod v1; Ubuntu 24.04 ships libgpiod 2.x and the wiki does not say the examples were run there. The GPIO pages name only Debian 12.
- 1Panel: the installer transcript (Chinese prompts with the example's default user, password and security entrance) is replaced by a list of the answers; the example's address with its security entrance is dropped.
- OpenClaw: the example dashboard token is replaced by `<token>`; all terminal screenshots (one showed an API key) are removed.
- Terminal screenshots (lunch menus, build output, df, lsblk, ifconfig, readlink, bluetoothctl, Qmini build) are given as text code blocks transcribed from the wiki screenshots, with user names, home paths, MAC and global IPv6 addresses left out.
- Personal data (round 2): build-host user and host names (`lipeng@host`, `/home/lipeng`, a second developer host), the gamepad MAC address, the EC20 interface name derived from a MAC (now `enx<mac>`) and the wiki's test SSID and Wi-Fi password are replaced by placeholders on all 3M pages (`user@host`, `/home/user`, `XX:XX:XX:XX:XX:XX`, `your-wifi-name`). `lckfb` and the image host names (`linaro-alip`, `rk3576-buildroot`, `localhost`) are the vendor images' default accounts and are kept.
- Tool versions: file names with versions (DriverAssitant, RKDevTool, scrcpy archives) are replaced by the tool name and a link to the downloads page.
- Power input: the 3M product poster (W3-POSTER) gives the power input as 5 V 4 A; the adapter page (W3-PSU) sells a 5 V 3 A adapter and says 3 A is the adapter's rating, not the board's draw. The two are different facts; the site states the official adapter's rating only and no required input current (boards.md 3M cell: "USB-C 5 V (official adapter 5 V 3 A)").
- Removed without a source: "USB 3.0 is the lower port of the stack" (hardware front item 4) and "3.3 V" for the USB-serial adapter (hardware, quick start).
- Armbian test table: the kernel versions (6.1, 7.3) are kept only in the lead sentence as the versions tested in November 2026; the column headers say vendor and edge.
- TF card boot ({W}/img-download/tf-card-launch.html): the wiki erases the eMMC and boots a card written with SDDiskTool. Left out: the BootROM never boots from microSD (see getting-started/quick-start.md); install-system.md states only that.
- microSD mount device on Ubuntu 24: the wiki text mounts `/dev/sda1`, its screenshot `/dev/mmcblk1`. The page uses a placeholder and `lsblk`.
- Camera connector names: the wiki photo labels appear to differ from the names on hardware/index.md; the camera page does not name the connectors.
- Android SDK folder name for method 1, the Android kernel defconfig list, the DP wording on display-switch (Buildroot/Debian/Ubuntu SDK pages): see the per-page notes above.
- Qt demo refresh rate and field list; OpenCode version output; the face detection "basic" row; the Feishu webhook step list; the YOLO `imgenc`/`llm` folder text; the YOLOv8 pose platform list; the Qmini torque formula and gamepad image mapping.
## docs/taishanpi-3m/getting-started/interfaces/: locators and photos

Each interface page opens with `InterfaceLocator`, which shows the Hardware page photo (sources under "Hardware pages: front and rear views") with that page's markers; marker numbers are the Hardware page table rows. The wiki's per-page location photos are replaced by it.

| Image | Source |
|---|---|
| static/img/taishanpi-3m/interfaces/ec20-fit.webp (cropped, Chinese labels covered and re-annotated in English: Screw, Insert, Antenna) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/ec20-4g-internet/ec20-4g-internet_20251201_170753.png |
| static/img/taishanpi-3m/interfaces/sim-insert.webp (cropped, Chinese labels and note covered and re-annotated in English) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-3-rk3576/system-usage/android14-usage/ec20-4g-internet/ec20-4g-internet_20251128_114338.png |
| static/img/taishanpi-3m/interfaces/microsd-insert.webp (cropped, Chinese label re-annotated in English; the card photo, which carried a watermark, is replaced by a drawn card) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-3-rk3576/system-usage/android14-usage/tf-card/tf-card_20251128_102826.png |
| static/img/taishanpi-3m/interfaces/msata-fit.webp (cropped to the board; the SSD photo, marked by the wiki as taken from the internet, is cut off; Chinese labels re-annotated in English) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-3-rk3576/system-usage/android14-usage/msata/msata_20251127_200630.png |
| static/img/accessories/rtl8852be-mini-pcie-c56508644.webp, reused on the PCIe Wi-Fi page | as under "Accessory photos" |

Not used: the wiki's PCIe Wi-Fi fitting photo (card photo marked as taken from the internet, Chinese labels), the antenna photo (watermark), shop screenshots of the DP cable and the camera.

## docs/taishanpi-1m/index.md

| Fact | Source |
|---|---|
| "LCSC Taishan-RK3566-Linux Dev Board", 70 x 45 mm, 22 nm, 4x A55 at 1.8 GHz, Mali-G52 2EE and APIs, 1 TOPS, video, 8M ISP, LPDDR4/4X 1/2/4/8 GB, eMMC 8 to 128 GB, TF up to 512 GB, USB-C, micro HDMI / eDP / DSI modes, CSI 4-lane 30-pin, USB 2.0 Type-A, 2.4 GHz Wi-Fi/BT, debug UART, 40-pin functions, speaker 1.3 W and mic via RK809-5, buttons, RGB LED | W1-POSTER |
| 39-pin connector signals | L-1M brief ("39Pin 高速信号扩展接口"), W1-POSTER ("Bottom layer, high-speed 39Pin expansion interface") |
| Variants without eMMC exist ("1+0") | W1-FLASH |
| Photo `static/img/boards/taishanpi-1m.webp` | Armbian board image, see "Hardware pages" below |

## docs/taishanpi-1m/hardware/index.md

| Fact | Source |
|---|---|
| MaskROM contact points near the micro HDMI port | W1-FLASH |
| 70.0 x 45.0 mm, hole spacing 60.8 x 35.9 mm | W1-POSTER (dimension drawing) |
| 40-pin default table and alternatives | W1-PIN |
| 3 V maximum on GPIO | W1-PIN |
| Open-source project, locked, Save As | W1-OSHW, W1-FAQ |
| Power and audio module projects | W1-OSHW |
| 1500000 8N1 | A-DTS1 (`stdout-path = "serial2:1500000n8"`), W1-UART |
| Loader and MaskROM sequences, contact points near micro HDMI | W1-FLASH |
| TF boot documented for variants without eMMC | W1-FLASH |

## docs/taishanpi-1m/getting-started/quick-start.md

| Fact | Source |
|---|---|
| USB-C power | W1-POSTER |
| Board ID and kernel branches | generated (`armbian-boards.json`) |
| Variant without eMMC boots from microSD; RKDevTool writes vendor images to the eMMC | W1-FLASH-ZH |
| Ethernet only through the 39-pin connector | W1-POSTER, L-1M brief |
| Armbian page, ID, kernels | A-DL, A-CSC1 |
| First start prompts | MS-USE |
| LCKFB learning path is the Linux phone project | W1-QS |

## docs/taishanpi-1m/accessories.md

| Fact | Source |
|---|---|
| 10.1 inch screen specs | L-C41409463 |
| Brief shows it on the 1M (RK3566) | L-C41409463 brief, page 3 |
| 3.1 inch board: size, connectors, mic and speaker for TaishanPi | L-C42388916 brief |
| OV5695 camera | W1-FAQ |
| 4-inch MIPI adapter: screen, specs, purchase note, project file, kernel build, boot image write | W1-4IN |
| 4G HUB 2.0: kernel update, steps, file locations | W1-4G |
| Power and audio modules | W1-OSHW |

## docs/taishanpi-1m/armbian/index.md

| Fact | Source |
|---|---|
| ID, kernels, U-Boot v2025.04, defconfig, DTB, empty maintainer | A-CSC1 |
| Boot tests (cited here only, not on the page; the page links the Armbian download page) | A-6767, A-8428, A-11066 |
| NPU supply 900 mV fix | A-11066 |

## docs/taishanpi-1m/faq.md and where-to-buy.md

FAQ, section "Vendor images and SDK": W1-FAQ (each answer), W1-SUPPORT (support address). Locked project and filter: W1-FAQ.


| Fact | Source |
|---|---|
| LCSC parts and models | L-1M |

## docs/taishanpi-1m/getting-started/install-system.md

| Fact | Source |
|---|---|
| Whole page (tools, driver, Loader and MaskROM writes, microSD boot and update cards, macOS and Linux tools) | W1-FLASH-ZH |

## docs/taishanpi-1m/getting-started/maskrom.md

| Fact | Source |
|---|---|
| Loader and MaskROM sequences, GND and MSK contacts | W1-FLASH-ZH |
| eMMC before the card | https://github.com/gahingwoo/quartz64_uefi/blob/tspi1m-v2/docs/taishanpi-1m.md |
| Causes of failed boot downloads | W1-FAQ |
| New DDR, MiniLoaderAll.bin | https://wiki.lckfb.com/zh-hans/tspi-rk3566/question/miniLoader.html |

## docs/taishanpi-1m/getting-started/interfaces/debug-uart.md

| Fact | Source |
|---|---|
| GH1.25 4P, pins GND TX RX VCC, VCC tied to 5 V, 1500000 baud, electerm and MobaXterm steps | W1-UART |

## docs/taishanpi-1m/other-systems/uefi.md

Retrieved 2026-12-12.

| Key | Source |
|---|---|
| Q-BOARD | quartz64_uefi board page, branch tspi1m-v2: https://github.com/gahingwoo/quartz64_uefi/blob/tspi1m-v2/docs/taishanpi-1m.md |
| Q-REL1 | release notes of v2.3-tspi1m.1: https://github.com/gahingwoo/quartz64_uefi/releases/tag/v2.3-tspi1m.1 |
| Q-REL2 | release notes of v2.3-tspi1m.2: https://github.com/gahingwoo/quartz64_uefi/releases/tag/v2.3-tspi1m.2 |
| WOA-1M | woa-rockchip, Windows on the TaishanPi 1M: https://github.com/gahingwoo/woa-rockchip/blob/main/docs/boards/tspi1m-windows.md |

| Fact | Source |
|---|---|
| Firmware repository and branch, release file name | Q-BOARD, Q-REL2; release files from `releases.json` (generated) |
| Write to the eMMC with EDK2 Webflash or Maskrom Studio, or to a microSD card from sector 0; eMMC boots first | Q-BOARD, Q-REL2 |
| 3.1in DSI picture, backlight, touch, on-screen keyboard, Simplified Chinese UI, Boot Manager entry to MaskROM | Q-REL1 |
| Thermal shutdown | Q-REL2 |
| Windows 11 22631 installed to the eMMC from the woa-rockchip deploy stick | Q-BOARD, Q-REL2 (tested on the board), WOA-1M (steps) |
| CPU Clock 1416 MHz, heatsink, no CPU frequency scaling | Q-BOARD, Q-REL2, WOA-1M |
| Only high-speed devices on the onboard USB-A port, keyboards and mice through a USB 2.0 hub | Q-REL2, WOA-1M |
| GPU driver in the driver package, two displays; 0.8.1 fixes GPU driver security problems; USB writes need Linux or macOS | WOA-1M; https://github.com/gahingwoo/woa-rockchip/releases/tag/0.8.1 ; MS-INSTALL |
| Linux through "Armbian (U-Boot)", what was tested | https://github.com/gahingwoo/quartz64_uefi/releases/tag/v2.3-tspi1m.3 |

Left out:

- Windows 11 24H2: Q-BOARD says 23H2 and 24H2 install, Q-REL2 adds ACPI tables for both but lists only 22631 as tested on the board, and WOA-1M asks for a 24H2 or later image. No public board test of 24H2, and the sources disagree on the minimum version.
- The list of devices that work under Windows (touch, backlight, Ethernet, Wi-Fi, speaker, power key, USB-A): it changes between releases and has no machine-readable source, so the page links the release notes. WOA-1M also still says Wi-Fi has not run under Windows, while Q-REL2 lists it as tested.
- HDMI: not tried (Q-REL1, Q-REL2).
- Ventoy menu, hardware watchdog and overheat notice: left out to keep the page short.

## docs/taishanpi-1m/downloads.md

| Fact | Source |
|---|---|
| Community firmware: quartz64_uefi releases, latest version | `releases.json` (generated) |
| Cloud drive link, folder structure, SDK and tool files | W1-DL |
| Linux SDK repo version (named on the Linux SDK page) | https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/linux-compilation.html |
| oshwhub links | W1-OSHW-ZH |

## docs/taishanpi-1m/hardware/open-source-hardware.md

| Fact | Source |
|---|---|
| Projects, folders, EasyEDA Pro steps | W1-OSHW-ZH |
| Locked project, filter, Save As | W1-FAQ |

## TaishanPi 1M: facts left out (sources disagree)

| Page | Item left out | Conflict |
|---|---|---|
| getting-started/install-system.md, downloads.md, accessories.md | Versions of DriverAssitant, RKDevTool and SDDiskTool | W1-FLASH-ZH names `RKDevTool_Release_v2.93` and `SDDiskTool_v1.69.zip` in its list and v2.92 and v1.7 in its steps and in W1-DL; the MicroDuck flashing page names DriverAssitant v5.1.1 against v5.11 elsewhere. Pages name the tools without versions |
| getting-started/install-system.md | The macOS flashing command line | W1-FLASH-ZH makes `upgrade_tool` executable, then runs `./upgradetool uf hdmi_20230915_update.img` (a different name) |
| downloads.md | `tspi_linux_sdk_repo_20240131.tar.gz` and its md5sum file | W1-DL lists the 20240131 package; the Linux SDK page https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/linux-compilation.html uses `tspi_linux_sdk_repo_20261116.tar.gz`; the site keeps the newer one |
| downloads.md | Linux SDK repo file name | the download center (W1-DL) and the Linux SDK page name different packages; downloads.md names no file and links the Linux SDK page |
| index.md, getting-started/quick-start.md, other-systems, interfaces/power.md | Supply current | W1-POSTER says 5 V 3 A; the Buildroot and Android usage pages (https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html , https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html) recommend 5 V 2.5 A |
| getting-started/quick-start.md | "3.3 V" for the USB-serial adapter | no source |
| armbian/index.md | "since June 2024" and the hand-written test table | hand-written status (rule 9); replaced by links to the PRs |
| getting-started/interfaces/debug-uart.md | SSH steps (vendor Ubuntu image) and SSH to a build VM | not about the debug UART; the page applies to any system. Armbian SSH: system-usage/ssh |
| all 1M pages | Personal data in wiki output and code | user names, host names, home paths, Windows user folders, SSIDs, BSSIDs, MAC addresses and module author e-mails are replaced with `user@host`, `/home/user`, `<ssid>`, `XX:XX:XX:XX:XX:XX`, `user@example.com` (AGENTS.md rule 8) |
| all 1M pages | Tool versions (scrcpy, MobaXterm, upgrade_tool, Linux_Upgrade_Tool, SDDiskTool, RKDevTool, VirtualBox installer, EasyEDA Pro) | rule 8: tools are named without versions |
| hardware/open-source-hardware.md | 3D-printed case link on jlc-3dp.cn | the model page returns 404 |
| low-level-dev/backup-system-image.md | `eval ssh-agent` step | unrelated to the backup |
| downloads.md | ADB package file name | W1-DL lists `platform-tools_r33.0.3-linux.zip`; the ADB page https://wiki.lckfb.com/zh-hans/tspi-rk3566/tool-use/adb-install-use.html names `platform-tools_r33.0.3-windows.zip` |
| faq.md | Ubuntu version of the mksquashfs.h answer | W1-FAQ's question says Ubuntu 22.04, its answer says Ubuntu 22.10 |

## TaishanPi 1M images

| Image | Source |
|---|---|
| `static/img/taishanpi-1m/getting-started/maskrom-pads.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/img-download/img-download_20240829_090938.png (cropped) |
| `static/img/taishanpi-1m/accessories/mipi-4inch-adapter.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/documentation/mipi-4inch-long-screen-adapter-board/mipi-4inch-long-screen-adapter-board_20240830_134420.png |
| `static/img/taishanpi-1m/interfaces/power-on-leds.webp` (getting-started/interfaces/power.md) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_021835.png |
| `static/img/taishanpi-1m/interfaces/led-location.webp` (getting-started/interfaces/led.md) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_062023.png |
| `static/img/taishanpi-1m/interfaces/buttons.webp` (getting-started/interfaces/buttons.md) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_112323.png |
| `static/img/taishanpi-1m/interfaces/hdmi-cable.webp` (getting-started/interfaces/hdmi.md) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_171029.png |
| `static/img/taishanpi-1m/interfaces/microsd-inserted.webp` (getting-started/interfaces/microsd.md) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_023752.png |
| `static/img/taishanpi-1m/interfaces/4g-hub-setup.webp` (getting-started/interfaces/4g.md) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_173805.png |
| `static/img/taishanpi-1m/interfaces/debug-uart-wiring.webp` (getting-started/interfaces/debug-uart.md) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_141501.png |
| `static/img/taishanpi-1m/interfaces/audio-mic-speaker.webp` (getting-started/interfaces/audio.md) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_230615.png (re-annotated: the Chinese labels for microphone, speaker and cable and the red signal list are covered and redrawn in English, black on white; signal names as the wiki photo gives them) |
| `static/img/taishanpi-1m/interfaces/rtc-battery.webp` (getting-started/interfaces/rtc.md) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_094418.png (cropped to the pads and the cell, re-annotated: the Chinese wire labels are covered and redrawn in English) |

## docs/taishanpi-1m/low-level-dev/index.md

| Fact | Source |
|---|---|
| Page title and grouping; SDK, kernel and host versions summarized from the pages linked below (each sourced in its own section) | LCKFB wiki, Firmware compilation manual: https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/ (English: https://wiki.lckfb.com/en/tspi-rk3566/sdk-compilation/) |

## docs/taishanpi-1m/low-level-dev/virtualbox-build-host.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, VirtualBox compilation environment: https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/virtualBox-ubuntu-compiling-environment.html (English: https://wiki.lckfb.com/en/tspi-rk3566/sdk-compilation/virtualBox-ubuntu-compiling-environment.html) |

## docs/taishanpi-1m/low-level-dev/wsl2-build-host.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, Install Ubuntu with WSL2 (not recommended): https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/wsl2-install-ubuntu.html (English: https://wiki.lckfb.com/en/tspi-rk3566/sdk-compilation/wsl2-install-ubuntu.html) |

## docs/taishanpi-1m/low-level-dev/docker-build-host.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, Docker compilation environment: https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/docker-compiling-environment.html (English: https://wiki.lckfb.com/en/tspi-rk3566/sdk-compilation/docker-compiling-environment.html) |

## docs/taishanpi-1m/low-level-dev/linux-sdk.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, Linux system compilation: https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/linux-compilation.html (English: https://wiki.lckfb.com/en/tspi-rk3566/sdk-compilation/linux-compilation.html) |

## docs/taishanpi-1m/low-level-dev/linux-sdk-kernel-6-1.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, Kernel 6.1 Linux system compilation: https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/kernel6-1-linux-compilation.html (English: https://wiki.lckfb.com/en/tspi-rk3566/sdk-compilation/kernel6-1-linux-compilation.html) |

## docs/taishanpi-1m/low-level-dev/android-sdk.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, Android system SDK compilation: https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/android-sdk-compilation.html (English: https://wiki.lckfb.com/en/tspi-rk3566/sdk-compilation/android-sdk-compilation.html) |

## docs/taishanpi-1m/low-level-dev/android-13-sdk.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, Android 13 SDK compilation: https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/android-13-sdk-compilation.html (English: https://wiki.lckfb.com/en/tspi-rk3566/sdk-compilation/android-13-sdk-compilation.html) |

## docs/taishanpi-1m/low-level-dev/openharmony-sdk.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, OpenHarmony 4.0 SDK compilation: https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/openharmony-sdk-compilation.html (English: https://wiki.lckfb.com/en/tspi-rk3566/sdk-compilation/openharmony-sdk-compilation.html) |

| Image | Source |
|---|---|
| `static/img/taishanpi-1m/low-level-dev/openharmony-sdk-1.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/sdk-compilation/openharmony-sdk-compilation/openharmony-sdk-compilation_20241025_213042.png |

## docs/taishanpi-1m/low-level-dev/openkylin-sdk.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, openKylin 2.0 SDK compilation: https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/openkylin-sdk-compilation.html |

## docs/taishanpi-1m/low-level-dev/ubuntu-22-04-build-host.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, Ubuntu 22.04 LTS compilation (community): https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-ubuntu-22-04-lts-compile.html (English: https://wiki.lckfb.com/en/tspi-rk3566/documentation/gj-ubuntu-22-04-lts-compile.html) |
| repo `formatter` error (transcribed from wiki screenshot); help.py fix article and video link (from the page script) | https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-ubuntu-22-04-lts-compile.html |
| help.py fix | https://blog.csdn.net/qq_33544860/article/details/135284097 |
| mksquashfs fix | https://blog.csdn.net/weixin_37933648/article/details/131461406 |
| Video | https://www.bilibili.com/video/BV1mx4y187XT/ |

## docs/taishanpi-1m/low-level-dev/android-build-8gb-ram.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, Compile Android firmware with 8 GB of RAM (community): https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-8g-memory-compiling-android-firmware.html (English: https://wiki.lckfb.com/en/tspi-rk3566/documentation/gj-8g-memory-compiling-android-firmware.html) |
| Swap output `swapon -s` and 31G swap (transcribed from the wiki screenshots) | https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-8g-memory-compiling-android-firmware.html |

## docs/taishanpi-1m/low-level-dev/driver-video-tutorials.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, Driver development video tutorial (community): https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-tspi-driver-video-tutorial.html (English: https://wiki.lckfb.com/en/tspi-rk3566/documentation/gj-tspi-driver-video-tutorial.html) |

## docs/taishanpi-1m/low-level-dev/miniloader-update.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, TaishanPi MiniLoaderAll.bin update: https://wiki.lckfb.com/zh-hans/tspi-rk3566/question/miniLoader.html |

## docs/taishanpi-1m/low-level-dev/backup-system-image.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, Extract the on-board system image: https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/extraction-board-system.html |

### Left out of docs/taishanpi-1m/low-level-dev/docker-build-host.md (sources disagree)

| Item | Conflict |
|---|---|
| Dockerfile line that rewrites the apt mirror with `sed` (and its comment) | Chinese page has `s@http://.\*ubuntu.com@...` (https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/docker-compiling-environment.html); English mirror has `s@http://.*ubuntu.com@...` (https://wiki.lckfb.com/en/tspi-rk3566/sdk-compilation/docker-compiling-environment.html) |

### Left out of docs/taishanpi-1m/low-level-dev/linux-sdk.md (sources disagree)

| Item | Conflict |
|---|---|
| First SDK version row (2023-08-18, `tspi_linux_sdk_20230916.tar.gz`) | The update table dates the first release 2023-08-18 while its package name carries 20230916 (https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/linux-compilation.html) |
| `passwd tspi` in the Ubuntu root file system steps | The same section creates user `lckfb` with `useradd`, then sets the password of `tspi` (https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/linux-compilation.html) |

### Left out of docs/taishanpi-1m/low-level-dev/linux-sdk-kernel-6-1.md (sources disagree)

| Item | Conflict |
|---|---|
| Fallback sync command `python3 repo/rerepo sync -l -j88` | The path `repo/rerepo` contradicts the sync command `.repo/repo/repo sync -l -j88` given just before it (https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/kernel6-1-linux-compilation.html) |

### Left out of docs/taishanpi-1m/low-level-dev/android-build-8gb-ram.md (sources disagree)

| Item | Conflict |
|---|---|
| "Switch to the board branch" step | The command on the page stops at `repo forall -c` with no argument; the Ubuntu 22.04 page's screenshot shows `repo forall -c "git checkout lckfb-tspi-v1.0.0"` (https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-8g-memory-compiling-android-firmware.html, https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-ubuntu-22-04-lts-compile.html) |
| `droiddoc.go` Java heap edit | The page text says to insert `Flag(`; its screenshot shows `Flag("-J-Xmx3112m").` (https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-8g-memory-compiling-android-firmware.html) |

### Left out of docs/taishanpi-1m/low-level-dev/openharmony-sdk.md (sources disagree)

| Item | Conflict |
|---|---|
| Functions of header pins 33 and 35 | The OpenHarmony pin table lists `PWM8_M0` on both pin 33 (GPIO3_B1) and pin 35 (GPIO3_B2) (https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/openharmony-sdk-compilation.html) |

### Left out of docs/taishanpi-1m/low-level-dev/ubuntu-22-04-build-host.md (sources disagree)

| Item | Conflict |
|---|---|
| Python version to switch to for repo checkout | This page says Python 2.6 (https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-ubuntu-22-04-lts-compile.html); the SDK pages install and switch to Python 2.7 (https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/linux-compilation.html) |

### Left out of docs/taishanpi-1m/low-level-dev/virtualbox-build-host.md (sources disagree)

| Item | Conflict |
|---|---|
| Two-adapter network setup | The page first describes two network adapters, then marks that setup as withdrawn in favour of one bridged adapter (https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/virtualBox-ubuntu-compiling-environment.html) |

### Left out of docs/taishanpi-1m/low-level-dev/android-13-sdk.md (vendor scripts linked, not copied)

| Item | Reason |
|---|---|
| Full source of `extract_sdk.sh` and `tspi-sdk-init.sh` (about 820 lines with Chinese comments and messages) | Long vendor scripts are linked, not copied (AGENTS.md rule 8); the page links https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/android-13-sdk-compilation.html and summarizes what each script does from its source there |

### Left out of docs/taishanpi-1m/low-level-dev/linux-sdk.md (code checked)

| Item | Conflict |
|---|---|
| Alternative clean command `SDK$rm -rf /buildroot/output/rockchip_rk3566/build/qlayer-1.0` | The package is `qplayer` in the commands above it; the directory name `qlayer-1.0` and the leading `/` cannot be confirmed from the page (https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/linux-compilation.html) |
| Bare `wifi` line in the package list | Not a command; the page gives no correct form (https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/linux-compilation.html) |

### Left out of docs/taishanpi-1m/low-level-dev/backup-system-image.md (code checked)

| Item | Conflict |
|---|---|
| `rsync -version` | Not a valid rsync version option (`--version`); the page gives no other form (https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/extraction-board-system.html) |

### Left out of docs/taishanpi-1m/low-level-dev/openkylin-sdk.md (time-dependent or untranslatable)

| Item | Reason |
|---|---|
| Reason for checking out commits 7ff84ba7... and b57223f5... ("the TaishanPi kernel on GitHub has a problem that next month's release will fix") and "configuration 5 is a known issue" | Time-dependent claims (AGENTS.md rule 9) (https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/openkylin-sdk-compilation.html) |
| `ls -l *.img` output of the built image | Output in a Chinese locale; the step stands without it |

### Left out of docs/taishanpi-1m/low-level-dev/miniloader-update.md and driver-video-tutorials.md (time-dependent)

| Item | Reason |
|---|---|
| "A new SDK will be uploaded soon" (https://wiki.lckfb.com/zh-hans/tspi-rk3566/question/miniLoader.html); "the series is still being updated" (https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-tspi-driver-video-tutorial.html) | Time-dependent claims (AGENTS.md rule 9) |

### Link check (2026-12-03)

| URL | Result |
|---|---|
| https://blog.csdn.net/qq_33544860/article/details/135284097, https://blog.csdn.net/weixin_37933648/article/details/131461406 | HTTP 521 with a JavaScript bot challenge page: bot wall, treated as alive |
| https://gitee.com/openharmony/docs/blob/master/zh-cn/release-notes/OpenHarmony-v4.0-release.md | HTTP 405 with a bot challenge script: bot wall, treated as alive |
| https://mirrors.ustc.edu.cn/ubuntu-releases/ | 403 without a browser user agent, 200 with one |
| LCKFB wiki pages, https://www.microsoft.com/store/productId/9N0DX20HK701?ocid=pdpshare | Timed out at 30 s; 200 (wiki) and 302 redirect (Microsoft Store) on retry with 90 s. All other links: 200 |

## docs/taishanpi-1m/other-systems/index.md

| Fact | Source |
|---|---|
| Page purpose and links | LCKFB wiki, 系统使用手册: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/ (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/) |
| Image folders Ubuntu, Debian, Buildroot, Android under 第06章 | LCKFB wiki, 资料下载中心: https://wiki.lckfb.com/zh-hans/tspi-rk3566/download-center.html |
| Android 11 | LCKFB wiki, Android系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html |
| Android does not boot from microSD | LCKFB wiki, 镜像烧录教程: https://wiki.lckfb.com/zh-hans/tspi-rk3566/img-download/img-download.html |

## docs/taishanpi-1m/other-systems/buildroot/index.md

| Fact | Source |
|---|---|
| Whole page (requirements, image path, connecting, system status commands and outputs) | LCKFB wiki, Buildroot系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/buildroot-system-usage.html) |
| Code fix: `ls /sys/class/devfreq/s /sys/class/devfreq/fde40000.npu` shown as `ls /sys/class/devfreq/fde40000.npu` | same page: the output lists only the fde40000.npu node, and the GPU step uses `ls /sys/class/devfreq/fde60000.gpu` |

### Left out of docs/taishanpi-1m/other-systems/buildroot/index.md (sources disagree)

| Item | Conflict |
|---|---|
| Image to flash in the preparation list | Wiki preparation list (https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html) says the Android firmware; the flashing step on the same page says the Buildroot image hdmi_20230915_update.img |
| Governor check after setting the NPU governor | Wiki (https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html) sets fde40000.npu/governor, then checks with cat fde60000.gpu/governor (the GPU node) |
| Supply current (5 V 2.5 A adapter, about 500 mA from a PC port, 12 V 2 A external adapter) | Wiki Buildroot and Android pages (https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html, https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html) say 5 V 2.5 A; other LCKFB pages for the board say 5 V 3 A. All current values dropped site-wide |

## docs/taishanpi-1m/other-systems/android/index.md

| Fact | Source |
|---|---|
| Whole page (requirements, image paths, ADB, system status, panel parameter update and parameter file) | LCKFB wiki, Android系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/android-system-usage.html) |
| Android does not boot from microSD | LCKFB wiki, 镜像烧录教程: https://wiki.lckfb.com/zh-hans/tspi-rk3566/img-download/img-download.html |

### Left out of docs/taishanpi-1m/other-systems/android/index.md (sources disagree)

| Item | Conflict |
|---|---|
| NPU temperature (thermal_zone1, 40 °C) | Wiki (https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html) reads the NPU temperature from thermal_zone1; the same page lists thermal_zone1 as gpu-thermal |
| Supply current | as for buildroot/index.md |

## docs/taishanpi-1m/getting-started/interfaces/power.md

| Fact | Source |
|---|---|
| Whole page | LCKFB wiki, Buildroot系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/buildroot-system-usage.html); Android系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/android-system-usage.html) |

### Left out of docs/taishanpi-1m/getting-started/interfaces/power.md (sources disagree)

| Item | Conflict |
|---|---|
| USB-C supply current, PC port current, external adapter current | Wiki Buildroot/Android pages (https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html, https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html) say 5 V 2.5 A for USB-C and 12 V 2 A external; other LCKFB sources for the board say 5 V 3 A |

## docs/taishanpi-1m/getting-started/interfaces/buttons.md

| Fact | Source |
|---|---|
| Whole page | LCKFB wiki, Buildroot系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/buildroot-system-usage.html); Android系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/android-system-usage.html) |

## docs/taishanpi-1m/getting-started/interfaces/led.md

| Fact | Source |
|---|---|
| Whole page | LCKFB wiki, Buildroot系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/buildroot-system-usage.html); Android系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/android-system-usage.html) |
| RGB LED part link | https://item.szlcsc.com/347869.html (linked from the wiki; LCSC product pages return HTTP 405 to scripted requests (bot protection), treated as alive (checked 2026-12-03)) |

## docs/taishanpi-1m/getting-started/interfaces/usb.md

| Fact | Source |
|---|---|
| Whole page | LCKFB wiki, Buildroot系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/buildroot-system-usage.html); Android系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/android-system-usage.html) |

## docs/taishanpi-1m/getting-started/interfaces/wifi-bluetooth.md

| Fact | Source |
|---|---|
| Whole page | LCKFB wiki, Buildroot系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/buildroot-system-usage.html); Android系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/android-system-usage.html) |
| AP6212 part link | https://item.szlcsc.com/2941698.html (linked from the wiki; LCSC product pages return HTTP 405 to scripted requests (bot protection), treated as alive (checked 2026-12-03)) |
| Placeholders your-wifi-name, your-wifi-password | replace the wiki author's own network name and password in the config and wifi_start.sh examples |

## docs/taishanpi-1m/getting-started/interfaces/hdmi.md

| Fact | Source |
|---|---|
| Whole page | LCKFB wiki, Buildroot系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/buildroot-system-usage.html); Android系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/android-system-usage.html) |

## docs/taishanpi-1m/getting-started/interfaces/edp.md

| Fact | Source |
|---|---|
| Whole page | LCKFB wiki, Buildroot系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/buildroot-system-usage.html); Android系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/android-system-usage.html) |

| Image | Source |
|---|---|
| `static/img/taishanpi-1m/other-systems/buildroot-2.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_183323.png |

## docs/taishanpi-1m/getting-started/interfaces/mipi-dsi.md

| Fact | Source |
|---|---|
| Whole page | LCKFB wiki, Buildroot系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/buildroot-system-usage.html); Android系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/android-system-usage.html) |
| 10.1 inch panel part link | https://item.szlcsc.com/43215251.html (linked from the wiki; LCSC product pages return HTTP 405 to scripted requests (bot protection), treated as alive (checked 2026-12-03)) |

| Image | Source |
|---|---|
| `static/img/taishanpi-1m/other-systems/buildroot-3.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_202829.png |

### Left out of docs/taishanpi-1m/getting-started/interfaces/mipi-dsi.md (sources disagree)

| Item | Conflict |
|---|---|
| Screen size named for the Android MIPI panel image | Wiki (https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html) calls it the "8寸屏幕固件"; the section is the 10.1 inch panel and the file is LCKFB-TSPI-10.1inch-MIPI-TP_20241024.img |

## docs/taishanpi-1m/getting-started/interfaces/audio.md

| Fact | Source |
|---|---|
| Whole page | LCKFB wiki, Buildroot系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/buildroot-system-usage.html); Android系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/android-system-usage.html) |

## docs/taishanpi-1m/getting-started/interfaces/camera.md

| Fact | Source |
|---|---|
| Whole page | LCKFB wiki, Buildroot系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/buildroot-system-usage.html); Android系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/android-system-usage.html) |

| Image | Source |
|---|---|
| `static/img/taishanpi-1m/other-systems/buildroot-4.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_070743.png |

## docs/taishanpi-1m/getting-started/interfaces/microsd.md

| Fact | Source |
|---|---|
| Whole page | LCKFB wiki, Buildroot系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/buildroot-system-usage.html); Android系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/android-system-usage.html) |

## docs/taishanpi-1m/getting-started/interfaces/4g.md

| Fact | Source |
|---|---|
| Whole page | LCKFB wiki, Buildroot系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/buildroot-system-usage.html); Android系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/android-system-usage.html) |

## docs/taishanpi-1m/getting-started/interfaces/rtc.md

| Fact | Source |
|---|---|
| Whole page | LCKFB wiki, Buildroot系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/buildroot-system-usage.html); Android系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/android-system-usage.html) |
| RTC battery part link | https://item.szlcsc.com/5782992.html (linked from the wiki; LCSC product pages return HTTP 405 to scripted requests (bot protection), treated as alive (checked 2026-12-03)) |
| Code fix: `date -s "2023-09-022 22:22:33"` shown as `date -s "2023-09-22 22:22:33"` | same page: the command's output reads Fri Sep 22 22:22:33 UTC 2023 |

## docs/taishanpi-1m/getting-started/interfaces/gpio.md

| Fact | Source |
|---|---|
| Whole page | LCKFB wiki, Buildroot系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/buildroot-system-usage.html); Android系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/android-system-usage.html) |
| Wiring tables (UART3, IR, I2C, SPI, PWM pins and logic analyzer channels) | transcribed from table images on the Buildroot wiki page: https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_085326.png (UART3), https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_234901.png (IR), https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_040912.png (I2C), https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_191924.png (SPI), https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_020824.png (PWM) |
| IRM-56384 part link | https://item.szlcsc.com/73157.html (linked from the wiki; LCSC product pages return HTTP 405 to scripted requests (bot protection), treated as alive (checked 2026-12-03)) |
| Code fixes: `echo 15> .../unexport`, `echo 1000000000> .../period`, `echo 500000000> .../duty_cycle` shown with a space before `>` | same page: the other lines of the same sequences use `echo N > file` |
| Code fix: `find . -name "pwm"` run at `/` shown as `find / -name "pwm"` | same page: the prompt shows the command run in / and the results start with ./sys |
| Prompts and `su` removed from the shared command blocks; `su` stated for Android only | the Buildroot wiki page shows these tests with the Android prompt and su; the Buildroot shell runs as root (root@RK356X prompt on the same page) |

| Image | Source |
|---|---|
| `static/img/taishanpi-1m/other-systems/buildroot-5.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_212256.png |
| `static/img/taishanpi-1m/other-systems/buildroot-6.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_001250.png |
| `static/img/taishanpi-1m/other-systems/buildroot-7.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_063423.png |
| `static/img/taishanpi-1m/other-systems/buildroot-8.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_095251.png |
| `static/img/taishanpi-1m/other-systems/buildroot-9.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_010844.png |
| `static/img/taishanpi-1m/other-systems/buildroot-10.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_233754.png |
| `static/img/taishanpi-1m/other-systems/buildroot-11.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_193416.png |
| `static/img/taishanpi-1m/other-systems/buildroot-12.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_130704.png |
| `static/img/taishanpi-1m/other-systems/buildroot-13.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_225541.png |

Note: images 6 to 8 are cropped to remove a Chinese caption under the drawing.

### Left out of docs/taishanpi-1m/getting-started/interfaces/gpio.md (sources disagree)

| Item | Conflict |
|---|---|
| UART3 header pin numbers | Wiki Buildroot text (https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html) says pins 8 and 9 in one place, 9 and 10 in another; Android text (https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html) says 8 and 9; the wiring table (https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_085326.png) lists pin 9 as UART3_RX_M1; the header schematic (https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_031427.png) shows UART3_TX_M1 on pin 8, UART3_RX_M1 on pin 10, pin 9 GND |
| Signal name of header pin 5 (I2C test) | Wiki wiring table (https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_040912.png) says I2C2_SDA_M0; header schematic (https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_212256.png) says I2C2_SCL_M0 |
| Names of the three PWM test channels | Wiki text calls them PWM8, PWM9, PWM10; its own device list and wiring table give pwm8, pwm9 and pwm14 |
| Statement that the tests run on Buildroot, Ubuntu and Debian | Buildroot wiki page asks for a Buildroot/Ubuntu/Debian image but shows the GPIO, UART, I2C, SPI and PWM tests in an Android shell with an Android /dev listing |

## docs/taishanpi-1m/app-development/adb.md

| Fact | Source |
|---|---|
| Whole page (install, PATH setup, commands, outputs; tool-use index folded in) | LCKFB wiki, ADB安装与使用教程: https://wiki.lckfb.com/zh-hans/tspi-rk3566/tool-use/adb-install-use.html (English: https://wiki.lckfb.com/en/tspi-rk3566/tool-use/adb-install-use.html); index: https://wiki.lckfb.com/zh-hans/tspi-rk3566/tool-use/ |
| ADB online documentation link | https://android.googlesource.com/platform/packages/modules/adb/+/refs/heads/master/docs/user/adb.1.md (printed by adb help on the wiki page; HTTP 200, checked 2026-12-03) |

### Left out of docs/taishanpi-1m/app-development/adb.md (sources disagree)

| Item | Conflict |
|---|---|
| ADB package file name and version | ADB page (https://wiki.lckfb.com/zh-hans/tspi-rk3566/tool-use/adb-install-use.html) says platform-tools_r33.0.3-windows.zip; download center (https://wiki.lckfb.com/zh-hans/tspi-rk3566/download-center.html) lists platform-tools_r33.0.3-linux.zip |
| `adb dmesg` command | ADB page gives `adb dmesg`; the adb help output on the same page has no dmesg command (the page's shell example runs dmesg inside adb shell, which is kept) |

## docs/taishanpi-1m/app-development/scrcpy.md

| Fact | Source |
|---|---|
| Whole page (features, requirements, download path, console output) | LCKFB wiki, Scrcpy同屏工具使用手册: https://wiki.lckfb.com/zh-hans/tspi-rk3566/tool-use/scrcpy-tool-use.html (English: https://wiki.lckfb.com/en/tspi-rk3566/tool-use/scrcpy-tool-use.html) |
| Shortcut table | transcribed from the table image on the same page: https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/tool-use/scrcpy-tool-use/scrcpy-tool-use_20240829_193437.png |
| scrcpy project and releases | https://github.com/Genymobile/scrcpy (linked from the wiki; HTTP 200, checked 2026-12-03) |

## docs/taishanpi-1m/app-development/usb-rndis-network.md

| Fact | Source |
|---|---|
| Whole page (defconfig patch, board versions, steps, commands) | LCKFB wiki, USB共享网络教程【RNDIS】: https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/usb-share-network-rndis.html (no English page) |
| File names in the RNDIS folder | cloud drive screenshot on the same page: https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/documentation/usb-share-network-rndis/usb-share-network-rndis_20241115_183509.png |
| Kernel-only update steps in RKDevTool | animation on the same page: https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/documentation/usb-share-network-rndis/usb-share-network-rndis_20241115_183445.gif |
| Windows Internet Connection Sharing steps | animation on the same page: https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/documentation/usb-share-network-rndis/usb-share-network-rndis_20241115_183814.gif |
| Cfg file is the flashing tool configuration | LCKFB wiki, 资料下载中心: https://wiki.lckfb.com/zh-hans/tspi-rk3566/download-center.html |

### Left out of docs/taishanpi-1m/app-development/usb-rndis-network.md (sources disagree)

| Item | Conflict |
|---|---|
| Cloud drive chapter of the RNDIS folder | Wiki text (https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/usb-share-network-rndis.html) says 第07章.【立创·泰山派】系统镜像; its screenshot (.../usb-share-network-rndis_20241115_183509.png) and the download center show system images under 第06章 |

## docs/taishanpi-1m/app-development/c-cpp-programs.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, Running C and C++ programs: https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-run-c-c-plus-program.html (English: https://wiki.lckfb.com/en/tspi-rk3566/documentation/gj-run-c-c-plus-program.html) |
| `hello.c` source (transcribed from the wiki's screen recording) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/documentation/gj-run-c-c-plus-program/gj-run-c-c-plus-program_20240830_101157.gif |
| The x86 run error (from the wiki's terminal screenshot) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/documentation/gj-run-c-c-plus-program/gj-run-c-c-plus-program_20240830_073835.png |

## docs/taishanpi-1m/app-development/sqlite3.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, SQLite3 database environment setup: https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/sqlite3-database-environment-setup.html (English: https://wiki.lckfb.com/en/tspi-rk3566/documentation/sqlite3-database-environment-setup.html) |

## docs/taishanpi-1m/app-development/spi-to-can.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, SPI to CAN: https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/spi-to-can.html (English: https://wiki.lckfb.com/en/tspi-rk3566/documentation/spi-to-can.html) |
| Header pin numbers (wiki pin diagram) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/documentation/spi-to-can/spi-to-can_20240830_045210.png |
| `cansend` command (wiki terminal screenshot) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/documentation/spi-to-can/spi-to-can_20240830_075908.png |

## docs/taishanpi-1m/app-development/ssd1315-oled.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, 0.96-inch OLED monochrome module porting: https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-ssd1315-oled-module.html (English: https://wiki.lckfb.com/en/tspi-rk3566/documentation/gj-ssd1315-oled-module.html) |
| Wiring table, header pin numbers (wiki wiring diagram) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/documentation/gj-ssd1315-oled-module/gj-ssd1315-oled-module_20240830_094856.png |

| Image | Source |
|---|---|
| `static/img/taishanpi-1m/app-development/ssd1315-oled-1.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/documentation/gj-ssd1315-oled-module/gj-ssd1315-oled-module_20240830_160910.png (cropped) |

## docs/taishanpi-1m/app-development/qt5.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, Qt5 porting: https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/transplant-qt5.html (English: https://wiki.lckfb.com/en/tspi-rk3566/documentation/transplant-qt5.html) |

## docs/taishanpi-1m/app-development/buildroot-qt.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, RK3566 configuration for Buildroot with Qt: https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-rk3566-buildroot-add-qt.html (English: https://wiki.lckfb.com/en/tspi-rk3566/documentation/gj-rk3566-buildroot-add-qt.html) |

## docs/taishanpi-1m/app-development/buildroot-ffmpeg.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, Adding FFmpeg to Buildroot: https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/buildroot-add-ffmpeg.html (English: https://wiki.lckfb.com/en/tspi-rk3566/documentation/buildroot-add-ffmpeg.html) |

## docs/taishanpi-1m/app-development/opencv-ubuntu.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, Install OpenCV on Ubuntu: https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-ubuntu-install-opencv.html (English: https://wiki.lckfb.com/en/tspi-rk3566/documentation/gj-ubuntu-install-opencv.html) |

## docs/taishanpi-1m/app-development/opencv-from-raspberry-pi.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, Porting Raspberry Pi system to run OpenCV: https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-porting-raspberrypi-to-opencv.html (English: https://wiki.lckfb.com/en/tspi-rk3566/documentation/gj-porting-raspberrypi-to-opencv.html) |

## docs/taishanpi-1m/app-development/opencv-face-recognition.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, OpenCV face recognition: https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-opencv-face-recognition.html (English: https://wiki.lckfb.com/en/tspi-rk3566/documentation/gj-opencv-face-recognition.html) |

## docs/taishanpi-1m/app-development/opencv-face-recognition-lbph.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, OpenCV face recognition: Haar cascade + LBP: https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-opencv-face-recognition-haar-lpbh.html (English: https://wiki.lckfb.com/en/tspi-rk3566/documentation/gj-opencv-face-recognition-haar-lpbh.html) |

## docs/taishanpi-1m/app-development/npu.md

| Fact | Source |
|---|---|
| Section "Armbian (vendor kernel)" | moved unchanged from docs/taishanpi-1m/armbian/index.md#using-the-npu; its existing SOURCES.md rows must be re-headed to this page |
| Section "RKNN MobileNetV3 example": the repository link | LCKFB wiki, RKNN_MobileNetV3 usage: https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-rknn-mobilenet-v3-use.html (English: https://wiki.lckfb.com/en/tspi-rk3566/documentation/gj-rknn-mobilenet-v3-use.html) |
| What the repository does, Debian 10 recommendation, Ubuntu bugs, quantization accuracy loss | https://github.com/MrHarsh10/tspi_-RKNN_MobileNetV3 (README.md) |

### Left out of docs/taishanpi-1m/app-development/c-cpp-programs.md (sources disagree)

| Item | Conflict |
|---|---|
| File name in the C++ compile command | wiki text: `sudo aarch64-linux-gnu-g++ hello.c` (https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-run-c-c-plus-program.html); wiki screenshot: `sudo aarch64-linux-gnu-g++ hello.cpp` (https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/documentation/gj-run-c-c-plus-program/gj-run-c-c-plus-program_20240830_115853.png) |

### Left out of docs/taishanpi-1m/app-development/ssd1315-oled.md (sources disagree)

| Item | Conflict |
|---|---|
| Display resolution | wiki spec list: 128 x 64; wiki code: `SSD1306_I2C(128, 32, i2c)` (https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-ssd1315-oled-module.html) |

### Left out of docs/taishanpi-1m/app-development/spi-to-can.md (sources disagree)

| Item | Conflict |
|---|---|
| Data received in the candump test | wiki text: `01234567` (https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/spi-to-can.html); wiki screenshot: `00 01 02 03 04 05 06 07` (https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/documentation/spi-to-can/spi-to-can_20240830_224248.png) |
| Name of the driver file on the cloud drive | wiki: `cmp251x.c` (heading and download label) and `mcp251x.c` (body), https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/spi-to-can.html |

### Left out of docs/taishanpi-1m/app-development/qt5.md (sources disagree)

| Item | Conflict |
|---|---|
| Toolchain archive name and its `tar` command | wiki text: `gcc-linaro-7.5.0-2019.12-x86_64_aarch64-linux-gnu.tar.xz`; wiki command unpacks `...aarch64-linux-gnu.tar` (https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/transplant-qt5.html) |
| Location of `qt5base-5.15.2` | wiki section 6: `/buildroot/output/build`; wiki sections 9 and gj-rk3566-buildroot-add-qt: `buildroot/output/rockchip_rk3566/build/qt5base-5.15.2` (https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/transplant-qt5.html, https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-rk3566-buildroot-add-qt.html) |

### Left out of docs/taishanpi-1m/app-development/opencv-face-recognition.md (sources disagree)

| Item | Conflict |
|---|---|
| OpenCV version | wiki: OpenCV 4.5.2; library names it lists: `libopencv_world.so.405`, `libopencv_world.so.4.5.5` (https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-opencv-face-recognition.html) |
| Build-time Wi-Fi config path | wiki: `/buildroot/output/rockchip_rk3566/target/etc/wpa_supplicant.con`; its script and text use `/etc/wpa_supplicant.conf` (https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-opencv-face-recognition.html) |

### Left out of docs/taishanpi-1m/app-development/opencv-face-recognition-lbph.md (sources disagree)

| Item | Conflict |
|---|---|
| Name of the feature extraction algorithm (and in the page title) | zh wiki: "LPBH" (https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-opencv-face-recognition-haar-lpbh.html); en wiki: "LBP" (https://wiki.lckfb.com/en/tspi-rk3566/documentation/gj-opencv-face-recognition-haar-lpbh.html) |
| Build directory name | wiki: `mkdir bulid` while calling it the build directory (https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-opencv-face-recognition-haar-lpbh.html) |
| Number of files to download | wiki: "四个文件", lists three archives (https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-opencv-face-recognition-haar-lpbh.html) |

### Left out of docs/taishanpi-1m/app-development/opencv-face-recognition-lbph.md (dead link)

| Item | Reason |
|---|---|
| Application source, prebuilt `face-test`, prebuilt Qt/OpenCV/font archives, the "Quick start" section and every step that used them | https://gitee.com/LJ96324/rk3566 returns 404 (checked 2026-12-03); the author's Gitee account (https://gitee.com/LJ96324) has no replacement repository |
| `sudo apt install build-essential libgtk2.0-dev ... libjpeg.dev libtiff4.dev ... libjasper-dev` | package names `libjpeg.dev` and `libtiff4.dev` are not certain from the wiki page (https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-opencv-face-recognition-haar-lpbh.html); snippet left out, the page points to the linked guides |

### Left out of docs/taishanpi-1m/app-development/opencv-face-recognition.md (unclear)

| Item | Reason |
|---|---|
| Path `opencv_contrib/module/face` (now "the `face` module of opencv_contrib") | the opencv_contrib repository has no `module` directory (it is `modules`), correct form not stated on the wiki page (https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-opencv-face-recognition.html) |

### Code fixes and link replacements (follow-up 2)

| Page | Change | Basis |
|---|---|---|
| opencv-face-recognition.md | `INCLUDEPATH += />home/...` -> `/home/...` | the same path is written `/home/book/for_arm/...` twice on the same wiki page (https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-opencv-face-recognition.html) |
| opencv-face-recognition-lbph.md | `rm -rf /dev/video\*` -> `rm -rf /dev/video*` | the same wiki page says the step deletes all of the board's video nodes (https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-opencv-face-recognition-haar-lpbh.html) |
| buildroot-ffmpeg.md | `git clone https://gitclone.com/github.com/nyanmisaka/ffmpeg-rockchip.git` -> `git clone https://github.com/nyanmisaka/ffmpeg-rockchip.git` | gitclone.com mirror returns 502; it mirrors https://github.com/nyanmisaka/ffmpeg-rockchip (200) |
| buildroot-ffmpeg.md (EN only) | the two `autoConfig.sh` scripts shortened: Chinese progress messages and error checks removed, comments translated; full scripts stay on the wiki and in the zh page | https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/buildroot-add-ffmpeg.html |
| several EN pages | Chinese code comments and program messages translated (sqlite3, ssd1315-oled, opencv-ubuntu, spi-to-can DTS comment `jingzhenpinlv` = crystal frequency); Chinese link titles replaced by English descriptions; Chinese menuconfig note block in buildroot-qt removed (its content is in the English text) | wiki pages as above |

Links not verifiable by script: blog.csdn.net articles answer 521 to curl (blog.csdn.net root answers 200, so treated as bot blocking, kept); opencv.org/releases answers 403 to curl (kept).

## docs/taishanpi-1m/app-development/projects/linux-phone/index.md

| Fact | Source |
|---|---|
| Whole page (project description, contents, video link) | LCKFB wiki, 【胖妞手机】实战项目资料: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/ (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/) |
| System overview table (parts and connections) | block diagram on the same wiki page: https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/index/index_20240830_154230.png |

### Left out of docs/taishanpi-1m/app-development/projects/linux-phone/index.md

| Item | Reason |
|---|---|
| Photo of two finished phones (was `phone-project-2.webp`, from https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/index/index_20240830_154127.png) | staged product shot (AGENTS.md rule 7); image deleted |
| Block diagram image | Chinese labels; content given as a table |

## docs/taishanpi-1m/app-development/projects/linux-phone/environment-setup.md

| Fact | Source |
|---|---|
| Whole page (PC requirements, VM options, SSH, Samba commands and config) | LCKFB wiki, 第一部分：环境搭建: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/programming-environment-setup.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/programming-environment-setup.html) |
| VMware Workstation link | the wiki's link https://www.vmware.com/products/workstation-pro/workstation-pro-evaluation.html now redirects to https://www.vmware.com/products/desktop-hypervisor/workstation-and-fusion (checked 2026-12-03); the page links the target |

| Code change | Basis |
|---|---|
| Comment in the `ssh start` block translated; the Chinese line "安装完成后执行" inside the Samba install block moved to prose, `samba -V` in its own block | same wiki page; text, not code |

## docs/taishanpi-1m/app-development/projects/linux-phone/sdk-build.md

| Fact | Source |
|---|---|
| Whole page (Linux board config, Buildroot, Debian, kernel builds, flashing, Android 11 SDK, module build) | LCKFB wiki, 第二部分：SDK编译: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/sdk-compile.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/sdk-compile.html) |
| Getting, unpacking and syncing the Linux SDK, its build dependencies and the Debian mirror fix: pointers only | docs/taishanpi-1m/low-level-dev/linux-sdk.md (LCKFB wiki: https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/linux-compilation.html) |

| Code change | Basis |
|---|---|
| `$设置 python2.7` / `$设置 python3.6` lines become `# set python2.7` / `# set python3.6`; the Makefile comment translated (en page only) | translation |

### Left out of docs/taishanpi-1m/app-development/projects/linux-phone/sdk-build.md (sources disagree)

| Item | Conflict |
|---|---|
| Linux SDK package `tspi_linux_sdk_repo_20240131.tar.gz` (file list, md5 `a30f1d0fdb97ca994a82689fa26ba429`, tar command, directory listing) and its download, verify, unpack and sync steps; replaced by a pointer to low-level-dev/linux-sdk.md | wiki https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/sdk-compile.html uses the 20240131 package; the site keeps only `tspi_linux_sdk_repo_20261116.tar.gz` (docs/taishanpi-1m/low-level-dev/linux-sdk.md, from https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/linux-compilation.html) |
| Prefetched `buildroot_dl_4c7c9df616fb.tar.gz` and its replace step | belongs to the 20240131 package; linux-sdk.md (20261116 package) does not use it |
| Linux build dependency list | the 20261116 package adds `time` (linux-sdk.md); now points to linux-sdk.md |
| Debian mirror fix (`mirrors.163.com` options in `buster-desktop-arm64`) | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/sdk-compile.html switches to 163; linux-sdk.md says the 163 and other mirrors return 404 for Debian 10 and the 20261116 package has the fix built in; now points to linux-sdk.md#fix-for-older-sdk-packages |
| Linux config file name | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/sdk-compile.html calls it `Tspi_linux_config.cfg` in the info block and `Tspi_Linux_config.cfg` in the drive path; page now names only the folder |
| Android SDK folder name `【【SDK】Android` | doubled bracket in https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/sdk-compile.html (obvious typo); page now says "the Android SDK folder" |

## docs/taishanpi-1m/app-development/projects/linux-phone/linux-commands.md

| Fact | Source |
|---|---|
| Whole page (commands, options, Git, patches) | LCKFB wiki, 第三部分：Linux常用命令: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/linux-common-commands.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/linux-common-commands.html) |

| Code change | Basis |
|---|---|
| `ls -lh组合选项，` becomes `ls -lh` | the same wiki page names the command as "ls -lh组合选项" (the `ls -lh` combined option) |
| `sudo filenam.txt` becomes `sudo vim filename.txt` | the same page opens files with `vim filename.txt`, says to put sudo in front for root files, and uses `sudo vim /etc/apt/sources.list` |
| Chinese placeholders translated (`[选项/可为空]` -> `[options]`, `你的用户名` -> `your-name`, etc.); `压缩：`/`解压缩：` prefixes moved to prose | translation |

### Left out of docs/taishanpi-1m/app-development/projects/linux-phone/linux-commands.md

| Item | Reason |
|---|---|
| Link "Linux命令大全 (linuxcool.com)" https://www.linuxcool.com/ | dead: HTTPS refuses connections, HTTP serves the Apache default page (checked 2026-12-03) |

## docs/taishanpi-1m/app-development/projects/linux-phone/device-tree/index.md

| Fact | Source |
|---|---|
| Whole page (file structure, TaishanPi device tree files, dtc usage, commands, paths) | LCKFB wiki, 4. Linux设备树: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/device-tree.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/device-tree.html) |
| Video lesson link | https://www.bilibili.com/video/BV1ax4y1C7x3/ (linked from the wiki page) |

| Image | Source |
|---|---|
| `static/img/taishanpi-1m/projects/linux-phone/device-tree-1.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/device-tree/device-tree_20240830_212715.png |

## docs/taishanpi-1m/app-development/projects/linux-phone/device-tree/syntax.md

| Fact | Source |
|---|---|
| Whole page (syntax, nodes, labels, aliases, properties, code examples, exercises) | LCKFB wiki, 4. Linux设备树: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/device-tree.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/device-tree.html) |
| Code fix: ASCII comma in `compatible = "rockchip_headset", "rockchip_headset2";` (wiki listing has a full-width `，`) | same wiki page, property table example `compatible = "lckfb,tspi-v10", "rockchip,rk3566";`: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/device-tree.html |
| Code fix: opening `/*` added to the comment in `cpu@0` of the `reg` example (wiki listing lacks it) | same wiki page, same listing: the `ethernet@fe010000` comment opens with `/*` and both close with `*/`: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/device-tree.html |
| English code comments and placeholders | translated from the Chinese comments of the wiki listings: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/device-tree.html |

Links checked 2026-12-03: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/device-tree.html (200), https://www.bilibili.com/video/BV1ax4y1C7x3/ (200). No dead links.

## docs/taishanpi-1m/app-development/projects/linux-phone/screen-bring-up/index.md

| Fact | Source |
|---|---|
| Whole page (timing terms, interface limits, HDMI device tree switch) | LCKFB wiki, 第五部分：屏幕选型与调试: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html) |

### Left out of docs/taishanpi-1m/app-development/projects/linux-phone/screen-bring-up/index.md (sources disagree)

| Item | Conflict |
|---|---|
| Camera model in the `tspi-rk3566-user-v10-linux.dts` code comment (comment now reads "[on/off] camera" in English, "【开/关】摄像头" in Chinese) | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html: one listing's comment says ov5695, the others say ov5659 |

## docs/taishanpi-1m/app-development/projects/linux-phone/screen-bring-up/edp.md

| Fact | Source |
|---|---|
| Whole page (eDP pinout, example panel, device tree, timings, symptoms) | LCKFB wiki, 第五部分：屏幕选型与调试: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html) |
| eDP interface summary (1 eDP 1.3, 4 lanes 2.7 Gbps, PSR, 2560x1600@60Hz) | datasheet excerpt shown on the same wiki page |

### Left out of docs/taishanpi-1m/app-development/projects/linux-phone/screen-bring-up/edp.md (sources disagree)

| Item | Conflict |
|---|---|
| "Ver Blanking = 22" and the mapping `vback-porch` = Ver Blanking | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html maps Ver Blanking (22) to `vback-porch` but its own device tree sets `vback-porch = <32>` |
| Camera model in the `tspi-rk3566-user-v10-linux.dts` code comment | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html: ov5695 in one listing, ov5659 in others |

## docs/taishanpi-1m/app-development/projects/linux-phone/screen-bring-up/mipi.md

| Fact | Source |
|---|---|
| Whole page (MIPI pinout, lanes, backlight current, DSI device tree, sequence format) | LCKFB wiki, 第五部分：屏幕选型与调试: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html) |
| MIPI DSI TX summary (2 channels, 4 lanes, 2.5 Gbps, 1920x1080 / 2560x1440@60Hz) | RK3566 datasheet excerpt shown on the same wiki page |

| Image | Source |
|---|---|
| `static/img/taishanpi-1m/projects/linux-phone/screen-bring-up-4.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging/screen-selection-debugging_20240902_141301.png |

### Left out of docs/taishanpi-1m/app-development/projects/linux-phone/screen-bring-up/mipi.md (dead link)

| Item | Conflict |
|---|---|
| Community adapter board link https://oshwhub.com/erzhuzi/6cun-ping-mu-zhuan-jie-ban | listed on https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html; returns 404 on 2026-12-03 (the author's profile https://oshwhub.com/erzhuzi has no project under that name to substitute); the other six adapter-board links stay |

## docs/taishanpi-1m/app-development/projects/linux-phone/screen-bring-up/mipi-panel-example.md

| Fact | Source |
|---|---|
| Whole page (example panel, vendor and converted init sequence, timings, patches, ILI9881C experiments) | LCKFB wiki, 第五部分：屏幕选型与调试: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html) |
| Panel model CC10128007-31C, 800x1280, driver IC ILI9881C; pin 29/27 voltage notes | panel datasheet excerpts shown on the same wiki page |

| Image | Source |
|---|---|
| `static/img/taishanpi-1m/projects/linux-phone/screen-bring-up-6.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging/screen-selection-debugging_20240902_082028.png |

### Left out of docs/taishanpi-1m/app-development/projects/linux-phone/screen-bring-up/mipi-panel-example.md (sources disagree)

| Item | Conflict |
|---|---|
| Claim that the seller's and the converted sequences have the same content, and the note on PAGE4 | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html: seller line `{0x21,1,{0x30}}` vs converted `15 00 02 21 09`; both listings kept verbatim |
| Camera model in the `tspi-rk3566-user-v10-linux.dts` code comment | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html: ov5695 in one listing, ov5659 in others |

### Images removed from the screen-bring-up pages (no screenshots, no product shots, no Chinese text)

| Image | Reason |
|---|---|
| `screen-bring-up-1.webp` (https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging/screen-selection-debugging_20240902_052546.png) | board render with Chinese silkscreen text |
| `screen-bring-up-2.webp` (https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging/screen-selection-debugging_20240902_060543.png) | stock product shot of HDMI adapters |
| `screen-bring-up-3.webp` (https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging/screen-selection-debugging_20240902_080742.png) | board render with a Chinese slogan |
| `screen-bring-up-5.webp` (https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging/screen-selection-debugging_20240902_195132.png) | PCB editor screenshot |

## docs/taishanpi-1m/app-development/projects/linux-phone/touch-driver/index.md

| Fact | Source |
|---|---|
| Whole page (pin order, panel files, adapter board steps, kernel config, device tree); TP connector location and pin table (from the wiki's board render and PCB screenshot, not published) | LCKFB wiki, 第六部分：触摸驱动: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive.html) |

| Image | Source |
|---|---|
| `static/img/taishanpi-1m/projects/linux-phone/touch-driver-3.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive/touch-drive_20240902_183351.png |
| `static/img/taishanpi-1m/projects/linux-phone/touch-driver-4.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive/touch-drive_20240902_151134.png |
| `static/img/taishanpi-1m/projects/linux-phone/touch-driver-6.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive/touch-drive_20240902_082431.png |

## docs/taishanpi-1m/app-development/projects/linux-phone/touch-driver/write-a-driver.md

| Fact | Source |
|---|---|
| Whole page (simulated driver code, build, adb load, input API) | LCKFB wiki, 第六部分：触摸驱动: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive.html) |
| dmesg sample lines (transcribed from a terminal screenshot) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive/touch-drive_20240902_205136.png |

## docs/taishanpi-1m/app-development/projects/linux-phone/touch-driver/gt9271-driver.md

| Fact | Source |
|---|---|
| Whole page (GT9271 driver code, patch path, i2cdetect, getevent) | LCKFB wiki, 第六部分：触摸驱动: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive.html) |

### Left out of docs/taishanpi-1m/app-development/projects/linux-phone/touch-driver/index.md (sources disagree)

| Item | Conflict |
|---|---|
| Board render with the TP connector marked (https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive/touch-drive_20240902_103954.png), PCB screenshot (https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive/touch-drive_20240902_071429.png), pin-table crop of the drawing (https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive/touch-drive_20240902_114243.png) | not conflicts: removed under the no-screenshot rule (EDA screenshot, drawing crop, render with Chinese silkscreen); facts kept as text |
| Wiki comment on `max-y` ("屏幕最小值", screen minimum) | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive.html: the same node comments `max-x` as 屏幕最大值 and the driver reads `max-y` as the maximum; comment replaced by "maximum Y" in both locales |

### Left out of docs/taishanpi-1m/app-development/projects/linux-phone/touch-driver/write-a-driver.md (sources disagree)

| Item | Conflict |
|---|---|
| Load-sequence listing and its note | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive.html sequence shows `my_ts_init` calling `i2c_del_driver`; the same page's code calls `i2c_add_driver` |
| Timer period in the callback comment ("2 秒后再次触发") and the 200 ms vs 2 s sentence | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive.html comment says 2 seconds, code uses `msecs_to_jiffies(200)`; comment now says only "re-arm the timer" |
| Range in the comment for random `y` ("[0, 1279]") | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive.html code uses `y %= 800`; comment now says only "random y" |
| "touch area, touch width" in the position-report comment | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive.html code reports only X and Y; comment now says "x, y" |

### Left out of docs/taishanpi-1m/app-development/projects/linux-phone/touch-driver/gt9271-driver.md (sources disagree)

| Item | Conflict |
|---|---|
| Comment on `point_data[1+8*1]` ("1 status + 10 touch points") | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive.html: the array holds one status byte and one 8-byte point; comment removed |
| Comment "toggle isDown to simulate press and release" above `MY_SWAP` | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive.html: copied from the simulated driver, does not describe the code; removed |
| "touch area, touch width" in the position-report comment | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive.html: code reports only X and Y; comment now says "x, y" |

### External links checked 2026-12-03

| Link | Result |
|---|---|
| https://item.szlcsc.com/3058237.html | HTTP 405 to curl (LCSC refuses bots), kept |
| https://pro.lceda.cn/editor | HTTP 418 to curl (refuses bots), kept |
| Taobao listing, Bilibili video and channel | 200 |


## docs/taishanpi-1m/app-development/projects/linux-phone/phone-project/index.md

| Fact | Source |
|---|---|
| Whole page (circuit, design rules, ordering settings, soldering checks) | LCKFB wiki, 7. 手机综合项目: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html) |
| Bilibili lesson videos 7 and 9 | linked from the wiki page |
| SY7201ABC datasheet link | https://atta.szlcsc.com/upload/public/pdf/source/20160903/1472896628181.pdf (linked from the wiki) |

### Left out of docs/taishanpi-1m/app-development/projects/linux-phone/phone-project/index.md (sources disagree)

| Item | Conflict |
|---|---|
| Two staged product shots of the finished phone (`phone-project-1.webp`, `phone-project-2.webp`, from https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html images `mobile-phone-integrated-project_20240902_111609.png` and `_103821.png`) | removed: staged product shots are not allowed (AGENTS.md rule 7), not a source conflict |
| Wiki project name in step 1 | not needed to follow the steps; dropped to keep the English page English |

## docs/taishanpi-1m/app-development/projects/linux-phone/phone-project/drivers.md

| Fact | Source |
|---|---|
| Whole page (GP7101 driver, device tree, screen init sequence and timing, patch names) | LCKFB wiki, 7. 手机综合项目: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html) |

### Left out of docs/taishanpi-1m/app-development/projects/linux-phone/phone-project/drivers.md (sources disagree)

| Item | Conflict |
|---|---|
| Note on full-width `；` in the `dsi1` snippet | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html listing ends with `}；`; corrected to `};` (DTS syntax, same form as every other node on the page); note removed |

## docs/taishanpi-1m/app-development/projects/linux-phone/phone-project/touch.md

| Fact | Source |
|---|---|
| Whole page (touch driver, register layout, boot logo, patch names) | LCKFB wiki, 7. 手机综合项目: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html) |

### Left out of docs/taishanpi-1m/app-development/projects/linux-phone/phone-project/touch.md (sources disagree)

| Item | Conflict |
|---|---|
| Note on the missing `}` before `else if(event_flag == 1)` | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html IRQ handler listing; fixed from the same page: the landscape diff on that page shows `}else if(event_flag == 1){` |
| `event_flag = touch_data0 >> 6;` | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html register section; fixed to `touch_data[0]` as in the full handler on the same page |
| "Each touch point takes 6 bytes" and "read length 1 + 6 x 5" | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html says 6 bytes per point but names 5 registers |

## docs/taishanpi-1m/app-development/projects/linux-phone/phone-project/android.md

| Fact | Source |
|---|---|
| Whole page (mk settings, rotation diffs, boot animation, build command, patch names) | LCKFB wiki, 7. 手机综合项目: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html) |

### Left out of docs/taishanpi-1m/app-development/projects/linux-phone/phone-project/android.md (sources disagree)

| Item | Conflict |
|---|---|
| File name `mytouch.c` | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html edits `my_touch/mytouch.c`; the same page's driver file is `my_touch.c`; page names only the `my_touch` directory |

## docs/taishanpi-1m/app-development/projects/linux-phone/phone-project/enclosure.md

| Fact | Source |
|---|---|
| Whole page (model files, printing material, assembly steps, screw size) | LCKFB wiki, 7. 手机综合项目: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html) |

| Image | Source |
|---|---|
| `static/img/taishanpi-1m/projects/linux-phone/phone-project-3.webp` (cropped: Chinese labels removed) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project/mobile-phone-integrated-project_20240902_220227.png |
| `static/img/taishanpi-1m/projects/linux-phone/phone-project-4.webp` (cropped: caption removed) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project/mobile-phone-integrated-project_20240902_174825.png |
| `static/img/taishanpi-1m/projects/linux-phone/phone-project-5.webp` (cropped: captions removed) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project/mobile-phone-integrated-project_20240902_202959.png |
| `static/img/taishanpi-1m/projects/linux-phone/phone-project-6.webp` (cropped: caption removed) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project/mobile-phone-integrated-project_20240902_221214.png |
| `static/img/taishanpi-1m/projects/linux-phone/phone-project-7.webp` (cropped: caption removed) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project/mobile-phone-integrated-project_20240902_212933.png |
| `static/img/taishanpi-1m/projects/linux-phone/phone-project-8.webp` (cropped: caption removed) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project/mobile-phone-integrated-project_20240902_001224.png |
| `static/img/taishanpi-1m/projects/linux-phone/phone-project-9.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project/mobile-phone-integrated-project_20240902_150018.png |

### Left out of docs/taishanpi-1m/app-development/projects/linux-phone/phone-project/enclosure.md (sources disagree)

| Item | Conflict |
|---|---|
| JLC 3D model library link `https://www.jlc-3dp.cn/model/modelDetail/43a38eb6f0724145b1c57a5c4f0d1ded.html` and ordering the case from it | dead link (HTTP 404 on 2026-12-03); no public equivalent found; the model files remain available from the cloud drive and the 3D printing order page |

## docs/taishanpi-1m/app-development/projects/index.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, 项目案例: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/ (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/) |
| Community projects link | LCKFB wiki, 开源项目推荐: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/open-source-project-recommendations.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/open-source-project-recommendations.html) |

## docs/taishanpi-1m/app-development/projects/microduck/index.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, 第1章 项目介绍: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/ (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/microduck/) |
| MicroDuck, microduck_rl, XgoDuck repositories (linked) | https://github.com/pollen-robotics/microduck, https://github.com/pollen-robotics/microduck_rl, https://github.com/LuwuDynamics/xgoduck_hardware |

## docs/taishanpi-1m/app-development/projects/microduck/materials.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, 第2章 物料清单: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/material-purchase.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/microduck/material-purchase.html) |


## docs/taishanpi-1m/app-development/projects/microduck/image.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, 第3章 系统烧录: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/image.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/microduck/image.html) |

## docs/taishanpi-1m/app-development/projects/microduck/first-configuration.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, 第4章 首次配置: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/first-configuration.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/microduck/first-configuration.html) |

## docs/taishanpi-1m/app-development/projects/microduck/servo-ids.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, 第5章 ID分配: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/id-assignment.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/microduck/id-assignment.html) |

## docs/taishanpi-1m/app-development/projects/microduck/assembly.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, 第6章 结构组装: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/assembly-structure.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/microduck/assembly-structure.html) |
| Assembly drawings (linked, not copied) | https://github.com/LuwuDynamics/xgoduck_hardware |

| Image | Source |
|---|---|
| `static/img/taishanpi-1m/projects/microduck/assembly-1.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/microduck/assembly-structure/assembly-structure_20261109_094247.png |
| `static/img/taishanpi-1m/projects/microduck/assembly-2.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/microduck/assembly-structure/assembly-structure_20261109_094117.png |
| `static/img/taishanpi-1m/projects/microduck/assembly-3.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/microduck/assembly-structure/assembly-structure_20261109_093845.png |

## docs/taishanpi-1m/app-development/projects/microduck/servo-configuration.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, 第7章 舵机标定: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/steering-configuration.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/microduck/steering-configuration.html) |

## docs/taishanpi-1m/app-development/projects/microduck/pose-configuration.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, 第8章 姿态标定: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/pose-configuration.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/microduck/pose-configuration.html) |

| Image | Source |
|---|---|
| `static/img/taishanpi-1m/projects/microduck/pose-configuration-1.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/microduck/pose-configuration/pose-configuration_20261030_195702.png |
| `static/img/taishanpi-1m/projects/microduck/pose-configuration-2.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/microduck/pose-configuration/pose-configuration_20261030_195716.png |
| `static/img/taishanpi-1m/projects/microduck/pose-configuration-3.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/microduck/pose-configuration/pose-configuration_20261030_195727.jpg |
| `static/img/taishanpi-1m/projects/microduck/pose-configuration-4.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/microduck/pose-configuration/pose-configuration_20261030_195740.png |
| `static/img/taishanpi-1m/projects/microduck/pose-configuration-5.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/microduck/pose-configuration/pose-configuration_20261030_195751.png |

## docs/taishanpi-1m/app-development/projects/microduck/start-robot.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, 第9章 启动机器人: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/start-robot.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/microduck/start-robot.html) |
| Gamepad button table (transcribed from labeled drawing, not copied) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/microduck/start-robot/start-robot_20261030_202811.png |

### Left out of docs/taishanpi-1m/app-development/projects/microduck/materials.md (sources disagree)

| Item | Conflict |
|---|---|
| Note that the assembly steps use screws missing from the parts list | Parts list (https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/material-purchase.html) has only M2 x 6, M2.3 x 8 and M3 x 16 screws; assembly steps 13 and 22 (https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/assembly-structure.html) call for M2.3 x 4 and M3 x 8 screws |

### Left out of docs/taishanpi-1m/app-development/projects/microduck/assembly.md (sources disagree)

| Item | Conflict |
|---|---|
| Step 13 screw size and count (M2.3 x 4 flat-head, 2) | Step 13 (https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/assembly-structure.html) says M2.3 x 4; the parts list (https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/material-purchase.html) has no M2.3 x 4 screw, only M2.3 x 8 |
| Step 22 lower screws (M3 x 8 pan-head machine screws, 2) and the matching image alt text | Step 22 (https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/assembly-structure.html) says M3 x 8; the parts list (https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/material-purchase.html) has no M3 x 8 screw, only M3 x 16 |
| Note about the two discrepancies above | Removed with the facts |

### Left out of docs/taishanpi-1m/app-development/projects/microduck/image.md (sources disagree)

| Item | Conflict |
|---|---|
| Driver version (DriverAssitant v5.11 / v5.1.1, archive name `DriverAssitant_v5.1.1.zip`) | The table on https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/image.html says DriverAssitant_v5.11; its steps say DriverAssitant_v5.1.1 |
| Flashing tool version (RKDevTool v2.93 / v2.92, file names `RKDevTool_Release_v2.92.zip`, `RKDevTool_Release_v2.92.exe`) | The table on https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/image.html says RKDevTool_Release_v2.93; its steps say RKDevTool_Release_v2.92 |
| Note about the version difference | Removed with the facts |

### Left out of docs/taishanpi-1m/app-development/projects/microduck/start-robot.md (sources disagree)

| Item | Conflict |
|---|---|
| PS button function ("turns the torque off" and "turn on the gamepad" table row) | The text of https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/start-robot.html says the PS key cuts servo torque (PS 键会断力); the labeled gamepad drawing on the same page (https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/microduck/start-robot/start-robot_20261030_202811.png) labels it 开手柄 (turn on gamepad) |

### Left out of docs/taishanpi-1m/app-development/projects/microduck/materials.md (review)

| Item | Reason |
|---|---|
| Expansion board render (`materials-1.webp`, from https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/microduck/assembly/assembly_20261026_191004.png) | Staged product shot (AGENTS.md rule 7); image file deleted |

### Left out of docs/taishanpi-1m/app-development/projects/microduck/image.md (versions typed by hand)

| Item | Reason |
|---|---|
| Version numbers of the image contents: Debian point release 12.15, kernel 6.1.141, systemd 252.39, Python 3.11.2, glibc 2.36, ONNX Runtime 1.28.0, NetworkManager 1.42.4, BlueZ 5.66, OpenSSH 9.2p1, alsa-utils 1.2.8 | Change with each image release (the wiki says to use the newest image) and have no machine-readable source (AGENTS.md rule 9); component names kept. Source: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/image.html |

## docs/taishanpi-4m/index.md

| Fact | Source |
|---|---|
| All specifications, interfaces, box contents, 12-layer PCB, 120 x 85 mm, 48 MP ISP, Android 14 / Debian 12 / Buildroot | W4-POSTER |
| 8 GB LPDDR5, 64 GB eMMC (the values the poster headline and its table share) | W4-POSTER |
| Photo `static/img/boards/taishanpi-4m.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-series/index/index_20261129_173522.png (W-SERIES), resized |

## docs/taishanpi-4m/hardware/index.md

| Fact | Source |
|---|---|
| CAN and ADC connectors | W4-POSTER |
| I2C-IO page "to be updated" | W4-IO |
| Schematic and PCB on OSHWHub | W4-OSHW |
| Debug UART: 1500000 baud | W4-Q (buildroot/serial-debug) |
| Debug UART position and silkscreen R, T, G left to right | W4-POSTER, "资源标注图" top view (poster pixels about x 690 to 790, y 2380 to 2450) |
| Rear item 24: M.2 M-key, PCIe 3.0 x4 (silkscreen "M-Key M.2: PCIE3.0 x4"), 2280 | W4-POSTER bottom view; W4-Q pcie (2280) |
| REC and MSK buttons | W4-POSTER |
| Loader mode sequence, MaskROM when REC is held longer, eMMC before microSD | W4-FLASH |
| CAN1_RX shared with audio output control, AUTO/MAN jumper | W4-SDK (android14/can, buildroot/can, debian/can) |
| 0+0 variant: LPDDR5 315-ball, eMMC 5.1, vendor list file names and status flags | W-MEM |
| Vendor lists in the `AVL` folder of the 4M download center | W4-SHARE (the wiki guides point to the 3M download center instead) |

## docs/taishanpi-4m/getting-started/ (index, install-system, boot-from-microsd, maskrom)

| Fact | Source |
|---|---|
| Complete and partition images, driver and tool file names, RKDevTool tabs, Erase All, partition files, RK3566 display bug, Loader sequence | W4-FLASH |
| MSK with RST gives MaskROM, `2207:350b`, no Loader mode with UEFI or Armbian | MS-USE, `src/woa/boards.ts` of maskrom-studio |
| eMMC boots before microSD, SDDiskTool steps | W4-FLASH (tf-card-launch) |
| DriverAssistant and SDDiskTool linked from the 3M downloads page (not board-specific tools) | W3-DL, W3-FLASH |
| Left out: the `系统镜像/分区结构文件` .cfg files "from the download center" | W4-SHARE does not have them; the wiki's `RKDevTool_v3.32` differs from the share's RKDevTool version, so no tool version is named |
| 12 V, 5.5 x 2.5 mm, at least 3 A | W4-POSTER |

## docs/taishanpi-4m/getting-started/interfaces/

Each page links the wiki pages it comes from at the top (W4-Q). Notes:

| Fact | Source |
|---|---|
| HDMI TX1 left, TX0 right | W4-Q HDMI-TX |
| HDMI input commands, `hdmi-view` | W4-Q debian/HDMI-RX, ubuntu/HDMI-RX |
| DP and ADB share the OTG port; tested cable | W4-Q dp |
| eDP from DP1, VP2 only, cable under 10 cm, black borders; 11.6 inch 1366 x 768 30-pin panel | W4-Q edp; W4-SDK android14/display-switch (panel from the shop screenshot on that page) |
| MIPI image names, screens C41409463 and C42388916, short cables | W4-Q mipi, mipi-display |
| CSI0 to CSI3 positions, IMX415, OV5695 on CSI0 only, tuning file path | W4-Q camera; tuning file location from W4-SHARE. Four-camera app: the wiki page names a Baidu link but gives none (`MISSING.md`) |
| ES8388 card numbers, recording commands, 10 cm | W4-Q audio |
| Two Ethernet ports cannot share an IP address | W4-Q android14/ethernet |
| Wi-Fi cards, M.2 E-key works with every image, mini PCIe needs its own image, commands | W4-Q pcie, W4-SHOP |
| EC20 model, Debian `usbnet` command, Ubuntu settings | W4-Q pcie |
| NVMe 2280, PCIe 3.0, shown as USB drive on Android, accelerator needs driver loaded by hand | W4-Q pcie |
| mSATA image names and mount commands; desktop password `lckfb` | W4-Q pcie |
| USB 3.0 blue, mount points, speed loop | W4-Q usb |
| microSD mount points | W4-Q tf |
| RTC commands | W4-Q buildroot/rtc |
| RTC connector position, `+` silkscreen on the left pin; button, audio part and debug connector silkscreens | board photo `quick/ubuntu/camera/camera_20261117_175058.png` |
| IR receiver, no VDD_LOGIC wake-up, `evtest` | W4-Q Infrared |
| ADB install, scrcpy | W4-Q adb |
| Serial header, 1500000 baud, MobaXterm | W4-Q serial-debug |

## docs/taishanpi-4m/low-level-dev/

| Fact | Source |
|---|---|
| VMware and Samba setup | W4-SDK host-setup/vmware-ubuntu22, host-setup/samba-setup |
| SDK archive names, `<date>` placeholder, `_md5sum.txt` names, `tar` for the wiki's `tat` | W4-SHARE (the wiki's `file_*_md5sum.txt` and fixed dates do not match the files) |
| Android host minimum, kernel 6.1.99, lunch targets, build.sh options, kernel-only steps (the wiki page ends after the alias) | W4-SDK android14/sdk-setup, image-compilation, kernel-compilation. The Android image page also names rk3576 kernel configs; left out as a conflict |
| Linux host minimum, kernel 6.1.141, configs, dl cache, build and kernel commands | W4-SDK buildroot/*, debian/* |
| Display paths, include lines, 8K defines, DSI and eDP | W4-SDK */display-switch. Left out: "each vp can drive HDMI, eDP, DP or DSI" (the same page restricts DSI to vp2/vp3 and eDP to vp2) and "SDK default: HDMI TX0 8K at 60, TX1 8K at 30" (8K needs vp0 and vp1, so both cannot hold at once). The vp1 and vp2 resolution figures on that page are left out (4096x4320 looks wrong); the DP .dtsi file name differs between two places on the page, so only the include line is given |
| `mSATA_AND_PCIE`, `Audio_AND_CAN_Control` | W4-SDK */PCie, */PCie-mSATA, */can |

## docs/taishanpi-4m/app-development/rkllm.md

| Fact | Source |
|---|---|
| Model zoo share and password, files, commands, special tokens | W4-RKLLM |

## docs/taishanpi-4m/other-systems/index.md, downloads.md, faq.md

| Fact | Source |
|---|---|
| Four systems: Android 14, Buildroot, Debian 12, Ubuntu 24 | W4-SHARE and W4-Q (the overview poster lists only three; the share is current) |
| Image name parts (双HDMI, DP, eDP, 双10寸MIPI, 双3寸MIPI, EC20, mSATA, CAN) | W4-SHARE |
| Kernels 6.1.99 (Android) and 6.1.141 (Buildroot, Debian) | W4-SDK image-compilation pages. No Ubuntu kernel or build page: `MISSING.md` |
| One Linux SDK for Buildroot, Debian and Ubuntu 24 | W4-SDK buildroot/sdk-setup ("`Buildroot`、`Debian`和`Ubuntu24` 系统的SDK是一体的") |
| Logins | W4-Q |
| Download center link, tool file names, extra ADB and scrcpy shares | W4-DL, W4-FLASH, W4-Q adb |
| FAQ answers | the pages linked from each answer |

## docs/taishanpi-4m/other-systems/windows.md, uefi.md

Retrieved 2026-12-28.

| Fact | Source |
|---|---|
| What works, limits of each Windows version | `woa-status.json`; https://github.com/gahingwoo/woa-rockchip/blob/main/docs/status.md |
| Mali-G610 supported by the GPU driver | https://github.com/gahingwoo/woa-rockchip/releases/tag/0.9.0 |
| Direct3D, OpenGL, Vulkan, x64 programs | https://github.com/gahingwoo/woa-rockchip/blob/main/docs/3d.md |
| Video formats and browsers | https://github.com/gahingwoo/woa-rockchip/blob/main/docs/video.md |
| NPU: charsiu only, speed, Task Manager; one program at a time | https://github.com/gahingwoo/woa-rockchip/blob/main/docs/npu.md ; https://github.com/gahingwoo/woa-rockchip-npu/blob/main/docs/use.md |
| Versions Maskrom Studio takes, NVMe freeze | MS-TROUBLE; 23H2 recommended: `src/renderer/messages.ts` of maskrom-studio |
| Install steps, Rockchip Tools installed with Windows | https://github.com/gahingwoo/maskrom-studio/blob/main/docs/windows.md , https://github.com/gahingwoo/maskrom-studio/releases/tag/v0.5.1 |
| USB writes for the 4M need Linux or macOS | MS-INSTALL |
| Upgrade from 23H2, firmware options | WOA-4M |
| Rockchip Tools, updates | https://github.com/gahingwoo/rockchip-tools/blob/main/docs/use.md |
| Driver package by hand, test signing, Secure Boot | https://github.com/gahingwoo/woa-rockchip/blob/main/docs/update.md |
| NVMe drive | https://github.com/gahingwoo/woa-rockchip/blob/main/docs/nvme.md |
| Esc or F2, graphics driver option | https://github.com/gahingwoo/edk2-rk3588/blob/v1.1-tspi4m.3/docs/settings-guide.md |

Left out: the table in the Rockchip Tools guide that calls the 4M graphics
driver "in development" (the driver release notes say it is supported).

## docs/taishanpi-4m/accessories.md, armbian/index.md, where-to-buy.md

| Fact | Source |
|---|---|
| Wi-Fi card part numbers, models | L-C56508642/3/4 |
| Wi-Fi kits include antennas, Wi-Fi and Bluetooth | W4-SHOP |
| Slots for RTL8852BE/CE | W4-POSTER |
| EC20, screens | W4-Q pcie, mipi |
| Four IMX415 cameras at 4K 30 fps | W4-POSTER |
| 0+0 variant: no support, no after-sales, no returns | W4-SHOP |
| Armbian config, what was tested | https://github.com/armbian/build/pull/11762 |
| Armbian images, file names | https://www.armbian.com/lckfb-taishanpi-4m/ and https://github.com/armbian/community/releases (26.11.0-trunk.181: Ubuntu 26.04 minimal, GNOME and KDE Plasma, Debian 13 minimal, all with the vendor kernel) |
| Kernel branches `vendor` and `edge` | https://github.com/armbian/build/blob/main/config/boards/lckfb-taishanpi-4m.csc |
| Kernel versions, device tree status, mainline | `sbc-mainline.json` (generated) |
| DSI screens are turned on by overlays | A-SCREEN4, A-11796 |
| Changing the kernel in the setup wizard or `armbian-config` | the System usage pages; https://github.com/gahingwoo/maskrom-studio/blob/main/docs/armbian.md |
| Armbian onto the eMMC with Maskrom Studio, from Linux or macOS | https://github.com/gahingwoo/maskrom-studio/blob/main/docs/armbian.md , MS-INSTALL, https://github.com/gahingwoo/maskrom-studio/releases/tag/v0.5.1 |

## TaishanPi 4M images

All from the LCKFB wiki, converted to WebP (at most 1000 px wide).
Base URL `https://wiki.lckfb.com/storage/images/zh-hans/tspi-4-rk3588/`.

| File | Source (under the base URL) | Wiki page |
|---|---|---|
| `static/img/taishanpi-4m/hdmi-out.webp` | `quick/android14/HDMI-TX/HDMI-TX_20261116_115822.png` | android14/HDMI-TX; cropped to the HDMI ports with the wiki's English TX1/TX0 labels, enlarged |
| `static/img/taishanpi-4m/camera-csi.webp` | `quick/ubuntu/camera/camera_20261117_175058.png` | camera pages |
| `static/img/taishanpi-4m/edp.webp` | `quick/android14/edp/edp_20261127_193952.png` | edp pages |
| `static/img/taishanpi-4m/mipi-dsi.webp` | `quick/android14/mipi/mipi_20261116_120021.png` | android14/mipi |
| `static/img/taishanpi-4m/usb.webp` | `quick/buildroot/usb/usb_20261113_174211.png` | usb pages |
| `static/img/taishanpi-4m/nvme.webp` | `quick/android14/pcie/pcie_20261202_162415.png` | android14/pcie |
| `static/img/taishanpi-4m/msata.webp` | `quick/android14/pcie/pcie_20261202_153722.png` | android14/pcie |
| `static/img/taishanpi-4m/wifi-mini-pcie.webp` | `quick/android14/pcie/pcie_20261202_162502.png` | android14/pcie |
| `static/img/taishanpi-4m/wifi-m2-e-key.webp` | `quick/android14/pcie/pcie_20261202_162524.png` | android14/pcie |
| `static/img/taishanpi-4m/microsd.webp` | `quick/android14/tf/tf_20261202_154154.png` | android14/tf |
| `static/img/taishanpi-4m/audio-connectors.webp` | `quick/ubuntu/camera/camera_20261117_175058.png` | camera pages; cropped to the bottom edge, enlarged, re-annotated with the Hardware page numbers 14, 15, 16 and the letter A for the AUTO/MAN jumper (the wiki's audio photos carry Chinese labels) |
| `static/img/taishanpi-4m/serial-connector.webp` | `quick/ubuntu/camera/camera_20261117_175058.png` | cropped to the debug connector and its R, T, G silkscreen, enlarged |
| `static/img/taishanpi-4m/rtc-connector.webp` | `quick/ubuntu/camera/camera_20261117_175058.png` | cropped to the RTC connector and its + silkscreen, enlarged |
| `static/img/taishanpi-4m/buttons.webp` | `quick/ubuntu/camera/camera_20261117_175058.png` | cropped to the RST, REC, MSK, PWR buttons, enlarged |
| `static/img/taishanpi-4m/4g-install.webp` | `quick/android14/pcie/pcie_20261202_151458.png` | android14/pcie; cropped to remove the Chinese caption, re-annotated with markers 1 (screw post) and 2 (on the SIM holder); orientation kept as published (upside down relative to the Hardware page rear view), stated in the caption |
| `static/img/accessories/rtl8852ce-m2-c56508642.webp` | `quick/android14/pcie/pcie_20261127_193020.png` | android14/pcie, shell |
| `static/img/accessories/rtl8852be-m2-c56508643.webp` | `quick/android14/pcie/pcie_20261127_193039.png` | android14/pcie, shell |
| `static/img/accessories/rtl8852be-mini-pcie-c56508644.webp` | `quick/android14/pcie/pcie_20261127_191859.png` | android14/pcie, shell |

Left out: screenshots with Chinese UI or Chinese captions (the Ethernet,
DP, audio and AUTO/MAN jumper photos carry Chinese labels), terminal
screenshots, and the product poster.

## Images

| File | Source URL | Notes |
|---|---|---|
| `static/img/boards/taishanpi-3m.webp`, `static/img/hardware/taishanpi-3m-front.webp` | Armbian `board-images/lckfb-taishanpi-3m.png` (see Hardware pages below) | cropped |
| `static/img/boards/taishanpi-4m.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-series/index/index_20261129_173522.png | resized to 1200 px wide |
| `static/img/boards/taishanpi-1m.webp`, `static/img/hardware/taishanpi-1m-front.webp` | Armbian `board-images/lckfb-taishanpi.png` (see Hardware pages below) | cropped; hardware front view: edge fringe from the cut-out removed (alpha eroded by 2 px) |
| `static/img/accessories/*.webp` | see "Accessory photos" below | |
| `static/img/accessories/screen-10-1in-c41409463.webp` | https://assets.lcsc.com/images/lcsc/900x900/20240928_LCSC-boards-LCKFB-TSPI-10-1inch-MIPI-TP_C41409463_front.jpg | LCSC watermark |
| `static/img/jlclab-logo.webp`, `static/img/favicon.png` | https://github.com/armbian/armbian.github.io/blob/main/board-vendor-logos/jlclab-logo.png (official JLCLab logo, armbian/armbian.github.io#589) | cropped; favicon is the top mark of the same logo |

## docs/contact.md

| Fact | Source |
|---|---|
| Technical support email jlc_lckfb@163.com, reply within 24 business hours | https://wiki.lckfb.com/en/tspi-rk3566/contact-support.html |
| Wiki | https://wiki.lckfb.com/en/ |
| English website openkits.easyeda.com | "Official Website" link on https://wiki.lckfb.com/en/ |
| Chinese website lckfb.com | W3-BOM (links lckfb.com), LCKFB product briefs (www.lckfb.com) |
| Armbian forum, armbian/build issues | https://forum.armbian.com/ , https://github.com/armbian/build |
| 3M maintainer gahingwoo, 1M no maintainer | A-CSC3, A-CSC1 (also generated, see above) |
| edk2-rk3576 Debug Report | E-MENUS |
| Maintainer name, site and email | MS-README ("by Ga Hing Woo"), https://gahingwoo.com , commit identity of the projects above |

## Brand colour

| Fact | Source |
|---|---|
| Primary colour #0271fb | the dominant colour of the official logo above |

## Hardware pages: front and rear views

Each number on a photo is a row of the table under it. The connector each
number marks is identified by the vendor's annotated interface images; the
marker is placed where that connector is on the clean photo.

| Board | View | Photo source | Identified by |
|---|---|---|---|
| 3M | front, 18 markers | Armbian board image `board-images/lckfb-taishanpi-3m.png`, https://github.com/armbian/armbian.github.io/blob/main/board-images/lckfb-taishanpi-3m.png (added in https://github.com/armbian/armbian.github.io/commit/0690ac18fd63b02cd823c1b2c87c0ac3c24cf414, armbian/armbian.github.io#556) | W3-POSTER, "资源标注" top view |
| 3M | rear, 6 markers | LCKFB wiki, Android 14 MIPI display page, flat rear photo https://wiki.lckfb.com/storage/images/zh-hans/tspi-3-rk3576/system-usage/android14-usage/mipi-display/mipi-display_20251127_140442.png (cropped to the board; the two red highlight boxes removed by filling each red pixel from its nearest neighbour; the Chinese labels lay outside the crop) | DSI and TP: the same image's labels; mini PCIe, microSD/SIM, two camera connectors: W3-POSTER "资源标注" bottom view and the board silkscreen; microSD upper / SIM lower: W3-TF. The camera connectors carry no number on the page (the poster and the silkscreen number them differently) |
| 1M | front, 14 markers | Armbian board image `board-images/lckfb-taishanpi.png`, https://github.com/armbian/armbian.github.io/blob/main/board-images/lckfb-taishanpi.png (last changed in https://github.com/armbian/armbian.github.io/commit/ecb36126cc2d8b593d89d70e4c50da69cbe9ab85) | W1-POSTER, English "resource annotation diagram", left (top) view |
| 1M | rear, 6 markers | LCKFB wiki Buildroot manual, rear render https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_094418.png (cropped to the board; the battery-wire annotation on the RTC and GND pads removed by mirroring the clean half of each pad) | labels printed on the render: MICRO SD, DSI, TP, CSI, EXP and the pad names in silkscreen order GND, +12V, RTC, GND, MICP, GND, SPKP, SPKN, +5V, RX, TX, GND |
| 1M | front marker 17 (RGB LED) | Armbian board image (front view above) | placed from the LCKFB wiki Buildroot manual LED photo with arrow, https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_062023.png (LED right of the USB-A port, above PWR). The wiki text says the LED is at the lower right; that wording was dropped because the wiki's own photo shows the LED at the lower left of this view |
| 4M | front, 21 markers | https://wiki.lckfb.com/storage/images/zh-hans/tspi-series/index/index_20261129_173522.png (cropped) | W4-POSTER, "资源标注图" top view |
| 4M | rear, 8 markers | https://wiki.lckfb.com/storage/images/zh-hans/tspi-4-rk3588/quick/buildroot/tf/tf_20261113_192824.png (cropped to the board, leaving out the inserted-card graphic) | W4-POSTER, "资源标注图" bottom view |

Left out for lack of a clear identification on the photo: the 3M PWRON
pads, the 1M 3V3 LED, the 1M MaskROM contacts (described in text instead), chips that
are not interfaces, and the 4M heatsink mounting holes. The 4M rear M.2
slot is labelled without a key type.

## Accessory photos

| Accessory | Photo source |
|---|---|
| 10.1 inch screen C41409463 | https://assets.lcsc.com/images/lcsc/900x900/20240928_LCSC-boards-LCKFB-TSPI-10-1inch-MIPI-TP_C41409463_front.jpg |
| 3.1 inch screen C42388916 | https://assets.lcsc.com/images/lcsc/900x900/20241127_LCSC-boards-LCKFB-mipi-3-1inch-screen_C42388916_back.jpg |
| Cooling fan kit C55160086 | https://assets.lcsc.com/images/lcsc/900x900/20260709_LCSC-boards-LCKFB-TSPI3M-COOLING-FAN-KIT_C55160086_front.jpg |
| Audio board C20598942 | https://assets.lcsc.com/images/lcsc/900x900/20240118_LCSC-boards-LCKFB-TSPI-AUDIO-BOARD-A_C20598942_front.jpg |
| 4G HUB expansion board C22440611 | https://assets.lcsc.com/images/lcsc/900x900/20240531_LCSC-boards-LCKFB-TSPI-EXP4GHUB2ETH100HS_C22440611_front.jpg |
| EC20 4G module C2916192 | https://wiki.lckfb.com/storage/images/zh-hans/tspi-3-rk3576/system-usage/android14-usage/ec20-4g-internet/ec20-4g-internet_20251128_113012.png (LCKFB wiki, 3M EC20 page; the LCSC listing photos carry the LCSC watermark) |

No photo: the
5 V / 3 A adapter (the only photo carries a Chinese watermark), the 39-pin
FPC cable C54900253 (Chinese text printed on the cable), the IMX415 camera
and the 1200 x 1920 screen (no listing found).

## LCSC listings (category 848, brand LCSC-boards)

https://www.lcsc.com/category/848.html?brand=15168 lists 69 items. Those for
the TaishanPi boards, with the board each model name names:

| LCSC part | Model | Board | Used on |
|---|---|---|---|
| C54110287 | LCKFB-TSPI3M-RK3576-4G-64G | 3M | 3M index, where to buy; rear photo |
| C55160086 | LCKFB-TSPI3M-COOLING-FAN-KIT | 3M | 3M accessories, where to buy |
| C54110288 | LCKFB-TSPI-RK3566-2G-16G-INT | 1M | 1M index, where to buy |
| C19273641 | LCKFB-TSPI-RK3566-2G-16G | 1M | 1M where to buy |
| C51484386 | LCKFB-TSPI-RK3566-0G-0G-WIFI(NC) | 1M | 1M where to buy |
| C41409463 | LCKFB-TSPI-10.1inch-MIPI-TP | 1M (TSPI); 3M per Armbian | accessories of both |
| C20598942 | LCKFB-TSPI-AUDIO-BOARD-A | 1M | 1M accessories, where to buy |
| C22440611 | LCKFB-TSPI-EXP4GHUB2ETH100HS | 1M | 1M accessories, where to buy |
| C54900253 | LCKFB-TSPIEXP-FPC39P0.3MM20MM | 1M | 1M accessories, where to buy |
| C56508640 | LCKFB-TSPI4M-RK3588-8G-64G-INT | 4M | 4M index, where to buy |
| C56508641 | LCKFB-TSPI4M-RK3588-0G-0G-INT | 4M | 4M where to buy |
| C56508642 | LCKFB-TSPI4M(M.2 E-KEY)-RTL8852CE | 4M | 4M accessories |
| C56508643 | LCKFB-TSPI4M(M.2 E-KEY)-RTL8852BE | 4M | 4M accessories |
| C56508644 | LCKFB-TSPI4M &3M(MINI PCIE)-RTL8852BE | 4M and 3M | accessories of both |

Also in the category, not listed on this site: C42388916
LCKFB-mipi-3.1inch-screen (names no board; kept from its product brief),
C52988835, C52988836, C53184921 and C55085267 (TaishanPi 1F, a different
board), C55085268 LCKFB-TYPEC-TO-TYPEA and the GC2093 cameras
C42388918/C42388919 (no board named).

## EC20 module, camera and MaskROM photo

| Fact | Source |
|---|---|
| EC20 module Quectel EC20CEHDLG-MINIPCIE-C, LCSC C2916192, used by the vendor's 3M guide | https://wiki.lckfb.com/en/tspi-3-rk3576/system-usage/debian12-usage/ec20-4g-internet.html ("Model: EC20CEHDLG-MINIPCIE-C", "LCSC Mall Number: C2916192"); listing https://www.lcsc.com/product-detail/C2916192.html (brand Quectel; the listing does not name a board) |
| IMX415 camera: no LCSC listing found | the vendor's 3M camera page links a Taobao listing, not LCSC (https://wiki.lckfb.com/en/tspi-3-rk3576/system-usage/debian12-usage/mipi-camera.html); LCSC-boards listings in category 848 and the part numbers next to C54110287, C55160086 and C56508640 have no camera |
| MaskROM steps for the 3M | E-FLASH, MS-USE; wording from the maintainer |
| `static/img/boards/taishanpi-3m-maskrom-pads.webp` | annotated by gahingwoo; base photo: LCKFB product photo of the TaishanPi 3M |

## docs/taishanpi-3m/app-development/npu.md

| Fact | Source |
|---|---|
| charsiu: open LLM runtime for the RK3576 NPU on mainline, `rocket` driver, no vendor library | C-README |
| Needs RK3576 support in `rocket`, not in mainline Linux yet; user in `render` group; gguf models llama, qwen2, qwen3, gemma3, gemma4, phi3; `charsiu pull` | C-README |
| `sudo apt install charsiu` from the Armbian repository | C-README, https://github.com/armbian/external/blob/main/mirror/charsiu.yaml (package `charsiu`, arm64) |
| Armbian's edge kernel carries `rocket` for RK3576 | C-README |
| `charsiu`, `charsiu serve` (OpenAI and Anthropic compatible), `charsiu doctor`, `CHARSIU_NPU=0` | C-README |
| Speed comparison | `charsiu-speed.json` (generated from C-README, "Against the vendor") |
| Charsiu Desktop: chat app, `.deb` and AppImage, install charsiu first, first start writes the weight cache | https://github.com/gahingwoo/charsiu-desktop (README) |
| NPU described on edge | `sbc-mainline.json` (generated) |
| RKNN-Toolkit2 lists RK3576 and RK3566/RK3568 | https://github.com/airockchip/rknn-toolkit2 (README, v2.5.0) |
| `dmesg \| grep -i rknpu`; `librknnrt.so` path and copy to `/usr/lib`; `rknn_mobilenet_demo`, cross compile | https://github.com/airockchip/rknn-toolkit2/blob/master/doc/EN/01_RKNN2_SDK_QuickStart_V2.5.0.pdf and the repository tree `rknpu2/` |
| RKLLM lists RK3576, not RK3566; `librkllmrt.so` path; `examples/rkllm_api_demo` | https://github.com/airockchip/rknn-llm (README, v1.3.1, repository tree) |
| LCKFB AI guides for RK3576 (now migrated to app-development/ai/) | https://wiki.lckfb.com/en/tspi-3-rk3576/ai/chat-model/rkllm-quick-start.html |
| Windows NPU driver | https://github.com/gahingwoo/woa-rockchip-npu (README) |

C-README: https://github.com/gahingwoo/charsiu/blob/main/README.md (release v0.2.0).

## docs/taishanpi-1m/app-development/npu.md: Armbian section

| Fact | Source |
|---|---|
| NPU works on vendor through RKNPU, described under a different node in the vendor device tree | statement of the Armbian board maintainer (gahingwoo), 2026-12-02 |
| Mainline (current, edge) has no RK3566 NPU support | the mainline `rocket` driver binds only `rockchip,rk3588-rknn-core` (and RK3576 out of tree): https://github.com/torvalds/linux/tree/master/drivers/accel/rocket |
| RKNN-Toolkit2 lists RK3566/RK3568, RKLLM does not list RK3566; quick start steps; demo target `RK3566_RK3568` | rknn-toolkit2 and rknn-llm READMEs and quick start, as above |
| NPU supply raised to 900 mV in Armbian's U-Boot | A-11066 |

## docs/system-usage

Seven pages imported by `scripts/import-armbian-docs.mjs` from
https://github.com/armbian/documentation (GPL-3.0). Each page links its
original and carries the licence note.

| Page here | Source file in armbian/documentation | Original |
|---|---|---|
| `first-boot.md` | `docs/getting-started/first-boot-and-login.md` | https://docs.armbian.com/getting-started/first-boot-and-login/ |
| `armbian-config.md` | `docs/config/index.md` | https://docs.armbian.com/config/ |
| `networking.md` | `docs/user-guide/networking.md` | https://docs.armbian.com/user-guide/networking/ |
| `ssh.md` | `docs/config/access.md` | https://docs.armbian.com/config/access/ |
| `updating.md` | `docs/getting-started/updating.md` | https://docs.armbian.com/getting-started/updating/ |
| `kernels.md` | `docs/config/kernel.md` | https://docs.armbian.com/config/kernel/ |
| `install-to-internal-storage.md` | `docs/getting-started/install-to-internal-storage.md` | https://docs.armbian.com/getting-started/install-to-internal-storage/ |

Conversion: MkDocs admonitions become Docusaurus admonitions (collapsible
ones become `<details>`), content tabs become bold headings, indented code
becomes fenced code, HTML comments and the previous/next footers are
dropped, em and en dashes become colons and hyphens, links to the seven
pages stay on this site and every other relative link points at
docs.armbian.com. Images stay on docs.armbian.com. Titles and sidebar
labels are set here. The text is otherwise unchanged.

