---
title: 在 TaishanPi 3M 上安装 Windows
sidebar_label: 安装 Windows
description: 用 Maskrom Studio 把 Windows 11 23H2 装到 JLCLab TaishanPi 3M 的 eMMC，从 ISO 到第一次进桌面，一步一步来。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';
import {LatestRelease, WindowsStatus} from '@site/src/components/Generated';

# 在 TaishanPi 3M 上安装 Windows {#install-windows-on-the-taishanpi-3m}

**适用于：** 装在 JLCLab TaishanPi 3M eMMC 上的 ARM64 版 Windows 11 23H2

[Maskrom Studio](https://github.com/gahingwoo/maskrom-studio) 是装在电脑上的应用，它通过 USB 线把 Windows 写进板子，
之后板子自己完成安装。全程大约一小时，不需要 U 盘。

:::warning
eMMC 上的内容会全部清空，原厂系统也会被删掉，以后可以[再写回去](../../troubleshooting.md#factory-system)。
:::

## 准备 {#what-you-need}

- 一台 Windows（x64）、macOS 或 Linux 电脑。
- 一根能传数据的 USB-C 线，板子的电源。
- 给板子接的 HDMI 显示器或 DSI 屏，以及 USB 键盘和鼠标。
- **ARM64** 版的 Windows 11 **23H2** ISO（[去哪里找](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/windows-image.md)），许可证自备。
  只能用 23H2 或更早的版本，24H2 及以后在这颗芯片上跑不了；普通电脑用的 ISO（x64）也不行。
- [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases) 0.4.1 或更新的版本
  （[怎么装](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/install.md)）。用 Windows 电脑的话，还要装[瑞芯微的 USB 驱动](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/install.md#windows)。

:::note 驱动包要 0.8.2 或更新
用 0.8.1 的驱动包，第一次设置时可能停在白屏。应用会下载最新的发布版，现在是 <LatestRelease repo="woa-rockchip" />，
等它是 0.8.2 或更新时再开始装。
:::

## 1. 在电脑上写入 Windows {#1-write-windows-from-the-computer}

<InterfaceLocator board="3m" side="front" n={[9, 12, 13, 14]} label="REC、PWR、OTG+DP、HDMI" />

1. 拔掉板子上的 microSD 卡和 U 盘，接好屏幕、键盘和鼠标。
2. 打开 Maskrom Studio，选 **TaishanPi 3M**。
3. 选**安装 Windows**。
4. 点**选择 Windows 文件**，选中 ISO。应用显示“可以安装”。其他设置不用改。
5. 把标着 `OTG+DP` 的口接到电脑，让板子进入 [MaskROM 模式](../getting-started/maskrom.md)，应用顶部那一行会变绿。
6. 勾选“我明白这些数据会被清除”，点**开始**，再点**清除并写入**。
7. 等它写完，走 USB 2 大约 9 分钟。应用提示完成之前，两根线都不要拔。

## 2. 等板子自己安装 {#2-let-the-board-install}

板子会重启并自己安装 Windows，要 20 到 40 分钟，中间还会重启。**不要断电**，也不要按任何键。

如果安装停住了，屏幕上会显示原因。重启板子会再试一次。

## 3. 第一次设置 {#3-first-setup}

1. 选语言，创建账户。不联网也能完成。
2. 进入桌面，角上写着“测试模式”。这是正常的，不要关掉，驱动需要它。
3. 等一两分钟，**Charsiu Desktop** 会自己出现。它是一个聊天应用，用板上的 NPU 跑 AI 模型，不用另外安装。

这样就装好了。屏幕上是别的情况？看[故障排除里的 Windows 部分](../../troubleshooting.md#windows)。

## 另外要知道 {#good-to-know}

- 在 Windows 里，`REC` 键就是电源键。
- 桌面上的 **RK3576 工具**文件夹里有自检，出问题时还可以收集诊断信息。
- 28 GB 以上的 eMMC 都能装。
- 同一块 eMMC 上装 Windows 和 Armbian：[方法](./uefi.md#windows-and-armbian-on-one-emmc)。
- 不用应用、改用 U 盘安装：[安装说明](https://github.com/gahingwoo/woa-rockchip/blob/main/docs/INSTALL.zh-CN.md)。
- 哪些在哪块板上跑过：[测试记录](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/dev/testing.md#tested)（英文）。

## Windows 下能用什么 {#what-works-under-windows}

woa-rockchip 状态表里 TaishanPi 3M 这一列：

<WindowsStatus />
