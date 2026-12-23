---
title: TaishanPi 4M 的 MIPI CSI 摄像头
sidebar_label: 摄像头
description: 原厂镜像上 JLCLab TaishanPi 4M 的四个 MIPI CSI 摄像头接口。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# 摄像头 {#cameras}

**适用于：** 原厂 Android 14、Buildroot、Debian 12 和 Ubuntu 24 镜像；Armbian 见[实测结果](../../armbian/index.md#tested-on-hardware) · **来源：** [LCKFB wiki：Android 14 摄像头使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/camera.html)、[LCKFB wiki：Buildroot 摄像头使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/camera.html)、[LCKFB wiki：Debian 12 摄像头使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/camera.html)、[LCKFB wiki：Ubuntu 24 摄像头使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/camera.html)

<InterfaceLocator board="4m" side="front" n={[7, 11]} label="MIPI CSI" />

JLCLab TaishanPi 4M 有四个 MIPI CSI 接口，两侧各两个：右侧是 CSI0 和 CSI1，左侧是 CSI2 和 CSI3。

![TaishanPi 4M 正面，标出 CSI0 到 CSI3](/img/taishanpi-4m/camera-csi.webp)

## 支持的摄像头 {#supported-cameras}

- **IMX415**：LCKFB 使用的摄像头。LCKFB 给出了一个淘宝模块链接，仅供参考，与商家没有合作。所有镜像都打开了四个摄像头接口，接哪个都能识别。
- **OV5695**：TaishanPi 1M 和 1F 用的摄像头。配合 LCKFB 自己调的 ISP 文件可以使用，画质一般，对画质有要求请用 IMX415。镜像只在 MIPI-CSI0 上支持 OV5695，其他接口需要自己修改并编译。
  Android 上把 `ov5695_TSPI-4M_CHT842-MD.json`（在[下载中心](../../downloads.md)的 Android 14 SDK 目录里）放进
  `TSPI-4M-Android14\external\camera_engine_rkaiq\iqfiles\isp3x\` 即可。

如果多次尝试摄像头仍然打不开，请断电后重新插拔摄像头排线再试。

## Android 14 {#android-14}

打开预装的 **Camera** 应用。四个摄像头同屏显示需要另外的 APP。
TODO(source needed)：这个 APP 从哪里获取；wiki 页面上没有给出链接。

## Buildroot、Debian 和 Ubuntu {#buildroot-debian-and-ubuntu}

用 GStreamer 把摄像头画面显示到屏幕上：

```bash
gst-launch-1.0 v4l2src device=/dev/video-camera0 ! video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! autovideosink
```
