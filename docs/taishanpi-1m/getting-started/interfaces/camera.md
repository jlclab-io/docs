---
title: Camera on the TaishanPi 1M
sidebar_label: Camera
description: Connect a MIPI CSI camera such as the OV5695 to the JLCLab TaishanPi 1M and use it on the vendor Buildroot and Android images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# Camera {#camera}

**Applies to:** vendor Buildroot and Android images; for Armbian see its [test results](../../armbian/index.md#test-status) · **Source:** [LCKFB wiki: Buildroot system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html), [LCKFB wiki: Android system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)

<InterfaceLocator board="1m" side="rear" n={20} label="MIPI CSI" />

The MIPI CSI camera connector is on the back of the JLCLab TaishanPi 1M. The power circuits are on the board, and the 30-pin layout follows the definition most camera makers use, so cameras with the same pin order can be used without an expansion board. Other cameras need the right cable pin order and a matching driver.

![OV5695 camera module connected to the TaishanPi 1M CSI connector](/img/taishanpi-1m/other-systems/buildroot-4.webp)

The tested module is an OV5695 (5 MP, MIPI, 30-pin 0.5 mm FPC). LCKFB bought it and brought it up; it gives no after-sales support for it.

## Buildroot {#buildroot}

Capture video and show it on the screen. Use a single-display image (MIPI only or eDP only), not a dual-display image:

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

- `v4l2src` reads video from `/dev/video0`.
- `video/x-raw` sets the raw format: `NV12` (a YUV format), 1920x1080, `framerate=30/1` (30 fps).
- `kmssink` shows the video on the DRM device.

## Android {#android}

- Photo: open the Camera app and take a picture; the gallery thumbnail at the top right opens it.
- Video: swipe right with the mouse to open the photo and video switch, then record.
