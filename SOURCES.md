# Sources

Every fact on the site traces to a public source listed here, by page.
Facts without a source are marked `TODO(source needed)` in the page itself.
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
| `releases.json` | https://api.github.com/repos/gahingwoo/edk2-rk3576/releases/latest , https://api.github.com/repos/gahingwoo/maskrom-studio/releases/latest , https://api.github.com/repos/gahingwoo/woa-rk3576/releases/latest , https://api.github.com/repos/gahingwoo/charsiu/releases/latest , https://api.github.com/repos/gahingwoo/charsiu-desktop/releases/latest | 3M overview (hero, community projects), 3M UEFI page (release files, latest versions), 3M NPU page (charsiu and Charsiu Desktop versions) |
| `edk2-features.json` | `FEATURES.json` asset of the latest edk2-rk3576 release (board `TaishanPi3M`) | 3M UEFI page: "What the firmware supports", "Setup options" |
| `sbc-mainline.json` | https://sbc-mainline.gahingwoo.com/data/boards.json (entries `rk3566-lckfb-tspi`, `rk3576-lckfb-tspi-3m`, plus `levels` and feature names); board pages https://sbc-mainline.gahingwoo.com/board/rk3566-lckfb-tspi/ and https://sbc-mainline.gahingwoo.com/board/rk3576-lckfb-tspi-3m/ | "Device tree status in Armbian's kernels" on both Armbian pages: level per feature and branch, problems, kernel version per branch |

The compare links (boards page: every TaishanPi in `compare`, with a note for boards not yet listed; each Armbian page: this board preselected) use SBC Mainline's compare page https://sbc-mainline.gahingwoo.com/compare/?b=<ids> and https://sbc-mainline.gahingwoo.com/zh/compare/?b=<ids> ; the board IDs come from `compare` in `sbc-mainline.json` (boards.json entries with vendor `lckfb`).

