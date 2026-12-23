---
title: TaishanPi 4M 的 MIPI DSI 屏幕
sidebar_label: MIPI DSI 屏幕
description: JLCLab TaishanPi 4M 的两个 MIPI DSI 屏幕接口及对应的原厂镜像。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# MIPI DSI 屏幕 {#mipi-dsi-screens}

**适用于：** 原厂 Android 14、Buildroot、Debian 12 和 Ubuntu 24 镜像；Armbian 见[实测结果](../../armbian/index.md#tested-on-hardware) · **来源：** [LCKFB wiki：Android 14 MIPI 显示](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/mipi.html)、[LCKFB wiki：Buildroot MIPI 显示](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/mipi-display.html)、[LCKFB wiki：Debian 12 MIPI 显示](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/mipi-display.html)、[LCKFB wiki：Ubuntu 24 MIPI 显示](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/mipi-display.html)

<InterfaceLocator board="4m" side="front" n={[6, 10]} label="MIPI DSI" />

JLCLab TaishanPi 4M 左右两侧各有一个 MIPI DSI 接口（DSI0 和 DSI1），旁边各有一个触摸接口（TP0 和 TP1）。

![TaishanPi 4M 正面，标出 DSI0、TP0、DSI1 和 TP1](/img/taishanpi-4m/mipi-dsi.webp)

## 镜像 {#images}

LCKFB 为两种屏幕分别出了镜像，两个接口都按同一种屏幕设置：

| 屏幕 | LCSC 编号 | 镜像名包含 |
|---|---|---|
| 10.1 寸 MIPI 触摸屏 | [C41409463](https://www.lcsc.com/product-detail/C41409463.html) | `双10寸MIPI` |
| 3.1 寸 MIPI 触摸屏 | [C42388916](https://www.lcsc.com/product-detail/C42388916.html) | `双3寸MIPI` |

3.1 寸屏附带的排线对这块板来说太短，需要自备 MIPI 排线和触摸排线。

## 连接 {#connect}

把屏幕排线接到 DSI 接口，触摸排线接到旁边的触摸接口，烧录对应的镜像（[安装系统](../install-system.md)）后上电。

MIPI 屏的参数会限制 HDMI 和 DP 的分辨率，HDMI 和 DP 画面会有黑边。

在自己的编译里换屏或开关 DSI 输出，见[显示配置](../../low-level-dev/display-config.md#mipi-dsi)。
