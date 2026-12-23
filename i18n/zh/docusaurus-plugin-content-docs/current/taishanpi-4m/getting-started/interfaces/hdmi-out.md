---
title: TaishanPi 4M 的 HDMI 输出
sidebar_label: HDMI 输出
description: 原厂镜像上 JLCLab TaishanPi 4M 的两个 HDMI 输出口。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# HDMI 输出 {#hdmi-output}

**适用于：** 原厂 Android 14、Buildroot、Debian 12 和 Ubuntu 24 镜像；Armbian 见[实测结果](../../armbian/index.md#tested-on-hardware) · **来源：** [LCKFB wiki：Android 14 HDMI TX 显示](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/HDMI-TX.html)、[LCKFB wiki：Buildroot HDMI TX 显示](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/HDMI-TX.html)、[LCKFB wiki：Debian 12 HDMI TX 显示](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/HDMI-TX.html)、[LCKFB wiki：Ubuntu 24 HDMI TX 显示](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/HDMI-TX.html)

<InterfaceLocator board="4m" side="front" n={2} label="HDMI TX0、TX1" />

JLCLab TaishanPi 4M 上边沿有两个 HDMI 输出口。从正面看、网口在左侧时，左边是 HDMI TX1，右边是 HDMI TX0。

![两个 HDMI 输出口特写，标出 TX1 和 TX0](/img/taishanpi-4m/hdmi-out.webp)

定位图把两个输出口都标为 2；特写图标出了哪个是 TX1、哪个是 TX0。

原厂所有镜像都支持 HDMI。从[下载中心](../../downloads.md)的系统镜像目录下载任一镜像并烧录（[安装系统](../install-system.md)），接上显示器后上电即可。

每个输出口用哪条显示通道（VP）、怎样输出 8K，在设备树里设置：[显示配置](../../low-level-dev/display-config.md)。
