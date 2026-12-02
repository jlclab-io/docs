---
title: TaishanPi 4M 的 MIPI DSI 屏幕
sidebar_label: MIPI DSI 屏幕
description: JLCLab TaishanPi 4M 的两个 MIPI DSI 屏幕接口及对应的 LCKFB 镜像。
---

# MIPI DSI 屏幕 {#mipi-dsi-screens}

**适用于：** LCKFB 厂商镜像（Android 14、Buildroot、Debian 12、Ubuntu）。Armbian 上没有公开的测试结果。
**来源：** LCKFB wiki MIPI 页面：[Android 14](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/mipi.html)、[Buildroot](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/mipi-display.html)、[Debian](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/mipi-display.html)、[Ubuntu](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/mipi-display.html)。

JLCLab TaishanPi 4M 左右两侧各有一个 MIPI DSI 接口（DSI0 和 DSI1），旁边各有一个触摸接口（TP0 和 TP1）。

![TaishanPi 4M 正面，标出 DSI0、TP0、DSI1 和 TP1](/img/taishanpi-4m/mipi-dsi.webp)

## 镜像 {#images}

LCKFB 为两种屏幕分别出了镜像，两个接口都按同一种屏幕设置：

| 屏幕 | LCSC 编号 | 镜像名包含 |
|---|---|---|
| 10.1 寸 MIPI 触摸屏 | [C41409463](https://www.lcsc.com/product-detail/C41409463.html) | `双10寸MIPI` |
| 3.1 寸 MIPI 触摸屏 | [C42388916](https://www.lcsc.com/product-detail/C42388916.html) | `双3寸MIPI` |

镜像名以系统名开头，例如 `android14-xx+双10寸MIPI+xx.img` 或 `Buildroot-xx+双3寸MIPI+xx.img`。3.1 寸屏附带的排线对这块板来说太短，需要自备 MIPI 排线和触摸排线。

## 连接 {#connect}

把屏幕排线接到 DSI 接口，触摸排线接到旁边的触摸接口，烧录对应的镜像（[安装系统](../install-system.md)）后上电。

MIPI 屏的参数会限制 HDMI 和 DP 的分辨率，HDMI 和 DP 画面会有黑边。

在自己的编译里换屏或开关 DSI 输出，见[显示配置](../../low-level-dev/display-config.md#mipi-dsi)。
