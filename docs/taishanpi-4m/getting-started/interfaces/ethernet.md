---
title: Ethernet on the TaishanPi 4M
sidebar_label: Ethernet
description: The two Gigabit Ethernet ports of the JLCLab TaishanPi 4M on the vendor images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# Ethernet

**Applies to:** vendor Android 14, Buildroot, Debian 12 and Ubuntu 24 images; for Armbian see its [test results](../../armbian/index.md#tested-on-hardware) · **Source:** [LCKFB wiki: Android 14 Ethernet](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/ethernet.html), [LCKFB wiki: Buildroot Ethernet](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/ethernet.html), [LCKFB wiki: Debian 12 Ethernet](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/ethernet.html), [LCKFB wiki: Ubuntu 24 Ethernet](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/ethernet.html)

<InterfaceLocator board="4m" side="front" n={1} label="Ethernet" />

The JLCLab TaishanPi 4M has two Gigabit Ethernet ports on the top edge.
They cannot both be connected to the same IP address.

Connect a port to a LAN port of a router. The system gets an address by
DHCP. If you connect to a switch, check that something on that network
hands out addresses.

On Buildroot, Debian and Ubuntu, check the address and the connection:

```bash
ifconfig
ping www.baidu.com
```
