---
title: TaishanPi 4M 的红外接收
sidebar_label: 红外接收
description: 在 LCKFB 镜像上读取 JLCLab TaishanPi 4M 的红外接收器。
---

# 红外接收 {#infrared-receiver}

**适用于：** LCKFB 厂商镜像（Android 14、Buildroot、Debian 12、Ubuntu）。Armbian 上没有公开的测试结果。
**来源：** LCKFB wiki 红外页面：[Android 14](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/Infrared.html)、[Buildroot](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/Infrared.html)、[Debian](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/Infrared.html)、[Ubuntu](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/Infrared.html)。

JLCLab TaishanPi 4M 板载红外接收器，可以接收遥控器信号，所有镜像都默认打开。它不支持从低功耗状态（VDD_LOGIC 断电方案）唤醒。

在 Buildroot、Debian 和 Ubuntu 上用 `evtest` 读取。Ubuntu 上要先联网安装：

```bash
apt update
apt install evtest
```

运行 `evtest`，选择 PWM 输入设备；LCKFB 的 Buildroot 镜像上是 0 号：

```text
Available devices:
/dev/input/event0:      fd8b0030.pwm
...
Select the device event number [0-12]: 0
```

然后按遥控器上的键。
