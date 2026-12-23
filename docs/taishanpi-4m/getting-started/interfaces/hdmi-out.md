---
title: HDMI output on the TaishanPi 4M
sidebar_label: HDMI output
description: The two HDMI outputs of the JLCLab TaishanPi 4M on the vendor images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# HDMI output

**Applies to:** vendor Android 14, Buildroot, Debian 12 and Ubuntu 24 images; for Armbian see its [test results](../../armbian/index.md#tested-on-hardware) · **Source:** [LCKFB wiki: Android 14 HDMI TX display](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/HDMI-TX.html), [LCKFB wiki: Buildroot HDMI TX display](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/HDMI-TX.html), [LCKFB wiki: Debian 12 HDMI TX display](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/HDMI-TX.html), [LCKFB wiki: Ubuntu 24 HDMI TX display](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/HDMI-TX.html)

<InterfaceLocator board="4m" side="front" n={2} label="HDMI TX0, TX1" />

The JLCLab TaishanPi 4M has two HDMI outputs on the top edge. Seen from
the top with the Ethernet ports on the left, the left one is HDMI TX1 and
the right one is HDMI TX0.

![Close-up of the two HDMI outputs labelled TX1 and TX0](/img/taishanpi-4m/hdmi-out.webp)

The locator marks both outputs as 2; the close-up shows which one is TX1
and which is TX0.

Every vendor image drives HDMI. Flash any image from the system images
folder of the [download center](../../downloads.md)
([Install a system](../install-system.md)), connect a screen and power the
board.

Which display controller path (VP) drives each output, and how to get 8K,
is set in the device tree: [Display configuration](../../low-level-dev/display-config.md).
