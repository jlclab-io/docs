---
title: TaishanPi 4M 的原厂镜像
sidebar_label: 原厂镜像
description: LCKFB 为 JLCLab TaishanPi 4M 发布的 Android 14、Buildroot、Debian 和 Ubuntu 镜像及其区别。
---

# 原厂镜像 {#lckfb-images}

**适用于：** 原厂 Android 14、Buildroot、Debian 12 和 Ubuntu 24 镜像；Armbian 见[它的页面](../armbian/index.md) · **来源：** [LCKFB wiki：下载中心](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/download-center.html)

LCKFB 为 JLCLab TaishanPi 4M 发布了四个系统，成品镜像放在[下载中心](../downloads.md)的系统镜像目录下，每个系统一个子目录：

| 系统 | 编译自 |
|---|---|
| Android 14 | [Android 14 SDK](../low-level-dev/android-sdk.md) |
| Buildroot | [Linux SDK](../low-level-dev/linux-sdk.md) |
| Debian 12 | [Linux SDK](../low-level-dev/linux-sdk.md) |
| Ubuntu 24 | [Linux SDK](../low-level-dev/linux-sdk.md) |

SDK 里的内核版本：Android 14 是 6.1.99，Buildroot 和 Debian 12 是 6.1.141。

Ubuntu 24 目录里有 GNOME 桌面镜像和一个 server 目录。Buildroot 目录里还单独提供了 `boot.img`，可以按分散镜像烧录。

烧录方法见[安装系统](../getting-started/install-system.md)。

想装 Windows，看[在 RK3588 上运行 Windows 11（泰山派 4M）](./windows.md)。

## 镜像版本 {#image-variants}

所有镜像都会驱动两个 HDMI 输出（`双HDMI`）。镜像名的其余部分写着它对应的硬件：

| 镜像名包含 | 用于 |
|---|---|
| `DP` | OTG 口输出 DisplayPort（[DisplayPort](../getting-started/interfaces/displayport.md)） |
| `eDP` | eDP 屏（[eDP](../getting-started/interfaces/edp.md)） |
| `双10寸MIPI` | 两块 10.1 寸 MIPI 屏（[MIPI DSI](../getting-started/interfaces/mipi-dsi.md)） |
| `双3寸MIPI` | 两块 3.1 寸 MIPI 屏 |
| `EC20` | MINI PCIe 插槽工作在 PCIe 模式：EC20 4G 模块（[4G](../getting-started/interfaces/4g.md)） |
| `mSATA` | MINI PCIe 插槽工作在 mSATA 模式（[mSATA](../getting-started/interfaces/msata.md)） |
| `CAN` 或 `双CAN` | 用 CAN 代替音频输出控制（[CAN 与音频](../low-level-dev/device-tree-options.md#can-and-audio)） |

M.2 E-KEY 的 Wi-Fi 模组所有镜像都支持（[Wi-Fi](../getting-started/interfaces/wifi-bluetooth.md)）。

## 登录 {#logging-in}

- Android：用 [ADB](../getting-started/interfaces/adb.md)，而不是串口。
- Buildroot：[串口](../getting-started/interfaces/serial-console.md)、SSH 或 ADB。
- Debian 和 Ubuntu：桌面用户 `lckfb`，密码 `lckfb`。也可以通过串口、SSH 和 ADB 登录。