The device tree section also renders, from the same file: "not comparable" for a vendor cell whose problems are all of kind missing or nomatch (as SBC Mainline's board pages show it), the per-problem reasons (templates for the kinds missing, nomatch, nodriver and disabled, filled with node, path and compatible), and the coverage summary (`coverage` plus the newest mainline tag from `releases`). The explanatory text follows SBC Mainline's "Why Partial or not comparable" section, https://sbc-mainline.gahingwoo.com/board/rk3576-lckfb-tspi-3m/#vs-why .

Armbian pull requests behind the hand-written Armbian facts (cited here, not on the pages): armbian/build#11324 (3M support and hardware results), #11486 (UEFI boots), #6767, #8428 and #11066 (1M boots; NPU supply in U-Boot), #11627 (names and vendor).
| `armbian-docs.json` and `docs/system-usage/*.md` | https://github.com/armbian/documentation at the newest commit of its default branch (recorded in `armbian-docs.json`; 9c2e27c0b2d85b62aa1f6824c54234fa3df2a85f on 2026-12-02), files listed under "docs/system-usage" below | The System usage section, English and Chinese |
| `edk2-board.json` | https://github.com/gahingwoo/edk2-rk3576/blob/main/docs/boards/tspi3m.md and `tspi3m.zh-CN.md`: table under "What works", list under "Board notes" | 3M UEFI page |
| `woa-status.json` | https://github.com/gahingwoo/woa-rk3576 `README.md` and `README.zh-CN.md`, status table, "TaishanPi 3M" column (rows marked n/a dropped) | 3M UEFI page, "What works under Windows" |
| `maskrom-status.json` | https://github.com/gahingwoo/maskrom-studio `README.md` and `README.zh-CN.md`, status table | 3M UEFI and Getting started pages, inline status of the firmware writes and Armbian installs |
| `charsiu-speed.json` | https://github.com/gahingwoo/charsiu `README.md`, setup paragraph and figures block under "Against the vendor" | 3M NPU page, "Speed" |
| `lcsc.json` | https://www.lcsc.com/product-detail/<part>.html for every part linked from `docs/`: `productModel` of the embedded product data (prices and stock are not shown) | Where to buy (model), accessories (name), board overview tips (model) |
| `armbian-boards.json` | every file in https://github.com/armbian/build/tree/main/config/boards whose name matches lckfb, taishanpi, tspi or jlclab (today lckfb-taishanpi.csc and lckfb-taishanpi-3m.csc) | Armbian board tables (name, vendor, support level from the file extension, kernel branches, U-Boot tag, device tree, maintainer, year added) on both Armbian pages and both board heroes; board IDs and kernels on the boards page; maintainers on the contact page; the 4M Armbian page (config present or not, matched by the SoC in BOOT_FDT_FILE) |

One source per Armbian fact: board name, vendor, support level, kernel branches, U-Boot tag, device tree and maintainer come from the armbian/build board config (`armbian-boards.json`); kernel versions per branch come from SBC Mainline (`sbc-mainline.json`), which the board config does not state. SBC Mainline's device tree status is static analysis of the shipped device trees, not a hardware test.

Not generated: Armbian's image list (https://github.armbian.com/all-images.json)
changed its field names and contents between two fetches minutes apart, so
the pages link to each board's Armbian download page instead. The
woa-rk3576 hardware status has no machine-readable source; the UEFI page
links its README table.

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
| MS-README | https://github.com/gahingwoo/maskrom-studio README (status table) |
| MS-USE | https://github.com/gahingwoo/maskrom-studio/blob/main/docs/use.md |
| MS-INSTALL | https://github.com/gahingwoo/maskrom-studio/blob/main/docs/install.md |
| MS-DESIGN | https://github.com/gahingwoo/maskrom-studio/blob/main/docs/dev/design.md , section "Armbian or the firmware onto an SD card or USB drive" |
| MS-CHANGELOG | https://github.com/gahingwoo/maskrom-studio/blob/main/CHANGELOG.md (0.2.4, 0.2.5) |
| WOA | https://github.com/gahingwoo/woa-rk3576 README and docs/pin40.md |
| WDDM | https://github.com/gahingwoo/wddm-mali-g52 README |
| NPU | https://github.com/gahingwoo/woa-rk3576-npu README |

## Site-wide

| Fact | Source |
|---|---|
| LCKFB is the former brand; Armbian vendor JLCLab, names "TaishanPi 1M" / "TaishanPi 3M", IDs unchanged | A-11627, A-CSC1, A-CSC3 |
| Board lineup 1M = RK3566, 3M = RK3576, 4M = RK3588 | W-SERIES |
| LCKFB's own Android, Buildroot, Debian images and SDKs on the LCKFB wiki | W1-FLASH, W3-FLASH, W4-POSTER |

## docs/boards.md

| Fact | Source |
|---|---|
| CPU, NPU, RAM options, board size, power input of each board | see the overview page of each board below |
| Armbian board IDs and kernels | A-CSC1, A-CSC3 |
| 4M has no Armbian config | absence of any 4M file in armbian/build `config/boards/` (tree listing, 2026-12-02) |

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

## docs/taishanpi-3m/hardware.md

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

## docs/taishanpi-3m/getting-started.md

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
| flash.gahingwoo.com steps, Zadig | WF, E-FLASH |
| Default System in Boot Settings, Armbian (U-Boot) as default | E-CHOOSE, E-MENUS |
| Maskrom Studio writes Armbian to eMMC, checks SHA-256 and signature, the two "How Armbian starts" choices | MS-USE |
| Armbian onto the eMMC: status | `maskrom-status.json` (generated from MS-README) |
| Zadig/WinUSB, udev rule in .deb/.rpm | MS-INSTALL |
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

## docs/taishanpi-3m/armbian.md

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

## docs/taishanpi-3m/uefi.md

- eMMC from 28 GB, minimum releases: https://github.com/gahingwoo/edk2-rk3576/releases/tag/0.6.2, https://github.com/gahingwoo/woa-rk3576/releases/tag/0.6.3, https://github.com/gahingwoo/maskrom-studio/releases/tag/v0.2.6 (release notes).

| Fact | Source |
|---|---|
| What it is, boot chain, Linux through GRUB or EFI stub | E-README, E-REL |
| Release files, `ci` pre-release, firmware name | E-FLASH, E-REL |
| Firmware support on this board (HDMI/EDID, DSI with touch, eMMC, SD, USB-A, Ethernet, network boot, Secure Boot, fan, DP off by default, Chinese menus, on-screen keyboard) | E-TSPI3M, E-REL, E-MENUS |
| Firmware "What works" table and board notes | `edk2-board.json` (generated from E-TSPI3M) |
| Whole image replaces everything incl. stock system | E-FLASH, E-TSPI3M |
| MaskROM steps, Zadig | E-FLASH |
| flash.gahingwoo.com steps | WF, E-FLASH |
| Maskrom Studio firmware writes, "Upgrade, keeping Windows" | MS-USE; status: `maskrom-status.json` (generated) |
| Keep-the-partitions range 64 to 43647, do not write p1 | E-FLASH, WF |
| F4, Esc/F2, F9 keys | E-MENUS, E-ARMBIAN |
| Armbian (U-Boot) entry, steps, requirements, keep-the-firmware-safe warning; test status linked | E-ARMBIAN |
| Boot list 0.6.0, Boot Settings 0.6.1, Boot Style, Default System, timeout, F10 | E-CHOOSE, E-REL |
| GRUB path, installed by hand, GPU disabled | E-LINUX |
| Armbian with the firmware kept (0.2.4+) | MS-CHANGELOG, MS-USE |
| Windows and Armbian on one eMMC, defaults, UUID warning; status generated | MS-USE, `maskrom-status.json` |
| 23H2 ceiling (ARMv8.1), test-signed drivers, Test Mode | E-README, MS-USE, MS-README |
| Windows hardware status, TaishanPi 3M column | `woa-status.json` (generated from the WOA README) |
| Reset All Settings, issue tracker | E-FLASH, E-MENUS |

## docs/taishanpi-3m/faq.md

| Fact | Source |
|---|---|
| Each answer | the page it links to; power advice from W3-PSU |

## docs/taishanpi-3m/where-to-buy.md

| Fact | Source |
|---|---|
| Accessory part numbers | see accessories above |

## docs/taishanpi-1m/index.md

| Fact | Source |
|---|---|
| "LCSC Taishan-RK3566-Linux Dev Board", 70 x 45 mm, 22 nm, 4x A55 at 1.8 GHz, Mali-G52 2EE and APIs, 1 TOPS, video, 8M ISP, LPDDR4/4X 1/2/4/8 GB, eMMC 8 to 128 GB, TF up to 512 GB, USB-C 5 V 3 A, micro HDMI / eDP / DSI modes, CSI 4-lane 30-pin, USB 2.0 Type-A, 2.4 GHz Wi-Fi/BT, debug UART, 40-pin functions, speaker 1.3 W and mic via RK809-5, buttons, RGB LED | W1-POSTER |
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
| 5 V 3 A USB-C | W1-POSTER |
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
| Added June 2024 | A-6767 (merged 2024-06-20) |
| ID, kernels, U-Boot v2025.04, defconfig, DTB, empty maintainer | A-CSC1 |
| Boots on vendor | A-6767, A-11066 |
| Boots on current and edge | A-8428 |
| NPU supply 900 mV fix | A-11066 |
| Everything else "not tested" | no public test result found in the PRs above |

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
| Causes of failed boot downloads | W1-FAQ |
| New DDR, MiniLoaderAll.bin | https://wiki.lckfb.com/zh-hans/tspi-rk3566/question/miniLoader.html |

## docs/taishanpi-1m/getting-started/interfaces/debug-uart.md

| Fact | Source |
|---|---|
| GH1.25 4P, pins GND TX RX VCC, VCC tied to 5 V, 1500000 baud, electerm and MobaXterm steps, SSH steps, user root password lckfb | W1-UART |

## docs/taishanpi-1m/downloads.md

| Fact | Source |
|---|---|
| Cloud drive link, folder structure, SDK and tool files | W1-DL |
| Linux SDK repo package `tspi_linux_sdk_repo_20261116.tar.gz` | https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/linux-compilation.html |
| oshwhub links | W1-OSHW-ZH |

## docs/taishanpi-1m/hardware/open-source-hardware.md

| Fact | Source |
|---|---|
| Projects, folders, 3D case link, EasyEDA Pro steps and version | W1-OSHW-ZH |
| Locked project, filter, Save As | W1-FAQ |

## TaishanPi 1M: facts left out (sources disagree)

| Page | Item left out | Conflict |
|---|---|---|
| getting-started/install-system.md | Tool versions RKDevTool v2.93 and SDDiskTool v1.69 | The preparation list of W1-FLASH-ZH names `RKDevTool_Release_v2.93` and `SDDiskTool_v1.69.zip`; the file names in the cloud drive (W1-DL) and in the same page's steps are `RKDevTool_Release_v2.92.zip` and `SDDiskTool_v1.7.zip`, which the page uses |
| getting-started/install-system.md | The macOS flashing command line | W1-FLASH-ZH makes `upgrade_tool` executable, then runs `./upgradetool uf hdmi_20230915_update.img` (a different name) |
| downloads.md | `tspi_linux_sdk_repo_20240131.tar.gz` and its md5sum file | W1-DL lists the 20240131 package; the Linux SDK page https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/linux-compilation.html uses `tspi_linux_sdk_repo_20261116.tar.gz`; the site keeps the newer one |
| downloads.md | ADB package file name | W1-DL lists `platform-tools_r33.0.3-linux.zip`; the ADB page https://wiki.lckfb.com/zh-hans/tspi-rk3566/tool-use/adb-install-use.html names `platform-tools_r33.0.3-windows.zip` |
| faq.md | Ubuntu version of the mksquashfs.h answer | W1-FAQ's question says Ubuntu 22.04, its answer says Ubuntu 22.10 |

## TaishanPi 1M images

| Image | Source |
|---|---|
| `static/img/taishanpi-1m/getting-started/maskrom-pads.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/img-download/img-download_20240829_090938.png (cropped) |
| `static/img/taishanpi-1m/accessories/mipi-4inch-adapter.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/documentation/mipi-4inch-long-screen-adapter-board/mipi-4inch-long-screen-adapter-board_20240830_134420.png |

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
| Whole page (preparation, precautions, image path, power, boot, debug UART, ADB) | LCKFB wiki, Buildroot系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/buildroot-system-usage.html) |

