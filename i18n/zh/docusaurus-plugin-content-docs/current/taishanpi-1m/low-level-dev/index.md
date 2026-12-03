---
title: 底层开发
sidebar_label: 概览
description: TaishanPi 1M 的 LCKFB 厂商 SDK、所需的编译主机以及相关固件工具。
---

# 底层开发 {#low-level-development}

**适用于：** x86_64 Ubuntu 编译主机上的 LCKFB 厂商 SDK；Armbian 不使用这些 SDK · **来源：** [LCKFB wiki：固件编译手册](https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/)

LCKFB 为 JLCLab TaishanPi 1M 提供源码 SDK。每套 SDK 都能编译出完整固件（loader、U-Boot、内核、根文件系统），再用瑞芯微开发工具（RKDevTool）烧录，见[安装系统](../getting-started/install-system.md)。SDK 从厂商网盘下载，见[下载](../downloads.md)。这些页面都不适用于 Armbian，Armbian 有自己的构建系统。

## 编译主机 {#build-host}

所有 SDK 都在 x86_64 的 Ubuntu 电脑上编译。厂商 SDK 要求 Ubuntu 18.04（4.19 内核 Linux SDK、Android 11）或 Ubuntu 22.04（6.1 内核 Linux SDK、Android 13、openKylin）。搭建方式：

- [VirtualBox 编译主机](./virtualbox-build-host.md)：在 Windows 上用 VirtualBox 虚拟机运行 Ubuntu 18.04。
- [WSL2 编译主机](./wsl2-build-host.md)：在 Windows 10 的 WSL2 中运行 Ubuntu 20.04（LCKFB 不推荐）。
- [Docker 编译主机](./docker-build-host.md)：包含全部 SDK 依赖的 Ubuntu 18.04 容器，是 LCKFB 主推的方式。
- [Ubuntu 22.04 编译主机](./ubuntu-22-04-build-host.md)：在 Ubuntu 22.04 上编译旧版 SDK 的注意事项（社区共建）。
- [8 GB 内存编译 Android](./android-build-8gb-ram.md)：低内存主机的 swap 与 Java 堆设置（社区共建）。

## 厂商 SDK {#vendor-sdks}

| SDK | 内核 | 页面 |
|---|---|---|
| Linux（Buildroot、Debian、Ubuntu 根文件系统） | 4.19 | [Linux SDK](./linux-sdk.md) |
| Linux（Buildroot、Debian、Ubuntu 22.04） | 6.1 | [Linux SDK（6.1 内核）](./linux-sdk-kernel-6-1.md) |
| Android 11 | wiki 未说明 | [Android SDK](./android-sdk.md) |
| Android 13 | 5.10 | [Android 13 SDK](./android-13-sdk.md) |
| OpenHarmony 4.0 | 5.10 | [OpenHarmony SDK](./openharmony-sdk.md) |
| openKylin 2.0 | 5.10 | [openKylin SDK](./openkylin-sdk.md) |

## 固件工具 {#firmware-tools}

- [备份系统镜像](./backup-system-image.md)：把板子上正在运行的根文件系统拷出来，做成可烧录的镜像。
- [更新 MiniLoaderAll.bin](./miniloader-update.md)：替换旧版 `update.img` 中的 loader，使采用新 DDR 芯片的板子能在 MaskROM 模式下烧录。
- [驱动开发视频教程](./driver-video-tutorials.md)：社区录制的视频系列，涵盖内核模块、字符设备、设备树和 GPIO。
