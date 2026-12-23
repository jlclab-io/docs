---
title: TaishanPi 4M 的红外接收
sidebar_label: 红外接收
description: 在原厂镜像上读取 JLCLab TaishanPi 4M 的红外接收器。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# 红外接收 {#infrared-receiver}

**适用于：** 原厂 Android 14、Buildroot、Debian 12 和 Ubuntu 24 镜像；Armbian 见[实测结果](../../armbian/index.md#tested-on-hardware) · **来源：** [LCKFB wiki：Android 14 红外使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/Infrared.html)、[LCKFB wiki：Buildroot 红外使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/Infrared.html)、[LCKFB wiki：Debian 12 红外使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/Infrared.html)、[LCKFB wiki：Ubuntu 24 红外使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/Infrared.html)

<InterfaceLocator board="4m" side="front" n={17} label="红外" />

JLCLab TaishanPi 4M 板载红外接收器，可以接收遥控器信号，所有镜像都默认打开。它不支持从低功耗状态（VDD_LOGIC 断电方案）唤醒。

在 Buildroot、Debian 和 Ubuntu 上用 `evtest` 读取。Ubuntu 上要先联网安装：

```bash
apt update
apt install evtest
```

运行 `evtest`，选择 PWM 输入设备；原厂 Buildroot 镜像上是 0 号：

```text
Available devices:
/dev/input/event0:      fd8b0030.pwm
...
Select the device event number [0-12]: 0
```

然后按遥控器上的键。
