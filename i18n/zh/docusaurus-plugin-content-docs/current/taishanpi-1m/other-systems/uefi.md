---
title: TaishanPi 1M 的 UEFI 固件和 Windows
sidebar_label: UEFI 固件、Windows
description: "JLCLab TaishanPi 1M 的社区 UEFI 固件：能做什么、怎么安装，以及 Windows 11 on Arm。"
---

import {ReleaseAssets} from '@site/src/components/Generated';

# TaishanPi 1M 的 UEFI 固件 {#uefi-firmware-on-the-taishanpi-1m}

**适用于：** gahingwoo/quartz64_uefi（`tspi1m-v2` 分支）的社区 UEFI 固件，以及由它启动的 Windows 11 on Arm

JLCLab TaishanPi 1M 的社区 UEFI 固件（EDK2 / TianoCore）由
[gahingwoo/quartz64_uefi](https://github.com/gahingwoo/quartz64_uefi/tree/tspi1m-v2)
的 `tspi1m-v2` 分支构建。装上之后，板子像 PC 一样启动系统。运行 Armbian 或原厂镜像并不需要它。

项目的板子页面：
[TaishanPi 1M](https://github.com/gahingwoo/quartz64_uefi/blob/tspi1m-v2/docs/taishanpi-1m.md)。

直接去：[安装固件](#install-the-firmware) · [安装 Windows](#windows-11-on-arm) · [用它启动 Armbian](#linux)

## 发布文件 {#releases}

<ReleaseAssets repo="quartz64_uefi" prefix="TAISHANPI-1M" />

每个版本的发布说明列出了在板子上测试过的内容和已知限制：
[releases](https://github.com/gahingwoo/quartz64_uefi/releases)。

## 固件里有什么 {#in-the-firmware}

- 3.1 英寸 DSI 屏：显示、背光和触摸，带屏幕键盘。
- 简体中文界面。
- Boot Manager 里有一项可以让板子重启进入 MaskROM，之后再写入就不用短接焊盘。
- "Armbian (U-Boot)"：用 Armbian 自己的 U-Boot 启动 Armbian（v2.3-tspi1m.3 起）。见 [Linux](#linux)。
- 过热关机。

## 安装固件 {#install-the-firmware}

:::warning
把镜像写入 eMMC 会覆盖上面的全部内容，包括原厂系统和已安装的 Armbian。
:::

目前需要一台 Linux 或 macOS 电脑。

1. 安装 [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases)，或者用 Chrome 或 Edge 打开
   [EDK2 Webflash](https://flash.gahingwoo.com/)。
2. 选 TaishanPi 1M，再选 **UEFI 固件，完整映像**。文件会自动下载。
3. 让板子进入 [MaskROM 模式](../getting-started/maskrom.md#maskrom-mode)。
4. 开始写入，等工具提示完成。
5. 拔掉线，接好屏幕、键盘和电源。现在开机会看到固件自己的画面。eMMC 上还没有系统，所以会停在这里。

也可以把 `TAISHANPI-1M_EFI.img.gz` 从第 0 扇区写入 microSD 卡。eMMC 上有引导程序时，板子先从 eMMC 启动。

## Windows 11 on Arm {#windows-11-on-arm}

要准备：Linux 或 macOS 电脑、散热片、USB 2.0 集线器，以及 **ARM64** 版的 Windows 11 23H2 ISO（里面只含一个版本，最大约 4.7 GB），许可证自备
（[去哪里找映像](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/windows-image.md)）。

1. [装好固件](#install-the-firmware)，贴上散热片。
2. 键盘接在集线器上。Windows 下板上的 USB-A 口只认高速设备，键盘直接插上去没有反应。
3. 进固件设置，把 **CPU Clock** 设为 **Custom**、1416 MHz，保存。这块板在 Windows 下不会自己降频，
   不做这一步就会过热，反复重启。
4. 在 **Boot Manager** 里选 **Reset to MaskROM**，把板子接到电脑上。
5. 在 Maskrom Studio 里选 TaishanPi 1M、**安装 Windows**，再选你的映像。USB 驱动 `usbehci_nointerlocked`
   那一项保持勾选，23H2 要靠它才能用 USB-A 口。
6. 确认清空 eMMC，开始写入。固件和它的设置会保留。
7. 应用提示之后，就让板子自己跑。它会重启并安装 Windows，要 20 到 40 分钟，中途不要断电。

看到 Windows 桌面就装好了，角上显示“测试模式”是正常的。

用 0.8.1 的驱动包，第一次设置时可能停在白屏，[处理办法在这里](../../troubleshooting.md#windows)。

哪些在哪块板上跑过，见[测试记录](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/dev/testing.md#tested)（英文）。改用 U 盘安装的步骤，以及已知限制，见
[TaishanPi 1M 上的 Windows](https://github.com/gahingwoo/woa-rockchip/blob/main/docs/boards/tspi1m-windows.zh-CN.md)。

| | 在 Windows 上 |
|---|---|
| 3.1 寸屏和 HDMI | 可以当两个显示器同时用；HDMI 需要 v2.3-tspi1m.4 或更新的固件 |
| Wi-Fi 和蓝牙 | Wi-Fi 只有 2.4 GHz，先装天线 |
| NPU | 没有 Windows 驱动 |
| 驱动版本 | 用 [woa-rockchip](https://github.com/gahingwoo/woa-rockchip/releases/latest) 0.8.1 或更新的版本，它修复了 0.7.0 和 0.8.0 里 GPU 驱动的安全问题 |

遇到问题，看[故障排除里的 Windows 部分](../../troubleshooting.md#windows)。

## Linux {#linux}

在 Boot Manager 里选 **Armbian (U-Boot)**，会用 Armbian 自己的 U-Boot 启动一次 Armbian；也可以把 **Platform Configuration > Default boot** 设成它。这样 Armbian 的设备树和 `armbianEnv.txt` 里的 overlay 都会生效。已在 eMMC 上和固件并存的 Armbian edge 上测试过：扩展板的网口和 3.1 英寸屏都能用。固件怎么找 Armbian 的 U-Boot，见
[ARMBIAN-ONCE.md](https://github.com/gahingwoo/quartz64_uefi/blob/tspi1m-v2/docs/ARMBIAN-ONCE.md)。

:::warning
不要让 Armbian 写入它自己的引导程序（`armbian-install`，或 `FORCE_UBOOT_UPDATE=yes`）：它会覆盖固件。
:::
