---
title: RTC on the TaishanPi 4M
sidebar_label: RTC
description: Set and read the real-time clock of the JLCLab TaishanPi 4M on the vendor images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# RTC

**Applies to:** vendor Android 14 and Buildroot images; for Armbian see its [test results](../../armbian/index.md#tested-on-hardware) · **Source:** [LCKFB wiki: Android 14 RTC](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/rtc.html), [LCKFB wiki: Buildroot RTC](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/rtc.html)

<InterfaceLocator board="4m" side="front" n={12} label="RTC" />

The JLCLab TaishanPi 4M has an RTC battery connector on the bottom edge
of the top side, next to the headphone jack. The silkscreen marks the left
pin `+`.

![RTC battery connector with the + silkscreen on the left](/img/taishanpi-4m/rtc-connector.webp)

The vendor's images
support the RTC.

On Buildroot, set the system clock and write it to the RTC:

```bash
cd /sys/class/rtc/rtc0/
date                          # show the system clock
date 111318302026.30          # set it, format MMDDhhmmYYYY.ss
date -s "2026-11-13 18:30:30" # or set it this way
date                          # show the system clock
hwclock -w                    # write the system clock to the RTC
hwclock                       # read the RTC
```
