---
title: TaishanPi 4M 的 RTC
sidebar_label: RTC
description: 在原厂镜像上设置和读取 JLCLab TaishanPi 4M 的实时时钟。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# RTC {#rtc}

**适用于：** 原厂 Android 14 和 Buildroot 镜像；Armbian 见[实测结果](../../armbian/index.md#tested-on-hardware) · **来源：** [LCKFB wiki：Android 14 RTC 使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/rtc.html)、[LCKFB wiki：Buildroot RTC 使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/rtc.html)

<InterfaceLocator board="4m" side="front" n={12} label="RTC" />

JLCLab TaishanPi 4M 正面下边沿、耳机口旁边有 RTC 电池接口，丝印标出左边的引脚是 `+`。

![RTC 电池接口，左侧有 + 丝印](/img/taishanpi-4m/rtc-connector.webp)

原厂镜像都支持 RTC。

在 Buildroot 上设置系统时间并写入 RTC：

```bash
cd /sys/class/rtc/rtc0/
date                          # 查看系统时钟
date 111318302026.30          # 设置时间，格式：月日时分年.秒
date -s "2026-11-13 18:30:30" # 也可以这样设置
date                          # 查看系统时钟
hwclock -w                    # 把系统时钟写入硬件
hwclock                       # 读取硬件时钟
```
