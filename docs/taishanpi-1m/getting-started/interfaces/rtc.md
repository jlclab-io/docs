---
title: RTC on the TaishanPi 1M
sidebar_label: RTC
description: Add a coin cell to the RTC pads of the JLCLab TaishanPi 1M and set the RK809 real-time clock on the vendor Buildroot and Android images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# RTC {#rtc}

**Applies to:** vendor Buildroot and Android images; for Armbian see its [test results](../../armbian/index.md#test-status) · **Source:** [LCKFB wiki: Buildroot system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html), [LCKFB wiki: Android system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)

<InterfaceLocator board="1m" side="rear" n={15} label="RTC pads" />

The RTC built into the RK809 is brought out on 2.54 mm pads on the back of the JLCLab TaishanPi 1M. There is no coin cell holder. To use the RTC, solder a coin cell with enough charge (about 3 V on a multimeter) to the pads: the black (negative) wire to GND, the red (positive) wire to RTC. Battery used by LCKFB: [LCSC part](https://item.szlcsc.com/5782992.html).

![Coin cell on the back pads: red wire to RTC, black wire to GND](/img/taishanpi-1m/interfaces/rtc-battery.webp)

The system has a system clock and the hardware clock (RTC). `hwclock -f /dev/rtc0` reads the RTC, and `hwclock -f /dev/rtc0 -w` writes the system time to it.

## Buildroot {#buildroot}

Set and read the system clock:

```
root@RK356X:/# date -s "2023-09-22 22:22:33"
Fri Sep 22 22:22:33 UTC 2023
```

```
root@RK356X:/# date
Fri Sep 22 22:23:06 UTC 2023
```

Read the RK809 RTC. It differs from the system clock:

```
root@RK356X:/#  hwclock -f /dev/rtc0
Fri Aug  4 12:43:03 2017  0.000000 seconds
```

Write the system time to the RTC and read it back:

```
root@RK356X:/# hwclock -f /dev/rtc0 -w
```

```
root@RK356X:/# hwclock -f /dev/rtc0
Fri Sep 22 22:24:51 2023  0.000000 seconds
```

## Android {#android}

With a network connection Android syncs the time from the network; without one, it takes the time from the RTC at boot. Automatic network time and manual time are set in Android Settings.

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

In order: set the Android time, read it, read the RK809 RTC, write the system time to the RTC, read the RTC again (now equal to the system time).
