---
title: Infrared receiver on the TaishanPi 4M
sidebar_label: Infrared receiver
description: Read the IR receiver of the JLCLab TaishanPi 4M on the vendor images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# Infrared receiver

**Applies to:** vendor Android 14, Buildroot, Debian 12 and Ubuntu 24 images; for Armbian see its [test results](../../armbian/index.md#tested-on-hardware) · **Source:** [LCKFB wiki: Android 14 infrared](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/Infrared.html), [LCKFB wiki: Buildroot infrared](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/Infrared.html), [LCKFB wiki: Debian 12 infrared](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/Infrared.html), [LCKFB wiki: Ubuntu 24 infrared](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/Infrared.html)

<InterfaceLocator board="4m" side="front" n={17} label="IR" />

The JLCLab TaishanPi 4M has an IR receiver for remote controls. All
images enable it. It cannot wake the board from the low-power state in
which VDD_LOGIC is switched off.

On Buildroot, Debian and Ubuntu, read the receiver with `evtest`. On
Ubuntu, install it first (needs a network connection):

```bash
apt update
apt install evtest
```

Run `evtest` and choose the PWM input device; on the vendor's Buildroot image
it is event 0:

```text
Available devices:
/dev/input/event0:      fd8b0030.pwm
...
Select the device event number [0-12]: 0
```

Then press keys on the remote.
