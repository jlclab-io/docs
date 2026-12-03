---
id: boards
title: Boards
description: The JLCLab TaishanPi boards side by side, and where each one's documentation starts.
---

import {ArmbianBoardId, ArmbianKernelsFor, ArmbianNote, CompareBoards} from '@site/src/components/Generated';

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
| UEFI firmware | no | [yes](./taishanpi-3m/other-systems/uefi.md) | no |

<ArmbianNote />

The specifications come from each board's overview page, which lists its
sources. RAM and storage depend on the variant you buy.

## Which operating system

These pages cover [Armbian](https://www.armbian.com/), a Debian and Ubuntu
based distribution for Arm boards, and on the TaishanPi 3M also UEFI
firmware. LCKFB's own Android, Buildroot and Debian images and their SDKs
are documented on the [LCKFB wiki](https://wiki.lckfb.com/en/).

Armbian still lists both boards under their old IDs, <ArmbianBoardId soc="rk3566" /> and
<ArmbianBoardId soc="rk3576" />. The display names were changed to "TaishanPi 1M" and
"TaishanPi 3M" with vendor JLCLab, without changing the IDs, so existing
images and upgrades keep working.
