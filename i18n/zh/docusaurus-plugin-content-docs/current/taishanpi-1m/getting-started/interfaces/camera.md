---
title: TaishanPi 1M 摄像头
sidebar_label: 摄像头
description: 给 JLCLab TaishanPi 1M 接 OV5695 等 MIPI CSI 摄像头，并在原厂 Buildroot 和 Android 镜像上使用。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# 摄像头 {#camera}

**适用于：** 原厂 Buildroot 和 Android 镜像；Armbian 见[实测结果](../../armbian/index.md#test-status) · **来源：** [LCKFB wiki：Buildroot系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html)，[LCKFB wiki：Android系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)

<InterfaceLocator board="1m" side="rear" n={20} label="MIPI CSI" />

JLCLab TaishanPi 1M 背面有一个 MIPI CSI 摄像头接口。供电电路已集成在板上，30 针定义参考了大多数原厂定义，线序相同的摄像头可以直接适配，不必绑定扩展板。其他摄像头需注意排线线序并适配驱动。

![OV5695 摄像头模组接到 TaishanPi 1M 的 CSI 座](/img/taishanpi-1m/other-systems/buildroot-4.webp)

测试的模组是 OV5695（500 万像素，MIPI，30P 0.5 mm FPC），由 LCKFB 买来调通，LCKFB 不提供售后。

## Buildroot {#buildroot}

采集视频并显示到屏幕上。请使用单屏固件（单 MIPI 或单 eDP），不要用双屏固件：

```
root@RK356X:/# gst-launch-1.0 v4l2src device=/dev/video0 ! video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! kmssink
Setting pipeline to PAUSED ...
Using mplane plugin for capture
Pipeline is live and does not need PREROLL ...
Pipeline is PREROLLED ...
Setting pipeline to PLAYING ...
New clock: GstSystemClock
Redistribute latency...
0:01:34.3 / 99:99:99.
```

- `v4l2src` 从 `/dev/video0` 读取视频。
- `video/x-raw` 指定原始格式：`NV12`（一种 YUV 格式），1920x1080，`framerate=30/1`（30 帧每秒）。
- `kmssink` 把视频显示到 DRM 设备上。

## Android {#android}

- 拍照：打开相机 App 拍照，右上角的图库缩略图可打开照片。
- 录像：用鼠标向右滑动，拉出拍照与录像切换框，然后录像。
