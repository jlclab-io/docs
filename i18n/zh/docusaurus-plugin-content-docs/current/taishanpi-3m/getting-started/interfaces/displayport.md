---
title: DisplayPort 显示
sidebar_label: DisplayPort
description: 在 LCKFB 厂商镜像下通过 TaishanPi 3M 的 USB-C OTG 接口连接 DP 显示器。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# DisplayPort 显示

**适用于：** LCKFB Debian 12、Ubuntu 24、Buildroot、Android 14 镜像；Armbian 见其[实测结果](../../armbian/index.md#what-works) · **来源：**[LCKFB wiki：Android14 系统 DP 屏幕显示](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/dp-display.html)、[LCKFB wiki：Ubuntu24 系统 DP 屏幕显示](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/dp-display.html)、[LCKFB wiki：Debian12 系统 DP 屏幕显示](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/dp-display.html)、[LCKFB wiki：Buildroot 系统 DP 屏幕显示](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/dp-display.html)

<InterfaceLocator board="3m" side="front" n={13} label="USB-C OTG+DP" />

JLCLab TaishanPi 3M 的 DP 接口与 OTG Type-C 接口（`OTG+DP`）是同一个，位于开发板侧边。

:::note
ADB 和 DP 共用这个接口，只能二选一。见 [ADB](./adb.md)。
:::

## 准备 {#what-you-need}

- 支持 DP 输入的显示器。
- Type-C 转 DP 转接线。LCKFB 测试时使用的是绿联的一款转接线：“DP1.4双向【8K/60Hz-合金编织款】-1.5米”。这里只说明测试所用型号，不做商业推荐。

## 选择镜像 {#choose-an-image}

在网盘（见[下载](../../downloads.md)）的 `系统镜像/` 目录下对应系统的文件夹中下载。wiki 使用的镜像如下：

| 系统 | 目录 | 镜像 |
|---|---|---|
| Android 14 | `系统镜像/Android14/` | `android14_hdmi_dp_ap6256_msata_update.img` |
| Ubuntu 24 | `系统镜像/Ubuntu24/` | `TaishanPi-3M-RK3576_Ubuntu24-Xubuntu_AP6256-mSATA.img` |
| Debian 12 | `系统镜像/Debian12/` | `TaishanPi-3M-RK3576_Debian12-Xfce_AP6256-mSATA.img` |
| Buildroot | `系统镜像/Buildroot/` | `TaishanPi-3M-RK3576_Buildroot_AP6256-mSATA.img` |

表中的 Android 14、Debian 12 和 Buildroot 镜像集成了 HDMI（最高 4K）与 DP 双显示输出、AP6256 Wi-Fi 和蓝牙，并支持 mSATA 固态硬盘扩展。

按[成品镜像烧录](../install-system.md#full-image)烧录镜像。

## 连接显示器 {#connect-the-monitor}

用转接线连接 USB-C OTG 接口和显示器，给开发板上电。系统启动后，显示器上出现系统画面。

## Debian 12 和 Ubuntu 24 {#debian-12-and-ubuntu-24}

第一次烧录镜像后开发板会自动重启一次，请耐心等待。

:::tip 用户名与密码
用户名：`lckfb`

密码：`lckfb`
:::
