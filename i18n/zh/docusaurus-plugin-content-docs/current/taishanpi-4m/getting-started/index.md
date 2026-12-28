---
title: TaishanPi 4M 快速上手
sidebar_label: 快速上手
description: JLCLab TaishanPi 4M 包装里有什么、还要买什么、第一次上电看什么，以及装哪个系统。
---

# TaishanPi 4M 快速上手 {#getting-started-with-the-taishanpi-4m}

**适用于：** 任何系统 · **来源：** [LCKFB wiki：成品镜像烧录](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/img-download/finished-image.html)

本页带你把一块新的 JLCLab TaishanPi 4M 用起来，装好系统。有不认识的词，看[名词解释](../../glossary.md)。

## 准备 {#what-you-need}

包装里有：开发板、散热风扇、散热硅胶垫、跳线帽，还有五根接 CAN 和 ADC 用的小线。里面**没有**电源，也没有 Wi-Fi 网卡。

另外要准备：

- 12 V 电源，DC 插头 5.5 x 2.5 mm，至少 3 A。这块板不能用 USB-C 供电。
- 有 HDMI 输入的显示器和一根 HDMI 线。
- USB 键盘和鼠标。
- 一根网线，或者一张 [Wi-Fi 网卡](../accessories.md#wi-fi-and-bluetooth-cards)：板上没有 Wi-Fi 和蓝牙。买 M.2 E-KEY 的，不挑镜像。
- 一根能传数据的 USB-C 线，接标有 OTG 的接口。
- 一台电脑。[用什么电脑](../../boards.md#which-computer)，要看你想装什么系统。
- 可选：USB 转串口模块，用于[串口调试](./interfaces/serial-console.md)（1500000 波特率）。

商品编号见[购买](../where-to-buy.md)。

## 第一次上电 {#first-power-on}

1. 断电时把风扇插到风扇接口上，位置是[板图](../hardware/index.md#front-and-rear-views)上的 9 号。这个接口默认输出 5 V，用包装里的风扇就行。
2. 显示器接两个 HDMI **输出**口中的一个（TX1 或 TX0，[照片](./interfaces/hdmi-out.md)）。还有一个 HDMI 口是输入，接上去不会有画面。
3. 接上 12 V 电源，电源指示灯会亮。

eMMC 里已经有系统的话，屏幕上会看到它启动。屏幕一直是黑的也不要紧，接着装系统。灯完全不亮，就检查电源和插头。

## 装哪个系统 {#steps}

| 你想要 | 看这里 | 需要的电脑 |
|---|---|---|
| 原厂的 Android、Debian、Ubuntu 或 Buildroot，原厂教程都是按它们写的 | [安装原厂镜像](./install-system.md) | Windows，或 [Linux、macOS](../../troubleshooting.md#factory-system) |
| Armbian | [Armbian](../armbian/index.md#install) | Linux 或 macOS；用 microSD 卡装则要 Windows |
| Windows 11 | [在 RK3588 上运行 Windows 11](../other-systems/windows.md) | Linux 或 macOS |

板子完全起不来也能重新写入，见 [MaskROM 模式](./maskrom.md#maskrom-mode)和[故障排除](../../troubleshooting.md#does-not-start)。

## 用起来 {#use-the-hardware}

| | 原厂镜像 | Armbian |
|---|---|---|
| Wi-Fi、蓝牙 | [选网卡、用命令连接](./interfaces/wifi-bluetooth.md) | [哪些能用](../armbian/index.md#tested-on-hardware) |
| MIPI DSI 屏 | [每种屏幕用各自的镜像](./interfaces/mipi-dsi.md) | [开机自动识别](../armbian/index.md#screens) |
| NPU | [RKLLM](../app-development/rkllm.md) | [charsiu](../app-development/npu.md) |

## 下一步 {#next}

- [接口](./interfaces/hdmi-out.md)：原厂镜像上各接口的用法。
- [原厂镜像](../other-systems/index.md)：有哪些镜像，区别在哪。
- [硬件资料](../hardware/index.md)。
- [常见问题](../faq.md)。
