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
| W1-FAQ | LCKFB wiki, 1M FAQ: https://wiki.lckfb.com/en/tspi-rk3566/question/ |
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

## docs/taishanpi-1m/hardware.md

| Fact | Source |
|---|---|
| MaskROM contact points near the micro HDMI port | W1-FLASH |
| 70.0 x 45.0 mm, hole spacing 60.8 x 35.9 mm | W1-POSTER (dimension drawing) |
| 40-pin default table and alternatives | W1-PIN |
| 3 V maximum on GPIO | W1-PIN |
| Open-source project, locked, Save As | W1-OSHW, W1-FAQ |
| Power and audio module projects | W1-OSHW |
| 1500000 8N1 | A-DTS1 (`stdout-path = "serial2:1500000n8"`) |
| Loader and MaskROM sequences, contact points near micro HDMI | W1-FLASH |
| TF boot documented for variants without eMMC | W1-FLASH |

## docs/taishanpi-1m/getting-started.md

| Fact | Source |
|---|---|
| 5 V 3 A USB-C | W1-POSTER |
| Ethernet only through the 39-pin connector | W1-POSTER, L-1M brief |
| Armbian page, ID, kernels | A-DL, A-CSC1 |
| First start prompts | MS-USE |

## docs/taishanpi-1m/accessories.md

| Fact | Source |
|---|---|
| 10.1 inch screen specs | L-C41409463 |
| Brief shows it on the 1M (RK3566) | L-C41409463 brief, page 3 |
| 3.1 inch board: size, connectors, mic and speaker for TaishanPi | L-C42388916 brief |
| OV5695 camera | W1-FAQ |
| 4-inch MIPI adapter page | https://wiki.lckfb.com/en/tspi-rk3566/documentation/mipi-4inch-long-screen-adapter-board.html |
| Power and audio modules | W1-OSHW |

## docs/taishanpi-1m/armbian.md

| Fact | Source |
|---|---|
| Added June 2024 | A-6767 (merged 2024-06-20) |
| ID, kernels, U-Boot v2025.04, defconfig, DTB, empty maintainer | A-CSC1 |
| Boots on vendor | A-6767, A-11066 |
| Boots on current and edge | A-8428 |
| NPU supply 900 mV fix | A-11066 |
| Everything else "not tested" | no public test result found in the PRs above |

## docs/taishanpi-1m/faq.md and where-to-buy.md

| Fact | Source |
|---|---|
| LCSC parts and models | L-1M |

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

## docs/taishanpi-1m/armbian.md: NPU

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

