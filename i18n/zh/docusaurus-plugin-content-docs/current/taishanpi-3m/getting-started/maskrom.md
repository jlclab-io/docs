---
title: TaishanPi 3M MaskROM 与 Loader 模式
sidebar_label: MaskROM 与 Loader 模式
description: JLCLab TaishanPi 3M 的启动顺序，以及如何进入 MaskROM 和 Loader 模式来烧写和救砖。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# MaskROM 与 Loader 模式

**适用于：** 任意系统 · **来源：**[LCKFB wiki：成品镜像烧录](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/img-download/finished-image.html)（Loader 模式）

进入 MaskROM 模式后，JLCLab TaishanPi 3M 会等电脑通过 USB 来写它的 eMMC（板上的存储芯片），屏幕一直是黑的。
这个模式做在芯片里，不管 eMMC 上是什么都能进。

<InterfaceLocator board="3m" side="front" n={[7, 9, 12, 13]} label="RESET、REC、PWR、OTG+DP" />

## 如何进入 MaskROM 模式 {#how-to-enter-maskrom-mode}

| eMMC 上现在是 | 用哪种方法 |
|---|---|
| [UEFI 固件](../other-systems/uefi.md) 0.6.3 或更新 | [RECOVERY 键](#recovery-key) |
| 更旧的 UEFI 固件，而且接着屏幕和键盘 | [F4](#f4) |
| 其他情况：出厂系统、没有保留固件的 Armbian、空的，或者不清楚 | [MSK 焊盘](#msk-pads) |

### 用 RECOVERY 键 {#recovery-key}

这个键在板子上标的是 `REC`。

1. 拔掉电源。
2. 用 USB-C 线把标着 `OTG+DP` 的口接到电脑。
3. 按住 `REC` 不放，把电源插到 `PWR` 口。
4. 数三下，松开。

如果板子照常启动了，说明松得太早，或者固件比 0.6.3 旧，请改用 MSK 焊盘。

### 用 MSK 焊盘 {#msk-pads}

这个方法总是有效，需要一把金属镊子。

<img className="board-photo" style={{maxWidth: '720px', margin: '0 0 1rem'}} src={require('@site/static/img/boards/taishanpi-3m-maskrom-pads.webp').default} alt="TaishanPi 3M 上 RK3576 丝印下方的两个 MSK 焊盘：左为整板，右为局部放大" />

1. 拔掉电源。
2. 用 USB-C 线把标着 `OTG+DP` 的口接到电脑。
3. 用镊子同时碰住 `RK3576` 字样正下方的两个 `MSK` 焊盘。
4. 保持不动，把电源插到 `PWR` 口，两秒后松开。

如果进了 Android 或别的系统，说明上电时没有碰好，拔掉电源再来一次。

### 用 F4 键 {#f4}

UEFI 固件在屏幕上倒计时的时候按 F4，板子会重启并进入 MaskROM 模式。

## 成功了吗？ {#did-it-work}

- Maskrom Studio：顶部那一行变绿。
- RKDevTool：显示发现 MASKROM 设备。
- 其他工具：电脑上有 USB 设备 `2207:350e`。

什么都没有？看[电脑找不到开发板](../../troubleshooting.md#board-not-seen)。

## Loader 模式 {#loader-mode}

和 MaskROM 差不多，给原厂系统用：由 eMMC 上的引导程序等待电脑。板子上电并接好 `OTG+DP` 后，按住 `REC`，按一下 RESET 再松开，
等两秒后松开 `REC`。按得太久会进入 MaskROM 模式，一样能用。

## 启动顺序 {#boot-order}

板子先从 eMMC 启动，其次是 USB，从不从 microSD 卡启动。卡上的系统只能由 eMMC 上的引导程序来启动
（见[快速上手](./quick-start.md#how-the-board-boots)）。
