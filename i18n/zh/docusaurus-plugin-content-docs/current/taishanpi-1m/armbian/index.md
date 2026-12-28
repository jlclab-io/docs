---
title: TaishanPi 1M 上的 Armbian
sidebar_label: Armbian
description: JLCLab TaishanPi 1M 的 Armbian 内核、引导程序和公开测试情况。
---

import {ArmbianBoard, ArmbianImages, ArmbianMaintainer, CompareWithOthers, DeviceTreeStatus} from '@site/src/components/Generated';

# TaishanPi 1M 上的 Armbian {#armbian-on-the-taishanpi-1m}

**适用于：** Armbian

Armbian 以社区支持板卡（community）的形式支持 JLCLab TaishanPi 1M。安装方法见[快速上手](../getting-started/quick-start.md)；
使用方法（首次登录、armbian-config、网络、SSH、更新）见[系统使用](/system-usage)。

<ArmbianMaintainer slug="lckfb-taishanpi" line />

<ArmbianBoard slug="lckfb-taishanpi" />

## 下载 {#download}

选一个喜欢的桌面：

<ArmbianImages slug="lckfb-taishanpi" />

## Armbian 内核设备树状态 {#device-tree-status}

下表是对 Armbian 各内核为这块板提供的设备树做的静态分析：某项功能需要的节点是否已启用、
是否有内核自带的驱动。这不是实机测试结果。

<DeviceTreeStatus slug="lckfb-taishanpi" />

<CompareWithOthers slug="lckfb-taishanpi" />

vendor 设备树用另一个节点描述 NPU，所以上表可能显示不出来。

## 硬件实测 {#test-status}

选哪个内核，看下表。结果来自 2026 年 12 月 Armbian 加入这些功能时在一块板子上的测试：

| | vendor | current | edge |
|---|---|---|---|
| 3.1 寸屏（[C42388916](../accessories.md#screens)）：显示、触摸、亮度 | 可以 | 没有 overlay | 可以 |
| 自动识别屏幕 | 没有结果 | 没有 overlay | 可以 |
| 10.1 寸屏 | 没有 overlay | 没有 overlay | 没有 overlay |
| 喇叭和麦克风接口 | 可以 | 没有结果 | 可以 |
| NPU | 用瑞芯微的 RKNN | 不行 | 可以（[charsiu](../app-development/npu.md#edge-kernel)） |
| 扩展板：能识别网口芯片和 USB 集线器 | 没有结果 | 没有结果 | 可以 |

来源：[屏幕、声音和扩展板](https://github.com/armbian/build/pull/11803)、[NPU](https://github.com/armbian/build/pull/11860)、[网口实际使用](https://github.com/gahingwoo/quartz64_uefi/releases/tag/v2.3-tspi1m.3)。

测过某项功能？欢迎把结果发到 [Armbian 论坛](https://forum.armbian.com/)，或在
[本站提 issue](https://github.com/jlclab-io/docs/issues/new/choose)。

## 屏幕 {#screens}

3.1 寸屏，用 edge 或 vendor 内核：

1. 断电。千万不要带电插排线。
2. 在板子背面接好 31-pin 排线和 6-pin 触摸排线（[位置和照片](../getting-started/interfaces/mipi-dsi.md)）。
3. 上电。edge 内核下，Armbian 会认出屏幕、打开对应的 overlay，然后自己重启一次，重启之后才有画面。

没有画面，就手动选 overlay：

1. 在 `/etc/default/lckfb-tspi-1m-screen` 里设 `SCREEN_AUTODETECT=no`。
2. 在 `/boot/armbianEnv.txt` 的 `overlays=` 那一行加上 `dsi-c42388916`。
3. 重启。

GNOME 镜像里还带了 Phosh，一个适合这种小屏的手机桌面，在登录界面可以选。

## 使用 NPU {#using-the-npu}

edge 和 vendor 内核可以用，current 不行，见[使用 NPU](../app-development/npu.md)。

## 已知限制 {#known-limits}

- Armbian 没有给这块板做 10.1 寸屏的 overlay。
- current 内核下不能用 NPU。
- 以后想换内核，见[内核和 overlay](../../system-usage/kernels.md)。
