---
title: TaishanPi 4M 的 RTC
sidebar_label: RTC
description: 在 LCKFB 镜像上设置和读取 JLCLab TaishanPi 4M 的实时时钟。
---

# RTC {#rtc}

**适用于：** LCKFB Android 14 和 Buildroot 镜像；Armbian 没有这块板的配置 · **来源：** [LCKFB wiki：Android 14 RTC 使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/rtc.html)、[LCKFB wiki：Buildroot RTC 使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/rtc.html)

JLCLab TaishanPi 4M 有 RTC 电池接口，LCKFB 的镜像都支持 RTC。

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
