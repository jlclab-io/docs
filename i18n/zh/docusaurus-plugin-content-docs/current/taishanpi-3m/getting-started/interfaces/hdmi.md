---
title: HDMI 显示
sidebar_label: HDMI
description: 在 LCKFB 厂商镜像下为 TaishanPi 3M 连接 HDMI 显示器。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# HDMI 显示

**适用于：** LCKFB Debian 12、Ubuntu 24、Buildroot、Android 14 镜像；Armbian 见其[实测结果](../../armbian/index.md#what-works) · **来源：**[LCKFB wiki：Android14 系统 HDMI 屏幕显示](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/hdmi-display.html)、[LCKFB wiki：Ubuntu24 系统 HDMI 屏幕显示](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/hdmi-display.html)、[LCKFB wiki：Debian12 系统 HDMI 屏幕显示](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/hdmi-display.html)、[LCKFB wiki：Buildroot 系统 HDMI 屏幕显示](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/hdmi-display.html)

<InterfaceLocator board="3m" side="front" n={14} label="HDMI" />

JLCLab TaishanPi 3M 的 HDMI 接口位于开发板侧边。

## 选择镜像 {#choose-an-image}

所有厂商成品镜像默认开启 HDMI 显示，无需额外配置。在网盘（见[下载](../../downloads.md)）的 `系统镜像/` 目录下对应系统的文件夹中下载。wiki 使用的镜像如下：

| 系统 | 目录 | 镜像 |
|---|---|---|
| Android 14 | `系统镜像/Android14/` | `android14_hdmi_dp_ap6256_msata_update.img` |
| Ubuntu 24 | `系统镜像/Ubuntu24/` | `TaishanPi-3M-RK3576_Ubuntu24-Xubuntu_AP6256-mSATA.img` |
| Debian 12 | `系统镜像/Debian12/` | `TaishanPi-3M-RK3576_Debian12-Xfce_AP6256-mSATA.img` |
| Buildroot | `系统镜像/Buildroot/` | `TaishanPi-3M-RK3576_Buildroot_AP6256-mSATA.img` |

表中的 Android 14、Debian 12 和 Buildroot 镜像集成了 HDMI（最高 4K）与 DP 双显示输出、AP6256 Wi-Fi 和蓝牙，并支持 mSATA 固态硬盘扩展。

按[成品镜像烧录](../install-system.md#full-image)烧录镜像。

## 连接显示器 {#connect-the-monitor}

将显示器接到 HDMI 接口，给开发板上电。系统启动后，显示器上出现系统画面。

## Debian 12 和 Ubuntu 24 {#debian-12-and-ubuntu-24}

第一次烧录镜像后开发板会自动重启一次，请耐心等待。

:::tip 用户名与密码
用户名：`lckfb`

密码：`lckfb`
:::

DP 显示器（接 USB-C 口）见 [DisplayPort 显示](./displayport.md)，MIPI 屏幕见 [MIPI DSI 屏幕](./mipi-dsi.md)。