| Image | Source |
|---|---|
| `static/img/taishanpi-1m/other-systems/buildroot-1.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_141501.png |

## docs/taishanpi-1m/other-systems/buildroot/system-status.md

| Fact | Source |
|---|---|
| Whole page (commands, outputs, governor descriptions) | LCKFB wiki, Buildroot系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/buildroot-system-usage.html) |

## docs/taishanpi-1m/other-systems/buildroot/peripherals.md

| Fact | Source |
|---|---|
| Whole page (LED, buttons, USB host, Wi-Fi, Bluetooth, HDMI, eDP, MIPI, audio, camera, microSD, 4G, RTC; commands, image file names) | LCKFB wiki, Buildroot系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/buildroot-system-usage.html) |
| RGB LED, AP6212, MIPI panel, RTC battery part links | LCSC product pages linked from the wiki: https://item.szlcsc.com/347869.html, https://item.szlcsc.com/2941698.html, https://item.szlcsc.com/43215251.html, https://item.szlcsc.com/5782992.html |

| Image | Source |
|---|---|
| `static/img/taishanpi-1m/other-systems/buildroot-2.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_183323.png |
| `static/img/taishanpi-1m/other-systems/buildroot-3.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_202829.png |
| `static/img/taishanpi-1m/other-systems/buildroot-4.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_070743.png |

## docs/taishanpi-1m/other-systems/buildroot/gpio-header.md

| Fact | Source |
|---|---|
| Whole page (GPIO, UART, IR, I2C, SPI, PWM tests, commands, outputs) | LCKFB wiki, Buildroot系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/buildroot-system-usage.html) |
| Wiring tables (UART3, IR, I2C, SPI, PWM pins and logic analyzer channels) | transcribed from table images on the same wiki page: https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_085326.png (UART3), https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_234901.png (IR), https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_040912.png (I2C), https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_191924.png (SPI), https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_020824.png (PWM) |
| IRM-56384 part link | https://item.szlcsc.com/73157.html (linked from the wiki) |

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

Note: images 6 to 8 are cropped to remove a Chinese caption under the drawing. Images buildroot-1 to buildroot-4 are also used on the Android pages.

## docs/taishanpi-1m/other-systems/android/index.md

| Fact | Source |
|---|---|
| Whole page (preface, preparation, precautions, power, boot, debug UART, ADB) | LCKFB wiki, Android系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/android-system-usage.html) |
| Android does not boot from microSD | LCKFB wiki, 镜像烧录教程: https://wiki.lckfb.com/zh-hans/tspi-rk3566/img-download/img-download.html |

Image: buildroot-1.webp (source listed under buildroot/index.md).

## docs/taishanpi-1m/other-systems/android/system-status.md

| Fact | Source |
|---|---|
| Whole page | LCKFB wiki, Android系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/android-system-usage.html) |

## docs/taishanpi-1m/other-systems/android/peripherals.md

| Fact | Source |
|---|---|
| Whole page (LED, buttons, USB, Wi-Fi, Bluetooth, HDMI, eDP, MIPI, panel parameters via USB/TF, audio, camera, microSD, EC20, RTC; image file names) | LCKFB wiki, Android系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/android-system-usage.html) |
| LCSC part links (RGB LED, AP6212, MIPI panel, RTC battery) | linked from the wiki: https://item.szlcsc.com/347869.html, https://item.szlcsc.com/2941698.html, https://item.szlcsc.com/43215251.html, https://item.szlcsc.com/5782992.html |

Images: buildroot-2, buildroot-3, buildroot-4 (sources listed under buildroot/peripherals.md).

## docs/taishanpi-1m/other-systems/android/gpio-header.md

