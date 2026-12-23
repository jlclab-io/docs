---
title: MIPI CSI cameras on the TaishanPi 4M
sidebar_label: Cameras
description: The four MIPI CSI camera connectors of the JLCLab TaishanPi 4M on the vendor images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# Cameras

**Applies to:** vendor Android 14, Buildroot, Debian 12 and Ubuntu 24 images; for Armbian see its [test results](../../armbian/index.md#tested-on-hardware) · **Source:** [LCKFB wiki: Android 14 camera](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/camera.html), [LCKFB wiki: Buildroot camera](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/camera.html), [LCKFB wiki: Debian 12 camera](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/camera.html), [LCKFB wiki: Ubuntu 24 camera](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/camera.html)

<InterfaceLocator board="4m" side="front" n={[7, 11]} label="MIPI CSI" />

The JLCLab TaishanPi 4M has four MIPI CSI connectors, two on each side:
CSI0 and CSI1 on the right, CSI2 and CSI3 on the left.

![TaishanPi 4M top side with CSI0 to CSI3 marked](/img/taishanpi-4m/camera-csi.webp)

## Supported cameras

- **IMX415**: the camera LCKFB uses. LCKFB links a module on Taobao for
  reference only, with no business tie to the seller. All four connectors
  are enabled in every image, and the camera works on any of them.
- **OV5695**: the camera of the TaishanPi 1M and 1F. It works with an ISP
  tuning file made by LCKFB; image quality is lower, so LCKFB recommends
  the IMX415 where quality matters. The images support the OV5695 on
  MIPI-CSI0 only; other connectors need your own changes and build.
  On Android, the tuning file `ov5695_TSPI-4M_CHT842-MD.json` (in the
  Android 14 SDK folder of the [download center](../../downloads.md)) goes
  into
  `TSPI-4M-Android14\external\camera_engine_rkaiq\iqfiles\isp3x\`.

If a camera does not open after several tries, power the board off and
reseat the camera cable.

## Android 14

Open the preinstalled **Camera** app. Showing all four cameras on one
screen needs a separate app.
TODO(source needed): where to get that app; the wiki page leaves the link
out.

## Buildroot, Debian and Ubuntu

Show the camera on the screen with GStreamer:

```bash
gst-launch-1.0 v4l2src device=/dev/video-camera0 ! video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! autovideosink
```
