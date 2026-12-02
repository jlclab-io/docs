---
title: TaishanPi 4M 的 HDMI 输出
sidebar_label: HDMI 输出
description: LCKFB 镜像上 JLCLab TaishanPi 4M 的两个 HDMI 输出口。
---

# HDMI 输出 {#hdmi-output}

**适用于：** LCKFB 厂商镜像（Android 14、Buildroot、Debian 12、Ubuntu）。Armbian 上没有公开的测试结果。
**来源：** LCKFB wiki HDMI TX 页面：[Android 14](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/HDMI-TX.html)、[Buildroot](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/HDMI-TX.html)、[Debian](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/HDMI-TX.html)、[Ubuntu](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/HDMI-TX.html)。

JLCLab TaishanPi 4M 上边沿有两个 HDMI 输出口。从正面看、网口在左侧时，左边是 HDMI TX1，右边是 HDMI TX0。

![TaishanPi 4M 正面，标出 HDMI TX1 和 TX0](/img/taishanpi-4m/hdmi-out.webp)

LCKFB 的所有镜像都支持 HDMI。从[下载中心](../../downloads.md)的 `系统镜像/` 目录下载任一镜像并烧录（[安装系统](../install-system.md)），接上显示器后上电即可。

每个输出口用哪条显示通道（VP）、怎样输出 8K，在设备树里设置：[显示配置](../../low-level-dev/display-config.md)。
