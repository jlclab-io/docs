---
title: MIPI CSI cameras
sidebar_label: MIPI CSI camera
description: Connect an IMX415 MIPI camera to the TaishanPi 3M and show its picture under the LCKFB vendor images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# MIPI CSI cameras

**Applies to:** vendor Debian 12, Ubuntu 24, Buildroot and Android 14 images; for Armbian see its [test results](../../armbian/index.md#what-works) · **Source:** [LCKFB wiki: Android 14 MIPI camera](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/mipi-camera.html), [LCKFB wiki: Ubuntu 24 MIPI camera](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/mipi-camera.html), [LCKFB wiki: Debian 12 MIPI camera](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/mipi-camera.html), [LCKFB wiki: Buildroot MIPI camera](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/mipi-camera.html)

<InterfaceLocator board="3m" side="front" n={16} label="MIPI CSI (top side)" />
<InterfaceLocator board="3m" side="rear" n={[23, 24]} label="MIPI CSI (bottom side)" />

The JLCLab TaishanPi 3M has three MIPI camera connectors: one on the top side and two on the bottom side. LCKFB tested with an IMX415 camera module (see [Cameras](../../accessories.md#cameras)).

## Choose an image {#choose-an-image}

Almost every vendor image has all three camera connectors enabled by default, so any image works. Download it from the cloud drive (see [Downloads](../../downloads.md)), in the folder of the system under `系统镜像/` (system images). The wiki uses these images:

| System | Folder | Image |
|---|---|---|
| Android 14 | `系统镜像/Android14/` | `android14_hdmi_dp_ap6256_msata_update.img` |
| Ubuntu 24 | `系统镜像/Ubuntu24/` | `TaishanPi-3M-RK3576_Ubuntu24-Xubuntu_AP6256-mSATA.img` |
| Debian 12 | `系统镜像/Debian12/` | `TaishanPi-3M-RK3576_Debian12-Xfce_AP6256-mSATA.img` |
| Buildroot | `系统镜像/Buildroot/` | `TaishanPi-3M-RK3576_Buildroot_AP6256-mSATA.img` |

Flash the image as described in [Full image](../install-system.md#full-image).

## Connect the camera {#connect-the-camera}

Connect the camera module to a MIPI camera connector with its ribbon cable. Any of the three connectors works; the system detects the camera on each of them.

:::note
If the camera still does not open after several tries, power the board off, unplug and replug the camera module, and try again.
:::

## Android 14 {#android-14}

Android has the `Camera` app installed by default. Open it: the camera is detected and shows its picture.

## Debian 12, Ubuntu 24 and Buildroot {#debian-12-ubuntu-24-and-buildroot}

Show the camera picture on the screen with GStreamer:

```bash
gst-launch-1.0 v4l2src device=/dev/video-camera0 ! video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! autovideosink
```

To capture from three IMX415 cameras at once on Ubuntu 24, see [Three MIPI cameras at once on Ubuntu 24](../../low-level-dev/ubuntu24-three-mipi-cameras.md).
