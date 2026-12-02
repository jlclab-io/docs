---
title: HDMI input on the TaishanPi 4M
sidebar_label: HDMI input
description: Capture the HDMI input of the JLCLab TaishanPi 4M on the LCKFB images.
---

# HDMI input

**Applies to:** LCKFB vendor images (Android 14, Debian 12, Ubuntu).
No public test result on Armbian.
**Source:** LCKFB wiki, HDMI RX pages for [Android 14](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/HDMI-RX.html), [Debian](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/HDMI-RX.html), [Ubuntu](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/HDMI-RX.html).

The JLCLab TaishanPi 4M has one HDMI input on the top edge. LCKFB states that all its images support HDMI input capture.
The LCKFB wiki has no HDMI input page for Buildroot.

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