| Fact | Source |
|---|---|
| Whole page | LCKFB wiki, Android系统使用文档: https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html (English: https://wiki.lckfb.com/en/tspi-rk3566/system-usage/android-system-usage.html) |
| Wiring tables and header schematic | as for buildroot/gpio-header.md (same tables and schematic on the Buildroot page) |

Images: buildroot-5 to buildroot-13 (sources listed under buildroot/gpio-header.md).

## docs/taishanpi-1m/app-development/adb.md

| Fact | Source |
|---|---|
| Whole page (install, PATH setup, commands, outputs; tool-use index folded in) | LCKFB wiki, ADB安装与使用教程: https://wiki.lckfb.com/zh-hans/tspi-rk3566/tool-use/adb-install-use.html (English: https://wiki.lckfb.com/en/tspi-rk3566/tool-use/adb-install-use.html); index: https://wiki.lckfb.com/zh-hans/tspi-rk3566/tool-use/ |
| Download center lists platform-tools_r33.0.3-linux.zip | LCKFB wiki, 资料下载中心: https://wiki.lckfb.com/zh-hans/tspi-rk3566/download-center.html |
| ADB online documentation link | https://android.googlesource.com/platform/packages/modules/adb/+/refs/heads/master/docs/user/adb.1.md (printed by adb help on the wiki page) |

## docs/taishanpi-1m/app-development/scrcpy.md

| Fact | Source |
|---|---|
| Whole page (features, requirements, download path, console output) | LCKFB wiki, Scrcpy同屏工具使用手册: https://wiki.lckfb.com/zh-hans/tspi-rk3566/tool-use/scrcpy-tool-use.html (English: https://wiki.lckfb.com/en/tspi-rk3566/tool-use/scrcpy-tool-use.html) |
| Shortcut table | transcribed from the table image on the same page: https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/tool-use/scrcpy-tool-use/scrcpy-tool-use_20240829_193437.png |
| scrcpy project and releases | https://github.com/Genymobile/scrcpy (linked from the wiki) |

## docs/taishanpi-1m/app-development/usb-rndis-network.md

| Fact | Source |
|---|---|
| Whole page (defconfig patch, board versions, steps, commands) | LCKFB wiki, USB共享网络教程【RNDIS】: https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/usb-share-network-rndis.html (no English page) |
| File names in the RNDIS folder, folder under 第06章 | cloud drive screenshot on the same page: https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/documentation/usb-share-network-rndis/usb-share-network-rndis_20241115_183509.png |
| Kernel-only update steps in RKDevTool | animation on the same page: https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/documentation/usb-share-network-rndis/usb-share-network-rndis_20241115_183445.gif |
| Windows Internet Connection Sharing steps | animation on the same page: https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/documentation/usb-share-network-rndis/usb-share-network-rndis_20241115_183814.gif |
| Cfg file is the flashing tool configuration | LCKFB wiki, 资料下载中心: https://wiki.lckfb.com/zh-hans/tspi-rk3566/download-center.html |

### Left out of docs/taishanpi-1m/other-systems/buildroot/gpio-header.md (sources disagree)

| Item | Conflict |
|---|---|
| UART3 header pin numbers | Wiki text (https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html) says pins 8 and 9 in one place, 9 and 10 in another; its wiring table (https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_085326.png) lists pin 9 as UART3_RX_M1; its header schematic (https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_031427.png) shows UART3_TX_M1 on pin 8, UART3_RX_M1 on pin 10, pin 9 GND |
| Signal name of header pin 5 (I2C test) | Wiki wiring table (https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_040912.png) says I2C2_SDA_M0; header schematic (https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_212256.png) says I2C2_SCL_M0 |
| Names of the three PWM test channels | Wiki text (https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html) calls them PWM8, PWM9, PWM10; its own device list and wiring table give pwm8, pwm9 and pwm14 |
| Note that the commands work on Buildroot with a different prompt | Wiki Buildroot page (https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html) shows Android prompts and an Android /dev listing in these examples; the shell prompt elsewhere on the page is root@RK356X |

### Left out of docs/taishanpi-1m/other-systems/android/gpio-header.md (sources disagree)

| Item | Conflict |
|---|---|
| UART3 header pin numbers | Wiki text (https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html) says pins 8 and 9, its wiring table lists pin 9 as UART3_RX_M1; header schematic (https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage/buildroot-system-usage_20240829_031427.png) shows pin 8 TX, pin 10 RX, pin 9 GND |
| Signal name of header pin 5 (I2C test) | As on the Buildroot page: table says I2C2_SDA_M0, schematic says I2C2_SCL_M0 |
| Names of the three PWM test channels | Wiki text says PWM8, PWM9, PWM10; device list gives pwm8, pwm9, pwm14 |

### Left out of docs/taishanpi-1m/other-systems/buildroot/index.md (sources disagree)

| Item | Conflict |
|---|---|
| Image to flash in the preparation list | Wiki preparation list (https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html) says the Android firmware; the flashing step on the same page says the Buildroot image hdmi_20230915_update.img |
| Note on Android vs Buildroot shell prompts | Same page shows both rk3566_tspi (Android) and root@RK356X prompts for Buildroot examples |

### Left out of docs/taishanpi-1m/other-systems/buildroot/system-status.md (sources disagree)

| Item | Conflict |
|---|---|
| Governor check after setting the NPU governor | Wiki (https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html) sets fde40000.npu/governor, then checks with cat fde60000.gpu/governor (the GPU node) |
| Commentary on the NPU ls command | Wiki command lists /sys/class/devfreq/s and fde40000.npu; listing kept verbatim, commentary removed |

### Left out of docs/taishanpi-1m/other-systems/android/system-status.md (sources disagree)

| Item | Conflict |
|---|---|
| NPU temperature (thermal_zone1, 40 °C) | Wiki (https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html) reads the NPU temperature from thermal_zone1; the same page lists thermal_zone1 as gpu-thermal |

### Left out of docs/taishanpi-1m/other-systems/android/peripherals.md (sources disagree)

| Item | Conflict |
|---|---|
| Screen size named for the MIPI panel image | Wiki (https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html) calls it the "8寸屏幕固件"; the section is the 10.1 inch panel and the file is LCKFB-TSPI-10.1inch-MIPI-TP_20241024.img |

### Left out of docs/taishanpi-1m/app-development/adb.md (sources disagree)

| Item | Conflict |
|---|---|
| ADB package file name and version | ADB page (https://wiki.lckfb.com/zh-hans/tspi-rk3566/tool-use/adb-install-use.html) says platform-tools_r33.0.3-windows.zip; download center (https://wiki.lckfb.com/zh-hans/tspi-rk3566/download-center.html) lists platform-tools_r33.0.3-linux.zip |
| `adb dmesg` command | ADB page gives `adb dmesg`; the adb help output on the same page has no dmesg command (the page's shell example runs dmesg inside adb shell, which is kept) |

### Left out of docs/taishanpi-1m/app-development/usb-rndis-network.md (sources disagree)

| Item | Conflict |
|---|---|
| Cloud drive chapter of the RNDIS folder | Wiki text (https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/usb-share-network-rndis.html) says 第07章.【立创·泰山派】系统镜像; its screenshot (https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/documentation/usb-share-network-rndis/usb-share-network-rndis_20241115_183509.png) and the download center show system images under 第06章 |

## docs/taishanpi-1m/app-development/c-cpp-programs.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, Running C and C++ programs: https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-run-c-c-plus-program.html (English: https://wiki.lckfb.com/en/tspi-rk3566/documentation/gj-run-c-c-plus-program.html) |
| `hello.c` source (transcribed from the wiki's screen recording) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/documentation/gj-run-c-c-plus-program/gj-run-c-c-plus-program_20240830_101157.gif |
| `hello.cpp` compile command and the x86 run error (from the wiki's terminal screenshots) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/documentation/gj-run-c-c-plus-program/gj-run-c-c-plus-program_20240830_115853.png, https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/documentation/gj-run-c-c-plus-program/gj-run-c-c-plus-program_20240830_073835.png |

## docs/taishanpi-1m/app-development/sqlite3.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, SQLite3 database environment setup: https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/sqlite3-database-environment-setup.html (English: https://wiki.lckfb.com/en/tspi-rk3566/documentation/sqlite3-database-environment-setup.html) |

## docs/taishanpi-1m/app-development/spi-to-can.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, SPI to CAN: https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/spi-to-can.html (English: https://wiki.lckfb.com/en/tspi-rk3566/documentation/spi-to-can.html) |
| Header pin numbers (wiki pin diagram) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/documentation/spi-to-can/spi-to-can_20240830_045210.png |
| `cansend` command and received data (wiki terminal screenshots) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/documentation/spi-to-can/spi-to-can_20240830_075908.png, https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/documentation/spi-to-can/spi-to-can_20240830_224248.png |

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
| Toolchain archive name | wiki text: `gcc-linaro-7.5.0-2019.12-x86_64_aarch64-linux-gnu.tar.xz`; wiki command unpacks `...aarch64-linux-gnu.tar` (https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/transplant-qt5.html); command kept verbatim |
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

## docs/taishanpi-1m/app-development/projects/linux-phone/index.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, 【胖妞手机】实战项目资料: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/ (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/) |
| System overview table (parts and connections) | block diagram on the same wiki page: https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/index/index_20240830_154230.png |

| Image | Source |
|---|---|
| `static/img/taishanpi-1m/projects/linux-phone/phone-project-2.webp` (shared with phone-project/index.md) | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/index/index_20240830_154127.png |

## docs/taishanpi-1m/app-development/projects/linux-phone/environment-setup.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, 第一部分：环境搭建: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/programming-environment-setup.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/programming-environment-setup.html) |

## docs/taishanpi-1m/app-development/projects/linux-phone/sdk-build.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, 第二部分：SDK编译: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/sdk-compile.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/sdk-compile.html) |

## docs/taishanpi-1m/app-development/projects/linux-phone/linux-commands.md

| Fact | Source |
|---|---|
| Whole page (steps, commands, paths) | LCKFB wiki, 第三部分：Linux常用命令: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/linux-common-commands.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/linux-common-commands.html) |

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

## docs/taishanpi-1m/app-development/projects/linux-phone/screen-bring-up/index.md

| Fact | Source |
|---|---|
| Whole page (timing terms, interface limits, HDMI device tree switch) | LCKFB wiki, 屏幕选型与调试: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html) |

| Image | Source |
|---|---|
| `static/img/taishanpi-1m/projects/linux-phone/screen-bring-up-1.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging/screen-selection-debugging_20240902_052546.png |
| `static/img/taishanpi-1m/projects/linux-phone/screen-bring-up-2.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging/screen-selection-debugging_20240902_060543.png |

## docs/taishanpi-1m/app-development/projects/linux-phone/screen-bring-up/edp.md

| Fact | Source |
|---|---|
| Whole page (eDP pinout, example panel, device tree, timings, symptoms) | LCKFB wiki, 屏幕选型与调试: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html) |
| eDP interface summary (1 eDP 1.3, 4 lanes 2.7 Gbps, PSR, 2560x1600@60Hz) | datasheet excerpt shown on the same wiki page |

## docs/taishanpi-1m/app-development/projects/linux-phone/screen-bring-up/mipi.md

| Fact | Source |
|---|---|
| Whole page (MIPI pinout, lanes, backlight current, DSI device tree, sequence format) | LCKFB wiki, 屏幕选型与调试: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html) |
| MIPI DSI TX summary (2 channels, 4 lanes, 2.5 Gbps, 1920x1080 / 2560x1440@60Hz) | RK3566 datasheet excerpt shown on the same wiki page |

| Image | Source |
|---|---|
| `static/img/taishanpi-1m/projects/linux-phone/screen-bring-up-3.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging/screen-selection-debugging_20240902_080742.png |
| `static/img/taishanpi-1m/projects/linux-phone/screen-bring-up-4.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging/screen-selection-debugging_20240902_141301.png |

## docs/taishanpi-1m/app-development/projects/linux-phone/screen-bring-up/mipi-panel-example.md

| Fact | Source |
|---|---|
| Whole page (example panel, vendor and converted init sequence, timings, patches, ILI9881C experiments) | LCKFB wiki, 屏幕选型与调试: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html) |
| Panel model CC10128007-31C, 800x1280, driver IC ILI9881C; pin 29/27 voltage notes | panel datasheet excerpts shown on the same wiki page |

