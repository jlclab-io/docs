---
id: boards
title: 开发板一览
description: JLCLab TaishanPi 系列开发板对比，以及各板文档的入口。
---

import {ArmbianBoardId, ArmbianKernelsFor, ArmbianNote, CompareBoards} from '@site/src/components/Generated';

# 开发板一览 {#boards}

JLCLab 推出了三款 TaishanPi 开发板。LCKFB（立创开发板）是此前使用的品牌名，
板子丝印、立创商城的型号（如 `LCKFB-TSPI-...`）和 Armbian 的板卡 ID 里仍能看到它。

<CompareBoards />

| | [TaishanPi 1M](./taishanpi-1m/index.md) | [TaishanPi 3M](./taishanpi-3m/index.md) | [TaishanPi 4M](./taishanpi-4m/index.md) |
|---|---|---|---|
| SoC | Rockchip RK3566 | Rockchip RK3576 | Rockchip RK3588 |
| CPU | 4 x Cortex-A55，最高 1.8 GHz | 4 x Cortex-A72 + 4 x Cortex-A53，最高 2.2 GHz | 4 x Cortex-A76 + 4 x Cortex-A55，最高 2.4 GHz |
| NPU | 1 TOPS | 6 TOPS | 6 TOPS |
| 内存 | 1、2、4、8 GB LPDDR4/4X | 2、4、8、16 GB LPDDR5 | 8 GB LPDDR5 |
| 板子尺寸 | 70 x 45 mm | 85 x 57 mm | 120 x 85 mm |
| 供电 | USB-C 5 V 3 A | USB-C 5 V（官方适配器 5 V 3 A） | DC 12 V，至少 3 A |
| Armbian 板卡 ID | <ArmbianBoardId soc="rk3566" /> | <ArmbianBoardId soc="rk3576" /> | <ArmbianBoardId soc="rk3588" /> |
| Armbian 内核 | <ArmbianKernelsFor soc="rk3566" /> | <ArmbianKernelsFor soc="rk3576" /> | <ArmbianKernelsFor soc="rk3588" /> |
| UEFI 固件 | 无 | [有](./taishanpi-3m/other-systems/uefi.md) | 无 |

<ArmbianNote />

以上规格出自各板概览页，来源见概览页。内存和存储容量取决于购买的版本。

## 用什么系统 {#which-operating-system}

本站介绍 [Armbian](https://www.armbian.com/)（面向 Arm 开发板、基于 Debian 和 Ubuntu
的发行版），TaishanPi 3M 另外介绍 UEFI 固件。LCKFB 官方的 Android、Buildroot、Debian
镜像和 SDK 请看[立创开发板 wiki](https://wiki.lckfb.com/)。

Armbian 里两块板子仍沿用原来的 ID：<ArmbianBoardId soc="rk3566" /> 和 <ArmbianBoardId soc="rk3576" />。显示名称已改为
"TaishanPi 1M" 和 "TaishanPi 3M"，厂商改为 JLCLab，ID 没变，所以已有的镜像和升级不受影响。
