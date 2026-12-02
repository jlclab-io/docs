# Sources

Every fact on the site traces to a public source listed here, by page.
Facts without a source are marked `TODO(source needed)` in the page itself.
Retrieved 2026-12-02 unless noted.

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
| W4-OSHW | LCKFB wiki, 4M open-source hardware (link empty): https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/open-source-hardware/ |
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
| SoC 8 nm, CPU 4x A72 + 4x A53 up to 2.2 GHz, GPU Mali-G52 MC3 and APIs, NPU 6 TOPS, video decode, 16 MP ISP, LPDDR5 2/4/8/16 GB, eMMC 32/64/128 GB, USB-C power 5 V up to 4 A power only, HDMI 4K120, DSI 2560x1600@60, DP 4K120 on OTG+DP, 3x CSI 4-lane, USB 3.0 x1, USB 2.0 x3, USB-C OTG for flashing and DP, Gigabit, Wi-Fi 2.4/5 GHz + BT 5.2, mini PCIe uses, TF+SIM holder, 40-pin functions incl. CAN, onboard mic + 3.5 mm jack, debug UART, RESET/REC buttons, PWRON/MaskROM pads, LEDs, RTC connector, 5 V fan connector, 10-layer PCB, 85.0 x 57.0 mm, box contents (board, 2.4G antenna) | W3-POSTER |
| AP6256 module, RK806S-5 PMIC | W3-BOM, W3-POSTER (annotation) |
| ES8388 codec | W3-POSTER (annotation), A-11324 |
| Community project list | E-README ("Related projects"), WF |
| Photo `static/img/boards/taishanpi-3m.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-series/index/index_20251230_133407.jpg (W-SERIES), resized |

## docs/taishanpi-3m/hardware.md

| Fact | Source |
|---|---|
| Connector positions, top and bottom | W3-POSTER (annotated photos) |
| MSK pads under the RK3576 silkscreen | E-TSPI3M, E-FLASH |
| 85.0 x 57.0 mm | W3-POSTER |
| 40-pin table | W3-PIN; cross-checked against WOA docs/pin40.md (UART4, I2C7, I2C8, SPI1, pins 37/40 GPIO2_A6/A7) |
| Header signals 3.3 V | WOA docs/pin40.md |
| CAN listed as a header function | W3-POSTER |
| Schematic link | W3-OSHW |
| Debug UART 1500000 8N1 | E-TSPI3M, E-README |
| Debug header marked `G R T` next to HDMI | W3-POSTER annotation ("串口调试"); silkscreen visible in the W-SERIES photo |
| eMMC tried before the microSD card | W3-TF |
| Loader mode sequence, REC held too long gives MaskROM, OTG Type-C port | W3-FLASH |
| MaskROM via MSK pads and OTG+DP, F4 in UEFI, USB ID 2207:350e, MaskROM cannot be overwritten | E-FLASH |
| No power button | E-TSPI3M |

## docs/taishanpi-3m/getting-started.md

| Fact | Source |
|---|---|
| Official 5 V / 3 A adapter, use the PWR port, not OTG | W3-PSU |
| Serial console | E-TSPI3M |
| eMMC first; erase eMMC with RKDevTool Erase All to boot from the card | W3-TF, W3-FLASH |
| Board ships with a stock system on eMMC | E-TSPI3M ("This replaces LCKFB's stock system") |
| edk2 board notes: never boots from SD alone | E-TSPI3M, E-FLASH |
| Download center | W3-DL |
| Armbian download page and board ID | A-DL, A-CSC3, A-11627 |
| vendor 6.1 / edge 7.3, camera vendor only, DP 2560x1440 on edge | A-11324 |
| Any image writer works | E-ARMBIAN ("with any image writer") |
| microSD on top, SIM below, slot on the bottom side | W3-TF |
| Board starts when power is applied | E-TSPI3M |
| First start asks for root password, user, time zone | MS-USE ("Windows and Armbian on one eMMC") |
| Screen detection reboots once | A-SCREEN, A-11324 |
| Maskrom Studio writes Armbian to eMMC, checks SHA-256 and signature, "Armbian's own U-Boot replaces the firmware" and "Keep the UEFI firmware" choices | MS-USE |
| Armbian onto the eMMC listed as CI only | MS-README |
| Zadig/WinUSB, udev rule in .deb/.rpm | MS-INSTALL |

## docs/taishanpi-3m/accessories.md

| Fact | Source |
|---|---|
| 10.1 inch screen C41409463: model, 800x1280, RGB888, 250 cd/m², ILI9881C, GT9271, 5-point, 4-lane DSI, 31-pin 0.3 mm FPC, 6-pin touch, 159 x 240 mm | L-C41409463 (page and brief) |
| Works on vendor and edge with touch, overlay name | A-11324, A-OVL |
| 1200x1920 screen overlay, not tested | A-OVL |
| 3.1 inch C42388916: model, 75.3 x 43.4 mm, intended for 1M and Lushan Pi K230 | L-C42388916 (page and brief) |
| 3.1 inch 480x800, CST128, overlay not tested, no touch on edge | A-OVL, A-11324 |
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

| Fact | Source |
|---|---|
| What it is, boot chain, Linux through GRUB or EFI stub | E-README, E-REL |
| Release files, `ci` pre-release, firmware name | E-FLASH, E-REL |
| Firmware support on this board (HDMI/EDID, DSI with touch, eMMC, SD, USB-A, Ethernet, network boot, Secure Boot, fan, DP off by default, Chinese menus, on-screen keyboard) | E-TSPI3M, E-REL, E-MENUS |
| USB-C 5 V at power-on only, RTC loses time, NTP, fan full speed, serial | E-TSPI3M, E-MENUS |
| Whole image replaces everything incl. stock system | E-FLASH, E-TSPI3M |
| MaskROM steps, Zadig | E-FLASH |
| flash.gahingwoo.com steps | WF, E-FLASH |
| Maskrom Studio firmware writes, "Upgrade, keeping Windows", CI only | MS-USE, MS-README |
| Keep-the-partitions range 64 to 43647, do not write p1 | E-FLASH, WF |
| F4, Esc/F2, F9 keys | E-MENUS, E-ARMBIAN |
| Armbian (U-Boot) entry, steps, requirements, test status, keep-the-firmware-safe warning | E-ARMBIAN |
| Boot list 0.6.0, Boot Settings 0.6.1, Boot Style, Default System, timeout, F10 | E-CHOOSE, E-REL |
| GRUB path, installed by hand, GPU disabled | E-LINUX |
| Armbian with the firmware kept (0.2.4+) | MS-CHANGELOG, MS-USE |
| Windows and Armbian on one eMMC, defaults, UUID warning, untested/off by default | MS-USE, MS-README |
| 23H2 ceiling (ARMv8.1), test-signed drivers, Test Mode | E-README, MS-USE, MS-README |
| Windows hardware status | WOA README (linked, not copied) |
| Reset All Settings, issue tracker | E-FLASH, E-MENUS |

## docs/taishanpi-3m/faq.md

| Fact | Source |
|---|---|
| Each answer | the page it links to; power advice from W3-PSU |

## docs/taishanpi-3m/where-to-buy.md

| Fact | Source |
|---|---|
| Product page link for the 2026-02-09 batch | W3-BOM |
| Accessory part numbers | see accessories above |

## docs/taishanpi-1m/index.md

| Fact | Source |
|---|---|
| "LCSC Taishan-RK3566-Linux Dev Board", 70 x 45 mm, 22 nm, 4x A55 at 1.8 GHz, Mali-G52 2EE and APIs, 1 TOPS, video, 8M ISP, LPDDR4/4X 1/2/4/8 GB, eMMC 8 to 128 GB, TF up to 512 GB, USB-C 5 V 3 A, micro HDMI / eDP / DSI modes, CSI 4-lane 30-pin, USB 2.0 Type-A, 2.4 GHz Wi-Fi/BT, debug UART, 40-pin functions, speaker 1.3 W and mic via RK809-5, buttons, RGB LED | W1-POSTER |
| GH1.25 input 12 V 2 A (English) vs 5 to 18 V 2 A (Chinese brief and diagram) | W1-POSTER, L-1M brief |
| 39-pin connector signals | L-1M brief ("39Pin 高速信号扩展接口"), W1-POSTER ("Bottom layer, high-speed 39Pin expansion interface") |
| Variants without eMMC exist ("1+0") | W1-FLASH |
| First sold as "Taishan Pi" | A-11488 (https://github.com/armbian/build/pull/11488) |
| Photo `static/img/boards/taishanpi-1m.webp` | https://assets.lcsc.com/images/lcsc/900x900/20260227_LCSC-boards-LCKFB-TSPI-RK3566-2G-16G-International-Edition_C54110288_front.jpg (L-1M) |

## docs/taishanpi-1m/hardware.md

| Fact | Source |
|---|---|
| Connector list, top and bottom | W1-POSTER (English annotation diagram) |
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
| "International Edition" | file name of the C54110288 product photos |
| "2+16" naming (RAM + eMMC) | W1-FLASH |
| C19273298 page not found | https://www.lcsc.com/product-detail/C19273298.html, checked 2026-12-02 |

## docs/taishanpi-4m/index.md

| Fact | Source |
|---|---|
| All specifications, interfaces, box contents, 12-layer PCB, 120 x 85 mm, 8 GB + 64 GB headline, 48 MP ISP, Android 14 / Debian 12 / Buildroot | W4-POSTER |
| Silkscreen "LCSC-Taishan PI 4M" | photo below |
| Photo `static/img/boards/taishanpi-4m.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-series/index/index_20261129_173522.png (W-SERIES), resized |

