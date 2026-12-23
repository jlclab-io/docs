---
title: TaishanPi 4M 的 DisplayPort
sidebar_label: DisplayPort
description: 原厂镜像上通过 JLCLab TaishanPi 4M 的 USB-C OTG 口输出 DisplayPort。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# DisplayPort {#displayport}

**适用于：** 原厂 Android 14、Buildroot、Debian 12 和 Ubuntu 24 镜像；Armbian 见[实测结果](../../armbian/index.md#tested-on-hardware) · **来源：** [LCKFB wiki：Android 14 DP 显示](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/dp.html)、[LCKFB wiki：Buildroot DP 显示](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/dp.html)、[LCKFB wiki：Debian 12 DP 显示](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/dp.html)、[LCKFB wiki：Ubuntu 24 DP 显示](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/dp.html)

<InterfaceLocator board="4m" side="front" n={20} label="OTG+DP" />

DisplayPort 从 JLCLab TaishanPi 4M 侧边标有 OTG+DP 的 USB-C 口输出。这个口同时也用于 ADB 和烧录。

:::caution DP 和 ADB 二选一
DP 和 ADB 不能同时使用。
:::

用 USB-C 转 DP 线连接带 DisplayPort 输入的显示器。LCKFB 测试时用的是绿联 DP1.4 双向线（8K/60Hz，1.5 米），这只是说明所用的线，不是推荐。

原厂所有镜像都启用了 DP。显示通道和 8K 设置见[显示配置](../../low-level-dev/display-config.md)。
