---
title: TaishanPi 4M 下载
sidebar_label: 下载
description: LCKFB 发布 JLCLab TaishanPi 4M 镜像、工具和 SDK 的位置。
---

# 下载 {#downloads}

**来源：** [LCKFB wiki：资料下载中心](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/download-center.html)

原厂 JLCLab TaishanPi 4M 下载中心是百度网盘分享：[pan.baidu.com](https://pan.baidu.com/s/1rN2OXfdXVl_FwvmPJ2Dfaw?pwd=LJPI)，提取码 `LJPI`。目录按编号排列：

| 目录 | 内容 | 用于 |
|---|---|---|
| `3、【立创·泰山派4M】系统镜像` | 成品镜像，每个系统一个子目录（Android 14、Buildroot、Debian、Ubuntu 24） | [原厂镜像](./other-systems/index.md) |
| `4、【立创·泰山派4M】系统SDK` | Android 14 SDK、Linux SDK 和 Buildroot `dl` 缓存，都是带 MD5 文件的分卷压缩包；OV5695 的 ISP 文件 | [Android 14 SDK](./low-level-dev/android-sdk.md)、[Linux SDK](./low-level-dev/linux-sdk.md)、[摄像头](./getting-started/interfaces/camera.md) |
| `5、【立创·泰山派4M】开发工具` | RKDevTool | [安装系统](./getting-started/install-system.md) |
| | `ADB工具`、`ADB投屏工具`（scrcpy） | [ADB](./getting-started/interfaces/adb.md) |
| | `mobaxterm` | [串口调试](./getting-started/interfaces/serial-console.md) |
| | `VMwareWorkstation`、`Ubuntu22-ISO` | [编译主机](./low-level-dev/build-host.md) |
| `6、【立创·泰山派4M】瑞芯微原厂资料` | 瑞芯微原厂文档，`AVL` 目录里有适配表 | [0+0 版本](./hardware/index.md#memory-and-emmc-on-the-00-variant) |

## 其他系统 {#other-systems}

- Armbian：[镜像下载](./armbian/index.md#download)和[安装方法](./armbian/index.md#install)。
- UEFI 固件：[edk2-rk3588 发布页](https://github.com/gahingwoo/edk2-rk3588/releases)（[UEFI 固件](./other-systems/uefi.md)）。
- Windows 11：[驱动、固件和工具](./other-systems/windows.md#downloads)。
- 瑞芯微的 USB 驱动和 SDDiskTool 只放在 [TaishanPi 3M 的下载中心](../taishanpi-3m/downloads.md)里，它们不分板子，都能用。

## 原理图和 PCB {#schematic}

原理图和 PCB 在立创开源硬件平台：[硬件资料](./hardware/index.md#schematic-and-pcb)。
