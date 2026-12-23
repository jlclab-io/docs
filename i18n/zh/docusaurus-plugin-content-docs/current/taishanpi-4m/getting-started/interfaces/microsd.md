---
title: TaishanPi 4M 的 microSD 卡
sidebar_label: microSD 卡
description: 在原厂镜像上把 microSD 卡当作 JLCLab TaishanPi 4M 的存储使用。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# microSD 卡 {#microsd-card}

**适用于：** 原厂 Android 14、Buildroot、Debian 12 和 Ubuntu 24 镜像；Armbian 见[实测结果](../../armbian/index.md#tested-on-hardware) · **来源：** [LCKFB wiki：Android 14 TF 卡使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/tf.html)、[LCKFB wiki：Buildroot TF 卡使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/tf.html)、[LCKFB wiki：Debian 12 TF 卡使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/tf.html)、[LCKFB wiki：Ubuntu 24 TF 卡使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/tf.html)

<InterfaceLocator board="4m" side="rear" n={22} label="microSD" />

microSD 卡槽在 JLCLab TaishanPi 4M 背面，原厂所有镜像都支持。如果要从卡启动系统，见[从 microSD 启动](../boot-from-microsd.md)。

![插在 TaishanPi 4M 背面卡槽里的 microSD 卡](/img/taishanpi-4m/microsd.webp)

启动后卡会被自动挂载：

| 系统 | LCKFB 示例中的挂载点 |
|---|---|
| Buildroot | `/mnt/sdcard/` |
| Debian | `/media/mmcblk1p1-1` |
| Ubuntu | `/media/<user>/` 加卷标 ID |

Android 上可以在存储设置里看到这张卡。
