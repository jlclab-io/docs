---
title: TaishanPi 1M RTC
sidebar_label: RTC
description: 给 JLCLab TaishanPi 1M 的 RTC 焊盘接纽扣电池，并在原厂 Buildroot 和 Android 镜像上设置 RK809 实时时钟。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# RTC {#rtc}

**适用于：** 原厂 Buildroot 和 Android 镜像；Armbian 见[实测结果](../../armbian/index.md#test-status) · **来源：** [LCKFB wiki：Buildroot系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html)，[LCKFB wiki：Android系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)

<InterfaceLocator board="1m" side="rear" n={15} label="RTC 焊盘" />

RK809 内部集成的 RTC 通过 JLCLab TaishanPi 1M 背面的 2.54 mm 焊盘引出，板上没有纽扣电池座。使用 RTC 需焊一颗电量充足的纽扣电池（万用表测约 3 V）：黑线（负极）焊到 GND，红线（正极）焊到 RTC。LCKFB 使用的电池：[立创商城](https://item.szlcsc.com/5782992.html)。

![背面焊盘接纽扣电池：红线接 RTC，黑线接 GND](/img/taishanpi-1m/interfaces/rtc-battery.webp)

系统有系统时钟和硬件时钟（RTC）两种。`hwclock -f /dev/rtc0` 读取 RTC，`hwclock -f /dev/rtc0 -w` 把系统时间写入 RTC。

## Buildroot {#buildroot}

设置并查看系统时钟：

```
root@RK356X:/# date -s "2023-09-22 22:22:33"
Fri Sep 22 22:22:33 UTC 2023
```

```
root@RK356X:/# date
Fri Sep 22 22:23:06 UTC 2023
```

查看 RK809 RTC 时间，可以看到与系统时钟不同：

```
root@RK356X:/#  hwclock -f /dev/rtc0
Fri Aug  4 12:43:03 2017  0.000000 seconds
```

把系统时间写入 RTC，再读回：

```
root@RK356X:/# hwclock -f /dev/rtc0 -w
```

```
root@RK356X:/# hwclock -f /dev/rtc0
Fri Sep 22 22:24:51 2023  0.000000 seconds
```

## Android {#android}

联网时 Android 从网络同步时间；没有网络时，开机从 RTC 同步时间。自动同步网络时间和手动设置时间都在 Android 设置中。

```
rk3566_tspi:/ # date "2002-01-01 11:22:33"
Tue Jan  1 11:22:33 CST 2002
rk3566_tspi:/ # date
Tue Jan  1 11:23:39 CST 2002
rk3566_tspi:/ # hwclock -f /dev/rtc0
Tue Aug 29 20:19:44 2023  0.000000 seconds
rk3566_tspi:/ # hwclock -f /dev/rtc0 -w
rk3566_tspi:/ # hwclock -f /dev/rtc0
Tue Jan  1 11:24:16 2002  0.000000 seconds
```

依次为：设置 Android 系统时间，查看系统时间，查看 RK809 RTC 时间，把系统时间写入 RTC，再查看 RTC（已与系统时间一致）。
