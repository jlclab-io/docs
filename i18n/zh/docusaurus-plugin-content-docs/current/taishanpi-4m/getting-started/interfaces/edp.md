---
title: TaishanPi 4M 的 eDP
sidebar_label: eDP
description: 原厂镜像上 JLCLab TaishanPi 4M 的 eDP 屏幕接口。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# eDP {#edp}

**适用于：** 原厂 Android 14 和 Buildroot 镜像；Armbian 见[实测结果](../../armbian/index.md#tested-on-hardware) · **来源：** [LCKFB wiki：Android 14 eDP 显示](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/edp.html)、[LCKFB wiki：Buildroot eDP 显示](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/edp.html)

<InterfaceLocator board="4m" side="rear" n={23} label="eDP" />

eDP 屏幕和触摸接口在 JLCLab TaishanPi 4M 背面，microSD 卡槽旁边。

![TaishanPi 4M 背面，标出 eDP 接口](/img/taishanpi-4m/edp.webp)

- 这个 eDP 口不是原生 eDP，而是由 DP1 转出来的，所以只能用 VP2 这条显示通道输出画面。
- 排线要短，建议不超过 10 cm。
- eDP 屏的参数会限制 HDMI 和 DP 的分辨率，HDMI 和 DP 画面会有黑边。
- LCKFB 测试的是一块 11.6 寸、1366 x 768、30pin 接口的 eDP 屏，和 TaishanPi 1M 能用的是同一款。这块屏是 LCKFB 在淘宝买来调通的，不提供相关售后。

eDP 在设备树里打开：[显示配置](../../low-level-dev/display-config.md#edp)。
