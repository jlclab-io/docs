---
title: TaishanPi 3M 常见问题
sidebar_label: 常见问题
description: 在 JLCLab TaishanPi 3M 上使用 Armbian 的常见问题。
---

# TaishanPi 3M 常见问题 {#taishanpi-3m-faq}

故障和处理办法见[故障排除](../troubleshooting.md)。

在 JLCLab TaishanPi 3M 上使用 Armbian 时的常见问题。

## 板子不认 microSD 卡 {#the-board-ignores-the-microsd-card}

BootROM 从不直接从 microSD 卡启动，卡上的系统只能由 eMMC 上的引导程序（比如 UEFI 固件）去加载。
不要为了从卡启动而擦除 eMMC：擦了之后板子根本无法启动。见[板子从哪里启动](./getting-started/quick-start.md#how-the-board-boots)。

## 选 vendor 还是 edge 内核？ {#vendor-or-edge-kernel}

需要 MIPI 摄像头就选 vendor。想在接 DSI 屏的同时让 DisplayPort 超过 1080p，或者要用 NPU
（charsiu），就选 edge。完整对比见 [Armbian 页面](./armbian/index.md#what-works)。

## 第一次开机板子自己重启了 {#the-board-rebooted-by-itself-on-the-first-boot}

接着官方 DSI 屏时，Armbian 会启用屏幕的 overlay 并重启一次。见[屏幕自动识别](./armbian/index.md#screen-detection)。

## 板子随机重启，或 Wi-Fi、蓝牙起不来 {#the-board-reboots-at-random-or-wi-fi-and-bluetooth-do-not-start}

LCKFB 建议先查电源：拔掉多余的外设，换一个带载时电压稳定的 5 V / 3 A 适配器试试，
比如官方适配器（见[配件](./accessories.md#power-and-cooling)）。

## 串口参数 {#serial-console-settings}

1500000 波特率，8N1（见[硬件资料](./hardware/index.md#serial-console)）。

## 如何进入 MaskROM 模式 {#entering-maskrom-mode}

把 OTG+DP 口接到电脑，短接 `RK3576` 丝印下方的两个 `MSK` 焊盘，然后上电
（见[MaskROM 与 Loader 模式](./getting-started/maskrom.md)）。

## 开机后半分钟内 EC20 打不了电话 {#calls-on-the-ec20-fail-for-half-a-minute-after-boot}

只支持 VoLTE 的 SIM 卡会这样：等模块完成 IMS 注册后就能打了（见 [EC20](./armbian/index.md#ec20-4g-module)）。

## 有电源键吗？ {#is-there-a-power-button}

没有。接上电就开机，RESET 键用来复位。

## 能跑 Windows 吗？ {#does-windows-run-on-it}

可以通过社区的 [UEFI 固件](./other-systems/uefi.md#windows-on-arm)运行，最高 Windows 11 23H2，[步骤在这里](./other-systems/uefi.md#windows-on-arm)。
