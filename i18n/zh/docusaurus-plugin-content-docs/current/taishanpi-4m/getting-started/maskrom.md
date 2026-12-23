---
title: TaishanPi 4M 的 Loader 和 MaskROM 模式
sidebar_label: Loader 和 MaskROM 模式
description: 让 JLCLab TaishanPi 4M 进入 Rockchip 的 Loader 或 MaskROM 模式以便烧录。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# Loader 和 MaskROM 模式 {#loader-and-maskrom-mode}

**适用于：** 任何系统 · **来源：** [LCKFB wiki：成品镜像烧录](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/img-download/finished-image.html)

<InterfaceLocator board="4m" side="front" n={[13, 20]} label="按键、OTG" />

RKDevTool 在 Rockchip 的 Loader 模式下给 JLCLab TaishanPi 4M 烧录镜像。进入方法：

1. 给开发板供电，用数据线把标有 OTG 的 USB-C 口接到电脑。
2. 按住 REC 键不放。
3. 按一下 RST（复位）键。
4. 约两秒后松开 REC。

![正面下边沿的 RST、REC、MSK 和 PWR 键](/img/taishanpi-4m/buttons.webp)

RKDevTool 随后会显示发现一个 Loader 模式的设备。

REC 按得太久，开发板会进入 MaskROM 模式。LCKFB 说明这没有影响，一般在 MaskROM 模式下也能直接烧录镜像。

## 用 MSK 键进入 MaskROM 模式 {#maskrom-mode}

Loader 模式用不了的时候用它，例如 eMMC 上是 UEFI 固件或 Armbian，或者板子完全启动不了。

1. 给开发板供电，把标有 OTG 的 USB-C 口接到电脑。
2. 按住 MSK 键，按一下 RST 键。
3. 约两秒后松开 MSK。

电脑随后会看到 USB 设备 `2207:350b`。
