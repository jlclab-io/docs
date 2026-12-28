---
title: TaishanPi 4M 的 UEFI 固件
sidebar_label: UEFI 固件
description: 在 JLCLab TaishanPi 4M（RK3588）上安装社区 UEFI 固件（装 Windows 11 必须有它），以及怎么换回原厂系统。
---

import {LatestRelease} from '@site/src/components/Generated';

# TaishanPi 4M 的 UEFI 固件 {#uefi-firmware-on-the-taishanpi-4m}

**适用于：** [gahingwoo/edk2-rk3588](https://github.com/gahingwoo/edk2-rk3588) 的社区 UEFI 固件

UEFI 固件让 JLCLab TaishanPi 4M 像电脑一样有设置界面和启动菜单。装 [Windows 11](./windows.md) 必须有它，
[Armbian](../armbian/index.md) 和[原厂镜像](./index.md)不需要。最新版本，附文件和说明：<LatestRelease repo="edk2-rk3588" />。

## 准备 {#what-you-need}

- 一台 Linux 或 macOS 电脑（[为什么](../../boards.md#which-computer)）。
- 12 V 电源、HDMI 显示器和 USB 键盘。
- 一根能传数据的 USB-C 线，接标有 OTG 的接口。
- 板子上别的东西都拔掉：microSD 卡、U 盘、NVMe 固态硬盘。

## 安装固件 {#install-the-firmware}

:::warning
eMMC 会被清空，原厂系统也会被删掉。
:::

1. 安装 [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases)
   （[方法](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/install.md)）。
2. 选 TaishanPi 4M，再选 **UEFI 固件，完整映像**。
3. 让板子进入 [MaskROM 模式](../getting-started/maskrom.md#maskrom-mode)，应用里的状态行会变绿。
4. 确认并开始，等应用提示完成。
5. 板子会自己重启。显示器上会出现固件自己的画面。eMMC 上还没有系统，所以会停在这里。

## 安装 Windows {#install-windows}

步骤见[在 RK3588 上运行 Windows 11（泰山派 4M）](./windows.md#install)。

## Windows 下能用什么 {#what-works-under-windows}

状态表见[哪些能用，哪些不能](./windows.md#what-works)。

## 用固件启动 Armbian {#start-armbian-from-the-firmware}

旁边装了 Armbian 时，**Boot Manager** 里会有一项 **Armbian (U-Boot)**，选它就启动一次 Armbian，下次开机又回到固件。
在这个 Armbian 里不要运行 `armbian-install`，它可能会覆盖固件。

## 换回原厂镜像 {#back-to-a-vendor-image}

进入 MaskROM 模式后写入，见[恢复出厂系统](../../troubleshooting.md#factory-system)。