| Image | Source |
|---|---|
| `static/img/taishanpi-1m/projects/linux-phone/screen-bring-up-5.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging/screen-selection-debugging_20240902_195132.png |
| `static/img/taishanpi-1m/projects/linux-phone/screen-bring-up-6.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging/screen-selection-debugging_20240902_082028.png |

## docs/taishanpi-1m/app-development/projects/linux-phone/touch-driver/index.md

| Fact | Source |
|---|---|
| Whole page (pin order, panel files, adapter board steps, kernel config, device tree) | LCKFB wiki, 第六部分：触摸驱动: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive.html) |

| Image | Source |
|---|---|
| `static/img/taishanpi-1m/projects/linux-phone/touch-driver-1.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive/touch-drive_20240902_103954.png |
| `static/img/taishanpi-1m/projects/linux-phone/touch-driver-2.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive/touch-drive_20240902_071429.png |
| `static/img/taishanpi-1m/projects/linux-phone/touch-driver-3.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive/touch-drive_20240902_183351.png |
| `static/img/taishanpi-1m/projects/linux-phone/touch-driver-4.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive/touch-drive_20240902_151134.png |
| `static/img/taishanpi-1m/projects/linux-phone/touch-driver-5.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive/touch-drive_20240902_114243.png |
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

## docs/taishanpi-1m/app-development/projects/linux-phone/phone-project/index.md

| Fact | Source |
|---|---|
| Whole page (circuit, design rules, ordering settings, soldering checks) | LCKFB wiki, 7. 手机综合项目: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html) |
| SY7201ABC datasheet link | https://atta.szlcsc.com/upload/public/pdf/source/20160903/1472896628181.pdf (linked from the wiki) |

| Image | Source |
|---|---|
| `static/img/taishanpi-1m/projects/linux-phone/phone-project-1.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project/mobile-phone-integrated-project_20240902_111609.png |
| `static/img/taishanpi-1m/projects/linux-phone/phone-project-2.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project/mobile-phone-integrated-project_20240902_103821.png |

## docs/taishanpi-1m/app-development/projects/linux-phone/phone-project/drivers.md

| Fact | Source |
|---|---|
| Whole page (GP7101 driver, device tree, screen init sequence and timing, patch names) | LCKFB wiki, 7. 手机综合项目: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html) |

## docs/taishanpi-1m/app-development/projects/linux-phone/phone-project/touch.md

| Fact | Source |
|---|---|
| Whole page (touch driver, register layout, boot logo, patch names) | LCKFB wiki, 7. 手机综合项目: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html) |

## docs/taishanpi-1m/app-development/projects/linux-phone/phone-project/android.md

| Fact | Source |
|---|---|
| Whole page (mk settings, rotation diffs, boot animation, build command, patch names) | LCKFB wiki, 7. 手机综合项目: https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html (English: https://wiki.lckfb.com/en/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html) |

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


### Left out of docs/taishanpi-1m/app-development/projects/linux-phone/sdk-build.md (sources disagree)

| Item | Conflict |
|---|---|
| Linux SDK package `tspi_linux_sdk_repo_20240131.tar.gz` (file list, md5 `a30f1d0fdb97ca994a82689fa26ba429`, tar command, directory listing) and its download, verify, unpack and sync steps; replaced by a pointer to low-level-dev/linux-sdk.md | wiki https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/sdk-compile.html uses the 20240131 package; the site keeps only `tspi_linux_sdk_repo_20261116.tar.gz` (docs/taishanpi-1m/low-level-dev/linux-sdk.md, from https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/linux-compilation.html) |
| Prefetched `buildroot_dl_4c7c9df616fb.tar.gz` and its replace step | belongs to the 20240131 package; linux-sdk.md (20261116 package) does not use it |
| Linux build dependency list | the 20261116 package adds `time` (linux-sdk.md); now points to linux-sdk.md |
| Debian mirror fix (`mirrors.163.com` options in `buster-desktop-arm64`) | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/sdk-compile.html switches to 163; linux-sdk.md says the 163 and other mirrors return 404 for Debian 10 and the 20261116 package has the fix built in; now points to linux-sdk.md#fix-for-older-sdk-packages |
| Linux config file name | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/sdk-compile.html calls it `Tspi_linux_config.cfg` in the info block and `Tspi_Linux_config.cfg` in the drive path; page now names only the folder |
| Android SDK folder name `【【SDK】Android` | doubled bracket in https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/sdk-compile.html (obvious typo); page now says "the Android SDK folder" |

### Left out of docs/taishanpi-1m/app-development/projects/linux-phone/linux-commands.md (sources disagree)

| Item | Conflict |
|---|---|
| Note that the vim example misses `vim` (`sudo filenam.txt`) | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/linux-common-commands.html shows `sudo filenam.txt` under "add sudo for root files"; listing kept verbatim, commentary removed |

### Left out of docs/taishanpi-1m/app-development/projects/linux-phone/device-tree/syntax.md (sources disagree)

| Item | Conflict |
|---|---|
| Note on the full-width comma in `compatible = "rockchip_headset"，"rockchip_headset2";` | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/device-tree.html listing uses `，`; dts syntax needs `,`; listing kept verbatim |
| Note that the `cpu@0` comment lacks its opening `/*` | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/device-tree.html `reg` example; listing kept verbatim |

### Left out of docs/taishanpi-1m/app-development/projects/linux-phone/screen-bring-up/edp.md (sources disagree)

| Item | Conflict |
|---|---|
| "Ver Blanking = 22" and the mapping `vback-porch` = Ver Blanking (and the note) | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html maps Ver Blanking (22) to `vback-porch` but its own device tree sets `vback-porch = <32>` |

### Left out of docs/taishanpi-1m/app-development/projects/linux-phone/screen-bring-up/mipi-panel-example.md (sources disagree)

| Item | Conflict |
|---|---|
| Claim that the seller's and the converted sequences have the same content, and the note on PAGE4 | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/screen-selection-debugging.html: seller line `{0x21,1,{0x30}}` vs converted `15 00 02 21 09`; both listings kept verbatim |

### Left out of docs/taishanpi-1m/app-development/projects/linux-phone/phone-project/drivers.md (sources disagree)

| Item | Conflict |
|---|---|
| Note on full-width `；` at the end of the `dsi1` snippet | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html listing uses `；`; dts needs `;`; listing kept verbatim |

### Left out of docs/taishanpi-1m/app-development/projects/linux-phone/phone-project/touch.md (sources disagree)

| Item | Conflict |
|---|---|
| Note on the missing `}` before `else if(event_flag == 1)` | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html IRQ handler listing; listing kept verbatim |
| "Each touch point takes 6 bytes" and "read length 1 + 6 x 5" | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html says 6 bytes per point but names 5 registers |

### Left out of docs/taishanpi-1m/app-development/projects/linux-phone/phone-project/android.md (sources disagree)

| Item | Conflict |
|---|---|
| File name `mytouch.c` | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html edits `my_touch/mytouch.c`; the same page's driver file is `my_touch.c`; page now names the `my_touch` directory only |

### Left out of docs/taishanpi-1m/app-development/projects/linux-phone/touch-driver/write-a-driver.md (sources disagree)

| Item | Conflict |
|---|---|
| Load-sequence listing and its note | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive.html sequence shows `my_ts_init` calling `i2c_del_driver`; the same page's code calls `i2c_add_driver` |
| Timer period sentence (200 ms vs 2 s) | https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive.html comment says 2 seconds, code uses `msecs_to_jiffies(200)`; code kept verbatim, sentence removed |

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

| Image | Source |
|---|---|
| `static/img/taishanpi-1m/projects/microduck/materials-1.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-rk3566/project-case/microduck/assembly/assembly_20261026_191004.png |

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
| Debug UART: three-pin header on the side, 1500000 baud | W4-Q (buildroot/serial-debug) |
| REC and MSK buttons | W4-POSTER |
| Loader mode sequence, MaskROM when REC is held longer, eMMC before microSD | W4-FLASH |
| CAN1_RX shared with audio output control, AUTO/MAN jumper | W4-SDK (android14/can, buildroot/can, debian/can) |
| 0+0 variant: LPDDR5 315-ball, eMMC 5.1, vendor list file names and status flags | W-MEM |

## docs/taishanpi-4m/getting-started/ (index, install-system, boot-from-microsd, maskrom)

| Fact | Source |
|---|---|
| Complete and partition images, driver and tool file names, RKDevTool tabs, Erase All, partition files, RK3566 display bug, Loader sequence | W4-FLASH |
| eMMC boots before microSD, SDDiskTool steps | W4-FLASH (tf-card-launch) |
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
| CSI0 to CSI3 positions, IMX415, OV5695 on CSI0 only, tuning file path | W4-Q camera |
| ES8388 card numbers, recording commands, 10 cm | W4-Q audio |
| Two Ethernet ports cannot share an IP address | W4-Q android14/ethernet |
| Wi-Fi cards, M.2 E-key works with every image, mini PCIe needs its own image, commands | W4-Q pcie, W4-SHOP |
| EC20 model, Debian `usbnet` command, Ubuntu settings | W4-Q pcie |
| NVMe 2280, PCIe 3.0, shown as USB drive on Android, accelerator needs driver loaded by hand | W4-Q pcie |
| mSATA image names and mount commands; desktop password `lckfb` | W4-Q pcie |
| USB 3.0 blue, mount points, speed loop | W4-Q usb |
| microSD mount points | W4-Q tf |
| RTC commands | W4-Q buildroot/rtc |
| IR receiver, no VDD_LOGIC wake-up, `evtest` | W4-Q Infrared |
| ADB install, scrcpy | W4-Q adb |
| Serial header, 1500000 baud, MobaXterm | W4-Q serial-debug |

## docs/taishanpi-4m/low-level-dev/

| Fact | Source |
|---|---|
| VMware and Samba setup | W4-SDK host-setup/vmware-ubuntu22, host-setup/samba-setup |
| Android host minimum, kernel 6.1.99, lunch targets, build.sh options, kernel-only steps (the wiki page ends after the alias) | W4-SDK android14/sdk-setup, image-compilation, kernel-compilation. The Android image page also names rk3576 kernel configs; left out as a conflict |
| Linux host minimum, kernel 6.1.141, configs, dl cache, build and kernel commands | W4-SDK buildroot/*, debian/* |
| Display paths, include lines, 8K defines, DSI and eDP | W4-SDK */display-switch. The vp1 and vp2 resolution figures on that page are left out (4096x4320 looks wrong); the DP .dtsi file name differs between two places on the page, so only the include line is given |
| `mSATA_AND_PCIE`, `Audio_AND_CAN_Control` | W4-SDK */PCie, */PCie-mSATA, */can |

