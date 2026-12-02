---
title: RTC on the TaishanPi 4M
sidebar_label: RTC
description: Set and read the real-time clock of the JLCLab TaishanPi 4M on the LCKFB images.
---

# RTC

**Applies to:** LCKFB vendor images (Android 14, Buildroot). No public
test result on Armbian.
**Source:** LCKFB wiki, RTC pages for [Android 14](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/rtc.html) and [Buildroot](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/rtc.html).

The JLCLab TaishanPi 4M has an RTC battery connector. LCKFB's images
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
