---
title: USB on the TaishanPi 4M
sidebar_label: USB
description: The USB host ports of the JLCLab TaishanPi 4M on the vendor images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# USB

**Applies to:** vendor Android 14, Buildroot, Debian 12 and Ubuntu 24 images; for Armbian see its [test results](../../armbian/index.md#tested-on-hardware) · **Source:** [LCKFB wiki: Android 14 USB](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/usb.html), [LCKFB wiki: Buildroot USB](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/usb.html), [LCKFB wiki: Debian 12 USB](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/usb.html), [LCKFB wiki: Ubuntu 24 USB](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/usb.html)

<InterfaceLocator board="4m" side="front" n={[4, 5]} label="USB" />

The JLCLab TaishanPi 4M has four USB host ports: two USB 3.0 (blue) and
two USB 2.0. Use them for a mouse, a keyboard, USB drives and other
devices.

![TaishanPi 4M top side with the USB 3.0 and USB 2.0 ports marked](/img/taishanpi-4m/usb.webp)

## USB drives

Buildroot, Debian and Ubuntu mount a USB drive automatically. Check with:

```bash
df -h
```

| System | Mount point in the vendor's example |
|---|---|
| Buildroot | `/mnt/udisk` |
| Debian | `/media/sda1` |
| Ubuntu | `/media/<user>/` followed by the volume ID |

Show the negotiated speed of each USB device:

```bash
for dev in /sys/bus/usb/devices/*;do
  if [ -f $dev/speed ] && [ -f $dev/product ];then
    echo -n "$dev  speed="
    cat $dev/speed
    echo "  Product: $(cat $dev/product)"
  fi
done
```