## docs/taishanpi-4m/app-development/rkllm.md

| Fact | Source |
|---|---|
| Model zoo share and password, files, commands, special tokens | W4-RKLLM |

## docs/taishanpi-4m/other-systems/index.md, downloads.md, faq.md

| Fact | Source |
|---|---|
| Image folders and variants, kernels, logins | W4-DL, W4-Q, W4-SDK |
| Download center link, tool file names, extra ADB and scrcpy shares | W4-DL, W4-FLASH, W4-Q adb |
| FAQ answers | the pages linked from each answer |

## docs/taishanpi-4m/accessories.md, armbian/index.md, where-to-buy.md

| Fact | Source |
|---|---|
| Wi-Fi card part numbers, models | L-C56508642/3/4 |
| Wi-Fi kits include antennas, Wi-Fi and Bluetooth | W4-SHOP |
| Slots for RTL8852BE/CE | W4-POSTER |
| EC20, screens | W4-Q pcie, mipi |
| Four IMX415 cameras at 4K 30 fps | W4-POSTER |
| 0+0 variant: no support, no after-sales, no returns | W4-SHOP |
| No Armbian config | armbian/build tree, 2026-12-02 |

## TaishanPi 4M images

All from the LCKFB wiki, converted to WebP (at most 1000 px wide).
Base URL `https://wiki.lckfb.com/storage/images/zh-hans/tspi-4-rk3588/`.

