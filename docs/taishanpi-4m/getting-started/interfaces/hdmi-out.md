---
title: HDMI output on the TaishanPi 4M
sidebar_label: HDMI output
description: The two HDMI outputs of the JLCLab TaishanPi 4M on the LCKFB images.
---

# HDMI output

**Applies to:** LCKFB vendor images (Android 14, Buildroot, Debian 12,
Ubuntu). No public test result on Armbian.
**Source:** LCKFB wiki, HDMI TX pages for [Android 14](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/HDMI-TX.html), [Buildroot](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/HDMI-TX.html), [Debian](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/HDMI-TX.html), [Ubuntu](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/HDMI-TX.html).

The JLCLab TaishanPi 4M has two HDMI outputs on the top edge. Seen from
the top with the Ethernet ports on the left, the left one is HDMI TX1 and
the right one is HDMI TX0.

![TaishanPi 4M top side with the HDMI TX1 and TX0 ports marked](/img/taishanpi-4m/hdmi-out.webp)

Every LCKFB image drives HDMI. Flash any image from the `系统镜像/`
folder of the [download center](../../downloads.md)
([Install a system](../install-system.md)), connect a screen and power the
board.

Which display controller path (VP) drives each output, and how to get 8K,
is set in the device tree: [Display configuration](../../low-level-dev/display-config.md).
