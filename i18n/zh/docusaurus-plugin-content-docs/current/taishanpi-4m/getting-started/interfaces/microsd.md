---
title: TaishanPi 4M 的 microSD 卡
sidebar_label: microSD 卡
description: 在 LCKFB 镜像上把 microSD 卡当作 JLCLab TaishanPi 4M 的存储使用。
---

# microSD 卡 {#microsd-card}

**适用于：** LCKFB 厂商镜像（Android 14、Buildroot、Debian 12、Ubuntu）。Armbian 上没有公开的测试结果。
**来源：** LCKFB wiki TF 卡页面：[Android 14](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/tf.html)、[Buildroot](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/tf.html)、[Debian](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/tf.html)、[Ubuntu](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/tf.html)。

microSD 卡槽在 JLCLab TaishanPi 4M 背面，LCKFB 的所有镜像都支持。如果要从卡启动系统，见[从 microSD 启动](../boot-from-microsd.md)。

![插在 TaishanPi 4M 背面卡槽里的 microSD 卡](/img/taishanpi-4m/microsd.webp)

启动后卡会被自动挂载：

| 系统 | LCKFB 示例中的挂载点 |
|---|---|
| Buildroot | `/mnt/sdcard/` |
| Debian | `/media/mmcblk1p1-1` |
| Ubuntu | `/media/lckfb/` 加卷标 ID |

Android 上可以在存储设置里看到这张卡。
