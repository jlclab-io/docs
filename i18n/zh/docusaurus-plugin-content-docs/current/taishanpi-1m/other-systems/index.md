---
title: 其他系统
sidebar_label: 其他系统
description: LCKFB 为 TaishanPi 1M 发布的官方镜像及其使用文档，以及社区 UEFI 固件。
---

# 其他系统 {#other-systems}

**适用于：** LCKFB Buildroot、Ubuntu、Debian 和 Android 镜像 · **来源：** [LCKFB wiki：系统使用手册](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/)，[LCKFB wiki：资料下载中心](https://wiki.lckfb.com/zh-hans/tspi-rk3566/download-center.html)，[LCKFB wiki：镜像烧录教程](https://wiki.lckfb.com/zh-hans/tspi-rk3566/img-download/img-download.html)

LCKFB 为 JLCLab TaishanPi 1M 发布了四种系统镜像，放在 LCKFB 网盘的 `第06章.【立创·泰山派】系统镜像` 下，每种一个文件夹（见[资料下载](../downloads.md)）：

| 文件夹 | 系统 |
|---|---|
| `【镜像】Buildroot` | Buildroot |
| `【镜像】Ubuntu` | Ubuntu |
| `【镜像】Debian` | Debian |
| `【镜像】Android` | Android 11 |

Android 镜像不支持从 microSD 卡启动，需要板载 eMMC。烧录方法见[安装系统](../getting-started/install-system.md)。

LCKFB wiki 为其中两个镜像写了板卡使用文档：

- [Buildroot](./buildroot/index.md)：烧录、连接、内存、频率、温度和存储。
- [Android](./android/index.md)：Android 11 下的同类内容，另加通过 U 盘或 TF 卡更新屏参。

各接口（显示屏、音频、摄像头、Wi-Fi、40 针排针等）在这些镜像上的用法见[接口](../getting-started/interfaces/power.md)。

此外，eMMC 上也可以安装社区的 [UEFI 固件](./uefi.md)，用它启动 Windows 11 on Arm。

相关工具：

- [ADB](../app-development/adb.md)
- [Scrcpy 投屏](../app-development/scrcpy.md)（仅 Android）
- [USB 共享网络（RNDIS）](../app-development/usb-rndis-network.md)（Ubuntu）
