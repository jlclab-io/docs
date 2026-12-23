---
title: HDMI input on the TaishanPi 4M
sidebar_label: HDMI input
description: Capture the HDMI input of the JLCLab TaishanPi 4M on the vendor images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# HDMI input

**Applies to:** vendor Android 14, Debian 12 and Ubuntu 24 images; for Armbian see its [test results](../../armbian/index.md#tested-on-hardware) · **Source:** [LCKFB wiki: Android 14 HDMI RX input](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/HDMI-RX.html), [LCKFB wiki: Debian 12 HDMI RX input](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/HDMI-RX.html), [LCKFB wiki: Ubuntu 24 HDMI RX input](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/HDMI-RX.html)

<InterfaceLocator board="4m" side="front" n={3} label="HDMI RX" />

The JLCLab TaishanPi 4M has one HDMI input on the top edge. LCKFB states that all its images support HDMI input capture.

## Android 14

Open the **HdmiIn** app.

## Debian

```bash
gst-launch-1.0 v4l2src device=/dev/video80 ! videoconvert ! autovideosink sync=false
```

This does not follow a change of the source resolution. To switch
resolutions repeatedly, write a script that checks for it.

## Ubuntu

The image has a script, written by LCKFB, that follows resolution changes:

```bash
hdmi-view
```

Or run GStreamer for a given source resolution:

```bash
# 1080p source
gst-launch-1.0 v4l2src device=/dev/video80 io-mode=mmap ! video/x-raw,format=NV12,width=1920,height=1080 ! waylandsink sync=false
# 4K source
gst-launch-1.0 v4l2src device=/dev/video80 io-mode=mmap ! video/x-raw,format=NV12,width=3840,height=2160 ! waylandsink sync=false
```

These commands carry no audio, and each matches one source resolution.
