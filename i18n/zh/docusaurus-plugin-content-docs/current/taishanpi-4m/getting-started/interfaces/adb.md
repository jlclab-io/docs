---
title: TaishanPi 4M 的 ADB
sidebar_label: ADB
description: 从 Windows 电脑通过 ADB 连接 JLCLab TaishanPi 4M，并用 scrcpy 投屏 Android 画面。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# ADB {#adb}

**适用于：** 原厂 Android 14、Buildroot、Debian 12 和 Ubuntu 24 镜像；Armbian 见[实测结果](../../armbian/index.md#tested-on-hardware) · **来源：** [LCKFB wiki：Android 14 ADB 命令](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/adb.html)、[LCKFB wiki：Buildroot ADB 命令](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/adb.html)、[LCKFB wiki：Debian 12 ADB 命令](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/adb.html)、[LCKFB wiki：Ubuntu 24 ADB 命令](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/adb.html)

<InterfaceLocator board="4m" side="front" n={20} label="OTG" />

ADB（Android Debug Bridge）是 Google 的命令行工具，用来和 Android 设备通信：Shell、文件传输、安装应用、查看日志、端口转发、截图和重启等。在 Android 上，LCKFB 推荐用 ADB 而不是串口来调试和看日志。Buildroot、Debian 和 Ubuntu 镜像在串口和 SSH 之外也集成了 ADB 服务。

ADB 走标有 OTG 的 USB-C 口，这个口同时输出 DisplayPort。ADB 和 DP 不能同时使用。

## 在 Windows 上安装 ADB {#install-adb-on-windows}

1. 获取 platform tools：从 [developer.android.com](https://developer.android.com/studio/releases/platform-tools) 下载，或者从[下载中心](../../downloads.md)开发工具目录下的 `ADB工具` 目录下载。
2. 解压，例如解压到 `C:\adb-tools`。
3. 把 `platform-tools` 目录加入 `Path` 环境变量：**此电脑** > **属性** > **高级系统设置** > **环境变量**，选中 `Path`，**编辑**，**新建**。
4. 打开新的命令行窗口（Win+R，输入 `cmd`）检查：

   ```bat
   adb version
   ```

## 连接 {#connect}

用数据线把 OTG 口接到电脑，等系统完全启动，设备管理器里就能看到设备。然后：

```bat
adb shell
```

## Android 投屏 {#mirror-the-android-screen}

[scrcpy](https://github.com/Genymobile/scrcpy) 通过 ADB 投屏 Android 画面。从 GitHub 或[下载中心](../../downloads.md)开发工具目录下的 `ADB投屏工具` 目录获取，解压后运行 `scrcpy.exe`。
