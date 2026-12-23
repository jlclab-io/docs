---
title: TaishanPi 4M 的 HDMI 输入
sidebar_label: HDMI 输入
description: 在原厂镜像上采集 JLCLab TaishanPi 4M 的 HDMI 输入。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# HDMI 输入 {#hdmi-input}

**适用于：** 原厂 Android 14、Debian 12 和 Ubuntu 24 镜像；Armbian 见[实测结果](../../armbian/index.md#tested-on-hardware) · **来源：** [LCKFB wiki：Android 14 HDMI RX 输入](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/HDMI-RX.html)、[LCKFB wiki：Debian 12 HDMI RX 输入](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/HDMI-RX.html)、[LCKFB wiki：Ubuntu 24 HDMI RX 输入](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/HDMI-RX.html)

<InterfaceLocator board="4m" side="front" n={3} label="HDMI RX" />

JLCLab TaishanPi 4M 上边沿有一个 HDMI 输入口。LCKFB 说明所有镜像都支持 HDMI 输入采集。

## Android 14 {#android-14}

打开 **HdmiIn** 应用。

## Debian {#debian}

```bash
gst-launch-1.0 v4l2src device=/dev/video80 ! videoconvert ! autovideosink sync=false
```

这条命令不会跟随信号源分辨率的变化。需要反复切换分辨率时，要自己写脚本判断。

## Ubuntu {#ubuntu}

镜像里有一个 LCKFB 自己写的脚本，支持分辨率切换：

```bash
hdmi-view
```

也可以按信号源分辨率直接运行 GStreamer：

```bash
# 1080P 信号
gst-launch-1.0 v4l2src device=/dev/video80 io-mode=mmap ! video/x-raw,format=NV12,width=1920,height=1080 ! waylandsink sync=false
# 4K 信号
gst-launch-1.0 v4l2src device=/dev/video80 io-mode=mmap ! video/x-raw,format=NV12,width=3840,height=2160 ! waylandsink sync=false
```

这些命令没有音频，每条只对应一种分辨率。