| File | Source (under the base URL) | Wiki page |
|---|---|---|
| `static/img/taishanpi-4m/hdmi-out.webp` | `quick/android14/HDMI-TX/HDMI-TX_20261116_115822.png` | android14/HDMI-TX |
| `static/img/taishanpi-4m/camera-csi.webp` | `quick/ubuntu/camera/camera_20261117_175058.png` | camera pages |
| `static/img/taishanpi-4m/edp.webp` | `quick/android14/edp/edp_20261127_193952.png` | edp pages |
| `static/img/taishanpi-4m/mipi-dsi.webp` | `quick/android14/mipi/mipi_20261116_120021.png` | android14/mipi |
| `static/img/taishanpi-4m/usb.webp` | `quick/buildroot/usb/usb_20261113_174211.png` | usb pages |
| `static/img/taishanpi-4m/nvme.webp` | `quick/android14/pcie/pcie_20261202_162415.png` | android14/pcie |
| `static/img/taishanpi-4m/msata.webp` | `quick/android14/pcie/pcie_20261202_153722.png` | android14/pcie |
| `static/img/taishanpi-4m/wifi-mini-pcie.webp` | `quick/android14/pcie/pcie_20261202_162502.png` | android14/pcie |
| `static/img/taishanpi-4m/wifi-m2-e-key.webp` | `quick/android14/pcie/pcie_20261202_162524.png` | android14/pcie |
| `static/img/taishanpi-4m/microsd.webp` | `quick/android14/tf/tf_20261202_154154.png` | android14/tf |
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
| `static/img/boards/taishanpi-1m.webp`, `static/img/hardware/taishanpi-1m-front.webp` | Armbian `board-images/lckfb-taishanpi.png` (see Hardware pages below) | cropped |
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
number marks is identified by LCKFB's annotated interface images; the
marker is placed where that connector is on the clean photo.

