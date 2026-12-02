---
title: TaishanPi 4M 快速上手
sidebar_label: 快速上手
description: 把 LCKFB 镜像烧进 JLCLab TaishanPi 4M 的 eMMC 并启动。
---

# TaishanPi 4M 快速上手 {#getting-started-with-the-taishanpi-4m}

**适用于：** LCKFB 厂商镜像（Android 14、Buildroot、Debian 12、Ubuntu）。
Armbian 上没有公开的测试结果。**来源：** LCKFB wiki
[成品镜像烧录](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/img-download/finished-image.html)。

本页带你在 JLCLab TaishanPi 4M 的 eMMC 上跑起 LCKFB 的系统。

## 准备 {#what-you-need}

- 开发板。
- 12 V 电源，DC 插头 5.5 x 2.5 mm，至少 3 A。
- 一根 USB-C 数据线，接标有 OTG 的接口。
- 一台 Windows 电脑。LCKFB 的烧录工具都是 Windows 程序。
- 一台有 HDMI 输入的显示器。
- 可选：USB 转串口模块，用于[串口调试](./interfaces/serial-console.md)（1500000 波特率）。

## 步骤 {#steps}

1. 从[下载中心](../downloads.md)下载镜像。镜像在 `系统镜像/` 目录下，每个系统一个子目录。
2. 安装 Rockchip USB 驱动，用 RKDevTool 烧录镜像：[安装系统](./install-system.md)。
3. 把显示器接到任一 HDMI 输出口（[HDMI 输出](./interfaces/hdmi-out.md)），给开发板上电。

如果想从 microSD 卡运行系统，见[从 microSD 启动](./boot-from-microsd.md)。

## 下一步 {#next}

- [接口](./interfaces/hdmi-out.md)：LCKFB 镜像上各接口的用法。
- [LCKFB 镜像](../other-systems/index.md)：有哪些镜像，区别在哪。
- [硬件资料](../hardware/index.md)。
- [常见问题](../faq.md)。
