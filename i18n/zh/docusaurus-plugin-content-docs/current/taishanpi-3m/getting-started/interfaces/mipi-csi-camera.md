---
title: MIPI CSI 摄像头
sidebar_label: MIPI CSI 摄像头
description: 在 LCKFB 厂商镜像下为 TaishanPi 3M 连接 IMX415 MIPI 摄像头并显示画面。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# MIPI CSI 摄像头

**适用于：** LCKFB Debian 12、Ubuntu 24、Buildroot、Android 14 镜像；Armbian 见其[实测结果](../../armbian/index.md#what-works) · **来源：**[LCKFB wiki：Android14 系统 MIPI 摄像头使用](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/mipi-camera.html)、[LCKFB wiki：Ubuntu24 系统 MIPI 摄像头使用](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/mipi-camera.html)、[LCKFB wiki：Debian12 系统 MIPI 摄像头使用](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/mipi-camera.html)、[LCKFB wiki：Buildroot 系统 MIPI 摄像头使用](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/mipi-camera.html)

<InterfaceLocator board="3m" side="front" n={16} label="MIPI CSI（正面）" />
<InterfaceLocator board="3m" side="rear" n={[23, 24]} label="MIPI CSI（背面）" />

JLCLab TaishanPi 3M 有三个 MIPI 摄像头接口：正面一个，背面两个。LCKFB 测试使用的是 IMX415 摄像头模块（见[摄像头](../../accessories.md#cameras)）。

## 选择镜像 {#choose-an-image}

基本上所有厂商镜像默认三个摄像头接口全开，任选一个即可。在网盘（见[下载](../../downloads.md)）的 `系统镜像/` 目录下对应系统的文件夹中下载。wiki 使用的镜像如下：

| 系统 | 目录 | 镜像 |
|---|---|---|
| Android 14 | `系统镜像/Android14/` | `android14_hdmi_dp_ap6256_msata_update.img` |
| Ubuntu 24 | `系统镜像/Ubuntu24/` | `TaishanPi-3M-RK3576_Ubuntu24-Xubuntu_AP6256-mSATA.img` |
| Debian 12 | `系统镜像/Debian12/` | `TaishanPi-3M-RK3576_Debian12-Xfce_AP6256-mSATA.img` |
| Buildroot | `系统镜像/Buildroot/` | `TaishanPi-3M-RK3576_Buildroot_AP6256-mSATA.img` |

按[成品镜像烧录](../install-system.md#full-image)烧录镜像。

## 连接摄像头 {#connect-the-camera}

用排线将摄像头模块接到 MIPI 摄像头接口上。三个接口接哪个都可以，系统都能识别。

:::note
如果多次尝试后摄像头依然无法打开，请断电，重新插拔摄像头模块后再试。
:::

## Android 14 {#android-14}

Android 系统默认安装了 `Camera` 应用。打开它，即可看到摄像头已被识别并显示画面。

## Debian 12、Ubuntu 24 和 Buildroot {#debian-12-ubuntu-24-and-buildroot}

用 GStreamer 将摄像头画面显示在屏幕上：

```bash
gst-launch-1.0 v4l2src device=/dev/video-camera0 ! video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! autovideosink
```

在 Ubuntu 24 上同时采集三路 IMX415，见 [Ubuntu 24 三路 MIPI 摄像头同时采集](../../low-level-dev/ubuntu24-three-mipi-cameras.md)。
