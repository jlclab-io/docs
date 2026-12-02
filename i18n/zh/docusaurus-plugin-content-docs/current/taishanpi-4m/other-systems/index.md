---
title: TaishanPi 4M 的 LCKFB 镜像
sidebar_label: 其他系统
description: LCKFB 为 JLCLab TaishanPi 4M 发布的 Android 14、Buildroot、Debian 和 Ubuntu 镜像及其区别。
---

# LCKFB 镜像 {#lckfb-images}

**适用于：** LCKFB 厂商镜像。**来源：** LCKFB wiki
[下载中心](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/download-center.html)以及 [TaishanPi 4M 栏目](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/)的系统使用页面。

LCKFB 为 JLCLab TaishanPi 4M 发布了四个系统，成品镜像放在[下载中心](../downloads.md)的 `系统镜像/` 目录下，每个系统一个子目录：

| 系统 | 内核（SDK） | 编译自 |
|---|---|---|
| Android 14 | 6.1.99 | [Android 14 SDK](../low-level-dev/android-sdk.md) |
| Buildroot | 6.1.141 | [Linux SDK](../low-level-dev/linux-sdk.md) |
| Debian 12 | 6.1.141 | [Linux SDK](../low-level-dev/linux-sdk.md) |
| Ubuntu | 6.1.141 | Linux SDK；wiki 还没有 Ubuntu 的编译页面 |

烧录方法见[安装系统](../getting-started/install-system.md)。

## 镜像版本 {#image-variants}

大多数接口用哪个镜像都行。有些硬件需要专门的镜像，镜像名里写着对应的硬件：

| 镜像名包含 | 用于 |
|---|---|
| `双10寸MIPI` | 两块 10.1 寸 MIPI 屏（[MIPI DSI](../getting-started/interfaces/mipi-dsi.md)） |
| `双3寸MIPI` | 两块 3.1 寸 MIPI 屏 |
| `ec20` | MINI PCIe 插槽里的 EC20 4G 模块（[4G](../getting-started/interfaces/4g.md)） |
| `mSATA` 或 `msata` | MINI PCIe 插槽里的 mSATA 固态硬盘（[mSATA](../getting-started/interfaces/msata.md)） |

MINI PCIe 接口的 Wi-Fi 模组也需要专门的镜像；M.2 E-KEY 的 Wi-Fi 模组所有镜像都支持（[Wi-Fi](../getting-started/interfaces/wifi-bluetooth.md)）。

## 登录 {#logging-in}

- Android：用 [ADB](../getting-started/interfaces/adb.md)，而不是串口。
- Buildroot：[串口](../getting-started/interfaces/serial-console.md)、SSH 或 ADB。
- Debian 和 Ubuntu：桌面用户 `lckfb`，密码 `lckfb`。也可以通过串口、SSH 和 ADB 登录。
