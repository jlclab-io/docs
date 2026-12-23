---
title: TaishanPi 3M MaskROM 与 Loader 模式
sidebar_label: MaskROM 与 Loader 模式
description: JLCLab TaishanPi 3M 的启动顺序，以及如何进入 MaskROM 和 Loader 模式来烧写和救砖。
---

# MaskROM 与 Loader 模式

**适用于：** 任意系统 · **来源：**[LCKFB wiki：成品镜像烧录](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/img-download/finished-image.html)（Loader 模式）

JLCLab TaishanPi 3M 的启动方式，以及烧写 eMMC 时用到的两种 USB 模式。

## 启动顺序 {#boot-order}

TaishanPi 3M 的 BootROM 先从 eMMC 启动，其次是 USB，从不直接从 microSD 卡启动：
卡上的系统只能由 eMMC 上的引导程序去加载（见[快速上手](./quick-start.md)）。

## 如何进入 MaskROM 模式 {#how-to-enter-maskrom-mode}

<img className="board-photo" style={{maxWidth: '720px', margin: '0 0 1rem'}} src={require('@site/static/img/boards/taishanpi-3m-maskrom-pads.webp').default} alt="TaishanPi 3M 上 RK3576 丝印下方的两个 MSK 焊盘：左为整板，右为局部放大" />

1. 断电。
2. 用 USB-C 线把标有 OTG+DP 的口接到电脑。PWR 口只用来供电。
3. 短接 `RK3576` 丝印正下方的两个 `MSK` 焊盘，比如用镊子。
4. 把电源插到 PWR 口，保持短接一两秒后松开。屏幕一直是黑的，这是正常的。
5. 电脑上应能看到 USB 设备 `2207:350e`。Maskrom Studio 里的状态行会变绿，RKDevTool 会显示发现 MASKROM 设备。

如果进了 Android，说明上电时没有短接好，断电再来一次。电脑上什么都没有，看[故障排除](../../troubleshooting.md#board-not-seen)。

MaskROM 固化在 SoC 的 ROM 里，无法被覆盖，所以板子总能通过它重新烧录。

其他进入方式：

- 按下面 Loader 模式的步骤操作时 REC 按得太久，也会进入 MaskROM 模式。
- 板子上如果跑的是 [UEFI 固件](../other-systems/uefi.md)，在开机倒计时里按 F4 也能进入 MaskROM。

## Loader 模式 {#loader-mode}

同样走 OTG+DP 口：板子上电并接好电脑后，按住 REC，按一下 RESET 再松开，等两秒后松开 REC。

板子没有电源键，接上电就开机。
