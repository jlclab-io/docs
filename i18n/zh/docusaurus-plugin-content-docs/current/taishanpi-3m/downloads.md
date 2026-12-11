---
title: TaishanPi 3M 下载
sidebar_label: 下载
description: JLCLab TaishanPi 3M 的 LCKFB 镜像和工具、Armbian 以及社区固件的下载位置。
---

import {LatestRelease} from '@site/src/components/Generated';

# TaishanPi 3M 下载 {#taishanpi-3m-downloads}

JLCLab TaishanPi 3M 相关文件的下载位置。

## LCKFB 镜像和工具 {#lckfb-cloud-drive}

LCKFB 把 TaishanPi 3M 的镜像、SDK 和 Windows 工具放在百度网盘里，入口在它的
[下载中心](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/download-center.html)：
[pan.baidu.com/s/5xLrI9RiJIfKl2pu1bmhSog](https://pan.baidu.com/s/5xLrI9RiJIfKl2pu1bmhSog)。

本站教程会用到这些目录：

| 目录 | 内容 |
|---|---|
| `系统镜像/` | 系统镜像：`Android14/`、`Ubuntu24/`、`Debian12/`、`Buildroot/`，以及 `分区结构文件/` 里的分区表文件 |
| `开发工具/` | Windows 工具：瑞芯微 USB 驱动、RKDevTool、SDDiskTool、ADB 等 |

镜像的烧录方法见[安装厂商镜像](./getting-started/install-system.md)，各系统的介绍见 [LCKFB 厂商镜像](./other-systems/vendor-images.md)，
SDK 的下载在[底层开发](./low-level-dev/buildroot-sdk.md)各页中说明。

## Armbian {#armbian}

本板的 Armbian 镜像：[armbian.com/lckfb-taishanpi-3m](https://www.armbian.com/lckfb-taishanpi-3m/)。详见 [Armbian](./armbian/index.md)。

## 社区固件和工具 {#community}

- UEFI 固件：[edk2-rk3576 发布页](https://github.com/gahingwoo/edk2-rk3576/releases)，最新版 <LatestRelease repo="edk2-rk3576" />（见 [UEFI 固件](./other-systems/uefi.md)）。
- Maskrom Studio：[发布页](https://github.com/gahingwoo/maskrom-studio/releases)，最新版 <LatestRelease repo="maskrom-studio" />。
- Windows on Arm 驱动：[woa-rockchip 发布页](https://github.com/gahingwoo/woa-rockchip/releases)，最新版 <LatestRelease repo="woa-rockchip" />。

## 原理图和 PCB {#schematic}

LCKFB 在 OSHWHub 上公开了原理图和 PCB（见[硬件资料](./hardware/index.md#schematic-and-pcb)）。
