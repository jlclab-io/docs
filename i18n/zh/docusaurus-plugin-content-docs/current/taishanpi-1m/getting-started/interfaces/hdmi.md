---
title: TaishanPi 1M HDMI
sidebar_label: HDMI
description: 在原厂 Buildroot 和 Android 镜像上使用 JLCLab TaishanPi 1M 的 Micro HDMI 输出。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# HDMI {#hdmi}

**适用于：** 原厂 Buildroot 和 Android 镜像；Armbian 见[实测结果](../../armbian/index.md#test-status) · **来源：** [LCKFB wiki：Buildroot系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html)，[LCKFB wiki：Android系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)

<InterfaceLocator board="1m" side="front" n={6} label="Micro HDMI" />

JLCLab TaishanPi 1M 板载 Micro HDMI 接口。显示器用标准 HDMI 线时，加一个 Micro HDMI 转 HDMI 转接头，或换 Micro HDMI 线。

![HDMI 线接到板子的 Micro HDMI 口](/img/taishanpi-1m/interfaces/hdmi-cable.webp)

用 DRM 调试信息查看 HDMI 状态。`Connector: HDMI-A-1` 表示 HDMI 正常；没有 HDMI 说明接入失败，检查驱动、连线和固件。

## Buildroot {#buildroot}

HDMI 输出需要 HDMI 固件：`第06章.【立创·泰山派】系统镜像\【镜像】Buildroot\hdmi_20230915_update.img`（[资料下载](../../downloads.md)）。固件和连接都正常时，上电后即可通过 HDMI 显示。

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

- 出厂固件支持 HDMI 输出。如果烧过其他固件，测试前先烧录支持 HDMI 输出的固件。
- HDMI 接好后，上电即可看到 logo 并进入 Android。
- HDMI 自动获取显示器分辨率，最高 4K 60 Hz，支持热插拔。
- HDMI 信号包含音频，显示器带喇叭即可听到声音。
- 在 Android 显示设置中可以设置 HDMI 分辨率和屏幕缩放，用于画面没有铺满或超出屏幕的情况。

<details>
<summary><code>cat /d/dri/0/summary</code> 输出</summary>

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
