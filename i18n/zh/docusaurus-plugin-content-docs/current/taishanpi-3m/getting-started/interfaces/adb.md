---
title: ADB
sidebar_label: ADB
description: 在 Windows 电脑上安装 ADB，并在 LCKFB 厂商镜像下通过 USB-C OTG 接口进入 TaishanPi 3M 的 shell。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# ADB

**适用于：** LCKFB Debian 12、Ubuntu 24、Buildroot、Android 14 镜像，未在 Armbian 上测试 · **来源：**[LCKFB wiki：Android14 系统 ADB 使用](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/adb-usage.html)、[LCKFB wiki：Ubuntu24 系统 ADB 使用](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/adb-usage.html)、[LCKFB wiki：Debian12 系统 ADB 使用](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/adb-usage.html)、[LCKFB wiki：Buildroot 系统 ADB 使用](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/adb-usage.html)

<InterfaceLocator board="3m" side="front" n={13} label="USB-C OTG+DP" />

ADB（Android Debug Bridge）是 Google 开发的命令行工具，属于 Android SDK，用于与 Android 设备通信和调试。它可以列出和管理已连接的设备、安装和卸载应用、传输文件、执行 shell 命令、截图和录屏、端口转发，以及重启设备。

JLCLab TaishanPi 3M 的厂商镜像在四个系统中都集成了 ADB 服务：

- **Android 14：** 推荐用 ADB 调试和查看日志。串口输出繁多，不易过滤（见[调试串口](./debug-serial.md)）。
- **Debian 12、Ubuntu 24、Buildroot：** 主要通过串口和 SSH 调试和管理，也可以使用集成的 ADB 服务。

:::note
ADB 和 DP 共用 USB-C OTG 接口，只能二选一。见 [DisplayPort 显示](./displayport.md)。
:::

## 在 Windows 上安装 ADB {#install-adb-on-windows}

ADB 工具有两种获取方式：

- 官方下载：从 [Android 开发者官网](https://developer.android.com/studio/releases/platform-tools)下载 platform-tools，解压到想存放的位置。
- 网盘下载：从网盘（见[下载](../../downloads.md)）下载 `开发工具/ADB工具/platform-tools-latest-windows.zip` 并解压，例如解压到 `E:\adb\platform-tools`。

将 `platform-tools` 目录添加到 `Path` 环境变量：

1. 右键 `此电脑`，选择 `属性`。
2. 点击 `高级系统设置`。
3. 点击 `环境变量`。
4. 在 `系统变量` 中找到 `Path`，点击 `编辑`。
5. 点击 `新建`，添加 `platform-tools` 目录。
6. 在各个窗口中点击 `确定` 保存。

## 测试 {#test-the-installation}

按 `Win + R`，输入 `cmd` 并回车，打开命令行窗口。检查 ADB 是否安装成功：

```bash
adb version
```

## 进入 ADB Shell {#open-an-adb-shell}

用数据线连接开发板的 USB-C OTG 接口和电脑。开发板系统完全启动后，Windows 设备管理器中会出现 ADB 设备。进入开发板的 shell：

```bash
adb shell
```

## Android 14：用 scrcpy 投屏 {#android-14-mirror-the-screen-with-scrcpy}

Scrcpy 是免费开源的 ADB 投屏工具，有两种获取方式：

- 官方下载：从 [GitHub](https://github.com/Genymobile/scrcpy) 下载。
- 网盘下载：从网盘（见[下载](../../downloads.md)）下载 `开发工具/ADB投屏工具/` 目录里的 scrcpy（Windows 版）。

解压后双击运行 `scrcpy.exe`，等待弹出的命令行窗口自动执行完毕，电脑上就会出现开发板的屏幕画面。
