---
title: USB on the TaishanPi 4M
sidebar_label: USB
description: The USB host ports of the JLCLab TaishanPi 4M on the LCKFB images.
---

# USB

**Applies to:** LCKFB vendor images (Android 14, Buildroot, Debian 12,
Ubuntu). No public test result on Armbian.
**Source:** LCKFB wiki, USB pages for [Android 14](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/usb.html), [Buildroot](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/usb.html), [Debian](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/usb.html), [Ubuntu](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/usb.html).

The JLCLab TaishanPi 4M has four USB host ports: two USB 3.0 (blue) and
two USB 2.0. Use them for a mouse, a keyboard, USB drives and other
devices.

![TaishanPi 4M top side with the USB 3.0 and USB 2.0 ports marked](/img/taishanpi-4m/usb.webp)

## USB drives

Buildroot, Debian and Ubuntu mount a USB drive automatically. Check with:

```bash
df -h
```

| System | Mount point in LCKFB's example |
|---|---|
| Buildroot | `/mnt/udisk` |
| Debian | `/media/sda1` |
| Ubuntu | `/media/lckfb/` followed by the volume ID |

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
