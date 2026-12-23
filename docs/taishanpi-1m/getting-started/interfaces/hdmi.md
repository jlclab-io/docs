---
title: HDMI on the TaishanPi 1M
sidebar_label: HDMI
description: Use the Micro HDMI output of the JLCLab TaishanPi 1M on the vendor Buildroot and Android images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# HDMI {#hdmi}

**Applies to:** vendor Buildroot and Android images; for Armbian see its [test results](../../armbian/index.md#test-status) · **Source:** [LCKFB wiki: Buildroot system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html), [LCKFB wiki: Android system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)

<InterfaceLocator board="1m" side="front" n={6} label="Micro HDMI" />

The JLCLab TaishanPi 1M has a Micro HDMI port. With a standard HDMI cable, use a Micro HDMI to HDMI adapter, or use a Micro HDMI cable.

![HDMI cable connected to the board's Micro HDMI port](/img/taishanpi-1m/interfaces/hdmi-cable.webp)

Check the HDMI state with the DRM debug summary. `Connector: HDMI-A-1` means HDMI works. If no HDMI connector is listed, the display was not attached: check the driver, the cable and the image.

## Buildroot {#buildroot}

HDMI output needs the HDMI image: `第06章.【立创·泰山派】系统镜像\【镜像】Buildroot\hdmi_20230915_update.img` ([Downloads](../../downloads.md)). With the image and cable in place, the board shows its output on HDMI after power-on.

```
root@RK356X:/# cat /sys/kernel/debug/dri/0/summary
Video Port0: ACTIVE
    Connector: HDMI-A-1
        bus_format[100a]: RGB888_1X24
        overlay_mode[0] output_mode[f] color_space[0]
    Display mode: 1920x1080p60
        clk[148500] real_clk[148500] type[48] flag[5]
        H: 1920 2008 2052 2200
        V: 1080 1084 1089 1125
    Smart0-win0: ACTIVE
        win_id: 0
        format: XR24 little-endian (0x34325258) SDR[0] color_space[0] glb_alpha[0xff]
        rotate: xmirror: 0 ymirror: 0 rotate_90: 0 rotate_270: 0
        csc: y2r[0] r2y[0] csc mode[0]
        zpos: 0
        src: pos[0, 0] rect[1920 x 1080]
        dst: pos[0, 0] rect[1920 x 1080]
        buf[0]: addr: 0x00000000007f1000 pitch: 7680 offset: 0
```

## Android {#android}

- The factory image supports HDMI. If another image was written, write an image with HDMI output first.
- With HDMI connected, the board shows the logo and boots into Android.
- HDMI reads the monitor's resolution automatically, up to 4K 60 Hz, and supports hot plug.
- HDMI carries audio; a monitor with speakers plays it.
- Android display settings set the HDMI resolution and screen scaling, for when the picture does not fill the screen or overflows it.

<details>
<summary><code>cat /d/dri/0/summary</code> output</summary>

```
rk3566_tspi:/ # cat /d/dri/0/summary
Video Port0: ACTIVE
    Connector: HDMI-A-1
        bus_format[100a]: RGB888_1X24
        overlay_mode[0] output_mode[f] color_space[0]
    Display mode: 1920x1080p60
        clk[148500] real_clk[148500] type[48] flag[5]
        H: 1920 2008 2052 2200
        V: 1080 1084 1089 1125
    Esmart0-win0: ACTIVE
        win_id: 3
        format: AB24 little-endian (0x34324241) SDR[0] color_space[0] glb_alpha[0xff]
        rotate: xmirror: 0 ymirror: 0 rotate_90: 0 rotate_270: 0
        csc: y2r[0] r2y[0] csc mode[0]
        zpos: 1
        src: pos[0, 0] rect[1920 x 48]
        dst: pos[0, 0] rect[1920 x 48]
        buf[0]: addr: 0x000000000168a000 pitch: 7680 offset: 0
    Esmart0-win1: ACTIVE
        win_id: 3
        format: AB24 little-endian (0x34324241) SDR[0] color_space[0] glb_alpha[0xff]
        rotate: xmirror: 0 ymirror: 0 rotate_90: 0 rotate_270: 0
        csc: y2r[0] r2y[0] csc mode[0]
        zpos: 1
        src: pos[0, 0] rect[1920 x 96]
        dst: pos[0, 984] rect[1920 x 96]
        buf[0]: addr: 0x000000000539e000 pitch: 7680 offset: 0
    Cluster0-win0: ACTIVE
        win_id: 4
        format: AB24 little-endian (0x34324241)[AFBC] SDR[0] color_space[0] glb_alpha[0xff]
        rotate: xmirror: 0 ymirror: 0 rotate_90: 0 rotate_270: 0
        csc: y2r[0] r2y[0] csc mode[0]
        zpos: 0
        src: pos[0, 0] rect[1920 x 1080]
        dst: pos[0, 0] rect[1920 x 1080]
        buf[0]: addr: 0x0000000004a78000 pitch: 7680 offset: 0
```

</details>