## docs/taishanpi-4m/hardware.md

| Fact | Source |
|---|---|
| Connector positions, M.2 silkscreen vs annotation | W4-POSTER |
| CAN and ADC connectors | W4-POSTER |
| I2C-IO page "to be updated" | W4-IO |
| Schematic link empty | W4-OSHW |
| Download center | W4-DL |
| REC and MSK buttons | W4-POSTER |

## docs/taishanpi-4m/accessories.md, armbian.md, where-to-buy.md

| Fact | Source |
|---|---|
| Wi-Fi card part numbers, models, zero stock, no photos | L-C56508642/3/4 |
| Slots for RTL8852BE/CE | W4-POSTER |
| Four IMX415 cameras at 4K 30 fps | W4-POSTER |
| No Armbian config | armbian/build tree, 2026-12-02 |

## Images

| File | Source URL | Notes |
|---|---|---|
| `static/img/boards/taishanpi-3m.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-series/index/index_20251230_133407.jpg | resized to 1200 px wide; the board silkscreen carries the Chinese product name |
| `static/img/boards/taishanpi-4m.webp` | https://wiki.lckfb.com/storage/images/zh-hans/tspi-series/index/index_20261129_173522.png | resized to 1200 px wide |
| `static/img/boards/taishanpi-1m.webp` | https://assets.lcsc.com/images/lcsc/900x900/20260227_LCSC-boards-LCKFB-TSPI-RK3566-2G-16G-International-Edition_C54110288_front.jpg | cropped to the board, LCSC watermark partly visible |
| `static/img/accessories/screen-10-1in-c41409463.webp` | https://assets.lcsc.com/images/lcsc/900x900/20240928_LCSC-boards-LCKFB-TSPI-10-1inch-MIPI-TP_C41409463_front.jpg | LCSC watermark |
| `static/img/logo.svg`, `static/img/favicon.svg` | drawn for this site | |
