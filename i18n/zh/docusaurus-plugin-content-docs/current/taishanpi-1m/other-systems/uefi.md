---
title: TaishanPi 1M 的 UEFI 固件
sidebar_label: UEFI 固件
description: "JLCLab TaishanPi 1M 的社区 UEFI 固件：能做什么、怎么安装，以及 Windows 11 on Arm。"
---

import {ReleaseAssets} from '@site/src/components/Generated';

# TaishanPi 1M 的 UEFI 固件 {#uefi-firmware-on-the-taishanpi-1m}

**适用于：** gahingwoo/quartz64_uefi（`tspi1m-v2` 分支）的社区 UEFI 固件，以及由它启动的 Windows 11 on Arm

JLCLab TaishanPi 1M 的社区 UEFI 固件（EDK2 / TianoCore）由
[gahingwoo/quartz64_uefi](https://github.com/gahingwoo/quartz64_uefi/tree/tspi1m-v2)
的 `tspi1m-v2` 分支构建。装上之后，板子像 PC 一样启动系统。运行 Armbian 或 LCKFB 的镜像并不需要它。

项目的板子页面：
[TaishanPi 1M](https://github.com/gahingwoo/quartz64_uefi/blob/tspi1m-v2/docs/taishanpi-1m.md)。

## 发布文件 {#releases}

<ReleaseAssets repo="quartz64_uefi" prefix="TAISHANPI-1M" />

每个版本的发布说明列出了在板子上测试过的内容和已知限制：
[releases](https://github.com/gahingwoo/quartz64_uefi/releases)。

## 固件里有什么 {#in-the-firmware}

- 3.1 英寸 DSI 屏：显示、背光和触摸，带屏幕键盘。
- 简体中文界面。
- Boot Manager 里有一项可以让板子重启进入 MaskROM，之后再写入就不用短接焊盘。
- 过热关机。

## 安装固件 {#install-the-firmware}

:::warning
把镜像写入 eMMC 会覆盖上面的全部内容，包括 LCKFB 的系统和已安装的 Armbian。
:::

用下面任一方式写入 `TAISHANPI-1M_EFI.img.gz`：

- 在浏览器里写入 eMMC：[EDK2 Webflash](https://flash.gahingwoo.com/)，使用 Chrome 或 Edge。
- 用桌面应用 [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio) 写入 eMMC。
- 从第 0 扇区开始写入 microSD 卡。

eMMC 上装有固件时，板子优先从 eMMC 启动。

## Windows 11 on Arm {#windows-11-on-arm}

已经用 [woa-rockchip](https://github.com/gahingwoo/woa-rockchip) 的部署 U 盘把
Windows 11 23H2（版本 22631）装到了 eMMC 上。步骤见
[Windows on the TaishanPi 1M](https://github.com/gahingwoo/woa-rockchip/blob/main/docs/boards/tspi1m-windows.md)。

安装之前：

- 在固件设置里把 **CPU Clock** 设为 1416 MHz，并装上散热片。这块板在 Windows 下没有 CPU 调频。
- 板载 USB-A 口只能用高速 USB 设备。键盘和鼠标要通过 USB 2.0 Hub 连接。

Windows 下哪些能用、哪些还不能用（目前没有 GPU 驱动），见固件的
[发布说明](https://github.com/gahingwoo/quartz64_uefi/releases)。

## Linux {#linux}

通过这个固件启动的 Linux 在 3.1 英寸屏上没有画面，要等主线 Linux 支持这块屏。
