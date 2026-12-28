---
id: boards
title: Boards
description: The JLCLab TaishanPi boards side by side, and where each one's documentation starts.
---

import {ArmbianBoardId, ArmbianKernelsFor, ArmbianNote, CompareBoards, MainlineTree} from '@site/src/components/Generated';

# Boards

JLCLab makes three TaishanPi development boards. LCKFB (立创开发板) is the
former brand name, and you will still see it on the boards, in LCSC part
names such as `LCKFB-TSPI-...` and in the Armbian board IDs.

<CompareBoards />

| | [TaishanPi 1M](./taishanpi-1m/index.md) | [TaishanPi 3M](./taishanpi-3m/index.md) | [TaishanPi 4M](./taishanpi-4m/index.md) |
|---|---|---|---|
| SoC | Rockchip RK3566 | Rockchip RK3576 | Rockchip RK3588 |
| CPU | 4x Cortex-A55, up to 1.8 GHz | 4x Cortex-A72 + 4x Cortex-A53, up to 2.2 GHz | 4x Cortex-A76 + 4x Cortex-A55, up to 2.4 GHz |
| NPU | 1 TOPS | 6 TOPS | 6 TOPS |
| RAM options | 1, 2, 4, 8 GB LPDDR4/4X | 2, 4, 8, 16 GB LPDDR5 | 8 GB LPDDR5 |
| Board size | 70 x 45 mm | 85 x 57 mm | 120 x 85 mm |
| Power input | USB-C 5 V 3 A | USB-C 5 V (official adapter 5 V 3 A) | DC jack 12 V, at least 3 A |
| Armbian board ID | <ArmbianBoardId soc="rk3566" /> | <ArmbianBoardId soc="rk3576" /> | <ArmbianBoardId soc="rk3588" /> |
| Armbian kernels | <ArmbianKernelsFor soc="rk3566" /> | <ArmbianKernelsFor soc="rk3576" /> | <ArmbianKernelsFor soc="rk3588" /> |
| Device tree in mainline Linux | <MainlineTree soc="rk3566" /> | <MainlineTree soc="rk3576" /> | <MainlineTree soc="rk3588" /> |
| Windows on Arm, through a community UEFI firmware | [yes](./taishanpi-1m/other-systems/uefi.md) | [yes](./taishanpi-3m/other-systems/windows.md) | [yes](./taishanpi-4m/other-systems/windows.md) |
| Start here | [Quick start](./taishanpi-1m/getting-started/quick-start.md) | [Quick start](./taishanpi-3m/getting-started/quick-start.md) | [Quick start](./taishanpi-4m/getting-started/index.md) |

<ArmbianNote />

The specifications come from each board's overview page, which lists its
sources. RAM and storage depend on the variant you buy.

## Which operating system

| You want | Take |
|---|---|
| Linux for daily use, with updates | [Armbian](https://www.armbian.com/), based on Debian and Ubuntu |
| Android, or to follow the vendor's guides | A vendor image: [1M](./taishanpi-1m/other-systems/index.md), [3M](./taishanpi-3m/other-systems/vendor-images.md), [4M](./taishanpi-4m/other-systems/index.md) |
| Windows 11 | The UEFI firmware first, then Windows: [1M](./taishanpi-1m/other-systems/uefi.md), [3M](./taishanpi-3m/other-systems/windows.md), [4M](./taishanpi-4m/other-systems/windows.md) |

Armbian's file names use the older board IDs from the table above.

## Which computer you need {#which-computer}

Most systems are written to the board from a computer over USB. Not every
job works from every computer:

| Job | Windows PC (x64) | Linux or macOS computer |
|---|---|---|
| Vendor image onto the eMMC | yes, all boards (RKDevTool) | yes, all boards (Maskrom Studio, [**Write an update.img**](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/factory.md); 1M and 4M in Advanced mode) |
| Armbian onto a microSD card | yes | yes |
| Armbian onto the eMMC over USB | 3M only, together with the UEFI firmware | 1M, 3M and 4M |
| UEFI firmware alone | no | 1M, 3M and 4M |
| Windows onto the eMMC | 3M only | 1M, 3M and 4M |

What has run on which board:
[test record](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/dev/testing.md#tested).
The Maskrom Studio rows change with its releases:
[current list](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/install.md#windows).

A word you do not know? [Words used on these pages](./glossary.md).
Something does not work? [Troubleshooting](./troubleshooting.md).
