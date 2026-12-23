---
title: USB on the TaishanPi 1M
sidebar_label: USB
description: The USB 2.0 host port and the USB-C port of the JLCLab TaishanPi 1M on the vendor Buildroot and Android images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# USB {#usb}

**Applies to:** vendor Buildroot and Android images; for Armbian see its [test results](../../armbian/index.md#test-status) · **Source:** [LCKFB wiki: Buildroot system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html), [LCKFB wiki: Android system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)

<InterfaceLocator board="1m" side="front" n={[3, 8]} label="USB" />

The JLCLab TaishanPi 1M has one USB 2.0 host port for a USB hub, mouse, keyboard, USB drive and other devices. The USB-C port carries power and USB device data (flashing, [ADB](../../app-development/adb.md), [USB network sharing](../../app-development/usb-rndis-network.md)).

## Buildroot {#buildroot}

Test with a USB mouse. The system detects it as a new input device; the wiki's example is a PixArt "USB Optical Mouse" (idVendor `093a`, idProduct `2510`) that appears as `/dev/input/event2`. The node number depends on the system and hardware: compare `ls /dev/input/` before and after plugging in.

```
root@RK356X:/# ls /dev/input/
by-path  event0  event1  event3
root@RK356X:/# ls /dev/input/
by-id  by-path  event0  event1  event2  event3
```

Read the raw events while moving the mouse or pressing a button. The data is binary, so it prints as unreadable characters:

```
root@RK356X:/# cat /dev/input/event2
```

## Android {#android}

The wiki shows a USB mouse, a USB drive and a USB camera working under Android.