| Board | View | Photo source | Identified by |
|---|---|---|---|
| 3M | front, 18 markers | Armbian board image `board-images/lckfb-taishanpi-3m.png`, https://github.com/armbian/armbian.github.io/blob/main/board-images/lckfb-taishanpi-3m.png (added in https://github.com/armbian/armbian.github.io/commit/0690ac18fd63b02cd823c1b2c87c0ac3c24cf414, armbian/armbian.github.io#556) | W3-POSTER, "资源标注" top view |
| 3M | rear, 4 markers | LCSC C54110287 photo https://assets.lcsc.com/images/lcsc/900x900/20260828_LCSC-boards-LCKFB-TSPI3M-RK3576-4G-64G_C54110287_back.jpg (cropped) | W3-POSTER, "资源标注" bottom view; microSD upper / SIM lower: W3-TF |
| 1M | front, 13 markers | Armbian board image `board-images/lckfb-taishanpi.png`, https://github.com/armbian/armbian.github.io/blob/main/board-images/lckfb-taishanpi.png (last changed in https://github.com/armbian/armbian.github.io/commit/ecb36126cc2d8b593d89d70e4c50da69cbe9ab85) | W1-POSTER, English "resource annotation diagram", left (top) view |
| 1M | rear, 3 markers | LCSC C54110288 photo https://assets.lcsc.com/images/lcsc/900x900/20260227_LCSC-boards-LCKFB-TSPI-RK3566-2G-16G-International-Edition_C54110288_back.jpg (cropped) | W1-POSTER, right (bottom) view; "EXP" silkscreen |
| 4M | front, 21 markers | https://wiki.lckfb.com/storage/images/zh-hans/tspi-series/index/index_20261129_173522.png (cropped) | W4-POSTER, "资源标注图" top view |
| 4M | rear, 8 markers | https://wiki.lckfb.com/storage/images/zh-hans/tspi-4-rk3588/quick/buildroot/tf/tf_20261113_192824.png (cropped to the board, leaving out the inserted-card graphic) | W4-POSTER, "资源标注图" bottom view |

Left out for lack of a clear identification on the photo: the 3M PWRON
pads, LEDs on the 1M (RGB, 3V3), the 1M rear FPC connectors (MIPI DSI, TP,
MIPI CSI), the 1M MaskROM contacts (described in text instead), chips that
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
| C54110288 | LCKFB-TSPI-RK3566-2G-16G-INT | 1M | 1M index, where to buy; rear photo |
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
| EC20 module Quectel EC20CEHDLG-MINIPCIE-C, LCSC C2916192, used by LCKFB's 3M guide | https://wiki.lckfb.com/en/tspi-3-rk3576/system-usage/debian12-usage/ec20-4g-internet.html ("Model: EC20CEHDLG-MINIPCIE-C", "LCSC Mall Number: C2916192"); listing https://www.lcsc.com/product-detail/C2916192.html (brand Quectel; the listing does not name a board) |
| IMX415 camera: no LCSC listing found | LCKFB's 3M camera page links a Taobao listing, not LCSC (https://wiki.lckfb.com/en/tspi-3-rk3576/system-usage/debian12-usage/mipi-camera.html); LCSC-boards listings in category 848 and the part numbers next to C54110287, C55160086 and C56508640 have no camera |
| MaskROM steps for the 3M | E-FLASH, MS-USE; wording from the maintainer |
| `static/img/boards/taishanpi-3m-maskrom-pads.webp` | annotated by gahingwoo; base photo: LCKFB product photo of the TaishanPi 3M |

## docs/taishanpi-3m/npu.md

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
| LCKFB AI guides for RK3576 | https://wiki.lckfb.com/en/tspi-3-rk3576/ai/ , https://wiki.lckfb.com/en/tspi-3-rk3576/ai/chat-model/rkllm-quick-start.html |
| Windows NPU driver | https://github.com/gahingwoo/woa-rk3576-npu (README) |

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

