---
id: boards
title: 开发板一览
description: JLCLab TaishanPi 系列开发板对比，以及各板文档的入口。
---

import {ArmbianBoardId, ArmbianKernelsFor, ArmbianNote, CompareBoards, MainlineTree} from '@site/src/components/Generated';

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
| 主线 Linux 里的设备树 | <MainlineTree soc="rk3566" /> | <MainlineTree soc="rk3576" /> | <MainlineTree soc="rk3588" /> |
| Windows on Arm（通过社区 UEFI 固件） | [可以](./taishanpi-1m/other-systems/uefi.md) | [可以](./taishanpi-3m/other-systems/windows.md) | [可以](./taishanpi-4m/other-systems/windows.md) |
| 从这里开始 | [快速上手](./taishanpi-1m/getting-started/quick-start.md) | [快速上手](./taishanpi-3m/getting-started/quick-start.md) | [快速上手](./taishanpi-4m/getting-started/index.md) |

<ArmbianNote />

以上规格出自各板概览页，来源见概览页。内存和存储容量取决于购买的版本。

## 用什么系统 {#which-operating-system}

| 你想要 | 选 |
|---|---|
| 日常用的 Linux，能持续更新 | [Armbian](https://www.armbian.com/)，基于 Debian 和 Ubuntu |
| Android，或者想跟着原厂教程学 | 原厂镜像：[1M](./taishanpi-1m/other-systems/index.md)、[3M](./taishanpi-3m/other-systems/vendor-images.md)、[4M](./taishanpi-4m/other-systems/index.md) |
| Windows 11 | 先装 UEFI 固件，再装 Windows：[1M](./taishanpi-1m/other-systems/uefi.md)、[3M](./taishanpi-3m/other-systems/windows.md)、[4M](./taishanpi-4m/other-systems/windows.md) |

Armbian 的文件名里用的是上表中的旧板卡 ID。

## 需要什么电脑 {#which-computer}

大多数系统要用电脑通过 USB 写进板子，但不是每种电脑都能做每件事：

| 要做的事 | Windows 电脑（x64） | Linux 或 macOS 电脑 |
|---|---|---|
| 把原厂镜像写进 eMMC | 三块板都可以（RKDevTool） | 三块板都可以（Maskrom Studio 的[**刷入 update.img**](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/factory.md)，1M 和 4M 在高级模式里） |
| 把 Armbian 写进 microSD 卡 | 可以 | 可以 |
| 通过 USB 把 Armbian 写进 eMMC | 只有 3M，而且是和 UEFI 固件一起 | 1M、3M 和 4M |
| 只写 UEFI 固件 | 不行 | 1M、3M 和 4M |
| 把 Windows 装到 eMMC | 只有 3M | 1M、3M 和 4M |

哪些在哪块板上跑过，见[测试记录](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/dev/testing.md#tested)（英文）。
和 Maskrom Studio 有关的几行会随它的版本变化：[最新情况](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/install.md#windows)。

有不认识的词，看[名词解释](./glossary.md)。遇到问题，看[故障排除](./troubleshooting.md)。
